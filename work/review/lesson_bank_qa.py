"""Exercise each age and subject through the study room, including a mid-lesson upgrade."""
import argparse
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("game", nargs="?", type=Path, default=ROOT/"outputs/첫-집-체험-2026-12-08.html")
parser.add_argument("--legacy", type=Path)
args = parser.parse_args()

def stored(page):
    return page.evaluate("JSON.parse(localStorage.getItem(STORE))")

def resume(page):
    page.reload()
    page.locator("#resume-game").click()

PLAY_BANK = """band => {
  const press = selector => {
    const b=document.querySelector(selector);
    if(!b || b.disabled) throw new Error('Unusable '+selector);
    b.click();
  };
  const unique=new Set(), sequences=[];
  for(let j=0;j<3;j++){
    press('[data-subject="'+j+'"]');
    const bank=LEARNING[band][j], newPositions=Array(bank[0].choices.length).fill(0);
    const first=s.next[j], played=new Set();
    if(bank.length!==({6:10,7:16,8:36,9:16,10:10})[band])throw new Error('length: '+band+' '+j);
    if(first!==lessonRoutes[band][j][0])throw new Error('initial question '+band+' '+j);
    for(let n=0;n<bank.length;n++){
      const q=bank[s.next[j]], options=[...document.querySelectorAll('[data-choice]')], pos=q.choices.indexOf(q.answer);
      if(s.next[j]!==lessonRoutes[band][j][n] || s.shownBand[j]!==band || document.querySelector('.prompt').textContent!==q.word) throw new Error('wrong question');
      if(played.has(q.id))throw new Error('early repeat '+q.id);
      played.add(q.id);
      if(!q.hint || !q.help || !q.word || pos<0 || q.choices.length!==new Set(q.choices).size || options.length!==q.choices.length) throw new Error('malformed question');
      if(q.cue && !q.cueName || q.icons && !q.diagram) throw new Error('missing illustration name');
      if(q.passage && document.querySelector('.reading-passage').lang!==(q.passageLang||'ko')) throw new Error('passage language');
      newPositions[pos]++;
      if(j===2 && !document.querySelector('.audio-row button')?.textContent.includes('문제 듣기'))throw new Error('math read aloud control');
      if(j===2 && n===5){
        const original=Object.getOwnPropertyDescriptor(window,'speechSynthesis');
        Object.defineProperty(window,'speechSynthesis',{value:undefined,configurable:true});
        document.querySelector('.audio-row button').click();
        if(!document.querySelector('#feedback').textContent.includes(q.hint))throw new Error('no offline audio fallback');
        if(original)Object.defineProperty(window,'speechSynthesis',original);else delete window.speechSynthesis;
      }
      const identity=JSON.stringify([q.word,q.passage,q.cue,q.icons,q.choices]);
      if(unique.has(identity))throw new Error('duplicate question');unique.add(identity);
      if(options.some((b,i)=>b.dataset.choice!==q.choices[i] || !b.getAttribute('aria-label') || b.getBoundingClientRect().width<40))throw new Error('choice access');
      if(document.documentElement.scrollWidth>innerWidth+1)throw new Error('horizontal overflow '+q.word);
      if(n===5 && j===0){
        const wrong=options.find(b=>b.dataset.choice!==q.answer);wrong.click();
        if(!document.querySelector('[data-choice="'+wrong.dataset.choice+'"]').disabled || !document.querySelector('#feedback').textContent)throw new Error('hint');
      }
      const count=s.balance.stamps[j],before=s.bag.wood;
      let solved=q;
      if(n===5 && j===0){
        if(document.querySelector('.choice:enabled')||s.pending)throw new Error('retry granted');
        press('#practice-next');solved=currentLesson();
        if(solved.id===q.id)throw new Error('same check');
      }
      press('[data-choice="'+solved.answer+'"]');
      if(!s.pending || s.pendingSubject!==j)throw new Error('lost correct answer');
      press('[data-reward="wood"]');
      if(s.bag.wood!==before+(solved===q?2:1) || s.balance.stamps[j]!==count+1 || s.pending)throw new Error('reward');
      press('#next-question');
    }
    if(s.next[j]!==first || played.size!==bank.length || Math.max(...newPositions)-Math.min(...newPositions)>1)throw new Error('cycle or choice balance '+newPositions);
    sequences.push(newPositions);
  }
  return {count:unique.size,sequences};
}"""

