"""Checks for the home game. Usage: python work/home/qa.py [flow|ending|wishes|books|large|rules|bank|fuzz|account|all] [game.html] [--webkit] [--soft] [--shots DIR]

flow  opens a fresh home and plays it: rooms, walls, paper, furniture, study, gift, levels, the island, saving
ending goes from the study to the island, holds the party of each chapter, comes back with a house from before the sea, and plays a fresh house to the end of the story
account signs two devices in to one account on a test server (npm ci in work/home/server first) and passes one house between them
wishes grants every wish of every neighbour, looks at each photograph, and sends an older page away from a newer house
books fills the shelves, answers a mistake again inside its book, and checks that no question is left out
bank  shows every question of the bank at three screen sizes and looks for text that does not fit
rules answers hundreds of questions of every age and subject and checks which question comes next
fuzz  presses and drags at random for 30 seconds and checks that nothing overlaps, leaves the house or is lost on reload

--webkit uses Safari's engine. --soft draws without a graphics card, as GitHub does; it is the default outside Windows.
"""
import concurrent.futures, contextlib, json, os, pathlib, re, socket, subprocess, sys, tempfile, threading, time, traceback, urllib.request
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
IGNORE = ("parameter 'defines'", 'X3595', 'AudioContext was not allowed', 'AudioContext encountered an error from the audio device', 'GL Driver Message', 'software WebGL')
WEBKIT = '--webkit' in sys.argv
SOFT = '--soft' in sys.argv or sys.platform != 'win32'
SHOTS = pathlib.Path(sys.argv[sys.argv.index('--shots') + 1]) if '--shots' in sys.argv else None
WAIT = 45000 if SOFT or WEBKIT else 9000


KEPT = threading.local()


def browser():
    # One browser for each thread, kept until the end: closing Chrome can take a minute on Windows.
    if not hasattr(KEPT, 'browser'):
        p = sync_playwright().start()
        KEPT.browser = p.webkit.launch() if WEBKIT else p.chromium.launch(channel='chrome', args=['--enable-unsafe-swiftshader', '--disable-gpu'] if SOFT else ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'])
    return KEPT.browser


@contextlib.contextmanager
def play(page, w=1280, h=800, touch=False, query='?debug', save=None):
    context = browser().new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=touch)
    pg = context.new_page()
    if save:
        pg.add_init_script(f"localStorage.getItem('kkokkone-home-v2')||localStorage.setItem('kkokkone-home-v2',{json.dumps(json.dumps(save))})")
    bad = []
    pg.on('console', lambda m: bad.append(m.text[:300]) if m.type in ('error', 'warning') and not any(i in m.text for i in IGNORE) else None)
    pg.on('pageerror', lambda e: bad.append(str(e)[:300]))
    pg.set_default_timeout(WAIT)
    try:
        pg.goto(page + query, timeout=max(WAIT, 40000))  # three browsers opening at once can be slow
        ready(pg)
        yield pg
        assert not bad, bad[:5]
    except Exception:
        print('console:', bad[:5])
        shot(pg, 'failed')
        raise
    context.close()


def shot(pg, name):
    if SHOTS:
        SHOTS.mkdir(parents=True, exist_ok=True)
        pg.screenshot(path=SHOTS / f"{'webkit' if WEBKIT else 'chrome'}-{name}.png", timeout=60000)


def settle(pg, ms=500):
    """Wait for a time and for a few drawn frames, whichever is longer."""
    pg.wait_for_timeout(ms)
    pg.evaluate('async()=>{for(let i=0;i<4;i++)await new Promise(r=>requestAnimationFrame(r))}')


def ready(pg):
    pg.wait_for_function('window.game&&game.open&&game.ui.wait.hidden', timeout=90000)
    if SOFT and not WEBKIT:
        # Chrome without a graphics card needs half a second for each 3D picture. Keep the game at full pace and draw small pictures now and then.
        pg.evaluate('()=>{const draw=game.render.bind(game);let n=0;game.render=dt=>{if(n++%6===0)draw(dt)};game.pace=()=>{};game.world.calm=true;game.lighten(.3)}')


def at(pg, x, z, y=1.58):
    return pg.evaluate('([x,y,z])=>{const p=game.world.screen(x,y,z);return [p.x,p.y]}', [x, y, z])


def drag(pg, a, b, steps=12):
    pg.mouse.move(*a)
    pg.mouse.down()
    for i in range(1, steps + 1):
        pg.mouse.move(a[0] + (b[0] - a[0]) * i / steps, a[1] + (b[1] - a[1]) * i / steps)
        pg.wait_for_timeout(16)
    pg.mouse.up()
    settle(pg, 700)


PACE = """async()=>{const g=game,w=g.world,real=Object.getPrototypeOf(g).pace.bind(g),old=g.pace,was=[w.scale||1,!!w.calm],run=(gap,n)=>{for(let i=0;i<n;i++)real(gap);return +(w.scale||1).toFixed(2)};
 g.pace=()=>{};g.lighten(1);Object.assign(g,{slow:.016,age:0,crawl:0,tries:0,raised:false});const r={quick:run(.016,200)};real(.34);r.hitch=run(.016,300);r.saving=run(.0334,900);r.slow=run(.05,900);r.back=run(.016,2400);
 r.crawl=run(.7,6);r.calm=w.calm;r.after=run(.016,2400);r.calmAfter=w.calm;run(.05,900);for(let i=0;i<4;i++){run(.016,340);run(.05,340)}r.steady=run(.016,3000);
 Object.assign(g,{slow:.016,age:0,crawl:0,tries:0,raised:false});w.calm=was[1];g.lighten(was[0]);g.pace=old;return r}"""


def sharp(pg):
    """Feed made-up frame times: a hitch or a power-saving phone keeps the picture, a slow device gets a light one and gets the sharp one back."""
    r = pg.evaluate(PACE)
    assert r.pop('steady') < 1, 'a device that keeps failing must settle on the light picture'
    assert r == {'quick': 1, 'hitch': 1, 'saving': 1, 'slow': .5, 'back': 1, 'crawl': .5, 'calm': True, 'after': 1, 'calmAfter': False}, r


RIGHT = "[...document.querySelectorAll('.isl-pick')].findIndex(b=>b.dataset.k===game.study.now.q.answer)"


def answer(pg, right=True):
    """Press a choice once a fresh question is on the card."""
    pg.wait_for_function("game.study?.now&&document.querySelector('.isl-pick')&&!document.querySelector('.isl-q.solved')&&!document.querySelector('.isl-foot .go')")
    settle(pg)
    k = pg.evaluate(RIGHT)
    pg.locator('.isl-pick').nth(k if right else 1 if k == 0 else 0).click()


def flow(page):
    with play(page) as pg:
        state = lambda js: pg.evaluate(f'(s=>{js})(game.s)')

        def tool(n):
            pg.click(f'.isl-tool:nth-child({n})')
            settle(pg, 200)

        def until(js, why):
            try:
                pg.wait_for_function(f'(s=>{js})(game.s)')
            except Exception as e:
                raise AssertionError(why) from e

        settle(pg)
        assert not state('s.open') and pg.locator('button:has-text("우리 섬"):visible').count() == 0, 'the island must stay hidden at first'
        shot(pg, '1-home')
        sharp(pg)
        tool(2)
        before = state('Object.keys(s.cells).length')
        drag(pg, at(pg, 3, 3), at(pg, 3, 6))
        until(f'Object.keys(s.cells).length>{before}', 'pulling a wall makes the room larger')
        tool(3)
        rooms = pg.evaluate('game.home.info.length')
        pg.mouse.click(*at(pg, 3, 1.5))
        until(f'game.home.info.length==={rooms + 1}', 'a tap splits a room')
        pg.click('button[aria-label="되돌리기"]:visible')
        until(f'game.home.info.length==={rooms}', 'undo joins it again')
        tool(4)
        pg.click('.isl-opt:nth-child(4)')
        pg.mouse.click(*at(pg, -3, 1))
        until("Object.values(s.cells).some(c=>c[1]==='butter')", 'wallpaper')
        tool(7)
        pg.click('.isl-opt:nth-child(3)')
        drag(pg, at(pg, 2, -2), at(pg, 4, -2), 2)
        assert state("s.items.filter(i=>i.t==='bed').length") == 1, 'one quick drag leaves exactly one bed'
        shot(pg, '2-bed')
        pg.click('.isl-edit button:has-text("다 됐어")')
        settle(pg, 200)
        xp = state('s.xp')
        pg.click('.isl-study')
        pg.wait_for_function('game.study&&!game.busy')
        settle(pg)
        pg.click('.isl-pick >> nth=1')
        answer(pg)
        until(f's.study.stars===2&&s.xp==={xp + 2}', 'a first right answer gives two stars')
        shot(pg, '3-right')
        pg.click('.isl-foot .go', force=True)
        answer(pg, False)
        pg.click('.isl-foot .go:has-text("비슷한 문제")', force=True)
        for _ in range(2):
            answer(pg)
            pg.wait_for_selector('.isl-foot .go')
            settle(pg)
            if state('s.study.gifts'):
                break
            pg.click('.isl-foot .go', force=True)
        pg.click('.isl-foot .go:has-text("선물")', force=True)
        pg.wait_for_selector('.isl-q.prize')
        settle(pg)
        shot(pg, '4-gift')
        pg.click('.isl-foot .go', force=True)
        pg.wait_for_function('!game.study&&!game.busy')
        until("s.items.some(i=>i.v==='cloud')", 'the gift stands in the house')
        assert pg.evaluate("Object.keys(localStorage).some(k=>k.startsWith('kkokkone-study-journal-v1:a:'))"), "the parent's record is kept"
        pg.evaluate('game.choose(null);game.gain(30-game.s.xp,{x:600,y:400})')
        pg.wait_for_function("game.s.open&&!game.revealing&&game.mode==='isle'", timeout=180000)
        pg.wait_for_function("JSON.parse(localStorage.getItem('kkokkone-home-v2')).open")
        settle(pg, 700)
        shot(pg, '5-isle')
        saved = json.loads(pg.evaluate("localStorage.getItem('kkokkone-home-v2')"))
        assert saved['open'] and saved['animals'] and len(saved['plants']) > 20, 'the island is saved'
        pg.reload()
        ready(pg)
        now = json.loads(pg.evaluate('JSON.stringify(game.s)'))
        for k in ('cells', 'walls', 'holes', 'items', 'family', 'xp', 'open'):
            assert now[k] == saved[k], k + ' changed on reload'
        light = pg.evaluate("[game.world.scale||1,!!game.world.calm,Math.round((game.slow||0)*1000)]")
        pg.goto(page + '?view=parent')
        pg.wait_for_selector('.pr-return')
        shot(pg, '6-parent')
    return f'flow ok, picture scale {light[0]}, calm {light[1]}, {light[2]}ms a frame'


