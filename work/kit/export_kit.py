"""Run with Python, NumPy and Pillow. Writes GLBs, same-camera PNGs and QA records."""
from pathlib import Path
from functools import lru_cache
import json
import struct
import sys

import numpy as np
from PIL import Image

from geometry import unit, rgb, write_model
from models import ground, wall_and_door, roof, flower_pot, mailbox


HERE=Path(__file__).resolve().parent
OUT=Path(sys.argv[1]) if len(sys.argv)>1 else HERE.parents[1]/'outputs'/'assets'
SIZE=640
SUN=unit((-.48,.95,.7))


def basis(direction):
    camera=unit(direction)
    right=unit(np.cross((0,1,0),camera))
    return np.vstack((right,-np.cross(camera,right),camera)).T


VIEW=basis((-9,14,16))
LIGHT=basis(SUN)


def rig(points, frame, pixels, margin=.88):
    xy=(points@frame)[:,:2]
    mid=(xy.min(axis=0)+xy.max(axis=0))/2
    scale=margin*pixels/max(np.ptp(xy,axis=0))
    return scale, pixels/2-mid*scale


def flat(parts):
    return [tri for part in parts for tri in part.triangles]


def all_points(tris):
    return np.vstack([tri[0] for tri in tris])


def scan(projected, scale, anchor, size):
    xy=projected[:,:2]*scale+anchor
    x0,y0=np.maximum(0,np.floor(xy.min(axis=0)).astype(int))
    x1,y1=np.minimum(size,np.ceil(xy.max(axis=0)).astype(int)+1)
    if x0>=x1 or y0>=y1:
        return
    ax,ay=xy[0]
    (bx,by),(cx,cy)=xy[1:]-xy[0]
    det=bx*cy-cx*by
    if abs(det)<1e-5:
        return
    dx=np.arange(x0,x1)[None,:]+.5-ax
    dy=np.arange(y0,y1)[:,None]+.5-ay
    u=(dx*cy-dy*cx)/det
    v=(bx*dy-by*dx)/det
    inside=(u>=0)&(v>=0)&(u+v<=1)
    z=projected[0,2]+u*(projected[1,2]-projected[0,2])+v*(projected[2,2]-projected[0,2])
    return np.s_[y0:y1,x0:x1],inside,z,u,v


@lru_cache(maxsize=None)
def pigment(paint):
    return rgb(paint)*255


def picture(tris, cam_rig, path):
    size=SIZE*2
    cam_scale,cam_anchor=cam_rig
    radius=np.ptp(all_points(tris),axis=0).max()
    shadowsize=768
    light_scale,light_anchor=rig(all_points(tris),LIGHT,shadowsize,.94)
    depth=np.full((shadowsize,shadowsize),-1e6,dtype='f4')
    points_light=[points@LIGHT for points,_,_ in tris]
    for projected,(_,normal,_) in zip(points_light,tris):
        if normal@SUN<=0:
            continue
        data=scan(projected,light_scale,light_anchor,shadowsize)
        if data:
            region,inside,z,_,_=data
            np.maximum(depth[region],z,where=inside,out=depth[region])
    rgba=np.zeros((size,size,4),dtype='uint8')
    zbuf=np.full((size,size),-1e6,dtype='f4')
    for lt,(points,normal,paint) in zip(points_light,tris):
        if normal@VIEW[:,2]<=0:
            continue
        data=scan(points@VIEW,cam_scale,cam_anchor,size)
        if not data:
            continue
        region,inside,z,u,v=data
        inside&=z>zbuf[region]
        if not np.any(inside):
            continue
        zbuf[region][inside]=z[inside]
        lightpoints=lt[0]+(lt[1]-lt[0])*u[inside,None]+(lt[2]-lt[0])*v[inside,None]
        uv=np.clip((lightpoints[:,:2]*light_scale+light_anchor).astype(int),0,shadowsize-1)
        in_shadow=depth[uv[:,1],uv[:,0]]>lightpoints[:,2]+radius*.0035
        warm=.89+.17*max(0.,normal@SUN)+.018*normal[1]
        light=(warm-np.where(in_shadow,.15,0))[:,None]*np.array((1.01,.995,.964))
        rgba[region][inside,:3]=np.clip(pigment(paint)*light,0,255).astype('uint8')
        rgba[region][inside,3]=255
    im=Image.fromarray(rgba).resize((SIZE,SIZE),Image.Resampling.LANCZOS)
    im.save(path,optimize=True)
    bbox=im.getchannel('A').getbbox()
    assert bbox and min(bbox[:2])>0 and max(bbox[2:])<SIZE
    return bbox