def play_all(browser, file):
    total=0
    for band in (6,7,8,9,10):
        with browser.new_context(offline=True, viewport={"width":320,"height":740},has_touch=True) as context:
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda err:errors.append(str(err)))
            page.goto(file.as_uri())
            page.locator(f'[data-age="{band}"]').click()
            page.locator("#to-gather").click()
            result=page.evaluate(PLAY_BANK,band)
            total+=result["count"]
            assert not errors,errors
            assert stored(page)["balance"]["stamps"]==[{6:10,7:16,8:36,9:16,10:10}[band]]*3
    assert total==264,total
    print(f"PASS {total} questions, all choices, hints, material + stamp, cycle and answer positions",flush=True)

def upgrade(browser, file, old):
    with TemporaryDirectory(dir=HERE) as folder, browser.new_context(offline=True) as context:
        local=Path(folder)/"game.html"
        local.write_bytes((old or file).read_bytes())
        page=context.new_page()
        page.goto(local.as_uri())
        page.locator('[data-age="7"]').click()
        page.locator("#to-gather").click()
        page.locator('[data-subject="1"]').click()
        page.evaluate("""() => { for(let i=0;i<2;i++){
          document.querySelector('[data-choice="'+LEARNING[7][1][i].answer+'"]').click();
          document.querySelector('[data-reward="wood"]').click();document.querySelector('#next-question').click();
        } }""")
        page.locator('[data-choice="flower"]').click()
        previous=stored(page)
        assert previous["pending"] and previous["next"][1]==2
        local.write_bytes(file.read_bytes())
        resume(page)
        for key in ("studio","stock","bag","subject","next","pending","balance"):
            assert stored(page)[key]==previous[key],key
        page.locator("#settings-open").click()
        page.locator("#settings-change-age").click()
        page.locator('[data-age="9"]').click()
        page.locator("#settings-close").click()
        assert stored(page)["shownBand"][1]==7
        page.locator('[data-reward="glass"]').click()
        page.locator("#next-question").click()
        assert stored(page)["lessonPlaces"]["7"][1]==3
        assert stored(page)["shownBand"][1]==9 and stored(page)["next"][1]==0
        page.locator('[data-choice="의자 위"]').click()
        assert stored(page)["misses"][1]==["의자 위"]
        page.locator('[data-subject="0"]').click()
        resume(page)
        page.locator('[data-subject="1"]').click()
        assert page.locator('[data-choice="의자 위"]').is_disabled()
        assert page.locator(".reading-passage[lang=en]").inner_text()=="The rabbit is under the bench."
        assert page.locator('[data-choice="의자 아래"]').is_disabled()
        page.locator('#practice-next').click()
        assert page.evaluate("currentLesson().id!==LEARNING[9][1][0].id")
        page.locator('[data-choice="'+page.evaluate('currentLesson().answer')+'"]').click()
        resume(page)
        page.locator('[data-reward="glass"]').click()
        assert stored(page)["next"][1]==1 and stored(page)["bag"]["glass"]==3
        page.locator("#return-home").click()
        home=stored(page)
        assert home["stock"]["glass"]==previous["stock"]["glass"]+3
        print("PASS pending reward, age change, subject switch, post-third cursor, reload and claim once",flush=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="chrome",headless=True)
    play_all(browser,args.game.resolve())
    upgrade(browser,args.game.resolve(),args.legacy)
    browser.close()
