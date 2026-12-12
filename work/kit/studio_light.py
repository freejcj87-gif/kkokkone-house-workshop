"""Bake four diorama views with soft sunlight and object-space material finishes.

Shadows and material grain are evaluated in 3D. Turning a model changes which
surfaces catch the light and keeps the grain fixed to the model.
"""
from collections import defaultdict
from functools import lru_cache
from math import cos, sin, pi
import numpy as np
from PIL import Image,ImageDraw
from geometry import rgb, unit
from export_kit import basis


STUDIO = set('floor-oak floor-stone floor-check floor-tile wall-cream wall-brick wall-timber wall-window wall-door roof-tile roof-slate roof-green bed-quilt table-round bookshelf rug-woven sofa-mint lamp-shade'.split())
ESTATE = set('grand-piano rocking-horse globe carousel mobile planetarium puppet-theater space-rocket claw-tub shower washstand toilet wall-round wall-shoji wall-log balcony arch-brick pillar stairs-stone floor-hex floor-parquet floor-flower roof-dome roof-spire roof-barrel grand-clock fireplace desk books-cart'.split())
BRASS = {'#edb958','#e5b55a','#deaa67','#bb894b','#d6a756'}
METAL = {'#849295','#667678','#4d6264','#9ba5a4'}
WOOD = {'#ad794f','#dfb379','#78563d','#af7c52','#d9aa75','#795943','#836345','#916a46','#aa7047','#8f6844'}
STONE = {'#aaa797','#d5ccb4'}
SUN = unit((-.90,1.25,-.43))
LIGHT_VIEW = basis(SUN)


def smooth_normals(points, normals, colours):
    # Smooth neighbouring facets on rounded objects, preserving hard joins and
    # boundaries between materials. Facets from a shared plane count once.
    keys=np.round(points,6)
    neighbours=defaultdict(set)
    for triangle,normal,paint in zip(keys,normals,colours):
        normal=tuple(np.round(normal,6))
        for point in triangle:
            neighbours[(*point,paint)].add(normal)
    result=np.empty_like(points)
    for i,(triangle,normal,paint) in enumerate(zip(keys,normals,colours)):
        for j,point in enumerate(triangle):
            adjacent=np.array(list(neighbours[(*point,paint)]))
            matches=adjacent@normal>.74
            result[i,j]=unit(adjacent[matches].sum(axis=0)) if matches.any() else normal
    return result


def noise(x,y):
    """Continuous band-limited value noise in local material coordinates."""
    a=np.floor(x); b=np.floor(y); fx=x-a; fy=y-b
    fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy)
    def rand(i,j):
        v=np.sin(i*127.1+j*311.7)*43758.5453
        return v-np.floor(v)
    n0=rand(a,b)*(1-fx)+rand(a+1,b)*fx
    n1=rand(a,b+1)*(1-fx)+rand(a+1,b+1)*fx
    return n0*(1-fy)+n1*fy


def finishes(ident,palette):
    values=[]
    for paint in palette:
        p=paint.lower()
        if p in BRASS: f='brass'
        elif p in METAL: f='metal'
        elif ident in ('floor-parquet','floor-oak','wall-log') or p in WOOD: f='wood'
        elif (ident in ('floor-stone','arch-brick','pillar','stairs-stone','wall-brick','roof-slate')
              or p in STONE): f='stone'
        elif ident.startswith('wall-') and p in ('#ead9b0','#f1deb3','#e4cfa5','#f7f0db','#cbb58c'): f='plaster'
        elif ident in ('grand-piano','claw-tub','shower','washstand','toilet','globe','floor-tile','floor-hex','floor-check','floor-flower'): f='glaze'
        elif ident in ('bed-quilt','sofa-mint','rug-woven','lamp-shade','puppet-theater','carousel'): f='fabric'
        else: f='paint'
        values.append(f)
    return np.array(values)


@lru_cache(maxsize=1)
def globe_chart():
    # Original simplified atlas, equirectangular longitudes and latitudes.
    chart=Image.new('L',(720,360));draw=ImageDraw.Draw(chart)
    continents=[
        [(-168,64),(-145,71),(-108,74),(-90,68),(-82,71),(-59,53),(-67,44),(-81,33),(-83,23),(-90,28),(-98,19),(-87,16),(-82,9),(-95,16),(-105,20),(-119,33),(-127,47),(-140,59)],
        [(-81,11),(-68,12),(-51,4),(-35,-6),(-42,-22),(-56,-34),(-67,-54),(-76,-48),(-70,-25),(-81,-7)],
        [(-59,81),(-24,80),(-20,67),(-45,59),(-58,69)],
        [(-17,15),(-9,31),(10,37),(28,31),(36,24),(42,12),(51,11),(46,3),(41,-13),(32,-30),(19,-35),(12,-20),(8,3),(-4,5),(-16,10)],
        [(-10,36),(-7,43),(1,44),(-4,50),(6,54),(10,58),(10,63),(24,71),(31,70),(28,61),(42,68),(72,73),(108,76),(140,71),(178,65),(163,55),(145,51),(142,44),(127,39),(121,29),(109,20),(106,10),(102,5),(93,21),(87,23),(79,8),(73,16),(68,25),(56,26),(50,16),(42,13),(35,28),(27,38),(18,40),(15,37),(12,43),(6,44),(1,39)],
        [(112,-22),(115,-33),(132,-35),(141,-39),(154,-29),(150,-14),(142,-11),(137,-17),(125,-14)],
        [(46,-14),(50,-15),(48,-26),(44,-23)],[(130,32),(137,37),(143,44),(145,42),(138,34)],
        [(95,5),(107,-6),(104,-8)],[(110,-1),(117,6),(118,-4)],[(131,-3),(148,-6),(150,-10),(135,-8)],
        [(-9,50),(-4,59),(1,52)],[(166,-35),(176,-39),(169,-47),(165,-45)]]
    for outline in continents:
        draw.polygon([((lon+180)*2,(90-lat)*2) for lon,lat in outline],fill=255)
    return np.asarray(chart)


