"""Play a fresh eight-year-old profile in offline Chromium with touchscreen input."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

HERE = Path(__file__).resolve().parent
parser = argparse.ArgumentParser()
parser.add_argument('game', type=Path)
parser.add_argument('--baseline', action='store_true')
args = parser.parse_args()
COLOR = '#73B5DA'
DEVICES = ((360, 740), (390, 844), (820, 1024))
VISIBLE = """() => [...document.querySelectorAll('button,input,select')].filter(e => {
 const r=e.getBoundingClientRect();
 return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
}).map(e=>e.id || e.getAttribute('aria-label') || e.innerText)"""

def stored(p):
    return p.evaluate('JSON.parse(localStorage.getItem(STORE))')

def tap_cell(p, x, z):
    pos = p.evaluate("""async ([x,z])=>{
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const p=Studio.point(x,z), r=document.querySelector('#lot-canvas').getBoundingClientRect();
      return [r.x+p.x, r.y+p.y];
    }""", [x, z])
    p.touchscreen.tap(*pos)

def snapshot(p, width, step):
    if not args.baseline:
        p.screenshot(path=str(HERE / f'kid-candidate-{width}-{step}.png'))

def play(b, width, height):
    ctx = b.new_context(viewport={'width':width,'height':height}, is_mobile=True, has_touch=True,
                        device_scale_factor=1, reduced_motion='reduce', offline=True)
    p = ctx.new_page()
    p.set_default_timeout(9000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    try:
        p.goto(args.game.resolve().as_uri())
        p.locator('[data-age="8"]').tap()
        assert stored(p)['age'] == 8 and not stored(p)['studio']['pieces']
        out = {'width':width, 'height':height, 'initialButtons':p.evaluate(VISIBLE)}
        snapshot(p, width, 'home')
        p.locator('#estate-catalog-open').tap()
        if not args.baseline:
            p.locator('[data-shelf="build"]').tap()
        p.locator('[data-cab-group="fences"]').tap()
        p.get_by_role('searchbox').fill('소파')
        expect(p.locator('.cab-empty')).to_be_visible()
        out['searchEmpty'] = p.locator('.cab-empty').inner_text()
        if args.baseline:
            assert p.locator('.cab-search-all').count() == 0
            p.locator('[data-cab-group="all"]').tap()
            p.get_by_role('searchbox').fill('소파')
            out['sofasFound'] = p.locator('[data-cab-item]').count()
            assert out['sofasFound'] > 0
            return out
        p.locator('.cab-search-all').tap()
        assert p.get_by_role('searchbox').input_value() == '소파'
        out['sofasFound'] = p.locator('[data-cab-item]').count()
        assert out['sofasFound'] > 0
        p.locator('#cab-close').tap()
        p.locator('#first-rose').tap()
        expect(p.locator('#craft-start')).to_have_text('공부해서 만들기')
        expect(p.locator('.cab-short')).to_contain_text('한글·영어·수학')
        p.locator('.cab-color').tap()
        p.locator(f'[data-color="{COLOR}"]').tap()
        p.locator('#paint-apply').tap()
        expect(p.locator('.cab-color')).to_contain_text('하늘')
        snapshot(p, width, 'rose')
        p.locator('#craft-start').tap()
        out['questions'] = []
        for j in range(3):
            expect(p.locator(f'[data-subject="{j}"]')).to_have_attribute('aria-pressed','true')
            prompt = p.locator('.prompt').inner_text()
            passage = p.locator('.reading-passage').all_inner_texts()
            # Look up the solution by the *displayed* exercise, independent of the scheduling algorithm.
            chosen = p.locator('[data-choice]').evaluate_all('(bs)=>bs.map(b=>b.dataset.choice)')
            correct = p.evaluate("""([j,word,passage,choices])=>{
              const pool=Object.values(LEARNING).flatMap(b=>b[j]||[]);
              const rows=pool.filter(q=>q.word===word && (q.passage||'')===passage && q.choices.length===choices.length && choices.every(k=>q.choices.includes(k)));
              const answers=[...new Set(rows.map(q=>q.answer))];
              if(answers.length!==1)throw new Error('Ambiguous visible exercise '+word);
              return answers[0]
            }""", [j,prompt,passage[0] if passage else '',chosen])
            question = {'subject':p.locator(f'[data-subject="{j}"]').inner_text(),
                        'prompt':prompt, 'passage':passage, 'options':chosen}
            if j == 0:
                wrong = next(k for k in chosen if k != correct)
                p.locator('[data-choice]').nth(chosen.index(wrong)).tap()
                assert stored(p)['pending'] is False
                question['writtenHint'] = p.locator('#answer-explained').inner_text()
                assert question['writtenHint']
                assert not p.locator('.choice:enabled').count()
                p.locator('#practice-next').tap()
                chosen=p.locator('[data-choice]').evaluate_all('(bs)=>bs.map(b=>b.dataset.choice)')
                correct=p.evaluate('currentLesson().answer')
            out['questions'].append(question)
            p.locator('[data-choice]').nth(chosen.index(correct)).tap()
            p.locator('[data-reward="leaf"]').tap()
            assert stored(p)['balance']['stamps'][j] == 1
            if j < 2:
                p.locator('#next-question').tap()
        assert stored(p)['bag']['leaf'] == 5 and not stored(p)['studio']['pieces']
        p.locator('#craft-home').tap()
        before = stored(p)
        assert before['balance']['tickets'] == 1
        tap_cell(p, 5, 5)
        p.locator('#touch-nudge-1').tap()
        out['aimedAt'] = p.locator('#touch-cell').inner_text()
        p.locator('#touch-cancel').tap()
        assert stored(p)['balance'] == before['balance'] and not stored(p)['studio']['pieces']
        tap_cell(p, 5, 5)
        p.locator('#touch-nudge-1').tap()
        p.locator('#touch-place').tap()
        after = stored(p)
        assert after['balance']['tickets'] == 0 and len(after['studio']['pieces']) == 1
        piece = after['studio']['pieces'][0]
        assert piece['kind'] == 'rose-arch' and piece['color'] == COLOR
        assert (piece['x'],piece['z']) == (6,5) and 'craftPlan' not in after
        snapshot(p, width, 'placed')
        p.reload()
        p.locator('#resume-game').tap()
        assert stored(p)['studio']['pieces'] == after['studio']['pieces']
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errors,errors
        out['placed'] = {k:piece[k] for k in ('kind','color','x','z')}
        return out
    finally:
        ctx.close()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel='chrome',headless=True)
    tag = 'baseline' if args.baseline else 'candidate'
    for width,height in DEVICES:
        report = play(browser,width,height)
        (HERE/f'kid-{tag}-{width}-flow.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
        print(f'{width}×{height}  {len(report["initialButtons"])} visible controls  {report["sofasFound"]} sofas  {report.get("placed","baseline checked")}',flush=True)
    browser.close()
