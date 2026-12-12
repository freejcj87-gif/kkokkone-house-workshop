"""Cut the painted action atlas into transparent, retina-size UI illustrations."""
from pathlib import Path
from PIL import Image

directory = Path(__file__).resolve().parents[2] / 'outputs/assets/atelier'
with Image.open(directory / 'actions-atlas.png') as sheet:
    width, height = sheet.size
    for i, name in enumerate(('house', 'study', 'catalog', 'train', 'puppy', 'pond')):
        col, row = i % 3, i // 3
        tile = sheet.crop((col*width//3, row*height//2,
                           (col+1)*width//3, (row+1)*height//2))
        bounds = tile.getchannel('A').point(lambda v: 255 if v >= 40 else 0).getbbox()
        if not bounds:
            raise ValueError(name)
        tile = tile.crop(bounds)
        tile.thumbnail((112, 112), Image.Resampling.LANCZOS)
        image = Image.new('RGBA', (116, 116))
        image.alpha_composite(tile, ((116-tile.width)//2, (116-tile.height)//2))
        image.save(directory / f'{name}.webp', quality=93, method=6)
