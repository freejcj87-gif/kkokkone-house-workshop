"""Check the illustrated navigation at phone size and keep optional screenshots of actual play."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def run(browser, url, shots):
    with browser.new_context(viewport={'width':390,'height':844}, device_scale_factor=1,
                             has_touch=True, is_mobile=True, locale='ko-KR') as context:
        page=context.new_page()
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(url)
        page.locator('[data-age="8"]').tap()
        page.locator('#estate-catalog-open').tap()
        def snap(name):
            if shots:
                shots.mkdir(parents=True,exist_ok=True)
                page.screenshot(path=shots/f'{name}.png')
        # Check artwork and the mobile hit area through the same button that opened the book.
        for name in ('house','study','catalog','train','puppy','pond'):
            dims=page.evaluate("""async key=>{const i=new Image();i.src=ART['action-'+key];await i.decode();
              return [i.naturalWidth,i.naturalHeight]}""",name)
            assert min(dims)>=88
        for shelf, ids in [('browse',['all','manor','special']),('build',['shell','fences']),
                           ('rooms',['interior','bed','kitchen','bath','play','decor','prints']),
                           ('garden',['landscape','plants','ponds','train','dogs'])]:
            button=page.locator(f'[data-shelf="{shelf}"]')
            assert button.bounding_box()['height']>=44
            drawers=page.locator('.cab-drawers [data-cab-group]')
            button.tap()
            expect(button).to_have_attribute('aria-pressed','true')
            assert drawers.evaluate_all('es=>es.map(b=>b.dataset.cabGroup)')==ids
            last=page.locator(f'[data-cab-group="{ids[-1]}"]')
            last.tap()
            expect(last).to_have_attribute('aria-pressed','true')
            assert page.locator('[data-cab-item]').count()>0 or page.locator('[data-cab-family]').count()>0
        page.locator('[data-shelf="browse"]').tap()
        snap('부품-도감')
        page.locator('#cab-close').tap()
        page.locator('#garden-open').tap()
        for tab in ('train','puppy','pond'):
            button=page.locator('#garden-tab-'+tab)
            button.tap()
            expect(button).to_have_attribute('aria-pressed','true')
            assert button.evaluate("b=>getComputedStyle(b,'::before').backgroundImage!=='none'")
        page.locator('#garden-close').tap()
        page.locator('#plot-map-open').tap()
        snap('집터-지도')
        page.locator('#map-close').tap()
        page.locator('#to-gather').tap()
        page.locator('[data-subject="2"]').tap()
        wrong=page.evaluate('currentLesson().choices.find(k=>k!==currentLesson().answer)')
        page.locator('[data-choice]').evaluate_all('(bs,key)=>bs.find(b=>b.dataset.choice===key).click()',wrong)
        expect(page.locator('#answer-explained')).to_be_visible()
        assert page.locator('[data-choice]:enabled').count()==0
        snap('수학-오답')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        assert not errors,errors
    print('PASS illustrated mobile cabinet, all drawers, garden tabs, map and study feedback')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('game')
    parser.add_argument('--shots',type=Path)
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        try:
            run(browser,args.game if args.game.startswith(('http:','https:')) else Path(args.game).resolve().as_uri(),args.shots)
        finally:
            browser.close()
