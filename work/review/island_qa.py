"""Play 꼬꼬 섬 with real mouse, touch and keyboard input: build, dig, plant, walk, pay and come home."""
import argparse
import json
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

WAIT=30000
STORE='kkokkone-house-workshop-free-build-v1'
PROJECT="""([x,z])=>{const w=KkokkoFerry.game.world,v=w.camera.position.clone().set(x,Math.max(0,w.field.goal(x,z)),z).project(w.camera),r=KkokkoFerry.game.ui.canvas.getBoundingClientRect();
 return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]}"""

def address(game):
    return game if game.startswith(('http://','https://')) else Path(game).resolve().as_uri()

def stock(page):
    return page.evaluate("['wood','clay','stone'].map(k=>s.stock[k])")

def count(page,what):
    return page.evaluate("k=>KkokkoFerry.game.s[k].length",what)

def look(page,x=0,z=2,dist=46):
    """Set the camera down at once so slow software GPUs aim at the same place."""
    page.evaluate("([x,z,dist])=>{const w=KkokkoFerry.game.world;Object.assign(w.want,{x,z,y:0,yaw:.3,pitch:.85,dist});Object.assign(w.view,w.want);w.aim(0)}",[x,z,dist])
    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')

def drag(page,points,steps=6):
    at=[page.evaluate(PROJECT,list(p)) for p in points]
    page.mouse.move(*at[0]);page.mouse.down()
    for p in at[1:]:page.mouse.move(*p,steps=steps)
    page.mouse.up()

def tool(page,name):
    page.locator('.isl-tool',has_text=name).click()

def choose(page,name):
    page.locator('.isl-tray .isl-opt',has_text=name).click()

def shot(page,out,name):
    if out:
        out.mkdir(parents=True,exist_ok=True)
        page.wait_for_timeout(1400);page.screenshot(path=out/f'{name}.png')

def pictures(page):
    """Open every tool. A picture that fails to draw only leaves a warning, so look for buttons without one."""
    empty=page.evaluate("""async()=>{const tools=[...document.querySelectorAll('.isl-tool')],empty=new Set(),frame=()=>new Promise(r=>requestAnimationFrame(r));
     for(const look of [false,true])for(const b of tools){b.click();while(KkokkoFerry.game.thumbs.queue.length)await frame();
      if(look)for(const o of document.querySelectorAll('.isl-tool,.isl-tray .isl-opt')){const i=o.querySelector('i');if(i&&!i.style.backgroundImage)empty.add(o.textContent)}}
     tools[0].click();return [...empty]}""")
    assert not empty,('Buttons without a picture',empty)

def sharp(page):
    """Feed made-up frame times: a hitch or a power-saving phone keeps the picture, a slow device gets a light one and gets the sharp one back."""
    r=page.evaluate("""async()=>{const g=KkokkoFerry.game,w=g.world,real=Object.getPrototypeOf(g).pace.bind(g),old=g.pace,was=[w.scale||1,!!w.calm],run=(gap,n)=>{for(let i=0;i<n;i++)real(gap);return +(w.scale||1).toFixed(2)};
 g.pace=()=>{};g.lighten(1);Object.assign(g,{slow:.016,age:0,crawl:0,tries:0,raised:false});const r={quick:run(.016,200)};real(.34);r.hitch=run(.016,300);r.saving=run(.0334,900);r.slow=run(.05,900);r.back=run(.016,2400);
 r.crawl=run(.7,6);r.calm=w.calm;r.after=run(.016,2400);r.calmAfter=w.calm;run(.05,900);for(let i=0;i<4;i++){run(.016,340);run(.05,340)}r.steady=run(.016,3000);
 Object.assign(g,{slow:.016,age:0,crawl:0,tries:0,raised:false});w.calm=was[1];g.lighten(was[0]);g.pace=old;return r}""")
    assert r.pop('steady')<1,'A device that keeps failing must settle on the light picture'
    assert r=={'quick':1,'hitch':1,'saving':1,'slow':.5,'back':1,'crawl':.5,'calm':True,'after':1,'calmAfter':False},r

