"""Check if a child's written hint and answer controls are readable without panning."""
import argparse
import json
from contextlib import contextmanager
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import quote
from playwright.sync_api import sync_playwright
from deployed_play_qa import StaticFiles

parser = argparse.ArgumentParser()
parser.add_argument('game',type=Path)
parser.add_argument('engine',choices=['chrome','webkit'])
parser.add_argument('--executable')
args=parser.parse_args()
here=Path(__file__).resolve().parent

geometry="""e=>{
 const rc=e.getBoundingClientRect(),r={x:rc.x,y:rc.y,w:rc.width,h:rc.height},s=getComputedStyle(e);
 const bg=[];
 for(let n=e; n; n=n.parentElement){const cs=getComputedStyle(n);bg.push({color:cs.backgroundColor,image:cs.backgroundImage.slice(0,24)});}
 const x=r.x+r.w/2,y=r.y+r.h/2;
 return {r,font:s.fontSize,color:s.color,bg,hit:e.contains(document.elementFromPoint(x,y)),full:r.x>=0 && r.y>=0 && r.x+r.w<=innerWidth+1 && r.y+r.h<=innerHeight+1,
 text:e.innerText,scrollH:e.scrollHeight,clientH:e.clientHeight};
}"""

def inspect(p):
    elements={}
    for selector in ['.prompt','.reading-passage','.hint-btn','[data-choice]','#feedback','#craft-panel']:
        elements[selector]=p.locator(selector).evaluate_all('(a)=>a.map('+geometry+')')
    return elements

@contextmanager
def page_url():
    if args.engine=='chrome':
        yield args.game.resolve().as_uri()
        return
    with ThreadingHTTPServer(('127.0.0.1',0),partial(StaticFiles,directory=args.game.resolve().parent)) as server:
        thread=Thread(target=server.serve_forever,daemon=True)
        thread.start()
        try:
            yield f'http://127.0.0.1:{server.server_port}/{quote(args.game.name)}'
        finally:
            server.shutdown()
            thread.join()

with page_url() as url, sync_playwright() as w:
    engine=w.chromium if args.engine=='chrome' else w.webkit
    launch={'channel':'chrome'} if args.engine=='chrome' else {}
    if args.executable:
        launch['executable_path']=args.executable
    b=engine.launch(headless=True,**launch)
    for width,height in [(360,740),(390,844),(820,1024),(360,640)]:
        ctx=b.new_context(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,offline=args.engine=='chrome',reduced_motion='reduce')
        p=ctx.new_page()
        p.set_default_timeout(25000)
        problems=[]
        p.on('pageerror',lambda e:problems.append(str(e)))
        try:
            p.goto(url)
            p.locator('[data-age="8"]').tap()
            p.locator('#first-rose').tap()
            p.locator('#craft-start').tap()
            p.locator('.hint-btn').tap()
            result={'engine':args.engine,'width':width,'height':height,'ui':inspect(p)}
            p.screenshot(path=str(here/f'kid-hint-{args.engine}-{width}-{height}.png'))
            assert not problems,problems
            (here/f'kid-hint-{args.engine}-{width}-{height}.json').write_text(json.dumps(result,ensure_ascii=False,indent=1),encoding='utf8')
            print(args.engine,width,height,[(key,[(x['full'],x['hit'],x['font']) for x in items]) for key,items in result['ui'].items()],flush=True)
        finally:
            ctx.close()
    b.close()
