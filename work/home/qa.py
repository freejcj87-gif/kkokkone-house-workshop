"""Checks for the home game in a real Chrome. Usage: python work/home/qa.py [flow|bank|fuzz|all] [game.html]

flow  opens a fresh home and plays it: rooms, walls, paper, furniture, study, gift, levels, the island, saving
bank  shows every question of the bank at three screen sizes and looks for text that does not fit
fuzz  presses and drags at random for 30 seconds and checks that nothing overlaps, leaves the house or is lost on reload
"""
import contextlib, json, pathlib, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
IGNORE = ("parameter 'defines'", 'X3595', 'AudioContext was not allowed')


@contextlib.contextmanager
def play(page, w=1280, h=800, touch=False, query='?debug'):
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', args=['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'])
        pg = browser.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=touch).new_page()
        bad = []
        pg.on('console', lambda m: bad.append(m.text[:300]) if m.type in ('error', 'warning') and not any(i in m.text for i in IGNORE) else None)
        pg.on('pageerror', lambda e: bad.append(str(e)[:300]))
        pg.goto(page + query)
        ready(pg)
        yield pg
        assert not bad, bad[:5]
        browser.close()


def ready(pg):
    pg.wait_for_function('window.game&&game.open&&game.ui.wait.hidden', timeout=40000)


def at(pg, x, z, y=1.58):
    return pg.evaluate('([x,y,z])=>{const p=game.world.screen(x,y,z);return [p.x,p.y]}', [x, y, z])


def drag(pg, a, b, steps=12):
    pg.mouse.move(*a)
    pg.mouse.down()
    for i in range(1, steps + 1):
        pg.mouse.move(a[0] + (b[0] - a[0]) * i / steps, a[1] + (b[1] - a[1]) * i / steps)
        pg.wait_for_timeout(16)
    pg.mouse.up()
    pg.wait_for_timeout(700)


RIGHT = "[...document.querySelectorAll('.isl-pick')].findIndex(b=>b.dataset.k===game.study.now.q.answer)"


def flow(page):
    with play(page) as pg:
        pg.set_default_timeout(8000)
        tool = lambda n: pg.click(f'.isl-tool:nth-child({n})')
        state = lambda js: pg.evaluate(f'(s=>{js})(game.s)')
        pg.wait_for_timeout(500)
        assert not state('s.open') and pg.locator('button:has-text("우리 섬"):visible').count() == 0, 'the island must stay hidden at first'
        tool(2)
        before = state('Object.keys(s.cells).length')
        drag(pg, at(pg, 3, 3), at(pg, 3, 6))
        assert state('Object.keys(s.cells).length') > before, 'pulling a wall makes the room larger'
        tool(3)
        rooms = pg.evaluate('game.home.info.length')
        pg.mouse.click(*at(pg, 3, 1.5))
        pg.wait_for_timeout(700)
        assert pg.evaluate('game.home.info.length') == rooms + 1, 'a tap splits a room'
        pg.click('button[aria-label="되돌리기"]:visible')
        pg.wait_for_timeout(400)
        assert pg.evaluate('game.home.info.length') == rooms, 'undo joins it again'
        tool(4)
        pg.click('.isl-opt:nth-child(4)')
        pg.mouse.click(*at(pg, -3, 1))
        pg.wait_for_timeout(500)
        assert state("Object.values(s.cells).some(c=>c[1]==='butter')"), 'wallpaper'
        tool(7)
        pg.click('.isl-opt:nth-child(3)')
        drag(pg, at(pg, 2, -2), at(pg, 4, -2), 2)
        assert state("s.items.filter(i=>i.t==='bed').length") == 1, 'one quick drag leaves exactly one bed'
        pg.click('.isl-edit button:has-text("다 됐어")')
        xp = state('s.xp')
        pg.click('.isl-study')
        pg.wait_for_function('game.study&&!game.busy')
        pg.wait_for_timeout(500)
        pg.click('.isl-pick >> nth=1')
        pg.wait_for_timeout(500)
        first = pg.evaluate(RIGHT)
        pg.locator('.isl-pick').nth(first).click()
        pg.click('.isl-foot .go', force=True)
        pg.wait_for_timeout(500)
        assert state('s.study.stars') == 2 and state('s.xp') == xp + 2, 'a first right answer gives two stars'
        right = pg.evaluate(RIGHT)
        pg.locator('.isl-pick').nth(0 if right else 1).click()
        pg.click('.isl-foot .go:has-text("비슷한 문제")', force=True)
        pg.wait_for_timeout(500)
        for _ in range(2):
            pg.locator('.isl-pick').nth(pg.evaluate(RIGHT)).click()
            pg.wait_for_selector('.isl-foot .go', timeout=8000)
            if state('s.study.gifts'):
                break
            pg.click('.isl-foot .go', force=True)
            pg.wait_for_timeout(500)
        pg.click('.isl-foot .go:has-text("선물")', force=True)
        pg.wait_for_selector('.isl-q.prize', timeout=9000)
        pg.click('.isl-foot .go', force=True)
        pg.wait_for_function('!game.study&&!game.busy')
        pg.wait_for_timeout(700)
        assert state("s.items.some(i=>i.v==='cloud')"), 'the gift stands in the house'
        assert pg.evaluate("Object.keys(localStorage).some(k=>k.startsWith('kkokkone-study-journal-v1:a:'))"), "the parent's record is kept"
        pg.evaluate('game.choose(null);game.gain(30-game.s.xp,{x:600,y:400})')
        pg.wait_for_function("game.s.open&&!game.revealing&&game.mode==='isle'", timeout=25000)
        pg.wait_for_timeout(700)
        saved = json.loads(pg.evaluate("localStorage.getItem('kkokkone-home-v2')"))
        assert saved['open'] and saved['animals'] and len(saved['plants']) > 20, 'the island is saved'
        pg.reload()
        ready(pg)
        now = json.loads(pg.evaluate('JSON.stringify(game.s)'))
        for k in ('cells', 'walls', 'holes', 'items', 'family', 'xp', 'open'):
            assert now[k] == saved[k], k + ' changed on reload'
        pg.goto(page + '?view=parent')
        pg.wait_for_selector('.pr-return', timeout=8000)
    return 'flow ok'


