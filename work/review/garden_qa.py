"""Exercise real in-game garden controls, rail connectivity, four dogs, ponds, and persistence."""
import argparse
from hashlib import sha256
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
parser=argparse.ArgumentParser()
parser.add_argument('game',type=Path,nargs='?',default=ROOT/'outputs/첫-집-체험-2026-12-08.html')
parser.add_argument('--draft',action='store_true',help='Run interaction tests before all actor renders are bundled')
parser.add_argument('--shots',type=Path,default=HERE/'garden-shots')
args=parser.parse_args()
args.shots.mkdir(parents=True,exist_ok=True)

def screen(page,name):
    page.screenshot(path=str(args.shots/(name+'.jpg')),type='jpeg',quality=90)

def life(page):
    return page.evaluate('s.studio.gardenLife')

def check_ui(page):
    pos=page.locator('#garden-life-dialog').bounding_box()
    assert pos['x']>=0 and pos['x']+pos['width']<=page.viewport_size['width']+1
    assert page.locator('#garden-life-dialog').evaluate('e=>e.scrollWidth<=e.clientWidth+1')

def launch(browser,w,h):
    ctx=browser.new_context(viewport={'width':w,'height':h},locale='ko-KR',offline=True,reduced_motion='reduce')
    page=ctx.new_page()
    page.set_default_timeout(7000);page.set_default_navigation_timeout(30000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append('external resource '+r.url) if r.url.startswith(('https:','http:')) else None)
    page.goto(args.game.resolve().as_uri())
    page.locator('[data-age="7"]').click()
    return ctx,page,errors

def resume(page):
    page.reload();page.locator('#resume-game').click()

def fire(page,id):
    page.locator('#'+id).click()

def open_garden(page,tab):
    fire(page,'garden-open');fire(page,'garden-tab-'+tab);check_ui(page)

def tile(page,x,z):
    pos=page.evaluate('async a=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return Studio.point(...a)}',[x,z])
    page.locator('#lot-canvas').click(position=pos)

def catalog(page,id,query):
    fire(page,'estate-catalog-open')
    page.locator('#estate-cabinet [type=search]').fill(query)
    page.locator(f'[data-cab-item="{id}"]').click()
    fire(page,'craft-start')

