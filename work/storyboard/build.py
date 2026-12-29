"""Bundle a single offline game from the studio catalog and local illustrations."""
import argparse
import base64
from io import BytesIO
import json
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--assets', type=Path, default=ROOT/'outputs/assets')
parser.add_argument('--out', type=Path, default=ROOT/'outputs/첫-집-체험-2026-12-08.html')
parser.add_argument('--draft', action='store_true', help='Preview development UI with incomplete art')
args=parser.parse_args()
def data_url(blob):
    return 'data:image/webp;base64,'+base64.b64encode(blob).decode('ascii')

def encode_image(path):
    if path.suffix=='.webp':
        return data_url(path.read_bytes())
    with Image.open(path) as image:
        buf=BytesIO()
        image.save(buf,format='WEBP',quality=93,method=4)
        return data_url(buf.getvalue())

legacy=['house-floor','house-walls','house-roof','flower-pot','mailbox','meadow','chick-guide',
        'house-roof-teal','house-roof-honey','garden-bench','house-roof-floral','rose-arch','star-lantern',
        'material-wood','material-clay','material-stone']
art={name:encode_image(args.assets/(name+'.png')) for name in legacy}
scene_names=('studio-study','winter-clouds','island-door')
for name in scene_names:
    path=args.assets/'scenes'/(name+'.webp')
    if path.is_file() or not args.draft:
        art[name]=encode_image(path)
landscape=args.assets/'landscape'
for path in sorted(landscape.glob('winter-*.webp')):
    art['landscape-'+path.stem]=encode_image(path)
if not args.draft:
    for turn in range(4):
        assert 'landscape-winter-'+str(turn) in art
model=landscape/'sky-garden.glb'
model_url=('data:model/gltf-binary;base64,'+base64.b64encode(model.read_bytes()).decode('ascii')) if model.is_file() or not args.draft else ''
kit=landscape/'house-kit.glb'
kit_url=('data:model/gltf-binary;base64,'+base64.b64encode(kit.read_bytes()).decode('ascii')) if kit.is_file() or not args.draft else ''
living=landscape/'living.glb'
living_url=('data:model/gltf-binary;base64,'+base64.b64encode(living.read_bytes()).decode('ascii')) if living.is_file() or not args.draft else ''
# The 3D island is bundled by work/island/build.mjs and only runs when it is visited.
island=HERE/'island.bundle.js'
island_url='data:text/javascript;base64,'+base64.b64encode(island.read_bytes().replace(b'\r\n',b'\n')).decode('ascii')
estate_scenes={}
first_look=args.assets/'resident'/'first-look.webp'
if first_look.is_file() or not args.draft:
    art['resident-first-look']=encode_image(first_look)
for shelf in ('clothes','hair','face','props','accessories','profile'):
    icon=args.assets/'resident'/('closet-'+shelf+'.webp')
    if icon.is_file() or not args.draft:
        art['closet-'+shelf]=encode_image(icon)
for name in ('catalog','train','puppy','pond'):
    path=args.assets/'estate-scenes'/(name+'.webp')
    if path.is_file() or not args.draft:
        estate_scenes[name]=encode_image(path)
for name,variant in [('studio-dawn','wide'),('studio-dawn-portrait','tall'),('studio-land','clouds')]:
    art[name]=encode_image(args.assets/'scenes'/f'winter-{variant}.webp')
chapter_art=args.assets/'handbook'/'rooms.webp'
for name in ('house','study','catalog','train','puppy','pond'):
    path=args.assets/'atelier'/f'{name}.webp'
    if path.is_file() or not args.draft:
        art['action-'+name]=encode_image(path)
if (args.assets/'manor/slate.webp').is_file() or not args.draft:
    art['manor-slate']=encode_image(args.assets/'manor/slate.webp')
if chapter_art.is_file() or not args.draft:
    estate_scenes['rooms']=encode_image(chapter_art)
