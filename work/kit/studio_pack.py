"""Export registered studio GLBs, high-resolution PNGs and trimmed directional WebPs.

Run `python -B studio_pack.py` to regenerate the collection. Runtime placement uses
view.anchor and pixelsPerUnit. PNGs have their own higher-resolution pngView data.
"""
from functools import lru_cache
from math import ceil, cos, floor as math_floor, pi, sin, sqrt
from pathlib import Path
import json
import struct
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

from geometry import rgb, unit, write_model
from export_kit import basis, validate_glb
from studio_shapes import floor, wall, roof_unit, furniture, garden, material
import studio_light

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
OUT=ROOT/'outputs'/'assets'/'studio'
CAMERA=(-1,sqrt(2/3),1)
VIEW=basis(CAMERA)
SUN=unit((-.59,1,.46)); LIGHT=basis(SUN)
PPU=128
ITEMS={
    'floor':(floor, [('floor-oak','참나무 마루'),('floor-stone','돌판 바닥'),('floor-tile','비취 타일'),('floor-check','바둑판 바닥')]),
    'wall':(wall,[('wall-cream','크림 회벽'),('wall-brick','붉은 벽돌벽'),('wall-timber','나무 들보 벽'),('wall-window','유리창 벽'),('wall-door','반달빛 청록문')]),
    'roof':(roof_unit,[('roof-tile','살구 기와'),('roof-slate','푸른 돌기와'),('roof-green','이끼 지붕'),('roof-floral','장미꽃 지붕')]),
    'interior':(furniture,[('bed-quilt','조각이불 침대'),('table-round','둥근 찻상'),('bookshelf','그림책 책장'),('rug-woven','직조 깔개'),('sofa-mint','민트 소파'),('lamp-shade','주름 갓등')]),
    'garden':(garden,[('fence-picket','뾰족 울타리'),('gate-wood','나무 뜰문'),('pond-lily','수련 연못'),('tree-apple','사과나무'),('hedge-flower','꽃울타리'),('swing','나무 그네'),('path-stones','징검돌 길'),('fountain','정원 분수'),('greenhouse','유리 온실')]),
    'material':(material,[('material-glass','유리'),('material-metal','금속'),('material-cloth','천'),('material-leaf','잎')])
}


def transparent_glass(path):
    raw=path.read_bytes();size=struct.unpack_from('<I',raw,12)[0]
    doc=json.loads(raw[20:20+size]); glass=[m for m in doc['meshes'] if m['name'].startswith('Clear_')]
    if not glass:return
    doc['materials'].append({'name':'Clear Garden Glass','pbrMetallicRoughness':{'baseColorFactor':[1,1,1,.26],'roughnessFactor':.23,'metallicFactor':.03},'alphaMode':'BLEND','doubleSided':False})
    for m in glass:m['primitives'][0]['material']=len(doc['materials'])-1
    tail=raw[20+size:];blob=json.dumps(doc,separators=(',',':')).encode();blob+=b' '*(-len(blob)%4)
    path.write_bytes(struct.pack('<4sII',b'glTF',2,20+len(blob)+len(tail))+struct.pack('<I4s',len(blob),b'JSON')+blob+tail)


def fit_projection(points,scale,pad):
    lo=np.floor(points.min(axis=0)[:2]*scale).astype(int)-pad
    hi=np.ceil(points.max(axis=0)[:2]*scale).astype(int)+pad
    return -lo,(hi-lo).astype(int)


def raster(pts,scale,origin,width,height):
    xy=pts[:,:2]*scale+origin; ax,ay=xy[0]
    x0=max(0,int(math_floor(xy[:,0].min()))); x1=min(width,int(ceil(xy[:,0].max()))+1)
    y0=max(0,int(math_floor(xy[:,1].min()))); y1=min(height,int(ceil(xy[:,1].max()))+1)
    if x0>=x1 or y0>=y1:return
    (bx,by),(cx,cy)=xy[1:]-xy[0];den=bx*cy-cx*by
    if abs(den)<1e-7:return
    dx=np.arange(x0,x1)[None,:]+.5-ax;dy=np.arange(y0,y1)[:,None]+.5-ay
    u=(dx*cy-dy*cx)/den;v=(bx*dy-by*dx)/den
    hit=(u>=-1e-7)&(v>=-1e-7)&(u+v<=1+1e-7)
    depth=pts[0,2]+u*(pts[1,2]-pts[0,2])+v*(pts[2,2]-pts[0,2])
    return np.s_[y0:y1,x0:x1],hit,depth,u,v


