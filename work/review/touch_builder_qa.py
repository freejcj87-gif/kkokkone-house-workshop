"""Touch the actual offline game with Chromium pointer events, including a second finger."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
from land_qa import travel

HERE = Path(__file__).resolve().parent
parser = argparse.ArgumentParser()
parser.add_argument('game', nargs='?', type=Path, default=HERE.parents[1]/'outputs/첫-집-체험-2026-12-08.html')
args = parser.parse_args()


def frames(page):
    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')


def point(page, x, z):
    frames(page)
    return page.evaluate("""([x,z])=>{
      const rect=document.querySelector('#lot-canvas').getBoundingClientRect(),p=Studio.point(x,z);
      return [rect.left+p.x,rect.top+p.y]}""",[x,z])


def tap_cell(page, x, z):
    page.touchscreen.tap(*point(page,x,z))


def state(page):
    return page.evaluate('JSON.parse(localStorage.getItem(STORE))')


def dispatch(cdp, event, coords):
    cdp.send('Input.dispatchTouchEvent',dict(type=event,touchPoints=[
        dict(x=x,y=y,id=i+1,radiusX=5,radiusY=5,force=.6) for i,(x,y) in enumerate(coords)]))


def buttons_fit(page):
    assert page.evaluate("""()=>Array.from(document.querySelectorAll('.touch-editor button')).every(b=>{
      const r=b.getBoundingClientRect();return r.width>=47&&r.height>=47&&r.left>=0&&r.right<=innerWidth+.5&&r.bottom<=innerHeight+.5})""")
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')


def study(page,materials):
    page.locator('#to-gather').tap()
    page.evaluate("""items=>items.forEach((k,i)=>{
      const sub=i%3;document.querySelector('[data-subject="'+sub+'"]').click();
      const answer=LEARNING[s.shownBand[sub]][sub][s.next[sub]].answer;
      Array.from(document.querySelectorAll('[data-choice]')).find(b=>b.dataset.choice===answer).click();
      document.querySelector('[data-reward="'+k+'"]').click();document.querySelector('#next-question').click();
    })""",materials)
    page.locator('#return-home').tap()


def new_page(browser, width, height):
    cx=browser.new_context(viewport=dict(width=width,height=height),is_mobile=True,has_touch=True,device_scale_factor=2,offline=True)
    p=cx.new_page();p.set_default_timeout(10000);issues=[]
    p.on('pageerror',lambda e:issues.append(str(e)))
    p.on('request',lambda r:issues.append(r.url) if r.url.startswith(('https:','http:')) else None)
    p.goto(args.game.resolve().as_uri());assert not issues,issues
    p.locator('[data-age="7"]').tap()
    return cx,p,issues


def small_phone(browser):
    cx,p,issues=new_page(browser,320,650)
    cur=state(p);tap_cell(p,5,5);buttons_fit(p)
    assert p.locator('#touch-place').is_enabled() and state(p)==cur
    p.locator('#touch-nudge-1').tap();assert p.locator('#touch-cell').inner_text()=='G6 칸'
    p.locator('#touch-cancel').tap();assert state(p)==cur
    tap_cell(p,5,5);p.locator('#touch-place').tap()
    assert len(state(p)['studio']['pieces'])==1 and state(p)['stock']['wood']==cur['stock']['wood']-1
    tap_cell(p,5,5);assert p.locator('#touch-place').is_disabled();p.locator('#touch-cancel').tap()
    cdp=cx.new_cdp_session(p)
    a=point(p,5,6)
    dispatch(cdp,'touchStart',[a]);dispatch(cdp,'touchCancel',[])
    assert not p.locator('#touch-place').count() and len(state(p)['studio']['pieces'])==1
    # Pulling two fingers apart enlarges only the camera.
    a=point(p,5,5);left=(a[0]-25,a[1]);right=(a[0]+25,a[1])
    dispatch(cdp,'touchStart',[left,right]);dispatch(cdp,'touchMove',[(left[0]-22,left[1]),(right[0]+22,right[1])]);dispatch(cdp,'touchEnd',[])
    assert p.evaluate('Studio.view.zoom')>1.3 and len(state(p)['studio']['pieces'])==1
    assert not p.locator('#touch-place').count()
    p.locator('#edit-mode').tap();p.locator('#touch-pan').tap();buttons_fit(p)
    before=state(p);a=point(p,5,5);old=p.evaluate('[Studio.view.panX,Studio.view.panY]')
    dispatch(cdp,'touchStart',[a]);dispatch(cdp,'touchMove',[(a[0]+25,a[1]+16)]);dispatch(cdp,'touchEnd',[])
    assert p.evaluate('[Studio.view.panX,Studio.view.panY]')!=old and state(p)==before
    p.locator('#touch-cancel').tap();assert not issues,issues
    cx.close()


def large_house(browser):
    cx,p,issues=new_page(browser,390,844);cdp=cx.new_cdp_session(p)
    p.locator('[data-plan="loft"]').tap();p.locator('#apply-plan').tap()
    study(p,['stone']*18+['wood']*6+['leaf']*2)
    for level in range(3,11):
        p.locator('#floor-select').select_option(str(level));p.locator('#copy-floor').tap()
    p.locator('#floor-select').select_option('1');p.locator('#add-mode').tap()
    p.locator('[data-category="garden"]').tap();p.locator('[data-pick="tree-apple"]').tap()
    tap_cell(p,8,5);p.locator('#touch-place').tap()
    pieces=state(p)['studio']['pieces'];tree=next(v for v in pieces if v['kind']=='tree-apple')
    p.locator('#edit-mode').tap();p.locator('#touch-house').tap();buttons_fit(p)
    before=state(p);anchor=p.locator('#touch-cell').inner_text()
    p.locator('#touch-nudge-1').tap();assert p.locator('#touch-place').is_enabled()
    p.locator('#touch-nudge-1').tap();assert p.locator('#touch-place').is_disabled() and '마당' in p.locator('#touch-status').inner_text()
    travel(p,23,9)
    tap_cell(p,23,9);assert p.locator('#touch-place').is_disabled() and '집터 밖' in p.locator('#touch-status').inner_text()
    assert state(p)==before
    p.locator('#touch-cancel').tap();assert state(p)==before
    p.locator('#touch-house').tap();p.locator('#touch-nudge-3').tap()
    p.screenshot(path=str(HERE/'touch-house-phone.png'))
    p.locator('#touch-place').tap();after=state(p)
    assert after['stock']==before['stock'] and after['balance']==before['balance']
    assert {v['level'] for v in after['studio']['pieces']}==set(range(1,11))
    assert len(after['studio']['history'])==len(before['studio']['history'])+1
    assert next(v for v in after['studio']['pieces'] if v['uid']==tree['uid'])==tree
    for old,new in zip(before['studio']['pieces'],after['studio']['pieces']):
        assert (new==old if old['uid']==tree['uid'] else new=={**old,'z':old['z']+1})
    p.reload();p.locator('#resume-game').tap();p.locator('#undo-edit').tap()
    assert state(p)['studio']['pieces']==before['studio']['pieces'] and state(p)['stock']==before['stock']
    p.locator('#edit-mode').tap();frames(p)
    # Touch and drag the visible tree. Its loupe appears above the finger, and no placement is charged.
    a=point(p,8,5);a=(a[0],a[1]-5);stock=state(p)['stock']
    dispatch(cdp,'touchStart',[a]);dispatch(cdp,'touchMove',[(a[0]+14,a[1])]);frames(p)
    assert p.locator('#touch-heading').inner_text().endswith('옮기기')
    middle=(a[0]+36,a[1]+9);dispatch(cdp,'touchMove',[middle]);frames(p)
    assert p.locator('.touch-loupe').is_visible() and p.locator('.touch-loupe').bounding_box()['y']<middle[1]
    assert state(p)['studio']['pieces']==before['studio']['pieces']
    p.screenshot(path=str(HERE/'touch-drag-phone.png'))
    dispatch(cdp,'touchEnd',[]);assert not p.locator('.touch-loupe').is_visible()
    tap_cell(p,7,7);p.locator('#touch-place').tap()
    relocated=next(v for v in state(p)['studio']['pieces'] if v['uid']==tree['uid'])
    assert (relocated['x'],relocated['z'])==(7,7) and state(p)['stock']==stock
    p.locator('#undo-edit').tap()
    assert next(v for v in state(p)['studio']['pieces'] if v['uid']==tree['uid'])==tree
    p.locator('#edit-mode').tap();tap_cell(p,5,5)
    floor=next(v for v in pieces if v['kind']=='floor-oak' and v['x']==5 and v['z']==5)
    if p.evaluate('Studio.view.selected')!=floor['uid']:p.locator('[data-layer-uid="'+str(floor['uid'])+'"]').tap()
    p.locator('#move').tap();assert '받치고' in p.locator('#feedback').inner_text() and not p.locator('#touch-place').count()
    assert not issues,issues
    cx.close()


def large_screen(browser):
    cx,p,issues=new_page(browser,820,1024)
    tap_cell(p,5,5);buttons_fit(p)
    p.locator('#touch-nudge-1').tap();p.locator('#touch-place').tap()
    assert state(p)['studio']['pieces'][0]['x']==6 and not issues
    cx.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome',headless=True)
        small_phone(browser);print('320px touch passed',flush=True)
        large_house(browser);print('390px ten-story touch passed',flush=True)
        large_screen(browser);browser.close()
    print('PASS touch 320/390/820: staged add/cancel, precision steps, invalid locations, real drag and magnifier, pinch and pan, ten-story move excluding garden, support, save/reload/atomic undo, no online requests.')
