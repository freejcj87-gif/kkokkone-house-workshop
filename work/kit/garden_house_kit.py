"""Pack the workshop GLBs into a single instanced library. All local pivots are Y-up."""
import json
import math
from pathlib import Path
import struct
from io import BytesIO
import numpy as np
from PIL import Image
from geometry import Part, write_model

ASSETS = Path(__file__).resolve().parents[2]/"outputs"/"assets"
OUT = ASSETS/"landscape"/"house-kit.glb"

def facade(kind):
    """Timber frame, glazed recess and mouldings on both sides of one wall."""
    m=Part(kind)
    wood,oak,gold,cream,sea='825138','c58653','efb855','ffe6b2','307a78'
    m.box((0,.335,0),(.995,.67,.074),'f0d1a0',.008)
    for x in (-.465,.465):
        m.moulding((x,.34,0),(.065,.68,.102),wood,.005)
    m.moulding((0,.675,0),(1,.044,.113),oak,.005)
    for s in (-1,1):
        def box(x,y,d,w,h,t,c):m.box((x,y,s*d),(w,h,t),c,.003)
        def disc(x,y,d,r,c,n=20):m.cylinder((x,y,s*d),(x,y,s*(d+.009)),r,r,c,n)
        def bar(x,y,u,v,d,w,c):m.beam((x,y,d*s),(u,v,d*s),w,c)
        box(0,.046,.043,.92,.085,.019,wood)
        if kind=='manor-glass':
            for r,c,d in [(.297,wood,.038),(.272,gold,.048),(.247,'306575',.058),(.21,'56acad',.068)]:
                disc(0,.347,d,r,c,28)
            for i in range(12):
                a=i*math.pi/6
                x,y=math.cos(a),math.sin(a)
                bar(0,.347,.248*x,.347+.248*y,.083,.012,wood)
                disc(.176*x,.347+.176*y,.086,.035,['ffca5e','f08762','98d9cf'][i%3],8)
            disc(0,.347,.09,.09,gold)
            disc(0,.347,.102,.066,cream)
            bar(0,.347,-.03,.39,.115,.012,wood)
            bar(0,.347,.047,.347,.115,.011,wood)
        elif kind=='manor-door':
            for r,d,c in [(.323,.038,wood),(.304,.049,'c69368'),(.255,.062,'752e24')]:
                disc(0,.322,d,r,c)
                box(0,.165,d,2*r,.322,.018,c)
            for i in range(-3,4):
                x=i*.068;h=.32+math.sqrt(.242**2-x*x)
                box(x,h/2,.083,.064,h,.022,'bc4b39' if i%2 else 'cc5e45')
            for a in range(11):
                t=a*math.pi/11;u=(a+.91)*math.pi/11
                bar(.29*math.cos(t),.322+.29*math.sin(t),.29*math.cos(u),.322+.29*math.sin(u),.092,.065,cream)
            for i in (-1,1):
                for j in range(3):box(.29*i,.055+.108*j,.09,.067,.1,.063,cream)
            disc(0,.411,.095,.083,wood)
            disc(0,.411,.108,.064,'88bfc4')
            m.gem((s*.147,.223,s*.116),(.023,.023,.019),gold)
        else:
            box(0,.36,.046,.656,.444,.028,wood)
            for i in range(-1,2):
                for j in range(2):
                    box(.198*i,.271+j*.18,.064,.178,.158,.019,('81b9c5','acd9d9')[j])
                    bar(.198*i-.075,.248+j*.18,.198*i+.008,.337+j*.18,.076,.009,'d8eeee')
            box(0,.143,.087,.768,.053,.136,oak)
            if kind=='manor-bakery':
                for i in range(-4,5):
                    x=.092*i;paint=cream if i%2 else 'da5d40'
                    m.beam((x,.638,s*.057),(x,.523,s*.22),.023,paint,.091)
                    m.gem((x,.513,s*.22),(.049,.054,.016),paint,10)
            else:
                for x in (-.36,.36):
                    box(x,.36,.072,.11,.43,.034,sea)
                    for k in range(7):box(x,.205+.052*k,.096,.094,.017,.016,'78afa0')
                box(0,.112,.121,.55,.075,.082,wood)
                for i in range(11):
                    x=(i-5)*.047
                    m.gem((x,.16,.14*s),(.048,.048,.043),'578454')
                    m.gem((x,.186+.02*(i%2),.166*s),(.03,.033,.026),['ff9566','fff0b3','da516d'][i%3])
    return m

