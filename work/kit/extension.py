"""Build the workshop's rose arch, star lantern and flowering roof. Run with -B."""
from math import cos, pi, sin
from pathlib import Path
import json
import struct

import numpy as np
from PIL import Image, ImageDraw, ImageFont

from geometry import Part, unit, write_model
from models import ground, roof, wall_and_door
from export_kit import OUT, SIZE, VIEW, all_points, flat, picture, rig, validate_glb

HERE = Path(__file__).resolve().parent
FERN = ('#477957', '#689564', '#91ad68', '#b0bc6f')
PINK = ('#bd5368', '#da7180', '#ef958e', '#ffd1ae')
ROSE = ('#c14c65', '#ed7881', '#f49391', '#ffc2a5')
CREAM = ('#e6bd75', '#fff0bc', '#fff6d7', '#ffd564')
GREEN_TILES = ('#83a46e', '#95b27e', '#73986c', '#a6ba7c', '#768e64', '#9eb574')


def basis(normal):
    normal = unit(normal)
    right = unit(np.cross((0,1,0),normal))
    return right, np.cross(normal,right), normal


def leaf(part, start, tip, normal, width, paint):
    start, tip, normal = np.array(start), np.array(tip), unit(normal)
    side = unit(np.cross(normal,tip-start)) * width
    mid = start + .50*(tip-start)
    ring = np.array([start,mid+side,tip,mid-side])
    ridge = mid + normal*.34*width
    for i in range(4):
        triangle = np.array([ring[i],ring[(i+1)%4],ridge]); n=unit(np.cross(triangle[1]-triangle[0],triangle[2]-triangle[0]))
        if np.dot(n,normal)<0: triangle,n=triangle[::-1],-n
        part.triangles.append((triangle,n,paint))
        underside = triangle[::-1]-normal*.01
        part.triangles.append((underside,-n,paint))
    for i in range(4):
        edge=ring[(i+1)%4]-ring[i]
        n=unit(np.cross(edge,normal));a,b=ring[i],ring[(i+1)%4]
        if np.dot(n,(a+b)/2-mid)<0:n=-n;a,b=b,a
        part.triangles += [(np.array([a,b,b-normal*.01]),n,paint),(np.array([a,b-normal*.01,a-normal*.01]),n,paint)]


def flower(part, center, radius, normal, palette=ROSE, layered=True, rotation=0):
    center = np.asarray(center,dtype=float)
    right,up,n = basis(normal)
    # Folded, overlapping outer petals and a raised heart remain legible as a small sprite.
    tiers = [(1,5,0),(.56,4,.54)] if layered else [(1,6,0)]
    for level,(scale,count,stagger) in enumerate(tiers):
        for i in range(count):
            a = 2*pi*i/count + rotation + stagger
            d = right*cos(a)+up*sin(a)
            t = -right*sin(a)+up*cos(a)
            x = center + n*radius*level*.24
            petal = [(0,.16,.0),(-.37,.46,.07),(-.40,.76,.20),(-.21,.98,.23),(.16,1.03,.36),(.42,.75,.18),(.34,.47,.03)]
            ring = np.array([x+radius*scale*(u*t+v*d+h*n) for u,v,h in petal]);
            part.solid([ring-n*radius*.10,ring], palette[(i+level)%2+1]);
    root = center+n*radius*(.34 if layered else .12)
    part.cylinder(root,root+n*radius*.20,radius*(.24 if layered else .30),radius*(.19 if layered else .21),palette[3],8)


def stem(part, points, width=.025, paint='#5a8258'):
    for a,b in zip(points,points[1:]):
        part.cylinder(a,b,width,width*.86,paint,6)