BANK = """async ages=>{const S=game.study,s=S.s,out=[],B=window.__bank;let n=0;const look=tag=>{n++;const c=S.hold.querySelector('.isl-q'),q=S.now.q,R=c.getBoundingClientRect(),e=[];if(c.scrollHeight>c.clientHeight+2)e.push('scroll '+(c.scrollHeight-c.clientHeight));if(R.bottom>innerHeight+1||R.top<0)e.push('outside');const G=S.gauge.getBoundingClientRect();if(G.right>R.left+1&&G.left<R.right-1&&G.bottom>R.top+1&&G.top<R.bottom-1)e.push('under the stars '+Math.round(G.bottom-R.top));if(c.scrollWidth>c.clientWidth+1)e.push('sideways '+(c.scrollWidth-c.clientWidth));const ps=[...c.querySelectorAll('.isl-pick')];if(!ps.some(p=>p.dataset.k===q.answer))e.push('answer missing');if(new Set(ps.map(p=>p.dataset.k)).size!==ps.length)e.push('same choice twice');for(const p of ps)if(p.clientWidth&&p.scrollWidth>p.clientWidth+1)e.push('wide '+p.dataset.k);if(e.length)out.push(tag+' '+e.join(', '))};
for(const age of ages){s.age=age;const b=S.band;for(let j=0;j<3;j++){s.sub=j;const id=b+'-'+j;for(let i=0;i<B.LEARNING[b][j].length;i++){delete s.practice[id];s.at[id]=i;S.ask();look(id+'-'+i);s.practice[id]={base:i,check:null,seen:[],misses:['x']};S.ask();look(id+'-'+i+' solved')}for(let i=0;i<B.checkBank[b][j].length;i++){s.practice[id]={base:0,check:i,seen:[i],misses:[],choices:null};S.ask();look(id+'-again-'+i)}delete s.practice[id]}await new Promise(r=>setTimeout(r,10))}return {n,out}}"""


SIZES = ((1280, 800, False), (390, 844, True), (360, 640, True))


def bank(page, w=1280, h=800, touch=False, ages=(6, 7, 8, 9, 10)):
    with play(page, w, h, touch, '?debug&tier=0') as pg:
        # Ten stars for a gift from the sea stand in two rows: the least room a question ever has.
        pg.evaluate('game.s.study.age=6;game.s.seen.feast=1;game.s.study.gifts=18;game.openStudy()')
        pg.wait_for_function('game.study&&!game.busy')
        pg.wait_for_timeout(500)
        pg.add_style_tag(content='.isl-q,.isl-q *{animation:none!important}')
        r = pg.evaluate(BANK, list(ages))
        assert not r['out'], (w, h, len(r['out']), r['out'][:60])
    return f"bank {w}x{h} ages {ages} ok, {r['n']} cards"


RULES = """()=>{const S=game.study,s=S.s,B=window.__bank,out=[];let n=0,backs=0;for(const age of [6,7,8,9,10]){s.age=age;const b=S.band;for(let j=0;j<3;j++){s.sub=j;const id=b+'-'+j,L=B.LEARNING[b][j],C=B.checkBank[b][j],bad=e=>out.length<40&&out.push(id+' #'+k+' '+e),met={},due={};let k=0,last=false,fresh=0,seed=age*10+j;const R=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff;
s.back={};delete s.practice[id];delete s.at[id];
for(k=1;k<=L.length*2;k++){n++;const c=S.current();if(c.again)bad('starts with a check');if(c.back){if(last)bad('two returned questions in a row');if(!due[c.base]||k<due[c.base])bad('came back too early or for no reason');due[c.base]=0}else{fresh++;met[c.base]=(met[c.base]||0)+1;if(fresh<=L.length&&met[c.base]>1)bad('seen twice in the first round '+c.base)}last=c.back;
const miss=R()<.15,p=miss?{base:c.base,back:c.back,check:null,seen:[],misses:['x']}:null;if(miss){for(let i=0;i<3;i++){B.nextCheck(b,j,p);const q=C[p.check];if(!q)bad('no check');else{if(q===L[c.base])bad('check is the same question');if(q.skill!==L[c.base].skill)bad('check of another skill '+q.skill);if([...p.choices].sort().join()!==[...q.choices].sort().join())bad('check choices')}}}
const was=(s.back[id]?.q||[]).find(x=>x[0]===c.base)?.[2];if(!c.back)s.at[id]=B.nextLesson(b,j,c.base);S.remember(c.base,miss,c.back);if(miss)due[c.base]=k+4;else due[c.base]=was===1?k+12:0;if(c.back)backs++;if(k%20)continue;const w=JSON.stringify(s.back),v=JSON.stringify(window.__repair(JSON.parse(JSON.stringify(game.s))).study.back);if(w!==v)bad('saving changes the list')}
if(Object.keys(met).length!==L.length)bad('only '+Object.keys(met).length+' of '+L.length+' questions met')}}return {n,backs,out}}"""


def rules(page):
    with play(page, query='?debug&tier=0') as pg:
        pg.evaluate('game.s.study.age=6;game.openStudy()')
        pg.wait_for_function('game.study&&!game.busy')
        r = pg.evaluate(RULES)
        assert not r['out'], (len(r['out']), r['out'][:12])
        assert r['backs'] > 300, 'missed questions come back'
    return f"rules ok, {r['n']} questions answered, {r['backs']} of them came back after a mistake"


FUZZ = """async ([seed,large])=>{let q=seed*7919;const R=()=>{q=(q*1103515245+12345)&0x7fffffff;return q/0x7fffffff};Element.prototype.setPointerCapture=()=>{};Element.prototype.releasePointerCapture=()=>{};const g=game;g.s.xp=60;g.s.level=99;g.s.study.gifts=window.__gifts.length;
const C=document.querySelector('.isl-view'),ev=(el,t,x,y,b=1)=>el.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:5,pointerType:'mouse',isPrimary:true,clientX:x,clientY:y,button:t==='pointermove'?-1:0,buttons:b}));const bad=[],vis=c=>[...document.querySelectorAll(c)].filter(b=>b.offsetParent),any=a=>a[R()*a.length|0],W=()=>{const v=g.world.want,p=large?g.world.screen(v.x-12+R()*24,1.6+(R()<.3?1.4:0),v.z-8+R()*16):g.world.screen(-7+R()*14,1.6+(R()<.3?1.4:0),-4+R()*8);return [p.x,p.y]};
const check=()=>{const s=g.s,e=[],f=Number.isFinite;for(const i of s.items){if(![i.x,i.z,i.n].every(f))e.push('nan '+i.t);if(!g.home.has(i.x,i.z))e.push('outside '+i.t)}if(new Set(s.items.map(i=>i.id)).size!==s.items.length)e.push('two pieces share an id');if(!Object.keys(s.cells).length)e.push('no house');const A=JSON.parse(JSON.stringify(s)),B=JSON.parse(JSON.stringify(window.__repair(JSON.parse(JSON.stringify(s)))));for(const k of ['cells','walls','holes','items','family','xp'])if(JSON.stringify(A[k])!==JSON.stringify(B[k]))e.push('reload changes '+k);return e};
addEventListener('error',e=>bad.push(e.message));let n=0;const t0=performance.now();while(performance.now()-t0<30000&&!bad.length){n++;const k=R();let what='';if(k<.16)any([...document.querySelectorAll('.isl-tool')]).click();else if(k<.30){const b=any(vis('.isl-opt'));b&&(what=b.textContent,b.click())}else if(k<.44){const b=any(vis('.isl-edit button'));b&&(what=b.textContent,b.click())}else if(k<.47)g.undo();else if(k<.48)g.redo();else if(large&&k<.5){const b=g.home.box;Object.assign(g.world.want,{x:b.x0+R()*b.w,z:b.z0+R()*b.d,dist:14+R()*60})}else if(k<.54){const b=any(vis('.isl-pull'));if(b){const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,dx=(R()-.5)*420,dy=(R()-.5)*360;what='pull';ev(b,'pointerdown',x,y);for(let i=1;i<=4;i++)ev(b,'pointermove',x+dx*i/4,y+dy*i/4);ev(b,'pointerup',x+dx,y+dy,0)}}else{const [x,y]=W(),[u,v]=W();what=(k<.7?'tap ':'drag ')+g.tool;ev(C,'pointerdown',x,y);if(k>=.7)for(let i=1,m=R()<.2?1:5;i<=m;i++)ev(C,'pointermove',x+(u-x)*i/m,y+(v-y)*i/m);ev(C,'pointerup',k<.7?x:u,k<.7?y:v,0)}const e=check();if(e.length)bad.push(what,...e.slice(0,3));if(n%25===0)await new Promise(r=>requestAnimationFrame(r))}return {n,bad,items:g.s.items.length,rooms:g.home.info.length}}"""