def surface_colour(ident,base,local,normal,material):
    x,y,z=local.T
    # Coordinates on the face, shared across triangle boundaries.
    sx=np.where(abs(normal[:,0])>.74,z,x); sy=np.where(abs(normal[:,1])>.6,z,y)
    broad=noise(sx*8+1.3,sy*8+.6)-.5
    fine=noise(sx*92,sy*92)-.5
    multiplier=1+.024*broad+.014*fine
    w=material=='wood'
    if w.any():
        a=sx[w].copy(); b=sy[w].copy()
        if ident=='floor-parquet': b=b-np.where((np.floor((x[w]+.5)*4).astype(int)%2)==0,.56,-.56)*x[w]
        if ident.startswith('wall-'):
            # Posts carry vertical grain; the top/bottom rails run crosswise.
            swap=(y[w]>.16)&(y[w]<.665)
            a,b=np.where(swap,b,a),np.where(swap,a,b)
        grain=b+.025*np.sin(a*7.1+b*2)+.037*noise(a*4+1,b*7)
        late=np.clip((np.sin(grain*232+3.6*noise(a*1.9,b*17))-.22)/.78,0,1)**2
        pores=noise(a*9,grain*127)
        multiplier[w]=1.02+.17*(pores-.5)-.115*late+.075*broad[w]
    stone=material=='stone'
    if stone.any():
        a=sx[stone];b=sy[stone]
        cloud=noise(a*8+b*2,b*9)+.45*noise(a*33,b*24)-.72
        vein=np.maximum(0,1-abs(noise(a*4+b*8,b*5)-.52)*21)
        multiplier[stone]=1+.17*cloud+.065*fine[stone]+.054*vein
    plaster=material=='plaster'
    multiplier[plaster]+= .17*broad[plaster]+.065*fine[plaster]
    cloth=material=='fabric'
    multiplier[cloth]+=.040*np.sin(sx[cloth]*326)*np.sin(sy[cloth]*297)+.05*broad[cloth]
    if ident=='globe':
        sphere=np.all(np.abs(base-[80,140,164])<.1,axis=1)|np.all(np.abs(base-[155,163,96])<.1,axis=1)
        gx,gy,gz=x[sphere],y[sphere]-.455,z[sphere]
        lon=(np.degrees(np.arctan2(gx,gz))+83+180)%360-180
        lat=np.degrees(np.arcsin(np.clip(gy/.2,-1,1)))
        chart=globe_chart()
        land=chart[np.clip(((90-lat)*2).astype(int),0,359),np.clip(((lon+180)*2).astype(int),0,719)]>0
        ink=np.minimum(np.abs((lon+15)%30-15),np.abs((lat+15)%30-15))<.57
        base[sphere]=np.where(land[:,None],[155,163,96],[80,143,157])
        multiplier[sphere]*=np.where(ink,.80,1)
    # Give each material its own body colour under neutral light.
    saturation=base.mean(axis=1,keepdims=True)
    return np.clip((saturation+(base-saturation)*1.10)*multiplier[:,None],0,255)


def occlusion(px,py,n,depth,view,scale):
    height,width=depth.shape
    amount=np.zeros(len(px))
    for radius,phase in ((.023,0),(.061,.26),(.14,.55)):
        for direction in range(6):
            angle=direction*pi/3+phase
            dx=round(radius*scale*cos(angle)); dy=round(radius*scale*sin(angle))
            xx=np.clip(px+dx,0,width-1); yy=np.clip(py+dy,0,height-1)
            dz=depth[yy,xx]-depth[py,px]
            delta=(np.column_stack(((xx-px)/scale,(yy-py)/scale,dz))@view.T)
            distance=np.maximum(1e-7,np.linalg.norm(delta,axis=1))
            horizon=np.sum(n*delta,axis=1)/distance
            amount+=np.maximum(0,horizon-.095)*np.maximum(0,1-distance/.23)
    return np.clip(amount/11,0,.56)


