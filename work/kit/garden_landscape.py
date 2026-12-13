"""Build the editable stream garden and export the same linked meshes used in-game.

Run in Blender background mode with --python garden_landscape.py. The unit is one
building cell. Modelling coordinates below use Y up, as in glTF and the web player.
"""
import bpy
import math
import random
from pathlib import Path
from mathutils import Vector

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'outputs/assets/landscape'
OUT.mkdir(parents=True,exist_ok=True)
random.seed(3417)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
sin,cos,pi=math.sin,math.cos,math.pi
R=random.Random(742)
SEA=-.46
def clamp(x): return min(1,max(0,x))
def smooth(x):
    x=clamp(x)
    return x*x*(3-2*x)
def mix(a,b,t): return tuple(p+(q-p)*t for p,q in zip(a,b))
def rgb(s): return tuple(int(s[i:i+2],16)/255 for i in (0,2,4))
def tint(c,k): return tuple(clamp(v*k) for v in c)
def pos(p): return (p[0],-p[2],p[1])
def stream(z):
    bend=1.15*sin((z+.8)*.33)+.46*sin(.70*z-.7)
    return -2.92+bend-.50*smooth((bend-.32)/1.08)
def path_z(x): return 7.45+1.52*sin(x*.32+.43)+.52*sin(x*.7-.9)
def path_x(z): return 24.65+.45*sin(z*.4-1.3)+.22*cos(z*.61)
def shore(x,z):
    # Rounded, uneven coast with a sheltered cove on the eastern shore.
    ax=abs(x-10.1)-17.6
    az=abs(z-11.4)-16.1
    d=2.9-math.hypot(max(ax,0),max(az,0))-min(0,max(ax,az))
    return d+.64*sin(x*.64+z*.35)+.49*sin(z*.94-x*.23)
def stream_bank(x,z):
    width=1.14+.3*sin(z*.39)+.18*cos(z*.72)
    # The east bank levels off before the western edge of any buildable cell.
    return max(abs(x-stream(z))-width,x+1.30)
def cove(x,z):
    return (math.hypot((x-29.8)*.75,(z-12.8)*.54)-2.5)*1.5
def terrain(x,z):
    d=min(shore(x,z),stream_bank(x,z),cove(x,z))
    high=max(-.5-x,x-23.5,-.5-z,z-23.5,0)
    hill=.58+.39*sin(x*.70+z*.48)+.24*sin(z*.95-x*.53)
    hill+=2.75*math.exp(-((x+6.9)/2.3)**2-((z-6.5)/4.8)**2)
    hill+=2.5*math.exp(-((x-16)/6.0)**2-((z+4.8)/2.8)**2)
    hill*=smooth(high/2.8)
    inland=-.008+smooth(high/1.3)*(-.037+.021*sin(x*.81+z*.57))+hill
    h=-1.05+.12*sin(x*1.2-z*.71)
    return h+(inland-h)*smooth((d+.66)/1.44)

assert all(-.085<terrain(x/2,z/2)<0 for x in range(-1,48) for z in range(-1,48)), 'Uneven buildable land'
def road(x,z):
    # Paths lead TO the children's garden. No fixed path crosses a bedroom/rail.
    bridge=max(abs(z-path_z(x))-.53,x+.58)
    lane=abs(x-path_x(z))-.36
    ridge=abs(z+1.32+.29*sin(x*.51))-.42
    return min(bridge,lane,ridge)
def ground_color(x,z,h):
    d=min(shore(x,z),stream_bank(x,z),cove(x,z))
    inland=smooth((d-.25)/.72)
    m=.50+.22*sin(.41*x+.15*z)+.16*sin(.70*z-.23*x)+.12*cos(1.8*z+.83*x)
    lawn=mix(rgb('78a579'),rgb('c3d98f'),clamp(m))
    edge=min(x+.5,23.5-x,z+.5,23.5-z)
    lawn=mix(lawn,rgb('679577'),.55*smooth((.6-edge+.2*sin(x+z))/1.45))
    # Valley-bottom grasses, the sunlit meadow and the cooler woodland understory.
    lawn=mix(lawn,rgb('849f7b'),.43*math.exp(-((x-1)/4.2)**2))
    lawn=mix(lawn,rgb('d0c28b'),.36*smooth((x-14)/7)*(.5+.5*cos(z*.42)))
    dry=smooth((.20-road(x,z))/.44)
    dirt=mix(rgb('bea483'),rgb('dac8a4'),.50+.22*sin(x*2+.7*z)+.14*cos(2.7*z))
    lawn=mix(lawn,dirt,dry)
    bank=mix(rgb('747f77'),rgb('b8ac8b'),smooth((h+.61)/.54))
    return tint(mix(bank,lawn,inland),R.uniform(.972,1.028))

