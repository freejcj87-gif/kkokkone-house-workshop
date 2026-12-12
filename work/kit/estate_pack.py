"""Generate the individual models and the registered four-view game sprites.

python -B work/kit/estate_pack.py --jobs 3
python -B work/kit/estate_pack.py --manifest
"""
import argparse
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import os,json
import numpy as np
from PIL import Image
from geometry import Part,write_model
from studio_pack import render,trimmed,validate_glb,transparent_glass,PPU,CAMERA,VIEW,raster,fit_projection
import studio_light
from estate_data import definitions,ACTORS,WORKSHOP

ROOT=Path(__file__).resolve().parents[2]
OUTPUT=ROOT/'outputs/assets/estate'
RECORDS=ROOT/'work/kit/estate-cache'
ROWS=definitions()+[dict(id=k,label=v,section='actor',layer='actor') for k,v in ACTORS.items()]
SPECIAL_IDS={line.split('|')[0] for section in WORKSHOP.values() for line in section.strip().splitlines()}
def make(row):
    group=row['section'];k=row['id']
    if k in SPECIAL_IDS:
        from estate_workshop import special
        return special(k)
    if group in ('kitchen','bath','bedroom'):
        from estate_inside import kitchen,bath,bedroom
        return {'kitchen':kitchen,'bath':bath,'bedroom':bedroom}[group](k)
    if group in ('decor','structure','play'):
        from estate_studio import decor,structure,play
        return {'decor':decor,'structure':structure,'play':play}[group](k)
    import estate_garden
    return getattr(estate_garden,group)(k)

def export(row):
    ident=row['id'];part=make(row);assert part.triangles,ident
    verts=np.concatenate([t[0] for t in part.triangles])
    parts=[part];glb=OUTPUT/(ident+'.glb')
    if ident=='shower':
        pane=Part('Clear_shower_glass')
        pane.triangles=[t for t in part.triangles if t[2]=='#a1d2d8']
        part.triangles=[t for t in part.triangles if t[2]!='#a1d2d8']
        parts.append(pane)
    write_model(glb,parts)
    if len(parts)>1:transparent_glass(glb)
    nodes=validate_glb(glb)
    views=[]
    for angle in (0,90,180,270):
        if ident in studio_light.ESTATE:
            bitmap,anchor=studio_light.render(ident,parts,angle,VIEW,PPU*3,raster,fit_projection)
        else:
            bitmap,anchor=render(parts,angle)
        if angle==0:
            png,origin=trimmed(bitmap,anchor,1);png.save(OUTPUT/(ident+'.png'),compress_level=6)
            master=dict(width=png.width,height=png.height,anchor=origin,pixelsPerUnit=PPU*3)
        divisor=2 if ident in studio_light.ESTATE else 3
        img,anchor=trimmed(bitmap,anchor,divisor);file=f'{ident}-r{angle}.webp'
        img.save(OUTPUT/file,'WEBP',quality=92 if divisor==2 else 91,method=4,exact=True)
        views.append(dict(yaw=angle,file=file,width=img.width,height=img.height,anchor=anchor,pixelsPerUnit=PPU*3//divisor))
    layer=row['layer']
    record=dict(id=ident,label=row['label'],category=row['section'],layer=layer,footprint=[1,1],placement='actor' if layer=='actor' else 'edge' if layer=='edge' else 'cell',model=glb.name,png=ident+'.png',pngView=master,views=views,triangles=sum(len(p.triangles) for p in parts),nodes=nodes,worldMin=verts.min(axis=0).round(4).tolist(),worldMax=verts.max(axis=0).round(4).tolist())
    if 'cost' in row:record['cost']=row['cost']
    (RECORDS/(ident+'.json')).write_text(json.dumps(record,ensure_ascii=False),encoding='utf8')
    return ident

def join(allow_partial=False):
    assets={}
    for row in ROWS:
        p=RECORDS/(row['id']+'.json')
        if not p.exists() and allow_partial:continue
        item=json.loads(p.read_text(encoding='utf8'));assets[row['id']]=item
        for f in (item['png'],item['model'],*(v['file'] for v in item['views'])):assert (OUTPUT/f).is_file(),f
    src=ROOT/'outputs/assets/studio/manifest.json'
    base={k:v for k,v in json.loads(src.read_text(encoding='utf8')).items() if k!='assets'}
    base['assets']=assets
    dest=OUTPUT/('draft.json' if allow_partial else 'manifest.json')
    dest.write_text(json.dumps(base,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    print('Manifest',len(assets),'designs',sum(x['triangles'] for x in assets.values()),'triangles',flush=True)

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--sections',nargs='+');ap.add_argument('--items',nargs='+');ap.add_argument('--jobs',type=int,default=3);ap.add_argument('--manifest',action='store_true');ap.add_argument('--draft',action='store_true');ap.add_argument('--force',action='store_true');a=ap.parse_args()
    OUTPUT.mkdir(parents=True,exist_ok=True);RECORDS.mkdir(exist_ok=True)
    if a.manifest or a.draft:
        join(a.draft);return
    rows=[x for x in ROWS if (not a.sections or x['section'] in a.sections) and (not a.items or x['id'] in a.items) and (a.force or not (RECORDS/(x['id']+'.json')).exists())]
    with ProcessPoolExecutor(max_workers=a.jobs) as pool:
        for result in pool.map(export,rows):print(result,flush=True)
    if not a.sections and not a.items:join()
if __name__=='__main__':main()
