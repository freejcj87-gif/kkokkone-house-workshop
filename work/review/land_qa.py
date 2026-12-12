"""Exercise first placement, map travel, touch panning and legacy save reload on a real game."""
import argparse
import base64
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright


def settle(page):
    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')


def screen_cell(page, x, z):
    settle(page)
    return page.evaluate("""([x,z])=>{
      const r=document.querySelector('#lot-canvas').getBoundingClientRect(),a=Studio.point(x,z);
      return [r.left+a.x,r.top+a.y]}""", [x,z])


def travel(page, x, z):
    page.locator('#plot-map-open').tap()
    field=page.locator('#plot-map-surface')
    p=field.evaluate("""(c,[x,z])=>{
      const r=c.getBoundingClientRect(),n=Studio.size,u=(c.width-56)/n;
      return [r.left+r.width*(.5+(x+z-n+1)*u/(2*c.width)),
              r.top+r.height*(.5+(z-x)*u/(4*c.height))]}""", [x,z])
    page.touchscreen.tap(*p)
    assert not field.is_visible()
    settle(page)


def place_floor(page, x, z):
    page.touchscreen.tap(*screen_cell(page,x,z))
    assert page.locator('#touch-place').is_enabled()
    page.locator('#touch-place').tap()
    assert page.evaluate("([x,z])=>s.studio.pieces.some(p=>p.x===x&&p.z===z&&p.kind==='floor-oak')", [x,z])


def camera_orbit(page):
    # A coloured wall, two unequal wings and a second floor distinguish all four sides.
    travel(page,11,11)
    place_floor(page,12,11)
    place_floor(page,11,12)
    page.locator('#floor-select').select_option('2')
    place_floor(page,11,11)
    page.locator('#floor-select').select_option('1')
    page.evaluate("()=>Studio.choose('wall-window','#BC6171')")
    page.touchscreen.tap(*screen_cell(page,12,11))
    page.locator('#touch-place').tap()
    page.locator('#edit-mode').tap()
    page.touchscreen.tap(*screen_cell(page,12,11))
    page.locator('#zoom-in').tap()
    settle(page)
    saved=page.evaluate('structuredClone(s.studio)')
    selected=page.evaluate('[Studio.view.selected,Studio.view.zoom,Studio.view.panX,Studio.view.panY]')
    assert selected[0] is not None
    page.locator('#tower-overview').tap()
    images=[];landscapes=[]
    corners=[]
    for turn in range(5):
        if turn:
            page.locator('#orbit-view').tap()
        page.wait_for_timeout(250)
        settle(page)
        assert page.evaluate('Studio.view.orbit')==turn%4
        png=page.evaluate("document.querySelector('#lot-canvas').toDataURL().split(',')[1]")
        images.append(Image.open(BytesIO(base64.b64decode(png))).convert('RGB').resize((130,150),Image.Resampling.BOX))
        page.wait_for_function("document.querySelector('#world-landscape').dataset.landscapeReady==='true'")
        background=page.evaluate("""()=>{const thumb=document.createElement('canvas');
            thumb.width=96;thumb.height=64;thumb.getContext('2d').drawImage(document.querySelector('#world-landscape'),0,0,96,64);
            return thumb.toDataURL().split(',')[1]}""")
        landscapes.append(Image.open(BytesIO(base64.b64decode(background))).convert('RGB'))
        corners.append(page.evaluate('[[11,11],[12,11],[11,12]].map(([x,z])=>Studio.point(x,z,1))'))
        assert page.evaluate('s.studio.pieces')==saved['pieces']
    def difference(a,b):
        return sum(ImageStat.Stat(ImageChops.difference(a,b)).mean)/3
    differences=[difference(images[i],images[j]) for i in range(4) for j in range(i+1,4)]
    assert min(differences)>.4,differences
    scenery=[difference(landscapes[i],landscapes[j]) for i in range(4) for j in range(i+1,4)]
    assert min(scenery)>2 and difference(landscapes[0],landscapes[4])<1.5,scenery
    assert corners[0]==corners[4] and difference(images[0],images[4])<1.5,difference(images[0],images[4])
    page.locator('#back-to-floor').tap()
    settle(page)
    assert page.evaluate('s.studio.pieces')==saved['pieces']
    assert page.evaluate('s.studio.history')==saved['history']
    restored=page.evaluate('[Studio.view.selected,Studio.view.zoom,Studio.view.panX,Studio.view.panY]')
    assert restored[0]==selected[0] and all(abs(a-b)<.01 for a,b in zip(restored[1:],selected[1:])),(restored,selected)