def test_garden(browser,w,h,breed):
    ctx,p,errors=launch(browser,w,h)
    if not args.draft:
        assert p.evaluate("""['rail-engine','rail-carriage','pet-dog-corgi','pet-dog-poodle','pet-dog-dalmatian','pet-dog-golden'].every(id=>STUDIO_ART.items[id].views.length===4)""")
    before=p.evaluate('({...s.stock})')
    open_garden(p,'train');screen(p,f'{w}-train-panel')
    fire(p,'garden-install-loop')
    assert p.evaluate('s.studio.pieces.length')==8
    assert p.evaluate('s.stock.wood')==before['wood']-4 and p.evaluate('s.stock.stone')==before['stone']-4
    info=p.evaluate('()=>{const v=GardenLife.findRoutes(s.studio.pieces);return [v.count,v.ends,v.cycles[0].segments.length,v.cycles[0].length]}')
    assert info[:3]==[8,0,8] and abs(info[3]-(4+3.141593))<.00001
    p.locator('.garden-paints summary').click()
    fire(p,'garden-train-paint-D45768');assert life(p)['train']['paint']=='#D45768'
    p.locator('#garden-train-custom').fill('#7766cc')
    assert life(p)['train']['paint']=='#7766CC'
    fire(p,'garden-train-toggle');p.wait_for_timeout(500);assert life(p)['train']['running']
    if not args.draft:
        checksum=lambda:sha256(p.locator('#lot-canvas').screenshot()).hexdigest()
        snap=checksum();p.wait_for_timeout(550);assert snap!=checksum(),'train animation must change the rail-only board pixels'
    if w>=390:screen(p,f'{w}-train-running')
    resume(p);assert life(p)['train']['running'] and life(p)['train']['paint']=='#7766CC'
    open_garden(p,'train');fire(p,'garden-train-toggle');assert not life(p)['train']['running']
    straight=p.evaluate("s.studio.pieces.find(p=>p.kind==='rail-straight'&&p.r===0)")
    catalog(p,'rail-tunnel','기차 터널');fire(p,'rotate-draft')
    tile(p,straight['x'],straight['z']);assert p.evaluate('s.studio.pieces.length')==8
    for _ in range(3):fire(p,'rotate-draft')
    tile(p,straight['x'],straight['z']);assert p.evaluate('s.studio.pieces.length')==9
    open_garden(p,'train');fire(p,'garden-train-toggle');p.wait_for_timeout(420)
    assert life(p)['train']['running'] and p.evaluate('GardenLife.findRoutes(s.studio.pieces).cycles.length')==1
    open_garden(p,'train');fire(p,'garden-train-toggle')
    fire(p,'undo-edit');assert p.evaluate('s.studio.pieces.length')==8
    p.locator('#undo-edit').click();assert p.evaluate('s.studio.pieces.length')==0 and p.evaluate('s.stock')==before
    # Hand-build a second, tighter loop with four curved pieces. The fourth rotation closes it.
    open_garden(p,'train');fire(p,'garden-pick-curve')
    if p.locator('#fit-view').is_enabled():fire(p,'fit-view')
    for (x,z,r) in [(4,4,3),(5,4,2),(5,5,1),(4,5,0)]:
        turn=p.evaluate('Studio.view.turn')
        for _ in range((r-turn)%4):fire(p,'rotate-draft')
        tile(p,x,z)
    assert p.evaluate('GardenLife.findRoutes(s.studio.pieces).cycles.length')==1,p.evaluate('s.studio.pieces')
    open_garden(p,'train');fire(p,'garden-train-toggle')
    fire(p,'edit-mode');tile(p,4,4);fire(p,'rotate-piece');p.wait_for_timeout(300)
    assert p.evaluate('GardenLife.findRoutes(s.studio.pieces).cycles.length')==0
    assert not life(p)['train']['running'],'changing a turn must stop the train on a broken line'
    open_garden(p,'train');assert '열려' in p.locator('.garden-help').inner_text();fire(p,'garden-close')
    fire(p,'undo-edit')
    assert p.evaluate('GardenLife.findRoutes(s.studio.pieces).cycles.length')==1
    open_garden(p,'puppy');screen(p,f'{w}-adopt-panel')
    fire(p,'garden-breed-'+breed);p.locator('#garden-dog-name').fill('단추');fire(p,'garden-adopt')
    dog=life(p)['dog'];assert dog['name']=='단추' and dog['breed']==breed
    for action in ['pet','feed','ball','walk']:
        open_garden(p,'puppy');fire(p,'garden-care-'+action);assert life(p)['dog']['care'][action]==1
    open_garden(p,'puppy');fire(p,'garden-care-paw');assert life(p)['dog']['care']['paw']==1
    resume(p);assert life(p)['dog']['name']=='단추' and life(p)['dog']['care']['ball']==1
    open_garden(p,'pond');fire(p,'garden-pick-pond');tile(p,6,6)
    assert p.evaluate("s.studio.pieces.some(p=>p.kind==='pond-lily')")
    open_garden(p,'pond');fire(p,'garden-feed-fish');assert life(p)['fishFeeds']==1
    resume(p);assert life(p)['fishFeeds']==1
    assert not errors,errors
    ctx.close();print(f'PASS {w}x{h} {breed}: loop+cost/refund, manual curves, train running/stop/reload, adoption, five interactions, pond feed and saves',flush=True)

with sync_playwright() as playwright:
    shells=sorted((Path.home()/'AppData/Local/ms-playwright').glob('chromium_headless_shell-*/**/chrome-headless-shell.exe'))
    browser=playwright.chromium.launch(executable_path=str(shells[-1]) if shells else None)
    for v in [(390,844,'corgi'),(1280,820,'golden')]:test_garden(browser,*v)
    for (w,h,breed) in [(320,640,'dalmatian'),(820,1100,'poodle')]:
        ctx,p,errors=launch(browser,w,h);open_garden(p,'puppy');fire(p,'garden-breed-'+breed)
        p.locator('#garden-dog-name').fill('콩이');fire(p,'garden-adopt');resume(p)
        assert life(p)['dog']['breed']==breed and not errors
        ctx.close();print(f'PASS {w}x{h} {breed} adoption and save',flush=True)
    browser.close()