SURFACES=['Meadow','Water','Rock','Foliage','Wood','Flowers','Sand']
mats=[]
for kind in SURFACES:
    mat=bpy.data.materials.new(kind)
    mat.use_nodes=True
    bs=mat.node_tree.nodes.get('Principled BSDF')
    vc=mat.node_tree.nodes.new('ShaderNodeVertexColor')
    vc.layer_name='Color'
    mat.node_tree.links.new(vc.outputs['Color'],bs.inputs['Base Color'])
    bs.inputs['Roughness'].default_value={'Water':.17,'Wood':.72}.get(kind,.88)
    if kind in ('Water','Meadow','Rock'):
        nodes=mat.node_tree.nodes;link=mat.node_tree.links.new
        coordinates=nodes.new('ShaderNodeNewGeometry')
        uv=nodes.new('ShaderNodeVectorMath');uv.operation='MULTIPLY'
        uv.inputs[1].default_value=(1.5,5.7,1.0) if kind=='Water' else (1.,1.,1.)
        link(coordinates.outputs['Position'],uv.inputs[0])
        noise=nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value={'Water':1.9,'Meadow':7.8,'Rock':11}[kind]
        noise.inputs['Detail'].default_value=2.3
        link(uv.outputs[0],noise.inputs['Vector'])
        bump=nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.20
        bump.inputs['Distance'].default_value=.025 if kind=='Water' else .019
        link(noise.outputs['Fac'],bump.inputs['Height']);link(bump.outputs['Normal'],bs.inputs['Normal'])
    mat['surface']=kind
    mats.append(mat)

class Mesh:
    def __init__(self):
        self.v=[]; self.col=[]; self.f=[]; self.mat=[]; self.soft=[]
    def vertex(self,p,color):
        self.v.append(pos(p));self.col.append(color)
        return len(self.v)-1
    def face(self,indices,mat,soft=True):
        self.f.append(indices);self.mat.append(mat);self.soft.append(soft)
    def finish(self,name):
        data=bpy.data.meshes.new(name)
        data.from_pydata(self.v,[],self.f);data.update()
        used=sorted(set(self.mat))
        for m in used:data.materials.append(mats[m])
        indices={m:i for i,m in enumerate(used)}
        for p,m,s in zip(data.polygons,self.mat,self.soft):
            p.material_index=indices[m];p.use_smooth=s
        attr=data.color_attributes.new(name='Color',type='BYTE_COLOR',domain='POINT')
        attr.data.foreach_set('color_srgb',[value for c in self.col for value in (*c,1)])
        data.color_attributes.active_color=attr
        return data
    def blob(self,at,radius,color,mat=2,sides=9,rings=5,rough=.14,soft=True):
        x,y,z=at;rx,ry,rz=radius;rot=R.random()*pi
        grid=[]
        for j in range(rings+1):
            lat=pi*(j/rings-.5);row=[]
            for k in range(sides):
                a=rot+2*pi*(k+.13*(j%2))/sides
                t=R.uniform(1-rough,1+rough)
                radial=max(.025,cos(lat))*t
                q=(x+rx*radial*cos(a),y+ry*sin(lat)*(1+R.uniform(-.6,.6)*rough),z+rz*radial*sin(a))
                shade=R.uniform(.94,1.06)*(.86+.14*(j/rings)) if mat==3 else R.uniform(.95,1.05)
                row.append(self.vertex(q,tint(color,shade)))
            grid.append(row)
        for j in range(rings):
            for k in range(sides):
                l=(k+1)%sides
                self.face([grid[j][k],grid[j+1][k],grid[j+1][l],grid[j][l]],mat,soft)
        self.face(grid[-1][::-1],mat,soft);self.face(grid[0],mat,soft)
    def limb(self,a,b,r0,r1,color,mat=4,n=7):
        start,end=Vector(a),Vector(b)
        axis=(end-start).normalized()
        i=axis.cross(Vector((0,1,0)) if abs(axis.y)<.94 else Vector((1,0,0))).normalized()
        j=axis.cross(i)
        rows=[]
        for p,r in ((start,r0),(end,r1)):
            rows.append([self.vertex(p+(i*cos(k*2*pi/n)+j*sin(k*2*pi/n))*r,tint(color,.96+.065*cos(k*2*pi/n))) for k in range(n)])
        for k in range(n):
            l=(k+1)%n
            self.face((rows[0][k],rows[0][l],rows[1][l],rows[1][k]),mat)
        self.face(rows[1],mat);self.face(rows[0][::-1],mat)
    def leaf(self,base,tip,width,col,mat=3):
        a,b=Vector(base),Vector(tip)
        u=b-a; side=Vector((-u.z,0,u.x))
        if side.length<.0001:side=Vector((1,0,0))
        side.normalize(); mid=a+u*.49
        ids=[self.vertex(p,tint(col,k)) for p,k in [(a,.85),(mid+side*width,1),(mid+Vector((0,width*.35,0)),1.09),(b,1.04),(mid-side*width,.96)]]
        for tri in [(0,1,2),(1,3,2),(2,3,4),(0,2,4)]:self.face(tuple(ids[i] for i in tri),mat)