def arrive(page):
    page.wait_for_function("window.KkokkoIsland&&KkokkoFerry.game?.open&&KkokkoFerry.game.ui.wait.hidden",timeout=90000)
    # Chrome without a graphics card needs a second for each 3D picture. Keep the game at full pace and draw small pictures now and then.
    page.evaluate("()=>{const g=KkokkoFerry.game;if(g.tier)return;const draw=g.render.bind(g);let n=0;g.render=dt=>{if(n++%6===0)draw(dt)};g.pace=()=>{};g.world.calm=true;g.lighten(.3)}")

def start(ctx,game,errors):
    ctx.set_default_timeout(WAIT);page=ctx.new_page()
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    page.goto(address(game),wait_until='load')
    page.locator('[data-age="7"]').click()
    return page

def play(browser,game,out):
    errors=[]
    with browser.new_context(viewport={'width':1100,'height':720},locale='ko-KR') as ctx:
        page=start(ctx,game,errors)
        assert page.evaluate("typeof window.KkokkoIsland")=='undefined','The island must not load before it is visited'
        page.locator('#island-visit').click();arrive(page)
        assert page.locator('#app-shell').is_hidden() and page.url.endswith('#island')
        assert page.evaluate("LivingModels.ready&&KkokkoFerry.game.renderer.info.render.triangles>0")
        shot(page,out,'01-shore')

        pictures(page)
        sharp(page)

        # Three houses are a welcome gift. The fourth one is paid for with the material bag.
        first=stock(page);look(page)
        tool(page,'섬 넓히기');drag(page,[(9,3),(15,3),(19,8)]);drag(page,[(-8,4),(-14,5),(-16,10)])
        assert page.evaluate("KkokkoFerry.game.world.field.goal(15,4)>0"),'Dragging into the sea did not grow the island'
        look(page,1,3,58)
        for n,(name,a,b) in enumerate([('기와집',(8,4),(12,8)),('버섯집',(16,5),(18,8)),('바닷가집',(-11,5),(-7,9))],1):
            tool(page,'집');choose(page,name);drag(page,[a,b])
            page.wait_for_function("n=>KkokkoFerry.game.s.houses.length===n+1",arg=n)
            page.locator('.isl-act',has_text='다 됐어').click()
        assert stock(page)==first and page.evaluate("KkokkoFerry.game.s.gift")==0
        tool(page,'집');assert page.locator('.isl-tray em img').count()==3,'The price must show real materials'
        choose(page,'돌성');drag(page,[(-15,9),(-13,12)])
        page.wait_for_function("KkokkoFerry.game.s.houses.length===5")
        assert stock(page)==[first[0]-2,first[1]-1,first[2]-1]

        # Editing: a floor costs materials, a new look is free, undo and removal give everything back.
        page.get_by_role('button',name='한 층 올리기').click()
        assert stock(page)==[first[0]-3,first[1]-2,first[2]-1]
        page.locator('.isl-edit .isl-opt',has_text='과자집').click();page.get_by_role('button',name='색 2').click()
        assert page.evaluate("(h=>[h.style,h.hue,h.f].join())(KkokkoFerry.game.s.houses.at(-1))")=='candy,1,2'
        assert stock(page)==[first[0]-3,first[1]-2,first[2]-1]
        shot(page,out,'02-edit')
        page.keyboard.press('Control+z');page.keyboard.press('Control+z');page.keyboard.press('Control+z')
        assert page.evaluate("KkokkoFerry.game.s.houses.at(-1).f")==1 and stock(page)[0]==first[0]-2
        page.locator('.isl-act',has_text='치우기').click()
        assert stock(page)==first and count(page,'houses')==4
        page.keyboard.press('Control+z');assert count(page,'houses')==5 and stock(page)[0]==first[0]-2

        # A river, then a road over it: the bridge appears by itself.
        look(page,2,8,50)
        tool(page,'강');drag(page,[(2.6,3),(4.2,6),(6,9)])
        tool(page,'길');choose(page,'돌길');drag(page,[(1.2,7.8),(4.2,6),(7,4.3)])
        page.wait_for_function("[...KkokkoFerry.game.world.spans.values()].some(b=>!b.pier)")
        plants=count(page,'plants');tool(page,'나무·꽃');drag(page,[(-1,4),(-4,3),(-5,5)],14)
        assert count(page,'plants')>plants
        things=count(page,'props');tool(page,'꾸미기');drag(page,[(-1.5,9),(-1.5,9)]);assert count(page,'props')==things+1
        friends=count(page,'animals');tool(page,'동물');drag(page,[(-3,7),(-3,7)]);assert count(page,'animals')==friends+1
        gone=count(page,'plants');tool(page,'지우개');drag(page,[(-1,4),(-4,3),(-5,5)],10);assert count(page,'plants')<gone
        shot(page,out,'03-river')
        page.get_by_role('button',name='겨울',exact=True).click()
        dial=page.locator('.isl-dial').bounding_box();page.mouse.click(dial['x']+dial['width']/2+4,dial['y']+dial['height']*.94)
        page.wait_for_function("KkokkoFerry.game.world.weather.night>.6||KkokkoFerry.game.world.weather.u?.uNight>.6||KkokkoFerry.game.s.hour>19||KkokkoFerry.game.s.hour<5")
        look(page,1,3,56);shot(page,out,'04-winter-night')

        # Walk to the front door, go in and come back out.
        page.locator('.isl-walk').click();page.wait_for_function("KkokkoFerry.game.player?.on")
        p0=page.evaluate("[KkokkoFerry.game.player.p.x,KkokkoFerry.game.player.p.z]")
        page.keyboard.down('KeyS');page.wait_for_timeout(1500);page.keyboard.up('KeyS')
        p1=page.evaluate("[KkokkoFerry.game.player.p.x,KkokkoFerry.game.player.p.z]")
        assert abs(p1[0]-p0[0])+abs(p1[1]-p0[1])>.15,'The keyboard did not walk'
        shot(page,out,'05-walk')
        # A child who presses the way out while the curtain is still closed gets out too.
        page.evaluate("async()=>{const g=KkokkoFerry.game;g.enter(g.s.houses[0].id);while(!g.room)await new Promise(r=>setTimeout(r,5));document.querySelector('.isl-top button').click()}")
        page.wait_for_function("!KkokkoFerry.game.room&&KkokkoFerry.game.player.on&&!KkokkoFerry.game.veiled",timeout=30000)
        page.evaluate("()=>{const g=KkokkoFerry.game;g.enter(g.s.houses[0].id)}")
        page.wait_for_function("!!KkokkoFerry.game.room",timeout=30000);shot(page,out,'06-inside')
        page.locator('.isl-top button').first.click();page.wait_for_function("!KkokkoFerry.game.room&&KkokkoFerry.game.player.on",timeout=30000)
        page.locator('.isl-top button').first.click();page.wait_for_function("!KkokkoFerry.game.player.on")

        # With an empty bag the island points to the study room.
        page.evaluate("()=>{s.stock.wood=0;KkokkoFerry.game.setTool('house')}");look(page,1,3,58)
        homes=count(page,'houses');drag(page,[(10,-3),(11,-2)])
        toast=page.locator('.isl-toast');toast.get_by_text('나무 2개').wait_for()
        assert count(page,'houses')==homes and page.evaluate("s.stock.wood")==0
        # The notice drops in and leaves by itself after eight seconds: let it land, then press its button at once.
        at=toast.evaluate("""async t=>{await Promise.all(t.getAnimations().map(a=>a.finished));const r=[...t.querySelectorAll('button')].find(b=>b.textContent==='공부방에서 모으기').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}""")
        page.mouse.click(*at)
        page.locator('#return-home').wait_for();assert page.locator('.isl').count()==0 and page.evaluate("s.mode")=='gather'
        assert page.evaluate("document.body.classList.contains('studying')") and '#island' not in page.url
        page.locator('#return-home').click();assert page.locator('#island-visit').is_visible()

        # The island is part of the same save and survives a reload.
        saved=json.loads(page.evaluate("k=>localStorage.getItem(k)",STORE))['island']
        assert len(saved['houses'])==homes and saved['season']==3
        page.goto(address(game)+'#island');page.reload(wait_until='load');arrive(page)
        assert count(page,'houses')==homes and page.evaluate("KkokkoFerry.game.world.spans.size")>=1
        page.locator('.isl-top button').first.click();page.locator('#island-visit').wait_for()
        assert page.evaluate("document.activeElement.id")=='island-visit'
        assert not errors,errors
    print('desktop play: build, pay, refund, dig, bridge, plant, night, walk, home, study and reload passed')