@lru_cache(maxsize=None)
def pigment(p):return rgb(p)*255


def render(parts,yaw,architecture=False):
    radians=yaw*pi/180;c,s=cos(radians),sin(radians)
    rot=np.array([[c,0,-s],[0,1,0],[s,0,c]])
    tris=[(pts@rot,n@rot,col,part.name.startswith('Clear_')) for part in parts for pts,n,col in part.triangles]
    sun=unit((-.86,1,-.32)) if architecture else SUN
    light_view=basis(sun) if architecture else LIGHT
    light=[pt@light_view for pt,*_ in tris];light_scale=170
    center,shape=fit_projection(np.concatenate(light),light_scale,4)
    lbuf=np.full(tuple(shape[::-1]),-1e6,dtype='f4')
    for p,(_,n,_,glass) in zip(light,tris):
        if n@sun<0 or glass:continue
        hit=raster(p,light_scale,center,*shape)
        if hit:
            sl,mask,z,_,_=hit;np.maximum(lbuf[sl],z,where=mask,out=lbuf[sl])
    projected=[t[0]@VIEW for t in tris];scale=PPU*3
    origin,sz=fit_projection(np.concatenate(projected),scale,8)
    # Keep exact 3:1 grid registration when downsampling.
    origin += -origin % 3
    sz=(sz+6+2)//3*3
    zbuf=np.full(tuple(sz[::-1]),-1e6,dtype='f4');img=np.zeros((sz[1],sz[0],4),dtype='uint8')
    order=sorted(range(len(tris)),key=lambda i:(tris[i][3],projected[i][:,2].mean() if tris[i][3] else i))
    for i in order:
        pts,n,col,glass=tris[i]
        if n@VIEW[:,2]<=.000001:continue
        hit=raster(projected[i],scale,origin,*sz)
        if not hit:continue
        sl,mask,z,u,v=hit;mask &=z>=zbuf[sl]-.000001
        if not mask.any():continue
        lp=light[i];coords=lp[0]+(lp[1]-lp[0])*u[mask,None]+(lp[2]-lp[0])*v[mask,None]
        uv=np.clip((coords[:,:2]*light_scale+center).astype('i4'),0,shape-1)
        incidence=max(0,n@sun)
        bias=.007+.005/max(.16,incidence)
        shade=(lbuf[uv[:,1],uv[:,0]]>coords[:,2]+bias) & (incidence>.10)
        lit=.78+.245*incidence+.035*max(0,n[1])-.12*shade
        if architecture:
            lit=.70+.39*incidence+.055*max(0,n[1])-.16*shade
        color=np.clip(pigment(col)*lit[:,None]*[1.035,1.01,.985],0,255)
        if glass:
            dst=img[sl][mask].astype(float);src_a=.24;dest_a=dst[:,3]/255;combined=src_a+dest_a*(1-src_a)
            img[sl][mask,:3]=((color*src_a+dst[:,:3]*dest_a[:,None]*(1-src_a))/combined[:,None]).astype('uint8');img[sl][mask,3]=(combined*255).astype('uint8')
        else:
            zbuf[sl][mask]=z[mask];img[sl][mask,:3]=color;img[sl][mask,3]=255
    return Image.fromarray(img),origin