BANK = """async()=>{const S=game.study,s=S.s,out=[],B=window.__bank;let n=0;const look=tag=>{n++;const c=S.hold.querySelector('.isl-q'),q=S.now.q,R=c.getBoundingClientRect(),e=[];if(c.scrollHeight>c.clientHeight+2)e.push('scroll '+(c.scrollHeight-c.clientHeight));if(R.bottom>innerHeight+1||R.top<0)e.push('outside');const ps=[...c.querySelectorAll('.isl-pick')];if(!ps.some(p=>p.dataset.k===q.answer))e.push('answer missing');if(new Set(ps.map(p=>p.dataset.k)).size!==ps.length)e.push('same choice twice');for(const p of ps)if(p.clientWidth&&p.scrollWidth>p.clientWidth+1)e.push('wide '+p.dataset.k);if(e.length)out.push(tag+' '+e.join(', '))};
for(const age of [6,7,8,9,10]){s.age=age;const b=S.band;for(let j=0;j<3;j++){s.sub=j;const id=b+'-'+j;for(let i=0;i<B.LEARNING[b][j].length;i++){delete s.practice[id];s.at[id]=i;S.ask();look(id+'-'+i);s.practice[id]={base:i,check:null,seen:[],misses:['x']};S.ask();look(id+'-'+i+' solved')}for(let i=0;i<B.checkBank[b][j].length;i++){s.practice[id]={base:0,check:i,seen:[i],misses:[],choices:null};S.ask();look(id+'-again-'+i)}delete s.practice[id]}await new Promise(r=>setTimeout(r,10))}return {n,out}}"""


def bank(page, w=1280, h=800, touch=False):
    with play(page, w, h, touch, '?debug&tier=0') as pg:
        pg.evaluate('game.s.study.age=6;game.openStudy()')
        pg.wait_for_function('game.study&&!game.busy')
        pg.wait_for_timeout(500)
        pg.add_style_tag(content='.isl-q,.isl-q *{animation:none!important}')
        r = pg.evaluate(BANK)
        assert not r['out'], (w, h, len(r['out']), r['out'][:6])
    return f"bank {w}x{h} ok, {r['n']} cards"


