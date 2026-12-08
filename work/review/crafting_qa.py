"""Exercise recipe planning, study and paid placement on a real touch viewport."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser()
parser.add_argument('game', nargs='?', type=Path, default=ROOT/'outputs/첫-집-체험-2026-12-08.html')
args = parser.parse_args()

def state(page):
    return page.evaluate('JSON.parse(localStorage.getItem(STORE))')

def tap_cell(page, x, z):
    point = page.evaluate("""async ([x,z])=>{
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const p=Studio.point(x,z), b=document.getElementById('lot-canvas').getBoundingClientRect();
        return [p.x+b.left,p.y+b.top]
    }""",[x,z])
    page.touchscreen.tap(*point)

def select_part(page, key, color=None):
    page.locator('#estate-catalog-open').tap()
    name = page.evaluate('key=>Studio.parts[key].label',key)
    page.get_by_role('searchbox').fill(name)
    page.locator(f'[data-cab-item="{key}"]').tap()
    if color:
        page.locator('.cab-color').tap()
        page.locator(f'[data-color="{color}"]').tap()
        page.locator('#paint-apply').tap()
    page.locator('#craft-start').tap()

def answer(page):
    key = page.evaluate("LEARNING[s.shownBand[s.subject]][s.subject][s.next[s.subject]].answer")
    page.locator('[data-choice]').evaluate_all(
        "(choices,key)=>choices.find(b=>b.dataset.choice===key).click()",key)
    assert state(page)['pending']

def play(browser,width):
    context=browser.new_context(viewport={'width':width,'height':844 if width>320 else 680},has_touch=True,is_mobile=True,offline=True)
    page=context.new_page();page.set_default_timeout(9000);errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(args.game.resolve().as_uri());page.locator('[data-age="7"]').tap()
    key='greenhouse';color='#65BCA7'
    # Spend the original glass collecting two physical greenhouses first.
    for x in (4,6):
        select_part(page,key);tap_cell(page,x,5);page.locator('#touch-place').tap()
    before=state(page)
    assert before['stock']['glass']==0 and len(before['studio']['pieces'])==2
    select_part(page,key,color)
    assert state(page)['mode']=='gather' and '유리 2개' in page.locator('#craft-panel').inner_text()
    answer(page)
    assert page.locator('[data-reward="glass"]').inner_text().endswith('필요해')
    page.reload();page.locator('#resume-game').tap()
    assert state(page)['pending'] and state(page)['craftPlan']=={'kind':key,'color':color}
    page.locator('[data-reward="glass"]').tap();assert state(page)['bag']['glass']==2
    # No cost can be charged by aiming, touching an occupied tile, or cancelling the draft.
    page.locator('#craft-home').tap()
    assert state(page)['stock']['glass']==2 and state(page)['bag']['glass']==0
    assert page.evaluate('Studio.view.active')==key and page.evaluate('Studio.view.color')==color
    tap_cell(page,4,5);assert page.locator('#touch-place').is_disabled()
    page.locator('#touch-cancel').tap();assert state(page)['craftPlan']['color']==color
    tap_cell(page,5,6);assert page.locator('#touch-place').is_enabled()
    page.locator('#touch-cancel').tap();assert state(page)['stock']['glass']==2
    page.reload();page.locator('#resume-game').tap();assert page.evaluate('Studio.view.color')==color
    tap_cell(page,5,6);page.locator('#touch-place').tap()
    built=state(page);assert built['stock']['glass']==0 and 'craftPlan' not in built
    assert built['studio']['pieces'][-1]['color']==color and len(built['studio']['pieces'])==3
    assert '만들기 성공' in page.locator('#feedback').inner_text()
    page.locator('#undo-edit').tap();assert state(page)['stock']['glass']==2 and state(page)['craftPlan']['kind']==key
    page.locator('#craft-cancel').tap();assert 'craftPlan' not in state(page)
    # The material session supplied the Korean stamp. Earn English and math for a special.
    select_part(page,'rose-arch',color)
    for j in (1,2):
        assert page.evaluate('s.subject')==j
        assert page.locator(f'[data-subject="{j}"]').get_attribute('aria-pressed')=='true'
        answer(page);page.locator('[data-reward="leaf"]').tap()
        if j==1:
            page.screenshot(path=str(ROOT/'work/review'/f'craft-stamps-{width}.png'))
            page.locator('#next-question').tap()
    page.locator('#craft-home').tap();assert state(page)['balance']['tickets']==1
    tap_cell(page,5,7);page.locator('#touch-place').tap()
    assert state(page)['balance']['tickets']==0 and 'craftPlan' not in state(page)
    if width==390:
        select_part(page,'star-lantern',color);page.locator('#return-home').tap()
        saved=state(page)
        page.locator('#estate-catalog-open').tap();page.locator('#cab-exhibit').tap()
        page.wait_for_url('**?house=show')
        assert 'craftPlan' not in state(page)
        page.locator('#floor-select').select_option('1')
        select_part(page,'greenhouse')
        assert state(page)['craftPlan']['kind']==key
        page.locator('#sample-exit').tap();page.locator('#resume-game').tap()
        assert state(page)['craftPlan']==saved['craftPlan'] and state(page)['stock']==saved['stock']
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors, errors
    print(f'{width}px: target + paint, earned materials and stamps, unfinished reward reload, placement/cancel/undo, special ticket',flush=True)
    context.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    for width in (390,320): play(browser,width)
    browser.close()
