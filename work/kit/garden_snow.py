"""Build the editable winter sky garden and export the same linked meshes used in-game.

Run in Blender background mode with --python garden_snow.py. The unit is one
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
SURFACES=['Meadow','Water','Rock','Foliage','Wood','Flowers','Glow','Cloud']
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
    if kind=='Glow':
        mat.node_tree.links.new(vc.outputs['Color'],bs.inputs['Emission Color'])
        bs.inputs['Emission Strength'].default_value=2.4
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

SNOW=rgb('f6f9ff')
POWDER=rgb('dce7ff')
PINE=rgb('126053')
RED=rgb('dd2941')
GOLD=rgb('ffb739')
LIGHT=rgb('ffce66')
BRASS=rgb('c18039')
BARK=rgb('874b3f')
INK=rgb('27324f')
TAU=2*pi

def ball(m,p,r,c,mat=5,n=9):
    m.blob(p,(r,)*3 if isinstance(r,(float,int)) else r,c,mat,n,max(3,n//2),.018)

def box(m,p,w,h,d,c,mat=4):
    a,b,f=p
    rows=[[m.vertex((a+x*w/2,b+y*h/2,f+z*d/2),c) for x,z in ((1,1),(-1,1),(-1,-1),(1,-1))] for y in (-1,1)]
    m.face(rows[0],mat,False);m.face(rows[1][::-1],mat,False)
    for i in range(4):
        m.face([rows[0][i-1],rows[1][i-1],rows[1][i],rows[0][i]],mat,False)

def star(m,x,y,z,r):
    for angle in (-.7,.7):
        for side in (-1,1):
            center=m.vertex((x-side*.24*r*sin(angle),y,z+side*.24*r*cos(angle)),LIGHT)
            edge=[]
            for i in range(10):
                a=i*pi/5;w=r*(.50 if i%2 else 1)*sin(a)
                edge.append(m.vertex((x+w*cos(angle),y+r*(.50 if i%2 else 1)*cos(a),z+w*sin(angle)),GOLD))
            for i in range(10):
                m.face([edge[i-1],center,edge[i]][::side],6,False)

def shelf(m,half):
    # Rounded, snow-piped perimeter around a perfectly level 12 by 12 building bed.
    def outline(r):
        b=.105*r
        for k in range(4):
            a=k*pi/2
            for j in range(17):
                t=pi/2*min(1,j/6)
                x=r-b+b*cos(t) if j<=6 else (r-b)*(1-2*(j-6)/11)
                z=r-b+b*sin(t)
                yield (x*cos(a)-z*sin(a),x*sin(a)+z*cos(a))
    pad=[R.uniform(-.09,.09) for i in range(68)]
    prev=None
    for scale,y,c,mat,irregular in [
        (.995,0,'f9fbff',0,0),(1.012,-.065,'ecf4ff',0,.1),(1.014,-.22,'c8d9ef',0,.78),
        (1,-.32,'bac7e6',0,.65),(.992,-.33,'92503c',4,.5),(.992,-.57,'a25e46',4,.35),
        (.994,-.60,'f1aa63',4,.35),(.994,-.7,'d38954',4,.38),(.985,-.73,'74404b',4,.4),
        (.984,-1.02,'965952',4,.52),(.94,-1.13,'724955',2,1),(.85,-1.49,'88566a',2,2.7),
        (.70,-2.5,'604764',2,4),(.34,-3.55,'494063',2,4),(.12,-4.8,'474268',2,4),(.001,-5,'67577c',2,0)]:
        row=[]
        for i,(x,z) in enumerate(outline(half*scale)):
            noise=pad[i]*irregular
            row.append(m.vertex((x*(1+.135*noise),y+noise,z*(1+.135*noise)),tint(rgb(c),1+min(1,irregular)*pad[i]*.55)))
        if not prev:m.face(row[::-1],0,False)
        else:
            for i in range(len(row)):m.face((prev[i-1],prev[i],row[i],row[i-1]),mat,mat==0)
        prev=row
    for k in range(4):
        for j in range(17):
            d=half*1.014;t=half*(j-8)/9
            x,z=((t,d),(-d,t),(-t,-d),(d,-t))[k]
            # A gilt band with inset stars and pendants underneath the snow lip.
            ball(m,(x,-.435,z),.049,LIGHT,6,6)
            if j%4==0:
                m.limb((x,-.19,z),(x,-R.uniform(.59,1.06),z),.085,.009,POWDER,0)
            if R.random()<.58:
                ball(m,(x*.978,-.01,z*.978),(.26+R.random()*.46,.09+R.random()*.12,.28+R.random()*.35),SNOW,0)
            if j%2==0:
                r=R.uniform(.4,.95)
                m.blob((x*.80,-1.48-R.random()*.25,z*.80),(r,.4+r*.55,r),rgb(R.choice(['8c6268','816779','786588','bb876c'])),2,7,4,.32,False)

def fir(m,size,ornament=False):
    m.limb((0,0,0),(0,.68*size,0),.134*size,.095*size,BARK,4,10)
    levels=[(.36,1.1,1.34),(1.05,.89,1.21),(1.67,.686,1.09),(2.24,.458,.91)]
    for idx,(base,r,h) in enumerate(levels):
        prev=None;count=32
        for s,y,mat,col in [(.04,.12,3,'0c3a37'),(.92,0,3,'13544c'),(1,.105,3,'146453'),(.829,.352,3,'24826a'),(.89,.22,0,'c6d7ed'),(.93,.292,0,'f3f9ff'),(.74,.52,0,'ffffff'),(.32,.84,0,'f5fbff'),(.02,1.02,0,'eaf6ff')]:
            row=[]
            for i in range(count):
                a=i*TAU/count+idx*1.66
                ripple=cos(8*a+idx)*.076+.033*cos(5*a+idx)
                rad=r*s*size*(1+ripple)
                row.append(m.vertex((rad*cos(a),(base+y*h-ripple*s*h)*size,rad*sin(a)),rgb(col)))
            if prev:
                for i in range(count):m.face((prev[i-1],row[i-1],row[i],prev[i]),mat)
            prev=row
        if ornament:
            for j in range(12-idx*2):
                a=j*TAU/(12-idx*2)+idx*.72
                col=[RED,GOLD,rgb('46c7bc'),rgb('f74a63')][(j+idx)%4]
                ball(m,(r*.965*cos(a)*size,(base+.21-.057*sin(j*7.1))*size,r*.965*sin(a)*size),.119*size,col,5,8)
            for j in range(30-idx*5):
                a=j*TAU/(30-idx*5)
                ball(m,(r*.935*cos(a)*size,(base+.35-.13*sin(4*a))*size,r*.935*sin(a)*size),.048*size,LIGHT,6,6)
    if ornament:
        star(m,0,3.31*size,0,.36*size)
        for j,(x,z,r,c) in enumerate([(-.74,.71,.53,RED),(-.21,1,.42,PINE),(.25,1.02,.32,RED),(-1,-.19,.34,GOLD)]):
            p=(x,r*.52,z)
            box(m,p,r,r,r,c);box(m,p,.085,r+.01,r+.018,GOLD);box(m,p,r+.015,r+.022,.085,GOLD)
            for a in [-1,1]:ball(m,(x+.074*a,r+.06,z),(.093,.058,.065),LIGHT)

def lamp(m):
    for h,y,r0,r1,c,mat in [(.19,0,.22,.19,INK,4),(.18,.17,.17,.10,BRASS,4),(1.21,.26,.083,.057,INK,4),(.14,1.46,.09,.21,BRASS,4),(.46,1.60,.188,.238,LIGHT,6),(.25,2.06,.33,.044,INK,4),(.19,2.147,.27,.042,SNOW,0)]:
        m.limb((0,y,0),(0,y+h,0),r0,r1,c,mat,8)
    for i in range(4):
        a=pi/2*i
        m.limb((.18*cos(a),1.58,.18*sin(a)),(.24*cos(a),2.106,.24*sin(a)),.023,.022,INK,4,5)
    ball(m,(0,2.37,0),.062,GOLD)
    for i in range(12):
        a=TAU*i/12
        ball(m,(.26*cos(a)-.125,1.28+.26*sin(a),.141+.12*cos(a)),.104,PINE,3,6)
        if i%2==0:ball(m,(.26*cos(a)-.18,1.28+.26*sin(a),.195+.12*cos(a)),.06,RED,5,6)
    for d in [-1,1]:ball(m,(-.17+d*.095,1.55,.18),(.115,.08,.09),RED)

def snowman(m):
    for y,r in [(.42,.46),(1.06,.344)]:ball(m,(0,y,0),r,SNOW,0,14)
    for d in (-1,1):
        m.limb((d*.32,.47,0),(d*.697,.92,0),.05,.03,BARK)
        m.limb((d*.544,.74,0),(d*.73,.745,0),.04,.02,BARK)
        ball(m,(d*.115,1.129,.315),.043,INK)
        ball(m,(d*.19,1.04,.297),(.064,.034,.029),rgb('ff8992'))
    for i in range(3):ball(m,(0,.34+i*.153,.456-.028*i),.044,INK)
    m.limb((0,1.054,.29),(0,1.039,.578),.068,.004,rgb('ff7828'))
    m.limb((0,.733,0),(0,.852,0),.337,.329,RED,5,16)
    m.limb((.205,.82,.236),(.285,.468,.39),.092,.071,RED,5)
    m.limb((0,1.3,0),(.125,1.678,0),.315,.074,RED,5,14)
    ball(m,(0,1.304,0),(.359,.105,.36),POWDER,0,13)
    ball(m,(.125,1.68,0),.118,SNOW,0)

def holly(m):
    for x,z,r in [(-.26,.1,.32),(.045,.015,.45),(.37,-.04,.307)]:
        ball(m,(x,.14,z),(.84*r,.84*r,r),PINE,3,10)
        ball(m,(x,.15+r*.48,z),(.83*r,r*.51,r*.94),SNOW,0,10)
        for i in range(4):ball(m,(x+R.uniform(-.16,.06),.29+R.random()*.081,z+.815*r),.065,RED,5,6)

def village(m):
    # Distant, entirely geometric snow chapel and neighbouring pines.
    for x,z,w,h,c in [(-.45,.1,1.27,.95,'c56051'),(.589,-.2,.62,1.65,'326675')]:
        box(m,(x,h*.5,z),w,h,w,rgb(c))
        m.limb((x,h,z),(x,h+.78,z),w*.876,.01,SNOW,0,8)
        for i in [-1,1]:
            for j in [-1,1]:
                box(m,(x+i*w/4,h-.36,z+j*w*.502),.17,.28,.04,LIGHT,6)
                box(m,(x+i*w*.502,h-.36,z+j*w/4),.04,.28,.17,LIGHT,6)
    star(m,.58,2.52,-.2,.214)

def cloud(m):
    for x,y,z,r in [(-1.5,-.15,.15,.89),(-.67,.23,.056,1.075),(.16,-.01,.57,1),(.63,.32,-.34,1.26),(1.5,.02,.3,.81),(2.1,-.16,.2,.52),(-.68,-.18,-.78,.945)]:
        ball(m,(x,y,z),(r,r*.89,r),SNOW,7,14)

def make(name,fn,*args):
    m=Mesh();fn(m,*args);return m.finish(name)

base=make('Snow island',shelf,7.59)
place(base,'Snow island',5.5,-.012,5.5)
fluff=make('Marshmallow',cloud)
spire=make('Winter chapel',village)
spruce=make('Frost fir',fir,.94)
tree=make('Starlight',fir,1,True)
post=make('Holly lantern',lamp)
friend=make('Snow friend',snowman)
bush=make('Winter berries',holly)

for i,(x,y,z,s) in enumerate([(-6.9,-2,-6.8,.286),(20,-2,16.4,.323),(18.9,-5,-4,.214),(1,-3.8,-11,.165),(9,-4.1,21.5,.21)]):
    group='Sky village'
    place(base,'Snow outcrop',x,y,z,.24*i,s,group)
    place(spire,'Bell tower',x,y,z,-.67,s*3.25,group)
    for j in range(3):
        a=j*1.45
        place(spruce,'Forest',x+cos(a)*s*5,y,z-sin(a)*s*5,0,s*(1.5+j*.32),group)
    place(fluff,'Low mist',x-.17,y-1,z+.71,i*.9,s*3,group)
for i,(x,y,z,s) in enumerate([(-3,-3.66,7,.84),(2,-4.82,13,.72),(-6,-2.47,-1,1.19),(13,-3.8,15,1.54),(14,-3,2.56,1.22),(1,-2,-5,.83),(7,-3,-7,.85),(16,-2,9,.72),(-1,-5.63,4,1.036)]):
    place(fluff,'Candy cloud',x,y,z,.06+i*1.84,s,'Clouds')
# Removable groups have collision envelopes for the building, train loop and camera.
def trim(mesh,points,r):
    for x,z,s in points:place(mesh,mesh.name,x,0,z,-.735,s,'Festive border',r) # x/z stay on the drift

trim(tree,[(11.38,6.67,1.19),(-.41,.94,1.02),(6.32,.32,.79)],1.08)
# Far corners remain visible when the central garden fills with a large house.
trim(tree,[(12.43,12.34,.712),(-1.36,-1.41,.68)],1.08)
trim(post,[(-1.46,7.89,.82),(5.77,12.54,.81)],.32)
trim(friend,[(2.15,12.36,.87)],.68)
trim(spruce,[(1.62,-.56,.725),(2.5,-1,.94),(3.69,-.38,.582),(8.79,-.13,.76),(10.35,.18,1.07),(11.68,.81,.71),(11.84,2.21,.92),(11.77,4.48,.742),(11.54,9.95,.82),(11.4,11,.51),(-.83,2.35,.691),(-.94,4.25,.54),(-.64,8.74,.487),(-.79,9.56,.333),(9.91,11.62,.459),(4.22,3.48,.72)],.85)
trim(post,[(-.67,5.82,.88),(8.39,11.81,.89),(11.78,8.32,.86),(11.39,3.5,.868),(4.87,-.57,.9),(.52,11.6,.73)],.34)
trim(friend,[(9.52,7.62,1.13),(-.8,6.96,.74)],.69)
trim(bush,[(7.5,11.74,.872),(.12,10.69,.723),(1.53,11.68,.58),(2.94,11.63,.79),(11.64,9.14,.94),(-.97,5.1,.73),(9.53,-.52,.83),(8.05,.2,.78),(5.98,11.66,.73),(7.89,8.05,1.04),(10.09,4.65,.96)],.62)
# Save a genuinely editable Blender scene with a camera and studio daylight.
world=bpy.data.worlds.new('Sky fill');scene.world=world;world.use_nodes=True
world.node_tree.nodes.get('Background').inputs[0].default_value=(.70,.82,.93,1)
world.node_tree.nodes.get('Background').inputs[1].default_value=.42
sun=bpy.data.lights.new('Afternoon sun','SUN');sun.energy=3.25;sun.angle=.13
lamp=bpy.data.objects.new('Afternoon sun',sun);scene.collection.objects.link(lamp)
lamp.rotation_euler=Vector((.64,-.30,-1)).to_track_quat('-Z','Y').to_euler()
camera=bpy.data.objects.new('Garden camera',bpy.data.cameras.new('Garden camera'))
scene.collection.objects.link(camera)
target=Vector(pos((5.5,0,5.5)))
camera.location=target+Vector((-36,-36,29.394));camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO';camera.data.ortho_scale=29;scene.camera=camera
scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=True
scene.render.resolution_x=1500;scene.render.resolution_y=960;scene.render.resolution_percentage=100
for a in bpy.context.screen.areas:
    if a.type=='VIEW_3D':
        a.spaces.active.region_3d.view_perspective='CAMERA';a.spaces.active.shading.color_type='VERTEX'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'sky-garden.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=str(OUT/'sky-garden.glb'),export_format='GLB',export_extras=True,
    export_yup=True,export_vertex_color='ACTIVE',export_texcoords=False,export_tangents=False,
    export_cameras=False,export_lights=False,export_animations=False)
print('GARDEN EXPORTED',len(scene.objects),'objects',len(bpy.data.meshes),'linked meshes',flush=True)