def run(browser,url,width,height):
    context=browser.new_context(viewport=dict(width=width,height=height),is_mobile=True,has_touch=True)
    page=context.new_page()
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto(url)
    page.locator('[data-age="8"]').tap()
    assert page.evaluate('Studio.size')==24
    place_floor(page,5,5)
    first=page.evaluate('structuredClone(s.studio.pieces[0])')
    spacing=page.evaluate('2*(Studio.point(6,5).x-Studio.point(5,5).x)')
    assert spacing>=38,spacing
    page.locator('#plot-map-open').tap()
    page.locator('#map-close').tap()
    assert page.evaluate('s.studio.pieces.length')==1
    for x,z in [(23,0),(0,23),(23,23),(0,0)]:
        travel(page,x,z)
        place_floor(page,x,z)
    # Incrementing past the last row must not silently place the item in the old cell.
    travel(page,22,23)
    page.touchscreen.tap(*screen_cell(page,22,23))
    page.locator('#touch-nudge-3').tap()
    assert page.locator('#touch-place').is_disabled()
    page.locator('#touch-cancel').tap()
    page.locator('#plot-map-open').tap()
    page.locator('#map-home').tap()
    assert page.evaluate("s.studio.pieces.length")==5
    # At default zoom the child can drag in pan mode; changing the view spends no stock.
    page.locator('#edit-mode').tap()
    page.locator('#touch-pan').tap()
    settle(page)
    a=screen_cell(page,5,5)
    before=page.evaluate('[Studio.view.panX,Studio.view.panY]')
    cdp=context.new_cdp_session(page)
    for action,x,y in [('touchStart',a[0],a[1]),('touchMove',a[0]+31,a[1]+16),('touchEnd',0,0)]:
        samples=[] if action=='touchEnd' else [dict(x=x,y=y,id=1,radiusX=5,radiusY=5)]
        cdp.send('Input.dispatchTouchEvent',dict(type=action,touchPoints=samples))
    assert page.evaluate('[Studio.view.panX,Studio.view.panY]')!=before
    assert page.evaluate('Studio.view.zoom')==1
    page.locator('#touch-cancel').tap()
    assert page.evaluate("s.studio.pieces[0]")==first
    # Load an actual v3-shaped save with the original 0..11 bounds and no camera metadata.
    page.evaluate("""()=>{s.studio={
      version:3,level:1,nextId:3,pieces:[{uid:1,kind:'floor-oak',x:11,z:11,r:0},
      {uid:2,kind:'wall-timber',x:11,z:11,r:0}],history:[]};save()}""")
    page.reload()
    page.locator('#resume-game').tap()
    assert page.evaluate('s.studio.pieces.every(p=>p.x===11&&p.z===11)&&s.studio.nextId===3')
    travel(page,20,18)
    place_floor(page,20,18)
    assert page.evaluate('s.studio.pieces.at(-1).uid')==3
    camera_orbit(page)
    assert not errors,errors
    context.close()


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('game')
    args=parser.parse_args()
    url=args.game if args.game.startswith(('https://','http://')) else Path(args.game).resolve().as_uri()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome',headless=True)
        for width,height in [(390,844),(820,1024)]:
            run(browser,url,width,height)
            print(f'PASS {width}x{height}: 24x24 edges, map, touch, pan, v3 migration, four distinct house views, edit restoration')
        browser.close()
