"""Upgrade a real single-story studio at an unchanged file URL and keep its pending award."""
import argparse
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile
from playwright.sync_api import sync_playwright

here=Path(__file__).resolve().parent;root=here.parents[1]
game_name='첫-집-체험-2026-12-08.html'
cli=argparse.ArgumentParser()
cli.add_argument('game',type=Path,nargs='?',default=root/'outputs'/game_name)
cli.add_argument('--older',type=Path)
args=cli.parse_args()
older=args.older or here/'tower-v3-baseline.html'
if not older.is_file():older=root/'work/history/2026-12-08-10층정원-개정전.zip'
if older.suffix.lower()=='.zip':
    with ZipFile(older) as z:original=z.read('outputs/'+game_name)
else:original=older.read_bytes()
assert b'const JoinedRoofs=' in original and b'const TowerArt=' not in original
game=args.game.read_bytes();assert b'const TowerArt=' in game

with TemporaryDirectory(prefix='old-studio-',dir=here) as temp,sync_playwright() as pw:
    file=Path(temp)/'studio.html';file.write_bytes(original)
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(offline=True,viewport=dict(width=390,height=844))
    page.goto(file.as_uri());page.locator('[data-age="8"]').click()
    page.locator('[data-plan="window"]').click();page.locator('#apply-plan').click()
    page.locator('#to-gather').click()
    def answer(sub):
        page.locator(f'[data-subject="{sub}"]').click()
        key=page.evaluate('LEARNING[s.shownBand[s.subject]][s.subject][s.next[s.subject]].answer')
        page.locator(f'[data-choice="{key}"]').click()
    answer(0);page.locator('[data-reward="clay"]').click();page.locator('#next-question').click();answer(1)
    read=lambda:page.evaluate('JSON.parse(localStorage.getItem(STORE))')
    before=read();assert before['pending'] and len(before['studio']['pieces'])==12
    assert all('level' not in p for p in before['studio']['pieces'])
    file.write_bytes(game);page.reload();page.locator('#resume-game').click()
    after=read()
    for name in ('age','mode','balance','stock','bag','pending','pendingSubject','next'):
        assert after[name]==before[name],name
    assert before['studio']['pieces']==after['studio']['pieces']
    assert before['studio']['history']==after['studio']['history']
    assert page.evaluate('Studio.view.level===1 && Studio.size===24')
    page.locator('[data-reward="glass"]').click();page.locator('#return-home').click()
    funded=read();assert funded['stock']['clay']==before['stock']['clay']+2
    page.locator('#floor-select').select_option('2');page.locator('#copy-floor').click()
    assert sum(p.get('level',1)==2 and p['kind'].startswith('floor-') for p in read()['studio']['pieces'])==4
    page.locator('#undo-edit').click()
    restored=read();assert restored['stock']==funded['stock']
    assert sorted(restored['studio']['pieces'],key=lambda p:p['uid'])==sorted(before['studio']['pieces'],key=lambda p:p['uid'])
    browser.close()
    print('PASS genuine v3 -> estate with 12 old pieces, exact pending reward and old undo history, then second floor extension and undo.')
