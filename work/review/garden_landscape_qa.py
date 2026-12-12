"""Play the published garden, compare two camera positions and exercise both rendering paths."""
import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageStat
from playwright.sync_api import sync_playwright


ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'outputs'
CACHE=Path(__file__).resolve().parent/'garden-views'
BEFORE_AFTER=OUT/'집터-풍경-블렌더-개선-전후-2026-12-12.jpg'
OVERVIEW=OUT/'집터-풍경-한눈에-2026-12-12.jpg'

def address(game):
    return game if game.startswith(('http://','https://')) else Path(game).resolve().as_uri()

def after_frames(page):
    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')

def ready(page):
    page.wait_for_function("document.querySelector('#world-landscape')?.dataset.landscapeReady==='true'",timeout=45000)
    after_frames(page)

def camera(page,x,z,tw):
    return page.evaluate("""async ([x,z,tw])=>{
        const frames=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const v=Studio.view,box=document.querySelector('#lot-canvas').getBoundingClientRect();
        v.mode='inspect';v.selected=null;
        v.zoom*=tw/(Studio.point(1,1,1).x-Studio.point(0,0,1).x);
        Studio.frame();await frames();
        const at=Studio.point(x,z,1);v.panX+=box.width*.5-at.x;v.panY+=box.height*.52-at.y;
        Studio.frame();await frames();
        const now=Studio.point(x,z,1);
        return [Math.round(now.x),Math.round(now.y),Math.round(Studio.point(1,1,1).x-Studio.point(0,0,1).x)];
    }""",[x,z,tw])

def capture(page,tag,shot):
    if not tag:return
    CACHE.mkdir(exist_ok=True)
    page.locator('#lot-canvas').screenshot(path=CACHE/f'{tag}-{shot}.png',animations='disabled')

def make_comparison():
    paths=[CACHE/f'{tag}-house.png' for tag in ['before','after']]
    with Image.open(paths[0]) as before,Image.open(paths[1]) as after:
        assert before.size==after.size
        w,h=before.size;canvas=Image.new('RGB',(w,2*h+108),'#faf8f0');d=ImageDraw.Draw(canvas)
        fonts=['C:/Windows/Fonts/malgunbd.ttf','/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc']
        font=ImageFont.truetype(next(p for p in fonts if Path(p).exists()),24)
        for i,(src,text) in enumerate([(before,'이전 집터'),(after,'Blender로 만든 집터')]):
            y=i*(h+54);d.text((22,y+9),text,font=font,fill='#2d4941')
            canvas.paste(src,(0,y+54))
        canvas.save(BEFORE_AFTER,quality=94,subsampling=0)
    with Image.open(CACHE/'after-meadow.png') as overview:
        gap=12;half=(overview.width-gap)//2;row=round(half*.5)
        sheet=Image.new('RGB',(overview.width,overview.height+row+108),'#faf8f0');d=ImageDraw.Draw(sheet)
        d.text((22,9),'견본집과 주변 풍경',font=font,fill='#2d4941');sheet.paste(overview,(0,54))
        for i,(tag,title) in enumerate([('creek','개울을 건너는 나무다리'),('pavilion','수련이 핀 물가의 정자')]):
            x=i*(half+gap);d.text((x+16,overview.height+62),title,font=font,fill='#2d4941')
            with Image.open(CACHE/('after-'+tag+'.png')) as large:
                cw=min(large.width,900);ch=min(large.height,round(cw*row/half))
                l=(large.width-cw)//2;t=(large.height-ch)//2
                if tag=='pavilion':t=max(0,t-round(ch*.28))
                frame=large.crop((l,t,l+cw,t+ch)).resize((half,row),Image.Resampling.LANCZOS)
                sheet.paste(frame,(x,overview.height+108))
        sheet.save(OVERVIEW,quality=94,subsampling=0)