def trimmed(image,origin,scale_divisor):
    width=int(image.width/scale_divisor);height=int(image.height/scale_divisor)
    scaled=image.resize((width,height),Image.Resampling.LANCZOS)
    bbox=scaled.getchannel('A').getbbox();assert bbox
    a,b,c,d=bbox
    box=(max(0,a-1),max(0,b-1),min(width,c+1),min(height,d+1));cropped=scaled.crop(box)
    return cropped, [round(float(origin[0]*width/image.width-box[0]),3),round(float(origin[1]*height/image.height-box[1]),3)]


def save_item(ident,label,group,parts):
    glb=OUT/(ident+'.glb');write_model(glb,parts);transparent_glass(glb);nodes=validate_glb(glb)
    p=np.concatenate([t[0] for m in parts for t in m.triangles]);views=[];png_view=None
    for yaw in ((0,) if group=='material' else (0,90,180,270)):
        if ident in studio_light.STUDIO:
            raw,origin=studio_light.render(ident,parts,yaw,VIEW,PPU*3,raster,fit_projection)
        else:
            raw,origin=render(parts,yaw,architecture=group in ('floor','wall','roof'))
        if yaw==0:
            img,anchor=trimmed(raw,origin,1);img.save(OUT/(ident+'.png'),optimize=True)
            png_view=dict(width=img.width,height=img.height,anchor=anchor,pixelsPerUnit=PPU*3)
        divisor=2 if ident in studio_light.STUDIO else 3
        img,anchor=trimmed(raw,origin,divisor);name=f'{ident}-r{yaw}.webp';img.save(OUT/name,'WEBP',quality=92 if divisor==2 else 90,method=5,alpha_quality=98,exact=True)
        views.append(dict(yaw=yaw,file=name,width=img.width,height=img.height,anchor=anchor,pixelsPerUnit=PPU*3//divisor))
    edge=group=='wall' or ident in {'fence-picket','gate-wood','hedge-flower'}
    placement='edge' if edge else 'inventory' if group=='material' else 'cell'
    return dict(id=ident,label=label,category=group,footprint=[1,1],placement=placement,model=glb.name,png=ident+'.png',pngView=png_view,views=views,triangles=sum(len(m.triangles) for m in parts),nodes=nodes,worldMin=p.min(axis=0).round(4).tolist(),worldMax=p.max(axis=0).round(4).tolist())


def contact(cards,name):
    font=ImageFont.truetype('C:/Windows/Fonts/malgunbd.ttf',22)
    cols=4;cw,ch=265,239;board=Image.new('RGB',(cols*cw,(len(cards)+cols-1)//cols*ch),'#f6f0e0');d=ImageDraw.Draw(board)
    for i,r in enumerate(cards):
        col=i%cols;row=i//cols;im=Image.open(OUT/r['png']);im.thumbnail((218,177),Image.Resampling.LANCZOS);x=cw*col+(cw-im.width)//2;y=ch*row+15+(177-im.height)//2
        board.paste(im,(x,y),im);d.text((cw*(col+.5),ch*row+210),r['label'],anchor='mm',fill='#314a40',font=font)
    board.save(HERE/name)


def main():
    OUT.mkdir(parents=True,exist_ok=True)
    selected=set(sys.argv[1:]);existing=OUT/'manifest.json';meta=json.loads(existing.read_text(encoding='utf8')) if selected and existing.exists() else {'version':1,'tileSize':1,'camera':CAMERA,'projection':{'x':[.7071067812,-.3535533906],'z':[.7071067812,.3535533906],'y':[0,-.8660254038]},'groundPlane':'Y=0','floorTop':0,'roofEave':.70,'assets':{}}
    for group,(make,entries) in ITEMS.items():
        for ident,label in entries:
            if selected and ident not in selected:continue
            name=ident.split('-',1)[1] if group in ('floor','wall','roof','material') else ident
            meta['assets'][ident]=save_item(ident,label,group,make(name));print(ident,flush=True)
    existing.write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    for name,groups in [('studio-architecture.png',('floor','wall','roof')),('studio-furniture.png',('interior','material')),('studio-garden.png',('garden',))]:
        rows=[a for a in meta['assets'].values() if a['category'] in groups]
        if rows:contact(rows,name)


if __name__=='__main__':main()
