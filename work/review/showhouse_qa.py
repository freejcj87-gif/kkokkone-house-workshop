"""Visit a real game save, inspect the playable ten-floor sample and photograph the scene."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from playwright.sync_api import expect, sync_playwright


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
DEVICES = {"wide":(1450, 900), "phone":(390, 844)}
MANOR={'manor-clock','manor-gate','manor-blossom','manor-pond',
       'manor-window','manor-bakery','manor-glass','manor-door'}


def opensite(page, url, prior_save):
    page.goto(url, wait_until="domcontentloaded")
    page.locator('[data-age="8"]').click()
    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    p = page.evaluate('Studio.point(5,5)')
    page.locator('#lot-canvas').click(position={k:p[k] for k in ('x','y')})
    if page.locator('#touch-place').is_visible():
        page.locator('#touch-place').click()
    page.wait_for_function('s.studio.pieces.length===1')
    home = page.evaluate('localStorage.getItem(HOME_STORE)')
    if prior_save is not None:
        page.evaluate("(value)=>localStorage.setItem(HOME_STORE+'-exhibit',value)",prior_save or home)
    page.locator('#estate-catalog-open').click()
    page.locator('#cab-exhibit').click()
    page.wait_for_function("typeof s!=='undefined' && EstateExhibit.enabled && Studio.view.overview")
    return home, prior_save or home


def analyze(page):
    return page.evaluate("""() => {
      const cv = document.querySelector('#lot-canvas'), w=cv.width,h=cv.height;
      const data=cv.getContext('2d').getImageData(0,0,w,h).data;
      let left=w, top=h, right=0, bottom=0, painted=0;
      for(let y=0;y<h;y+=3) for(let x=0;x<w;x+=3){
        if(data[(y*w+x)*4+3]<100)continue;
        left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);painted++;
      }
      const ps=s.studio.pieces, levels=new Set(ps.map(p=>p.level)), kinds=new Set(ps.map(p=>p.kind));
      const floor=new Set(ps.filter(p=>Studio.parts[p.kind].layer==='floor').map(p=>[p.level,p.x,p.z].join('/')));
      const errors=[],locations=new Set();
      for(const p of ps){
        const def=Studio.parts[p.kind];
        const slot=def.layer==='edge' ? [p.level,def.layer,p.r%2,p.x+(p.r===1?1:0),p.z+(p.r===2?1:0)] : [p.level,def.layer,p.x,p.z];
        if(locations.has(slot.join('/'))) errors.push('overlap '+p.kind+' '+slot);
        locations.add(slot.join('/'));
        if(p.x<0||p.x>11||p.z<0||p.z>11) errors.push('outside '+p.kind);
        if(p.level>1&&(!floor.has([p.level-1,p.x,p.z].join('/'))||!floor.has([p.level,p.x,p.z].join('/'))))errors.push('unsupported '+p.kind+' '+slot);
      }
      return {pieces:ps.length,kinds:kinds.size,levels:levels.size,width:(right-left)/w,height:(bottom-top)/h,
        ink:painted*9/(w*h),bounds:[left/w,top/h,right/w,bottom/h],errors,
        train:s.studio.gardenLife.train.running,dog:s.studio.gardenLife.dog.name,
        pond:ps.some(p=>p.kind.startsWith('pond-')||p.kind==='manor-pond'),saveKey:STORE,
        art:ps.filter(p=>p.kind.startsWith('manor-')).map(p=>p.kind)};
    }""")


def snap(page, path, board=False):
    if not path:return
    target=page.locator('#lot-canvas') if board else page
    target.screenshot(path=str(path), quality=94, type='jpeg', animations='disabled')


def settle(page):
    page.wait_for_load_state('networkidle')
    page.evaluate("document.fonts.ready")
    page.wait_for_function("document.querySelector('#lot-canvas').width>200")
    page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")


def first_link(browser,url):
    address=urlsplit(url)
    with browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True) as ctx:
        page=ctx.new_page()
        page.goto(urlunsplit(address._replace(query='house=show')))
        expect(page.locator('#exhibit-house')).to_be_visible()
        expect(page.locator('#age-dialog')).not_to_be_visible()
        assert page.evaluate('localStorage.getItem(HOME_STORE)') is None
        page.locator('#to-gather').click()
        expect(page.locator('#age-dialog')).to_be_visible()
        page.locator('[data-age="8"]').click()
        expect(page.locator('[data-choice]').first).to_be_visible()
        assert page.evaluate('localStorage.getItem(HOME_STORE)') is None


def decorate(page):
    piece_kind='manor-blossom'
    color='#65BCA7'
    stock=page.evaluate('({...s.stock})')
    page.locator('#estate-catalog-open').tap()
    page.locator('[data-cab-group="manor"]').tap()
    assert set(page.locator('[data-cab-item]').evaluate_all('items=>items.map(i=>i.dataset.cabItem)'))==MANOR
    page.locator(f'[data-cab-item="{piece_kind}"]').tap()
    page.locator('.cab-color').tap()
    page.locator(f'[data-color="{color}"]').tap()
    page.locator('#paint-apply').tap()
    page.locator('#craft-start').tap()
    point=page.evaluate("""async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const a=Studio.point(7,6),b=document.getElementById('lot-canvas').getBoundingClientRect();
        return [a.x+b.left,a.y+b.top];}""")
    page.touchscreen.tap(*point)
    page.locator('#touch-place').tap()
    want=page.evaluate("s.studio.pieces.at(-1)")
    assert (want['kind'],want['color'],want['x'],want['z'])==(piece_kind,color,7,6),want
    assert page.evaluate('s.stock.wood')==stock['wood']-2 and page.evaluate('s.stock.leaf')==stock['leaf']-3
    page.reload()
    page.locator('#resume-game').tap()
    assert page.evaluate("s.studio.pieces.at(-1)")==want
    print('PASS eight-item catalog drawer, mint blossom tree, paid placement and reload',flush=True)


def play(browser, args, url, device, size):
    phone = device=='phone'
    ctx = browser.new_context(viewport=dict(zip(('width','height'),size)), device_scale_factor=1.5,
                              is_mobile=phone, has_touch=phone, locale='ko-KR', reduced_motion='reduce')
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    try:
        prior = args.old_save.read_text(encoding='utf8') if args.old_save else ''
        home, old = opensite(page,url,None if args.baseline else prior)
        settle(page)
        metrics=analyze(page)
        assert metrics['levels']==10 and metrics['train'] and metrics['dog'] and metrics['pond'],metrics
        assert not metrics['errors'],metrics['errors']
        if not args.baseline:
            assert metrics['saveKey']!='kkokkone-house-workshop-free-build-v1-exhibit'
            assert MANOR<=set(metrics['art']),MANOR-set(metrics['art'])
            assert page.evaluate("localStorage.getItem(HOME_STORE+'-exhibit')")==old
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        print(device,json.dumps(metrics,ensure_ascii=False),flush=True)
        if args.shots:
            args.shots.mkdir(parents=True,exist_ok=True)
            snap(page,args.shots/f'{device}.jpg')
            snap(page,args.shots/f'{device}-board.jpg',True)
            (args.shots/f'{device}.json').write_text(json.dumps(metrics,ensure_ascii=False,indent=2),encoding='utf8')
        if args.deliver and not phone:snap(page,args.deliver,True)
        if not phone and args.legacy:
            args.legacy.write_text(page.evaluate('localStorage.getItem(STORE)'),encoding='utf8')
        if not args.baseline:
            page.locator('#exhibit-tower').click()
            expect(page.locator('#exhibit-tower')).to_have_attribute('aria-pressed','true')
            settle(page)
            if args.shots:snap(page,args.shots/f'{device}-tower.jpg')
            page.locator('#exhibit-garden').click()
            expect(page.locator('#exhibit-garden')).to_have_attribute('aria-pressed','true')
            settle(page)
            if args.shots:snap(page,args.shots/f'{device}-garden.jpg')
            page.locator('#exhibit-house').click()
            expect(page.locator('#exhibit-house')).to_have_attribute('aria-pressed','true')
            if phone:
                page.set_viewport_size({'width':844,'height':390})
                page.locator('#exhibit-house').scroll_into_view_if_needed()
                expect(page.locator('#exhibit-house')).to_be_in_viewport()
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
                if args.shots:snap(page,args.shots/'short-landscape.jpg')
                page.set_viewport_size(dict(zip(('width','height'),size)))
        page.locator('#floor-select').select_option('8')
        page.wait_for_function('Studio.view.level===8 && !Studio.view.overview')
        if args.shots:snap(page,args.shots/f'{device}-upstairs.jpg',True)
        page.reload()
        page.wait_for_function("typeof s!=='undefined' && Studio.view.level===8 && !Studio.view.overview")
        page.locator('#floor-select').select_option('1')
        page.locator('#garden-open').click()
        expect(page.locator('#garden-train-toggle')).to_be_visible()
        page.locator('#garden-train-toggle').click()
        assert not page.evaluate('s.studio.gardenLife.train.running')
        page.locator('#garden-open').click()
        page.locator('#garden-train-toggle').click()
        assert page.evaluate('s.studio.gardenLife.train.running')
        page.locator('#garden-open').click()
        page.locator('#garden-tab-pond').click()
        fish=page.evaluate('s.studio.gardenLife.fishFeeds')
        page.locator('#garden-feed-fish').click()
        assert page.evaluate('s.studio.gardenLife.fishFeeds')==fish+1
        if not args.baseline:
            assert page.evaluate("localStorage.getItem(HOME_STORE+'-exhibit')")==old
        page.locator('#sample-exit').click()
        page.locator('#resume-game').click()
        assert page.evaluate('localStorage.getItem(HOME_STORE)')==home
        assert page.evaluate('s.studio.pieces.length')==1
        if phone and not args.baseline:decorate(page)
        assert not errors,errors
    finally:
        ctx.close()


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    where=cli.add_mutually_exclusive_group(required=True)
    where.add_argument('--game',type=Path)
    where.add_argument('--url')
    cli.add_argument('--shots',type=Path)
    cli.add_argument('--legacy',type=Path,help='save original playable exhibit for migration test')
    cli.add_argument('--old-save',type=Path,help='optional actual previous exhibited house save')
    cli.add_argument('--baseline',action='store_true',help='capture a pre-redesign game')
    cli.add_argument('--deliver',type=Path)
    args=cli.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        try:
            url=args.url or args.game.resolve().as_uri()
            if not args.baseline:first_link(browser,url)
            for device,size in DEVICES.items():
                play(browser,args,url,device,size)
        finally:
            browser.close()