collections={}
def place(data,name,x,h,z,yaw=0,scale=1,group='Landscape',clear=0):
    if group not in collections:
        coll=bpy.data.collections.new(group);scene.collection.children.link(coll);collections[group]=coll
    ob=bpy.data.objects.new(name,data);collections[group].objects.link(ob)
    ob.location=pos((x,h,z));ob.rotation_euler.z=yaw;ob.scale=(scale,)*3
    if clear:ob['clearance']=clear*scale
    return ob

def slab(name,x0,z0,x1,z1,step,water=False):
    m=Mesh();nx=round((x1-x0)/step);nz=round((z1-z0)/step)
    for j in range(nz+1):
        for i in range(nx+1):
            x=x0+(x1-x0)*i/nx;z=z0+(z1-z0)*j/nz;h=terrain(x,z)
            if water:
                color=mix(rgb('397c83'),rgb('a4cec0'),smooth((h+1.14)/.77))
                exterior=max(-6-x,x-31,-7-z,z-29,0)
                color=mix(color,rgb('538c92'),smooth(exterior/4))
                m.vertex((x,SEA,z),color)
            else:m.vertex((x,h,z),ground_color(x,z,h))
    for j in range(nz):
        for i in range(nx):
            k=j*(nx+1)+i
            if water or max(terrain(x0+(i+.5)*step,z0+(j+.5)*step),-1.2)>-.99:
                m.face((k,k+nx+1,k+nx+2,k+1),1 if water else 0)
    if m.f:place(m.finish(name),name,0,0,0,group='Water and land')

# Four terrain quadrants make distant parts independently cullable.
for x in [-12,12]:
    for z in [-12,12]:
        slab('Bank %d %d'%(x,z),x,z,x+24,z+24,.25)
slab('Cove and creek',-12,-12,36,36,.5,True)
sea=Mesh()
for x0,z0,x1,z1 in [(-520,-520,520,-12),(-520,36,520,520),(-520,-12,-12,36),(36,-12,520,36)]:
    sea.face(tuple(sea.vertex(p,rgb('538c92')) for p in [(x0,SEA,z0),(x0,SEA,z1),(x1,SEA,z1),(x1,SEA,z0)]),1)
place(sea.finish('Open lake'),'Open lake',0,0,0,group='Water and land')

