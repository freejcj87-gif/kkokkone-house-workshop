"""Import the two painted atlases into the workshop's isometric unit and anchor system."""
from pathlib import Path
import json
import math
from PIL import Image, ImageDraw, ImageEnhance, ImageOps

OUT = Path(__file__).resolve().parents[2] / 'outputs/assets/manor'
art = {}

with Image.open(OUT / 'roof-atlas.png') as roof:
    tile=roof.convert('RGB')
    tile.thumbnail((224,224),Image.Resampling.LANCZOS)
    tile.save(OUT/'slate.webp',quality=91,method=6)


def view(key, image, yaw, anchor, ppu):
    name = f'{key}-{yaw}.webp'
    image.save(OUT / name, quality=93, method=6)
    return dict(file=name, yaw=yaw, width=image.width, height=image.height,
                anchor=list(anchor), pixelsPerUnit=round(ppu, 4))


with Image.open(OUT / 'garden-atlas.png') as atlas:
    for key, box, tile_width, foot, lift in [
        ('manor-blossom', (0,0,650,583), 2.15, .92, 0),
        ('manor-pond', (651,72,1278,521), 2.05, .61, 0),
        ('manor-gate', (38,596,636,1229), 1.20, .87, 0),
        ('manor-clock', (700,557,1169,1217), 1.15, .92, .32),
    ]:
        sprite = atlas.crop(box)
        mask = sprite.getchannel('A')
        sprite = sprite.crop(mask.point(lambda a: 255 if a>18 else 0).getbbox())
        sprite.thumbnail((440,460), Image.Resampling.LANCZOS)
        unit = sprite.width / tile_width
        anchor = (round(sprite.width*.5, 1), round(sprite.height*foot + lift*unit, 1))
        art[key] = {'views':[view(key,sprite,0,anchor,unit/math.sqrt(2))]}


def projected_wall(texture, yaw):
    # One edge is half a projected tile wide and rises one storey (0.435 tiles).
    w, h, margin = 188, 164, 4
    slope = -.5 if yaw in (0,180) else .5
    left_y = margin + (w//2 if slope<0 else 0)
    width, height = w+margin*2+1, h+w//2+2*margin+1
    tex = texture.convert('RGBA')
    if yaw in (0,90):
        tex = ImageOps.mirror(tex)
    tex = ImageEnhance.Brightness(tex).enhance(.85 if slope>0 else 1.02)
    sx, sy = tex.width/w, tex.height/h
    mat = (sx, 0, -sx*margin, -slope*sy, sy, (margin*slope-left_y)*sy)
    wall = tex.transform((width,height), Image.Transform.AFFINE, mat,
                         Image.Resampling.BICUBIC, fillcolor=(0,0,0,0))
    line = ImageDraw.Draw(wall)
    line.line([(margin,left_y),(margin+w,left_y+w*slope)], fill='#e3b27d',width=3)
    return wall, (width/2,margin+w/4+h), 2*w/math.sqrt(2)


with Image.open(OUT / 'facade-atlas.png') as atlas:
    side = atlas.width//2
    for i,key in enumerate(['manor-window','manor-door','manor-bakery','manor-glass']):
        x,y=(i%2)*side,(i//2)*side
        tile=atlas.crop((x+2,y+2,x+side-2,y+side-2))
        views=[]
        for yaw in (0,90,180,270):
            wall,anchor,ppu=projected_wall(tile,yaw)
            views.append(view(key,wall,yaw,anchor,ppu))
        art[key]={'views':views}

(OUT / 'manifest.json').write_text(json.dumps({'assets':art},indent=2),encoding='utf-8')
print(f'{len(art)} placeable pieces, {sum(len(a["views"]) for a in art.values())} sprites')
