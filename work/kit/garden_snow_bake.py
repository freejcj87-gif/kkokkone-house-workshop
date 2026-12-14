"""Bake the Blender garden for browsers without WebGL2. Run after loading sky-garden.blend."""
from pathlib import Path
import math
import bpy
from mathutils import Vector

out=Path(__file__).resolve().parents[2]/'outputs/assets/landscape'
s=bpy.context.scene
c=s.camera
s.cycles.samples=5
s.cycles.use_denoising=True
s.render.image_settings.file_format='WEBP'
s.render.image_settings.quality=93
s.render.film_transparent=True
s.render.image_settings.color_mode='RGBA'
s.render.resolution_x=1920
s.render.resolution_y=1200
s.render.resolution_percentage=100
c.data.ortho_scale=43
c.data.clip_end=1500
target=Vector((5.5,-5.5,0))

def camera(turn):
    yaw=math.pi*turn/2
    dx=-36*(math.cos(yaw)-math.sin(yaw))
    dy=-36*(math.cos(yaw)+math.sin(yaw))
    c.location=target+Vector((dx,dy,29.393877))
    c.rotation_euler=(target-c.location).to_track_quat('-Z','Y').to_euler()

def bake(name):
    s.render.filepath=str(out/name)
    bpy.ops.render.render(write_still=True)

# Keep the buildable meadow flexible. These same objects are painted individually
# from transparent renders in the fallback, including their correct ground anchors.
portable={}
for ob in list(s.objects):
    radius=ob.get('clearance',0)
    if not radius:continue
    x,z=ob.location.x,-ob.location.y
    # Include the approach to the lot. Crowns outside the fence can cover
    # several cells when projected at the editor's 30-degree elevation.
    if -6.5-radius<=x<=29.5+radius and -6.5-radius<=z<=29.5+radius:
        ob.hide_render=True
        portable[ob.data.name]=ob.data
for turn in range(4):
    camera(turn)
    bake('winter-%d.webp'%turn)

for ob in list(s.objects):
    if ob.type=='MESH':ob.hide_render=True
target=Vector((0,0,1.85))
camera(0)
c.data.ortho_scale=5.35
s.render.resolution_x=s.render.resolution_y=240
s.render.film_transparent=True
s.render.image_settings.color_mode='RGBA'
for mesh_name,data in sorted(portable.items()):
    ob=bpy.data.objects.new('Specimen',data)
    s.collection.objects.link(ob)
    bake('winter-'+mesh_name.lower().replace(' ','-')+'.webp')
    bpy.data.objects.remove(ob,do_unlink=True)