def check(browser,game,tag=None,mode='auto',width=1400,height=960):
    with browser.new_context(viewport={'width':width,'height':height},locale='ko-KR',reduced_motion='reduce') as ctx:
        if mode=='cycles':
            ctx.add_init_script("""{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){
                return k==='webgl2'?null:get.call(this,k,...a)}}""")
        if mode=='webgl':
            # Exercise the real shader and framebuffer even on CI's software GPU.
            ctx.add_init_script("""{const get=WebGL2RenderingContext.prototype.getExtension;
                WebGL2RenderingContext.prototype.getExtension=function(k){return k==='WEBGL_debug_renderer_info'?null:get.call(this,k)}}""")
        page=ctx.new_page();errors=[];warning=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('console',lambda msg:warning.append(msg.text) if msg.type=='warning' else None)
        old=tag=='before'
        page.goto(address(game)+'?house=show'+('' if old else '#garden'),wait_until='load')
        if old:page.locator('#floor-select').select_option('1')
        page.wait_for_function("Studio.view.level===1&&!Studio.view.overview&&document.querySelector('#lot-canvas').width>300")
        # Use the same editing tray in both builds so their canvas bounds match.
        page.evaluate("()=>{Studio.view.mode='inspect';Studio.view.selected=null;render()}")
        after_frames(page)
        if not old:ready(page)
        original=page.evaluate('JSON.stringify(s.studio.pieces)')
        center=page.evaluate("""()=>{const cells=s.studio.pieces.filter(q=>q.level===1&&Studio.parts[q.kind].layer==='floor');
            const xs=cells.map(p=>p.x),zs=cells.map(p=>p.z);
            return [(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...zs)+Math.max(...zs))/2]}""")
        box=page.locator('#lot-canvas').bounding_box()
        tile=min(90,box['width']/12,box['height']/5)
        home=camera(page,*center,tile)
        if not old:ready(page)
        capture(page,tag,'house')
        camera(page,9,9,min(box['width']/30,box['height']/18))
        if not old:ready(page)
        capture(page,tag,'meadow')
        if not old:
            meta=page.locator('#world-landscape').evaluate('(c)=>({...c.dataset})')
            assert meta['landscapeRenderer'] in ('blender-cycles','webgl2'),meta
            if mode in ('cycles','webgl'):
                assert meta['landscapeRenderer']=={'cycles':'blender-cycles','webgl':'webgl2'}[mode],(meta,warning)
            assert int(meta['hiddenPlants'])>0,meta
            if tag:
                for shot,x,z in [('creek',-.3,6.5),('pavilion',25.5,16.7)]:
                    camera(page,x,z,min(122,box['width']/10,box['height']/4.4))
                    ready(page);capture(page,tag,shot)
            assert page.evaluate('JSON.stringify(s.studio.pieces)')==original
            # Hide plants under a new building and restore them with the original layout.
            page.evaluate("""()=>{window.beforeGardenFixture=s.studio.pieces;s.studio.pieces=[...s.studio.pieces];
              for(let x=14;x<23;x++)for(let z=12;z<23;z++)s.studio.pieces.push({uid:9000+x*24+z,kind:'floor-oak',x,z,level:1,r:0});
              Studio.frame()}""")
            after_frames(page)
            hidden=int(page.locator('#world-landscape').get_attribute('data-hidden-plants'))
            assert hidden>int(meta['hiddenPlants'])
            page.evaluate('()=>{s.studio.pieces=window.beforeGardenFixture;Studio.frame()}')
            after_frames(page)
            assert int(page.locator('#world-landscape').get_attribute('data-hidden-plants'))==int(meta['hiddenPlants'])
            assert page.evaluate('JSON.stringify(s.studio.pieces)')==original
            if tag:
                with Image.open(CACHE/f'{tag}-meadow.png') as im:
                    assert min(ImageStat.Stat(im.convert('RGB')).stddev)>18
            print(f'{width}x{height} {meta["landscapeRenderer"]}, {meta["hiddenPlants"]} plants clear at house; {hidden} after addition',flush=True)
        assert not errors,errors
        return home

if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('game');cli.add_argument('--before');cli.add_argument('--photos',action='store_true')
    cli.add_argument('--modes',action='store_true')
    args=cli.parse_args()
    with sync_playwright() as p:
        browser=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
        try:
            older=check(browser,args.before,'before') if args.before else None
            newer=check(browser,args.game,'after' if args.photos else None)
            if older:assert older==newer,(older,newer)
            if args.photos and args.before:make_comparison()
            if args.modes:
                check(browser,args.game,mode='cycles',width=390,height=844)
                check(browser,args.game,mode='webgl',width=1000,height=768)
        finally:browser.close()
