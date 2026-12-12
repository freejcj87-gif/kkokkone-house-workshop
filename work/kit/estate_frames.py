"""Build framed miniature objects around eight original paintings, including baked views and textured GLB."""
from io import BytesIO
from pathlib import Path
import json,math,shutil,struct
import numpy as np
from PIL import Image,ImageDraw
from geometry import Part,write_model
from studio_pack import render,trimmed,VIEW,PPU,CAMERA

here=Path(__file__).resolve().parent
out=here.parents[1]/'outputs/assets/picturebook'
out.mkdir(parents=True,exist_ok=True)
rows=json.loads((here/'estate_frames.json').read_text(encoding='utf8'))
corners=np.array([[-.389,.671,.043],[.389,.671,.043],[.389,.159,.043],[-.389,.159,.043]])
colors=['#83644f','#4a817c','#bd825a','#829364','#48675f','#b27a59','#967494','#ac8058']

def model(color):
    m=Part('Gallery_frame')
    m.box((0,.416,0),(.904,.631,.066),'#936b48',.012)
    m.box((0,.415,.030),(.85,.578,.018),'#ffedc7',.003)
    for x in [-.437,.437]:
        m.box((x,.416,.041),(.044,.635,.036),color,.006)
        m.box((x*.936,.416,.041),(.011,.561,.014),'#d1b379',.002)
    for y in [.118,.715]:m.box((0,y,.042),(.89,.037,.038),color,.005)
    for x in [-.289,.289]:
        m.box((x,.079,0),(.043,.158,.102),color,.008)
        m.box((x,.022,-.022),(.102,.044,.19),'#957450',.008)
    return [m]

def glb_texture(path,im):
    raw=path.read_bytes();jlen=struct.unpack_from('<I',raw,12)[0]
    doc=json.loads(raw[20:20+jlen]);buf=bytearray(raw[28+jlen:])
    def view(b,target=None):
        buf.extend(bytes(-len(buf)%4));v={'buffer':0,'byteOffset':len(buf),'byteLength':len(b)}
        if target:v['target']=target
        doc['bufferViews'].append(v);buf.extend(b);return len(doc['bufferViews'])-1
    def acc(arr,dtype,type_id,form,with_bounds=False):
        a=np.asarray(arr,dtype=dtype);v=view(a.tobytes(),34962)
        rec=dict(bufferView=v,componentType=type_id,count=len(a),type=form)
        if with_bounds:rec.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
        doc['accessors'].append(rec);return len(doc['accessors'])-1
    ix=[0,3,2,0,2,1];uv=np.array([(0,0),(1,0),(1,1),(0,1)])
    attr={'POSITION':acc(corners[ix],'<f4',5126,'VEC3',True),'NORMAL':acc([[0,0,1]]*6,'<f4',5126,'VEC3'),'TEXCOORD_0':acc(uv[ix],'<f4',5126,'VEC2')}
    jpg=BytesIO();im.save(jpg,format='JPEG',quality=92)
    doc['images']=[dict(bufferView=view(jpg.getvalue()),mimeType='image/jpeg')];doc['textures']=[dict(source=0)]
    doc['materials'].append(dict(name='Original illustration',pbrMetallicRoughness=dict(baseColorTexture={'index':0},roughnessFactor=.9,metallicFactor=0)))
    doc['meshes'][0]['primitives'].append(dict(attributes=attr,mode=4,material=len(doc['materials'])-1))
    buf.extend(bytes(-len(buf)%4));doc['buffers'][0]['byteLength']=len(buf)
    data=json.dumps(doc,separators=(',',':')).encode();data+=b' '*(-len(data)%4)
    path.write_bytes(struct.pack('<4sII',b'glTF',2,28+len(data)+len(buf))+struct.pack('<I4s',len(data),b'JSON')+data+struct.pack('<I4s',len(buf),b'BIN\0')+buf)

def add_print(raw,origin,im,yaw):
    r=math.radians(yaw);c,s=math.cos(r),math.sin(r);rot=np.array([[c,0,-s],[0,1,0],[s,0,c]])
    if (np.array([0,0,1])@rot)@np.asarray(CAMERA)<0:return None
    uv=(corners@rot@VIEW)[:,:2]*PPU*3
    dest=uv+origin
    # Transform output coordinates into texture coordinates (orthographic planar surface).
    src=np.array([[0,0],[im.width,0],[im.width,im.height],[0,im.height]])
    inverse=np.linalg.solve(np.column_stack([dest[:3],np.ones(3)]),src[:3])
    projected=im.transform(raw.size,Image.Transform.AFFINE,tuple(inverse.T.flatten()),resample=Image.Resampling.BICUBIC)
    mask=Image.new('L',raw.size);ImageDraw.Draw(mask).polygon([tuple(p) for p in dest],fill=255)
    raw.paste(projected,(0,0),mask);return uv

entries={};recipes=[];guide=[]
for i,row in enumerate(rows):
    key=row['id'];label=row['label'];original=out/(key+'-original.png')
    if not original.exists():shutil.copyfile(row['file'],original)
    im=Image.open(original).convert('RGB');im.thumbnail((900,600),Image.Resampling.LANCZOS)
    im.save(out/(key+'-art.webp'),quality=86,method=5)
    sculpture=model(colors[i]);path=out/(key+'.glb');write_model(path,sculpture);glb_texture(path,im)
    views=[]
    for yaw in [0,90,180,270]:
        raw,origin=render(sculpture,yaw);poly=add_print(raw,origin,im,yaw)
        if yaw==0:
            master,_=trimmed(raw,origin,1);master.save(out/(key+'.png'),optimize=True)
        sprite,anchor=trimmed(raw,origin,3);name=f'{key}-r{yaw}.webp';sprite.save(out/name,quality=93,method=5)
        v=dict(yaw=yaw,file=name,width=sprite.width,height=sprite.height,anchor=anchor,pixelsPerUnit=PPU)
        if poly is not None:v['protectPoly']=(poly/3+np.array(anchor)).round(3).tolist()
        views.append(v)
    entries[key]=dict(id=key,label=label,category='prints',placement='cell',footprint=[1,1],png=key+'.png',model=key+'.glb',views=views,art=key+'-art.webp')
    recipes.append(dict(id=key,label=label,section='prints',layer='object',cost={'wood':1,'cloth':1}))
    guide.append(dict(id=key,label=label,prompt=row['prompt'],generator='built-in ImageGen',original=original.name))
(out/'manifest.json').write_text(json.dumps(dict(assets=entries),ensure_ascii=False,indent=2),encoding='utf8')
(out/'prompts.json').write_text(json.dumps(guide,ensure_ascii=False,indent=2),encoding='utf8')
(here.parent/'storyboard/estate_frames.js').write_text('window.ESTATE_CATALOG.push(...'+json.dumps(recipes,ensure_ascii=False)+');\n',encoding='utf8')
print(len(entries),'picture frames and original paintings')