def crown(m,center,radius,col,species):
    cx,cy,cz=center;rx,ry,rz=radius
    m.blob(center,(rx*.93,ry*.91,rz*.93),col,3,13,7,.167,True)
    # Small tufts break up the larger volume along the silhouette.
    state=R.getstate()
    for j in range(14):
        a=j*2.40;v=R.uniform(-.46,.94);u=math.sqrt(1-v*v)
        at=(cx+.78*cos(a)*u*rx,cy+v*ry*.84,cz+.78*sin(a)*u*rz)
        r=R.uniform(.23,.42)
        m.blob(at,(rx*r,ry*r*.73,rz*r),tint(col,.95+v*.14+R.random()*.12),3,6,3,.18)
    R.setstate(state)
    for _ in range(39 if species!='willow' else 30):
        a=R.uniform(0,2*pi);v=R.uniform(-.69,1)
        u=math.sqrt(1-v*v)
        bx=cx+cos(a)*u*rx;by=cy+v*ry;bz=cz+sin(a)*u*rz
        length=R.uniform(.085,.21);c=tint(col,R.uniform(.97,1.11))
        m.leaf((bx,by,bz),(bx+cos(a)*length,by+R.uniform(-.06,.08),bz+sin(a)*length),length*.23,c)
        if species=='willow':
            m.leaf((bx,by,bz),(bx+.1*cos(a),by-R.uniform(.28,.81),bz+.1*sin(a)),.061,tint(c,.97))
def tree(species,name):
    m=Mesh()
    trunk=rgb('776550') if species!='birch' else rgb('dad5b7')
    cols={'oak':['527659','64865a','779153','91a061'],
          'birch':['84985d','a4b367','739360'],
          'willow':['719077','719973','96ab78'],
          'blossom':['e8b9b4','daa1a6','f1cdc0','c6989a']}[species]
    top={'oak':2.95,'willow':2.95,'birch':3.75,'blossom':2.60}[species]
    m.limb((0,-.04,0),(.13,top*.43,-.05),.17 if species!='birch' else .094,.103,trunk)
    m.limb((.13,top*.43,-.05),(-.06,top*.76,.04),.113,.055,trunk)
    for j in range(5):
        a=j*2*pi/5+.24
        m.limb((.025,.26,-.012),(.31*cos(a),.009,.31*sin(a)),.108,.024,tint(trunk,.89))
    if species=='birch':
        for y in [.21,.53,.91,1.16]:
            m.limb((.1*y,y,-.025*y),(.1*y,y+.04,-.025*y),.109,.098,rgb('8b8b76'),n=5)
    for k in range(9):
        a=k*2.39996+R.uniform(-.34,.34);up=k/9
        spread=(1.03 if species in ('oak','willow') else .82)*(1-up*.56)
        cx=spread*cos(a);cz=spread*sin(a);cy=top*(.63+.35*up)+R.uniform(-.10,.10)
        elbow=(cx*.65,cy-.56,cz*.58)
        m.limb((.06,top*(.32+.33*up),0),elbow,.079*(1-up*.32),.047,trunk)
        m.limb(elbow,(cx,cy,cz),.05,.023,trunk)
        rad=R.uniform(.58,.78)*(1-up*.24)
        crown(m,(cx,cy,cz),(rad,rad*(.70 if species=='oak' else .88),rad*.92),rgb(R.choice(cols)),species)
    crown(m,(-.04,top+.08,.06),(.61,.51,.59),rgb(cols[-1]),species)
    return m.finish(name)
def pine(name):
    m=Mesh();c=rgb('735c45')
    m.limb((0,0,0),(.04,3.65,.02),.15,.03,c)
    for layer in range(7):
        y=.91+layer*.41;spread=1.12*(1-layer*.126)
        for k in range(7):
            a=k*2*pi/7+layer*.58+R.uniform(-.13,.13)
            length=spread*R.uniform(.80,1.1);dx,dz=cos(a),sin(a)
            base=(.03,y+.33,.02);tip=(length*dx,y-.12,length*dz)
            m.limb((.02,y+.22,0),tip,.049,.016,c,n=5)
            side=Vector((-dz,0,dx));axis=Vector((dx,0,dz));p=Vector(base)
            cc=rgb(R.choice(['456952','52765e','5f8163','6e8e6e']))
            for j in range(4):
                v=j/4; mid=p+axis*length*v+Vector((0,-v*.38,0))
                for sign in (-1,1):
                    end=mid+axis*(length*.39)+sign*side*length*(.28-v*.17)+Vector((0,-.18+.1*v,0))
                    m.leaf(mid,end,length*.21*(1-v*.55),tint(cc,.92+layer*.025))
    return m.finish(name)
def rock(name,moss):
    m=Mesh()
    for x,y,z,rx,ry,rz in [(-.27,.25,.07,.55,.45,.46),(.25,.17,-.08,.42,.32,.41),(.10,.08,.39,.29,.19,.24)]:
        c=rgb(R.choice(['858d87','a4a397','a6a297','909795']))
        m.blob((x,y,z),(rx,ry,rz),c,2,11,6,.15,True)
        if moss:m.blob((x-.03,y+ry*.67,z+.018),(rx*.78,.10,rz*.69),rgb('83936c'),3,11,4,.13)
    return m.finish(name)