def fuzz(page, seed=1, large=False):
    with play(page, query='?debug&tier=0', save=mansion(44, 32) if large else None) as pg:
        r = pg.evaluate(FUZZ, [seed, large])
        assert not r['bad'], (seed, r)
    return f"fuzz {seed}{' in a large house' if large else ''} ok, {r}"


def mansion(w=60, d=44, **more):
    """A saved house of many rooms with a few pieces in each."""
    x0, z0, cells, walls, items = -(w // 2), -(d // 2), {}, {}, []
    for x in range(x0, x0 + w):
        for z in range(z0, z0 + d):
            r = (x - x0) // 10 + (z - z0) // 9 * 6
            cells[f'{x},{z}'] = [('oak', 'check', 'pale', 'stone')[r % 4], ('mint', 'butter', 'pink', 'sky')[r % 4]]
            if x > x0 and (x - x0) % 10 == 0:
                walls[f'v{x},{z}'] = 1
            if z > z0 and (z - z0) % 9 == 0:
                walls[f'h{z},{x}'] = 1
    for x in range(x0 + 4, x0 + w - 3, 10):
        for z in range(z0 + 4, z0 + d - 3, 9):
            items += [dict(id=len(items) + 10, t='bed', v='', n=2, c=0, x=x, z=z, q=0), dict(id=len(items) + 11, t='pot', v='', n=1, c=0, x=x + 3, z=z, q=0)]
    return dict(dict(v=1, map=2, cells=cells, walls=walls, holes=[dict(id=1, t='door', k='h', l=z0 + d, a=0, n=1)], items=items, xp=9, level=99, seq=900, family=['p0', 'acat'],
                     seen=dict(hello=1), strokes=[dict(k='land', w=15.5, p=[-7, 0, 7, 0])], study=dict(age=7)), **more)


def large(page):
    """A house far beyond the old 22 by 16, and an island far beyond the old one."""
    def until(pg, js, why):
        try:
            pg.wait_for_function(f'(s=>{js})(game.s)')
        except Exception as e:
            raise AssertionError(why) from e

    dry = "(()=>{const b=game.home.box,f=game.world.field;for(let x=b.x0-2;x<=b.x1+2;x++)for(let z=b.z0-2;z<=b.z1+2;z++)if(f.goal(x,z)<.3)return [x,z,f.goal(x,z)];return null})()"
    with play(page) as pg:
        settle(pg)
        pg.click('.isl-tool:nth-child(2)')
        settle(pg, 300)
        assert not pg.evaluate("game.chart.c.offsetParent"), 'a small house needs no map'
        for end, most in ((718, 9), (792, 14)):  # over the tools at the bottom, and at the very edge
            a = at(pg, 3, 3)
            pg.mouse.move(*a)
            pg.mouse.down()
            pg.mouse.move(a[0] - 80, end, steps=8)
            pg.wait_for_timeout(700)
            deep = pg.evaluate('game.home.box.d')
            pg.mouse.up()
            settle(pg, 300)
            assert 7 < deep <= most, (end, deep, 'a wall held near the bottom must not run away')
            pg.evaluate('game.undo()')
            until(pg, 'game.home.box.d===6', 'undo')
            pg.evaluate('game.frameHome(true)')
            settle(pg, 300)
        x, y = pg.evaluate("(()=>{const r=game.ui.pulls.filter(b=>!b.hidden).map(b=>b.getBoundingClientRect()).sort((a,b)=>b.x-a.x)[0];return [r.x+r.width/2,r.y+r.height/2]})()")
        pg.mouse.move(x, y)
        pg.mouse.down()
        pg.mouse.move(x + 60, y + 10, steps=4)
        pg.mouse.move(1264, y + 50, steps=6)
        until(pg, 'game.home.box.w>24', 'a pull held at the edge of the screen goes on past the old limit')
        pg.mouse.up()
        settle(pg, 700)
        wide = pg.evaluate('game.home.box.w')
        assert wide > 24 and not pg.evaluate(dry), 'the yard grows with the house'
        assert pg.evaluate('!!game.chart.c.offsetParent'), 'a large house has a map'
        shot(pg, '7-pulled')
        pg.evaluate('game.undo()')
        until(pg, 'game.home.box.w===11', 'undo takes the whole pull back')
        pg.evaluate('game.redo()')
        until(pg, f'game.home.box.w==={wide}', 'redo')
    with play(page, 390, 844, True) as pg:
        settle(pg)
        pg.click('.isl-tool:nth-child(2)')
        settle(pg, 300)
        x, y = pg.evaluate("(()=>{const r=game.ui.pulls.filter(b=>!b.hidden).map(b=>b.getBoundingClientRect()).filter(r=>r.x>0&&r.right<390&&r.y>130&&r.bottom<640).sort((a,b)=>b.x-a.x)[0];return [r.x+r.width/2,r.y+r.height/2]})()")
        pg.mouse.move(x, y)
        pg.mouse.down()
        pg.mouse.move(386, y + 20, steps=8)
        until(pg, 'game.act_.stuck', 'a pull held on a phone goes on to the end of the land')
        pg.wait_for_timeout(1500)
        b = pg.evaluate('game.home.box')
        end = at(pg, b['x1'], 0)
        pg.mouse.up()
        settle(pg, 300)
        shot(pg, '7-phone')
        assert b['x1'] == 30 and 60 < end[0] < 420 and 130 < end[1] < 640, (b, end, 'the view stays with a wall that can go no further')
    with play(page, save=mansion()) as pg:
        settle(pg)
        assert pg.evaluate('[game.home.box.w,game.home.box.d,game.s.items.length]') == [60, 44, 60], 'the largest house opens whole'
        assert not pg.evaluate("(()=>{const b=game.home.box,w=game.world;return [[b.x0,b.z0],[b.x1,b.z0],[b.x0,b.z1],[b.x1,b.z1]].filter(([x,z])=>{const p=w.screen(x,1.6,z);return p.x<0||p.x>w.w||p.y<0||p.y>w.h}).length})()"), 'all of it is on the screen'
        pg.click('.isl-tool:nth-child(2)')
        settle(pg, 300)
        shot(pg, '8-largest')
        cells = pg.evaluate('Object.keys(game.s.cells).length')
        drag(pg, at(pg, 29.9, 0), at(pg, 29.9 + 8, 0))
        assert pg.evaluate('Object.keys(game.s.cells).length') == cells, 'the house stops at the end of its land'
        box = pg.locator('.isl-map').bounding_box()
        pg.mouse.click(box['x'] + 20, box['y'] + 30)
        settle(pg)
        assert pg.evaluate('game.world.want.x<-8&&game.world.want.z<-4&&game.world.want.dist<40'), 'a press on the map goes there'
        pg.evaluate('game.choose(null);game.gain(30-game.s.xp,{x:600,y:400})')
        pg.wait_for_function("game.s.open&&!game.revealing&&game.mode==='isle'", timeout=180000)
        settle(pg, 700)
        assert not pg.evaluate(dry), 'the largest house stands on dry land'
        assert not pg.evaluate('game.s.plants.filter(p=>game.home.over(p.x,p.z,.2)).length'), 'no tree grows in the house'
        assert pg.evaluate("(()=>{const f=game.world.field;for(let i=-119;i<=119;i+=2)for(const e of [-119,119])if(f.goal(i,e)>-1||f.goal(e,i)>-1)return false;return true})()"), 'the sea goes all the way round'
        pg.evaluate('Object.assign(game.world.want,{dist:260,x:0,z:0})')
        settle(pg, 1500)
        shot(pg, '9-far')
        pg.wait_for_function("JSON.parse(localStorage.getItem('kkokkone-home-v2')).open")
        saved = pg.evaluate("localStorage.getItem('kkokkone-home-v2')")
        assert len(saved) < 1_000_000, 'the save stays small'
        pg.reload()
        ready(pg)
        for k in ('cells', 'walls', 'holes', 'items', 'strokes', 'plants'):
            was, now = json.loads(saved)[k], json.loads(pg.evaluate(f'JSON.stringify(game.s.{k})'))
            if k == 'plants':  # the moment a tree pops up is not kept
                was = [{n: v for n, v in p.items() if n != 'born'} for p in was]
            assert now == was, (k + ' changed on reload', len(was), len(now), [x for x in zip(was, now) if x[0] != x[1]][:3] if isinstance(was, list) else '')
    # A record from before the island grew: what the child made stays, and islands appear around it once.
    made = [dict(k='land', w=17, p=[-8, 0, 8, 0]), dict(k='hill', w=6, h=3, p=[-14, -8]), dict(k='river', w=2.5, p=[12, -12, 14, 10])]
    old = mansion(22, 16, open=True, xp=60, strokes=made, houses=[dict(id=700, style='hanok', w=5, d=5, f=2, hue=1, r=0, x=-16, z=12)], plants=[dict(id=701, t='oak', x=3, z=14, s=1, r=0)], props=[], animals=[], fences=[], pals=[])
    del old['map']
    with play(page, save=old) as pg:
        now = json.loads(pg.evaluate('JSON.stringify(game.s)'))
        assert now['strokes'][:3] == made and len(now['strokes']) > 8 and now['cells'] == old['cells'] and now['houses'][0]['x'] == -16 and now['plants'][0]['x'] == 3, 'an older island is kept'
        pg.evaluate('game.toIsle()')
        settle(pg, 900)
        pg.evaluate('Object.assign(game.world.want,{dist:230,x:0,z:0})')
        settle(pg, 1500)
        shot(pg, '10-older')
        pg.evaluate('game.flush()')
        pg.reload()
        ready(pg)
        assert pg.evaluate('game.s.strokes.length') == len(now['strokes']), 'the new islands come once'
    return f'large ok, one pull made {wide} cells, save {len(saved) // 1024}KB'


def first_party(page):
    """The way a child gets there: levels reached inside the study, then the door, the island, the last gift and the party."""
    ready_to_go = "game.s.seen.hello=1;game.s.study.age=7;"
    with play(page, 390, 844, True) as pg:
        pg.evaluate("()=>{" + ready_to_go + "game.s.xp=29;game.s.level=4}")
        pg.locator('.isl-study').tap()
        pg.wait_for_function('game.study&&!game.busy')
        answer(pg)
        pg.click('.isl-foot .go:has-text("나가 보기")', force=True)
        pg.wait_for_function("game.s.open&&!game.revealing&&game.mode==='isle'", timeout=180000)
        pg.evaluate("()=>{" + ready_to_go + "const s=game.s;s.xp=107;s.level=9;s.study.gifts=14;s.study.stars=4;game.flush()}")
        pg.reload()
        ready(pg)
        pg.locator('.isl-study').tap()
        pg.wait_for_function('game.study&&!game.busy')
        answer(pg)
        pg.click('.isl-foot .go:has-text("선물")', force=True)
        pg.wait_for_selector('.isl-q.prize')
        settle(pg)
        pg.click('.isl-q.prize button:has-text("더 풀기")', force=True)
        answer(pg)
        pg.click('.isl-foot .go:has-text("모두 모였대")', force=True)
        pg.wait_for_function('game.revealing?.feast', timeout=60000)
        pg.wait_for_selector('.isl-finale', timeout=180000)
        settle(pg, 900)
        shot(pg, '8-finale')
        box = pg.evaluate("(()=>{const c=document.querySelector('.isl-finale'),r=c.getBoundingClientRect();return [c.scrollHeight-c.clientHeight,r.top,innerHeight-r.bottom]})()")
        assert box[0] <= 2 and box[1] >= 0 and box[2] >= 0, box
        pg.click('.isl-finale .go')
        pg.wait_for_function("JSON.parse(localStorage.getItem('kkokkone-home-v2')).seen.feast===1")
        pg.wait_for_selector('.isl-toast:has-text("바다에서 새 선물")')
        pg.reload()
        ready(pg)
        settle(pg, 3000)
        assert not pg.evaluate("!!game.revealing||!!document.querySelector('.isl-finale')"), 'the party is held once'
        pg.click('.isl-level')
        pg.click('.isl-ladder button:has-text("집 잔치 다시")')
        pg.wait_for_function('game.revealing?.feast===1', timeout=60000)
    return 'the first party ok'


def sea_party(page):
    """A house finished before there was a sea goes on from there, and the last gift stands on the island before the second party."""
    with play(page, 390, 844, True, save=mansion(12, 9, open=True, edition=1, xp=200, level=13, family=['p0', 'acat'], seen=dict(hello=1, feast=1), study=dict(age=7, solved=70, gifts=15))) as pg:
        pg.wait_for_selector('.isl-toast:has-text("찰랑이")')
        pg.wait_for_selector('.isl-toast:has-text("바다에서 새 선물")', timeout=60000)
        r = pg.evaluate("()=>{const s=game.s,W=__parts.wish,ask=()=>W.choose({...s,family:['p10']})?.id||null;const a=[s.family.includes('p10'),s.items.length,s.study.gifts,s.seen.feast,s.edition,ask()];s.wish.done={'p10-1':1};a.push(ask());s.study.gifts=20;a.push(ask());s.study.gifts=15;s.wish.done={};return a}")
        assert r == [True, 2, 15, 1, 2, 'p10-1', None, 'p10-2'], ('the house is kept, and a wish for a gift waits for that gift', r)
        pg.click('.isl-toast .go')
        pg.wait_for_function('game.study&&!game.busy')
        answer(pg)
        pg.wait_for_selector('.isl-foot .go')
        assert pg.evaluate("[game.s.study.stars,document.querySelectorAll('.isl-gauge u i').length,game.s.study.gifts]") == [2, 10, 15], 'ten stars for a gift from the sea'
        box = pg.evaluate("[...document.querySelectorAll('.isl-gauge u i')].map(e=>e.getBoundingClientRect()).every(r=>r.left>=0&&r.right<=innerWidth)&&document.querySelector('.isl-gauge').getBoundingClientRect().bottom<=document.querySelector('.isl-q').getBoundingClientRect().top+1")
        assert box, 'the stars fit above the card'
        pg.evaluate("()=>{const s=game.s;s.xp=181;s.level=12;s.seen.p10=1;s.study.gifts=24;s.study.stars=8;game.flush()}")
        pg.reload()
        ready(pg)
        pg.locator('.isl-study').tap()
        pg.wait_for_function('game.study&&!game.busy')
        answer(pg)
        pg.click('.isl-foot .go:has-text("선물")', force=True)
        pg.wait_for_selector('.isl-q.prize')
        settle(pg)
        pg.click('.isl-q.prize button:has-text("섬에 세우기")', force=True)
        pg.wait_for_function("!game.study&&!game.veiled&&game.mode==='isle'&&game.tool==='prop'&&game.pick.prop==='lighthouse'")
        settle(pg, 3000)
        spot = pg.evaluate("()=>{const w=game.world,b=game.home.box;for(let r=7;r<20;r++)for(let a=0;a<24;a++){const x=b.x+Math.cos(a)*r,z=b.z+Math.sin(a)*r,p=w.dry(x,z)&&!w.houseAt(x,z,2)&&w.screen(x,w.floor(x,z),z);if(p&&p.ok&&document.elementFromPoint(p.x,p.y)===game.ui.canvas)return [p.x,p.y]}}")
        pg.touchscreen.tap(*spot)
        pg.wait_for_function("game.s.props.filter(p=>p.t==='lighthouse').length===1")
        pg.wait_for_function('game.revealing?.feast===2', timeout=60000)
        pg.wait_for_function('!game.revealing||game.revealing.t>3', timeout=60000)
        shot(pg, '9-sea-party')
        pg.wait_for_selector('.isl-finale:has-text("바다 잔치")', timeout=180000)
        settle(pg, 900)
        shot(pg, '10-sea-finale')
        pg.click('.isl-finale .go')
        pg.wait_for_function("JSON.parse(localStorage.getItem('kkokkone-home-v2')).seen.feast===2")
        pg.reload()
        ready(pg)
        settle(pg, 3000)
        assert not pg.evaluate("!!game.revealing||!!document.querySelector('.isl-finale')"), 'the second party is held once'
        pg.click('.isl-level')
        assert pg.locator('.isl-ladder button:has-text("잔치 다시")').count() == 2, 'both parties can be held again'
    return 'the party by the sea ok'


# A fresh house played to the end of the story, one answer in five wrong, pressing whatever button the game offers next.
STORY = """async seed=>{const g=game,s=g.s,$=c=>document.querySelector(c),wait=ms=>new Promise(r=>setTimeout(r,ms)),{goods}=window.__parts,gifts=[],feasts=[],out=[];let q=seed,asked=0,mark='',since=performance.now();const R=()=>(q=(q*1103515245+12345)&0x7fffffff)/0x7fffffff,level=()=>s.level||1;g.still=true;s.study.age=8;
const spot=()=>{const w=g.world,b=g.home.box;for(let r=7;r<30;r++)for(let a=0;a<24;a++){const x=b.x+Math.cos(a)*r,z=b.z+Math.sin(a)*r;if(w.dry(x,z)&&!w.houseAt(x,z,2))return {x,z}}};
while(true){await wait(12);const now=[asked,s.study.gifts,s.seen.feast,g.mode,!!g.study,!!g.revealing,$('.isl-q')?.className].join();if(now!==mark){mark=now;since=performance.now()}else if(performance.now()-since>60000){out.push('stuck at '+now);break}
const end=$('.isl-finale .go');if(end){feasts.push([asked,level(),s.study.gifts]);end.click();continue}if(g.revealing||g.veiled||g.busy)continue;if((s.seen.feast|0)>=2)break;
if(!g.study){if(g.toPlace&&g.mode==='isle'){const a=g.put(g.snap(),spot());g.commit(a.base);continue}if(g.chosen)g.choose(null);if(g.complete()||!s.open&&level()>=5)continue;g.openStudy();await wait(40);continue}
const prize=$('.isl-q.prize');if(prize){const got=window.__gifts[s.study.gifts-1];gifts.push([asked,got.join(':'),s.study.stars]);const use=gifts.length%4===1||got[0]==='prop',n=s.items.length;prize.querySelectorAll('.isl-foot button')[use?1:0].click();if(use){for(let i=0;i<400&&(g.study||g.veiled);i++)await wait(20);if(got[0]==='goods'&&!s.items.some(i=>i.t===got[1]&&i.v===got[2])&&!g.ui.last?.textContent.includes('꽉 찼어'))out.push(got.join(':')+' is not in the house, '+n)}else for(let i=0;i<50&&$('.isl-q.prize');i++)await wait(10);continue}
const go=$('.isl-foot .go');if(go){go.click();await wait(20);continue}const S=g.study,card=$('.isl-pick');if(!S.now||S.busy||!card||$('.isl-q.solved'))continue;const all=[...document.querySelectorAll('.isl-pick')],ok=all.find(b=>b.dataset.k===S.now.q.answer);if(!ok)continue;asked++;(R()<.2?all.find(b=>b!==ok):ok).click();await wait(30)}
g.flush();return {asked,solved:s.study.solved,xp:s.xp,gifts,feasts,out,family:s.family.length,items:s.items.length}}"""


def story(page):
    """Nobody gets stuck between a new house and the end of the second chapter, and the gifts come as often as planned."""
    with play(page, query='?debug&tier=0') as pg:
        r = pg.evaluate(STORY, 5)
        assert not r['out'] and [g[1] for g in r['gifts']] == pg.evaluate("__gifts.map(g=>g.join(':'))"), r
        first, sea = [g[0] for g in r['gifts'][:15]], [g[0] for g in r['gifts'][15:]]
        gaps = [b - a for a, b in zip(sea, sea[1:])]
        assert [f[2] for f in r['feasts']] == [15, 25] and first[-1] <= r['feasts'][0][0] <= sea[0], r
        assert sea[0] - r['feasts'][0][0] <= 9 and max(gaps) <= 11 and 90 <= r['feasts'][1][0] <= 160, r
        before = pg.evaluate("[game.s.items.length,game.s.props.length,game.s.family.length,game.s.xp]")
        pg.reload()
        ready(pg)
        assert pg.evaluate("[game.s.items.length,game.s.props.length,game.s.family.length,game.s.xp]") == before and pg.evaluate("game.s.family.includes('p10')&&game.s.study.gifts===25")
    return f"story ok, parties after {[f[0] for f in r['feasts']]} answers at levels {[f[1] for f in r['feasts']]}, {r['solved']} right, sea gifts after {sea}"


def ending(page):
    with concurrent.futures.ThreadPoolExecutor(2) as pool:
        return '\n'.join(pool.map(lambda part: part(page), (story, first_party, sea_party)))


# What really stands between the camera and a friend: walls, furniture and houses as they are drawn.
SIGHT = """c=>{const g=window.game,T=window.__parts,w=g.world,at=new T.Vector3(c.x,c.y+(c.lie>.5?.35:c.type==='pal'?1.1:.6*c.scale),c.z),from=w.camera.position.clone(),far=at.distanceTo(from),r=new T.Raycaster(from,at.sub(from).normalize(),.1,far-.45),seen=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};w.scene.updateMatrixWorld();return r.intersectObjects([g.home.root,...[...w.houses.values(),...w.things.values()].map(e=>e.mesh)],true).filter(h=>seen(h.object)&&!h.object.material?.transparent).length}"""

WISH = """async()=>{const sight=__SIGHT__;const g=game,s=g.s,{goods,plan,layout,wish,options}=window.__parts,A=g.asks,out=[],shots=[],hid=[],F=()=>g.world.field,step=n=>{for(let i=0;i<n;i++)g.update(.05)};
const walls=()=>plan.runs(s).filter(r=>r.side!==2).map(r=>{const u=(r.a+r.b)/2;return r.k==='h'?plan.grab(s,u,r.l,.5):plan.grab(s,r.l,u,.5)}).filter(Boolean);
const room=kind=>{const G=walls().filter(G=>G.b-G.a>=4&&G.b-G.a<=8&&g.spare(s,G)>=6).sort((a,b)=>Math.abs(a.b-a.a-5)-Math.abs(b.b-b.a-5))[0]||walls().filter(G=>G.b-G.a>=3&&g.spare(s,G)>=6)[0];if(!G)throw Error('no wall to pull');g.pick.room=kind;g.homeUp({home:1,k:'pull',g:G,base:g.snap(),n:0},{x:600,y:400},true)};
const grow=n=>{const G=walls().filter(G=>G.b-G.a<=8&&g.spare(s,G)>=n).sort((a,b)=>(a.b-a.a)-(b.b-b.a))[0],base=g.snap();plan.extend(s,G,n,null);g.seal(base)};
const stand=(N,t=N.t)=>{const p=goods[t],mine=t===N.t,sizes=mine&&N.size?[N.size]:[p.n[2]],v=mine&&N.v||Object.keys(p.shapes)[0];g.tool=p.shelf;g.pick[p.shelf]=t;const ok=r=>(!N.room||r.kind===N.room)&&(!mine||!N.with||s.items.some(o=>o.t===N.with&&plan.rooms(s).at(o.x,o.z)===r.i))&&(!N.paper||r.cells.every(([x,z])=>s.cells[x+','+z][1]===N.paper));
for(const r of g.home.info.filter(ok).sort((a,b)=>b.cells.length-a.cells.length))for(const [x,z] of N.on&&mine?s.items.filter(i=>i.t===N.on).flatMap(i=>[[i.x-.5,i.z-.5],[i.x,i.z-.5],[i.x-1,i.z-.5]]):r.cells)for(const q of [0,1,2,3]){const a={base:g.snap()},it=g.newItem(a,[x+.5,z+.5],sizes[0]);if(!it)throw Error('the house is full');it.v=v;it.q=q;if(mine&&N.c!=null)it.c=wish.colorAt(t,v,N.c);const at=layout.place(s,it,{fresh:true});if(at&&plan.rooms(s).at(at.x,at.z)===r.i&&(!N.on||!mine||layout.baseOf(s,{...it,...at})?.o.t===N.on)){Object.assign(it,at);g.settled(a);g.choose(null,true);return true}s.items.splice(s.items.indexOf(it),1)}return false};
const hole=N=>{for(const r of plan.runs(s).filter(r=>r.side!==2))for(let i=r.a;i<r.b;i++){const base=g.snap(),h=plan.openHole(s,N.hole,r.k,r.l,i,N.size||1);if(h&&h.n>=(N.size||1)){g.seal(base);return true}Object.assign(s,JSON.parse(base))}return false};
const paint=(k,v)=>{const r=g.home.info.filter(r=>r.cells.length>=20&&!r.cells.every(([x,z])=>s.cells[x+','+z][k]===v)).sort((a,b)=>a.cells.length-b.cells.length)[0],base=g.snap();for(const [x,z] of r.cells)s.cells[x+','+z][k]=v;g.seal(base)};
let seed=7;const R=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff,dry=(x,z,e=1.4)=>F().inside(x,z)&&F().goal(x,z)>.45&&F().paved(x,z)<.05&&!g.world.houseAt(x,z,e)&&!s.props.some(p=>Math.hypot(p.x-x,p.z-z)<2.4)&&!s.plants.some(p=>Math.hypot(p.x-x,p.z-z)<1.6),b0=g.home.box,spot=(e,near)=>{for(let i=0;i<9000;i++){const a=R()*6.283,d=near?2.6+R()*2.5:9+R()*(8+i/90),x=(near?near.x:b0.x)+Math.cos(a)*d,z=(near?near.z:b0.z)+Math.sin(a)*d;if(dry(x,z,e))return {x,z}}throw Error('no dry place')};
const line=L=>{for(let i=0;i<9000;i++){const c=spot(2),a=R()*3.14,p=[];for(let d=0;d<=L;d+=1)p.push(+(c.x+Math.cos(a)*d).toFixed(2),+(c.z+Math.sin(a)*d).toFixed(2));let ok=true;for(let j=0;j<p.length;j+=2)ok&&=dry(p[j],p[j+1],1.5);if(ok)return p}throw Error('no dry line')};
const isle=N=>{const base=g.snap();if(N.plant){const c=spot(1.6);s.plants.push({id:g.id(),t:N.plant,x:c.x,z:c.z,s:1,r:0,born:0});g.commit(base)}else if(N.prop){const fire=N.near&&s.props.find(p=>p.t===N.near);g.pick.prop=N.near&&!fire?N.near:N.prop;const c=spot(1.2,fire);g.commit(g.put(base,c).base)}else if(N.animal){g.pick.animal=N.animal;const a=g.release(base,spot(1.6));a.beast.held=false;g.commit(a.base)}else if(N.house!=null){g.pick.house=N.house||'timber';const c=spot(5);g.build({base},{x:c.x,z:c.z,w:5,d:4.5,r:0});if(N.floors)g.change(h=>{h.f=N.floors});g.select(null,true)}else if(N.river||N.path)g.finish({base,s:{k:N.river?'river':'path',w:N.river?2.5:1.9,...(N.path?{t:N.path}:{}),p:line((N.river||N.long)+1)}});else{s.fences.push({id:g.id(),p:line(N.fence+1)});g.commit(base)}};
const solve=N=>{if(N.isle)return isle(N);if(N.t){if(N.room&&!g.home.info.some(r=>r.kind===N.room))return room(N.room);if(N.on&&!s.items.some(i=>i.t===N.on))return stand({},N.on)||grow(4);if(N.with&&!s.items.some(i=>i.t===N.with))return stand({},N.with)||grow(4);if(N.paper&&!g.home.info.some(r=>r.cells.every(([x,z])=>s.cells[x+','+z][1]===N.paper)))return paint(1,N.paper);return stand(N)||(N.with||N.paper||N.room?grow(4):room('live'))}if(N.room)return room(N.room);if(N.rooms)return room('live');if(N.wide)return grow(3);if(N.hole)return hole(N)||room('live');return paint(N.floor?0:1,N.floor||N.paper)};
for(let k=0;k<64&&A.count<wish.wishes.length;k++){await new Promise(r=>requestAnimationFrame(r));step(4);A.close();const w=wish.wishOf[s.wish.now]||A.next(true);if(!w){out.push('no wish after '+A.count);break}const say=e=>out.push(w.id+' '+w.name+': '+e);try{const f=wish.firstStep(s,w.need,g.home.info);if(f[1]&&!options[f[0]].some(o=>o[0]===f[1]))say('the button opens '+f);
let n=0;const was=wish.measure(s,w.need,s.wish.from,g.home.info);if(w.need.more&&was.have)say('counts what was there before');for(;n<30;n++){const m=A.state();if(m.have>=m.want)break;solve(w.need)}const m=A.state();if(m.have<m.want){say('not fulfilled '+JSON.stringify([m.have,m.want]));break}step(2);A.wait=0;A.look();if(!A.ready)say('not noticed');g.ui.last?.remove();A.show();const V=g.revealing;if(!V?.wish){say('the friend does not come');break}let i=0,far=9,used=false;for(;i<400&&g.revealing;i++){if(V.on&&V.past<1.7){far=Math.hypot(V.c.x-(V.at.use?V.at.use[1].x??V.c.x:V.at.x),V.c.z-(V.at.use?V.at.use[1].z??V.c.z:V.at.z));used||=!!V.c.act?.on;const p=g.world.screen(V.c.x,V.c.y+.9,V.c.z),W=g.world.w,H=g.world.h,c=Math.min(W,H*4/3);if(V.past>1.55)V.behind=sight(V.c);V.seen=p.x>(W-c)/2&&p.x<(W+c)/2&&p.y>0&&p.y<H}g.update(.05)}if(g.revealing){say('never ends');break}if(!V.seen)say('the friend is outside the picture');if(V.behind)hid.push(w.id);if(V.at.use&&!used)say('the friend does not use it '+V.t.toFixed(1));if(!(w.id in s.wish.done))say('not marked as done');const pic=g.host.photo(w.id);if(!pic?.img?.startsWith('data:image/jpeg'))say('no photograph');shots.push([w.id,w.name,pic?.img,V.t>5.5?'slow':'',{at:{...V.at,use:!!V.at.use},c:[V.c.x,V.c.z],view:{...g.world.view},want:{...g.world.want},mode:g.mode}]);const real=g.gain;let got=0;g.gain=n=>{got+=n};document.querySelector('.isl-wish.done .go').click();delete g.gain;if(g.gain!==real)g.gain=real;if(got!==1)say('stars: '+got);else g.gain(1)}catch(e){say(e.stack.slice(0,300));break}}
step(10);A.close();return {done:A.count,out,hid,shots,left:A.next(true)?.id||null,bytes:Object.keys(localStorage).filter(k=>k.includes('photo')).reduce((n,k)=>n+localStorage.getItem(k).length,0),house:localStorage.getItem('kkokkone-home-v2').length}}""".replace('__SIGHT__', SIGHT)


def wish_by_hand(page):
    """One wish with real clicks, from hearing it to the photograph in the album."""
    with play(page) as pg:
        pg.evaluate('()=>{game.s.seen.hello=1;game.s.study.age=8;game.s.xp=3}')
        pg.wait_for_function("game.s.wish.now==='p0-1'", timeout=30000)
        pg.click('.isl-toast button:has-text("들어 보기")')
        pg.wait_for_selector('.isl-wish .words')
        settle(pg)
        shot(pg, '11-wish')
        pg.click('.isl-wish .go')
        settle(pg, 300)
        assert pg.evaluate('game.pick[game.tool]') == 'frame', 'the button picks the frame'
        for n, x in enumerate((-5.2, -2.6, .1), 1):
            pg.mouse.click(*at(pg, x, -3, 2.9))
            pg.wait_for_function(f"game.s.items.filter(i=>i.t==='frame').length==={n}")
            settle(pg, 300)
            if pg.evaluate('!!game.chosen'):
                pg.click('.isl-edit button:has-text("다 됐어")')
                settle(pg, 200)
        pg.wait_for_function('game.asks.ready')
        pg.click('.isl-ask')
        pg.click('.isl-wish .go:has-text("보여 주기")')
        pg.wait_for_function('game.revealing?.past>1')
        assert pg.evaluate(f'({SIGHT})(game.revealing.c)') == 0, 'nothing stands in front of the friend'
        pg.wait_for_selector('.isl-wish.done', timeout=40000)
        settle(pg)
        shot(pg, '12-wish-done')
        pg.click('.isl-wish .go')
        pg.wait_for_function("JSON.parse(localStorage.getItem('kkokkone-home-v2')).wish.done['p0-1']")
        pg.reload()
        ready(pg)
        settle(pg)
        pg.evaluate('game.asks.album()')
        assert pg.locator('.isl-album .snap img').count() == 1, 'the photograph is in the album'
        shot(pg, '13-album')
    return 'a wish by hand ok'


def wish_all(page):
    """All fifty-four, built by the same rules the game reads, in the order the game asks."""
    save = mansion(11, 8, open=True, xp=300, level=99, family=['p0', 'p1', 'acat', 'p2', 'adog', 'p3', 'arabbit', 'p4', 'achick', 'p5', 'aduck', 'p6', 'asheep', 'p7', 'ahen', 'p8', 'p9', 'p10'],
                   seen=dict(hello=1, feast=2, chapter=1, p10=1), study=dict(age=8, solved=900, gifts=25))
    with play(page, query='?debug&tier=0', save=save) as pg:
        settle(pg)
        r = pg.evaluate(WISH)
        if SHOTS:
            SHOTS.mkdir(parents=True, exist_ok=True)
            (SHOTS / 'wishes.json').write_text(json.dumps(r['shots'], ensure_ascii=False), encoding='utf-8')
        assert r['done'] == 54 and not r['out'] and r['left'] is None, (r['done'], r['out'], r['left'])
        slow = [s[0] for s in r['shots'] if s[3]]
        pg.wait_for_function("Object.keys(JSON.parse(localStorage.getItem('kkokkone-home-v2')).wish?.done||{}).length===54")
        pg.reload()
        ready(pg)
        assert pg.evaluate('game.asks.count') == 54, 'all wishes stay fulfilled'
    assert len(r['hid']) <= 3, ('something stands in front of the friend', r['hid'])
    return f"all 54 wishes ok, {r['hid']} behind something, photographs {r['bytes'] // 1024}KB, {len(slow)} walked slowly {slow}"


def old_page(page):
    """A page older than the house on this device must not write over it."""
    with play(page) as pg:
        pg.evaluate("()=>{game.gain(2,{x:600,y:400});game.flush()}")
        kept = pg.evaluate("localStorage.getItem('kkokkone-home-v2')")
        # Another tab has run a newer page: this one may not save any more.
        pg.evaluate("()=>{localStorage.setItem('kkokkone-home-edition-v1','99');game.s.xp+=5;game.save();game.flush()}")
        pg.wait_for_selector('.isl-renew')
        shot(pg, '14-renew')
        assert pg.evaluate("localStorage.getItem('kkokkone-home-v2')") == kept, 'a page that is out of date saves nothing'
        pg.evaluate("()=>{const s=JSON.parse(localStorage.getItem('kkokkone-home-v2'));s.edition=99;s.items[0].t='rocket';localStorage.removeItem('kkokkone-home-edition-v1');localStorage.setItem('kkokkone-home-v2',JSON.stringify(s))}")
        kept = pg.evaluate("localStorage.getItem('kkokkone-home-v2')")
        pg.reload()
        pg.wait_for_selector('.isl-renew')
        assert not pg.evaluate('!!window.game') and pg.evaluate("localStorage.getItem('kkokkone-home-v2')") == kept, 'a newer house is left alone'
    return 'an old page leaves the house alone'


def wishes(page):
    with concurrent.futures.ThreadPoolExecutor(2) as pool:
        return '\n'.join(pool.map(lambda part: part(page), (wish_all, wish_by_hand, old_page)))


SHELVES = """()=>{const B=window.__parts.books,N=window.__bank.nextLesson,out=[],sum={};for(const b of [6,7,8,9,10]){let all=0;for(const j of [0,1,2]){const W=B.way(b,j),s={at:{},read:{},miss:{}},id=b+'-'+j,done=[];let q=W[0],page=0;if(new Set(W).size!==W.length)out.push(id+' a question is in two books');for(let n=0;n<W.length*1.3;n++){const k=B.turnPage(s,b,j,q);if(k>=0)done.push(k);q=N(b,j,q);s.at[id]=q;const old=B.pagesRead({at:s.at},b,j);if(n<W.length-1&&old!==B.pagesRead(s,b,j))out.push(id+' a child from before starts at '+old);page=B.pagesRead(s,b,j)}
if(done.join()!==[...Array(B.count(b,j)).keys()].join())out.push(id+' books '+done);if(page!==W.length)out.push(id+' pages '+page);for(const o of [0,1,2])if(o!==j&&B.pagesRead(s,b,o))out.push(id+' fills another shelf');let held=0;for(let k=0;k<B.count(b,j);k++){const [a,e]=B.range(b,j,k);if(e-a<12)out.push(id+' a thin book');s.miss[id]=W.slice();held+=B.missedIn(s,b,j,k).length}if(held!==W.length)out.push(id+' mistakes lost '+held);all+=B.count(b,j)}sum[b]=all}return {out,sum}}"""


def books(page):
    """Twelve questions make a book, mistakes wait in it, and every question of every age has its place on one shelf."""
    with play(page, 390, 844, True) as pg:
        r = pg.evaluate(SHELVES)
        assert not r['out'] and r['sum']['8'] == 39, r
        # A child who had answered ten questions before there were shelves, with one mistake waiting in English.
        pg.evaluate("()=>{const s=game.s,B=__parts.books;s.seen.hello=1;s.study.age=8;s.study.gifts=15;s.study.at={'8-0':B.way(8,0)[10]};s.study.back={'8-1':{n:3,last:-9,q:[[B.way(8,1)[0],9,1]]}};delete s.study.read;game.flush()}")
        pg.reload()
        ready(pg)
        pg.locator('.isl-study').tap()
        pg.wait_for_function('game.study&&!game.busy')
        assert '1권' in pg.locator('.isl-books').get_attribute('aria-label') and '10쪽' in pg.locator('.isl-books').get_attribute('aria-label')
        answer(pg, False)
        pg.click('.isl-foot .go:has-text("비슷한 문제")', force=True)
        answer(pg)
        pg.wait_for_selector('.isl-foot .go')
        settle(pg)
        pg.click('.isl-foot .go', force=True)
        answer(pg)
        pg.click('.isl-foot .go:has-text("책장에 꽂기")', force=True)
        pg.wait_for_selector('.isl-book.fresh')
        settle(pg, 900)
        shot(pg, '15-shelf')
        assert pg.evaluate("[...document.querySelectorAll('.isl-row')].map(r=>r.querySelectorAll('.full').length)") == [1, 0, 0], 'one book, on its own shelf'
        assert pg.evaluate("[...document.querySelectorAll('.isl-row')].map(r=>r.querySelectorAll('.isl-book u').length)") == [1, 1, 0], 'mistakes are shown on the books that hold them'
        box = pg.evaluate("[...document.querySelectorAll('.isl-book')].map(b=>b.getBoundingClientRect()).every(r=>r.left>=0&&r.right<=innerWidth&&r.width>=36)")
        assert box, 'the books are on the screen and large enough'
        pg.click('.isl-book.fresh')
        assert pg.locator('.isl-pages .miss').count() == 1 and pg.locator('.isl-pages .on').count() == 11
        pg.click('.isl-pages .miss')
        solved, xp = pg.evaluate('[game.s.study.read["8-0"],game.s.xp]')
        answer(pg)
        pg.click('.isl-foot .go:has-text("책 보기")', force=True)
        pg.wait_for_selector('.isl-pages')
        assert pg.locator('.isl-pages .on').count() == 12 and pg.evaluate('[game.s.study.read["8-0"],game.s.xp]') == [12, xp + 1] and solved == 12, 'a second reading gives one star and turns no page'
        pg.evaluate('game.flush()')
        pg.reload()
        ready(pg)
        pg.locator('.isl-study').tap()
        pg.wait_for_function('game.study&&!game.busy')
        assert '2권' in pg.locator('.isl-books').get_attribute('aria-label') and pg.evaluate("[(game.s.study.miss['8-0']||[]).length,game.s.study.miss['8-1'][0]===__parts.books.way(8,1)[0]]") == [0, True], 'the shelves are saved'
    return f"books ok, {r['sum']}"


def account(_):
    """Two devices, one account. The server is real Postgres with schema.sql, run on this computer."""
    global IGNORE
    IGNORE += ('Failed to load resource',)  # wrong codes and a server that is switched off are part of this check
    with socket.socket() as free:
        free.bind(('127.0.0.1', 0))
        port = free.getsockname()[1]
    site, file = f'http://127.0.0.1:{port}/', str(pathlib.Path(tempfile.mkdtemp()) / 'account.html')
    subprocess.run(['node', str(HERE / 'build.mjs'), '--dev', f'--account={site},sb_publishable_test', file], check=True, stdout=subprocess.DEVNULL)
    server = subprocess.Popen(['node', str(HERE / 'server/fake.mjs'), str(port), file], stdout=subprocess.PIPE, text=True)
    ask = lambda path: json.loads(urllib.request.urlopen(site + path, timeout=20).read())
    sync = lambda pg: pg.evaluate("async()=>{if(game.saving)game.flush();await game.host.account.turn();return game.host.account.state}")
    wealth = lambda pg: pg.evaluate("[game.s.xp,game.s.items.length,Object.keys(game.s.cells).length]")
    grow = lambda pg, n: (pg.evaluate("n=>{game.choose(null,true);game.s.xp+=n;const i=game.s.items[0];game.s.items.push({...i,id:game.s.seq++,t:'lamp',v:'plain',n:1,c:0,x:-5+game.s.items.length%4*.9,z:-2.3,q:0});game.save()}", n), wealth(pg))[1]
    rpc = lambda pg, name, **body: pg.evaluate("async([u,body])=>{const k=JSON.parse(localStorage.getItem('kkokkone-account-v1')).access;return (await fetch(u,{method:'POST',headers:{'content-type':'application/json',apikey:'sb_publishable_test',authorization:'Bearer '+k},body:JSON.stringify(body)})).json()}", [site + 'rest/v1/rpc/' + name, body])
    photos = lambda pg: pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('kkokkone-home-photo-v1:')).length")
    records = lambda pg: pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('kkokkone-study-journal-v1:a:')).length")

    def gate(pg):
        pg.click('.isl-me')
        a, b = map(int, re.findall(r'\d+', pg.inner_text('.isl-login p')))
        pg.fill('.isl-login input', str(a * b))
        pg.click('.isl-login .go')

    def sign_in(pg, mail, wrong=False):
        gate(pg)
        pg.fill('.isl-login input[type=email]', mail)
        pg.click('.isl-login .go')
        pg.wait_for_selector('.isl-login .say:has-text("동의")')
        pg.check('.isl-login input[type=checkbox]')
        shot(pg, 'account-1-mail')
        pg.click('.isl-login .go')
        pg.wait_for_selector('.isl-login input.code')
        if wrong:
            pg.fill('.isl-login input.code', '000000')
            pg.click('.isl-login .go')
            pg.wait_for_selector('.isl-login .say:has-text("맞지 않거나")')
            shot(pg, 'account-2-code')
        pg.fill('.isl-login input.code', ask('mail?email=' + mail)['code'])
        pg.click('.isl-login .go')
    try:
        assert 'ready' in server.stdout.readline()
        with play(site, 390, 844, True) as a, play(site, 1280, 800) as b:
            # The first device: its house goes up.
            had = grow(a, 8)
            pg_button = a.locator('.isl-me').bounding_box()
            assert pg_button and pg_button['width'] >= 44, 'the button is on the screen'
            sign_in(a, 'parent@example.test', True)
            a.wait_for_selector('.isl-login .mail')
            a.wait_for_selector('.isl-login p:has-text("계정에 저장했어요")')
            shot(a, 'account-3-desk')
            a.click('.isl-login .go')
            assert ask('rows')['homes'] == 1
            # An answer given on the first device is in the record of the second.
            a.evaluate('game.s.study.age=7')
            a.locator('.isl-study').tap()
            a.wait_for_function('game.study&&!game.busy')
            answer(a)
            a.wait_for_selector('.isl-foot .go')
            a.evaluate('game.closeStudy()')
            a.wait_for_function('!game.study&&!game.veiled')
            had = wealth(a)
            assert sync(a) == 'ok' and ask('rows')['journal'] == 2
            # The second device, never used before, takes that house without asking.
            assert wealth(b)[0] == 0
            with b.expect_navigation():
                sign_in(b, 'parent@example.test')
            ready(b)
            assert wealth(b) == had and records(b) == 1, (wealth(b), had)
            b.wait_for_function("game.ui.last?.textContent.includes('불러왔어')")  # shown for five seconds, which a slow computer can miss
            # Saved by itself a few seconds after building, and there when the first device is opened again.
            more = grow(b, 3)
            b.wait_for_function("game.host.account.state==='wait'")
            b.wait_for_function("game.host.account.state==='ok'", timeout=30000)
            a.reload()
            ready(a)
            assert wealth(a) == more, (wealth(a), more)
            # Left open, it takes the newer house when the child comes back to it.
            more = grow(b, 2)
            assert sync(b) == 'ok'
            with a.expect_navigation():
                a.evaluate("()=>{game.host.account.look()}")
            ready(a)
            assert wealth(a) == more
            # An old access key is renewed without a word.
            ask('life?s=0')
            time.sleep(.1)
            ask('life?s=3600')
            more = grow(a, 1)
            assert sync(a) == 'ok'
            # A reply lost on the way is not taken for another house.
            a.context.route('**/rpc/save_home', lambda route: (route.fetch(), route.abort()), times=1)
            more = grow(a, 1)
            sync(a)
            more = grow(a, 1)
            assert sync(a) == 'ok', a.evaluate('game.host.account.state')
            # Without the server the child plays on, and the house goes up later.
            a.context.route('**/v1/**', lambda route: route.abort())
            mine = grow(a, 5)
            assert sync(a) == 'wait'
            a.reload()
            ready(a)
            assert wealth(a) == mine, 'the house on the device is safe'
            # Meanwhile the second device builds too: now someone has to choose, and nothing is thrown away.
            with b.expect_navigation():
                b.evaluate('()=>{game.host.account.look()}')
            ready(b)
            other = grow(b, 2)
            assert sync(b) == 'ok'
            a.context.unroute('**/v1/**')
            assert sync(a) == 'clash'
            assert '골라 줘' in a.evaluate('game.ui.last.textContent')
            a.click('.isl-me')
            a.wait_for_selector('.isl-login .two')
            settle(a, 900)
            shot(a, 'account-4-two')
            with a.expect_navigation():
                a.locator('.isl-login .house').nth(1).click()
            ready(a)
            assert wealth(a) == other, (wealth(a), other)
            assert a.evaluate("JSON.parse(localStorage.getItem('kkokkone-home-spare-v1')).xp") == mine[0], 'the other house is kept'
            # Signing out leaves an empty house here; another family has its own.
            gate(a)
            a.click('.isl-login .more button:has-text("로그아웃")')
            with a.expect_navigation():
                a.click('.isl-login .bad')
            ready(a)
            assert wealth(a)[0] == 0 and records(a) == 0 and ask('rows')['homes'] == 1
            assert a.evaluate("Object.keys(localStorage).filter(k=>/account|spare/.test(k)).length") == 0
            grow(a, 4)
            sign_in(a, 'other@example.test')
            a.wait_for_selector('.isl-login p:has-text("계정에 저장했어요")')
            assert ask('rows') == {'users': 2, 'homes': 2, 'journal': 2}
            a.click('.isl-login .go')
            # Leaving for good: the account is gone at once and the house stays on the device.
            gate(b)
            b.click('.isl-login .more button:has-text("계정 지우기")')
            shot(b, 'account-5-erase')
            b.click('.isl-login .bad')
            b.wait_for_function("game.host.account.state==='guest'")
            assert ask('rows') == {'users': 1, 'homes': 1, 'journal': 0} and wealth(b) == other
        with play(site, 1280, 800) as a, play(site, 390, 844, True) as b:
            # Signed in before anything was built: nothing is called saved yet.
            sign_in(a, 'early@example.test')
            a.wait_for_selector('.isl-login p:has-text("이제부터 꾸미는 집")')
            a.click('.isl-login .go')
            assert ask('rows')['homes'] == 1
            # A house without a star never stands against a real one, whichever device saves first.
            grow(a, 0)
            assert sync(a) == 'ok' and ask('rows')['homes'] == 2
            real = grow(b, 6)
            sign_in(b, 'early@example.test')
            b.wait_for_selector('.isl-login p:has-text("계정에 저장했어요")')
            assert b.evaluate('game.host.account.state') == 'ok' and wealth(b) == real
            grow(a, 0)
            with a.expect_navigation():
                a.evaluate("()=>{if(game.saving)game.flush();game.host.account.turn()}")
            ready(a)
            assert wealth(a) == real, (wealth(a), real)
            # Every wish granted on one device: the album with all its photographs opens on the other.
            b.evaluate("()=>{const g=game;for(const w of __parts.wish.wishes){g.s.wish.done[w.id]=20270101;g.host.photo(w.id,{at:20270101,img:'data:image/jpeg;base64,'+w.id.padEnd(14900,'A')})}g.save()}")
            full = b.evaluate('__parts.wish.wishes.length')
            assert photos(b) == full and sync(b) == 'ok' and ask('rows')['journal'] == full, ask('rows')
            with a.expect_navigation():
                a.evaluate("()=>{game.host.account.look()}")
            ready(a)
            a.wait_for_function("n=>Object.keys(localStorage).filter(k=>k.startsWith('kkokkone-home-photo-v1:')).length===n", arg=full, timeout=30000)
            assert a.evaluate("Object.keys(game.s.wish.done).length") == full and a.evaluate("game.host.photo('p0-1').img") == b.evaluate("game.host.photo('p0-1').img")
            # A page from before editions, or one that names an older one, cannot write over this house.
            now = rpc(a, 'open_home', p_full=True)
            for more in ({}, {'p_edition': now['edition'] - 1}):
                r = rpc(a, 'save_home', p_data={'v': 1, 'xp': 1}, p_rev=now['rev'], p_device='old', **more)
                assert r['ok'] is False and r['edition'] == now['edition'] and r['rev'] == now['rev'], r
            assert rpc(a, 'open_home', p_full=True) == now, 'the house in the account is as it was'
            # And when a newer page has saved, this one sends nothing and asks to be opened again. What was built here stays here.
            data = {**now['data'], 'edition': now['edition'] + 1, 'later': ['a boat']}
            assert rpc(a, 'save_home', p_data=data, p_rev=now['rev'], p_device='new', p_edition=now['edition'] + 1)['ok']
            mine = grow(b, 2)
            b.evaluate("()=>{game.flush();game.host.account.turn()}")
            b.wait_for_selector('.isl-renew')
            shot(b, 'account-6-renew')
            assert rpc(a, 'open_home', p_full=True)['data'] == data and b.evaluate("JSON.parse(localStorage.getItem('kkokkone-home-v2')).xp") == mine[0]
    finally:
        server.kill()
    return 'account ok'