def touch(browser,game,out):
    errors=[]
    for w,h,name in [(375,667,'phone'),(820,1180,'tablet'),(740,360,'phone-wide')]:
        with browser.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='ko-KR',reduced_motion='reduce') as ctx:
            page=start(ctx,game,errors)
            page.locator('#island-visit').tap();arrive(page)
            shot(page,out,'touch-'+name)
            tool(page,'집');at=next(p for p in (page.evaluate(PROJECT,q) for q in ([4.5,5],[4.5,-1],[-7,-3],[8,-4])) if page.evaluate("p=>document.elementFromPoint(...p)?.className",p)=='isl-view')
            boxes=page.evaluate("""()=>[...document.querySelectorAll('.isl button')].filter(b=>b.offsetParent&&!b.closest('.isl-tray,.isl-dock')).map(b=>[b.ariaLabel||b.textContent,b.getBoundingClientRect()]).filter(([,r])=>r.width&&(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1||r.height<38)).map(([n])=>n)""")
            assert not boxes,(name,'Buttons outside the screen or too small',boxes)
            page.touchscreen.tap(*at);page.wait_for_function("KkokkoFerry.game.s.houses.length===2")
            page.locator('.isl-edit').wait_for();shot(page,out,'touch-'+name+'-edit')
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            page.locator('.isl-act',has_text='다 됐어').tap();page.locator('.isl-walk').tap()
            page.wait_for_function("KkokkoFerry.game.player?.on");shot(page,out,'touch-'+name+'-walk')
            assert not errors,errors
    print('phone, tablet and wide phone: every control fits and one tap builds a house')

