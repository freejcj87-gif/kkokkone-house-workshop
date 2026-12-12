"""Run wardrobe scenarios in the bundled game with a real browser and save."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def open_closet(page):
    if page.locator('#resident-closet').is_visible():
        return
    if not page.locator('#resident-dress').is_visible():
        page.locator('#visit').click()
    page.locator('#resident-dress').click()
    expect(page.locator('#resident-closet')).to_be_visible()


def select(page, shelf, item):
    page.locator(f'[data-closet-tab="{shelf}"]').click()
    page.locator(f'#look-{item}').click()


def stock(page):
    return page.evaluate('({...s.stock})')


def resident(page):
    return page.evaluate('s.studio.resident')


def balance(page, before, **prices):
    wanted = {k: v-prices.get(k, 0) for k, v in before.items()}
    assert stock(page) == wanted, (stock(page), wanted)


def geometry(page):
    sizes = page.evaluate("""() => {
      const rect=q=>{const r=document.querySelector(q).getBoundingClientRect();
        return [r.x,r.y,r.right,r.bottom]};
      const ok=q=>{const el=document.querySelector(q),r=el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};
      return {mirror:rect('#closet-mirror'),list:rect('#closet-choices'),apply:rect('#closet-apply'),
        open:rect('#resident-closet'),width:innerWidth,height:innerHeight,
        tabs:[...document.querySelectorAll('[data-closet-tab]')].every(b=>ok('#'+b.id)&&
          b.getBoundingClientRect().height>=44&&(!ART['closet-'+b.dataset.closetTab]||
          (b.querySelector('img')?.naturalWidth>0&&b.querySelector('img').alt===''))),
        checkout:ok('#closet-apply'),mirrorVisible:ok('#closet-mirror')};
    }""")
    assert sizes['tabs'] and sizes['checkout'] and sizes['mirrorVisible'], sizes
    assert sizes['open'][0] >= 0 and sizes['open'][2] <= sizes['width'], sizes
    assert sizes['apply'][3] <= sizes['height'] and sizes['list'][3]-sizes['list'][1] >= 54, sizes
    return sizes


def exercise(page, url, shots):
    page.goto(url)
    page.locator('[data-age="8"]').click()
    open_closet(page)
    defaults = resident(page)['style']
    assert defaults == dict(skin='peach', hair='long', hairColor='ink', outfit='stripe',
                            color='forest', makeup='none', prop='none', accessory='none'), defaults
    before = stock(page)
    select(page, 'clothes', 'outfit-dress')
    expect(page.locator('#closet-cost')).to_contain_text('천 2개 · 잎 1개')
    assert resident(page)['style'] == defaults and stock(page) == before
    page.locator('#closet-close').click()
    open_closet(page)
    expect(page.locator('#look-outfit-stripe')).to_have_attribute('aria-pressed', 'true')
    for size in ((320, 568), (360, 640), (390, 844), (844, 390), (800, 820)):
        page.set_viewport_size(dict(zip(('width', 'height'), size)))
        geometry(page)
        if shots and size[0] in (360,800):
            page.locator('#resident-closet').screenshot(path=shots/f'wardrobe-{size[0]}.png')
    select(page, 'clothes', 'outfit-dress')
    select(page, 'accessories', 'accessory-bow')
    expect(page.locator('#closet-cost')).to_contain_text('천 3개 · 잎 1개')
    page.evaluate("()=>{const a=document.getElementById('closet-apply');a.click();a.click()}")
    expect(page.locator('#resident-closet')).to_have_count(0)
    balance(page, before, cloth=3, leaf=1)
    now = resident(page)
    assert now['style']['accessory']=='bow' and now['style']['outfit']=='dress', now
    assert sorted(now['wardrobe']['owned'])==['accessory:bow','outfit:dress'], now
    before = stock(page)
    open_closet(page)
    page.locator('#closet-first-look').click()
    expect(page.locator('#closet-cost')).to_contain_text('재료 0개')
    page.locator('#closet-apply').click()
    assert resident(page)['style'] == defaults
    open_closet(page)
    select(page,'clothes','outfit-dress')
    expect(page.locator('#closet-cost')).to_contain_text('재료 0개')
    select(page,'profile','skin-umber')
    page.locator('#resident-name').fill('단풍')
    page.locator('#closet-apply').click()
    assert resident(page)['name']=='단풍' and resident(page)['style']['skin']=='umber'
    balance(page,before)
    page.reload()
    page.locator('#resume-game').click()
    assert resident(page)['style']['outfit']=='dress' and 'outfit:dress' in resident(page)['wardrobe']['owned']
    # Packed study materials are not part of the house wallet until the child returns.
    page.evaluate('()=>{s.stock.glass=0;s.bag.glass=2;s.stock.metal=2;save()}')
    before = stock(page)
    open_closet(page)
    select(page,'accessories','accessory-glasses')
    expect(page.locator('#closet-apply')).to_be_disabled()
    expect(page.locator('#closet-short')).to_contain_text('유리 2개')
    page.locator('#closet-study').click()
    assert page.evaluate("s.mode==='gather' && s.studio.resident.wardrobe.wish.style.accessory==='glasses'") and stock(page)==before
    page.locator('#return-home').click()
    open_closet(page)
    expect(page.locator('#look-accessory-glasses')).to_have_attribute('aria-pressed', 'true')
    before = stock(page)
    page.locator('#closet-apply').click()
    balance(page,before,glass=2,metal=1)
    assert resident(page)['style']['accessory']=='glasses' and 'wish' not in resident(page)['wardrobe']
    # One special face decoration draws from the same balanced-study ticket wallet.
    # The last missing stamp is earned by answering a real English question.
    page.evaluate('()=>{s.stock.glass=2;s.stock.leaf=3;s.balance.tickets=0;s.balance.stamps=[1,0,1];save()}')
    open_closet(page)
    select(page,'face','makeup-star')
    expect(page.locator('#closet-mirror')).to_have_attribute('aria-label','선택한 머리와 얼굴 크게 보기')
    expect(page.locator('#closet-cost')).to_contain_text('꾸미기권 1장')
    expect(page.locator('#closet-short')).to_contain_text('영어 도장')
    expect(page.locator('#closet-apply')).to_be_disabled()
    if shots:
        page.set_viewport_size({'width':390,'height':844})
        geometry(page)
        page.locator('#resident-closet').screenshot(path=shots/'wardrobe-starlight.png')
    before=stock(page)
    page.locator('#closet-study').click()
    assert page.evaluate('ResidentCloset.wishTicket()')=={'need':1,'subjects':[1],'readyToReturn':False}
    assert page.evaluate('ResidentCloset.wishNeeds()')=={}
    expect(page.locator('.closet-study-goal')).to_contain_text('영어')
    page.locator('[data-subject="1"]').click()
    key=page.evaluate('currentLesson().answer')
    page.locator('[data-choice]').evaluate_all('(choices,key)=>choices.find(b=>b.dataset.choice===key).click()',key)
    page.locator('[data-reward="leaf"]').click()
    assert page.evaluate('ResidentCloset.wishTicket()')=={'need':1,'subjects':[],'readyToReturn':True}
    assert stock(page)==before
    page.locator('#return-home').click()
    expect(page.locator('#resident-closet')).to_be_visible()
    expect(page.locator('#look-makeup-star')).to_have_attribute('aria-pressed','true')
    assert page.evaluate('s.balance')=={'stamps':[0,0,0],'tickets':1}
    before=stock(page)
    page.evaluate("()=>{const a=document.getElementById('closet-apply');a.click();a.click()}")
    expect(page.locator('#resident-closet')).to_have_count(0)
    balance(page,before,glass=1,leaf=1)
    assert page.evaluate("s.balance.tickets===0 && s.studio.resident.wardrobe.owned.includes('makeup:star')")
    open_closet(page)
    select(page,'face','makeup-none')
    page.locator('#closet-apply').click()
    open_closet(page)
    select(page,'face','makeup-star')
    expect(page.locator('#closet-cost')).to_contain_text('재료 0개')
    page.locator('#closet-apply').click()
    balance(page,before,glass=1,leaf=1)
    # Old residents keep the complete outfit they already wore before prices were added.
    page.evaluate("""()=>{s.studio.resident={name:'가을',style:{skin:'gold',hair:'bob',hairColor:'chestnut',outfit:'overalls',color:'mint'},positions:{}};save()}""")
    page.reload()
    page.locator('#resume-game').click()
    before = stock(page)
    open_closet(page)
    assert set(resident(page)['wardrobe']['owned'])=={'color:mint','hair:bob','hairColor:chestnut','outfit:overalls'}
    expect(page.locator('#closet-cost')).to_contain_text('재료 0개')
    page.keyboard.press('Escape')
    expect(page.locator('#resident-closet')).to_have_count(0)
    balance(page,before)
    print('PASS mirror/checkout across five viewports, preview/cancel, combined crafting, duplicate click, preset, free name/skin, reusable outfits, save, shortage/study, three-subject ticket, migration')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('game')
    parser.add_argument('--shots',type=Path)
    args=parser.parse_args()
    if args.shots:
        args.shots.mkdir(parents=True,exist_ok=True)
    target=args.game if args.game.startswith('http') else Path(args.game).resolve().as_uri()
    with sync_playwright() as p:
        browser=p.chromium.launch(channel='chrome')
        page=browser.new_page(viewport={'width':390,'height':844},has_touch=True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        exercise(page,target,args.shots)
        assert not errors,errors
        browser.close()