def fern(m,x,z,scale=1):
    for a in [i*.897+R.uniform(-.2,.2) for i in range(7)]:
        dx,dz=cos(a)*scale,sin(a)*scale
        col=rgb(R.choice(['537e5c','719455','829e62']))
        for k in range(1,7):
            q=k/7;start=(x+dx*.54*q,scale*(.08+.43*sin(q*1.78)),z+dz*.54*q)
            for side in [-1,1]:
                reach=.20*(1-q*.66);end=(start[0]+dx*.12-side*dz*reach,start[1]+.04*scale,start[2]+dz*.12+side*dx*reach)
                m.leaf(start,end,.038*scale,col)
def flowers(name,pal):
    m=Mesh()
    for i in range(27):
        a=R.uniform(0,2*pi);r=R.uniform(.03,.63);x,z=cos(a)*r,sin(a)*r
        h=R.uniform(.12,.32);dx,dz=cos(a)*.045,sin(a)*.045
        m.limb((x,-.02,z),(x+dx,h,z+dz),.010,.007,rgb('698851'),n=4)
        m.leaf((x,.02,z),(x+dz*2,h*.67,z-dx*2),.023,rgb('799663'))
        for k in range(5):
            b=2*pi*k/5;ex=x+dx;ez=z+dz
            m.leaf((ex,h,ez),(ex+cos(b)*.055,h+.024,ez+sin(b)*.055),.024,rgb(R.choice(pal)),5)
        m.blob((x+dx,h+.016,z+dz),(.024,.018,.024),rgb('daa651'),5,5,2,0)
    return m.finish(name)
def reeds(name):
    m=Mesh()
    for i in range(29):
        a=R.uniform(0,2*pi);r=R.uniform(.03,.56);x,z=r*cos(a),r*sin(a);h=R.uniform(.20,.85)
        c=rgb(R.choice(['71845a','8a9869','778d69']))
        m.leaf((x,-.1,z),(x+.17*cos(a),h,z+.17*sin(a)),.037,c)
        if i%4==0:
            m.limb((x,0,z),(x,h+.18,z),.013,.010,c,n=4)
            m.limb((x,h-.06,z),(x,h+.14,z),.027,.022,rgb('907354'),n=6)
    return m.finish(name)
def ferns(name):
    m=Mesh()
    fern(m,-.19,.05,1);fern(m,.25,-.15,.75);fern(m,.31,.3,.49)
    return m.finish(name)
def bridge(name):
    m=Mesh()
    def rise(x):return .12+.41*max(0,1-(x/2.25)**2)
    for i in range(19):
        x=-2.14+i*.236;h=rise(x)
        # Bevelled, irregular plank edges give the deck a readable thickness.
        c=rgb(R.choice(['ad8961','b99369','bd9c72','b8956a']))
        a=min(.12,.093+R.random()*.016);w=.54+R.random()*.055
        rows=[[m.vertex((x+dx,h+dy,z),tint(c,f)) for dx,z in [(-a,-w),(-a,w),(a,w),(a,-w)]] for dy,f in [(-.095,.76),(0,1)]]
        m.face(rows[1],4,False)
        for k in range(4):m.face((rows[0][k],rows[1][k],rows[1][(k+1)%4],rows[0][(k+1)%4]),4,False)
    for z in (-.49,.49):
        pts=[-2.20,-1.12,0,1.12,2.20];rail=rgb('896e4f')
        for x in pts:m.limb((x,-.91 if abs(x)>1 else .16,z),(x,rise(x)+.59,z),.075,.064,rail,n=8)
        for a,b in zip(pts,pts[1:]):
            m.limb((a,rise(a)+.53,z),(b,rise(b)+.53,z),.049,.048,rgb('ba9869'),n=8)
            m.limb((a,rise(a)-.08,z),(b,rise(b)-.08,z),.093,.087,rail,n=7)
    return m.finish(name)