def main():
    args = sys.argv[1:]
    given = next((a for a in args if a.endswith('.html')), None)
    if not given:
        given = str(pathlib.Path(tempfile.mkdtemp()) / 'home.html')
        subprocess.run(['node', str(HERE / 'build.mjs'), '--dev', given], check=True)
    page = pathlib.Path(given).resolve().as_uri()
    what = next((a for a in args if a in ('flow', 'ending', 'wishes', 'books', 'rules', 'bank', 'fuzz', 'large', 'account', 'all')), 'all')
    only = [s for s in SIZES if f'{s[0]}x{s[1]}' in args]
    start = time.time()
    if what in ('flow', 'all'):
        print(flow(page))
    if what in ('ending', 'all'):
        print(ending(page))
    if what in ('wishes', 'all'):
        print(wishes(page))
    if what in ('books', 'all'):
        print(books(page))
    if what in ('account', 'all'):
        print(account(page))
    if what in ('large', 'all'):
        print(large(page))
        print(fuzz(page, 1, True))
    if what in ('rules', 'all'):
        print(rules(page))
    if what in ('bank', 'all'):
        # Every question at every size takes minutes in one browser, so three browsers share the ages and sizes.
        jobs = [(size, ages) for size in only or SIZES for ages in ((6, 9), (7, 10), (8,))]
        with concurrent.futures.ThreadPoolExecutor(3) as pool:
            for line in pool.map(lambda job: bank(page, *job[0], job[1]), jobs):
                print(line, flush=True)
    if what in ('fuzz', 'all'):
        seeds = [int(a) for a in args if a.isdigit()] or [1]
        for seed in seeds:
            print(fuzz(page, seed))
    print(f'{time.time() - start:.0f}s')


if __name__ == '__main__':
    code = 0
    try:
        main()
    except BaseException:
        traceback.print_exc()
        code = 1
    sys.stdout.flush()
    sys.stderr.flush()
    os._exit(code)