def validate_glb(path):
    data=path.read_bytes()
    magic,v,n=struct.unpack_from('<4sII',data)
    assert magic==b'glTF' and v==2 and n==len(data)
    size,tag=struct.unpack_from('<I4s',data,12)
    assert tag==b'JSON'
    doc=json.loads(data[20:20+size])
    length,tag=struct.unpack_from('<I4s',data,20+size)
    assert tag==b'BIN\0' and length==doc['buffers'][0]['byteLength']
    for v in doc['bufferViews']:
        assert v['byteOffset']%4==0 and v['byteOffset']+v['byteLength']<=length
    for mesh in doc['meshes']:
        p=mesh['primitives'][0]
        assert p['attributes'].keys()=={'POSITION','NORMAL','COLOR_0'}
        atk=doc['accessors']
        assert atk[p['attributes']['POSITION']]['count']==atk[p['attributes']['COLOR_0']]['count']
        assert atk[p['indices']]['count']%3==0
    return len(doc['nodes'])


def main():
    floor,walls,cap=ground(),wall_and_door(),roof()
    common_rig=rig(all_points(flat([floor,walls,cap])),VIEW,SIZE*2)
    OUT.mkdir(exist_ok=True,parents=True)
    records=[]
    teal=roof(('#539990','#67aaa1','#4d8d86','#78b6ac','#49847c','#75aea3'))
    honey=roof(('#d9aa5f','#e6b867','#cb9858','#e8bd76','#cc9750','#e7c182'))
    for stem,parts in [('house-floor',[floor]),('house-walls',[floor,walls]),('house-roof',[floor,walls,cap]),('flower-pot',[flower_pot()]),('mailbox',[mailbox()]),('house-roof-teal',[floor,walls,teal]),('house-roof-honey',[floor,walls,honey])]:
        tris=flat(parts)
        points=all_points(tris)
        cam_rig=common_rig if stem.startswith('house') else rig(points,VIEW,SIZE*2,.82)
        write_model(OUT/(stem+'.glb'),parts)
        bbox=picture(tris,cam_rig,OUT/(stem+'.png'))
        records.append(dict(asset=stem,triangles=len(tris),nodes=validate_glb(OUT/(stem+'.glb')),png_size=[SIZE,SIZE],png_origin_xy=np.round(cam_rig[1]/2,2).tolist(),png_pixels_per_world_unit=round(float(cam_rig[0]/2),2),alpha_bbox=list(bbox),world_min=points.min(axis=0).round(4).tolist(),world_max=points.max(axis=0).round(4).tolist()))
        print(stem,bbox,flush=True)
    assert len({tuple(r['png_origin_xy']) for r in records[:3]})==1
    (HERE/'metrics.json').write_text(json.dumps(records,indent=2)+'\n',encoding='utf-8')
    sheet=Image.new('RGB',(1050,350),'#f5eddb')
    for i,row in enumerate(records[:3]):
        im=Image.open(OUT/(row['asset']+'.png')).resize((350,350),Image.Resampling.LANCZOS)
        sheet.paste(im,(350*i,0),im)
    sheet.save(HERE/'stages.png')


if __name__=='__main__':
    main()