FUZZ = """async seed=>{let q=seed*7919;const R=()=>{q=(q*1103515245+12345)&0x7fffffff;return q/0x7fffffff};Element.prototype.setPointerCapture=()=>{};Element.prototype.releasePointerCapture=()=>{};const g=game;g.s.xp=60;g.s.level=99;g.s.study.gifts=15;
const C=document.querySelector('.isl-view'),ev=(el,t,x,y,b=1)=>el.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:5,pointerType:'mouse',isPrimary:true,clientX:x,clientY:y,button:t==='pointermove'?-1:0,buttons:b}));const bad=[],vis=c=>[...document.querySelectorAll(c)].filter(b=>b.offsetParent),any=a=>a[R()*a.length|0],W=()=>{const p=g.world.screen(-7+R()*14,1.6+(R()<.3?1.4:0),-4+R()*8);return [p.x,p.y]};
const check=()=>{const s=g.s,e=[],f=Number.isFinite;for(const i of s.items){if(![i.x,i.z,i.n].every(f))e.push('nan '+i.t);if(!g.home.has(i.x,i.z))e.push('outside '+i.t)}if(new Set(s.items.map(i=>i.id)).size!==s.items.length)e.push('two pieces share an id');if(!Object.keys(s.cells).length)e.push('no house');const A=JSON.parse(JSON.stringify(s)),B=JSON.parse(JSON.stringify(window.__repair(JSON.parse(JSON.stringify(s)))));for(const k of ['cells','walls','holes','items','family','xp'])if(JSON.stringify(A[k])!==JSON.stringify(B[k]))e.push('reload changes '+k);return e};
addEventListener('error',e=>bad.push(e.message));let n=0;const t0=performance.now();while(performance.now()-t0<30000&&!bad.length){n++;const k=R();let what='';if(k<.16)any([...document.querySelectorAll('.isl-tool')]).click();else if(k<.30){const b=any(vis('.isl-opt'));b&&(what=b.textContent,b.click())}else if(k<.44){const b=any(vis('.isl-edit button'));b&&(what=b.textContent,b.click())}else if(k<.47)g.undo();else if(k<.48)g.redo();else if(k<.54){const b=any(vis('.isl-pull'));if(b){const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,dx=(R()-.5)*420,dy=(R()-.5)*360;what='pull';ev(b,'pointerdown',x,y);for(let i=1;i<=4;i++)ev(b,'pointermove',x+dx*i/4,y+dy*i/4);ev(b,'pointerup',x+dx,y+dy,0)}}else{const [x,y]=W(),[u,v]=W();what=(k<.7?'tap ':'drag ')+g.tool;ev(C,'pointerdown',x,y);if(k>=.7)for(let i=1,m=R()<.2?1:5;i<=m;i++)ev(C,'pointermove',x+(u-x)*i/m,y+(v-y)*i/m);ev(C,'pointerup',k<.7?x:u,k<.7?y:v,0)}const e=check();if(e.length)bad.push(what,...e.slice(0,3));if(n%25===0)await new Promise(r=>requestAnimationFrame(r))}return {n,bad,items:g.s.items.length,rooms:g.home.info.length}}"""


def fuzz(page, seed=1):
    with play(page, query='?debug&tier=0') as pg:
        r = pg.evaluate(FUZZ, seed)
        assert not r['bad'], (seed, r)
    return f'fuzz {seed} ok, {r}'


if __name__ == '__main__':
    args = sys.argv[1:]
    given = next((a for a in args if a.endswith('.html')), None)
    if not given:
        given = str(pathlib.Path(tempfile.mkdtemp()) / 'home.html')
        subprocess.run(['node', str(HERE / 'build.mjs'), '--dev', given], check=True)
    page = pathlib.Path(given).resolve().as_uri()
    what = next((a for a in args if a in ('flow', 'bank', 'fuzz', 'all')), 'all')
    start = time.time()
    if what in ('flow', 'all'):
        print(flow(page))
    if what in ('bank', 'all'):
        for size in ((1280, 800, False), (390, 844, True), (360, 640, True)):
            print(bank(page, *size))
    if what in ('fuzz', 'all'):
        seeds = [int(a) for a in args if a.isdigit()] or [1]
        for seed in seeds:
            print(fuzz(page, seed))
    print(f'{time.time() - start:.0f}s')