def arch():
    frame,vines = Part('Rose_arch_trellis'),Part('Climbing_rose_canopy')
    for side in (-1,1):
        x = side*.78
        frame.box((x,.07,0),(.39,.14,.74),'#a1a18a',.045)
        for z in (-.22,.22):
            frame.box((x,.73,z),(.13,1.28,.14),'#bc925e',.026)
            frame.box((x,.23,z),(.182,.24,.20),'#598a79',.022)
        for y in (.43,.84,1.21):
            frame.beam((x,y,-.24),(x,y,.24),.069,'#d4a570')
        for y in (.40,.82):
            frame.beam((x,y,-.20),(x,y+.41,.20),.047,'#c79c67')
            frame.beam((x,y,.20),(x,y+.41,-.20),.047,'#c79c67')
    arc = [(-.78*cos(i*pi/10),1.35+.59*sin(i*pi/10)) for i in range(11)]
    for z in (-.22,.22):
        for a,b in zip(arc,arc[1:]):
            frame.beam((*a,z),(*b,z),.14,'#619180' if z>0 else '#638774',.16)
    for i in (0,2,4,6,8,10):
        x,y=arc[i];frame.beam((x,y,-.30),(x,y,.30),.073,'#b68958')
    # Leafy ropes curve around the trellis. The middle remains open to walk through.
    ivy=[(-.83,.21,.18),(-.87,.50,.27),(-.74,.81,.32),(-.82,1.10,.21),(-.73,1.41,.29),(-.49,1.72,.31),(-.16,1.87,.32),(.21,1.94,.27),(.58,1.72,.27),(.77,1.46,.30),(.75,1.17,.22),(.84,.92,.19)]
    stem(vines,ivy,.034,'#65815a')
    for i,(x,y,z) in enumerate(ivy):
        for j,dx in enumerate((-.155,.14)):
            leaf(vines,(x,y,z),(x+dx,y+.117-(i%2)*.021,z+.055),(-.24,.65,1),.064,FERN[(i+j)%4])
        if 1<i<10:
            leaf(vines,(x,y,z),(x-.08,y+.045,z+.20),(-.3,.8,.7),.071,FERN[(i+2)%4])
    blooms=[(-.84,.63,.29,.135),(-.75,1.11,.30,.164),(-.67,1.52,.30,.185),(-.38,1.80,.30,.18),(-.04,1.94,.30,.164),(.27,1.89,.30,.159),(.62,1.63,.30,.18),(.79,1.31,.32,.147)]
    for i,(x,y,z,r) in enumerate(blooms):
        flower(vines,(x,y,z+.042),r,(-.24,.55,1),ROSE if i%3 else PINK,True,i*.70)
    return [frame,vines]


def star_mesh(part, center, outer, thickness, shiny=False):
    right,up,normal=basis((-.42,.12,1));center=np.array(center)
    outline=[]
    for i in range(10):
        a=pi*.5+i*pi/5; r=outer*(1 if i%2==0 else .46)
        outline.append(center+(right*cos(a)+up*sin(a))*r)
    back=[v-normal*thickness for v in outline]
    tip=center+normal*outer*.22
    paints=('#ffed96','#ffd26a','#ffdf76','#fff2a6') if shiny else ('#be894b','#ce9d52','#be894b','#ce9d52')
    for i in range(10):
        j=(i+1)%10
        for pts,paint in (([outline[i],outline[j],tip],paints[i%4]),([back[j],back[i],center-normal*thickness],paints[1]),([back[i],back[j],outline[j]],paints[1]),([back[i],outline[j],outline[i]],paints[1])):
            tri=np.array(pts);n=unit(np.cross(tri[1]-tri[0],tri[2]-tri[0]));part.triangles.append((tri,n,paint))


def lantern():
    post, frame, glass = Part('Rustic_post'),Part('Lantern_brass_and_enamel'),Part('Luminous_star_glass')
    x,z=.34,-.04
    post.box((x,.068,z),(.51,.136,.46),'#a2a18c',.042)
    post.box((x,.234,z),(.227,.272,.219),'#749080',.028)
    post.box((x,1.10,z),(.158,1.82,.153),'#b88453',.022)
    post.box((x,.39,z),(.231,.07,.23),'#e2ae6e',.022)
    post.box((-.055,1.909,z),(.97,.146,.161),'#956e4e',.022)
    post.beam((.294,1.46,z),(-.17,1.85,z),.096,'#b98c5c',.095)
    post.box((x,2.015,z),(.207,.071,.196),'#dba961',.022)
    for y in (1.898,.29):
        post.cylinder((x,y,.039),(x,y,.07),.034,.03,'#e7be76',8)
    lx=-.398
    frame.cylinder((lx,1.77,z),(lx,1.86,z),.026,.026,'#775e48',7)
    frame.cylinder((lx,1.74,z),(lx,1.79,z),.066,.040,'#cfa158',8)
    frame.cylinder((lx,1.66,z),(lx,1.755,z),.212,.066,'#448378',8)
    frame.cylinder((lx,1.633,z),(lx,1.675,z),.224,.210,'#6c9d82',8)
    frame.cylinder((lx,1.425,z),(lx,1.653,z),.029,.048,'#bc9756',8)
    front=unit((-.42,.12,1))
    center=np.array([lx,1.112,z]);star_mesh(frame,center,.397,.121)
    star_mesh(glass,center+front*.031,.346,.035,True)
    frame.cylinder((lx,.687,z),(lx,.976,z),.032,.041,'#c49c60',8)
    frame.cylinder((lx,.673,z),(lx,.70,z),.107,.104,'#5d9284',8)
    frame.gem((lx,.630,z),(.07,.069,.07),'#dbad61',8)
    return [post,frame,glass]