def refused(browser,game):
    """Without WebGL2 the child gets a kind way back and the workshop keeps working."""
    with browser.new_context(viewport={'width':900,'height':640},locale='ko-KR') as ctx:
        ctx.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return /webgl/.test(k)?null:get.call(this,k,...a)}""")
        page=start(ctx,game,[]);page.locator('#island-visit').click()
        page.get_by_role('button',name='집공방으로').click()
        assert page.locator('#app-shell').is_visible() and page.locator('.ferry,.isl').count()==0
        assert page.evaluate("s.island===undefined")
        # Starting over clears the island along with the plot, as the dialog says.
        page.evaluate("()=>{s.island={v:1};save()}")
        page.locator('#settings-open').click();page.locator('#restart').click();page.get_by_text('꼬꼬 섬을 지우고').wait_for()
        page.get_by_role('button',name='새로 짓기').click();page.wait_for_function("s.island===undefined")
    print('no WebGL2: returns to the workshop; restart clears the island')

if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('game');cli.add_argument('--shots',type=Path);cli.add_argument('--gpu',action='store_true',help='Use the real graphics card')
    cli.add_argument('--browser',choices=['chrome','webkit'],default='chrome')
    cli.add_argument('--only',choices=['play','touch','refused'])
    args=cli.parse_args()
    if args.gpu:WAIT=9000
    began=time.time()
    with sync_playwright() as pw:
        browser=pw.webkit.launch() if args.browser=='webkit' else pw.chromium.launch(channel='chrome',args=['--use-angle=d3d11','--ignore-gpu-blocklist'] if args.gpu else ['--enable-unsafe-swiftshader','--disable-gpu'])
        if args.only in (None,'play'):play(browser,args.game,args.shots)
        if args.only in (None,'touch'):touch(browser,args.game,args.shots)
        if args.only in (None,'refused'):refused(browser,args.game)
        browser.close()
    print(f'{time.time()-began:.0f}s')
