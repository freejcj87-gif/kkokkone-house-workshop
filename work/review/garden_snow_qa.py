"""Check the winter home, mobile controls and persistent weather on a release build."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
from deployed_play_qa import game_url, on_screen, decode


def check(browser, url, width, height):
    errors = []
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True,
                            locale='ko-KR', reduced_motion='reduce')
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(30000)
    try:
        page.goto(url)
        cover = page.locator('.age-art img:visible')
        assert cover.count() == 1
        decode(cover)
        assert cover.evaluate("img=>img.naturalWidth>img.naturalHeight") == (width > height*.95)
        assert page.locator('button[data-age]').count() == 6
        for b in page.locator('button[data-age]').all():
            rect = b.bounding_box()
            assert rect['height'] >= 44 and rect['width'] >= 44, rect
            assert rect['x'] >= 0 and rect['x']+rect['width'] <= width+1 and rect['y']+rect['height'] <= height+1, rect
        page.locator('button[data-age="8"]').tap()
        ground = page.locator('#world-landscape')
        page.wait_for_function("document.querySelector('#world-landscape').dataset.landscapeReady==='true'")
        assert ground.get_attribute('data-sky-span') == '12'
        assert page.locator('#scene .snow-air').evaluate("e=>getComputedStyle(e).pointerEvents==='none'")
        assert page.locator('#scene .snow-air').evaluate("e=>getComputedStyle(e,'::before').animationName==='none'")
        on_screen(page)
        for sel in ['.stock-drawer summary','#visit','#garden-open','#winter-visit']:
            ctrl = page.locator(sel)
            assert ctrl.evaluate("""b=>{
                const r=b.getBoundingClientRect();
                return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            }"""), (width,sel)
        # A landscape phone once had the model-home link sitting over the close button.
        page.locator('#estate-catalog-open').tap()
        for name in ['cab-exhibit', 'cab-close']:
            button = page.locator('#'+name)
            assert button.evaluate("""b=>{
                const r=b.getBoundingClientRect();
                return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            }"""), name
        page.locator('#cab-close').tap()
        page.locator('#settings-open').tap()
        page.locator('#winter-weather').tap()
        page.locator('#settings-close').tap()
        assert not page.locator('#scene .snow-air').is_visible()
        page.locator('#fit-view').tap()
        page.wait_for_function("document.querySelector('#world-landscape').dataset.skySpan==='24'")
        assert page.evaluate('Studio.size===24 && !s.studio.pieces.length')
        if width == 390:
            # The garden saves the live world (including the dog) on pagehide.
            home = page.evaluate("JSON.stringify(s)")
            page.locator('#winter-visit').tap()
            page.wait_for_url('**/?house=show')
            page.wait_for_function("document.querySelector('#world-landscape').dataset.landscapeReady==='true'")
            assert page.evaluate("localStorage.getItem(HOME_STORE)") == home, page.evaluate("""s0=>{
                const obj=JSON.parse(s0), saved=JSON.parse(localStorage.getItem(HOME_STORE))
                return Object.keys(obj).filter(k=>JSON.stringify(obj[k])!==JSON.stringify(saved[k]))
            }""",home)
            assert page.evaluate("Math.max(...s.studio.pieces.map(p=>p.level||1))") == 10
            assert not page.locator('#scene .snow-air').is_visible()
            on_screen(page)
        assert not errors, errors
        print(f'PASS winter garden {width}x{height}',flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('--url')
    cli.add_argument('--directory',type=Path,default=Path('docs'))
    args = cli.parse_args()
    with game_url(args) as url, sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
        for size in [(390,844),(844,390),(820,1024),(1360,846),(360,740),(320,568)]:
            check(browser,url,*size)
        browser.close()