def tower():
    m=Part('manor-clock')
    m.moulding((0,.706,0),(.994,.068,.994),'986545',.01)
    m.box((0,.94,0),(.59,.45,.59),'ffda9e',.025)
    for s in (-1,1):
        for a in (-1,1):
            m.box((s*.28,.94,a*.28),(.054,.47,.054),'815034')
        for radius,d,color in [(.192,.295,'825238'),(.168,.311,'ecaa43'),(.143,.327,'fff6cb')]:
            m.cylinder((0,.946,d*s),(0,.946,(d+.018)*s),radius,radius,color,24)
        for x,y in [(-.08,.987),(.024,1.062)]:m.beam((0,.946,.353*s),(x,y,.353*s),.016,'51372a')
        for y in (.86,1.025):m.box((s*.302,y,0),(.04,.112,.255),'579499',.005)
    for i in range(5):
        m.cylinder((0,1.15+.08*i,0),(0,1.25+.08*i,0),.58-.098*i,.45-.098*i,('426378','588199')[i%2],4)
    m.cylinder((0,1.52,0),(0,1.76,0),.026,.012,'ecad45')
    m.gem((0,1.738,0),(.106,.071,.046),'f3ac31')
    m.gem((.076,1.803,0),(.049,.052,.041),'ffce5c')
    m.gem((-.108,1.796,0),(.051,.083,.029),'ed8845')
    return m

def entrance():
    m=Part('manor-gate')
    for side in (-1,1):
        x=.353*side
        for i in range(6):
            m.moulding((x,i*.104+.054,0),(.15,.108,.22),['ffe4ae','eabe8f','f5d4a0'][i%3],.009)
        for y in (.054,.623,.684):
            m.moulding((x,y,0),(.206,.073,.278),'ae6944' if y>.65 else 'bc8e68',.01)
        for face in (-1,1):
            for i in range(15):
                y=.17+i*.043
                u=x+side*(.053+.061*math.sin(i*.79+face));z=face*.143
                m.gem((u,y,z),(.071,.057,.048),['478155','629547','92af54'][i%3],6)
                if i%2:
                    for j in range(5):
                        a=2*math.pi*j/5
                        m.gem((u+math.sin(a)*.034,y+math.cos(a)*.033,z+face*.044),(.038,.036,.027),'ea5670' if i%3 else 'ff9eac',6)
                    m.gem((u,y,z+face*.068),(.02,.019,.015),'ffdb64',6)
            m.beam((0,1.038,face*.257),(.402*side,.765,face*.257),.018,'efba64')
        for j in range(6):
            z=-.239+j*.096
            m.cylinder((0,1.11,z),(.482*side,.765,z),.021,.023,'5b92a2',8)
            m.gem((.481*side,.759,z),(.022,.021,.025),'e6b167',6)
        for i in range(5):
            m.beam((0,1.086,-.212+i*.096),(.475*side,.747,-.212+i*.096),.046,
                   ['357184','518b98','396277'][i%3],.1)
        for z in (-.255,.255):
            m.beam((0,1.066,z),(.472*side,.733,z),.064,'935b37')
    for j in range(12):
        a=j*math.pi/12;b=(j+.98)*math.pi/12
        m.beam((.31*math.cos(a),.546+.305*math.sin(a),0),(.31*math.cos(b),.546+.305*math.sin(b),0),
               .092,'ffe3b1' if j%2 else 'ebbf91',.199)
    m.cylinder((0,1.08,-.304),(0,1.08,.304),.052,.052,'6a9da0')
    for face in (-1,1):
        for j in range(6):
            a=j*math.pi/3
            m.gem((math.cos(a)*.05,1.004+math.sin(a)*.05,face*.28),(.043,.043,.032),'dd6860')
        m.gem((0,1.004,face*.307),(.036,.039,.025),'ffd87b')
    return m

