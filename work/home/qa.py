"""Checks for the home game. Usage: python work/home/qa.py [flow|ending|large|rules|bank|fuzz|account|all] [game.html] [--webkit] [--soft] [--shots DIR]

flow  opens a fresh home and plays it: rooms, walls, paper, furniture, study, gift, levels, the island, saving
ending goes from the study to the island, collects the last gift and the last neighbour, and holds the party
account signs two devices in to one account on a test server (npm ci in work/home/server first) and passes one house between them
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


BANK = """async ages=>{const S=game.study,s=S.s,out=[],B=window.__bank;let n=0;const look=tag=>{n++;const c=S.hold.querySelector('.isl-q'),q=S.now.q,R=c.getBoundingClientRect(),e=[];if(c.scrollHeight>c.clientHeight+2)e.push('scroll '+(c.scrollHeight-c.clientHeight));if(R.bottom>innerHeight+1||R.top<0)e.push('outside');const ps=[...c.querySelectorAll('.isl-pick')];if(!ps.some(p=>p.dataset.k===q.answer))e.push('answer missing');if(new Set(ps.map(p=>p.dataset.k)).size!==ps.length)e.push('same choice twice');for(const p of ps)if(p.clientWidth&&p.scrollWidth>p.clientWidth+1)e.push('wide '+p.dataset.k);if(e.length)out.push(tag+' '+e.join(', '))};
for(const age of ages){s.age=age;const b=S.band;for(let j=0;j<3;j++){s.sub=j;const id=b+'-'+j;for(let i=0;i<B.LEARNING[b][j].length;i++){delete s.practice[id];s.at[id]=i;S.ask();look(id+'-'+i);s.practice[id]={base:i,check:null,seen:[],misses:['x']};S.ask();look(id+'-'+i+' solved')}for(let i=0;i<B.checkBank[b][j].length;i++){s.practice[id]={base:0,check:i,seen:[i],misses:[],choices:null};S.ask();look(id+'-again-'+i)}delete s.practice[id]}await new Promise(r=>setTimeout(r,10))}return {n,out}}"""


SIZES = ((1280, 800, False), (390, 844, True), (360, 640, True))


def bank(page, w=1280, h=800, touch=False, ages=(6, 7, 8, 9, 10)):
    with play(page, w, h, touch, '?debug&tier=0') as pg:
        pg.evaluate('game.s.study.age=6;game.openStudy()')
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


FUZZ = """async ([seed,large])=>{let q=seed*7919;const R=()=>{q=(q*1103515245+12345)&0x7fffffff;return q/0x7fffffff};Element.prototype.setPointerCapture=()=>{};Element.prototype.releasePointerCapture=()=>{};const g=game;g.s.xp=60;g.s.level=99;g.s.study.gifts=15;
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


def ending(page):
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
        pg.wait_for_function("JSON.parse(localStorage.getItem('kkokkone-home-v2')).seen.feast")
        pg.reload()
        ready(pg)
        settle(pg, 3000)
        assert not pg.evaluate("!!game.revealing||!!document.querySelector('.isl-finale')"), 'the party is held once'
        pg.click('.isl-level')
        pg.click('.isl-ladder button:has-text("잔치 다시")')
        pg.wait_for_function('game.revealing?.feast', timeout=60000)
    return 'ending ok'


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
    what = next((a for a in args if a in ('flow', 'ending', 'rules', 'bank', 'fuzz', 'large', 'account', 'all')), 'all')
    only = [s for s in SIZES if f'{s[0]}x{s[1]}' in args]
    start = time.time()
    if what in ('flow', 'all'):
        print(flow(page))
    if what in ('ending', 'all'):
        print(ending(page))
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