def flagstones(name):
    m=Mesh()
    for x,z,r in [(-.23,.04,.22),(.17,-.09,.19),(.03,.20,.13)]:
        m.blob((x,.035,z),(r,.065,r*.72),rgb(R.choice(['bbb4a0','a5aa97','c9bea7'])),2,7,3,.12,False)
    return m.finish(name)
def waterlilies():
    m=Mesh()
    for x,z,r in [(-.32,.03,.26),(.06,-.21,.21),(.22,.16,.16),(-.12,.35,.10),(.43,-.04,.085)]:
        mid=m.vertex((x,.016,z),rgb('89a782'))
        col=R.choice(['719c83','7b9f79','78a38a'])
        rim=[]
        for i in range(15):
            a=.21+i*(2*pi-.47)/14
            rim.append(m.vertex((x+cos(a)*r,.021+.013*sin(3*a),z+r*.82*sin(a)),tint(rgb(col),1+.07*cos(a))))
        for i in range(14):m.face((mid,rim[i+1],rim[i]),3)
    for ring in range(2):
        for i in range(7):
            a=i*2*pi/7+ring*.34;l=.115-.033*ring
            m.leaf((-.29,.035+ring*.023,.035),(-.29+l*cos(a),.079+.039*ring,.035+l*sin(a)),.041,
                   rgb('e3adad' if not ring else 'ffe6d6'),5)
    m.blob((-.29,.103,.035),(.030,.025,.030),rgb('e8b771'),5,8,3,.04)
    return m.finish('Water lilies')

def pavilion():
    m=Mesh()
    def block(x,y,z,rx,ry,rz,col,mat):
        rings=[]
        for dy in (-ry,ry):
            rings.append([m.vertex((x+dx,y+dy,z+dz),tint(rgb(col),1 if dy>0 else .80))
                          for dx,dz in [(-rx,-rz),(-rx,rz),(rx,rz),(rx,-rz)]])
        m.face(rings[1],mat,False)
        for j in range(4):m.face((rings[0][j],rings[1][j],rings[1][(j+1)%4],rings[0][(j+1)%4]),mat,False)
    block(0,-.30,0,1.13,.55,1.02,'9a9b8c',2)
    block(0,.29,0,1.18,.08,1.07,'cbc2aa',2)
    for i in range(8):block(-.92+i*.261,.395,0,.127,.033,.98,'b79169' if i%3 else 'c39d75',4)
    for j in range(3):block(-1.17-j*.23,.19-j*.14,0,.17,.08,.51,'bdb49e',2)
    for x in (-.87,.87):
        for z in (-.77,.77):
            block(x,.49,z,.15,.08,.15,'d0c5a9',2)
            m.limb((x,.53,z),(x,1.90,z),.106,.088,rgb('935d49'),n=12)
            for y,r,wood in [(1.69,.15,'476e62'),(1.79,.19,'bc9870'),(1.88,.23,'58816f')]:
                block(x,y,z,r,.045,r,wood,4)
    for z in (-.77,.77):
        block(0,1.92,z,1.13,.075,.092,'865b4a',4)
        block(0,.80,z,.90,.043,.034,'ad7959',4)
        for x in (-.63,-.32,0,.32,.63):block(x,.61,z,.024,.17,.023,'a67458',4)
    for x in (-.87,.87):block(x,1.92,0,.092,.075,1.01,'865b4a',4)
    # Radiating roof tiles follow a curved hip. The corners rise above the eaves.
    corners=[(-1.59,-1.45),(-1.59,1.45),(1.59,1.45),(1.59,-1.45)]
    def tile(side,t,v):
        ax,az=corners[side];bx,bz=corners[(side+1)%4]
        x=ax+(bx-ax)*t;z=az+(bz-az)*t
        return (x*(1-v),1.97+.94*v**1.72+.23*abs(2*t-1)**3*(1-v)**2,z*(1-v))
    slate=['4c6669','587578','526e75','648082']
    for side in range(4):
        for i in range(16):
            for j in range(7):
                u,v=i/16,j/7;color=rgb(slate[(i+side+(j%3==0))%4])
                face=[m.vertex(tile(side,tx,ty),tint(color,fac)) for tx,ty,fac in
                      [(u,v,.89),(u+1/16,v,.96),(u+1/16,v+1/7,1.04),(u,v+1/7,1)]]
                m.face(face,2,False)
            x,y,z=tile(side,i/16,.016)
            m.limb((x,y-.027,z),(x*.94,y+.01,z*.94),.039,.034,rgb('9ba6a0'),2,7)
        for j in range(7):
            m.limb(tile(side,0,j/7),tile(side,0,(j+1)/7),.065,.052,rgb('7a9290'),2,8)
    m.blob((0,2.94,0),(.14,.15,.14),rgb('818f85'),2,10,5,.04)
    return m.finish('Lakeside pavilion')
