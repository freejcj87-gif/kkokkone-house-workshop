"""Test the separate report with actual answers, a date boundary, review and a full journal."""
import argparse
from pathlib import Path
from urllib.parse import urlencode, urlsplit, urlunsplit
from playwright.sync_api import expect, sync_playwright

ROOT=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser()
parser.add_argument('game',nargs='?',type=Path,default=ROOT/'outputs/첫-집-체험-2026-12-08.html')
parser.add_argument('--url')
parser.add_argument('--shots',type=Path)
args=parser.parse_args()

def route(site,**query):
    parts=urlsplit(site)
    return urlunsplit((parts.scheme,parts.netloc,parts.path,urlencode(query),''))

def first_visit(page,site):
    page.goto(site)
    page.locator('[data-age="8"]').click()
    page.locator('#to-gather').click()

def enter_report(page):
    page.locator('#settings-open').click()
    page.locator('#parent-study-link').click()
    page.locator('#pr-heading').wait_for()
    assert 'view=parent' in page.url

def question(page):
    return page.evaluate("()=>{const q=currentLesson();return {id:q.id,choices:q.choices,answer:q.answer,title:q.word,help:q.help,band:s.shownBand[s.subject]}}")

def pick(page,value):
    options=page.locator('[data-choice]').all()
    next(b for b in options if b.get_attribute('data-choice')==value).click()

def reward_next(page):
    page.locator('[data-reward="wood"]').click()
    page.locator('#next-question').click()

def game_save(page):
    return page.evaluate('localStorage.getItem(HOME_STORE)')

def assert_stat(page,selector,value):
    expect(page.locator(selector)).to_have_text(value)

def photo(page,name):
    if not args.shots:return
    args.shots.mkdir(parents=True,exist_ok=True)
    page.screenshot(path=str(args.shots/(name+'.png')),full_page=True,animations='disabled')

def play(browser,site):
    context=browser.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='ko-KR',timezone_id='Asia/Seoul',reduced_motion='reduce')
    page=context.new_page();errors=[];writes=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:writes.append((r.method,r.url)) if r.method not in ('GET','HEAD') else None)
    page.goto(route(site,view='parent'))
    assert_stat(page,'#pr-total','0문제');assert not game_save(page)
    page.locator('.pr-return').click()
    page.locator('[data-age="8"]').click();page.locator('#to-gather').click()
    korean=question(page);incorrect=next(k for k in korean['choices'] if k!=korean['answer'])
    page.locator('.hint-btn').click();pick(page,incorrect)
    page.reload();page.locator('#resume-game').click()
    assert page.locator('.choice.miss').count()==1
    enter_report(page);assert_stat(page,'#pr-total','1문제');assert_stat(page,'#pr-first','0%')
    assert_stat(page,'#pr-open-count','1개');assert '0개' in page.locator('.pr-stat-note').first.inner_text()
    assert page.locator('.pr-notecard h3').inner_text()==korean['title']
    page.locator('.pr-return').click()
    assert not page.locator('.choice:enabled').count()
    page.locator('#practice-next').click()
    check=question(page);assert check['id']!=korean['id']
    pick(page,check['answer']);reward_next(page)
    for subj in (1,2):
        page.locator(f'[data-subject="{subj}"]').click()
        pick(page,question(page)['answer']);reward_next(page)
    page.locator('[data-subject="0"]').click()
    page.evaluate('window.nativeNow=Date.now;Date.now=()=>window.nativeNow()-10*86400000')
    pick(page,question(page)['answer']);reward_next(page)
    page.evaluate('Date.now=window.nativeNow')
    saved=game_save(page)
    enter_report(page);assert_stat(page,'#pr-total','4문제');assert_stat(page,'#pr-first','75%');assert_stat(page,'#pr-open-count','1개')
    assert '3개' in page.locator('.pr-stat-note').first.inner_text()
    page.locator('#pr-range-all').click();assert_stat(page,'#pr-total','5문제');assert_stat(page,'#pr-first','80%')
    page.locator('.pr-days summary').click();assert page.locator('.pr-day').count()==2
    page.locator('.pr-note-detail summary').click();note=page.locator('.pr-notecard').inner_text()
    assert korean['help'] in note and '힌트 사용' in note and '오답 뒤 정답과 풀이' in note
    assert incorrect in page.locator('.pr-wrong').inner_text()
    photo(page,'parent-phone')
    page.set_viewport_size({'width':1280,'height':900});photo(page,'parent-desktop')
    page.set_viewport_size({'width':360,'height':720})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    page.locator('.pr-review-start').click();num=korean['choices'].index(korean['answer'])
    page.locator(f'[data-review-choice="{(num+1)%len(korean["choices"])}"]').click()
    page.locator(f'[data-review-choice="{num}"]').click();page.locator('#pr-review .pr-control').click()
    expect(page.locator('#pr-review')).to_have_count(0)
    assert_stat(page,'#pr-open-count','1개')
    page.locator('.pr-review-start').click();page.locator(f'[data-review-choice="{num}"]').click();page.locator('#pr-review .pr-control').click()
    expect(page.locator('#pr-review')).to_have_count(0)
    assert_stat(page,'#pr-open-count','0개');assert page.locator('.pr-note-status').inner_text()=='복습 완료'
    page.locator('#pr-status-done').click();assert page.locator('.pr-notecard').count()==1
    page.locator('#pr-subject').select_option('1');assert page.locator('.pr-notecard').count()==0
    assert saved==game_save(page)
    page.reload();assert_stat(page,'#pr-open-count','0개');assert_stat(page,'#pr-total','4문제')
    page.goto(route(site,house='show'))
    page.locator('#to-gather').click();pick(page,question(page)['answer']);reward_next(page)
    page.goto(route(site,view='parent'));assert_stat(page,'#pr-total','4문제')
    assert saved==game_save(page) and not errors and not writes,(errors,writes)
    context.close()
    print('PASS parent page: actual mistakes, hints, completed vs first-attempt counts, 7-day/all and subject filters, mobile/desktop, review without reward, refresh, exhibit isolation, no network writes',flush=True)

def quota(browser,site):
    context=browser.new_context();page=context.new_page();first_visit(page,site)
    page.evaluate("""() => {const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){
      if(k.endsWith(':margin'))throw new DOMException('quota','QuotaExceededError');
      return original.call(this,k,v)}}""")
    pick(page,question(page)['answer']);reward_next(page)
    assert page.evaluate('s.bag.wood')==2
    assert '2' in game_save(page)
    enter_report(page);assert_stat(page,'#pr-total','1문제');assert page.locator('.pr-warning').is_visible()
    page.reload();assert_stat(page,'#pr-total','0문제')
    context.close()
    print('PASS insufficient storage: game reward persists, journal stays in the tab with visible warning',flush=True)

if __name__=='__main__':
    target=args.url or args.game.resolve().as_uri()
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel='chrome',headless=True)
        try:play(b,target);quota(b,target)
        finally:b.close()