def pool():
    m=Part('manor-pond')
    for y,r,c in [(.01,.44,'876a50'),(.031,.432,'267986'),(.049,.408,'4fb2bd')]:
        m.cylinder((0,y-.022,0),(0,y,0),r,r,c,32)
    for j in range(21):
        a=j*2*math.pi/21
        m.gem((.426*math.cos(a),.058,.426*math.sin(a)),(.076,.055+(j%3)*.011,.069),
              ['bd9f7f','9c937e','e8d1a7','8f9683'][j%4])
    for x,z in [(-.23,.01),(.07,.28),(.22,-.17),(-.155,-.225)]:
        m.cylinder((x,.052,z),(x,.059,z),.073,.07,'63965b')
        for i in range(5):
            a=i*2*math.pi/5
            m.gem((x+.024*math.cos(a),.087,z+.024*math.sin(a)),(.024,.026,.021),'ffbac7',5)
        m.gem((x,.106,z),(.013,.011,.013),'fff69d')
    for x,z in [(-.29,-.255),(-.36,-.075),(.228,-.294)]:
        for j in range(4):
            m.beam((x,.069,z),(x+.05*math.sin(j),.23+.09*math.sin(j),z+.07*math.cos(j)),.018,'699657')
        m.gem((x,.295,z),(.035,.076,.038),'ae8bd1')
    for x,z in [(-.09,.123),(.094,-.065)]:
        m.gem((x,.057,z),(.034,.012,.081),'faffa3')
        m.gem((x,.063,z-.032),(.027,.01,.039),'f98343')
        for s in (-1,1):m.gem((x+.021*s,.058,z+.082),(.022,.011,.037),'f8b558')
    return m

def sakura():
    m=Part('manor-blossom')
    m.cylinder((0,0,0),(.021,.62,-.061),.092,.058,'895039')
    for i in range(8):
        a=i*2.4;r=.29-.026*i;x=r*math.cos(a);z=r*math.sin(a);y=.65+i*.058
        m.cylinder((.021,.27+i*.047,-.041),(x,y,z),.044,.015,'8e503b')
        m.gem((x,y,z),(.185,.168,.19),['ed8c9a','f3a4ad','f8bac0','ffc2c3'][i%4],9)
        for j in range(9):
            b=j*2.4
            m.gem((x+.147*math.cos(b),y+.084*math.sin(b*4),z+.155*math.sin(b)),(.062,.07,.064),
                  ['ffb4aa','ffddd6','f58d9d'][j%3],6)
    return m

def tunnel():
    # The passenger roof and chimney must clear the inside of the arch on
    # raised rails, even when the other axle has just entered a bend.
    m=Part('rail-tunnel')
    stone=('957761','ad8d6a','c2a783','b59c83')
    for side in (-1,1):
        x=side*.361
        for i in range(5):
            m.moulding((x,.057+.112*i,0),(.154,.115,.568),stone[i%4],.006)
        for y in (.064,.538):
            m.moulding((x,y,0),(.189,.089,.62),'795942',.009)
        for z in (-.3,.3):
            m.box((x,.384,z),(.07,.108,.044),'684c38',.007)
            m.box((x,.383,z*1.07),(.056,.077,.047),'ffe29a',.005)
    for i in range(13):
        a=math.pi*i/13;b=math.pi*(i+1)/13
        r=.461 if i==6 else .433
        def pt(t,q):return (math.cos(t)*q,.566+math.sin(t)*q*.91)
        d=.322 if i==6 else .29
        m.facade([pt(a,.282),pt(b,.282),pt(b,r),pt(a,r)],-d,d,'e8c786' if i==6 else stone[(i+2)%4])
    return m