species={k:tree(k,k.title()) for k in ('oak','birch','willow','blossom')}
species.update(pine=pine('Pine'),rock=rock('Outcrop',False),moss=rock('Mossy boulders',True),
    fern=ferns('Fern rosette'),daisies=flowers('Oxeye daisies',['eee6ce','fff4df','e6cf95']),
    bluebells=flowers('Blue meadow',['a59bc0','aeb9d1','b7a7c6']),reeds=reeds('Reed bed'),steps=flagstones('Flagstones'))
def scatter(key,x,z,s=1,clear=0):
    return place(species[key],key,x,terrain(x,z)-.016,z,R.uniform(0,2*pi),s,'Meadow and woodland',clear)

# The bridge follows the path where it crosses the creek. Its approaches meet the turf.
bz=path_z(-2.2);bx=stream(bz)-.29
bridge_scale=.79
assert bx+bridge_scale*2.34 < -.92
place(bridge('Willow footbridge'),'Willow footbridge',bx,-.04,bz,-.11,bridge_scale,'Landmarks')
# An irregular line of larger stones breaks the surface further upstream.
for i in range(8):
    x=stream(16.5)-1.32+i*.39;z=16.5+.19*sin(i*.8)
    place(species['rock'],'Creek stepping stone',x,SEA-.07,z,R.uniform(0,pi),R.uniform(.34,.50),'Landmarks')

def grove(key,x,z,count,spread,scale):
    for i in range(count):
        angle=i*2.4+R.uniform(-.25,.25);r=math.sqrt(i/max(1,count-1))*spread
        a=x+cos(angle)*r;b=z+sin(angle)*r
        if terrain(a,b)<-.24 or (abs(a-bx)<2.9 and abs(b-bz)<1.6):continue
        size=R.uniform(.78,1.18)*scale
        if -.5-1.55*size<a<23.5+1.55*size and -.5-1.55*size<b<23.5+1.55*size:continue
        scatter(key,a,b,size,1.55)

for key,x,z,count,spread,sc in [
 ('willow',-1.1,2.0,3,2.6,1.03),('oak',-5.9,5.3,5,2.8,1.19),
 ('birch',3.1,-2.9,6,3.8,.95),('pine',11,-3.7,10,4.7,1.13),
 ('pine',22,-4.1,8,4.1,1.20),('blossom',19.5,-2.4,4,2.4,.94),
 ('oak',26.9,3.5,5,3.7,1.13),('willow',25.5,12.2,4,2.5,1.05),
 ('birch',20.6,25,7,4.1,1.16),('oak',4.2,25.1,7,4.0,1.12),
 ('willow',-1.1,19.4,4,2.7,1.04),('pine',-6.7,18.5,8,4.6,1.04),
 ('blossom',-5.4,11.4,4,1.8,.83),('birch',11.7,26.1,5,1.92,.88),
 ('oak',26.8,15.5,2,1.85,.87),('blossom',7.7,-2.4,3,1.6,.81)]:
    grove(key,x,z,count,spread,sc)

for i in range(115):
    z=R.uniform(-6,29);side=R.choice([-1,1]);x=stream(z)+side*R.uniform(.83,2.36)
    if sin(z*.72+side*1.4)>.68:continue
    if abs(z-bz)<.91 and abs(x-bx)<2.85:continue
    h=terrain(x,z)
    key='reeds' if -.70<h<-.2 and i%3!=1 else 'moss' if i%3 else 'rock'
    if h>-.96 and x< -1.14:scatter(key,x,z,R.uniform(.45,1.32),.50)
for i in range(65):
    a=R.uniform(0,2*pi);x=29.8+cos(a)*R.uniform(2.8,4.7);z=12.8+sin(a)*R.uniform(3.6,6.1)
    if -.82<terrain(x,z)<.4:scatter('reeds' if i%3 else 'rock',x,z,R.uniform(.55,1.14),.45)

