"""Play as an eight-year-old, then inspect the same browser as a parent."""
import argparse
from io import BytesIO
from pathlib import Path
from urllib.parse import urljoin

from PIL import Image, ImageStat
from playwright.sync_api import expect, sync_playwright

from deployed_play_qa import game_url, on_screen


def run(browser, url, engine):
    errors = []
    context = browser.new_context(viewport={"width":390, "height":844}, has_touch=True,
                                  is_mobile=True, locale="ko-KR", reduced_motion="reduce")
    page = context.new_page()
    page.set_default_timeout(15000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    page.locator('[data-age="8"]').tap()
    on_screen(page)
    canvas = page.locator('#lot-canvas')
    canvas.scroll_into_view_if_needed()
    point = canvas.evaluate("""c=>{const r=c.getBoundingClientRect(),p=Studio.point(5,5);
        return [r.left+p.x,r.top+p.y]}""")
    page.touchscreen.tap(*point)
    page.locator('#touch-place').tap()
    assert page.evaluate("s.studio.pieces.length")==1
    page.locator('#to-gather').tap()
    page.locator('[data-subject="0"]').tap()
    def current():
        return page.evaluate("currentLesson()")
    def pick(value):
        next(b for b in page.locator('[data-choice]').all() if b.get_attribute('data-choice')==value).tap()
    question = current()
    wrong = next(v for v in question['choices'] if v!=question['answer'])
    pick(wrong)
    page.reload()
    page.locator('#resume-game').tap()
    assert current()['id']==question['id'] and not page.locator('.choice:enabled').count()
    assert not page.locator('[data-reward]').count() and page.locator('#answer-explained').is_visible()
    page.locator('#practice-next').tap()
    assert current()['id']!=question['id']
    pick(current()['answer'])
    page.locator('[data-reward="wood"]').tap()
    assert page.evaluate('s.bag.wood')==1
    page.locator('#next-question').tap()
    page.locator('[data-subject="1"]').tap()
    pick(current()['answer'])
    page.locator('[data-reward="glass"]').tap()
    page.locator('#return-home').tap()
    assert page.evaluate("s.balance.stamps")==[1,1,0]
    saved = page.evaluate("JSON.stringify([s.studio,s.balance,s.stock,s.next])")
    page.locator('#settings-open').tap()
    page.locator('#parent-study-link').tap()
    assert page.locator('#pr-heading').is_visible()
    assert page.locator('#pr-total').inner_text()=='3문제'
    assert page.locator('#pr-first').inner_text()=='67%'
    assert page.locator('#pr-open-count').inner_text()=='1개'
    on_screen(page)
    page.locator('.pr-review-start').tap()
    idx = question['choices'].index(question['answer'])
    page.locator(f'[data-review-choice="{idx}"]').tap()
    if page.locator('#pr-review[open]').count():
        page.locator('#pr-review').get_by_role("button",name="닫기",exact=True).tap()
    expect(page.locator('#pr-review')).to_have_count(0)
    page.locator('#pr-status-done').tap()
    assert page.locator('.pr-notecard').count()==1
    assert page.locator('#pr-total').inner_text()=='3문제' and page.locator('#pr-first').inner_text()=='67%'
    page.locator('.pr-return').tap()
    if page.locator('#resume-game').is_visible():
        page.locator('#resume-game').tap()
    assert page.evaluate("JSON.stringify([s.studio,s.balance,s.stock,s.next])")==saved
    page.locator('#tower-overview').tap()
    page.locator('#postcard-open').tap()
    link = page.locator('#postcard-save')
    link.wait_for(state='visible')
    with page.expect_download() as event:
        link.tap()
    assert event.value.suggested_filename.endswith('.png')
    with Image.open(BytesIO(Path(event.value.path()).read_bytes())) as photo:
        assert photo.format=='PNG' and min(photo.size)>320
        assert min(ImageStat.Stat(photo.convert('RGB')).stddev)>12
    page.locator('#postcard-close').tap()
    assert not errors, errors
    context.close()
    separate = browser.new_context(viewport={"width":820,"height":1180})
    parent = separate.new_page()
    parent.goto(urljoin(url,'?view=parent'))
    assert parent.locator('#pr-total').inner_text()=='0문제'
    assert parent.locator('#pr-first').inner_text()=='—'
    on_screen(parent)
    separate.close()
    print(f"PASS {engine} | age 8, first floor, wrong/reload/right, two rewards, parent review, private local PNG, empty second browser")


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    source=cli.add_mutually_exclusive_group(required=True)
    source.add_argument('--directory',type=Path)
    source.add_argument('--url')
    cli.add_argument('--browser',choices=['chrome','chromium','webkit'],default='chromium')
    args=cli.parse_args()
    with game_url(args) as url, sync_playwright() as pw:
        browser=(pw.webkit.launch() if args.browser=='webkit' else
                 pw.chromium.launch(channel='chrome' if args.browser=='chrome' else None))
        try:
            run(browser,url,args.browser)
        finally:
            browser.close()
