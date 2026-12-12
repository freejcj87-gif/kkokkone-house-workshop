"""Validate every GLB and registered render, then make contact proofs from real PNGs."""
from pathlib import Path
from math import ceil,pi,sin,cos
import json,struct,hashlib
from collections import Counter
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from estate_data import definitions,ACTORS,SECTIONS,MATERIAL
from studio_pack import VIEW,validate_glb

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
ART=ROOT/'outputs/assets/estate'
PROOF=HERE/'estate-proof'
def font(size,bold=False):
    return ImageFont.truetype('C:/Windows/Fonts/malgunbd.ttf' if bold else 'C:/Windows/Fonts/malgun.ttf',size)

def vertices(path):
    data=path.read_bytes()
    json_len=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+json_len])
    buf=memoryview(data)[28+json_len:]
    def array(index,dtype,n):
        a=doc['accessors'][index];v=doc['bufferViews'][a['bufferView']]
        return np.frombuffer(buf,dtype=dtype,count=a['count']*n,offset=v['byteOffset']+a.get('byteOffset',0)).reshape(-1,n)
    positions=[];colours=[];triangle_count=0
    for mesh in doc['meshes']:
        for primitive in mesh['primitives']:
            attrs=primitive['attributes']
            p=array(attrs['POSITION'],'<f4',3);idx=array(primitive['indices'],'<u2',1)
            normal=array(attrs['NORMAL'],'<f4',3);rgba=array(attrs['COLOR_0'],'u1',4)
            assert len(idx)%3==0 and idx.max()<len(p) and len(normal)==len(rgba)==len(p)
            assert np.max(abs(np.linalg.norm(normal,axis=1)-1))<.00001 and np.all(rgba[:,3]==255)
            positions.append(p);colours.append(rgba);triangle_count+=len(idx)//3
    assert len(np.unique(np.concatenate(colours),axis=0))>=2
    return np.concatenate(positions),triangle_count

def verify_bounds(im,view,xyz):
    angle=view.get('yaw',0)*pi/180;c,s=cos(angle),sin(angle)
    rotation=np.array([[c,0,-s],[0,1,0],[s,0,c]])
    pixel=(xyz@rotation@VIEW)[:,:2]*view['pixelsPerUnit']+view['anchor']
    bounds=im.getchannel('A').getbbox()
    assert bounds and im.mode=='RGBA' and im.size==(view['width'],view['height'])
    assert im.getchannel('A').getextrema()==(0,255)
    expected=np.r_[pixel.min(axis=0),pixel.max(axis=0)]
    assert np.max(abs(np.array(bounds)-expected))<7,(bounds,expected)

def make_sheet(section,rows):
    cols=5;cellw,cellh=226,224;header=109
    board=Image.new('RGB',(cols*cellw+44,ceil(len(rows)/cols)*cellh+header+23),'#f6f1e5')
    d=ImageDraw.Draw(board);d.rectangle((0,0,board.width,82),fill='#20473b')
    label=SECTIONS[section][0] if section in SECTIONS else '기관차와 강아지'
    d.text((27,19),label,font=font(34,True),fill='#fff3d2')
    d.text((board.width-26,40),str(len(rows))+'종',anchor='rm',font=font(23),fill='#d6dfc0')
    for i,r in enumerate(rows):
        x=22+(i%cols)*cellw;y=94+(i//cols)*cellh
        d.rounded_rectangle((x+2,y+3,x+cellw-6,y+cellh-3),radius=13,fill='#fbf8ef',outline='#dfd8c6',width=1)
        with Image.open(ART/r['png']) as im:
            icon=im.crop(im.getchannel('A').getbbox());icon.thumbnail((172,145),Image.Resampling.LANCZOS)
            board.paste(icon,(int(x+(cellw-icon.width)/2),int(y+15+(149-icon.height)/2)),icon)
        d.text((x+cellw/2,y+173),r['label'],anchor='mt',font=font(17,True),fill='#274839')
        d.text((x+cellw/2,y+198),r['id'],anchor='mt',font=font(12),fill='#756f62')
    board.save(PROOF/(section+'.jpg'),quality=91)

def main():
    PROOF.mkdir(exist_ok=True)
    m=json.loads((ART/'manifest.json').read_text(encoding='utf8'))['assets']
    rows=definitions(); ids=[row['id'] for row in rows]+list(ACTORS)
    assert len(set(ids))==len(ids) and set(m)==set(ids)
    source=(ROOT/'work/storyboard/estate_catalog.js').read_text(encoding='utf8')
    declared,_=json.JSONDecoder().raw_decode(source.split('window.ESTATE_CATALOG=',1)[1].lstrip())
    assert declared==rows
    assert all(e['cost'] and all(k in MATERIAL.values() and v>0 for k,v in e['cost'].items()) for e in rows)
    png_hash=set();glb_hash=set();views=0;size=0
    for k,r in m.items():
        glb=ART/r['model'];assert validate_glb(glb)==r['nodes']
        xyz,tri=vertices(glb);assert tri==r['triangles'],k
        assert np.allclose(xyz.min(axis=0),r['worldMin'],atol=.00006) and np.allclose(xyz.max(axis=0),r['worldMax'],atol=.00006),k
        glb_hash.add(hashlib.sha256(glb.read_bytes()).digest())
        png=ART/r['png'];png_hash.add(hashlib.sha256(png.read_bytes()).digest())
        assert [v['yaw'] for v in r['views']]==[0,90,180,270]
        for f,v in [(png,r['pngView'])]+[(ART/view['file'],view) for view in r['views']]:
            try:
                with Image.open(f) as im:verify_bounds(im,v,xyz)
            except AssertionError as error:
                raise AssertionError((k,f.name,error)) from error
        views+=len(r['views']);size+=sum((ART/v['file']).stat().st_size for v in r['views'])
    assert len(glb_hash)==len(png_hash)==len(ids)
    for group in list(SECTIONS)+['actor']:make_sheet(group,[r for r in m.values() if r['category']==group])
    sub=Counter(row['section'] for row in rows)
    print('PASS',len(rows),'placeables',len(ACTORS),'actors',len(ids),'distinct models/masters',views,'RGBA directional views',size,'runtime bytes')
    print(dict(sub))
if __name__=='__main__':main()
