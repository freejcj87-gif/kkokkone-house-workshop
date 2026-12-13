"""Open the indexed GLB library as editable meshes. Run with Blender --background."""
from pathlib import Path
import bpy
from mathutils import Vector
out=Path(__file__).resolve().parents[2]/'outputs/assets/landscape'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out/'house-kit.glb'),merge_vertices=True)
s=bpy.context.scene
for ob in list(s.objects):
    if ob.type!='MESH':continue
    name=ob.name
    category='Workshop'
    for group,prefixes in [('Architecture',('wall','roof','floor','pillar','stairs','house-','balcony','manor')),
                            ('Railway',('rail-',)),('Artwork',('print-',)),('Pets',('pet-',)),
                            ('Garden',('pond-','tree','garden-','flower-','fence','path-','fountain','swing'))]:
        if name.startswith(prefixes):category=group;break
    target=bpy.data.collections.get(category)
    if not target:
        target=bpy.data.collections.new(category)
        s.collection.children.link(target)
    for col in list(ob.users_collection):col.objects.unlink(ob)
    target.objects.link(ob)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_location=Vector((16,-15,.3));v.region_3d.view_distance=33
        v.shading.color_type='VERTEX';v.overlay.show_overlays=False
bpy.ops.object.select_all(action='DESELECT')
bpy.context.preferences.filepaths.save_version=0
print('KIT',len(bpy.data.meshes),len(s.objects))
bpy.ops.wm.save_as_mainfile(filepath=str(out/'house-kit.blend'),compress=True)
