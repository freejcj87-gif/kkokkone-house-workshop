"""Photograph one saved playroom with a matched camera in two game releases."""
import argparse
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
CACHE=ROOT/'work/review/valley-shots'
OUTPUT=ROOT/'outputs/2층-놀이방-그래픽-비교-2026-12-12.jpg'
ANGLES=(('room',7.0,6.0,121),('toys',6.9,5.7,216))


def fixture():
    pieces=[]
    def put(kind,x,z,level,r=0):
        pieces.append(dict(kind=kind,x=x+4,z=z+4,level=level,r=r,uid=len(pieces)+1))
    for level in (1,2):
        for x in range(7):
            for z in range(5):
                put('floor-stone' if level==2 else 'floor-oak',x,z,level)
        for x in range(7):
            put('wall-door' if x==4 and level==2 else 'wall-window' if level==1 and x%3==1 else 'wall-timber' if level==2 else 'wall-brick',x,0,level,0)
            if level==1 or x in (0,5,6):
                put('wall-round' if x==5 and level==2 else 'wall-window' if level==1 and x%3==1 else 'wall-timber' if level==2 else 'wall-brick',x,4,level,2)
        for z in range(5):
            put('wall-round' if level==2 and z==3 else 'wall-timber' if level==2 else 'wall-brick',6,z,level,1)
            if level==1 or z in (0,4):
                put('wall-window' if level==1 and z==2 else 'wall-timber' if level==2 else 'wall-brick',0,z,level,3)
    for k,x,z,r in [('grand-piano',3,0,0),('rocking-horse',3,1,2),('carousel',1,1,0),
                    ('puppet-theater',2,3,3),('globe',3,3,0),('space-rocket',0,2,3),
                    ('mobile',2,2,0),('planetarium',4,2,3),('shower',6,0,0),
                    ('toilet',5,0,0),('washstand',6,1,1),('wall-cream',5,1,2),('wall-cream',6,1,2)]:
        put(k,x,z,2,r)
    return pieces


def snap(browser,game,tag):
    CACHE.mkdir(exist_ok=True)
    with browser.new_context(viewport=dict(width=1400,height=1024),device_scale_factor=1.5,
                             reduced_motion='reduce',locale='ko-KR',offline=True) as ctx:
        page=ctx.new_page();errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(game.resolve().as_uri(),wait_until='domcontentloaded')
        page.locator('[data-age="8"]').click()
        saved=fixture()
        page.evaluate("""pieces=>{s.studio.pieces=pieces;s.studio.nextId=pieces.length+1;s.studio.level=2;
            s.studio.overview=false;save()}""",saved)
        page.reload(wait_until='load');page.locator('#resume-game').click()
        page.locator('#floor-select').select_option('2')
        page.evaluate('document.fonts.ready')
        page.wait_for_function("Studio.view.level===2 && document.querySelector('#lot-canvas').width>400")
        page.wait_for_timeout(550)
        for shot,cx,cz,tw in ANGLES:
            meta=page.evaluate("""async ({cx,cz,tw})=>{
                const wait=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
                const v=Studio.view, canvas=document.querySelector('#lot-canvas'),r=canvas.getBoundingClientRect();
                const initial=Studio.point(5,5),diagonal=Studio.point(6,6);
                v.zoom*=tw/(diagonal.x-initial.x);
                v.mode='inspect';v.selected=null;
                Studio.frame();await wait();
                const mid=Studio.point(cx,cz);
                v.panX+=r.width*.5-mid.x;v.panY+=r.height*.525-mid.y;Studio.frame();
                await wait();
                const p=Studio.point(cx,cz),u=Studio.point(cx+1,cz+1);
                return {x:p.x,y:p.y,scale:u.x-p.x,w:r.width,h:r.height,left:r.left,top:r.top}
            }""",dict(cx=cx,cz=cz,tw=tw))
            assert abs(meta['scale']-tw)<1 and abs(meta['x']-meta['w']*.5)<1,(tag,shot,meta)
            assert page.evaluate('s.studio.pieces')==saved
            page.wait_for_timeout(400)
            # Crop to the same central window, while retaining the genuine world
            # behind transparent pixels of the game canvas.
            width,height=(940,535) if shot=='room' else (950,422)
            assert meta['h']>=height+6,meta
            rect=dict(x=meta['left']+(meta['w']-width)/2,y=meta['top']+(meta['h']-height)*.5,width=width,height=height)
            out=CACHE/f'{tag}-{shot}.png'
            page.screenshot(path=out,clip=rect,animations='disabled')
            print(tag,shot,'tile width',round(meta['scale']),out.name,flush=True)
        assert not errors,errors


def comparison():
    typefaces=[Path('C:/Windows/Fonts/malgunbd.ttf'),Path('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'),Path('/System/Library/Fonts/AppleSDGothicNeo.ttc')]
    typeface=next(path for path in typefaces if path.exists())
    def font(size):return ImageFont.truetype(str(typeface),size)
    width=1800;pad=38;gap=18;col=(width-pad*2-gap)//2
    board=Image.new('RGB',(width,1100),'#f6f4ec');d=ImageDraw.Draw(board)
    d.text((pad,20),'2층 놀이방',font=font(36),fill='#253e39')
    for i,(tag,title) in enumerate((('before','이전 화면'),('after','개선 화면'))):
        x=pad+i*(col+gap)
        d.text((x,76),title,font=font(23),fill='#40594f')
        y=116
        for shot in ('room','toys'):
            with Image.open(CACHE/f'{tag}-{shot}.png') as src:
                if shot=='toys':
                    d.text((x,y+11),'가구와 바닥 가까이',font=font(19),fill='#40594f')
                    y+=47
                h=round(col*src.height/src.width)
                board.paste(src.convert('RGB').resize((col,h),Image.Resampling.LANCZOS),(x,y));y+=h
    board.crop((0,0,width,y+pad)).save(OUTPUT,quality=94,subsampling=0)
    print(OUTPUT)


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--before',type=Path);cli.add_argument('--after',type=Path)
    args=cli.parse_args()
    if not(args.before or args.after):cli.error('Supply --before or --after.')
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        try:
            if args.before:snap(browser,args.before,'before')
            if args.after:snap(browser,args.after,'after');comparison()
        finally:browser.close()