items={}
print_art={}
for group in ('studio','estate','picturebook','manor'):
    studio_dir=args.assets/group
    catalog=studio_dir/'manifest.json'
    if not catalog.is_file() and args.draft:
        continue
    raw=json.loads(catalog.read_text(encoding='utf-8-sig'))
    source=raw['assets']
    records=source.items() if isinstance(source,dict) else ((r['id'],r) for r in source)
    for key,record in records:
        assert key not in items,key
        item={k:record[k] for k in ['label','category','placement'] if k in record}
        item['id']=key
        item['views']=[]
        if group=='picturebook':
            print_art[key]=encode_image(studio_dir/record['art'])
        for view in record['views']:
            path=studio_dir/view['file']
            assert studio_dir.resolve() in path.resolve().parents
            item['views'].append({**view,'src':encode_image(path)})
        assert item['views']
        items[key]=item
    if not args.draft:
        assert len(source)>={'studio':31,'estate':100,'picturebook':8,'manor':8}[group],(group,len(source))

compact=lambda obj:json.dumps(obj,ensure_ascii=False,separators=(',',':'))
template=(HERE/'chapter.html').read_text(encoding='utf-8')
assert template.count('@@ASSETS@@')==1 and template.count('/*__GAME__*/')==1
game=template.replace('@@ASSETS@@',compact(art))
css=[]
for name in ('estate_ui.css','garden_life.css','handbook.css','touch_builder.css','crafting.css','postcard.css','parent_report.css','exhibit.css','atelier.css','land.css','pet_style.css','resident.css','winter.css','island.css'):
    path=HERE/name
    if path.is_file() or not args.draft:
        css.append(path.read_text(encoding='utf-8'))
game=game.replace('</style>','\n'+'\n'.join(css)+'\n</style>',1)
bounds_file=args.assets/'handbook'/'bounds.json'
bounds=json.loads(bounds_file.read_text(encoding='utf8')) if bounds_file.exists() or not args.draft else {}
motion={}
motion_dir=args.assets/'motion'
manifest=motion_dir/'manifest.json'
if manifest.exists() or not args.draft:
    for actor,record in json.loads(manifest.read_text(encoding='utf-8-sig')).items():
        path=(motion_dir/record['file']).resolve()
        assert path.parent==motion_dir.resolve()
        motion[actor]={**record,'src':encode_image(path)}
scripts=['const ESTATE_SCENES=window.ESTATE_SCENES='+compact(estate_scenes)+';',
         'const GARDEN_SCENE='+compact(model_url)+';',
         'const HOUSE_KIT='+compact(kit_url)+';',
         'const LIVING_KIT='+compact(living_url)+';',
         'const ISLAND_SRC='+compact(island_url)+';',
         'const GARDEN_MOTION='+compact(motion)+';',
         'const HANDBOOK_BOUNDS='+compact(bounds)+';',
         'const ESTATE_PRINTS='+compact(print_art)+';',
         'const STUDIO_ART='+compact({'items':items})+';',
         "for (const [k,v] of Object.entries(STUDIO_ART.items)) if (k.startsWith('material-')) ART[k]=v.views[0].src;"]
for name in ('balance.js','learning.js','visit.js','estate_catalog.js','estate_frames.js','green_catalog.js','interior_catalog.js','handbook_parts.js','estate_exhibit.js','tower.js','roof_join.js','pet_style.js','garden_life.js','estate_ui.js','touch_builder.js','postcard.js','room_light.js','resident_face.js','resident_art.js','resident_closet.js','resident_life.js','landscape.js','studio.js','crafting.js','parent_report.js','winter.js','game.js','island_host.js'):
    path=HERE/name
    if name=='landscape.js':
        scripts.append((HERE/'living.js').read_text(encoding='utf-8'))
        scripts.append((HERE/'construction.js').read_text(encoding='utf-8'))
        scripts.append((HERE/'orbit.js').read_text(encoding='utf-8'))
    if args.draft and not path.exists():
        continue
    scripts.append(path.read_text(encoding='utf-8'))
game=game.replace('/*__GAME__*/','\n'.join(scripts))
args.out.parent.mkdir(parents=True,exist_ok=True)
args.out.write_text(game,encoding='utf-8')
print(f"Bundled {len(art)} scene/legacy images, {len(items)} studio art records and {len(bounds)} illustrated handbook parts; {args.out.stat().st_size:,} bytes")