def render(ident,parts,yaw,view,scale,raster,fit):
    entries=[(face,n,paint,p.name.startswith('Clear_')) for p in parts for face,n,paint in p.triangles]
    source=np.array([e[0] for e in entries]); original_n=np.array([e[1] for e in entries])
    palette,index=np.unique([e[2] for e in entries],return_inverse=True)
    glass=np.array([e[3] for e in entries])
    a=yaw*pi/180; turn=np.array([[cos(a),0,-sin(a)],[0,1,0],[sin(a),0,cos(a)]])
    nodes=smooth_normals(source,original_n,index)@turn
    triangles=source@turn; normals=original_n@turn
    projected=triangles@view; light=triangles@LIGHT_VIEW
    origin,size=fit(projected.reshape(-1,3),scale,8);origin+=-origin%6;size=(size+11)//6*6
    width,height=size
    shadow_scale=230;off,shape=fit(light.reshape(-1,3),shadow_scale,18)
    shadow=np.full(tuple(shape[::-1]),-1e4,'f4')
    for j in np.flatnonzero((normals@SUN>0)&~glass):
        hit=raster(light[j],shadow_scale,off,*shape)
        if hit:
            sl,mask,d,_,_=hit; np.maximum(shadow[sl],d,where=mask,out=shadow[sl])
    depth=np.full((height,width),-1e4,'f4'); ids=np.full((height,width),-1,'i4')
    smooth=np.zeros((height,width,3),'f4'); clear_depth=np.full_like(depth,-1e4)
    for j in np.flatnonzero(normals@view[:,2]>1e-5):
        hit=raster(projected[j],scale,origin,width,height)
        if not hit: continue
        sl,mask,d,u,v=hit
        if glass[j]:
            np.maximum(clear_depth[sl],d,where=mask,out=clear_depth[sl]);continue
        mask &= d>=depth[sl]-.000001
        if not mask.any(): continue
        depth[sl][mask]=d[mask];ids[sl][mask]=j
        smooth[sl][mask]=nodes[j,0]+u[mask,None]*(nodes[j,1]-nodes[j,0])+v[mask,None]*(nodes[j,2]-nodes[j,0])
    py,px=np.where(ids>=0); idx=ids[py,px]
    pos=np.stack(((px+.5-origin[0])/scale,(py+.5-origin[1])/scale,depth[py,px]),axis=1)@view.T
    n=smooth[py,px]
    n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-6)
    geom=normals[idx]
    p=pos@LIGHT_VIEW
    uv=p[:,:2]*shadow_scale+off
    incidence=n@SUN; bias=.003+.003/(.22+np.maximum(0,geom@SUN))
    blocked=np.zeros(len(p))
    for dx,dy in ((0,0),(-1,0),(1,0),(0,-1),(0,1),(-.64,.64),(.64,.64),(-.64,-.64),(.64,-.64)):
        ix=np.clip(np.rint(uv[:,0]+dx*4.2).astype(int),0,shape[0]-1)
        iy=np.clip(np.rint(uv[:,1]+dy*4.2).astype(int),0,shape[1]-1)
        blocked+=shadow[iy,ix]>p[:,2]+bias
    visibility=1-blocked/9
    ao=occlusion(px,py,geom,depth,view,scale)
    material=finishes(ident,palette)[index[idx]]
    base=np.array([rgb(p)*255 for p in palette])[index[idx]]
    base=surface_colour(ident,base,pos@turn.T,geom@turn.T,material)
    sky=np.clip(n[:,1]*.50+.50,0,1)
    diffuse=np.maximum(incidence,0)*visibility
    ambient=(.49+.19*sky)*(1-.91*ao)
    light_rgb=ambient[:,None]*[.91,.98,1.075]+diffuse[:,None]*[.62,.54,.44]
    bounce=np.maximum(0,.55-n[:,1])*.068
    light_rgb+=bounce[:,None]*[1,.65,.39]
    halfway=unit(SUN+view[:,2]);nh=np.clip(n@halfway,0,1)
    metallic=np.isin(material,['brass','metal'])
    gloss=np.where(metallic,48,np.where(material=='glaze',38,15))
    spec=nh**gloss*np.where(metallic,123,np.where(material=='glaze',70,np.where(material=='wood',25,13)))*visibility
    rim=(1-np.clip(n@view[:,2],0,1))**3*np.maximum(0,sky)*np.where(metallic,47,12)
    colour=base*light_rgb+(spec+rim)[:,None]*[1,.94,.80]
    image=np.zeros((height,width,4),'u1')
    image[py,px,:3]=np.clip(colour,0,255).astype('u1');image[py,px,3]=255
    y,x=np.where((clear_depth>-9999)&(clear_depth>depth+.0001))
    if len(x):
        p=(np.stack(((x+.5-origin[0])/scale,(y+.5-origin[1])/scale,clear_depth[y,x]),axis=1)@view.T)@turn.T
        shine=np.exp(-((p[:,0]+p[:,1]*.57-.28)/.052)**2)
        alpha=.34+.32*shine
        col=np.array([92,158,175])+shine[:,None]*[103,77,55]
        dst=image[y,x].astype(float); out=alpha+dst[:,3]/255*(1-alpha)
        image[y,x,:3]=(col*alpha[:,None]+dst[:,:3]*(out-alpha)[:,None])/out[:,None]
        image[y,x,3]=out*255
    return Image.fromarray(image),origin