# Distinct plant communities in the meadow. Children can build through every patch.
for key,x,z,rx,rz,count in [
 ('daisies',2.7,5.6,3.4,1.2,25),('bluebells',8.3,10.7,4,1.7,23),('fern',1.2,14.5,2.1,3.9,26),
 ('daisies',17.8,4.4,3.5,2.4,29),('bluebells',20.7,17.6,3.2,2.8,21),
 ('daisies',9.5,21.0,5.2,2.1,25),('fern',9,-1.5,6.2,2.0,31),
 ('fern',-6.2,8.6,2.6,8,29),('fern',23.4,23.1,6,2.2,24),('bluebells',-1.0,2.9,2.0,3.1,12)]:
    for i in range(count):
        a=R.uniform(0,2*pi);r=math.sqrt(R.random());px=x+rx*r*cos(a);pz=z+rz*r*sin(a)
        if terrain(px,pz)>-.22 and road(px,pz)>.18:scatter(key,px,pz,R.uniform(.57,1.14),.45)
for i in range(50):
    x=R.uniform(-7,29);z=path_z(x)+R.choice([-1,1])*R.uniform(.25,.74)
    if x>-.9:z=-1.32-.29*sin(x*.51)+R.uniform(-.4,.4)
    if terrain(x,z)>-.19 and abs(x-bx)>2.6:scatter('steps',x,z,R.uniform(.39,.82),.43)
for x,z in [(4,-2.1),(-1.45,14),(25,10),(25,4.5),(16,24.8),(4.3,25),(24.7,22),(10.9,-2.2)]:
    scatter('moss',x,z,R.uniform(.72,1.3),.82)
    scatter('fern',x-.26,z+.29,.80,.57)

# Water lilies collect on the quiet inside bends and at the edges of the cove.
lilies=waterlilies()
for mx,mz in [(stream(3.9)-.27,3.9),(stream(13.4)+.31,13.4),(stream(21.3)-.34,21.3),(29.0,11.7),(28.4,14.1)]:
    for i in range(5):
        a=i*2.39;rr=math.sqrt(i)*.48;x=mx+cos(a)*rr;z=mz+sin(a)*rr
        if terrain(x,z)<SEA-.07:place(lilies,'Water lilies',x,SEA+.017,z,R.uniform(0,pi*2),R.uniform(.63,1.06),'Water and land')

place(pavilion(),'Lakeside pavilion',26.3,.90,18.4,.09,1.05,'Landmarks')
for j in range(6):
    x=23.85+.19*j;z=19.05-.12*j
    place(species['steps'],'Pavilion path',x,terrain(x,z),z,-.14,.75,'Landmarks')

# Save a genuinely editable Blender scene with a camera and studio daylight.
world=bpy.data.worlds.new('Sky fill');scene.world=world;world.use_nodes=True
world.node_tree.nodes.get('Background').inputs[0].default_value=(.70,.82,.93,1)
world.node_tree.nodes.get('Background').inputs[1].default_value=.42
sun=bpy.data.lights.new('Afternoon sun','SUN');sun.energy=3.25;sun.angle=.13
lamp=bpy.data.objects.new('Afternoon sun',sun);scene.collection.objects.link(lamp)
lamp.rotation_euler=Vector((.64,-.30,-1)).to_track_quat('-Z','Y').to_euler()
camera=bpy.data.objects.new('Garden camera',bpy.data.cameras.new('Garden camera'))
scene.collection.objects.link(camera)
target=Vector(pos((9,0,10)))
camera.location=target+Vector((-36,-36,29.394));camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO';camera.data.ortho_scale=40;scene.camera=camera
scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=True
scene.render.resolution_x=1500;scene.render.resolution_y=960;scene.render.resolution_percentage=100
for a in bpy.context.screen.areas:
    if a.type=='VIEW_3D':
        a.spaces.active.region_3d.view_perspective='CAMERA';a.spaces.active.shading.color_type='VERTEX'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'stream-garden.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=str(OUT/'stream-garden.glb'),export_format='GLB',export_extras=True,
    export_yup=True,export_vertex_color='ACTIVE',export_texcoords=False,export_tangents=False,
    export_cameras=False,export_lights=False,export_animations=False)
print('GARDEN EXPORTED',len(scene.objects),'objects',len(bpy.data.meshes),'linked meshes',flush=True)