def add_emission(path):
    raw=path.read_bytes();size=struct.unpack_from('<I',raw,12)[0]
    doc=json.loads(raw[20:20+size]); tail=raw[20+size:]
    mat=dict(name='Warm luminous yellow glass',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.60),emissiveFactor=[.40,.21,.035]);doc['materials'].append(mat)
    for m in doc['meshes']:
        if m['name']=='Luminous_star_glass':m['primitives'][0]['material']=len(doc['materials'])-1
    blob=json.dumps(doc,separators=(',',':')).encode();blob+=b' '*(-len(blob)%4)
    path.write_bytes(struct.pack('<4sII',b'glTF',2,20+len(blob)+len(tail))+struct.pack('<I4s',len(blob),b'JSON')+blob+tail)


def flowering():
    plants=Part('Living_roof_vines_and_flowers')
    def y(x):return 3.31-1.14*abs(x)/1.72+.125
    for path in [[(-1.45,-.97),(-1.28,-.69),(-1.01,-.57),(-.86,-.27),(-.71,-.09),(-.69,.27),(-.71,.61),(-.49,.89),(-.35,1.18)], [(-1.54,.18),(-1.31,.49),(-1.09,.65),(-.91,.92),(-.68,1.16)],[(.26,-1.18),(.31,-.83),(.57,-.65),(.67,-.43),(.97,-.17),(1.21,.07)]]:
        stem(plants,[(x,y(x),z) for x,z in path],.032,'#557c57')
        for i,(x,z) in enumerate(path):
            normal=(-.56,.83,0) if x<0 else (.56,.83,0)
            for j,(dx,dz) in enumerate(((-.10,-.153),(.14,.085))):
                leaf(plants,(x,y(x)+.014,z),(x+dx,y(x+dx)+.043,z+dz),normal,.064,FERN[(i+j+1)%4])
    for i,(x,z,r,p) in enumerate([(-1.40,-.82,.195,ROSE),(-.99,-.47,.22,CREAM),(-.70,.13,.23,ROSE),(-.61,.74,.178,CREAM),(-.37,1.09,.17,PINK),(-1.42,.37,.175,CREAM),(-.99,.82,.19,ROSE),(.29,-.90,.154,PINK),(.73,-.41,.175,CREAM),(1.09,-.07,.128,ROSE)]):
        flower(plants,(x,y(x)+.031,z),r,(-.56,.82,.17) if x<0 else (.55,.82,.14),p,False,i*.35)
    return [ground(),wall_and_door(),roof(GREEN_TILES),plants]


def main():
    common=rig(all_points(flat([ground(),wall_and_door(),roof()])),VIEW,SIZE*2)
    records=[]
    for stem_name,parts in [('rose-arch',arch()),('star-lantern',lantern()),('house-roof-floral',flowering())]:
        tris=flat(parts);points=all_points(tris)
        camera=common if stem_name=='house-roof-floral' else rig(points,VIEW,SIZE*2,.82)
        glb=OUT/(stem_name+'.glb'); png=OUT/(stem_name+'.png'); write_model(glb,parts)
        if stem_name=='star-lantern':add_emission(glb)
        bbox=picture(tris,camera,png)
        row=dict(asset=stem_name,triangles=len(tris),nodes=validate_glb(glb),png_size=[SIZE,SIZE],png_origin_xy=np.round(camera[1]/2,2).tolist(),png_pixels_per_world_unit=round(float(camera[0]/2),2),alpha_bbox=list(bbox),world_min=points.min(axis=0).round(4).tolist(),world_max=points.max(axis=0).round(4).tolist())
        assert row['world_min'][1]==0.0
        if stem_name=='house-roof-floral':assert row['png_origin_xy']==[320.0,466.91]
        records.append(row);print(stem_name,row['png_origin_xy'],bbox,flush=True)
    (HERE/'extension-metrics.json').write_text(json.dumps(records,indent=2)+'\n',encoding='utf8')
    board=Image.new('RGB',(1320,496),'#f7f0e1');d=ImageDraw.Draw(board)
    captions=('장미 덩굴문','별빛 정원등','꽃이 핀 초록 지붕');font=ImageFont.truetype('C:/Windows/Fonts/malgunbd.ttf',25)
    for i,r in enumerate(records):
        with Image.open(OUT/(r['asset']+'.png')) as im:
            image=im.resize((395,395),Image.Resampling.LANCZOS)
            board.paste(image,(i*440+23,13),image)
        d.text((i*440+220,444),captions[i],anchor='mm',font=font,fill='#344d41')
    board.save(HERE/'extensions-preview.png')


if __name__=='__main__':main()