def coach(engine):
    """Short wheelbase and clipped corners for the half-tile bend radius."""
    m=Part('rail-engine' if engine else 'rail-carriage')
    sea,red,brass,cream,iron='167471','d64936','edaf41','ffdf9f','324152'
    def deck(y,z,w,h,d,cut,c):
        u=w/2;v=d/2;k=cut
        rim=[(-u+k,-v),(u-k,-v),(u,-v+k),(u,v-k),(u-k,v),(-u+k,v),(-u,v-k),(-u,-v+k)]
        m.solid([[(x,y+dy,z+t) for x,t in rim] for dy in (-h*.5,h*.5)],c)
    # All vertices below the deck belong to one of two spinning wheel sets.
    for z in (-.15,.15):
        m.cylinder((-.18,.089,z),(.18,.089,z),.023,.023,iron)
        for side in (-1,1):
            def hub(a,b,r,c):m.cylinder((a*side,.089,z),(b*side,.089,z),r,r,c,20)
            hub(.143,.18,.078,iron);hub(.18,.184,.062,red)
            for j in range(6):
                t=j*math.pi/3
                m.beam((.185*side,.089,z),(.185*side,.089+.052*math.cos(t),z+.052*math.sin(t)),.009,brass)
            hub(.184,.194,.021,brass)
    deck(.186,0,.313,.034,.477,.065,iron)
    deck(.217,0,.36,.029,.51,.082,red)
    deck(.235,0,.341,.009,.496,.082,brass)
    if engine:
        for a,b,r,c in [(-.068,.191,.115,sea),(.016,.031,.119,brass),(.136,.151,.119,brass),
                        (.183,.199,.116,brass),(.199,.208,.094,iron),(.208,.217,.034,brass)]:
            m.cylinder((0,.329,a),(0,.329,b),r,r,c,20)
        for y,h,r,q,c in [(.427,.069,.037,.044,iron),(.496,.031,.044,.062,brass),(.527,.021,.061,.061,iron)]:
            m.cylinder((0,y,.115),(0,y+h,.115),r,q,c,14)
        m.gem((0,.445,-.008),(.034,.044,.034),brass)
        deck(.307,-.121,.287,.133,.201,.042,sea)
        for x in (-.121,.121):
            for z in (-.178,-.051):m.box((x,.449,z),(.026,.166,.033),brass)
        deck(.53,-.124,.336,.033,.246,.064,red)
        deck(.552,-.124,.297,.014,.207,.052,'e97145')
        for side in (-1,1):
            m.cylinder((.09*side,.255,.195),(.09*side,.255,.221),.027,.027,cream,12)
    else:
        deck(.302,0,.319,.124,.443,.059,'d57239')
        deck(.363,0,.334,.029,.452,.066,cream)
        for side in (-1,1):
            for z in (-.156,-.052,.052,.156):m.box((side*.143,.437,z),(.023,.155,.022),cream)
            m.box((0,.389,side*.191),(.223,.07,.035),sea)
        deck(.515,0,.363,.032,.475,.071,sea)
        deck(.54,0,.311,.028,.429,.063,'329697')
        deck(.56,0,.202,.014,.354,.041,'60b4a3')
    return m

def bits(raw):
    size=struct.unpack_from('<I',raw,12)[0]
    return json.loads(raw[20:20+size]),memoryview(raw)[28+size:]

