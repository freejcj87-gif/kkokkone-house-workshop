"""Play the study room on all 15 courses, including an interrupted confirmation."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright


def inspect_course(page, url, band):
    page.goto(url)
    page.locator(f'[data-age="{band}"]').click()
    page.locator('#to-gather').click()
    for subject in range(3):
        result = page.evaluate("""j=>{
          const click=selector=>document.querySelector(selector).click();
          click('[data-subject="'+j+'"]');
          const q=currentLesson(), band=s.shownBand[j], base=s.next[j],before=s.bag.glass,stamps=s.balance.stamps[j];
          for(const check of checkBank[band][j]){
            if(!check.id||!check.word||!check.help||new Set(check.choices).size!==check.choices.length||
               !check.choices.includes(check.answer))throw Error('Malformed confirmation '+check.id);
          }
          for(let index=0;index<LEARNING[band][j].length;index++){
            const pool=checkCandidates(band,j,index);
            if(pool.includes(index)||new Set(pool).size<2||pool.some(i=>!checkBank[band][j][i]?.id))
              throw Error('No fresh confirmation for '+band+'/'+j+'/'+index);
          }
          const buttons=[...document.querySelectorAll('[data-choice]')];
          buttons.find(b=>b.dataset.choice!==q.answer).click();
          buttons.forEach(b=>b.click());
          document.querySelectorAll('[data-choice]').forEach(b=>b.click());
          if(s.pending||s.bag.glass!==before||s.balance.stamps[j]!==stamps||document.querySelector('.choice:enabled')||
             !document.querySelector('#answer-explained').textContent.includes(q.help))throw Error('Original paid on retry');
          click('#practice-next');
          const check=currentLesson(),firstOrder=[...document.querySelectorAll('[data-choice]')].map(b=>b.dataset.choice);
          if(check===q||s.next[j]!==base||document.querySelector('.hint-btn'))throw Error('Not a fresh check');
          const wrong=check.choices.find(k=>k!==check.answer);
          click('[data-choice="'+wrong+'"]');
          if(s.pending||document.querySelector('.choice:enabled'))throw Error('Failed check can still pay');
          click('#return-home');click('#to-gather');
          click('[data-subject="'+((j+1)%3)+'"]');click('[data-subject="'+j+'"]');
          return {base,id:check.id,order:firstOrder,wrong,main:q.id};
        }""",subject)
        # Change difficulty, leave the game, then return to this course.
        for age in ((9 if band!=9 else 8),band):
            page.locator('#settings-open').click()
            page.locator('#settings-change-age').click()
            page.locator(f'[data-age="{age}"]').click()
            page.locator('#settings-close').click()
        page.reload()
        page.locator('#resume-game').click()
        page.evaluate("""({j,prior})=>{
          const click=selector=>document.querySelector(selector).click();
          const order=()=>[...document.querySelectorAll('[data-choice]')].map(b=>b.dataset.choice);
          if(currentLesson().id!==prior.id||s.next[j]!==prior.base||!s.misses[j].includes(prior.wrong)||
             JSON.stringify(order())!==JSON.stringify(prior.order)||document.querySelector('.choice:enabled')||
             document.querySelector('[data-reward]'))throw Error('Lost failed confirmation');
          click('#practice-next');const helpItem=currentLesson().id;
          if(helpItem===prior.id||helpItem===prior.main)throw Error('Repeated missed exercise');
          click('#practice-help');
          if(document.querySelector('.choice:enabled')||s.pending)throw Error('Assisted answer can pay');
          click('#practice-next');const q=currentLesson();
          if(q.id===helpItem||q.id===prior.main)throw Error('Repeated assisted item');
          click('[data-choice="'+q.answer+'"]');
          if(!s.pending||s.pendingAmount!==1||s.pendingSubject!==j)throw Error('Wrong pending amount');
        }""",{"j":subject,"prior":result})
        page.reload()
        page.locator('#resume-game').click()
        page.evaluate("""j=>{
          const snapshot=s.bag.glass,stamp=s.balance.stamps[j];
          const reward=document.querySelector('[data-reward="glass"]');reward.click();reward.click();
          if(s.pending||s.bag.glass!==snapshot+1||s.balance.stamps[j]!==stamp+1||
             !document.querySelector('.work-title').textContent.includes('1개'))throw Error('Duplicate claim');
          document.querySelector('#next-question').click();
        }""",subject)
    print(f"PASS {band}세 세 과목, 오답 연타·복구·난이도 전환·독립 확인·중복 수령",flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    target=parser.add_mutually_exclusive_group(required=True)
    target.add_argument('--game',type=Path)
    target.add_argument('--url')
    parser.add_argument('--browser',choices=['chrome','webkit'],default='chrome')
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=(pw.webkit.launch() if args.browser=='webkit' else pw.chromium.launch(channel='chrome'))
        try:
            for band in (6,7,8,9,10):
                with browser.new_context(viewport={'width':390,'height':844},has_touch=True,reduced_motion='reduce') as context:
                    page=context.new_page()
                    errors=[]
                    page.on('pageerror',lambda e:errors.append(str(e)))
                    inspect_course(page,args.url or args.game.resolve().as_uri(),band)
                    assert not errors,errors
        finally:
            browser.close()