def primitive(data):
    doc,blob=bits(data)
    def read(i,fmt,dim):
        a=doc['accessors'][i]
        return np.frombuffer(blob,fmt,a['count']*dim,doc['bufferViews'][a['bufferView']].get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,dim)
    points=[];normals=[];colors=[];ids=[];base=0
    for mesh in doc['meshes']:
        for p in mesh['primitives']:
            att=p['attributes']
            if 'TEXCOORD_0' in att:
                # Re-sample the framed artwork as a small vertex-colour lattice.
                plane=read(att['POSITION'],'<f4',3)
                uv=read(att['TEXCOORD_0'],'<f4',2)
                view=doc['bufferViews'][doc['images'][0]['bufferView']]
                start=view.get('byteOffset',0)
                im=Image.open(BytesIO(blob[start:start+view['byteLength']])).convert('RGB')
                n=48
                grid=np.mgrid[:n,:n].reshape(2,-1)[::-1].T
                px=grid/(n-1)
                frame=np.linalg.lstsq(np.c_[uv,np.ones(len(uv))],plane,rcond=None)[0]
                points.append((np.c_[px,np.ones(len(px))]@frame).astype('<f4'))
                normals.append(np.tile(read(att['NORMAL'],'<f4',3)[0],(n*n,1)))
                srgb=np.asarray(im)[tuple(np.round(px*(np.array(im.size)-1)).astype(int).T[::-1])]/255.
                colors.append(np.c_[np.round(((srgb+.055)/1.055)**2.4*255),np.full(len(px),255)].astype('u1'))
                ix=np.arange(n*n).reshape(n,n)[:-1,:-1].reshape(-1,1)
                ids.append((base+ix+[0,n,n+1,0,n+1,1]).reshape(-1,1))
                base+=len(px)
                continue
            xyz=read(att['POSITION'],'<f4',3)
            points.append(xyz)
            normals.append(read(att['NORMAL'],'<f4',3))
            colors.append(read(att['COLOR_0'],'u1',4))
            ids.append(read(p['indices'],'<u2',1).astype('uint32')+base)
            base+=len(xyz)
    return tuple(np.concatenate(group) for group in (points,normals,colors,ids))

def make():
    blob=bytearray()
    doc=dict(asset=dict(version='2.0',generator='Kkokkone construction kit'),scene=0,scenes=[dict(nodes=[])],
             nodes=[],meshes=[],accessors=[],bufferViews=[],materials=[dict(name='Painted wood',doubleSided=True,
             pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.78))])
    def add(data,kind,component,**extra):
        blob.extend(bytes(-len(blob)%4))
        i=len(doc['bufferViews'])
        doc['bufferViews'].append(dict(buffer=0,byteOffset=len(blob),byteLength=data.nbytes,target=34963 if kind=='SCALAR' else 34962))
        doc['accessors'].append(dict(bufferView=i,count=len(data),componentType=component,type=kind,**extra))
        blob.extend(data.tobytes())
        return i
    def store(name,raw):
        xyz,norm,col,indices=primitive(raw)
        assert len(xyz)<65536 and np.isfinite(xyz).all() and np.isfinite(norm).all()
        pos=add(xyz,'VEC3',5126,min=xyz.min(0).tolist(),max=xyz.max(0).tolist())
        normal=add(norm,'VEC3',5126)
        colors=add(col,'VEC4',5121,normalized=True)
        cells=add(indices.astype('<u2'),'SCALAR',5123)
        i=len(doc['nodes'])
        doc['nodes'].append(dict(mesh=i,name=name,translation=[(i%15)*2.3,0,(i//15)*2.3]))
        doc['scenes'][0]['nodes'].append(i)
        prim=dict(attributes=dict(POSITION=pos,NORMAL=normal,COLOR_0=colors),indices=cells,material=0)
        doc['meshes'].append(dict(name=name,primitives=[prim]))
    new=[facade('manor-'+k) for k in ('window','door','glass','bakery')]+[tower(),entrance(),pool(),sakura(),tunnel(),coach(True),coach(False)]
    replaced={part.name for part in new}
    for shelf in ('','studio','estate','picturebook'):
        for file in sorted((ASSETS/shelf).glob('*.glb')):
            if not file.stem.startswith('material-') and file.stem not in replaced:
                store(file.stem,file.read_bytes())
    for m in new:
        class Sink:
            def write_bytes(self,b):store(m.name,b)
        write_model(Sink(),[m])
    blob.extend(bytes(-len(blob)%4))
    if len(doc['meshes'])<216:
        raise ValueError('Original workshop GLB files are missing. Keep the packed house-kit.glb for the web build.')
    doc['buffers']=[dict(byteLength=len(blob))]
    body=json.dumps(doc,separators=(',',':')).encode()
    body+=b' '*(-len(body)%4)
    OUT.write_bytes(struct.pack('<4sIII4s',b'glTF',2,len(blob)+len(body)+28,len(body),b'JSON')+body+struct.pack('<I4s',len(blob),b'BIN\0')+blob)
    print(len(doc['meshes']), 'meshes,',len(blob),'bytes')

if __name__=='__main__': make()
