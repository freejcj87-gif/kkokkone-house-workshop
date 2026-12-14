"""Exercise the actual garden canvas, rail geometry, dog gait and reload using Chromium."""
import argparse
from datetime import datetime, timedelta, timezone
from io import BytesIO
from math import dist
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
cli = argparse.ArgumentParser()
cli.add_argument('game',type=Path,nargs='?',default=ROOT/'outputs/첫-집-체험-2026-12-08.html')
cli.add_argument('--demo',type=Path,help='Save two consecutive excerpts captured from the live garden canvas')
args = cli.parse_args()


def click(page,id):
    button=page.locator('#'+id)
    assert button.is_visible() and button.is_enabled(),id
    button.evaluate('b=>b.click()')


def panel(page,tab):
    click(page,'garden-open')
    click(page,'garden-tab-'+tab)


def observe(page):
    page.evaluate("""()=>{
      const srcs=new Map(Object.entries(GARDEN_MOTION).map(([key,m])=>[m.src,key])), known=new WeakMap();
      const draw=CanvasRenderingContext2D.prototype.drawImage;
      window.motionSamples={};
      // Observe the instanced engine and carriage in the WebGL editor as well
      // as the sprite atlas on devices where WebGL is disabled.
      if(window.WebGL2RenderingContext){
        const gl=WebGL2RenderingContext.prototype,upload=gl.bufferData;
        let vehicle=0;
        gl.bufferData=function(target,data,usage){
          if(usage===this.STREAM_DRAW&&data?.length===10){
            const id=vehicle++%2?'rail-carriage':'rail-engine';
            const program=this.getParameter(this.CURRENT_PROGRAM);
            const basis=name=>this.getUniform(program,this.getUniformLocation(program,name))[0];
            const yaw=Math.atan2(data[5],data[4])+Math.atan2(basis('basisZ'),basis('basisX'))-Math.PI/4;
            const p=Studio.point(data[0],data[2],1);
            (motionSamples[id]??=[]).push({angle:(Math.round(yaw*24/Math.PI)+96)%48,pose:0,
              screenX:p.x,screenY:p.y,t:performance.now()});
          }
          return upload.apply(this,arguments);
        };
      }
      CanvasRenderingContext2D.prototype.drawImage=function(im,...args){
        if(this.canvas.id==='lot-canvas'&&args.length===8){
          for(const p of im.liveFrame||[])if(p.type==='dog'){
            const id='pet-dog-'+p.breed,at=Studio.point(p.x,p.z,1);
            (motionSamples[id]??=[]).push({action:p.action,phase:p.phase,angle:p.heading,
              screenX:at.x,screenY:at.y,t:performance.now(),mesh:true});
          }
          if(!known.has(im))known.set(im,srcs.get(im.src));
          const id=known.get(im);
          if(id){
            const [sx,sy,w,h,dx,dy,dw,dh]=args,m=GARDEN_MOTION[id];
            const i=sx/w+sy/h*m.columns;
            (motionSamples[id]??=[]).push({angle:i%m.directions,pose:Math.floor(i/m.directions),
              screenX:dx+m.anchor[0]*dw/w,screenY:dy+m.anchor[1]*dh/h,t:performance.now()});
          }
        }
        return draw.apply(this,[im,...args]);
      };
    }""")


def crop(page,x,z,span):
    rect=page.evaluate("""([x,z,span])=>{
      const board=document.getElementById('lot-canvas'),c=Studio.point(x,z),e=Studio.point(x+1,z);
      const unit=2*(e.x-c.x),bounds=board.getBoundingClientRect();
      const w=Math.min(board.clientWidth,board.clientHeight/.64,unit*span),h=w*.64;
      const sx=Math.max(0,Math.min(board.clientWidth-w,c.x-w/2));
      const sy=Math.max(0,Math.min(board.clientHeight-h,c.y-h*.56));
      return {x:Math.round(bounds.x+sx),y:Math.round(bounds.y+sy),width:Math.round(w),height:Math.round(h)};
    }""",[x,z,span])
    screenshot=page.screenshot(clip=rect)
    return Image.open(BytesIO(screenshot)).convert('RGB').resize((496,318),Image.Resampling.LANCZOS)


def run(browser):
    context=browser.new_context(viewport={'width':1050,'height':800},offline=True,locale='ko-KR')
    page=context.new_page();errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    # Install the virtual clock before the game can queue a native animation
    # frame. Otherwise the pending first frame blocks simulated train updates.
    t=datetime(2026,12,12,1,tzinfo=timezone.utc)
    page.clock.install(time=t)
    page.clock.pause_at(t+timedelta(seconds=3))
    page.goto(args.game.resolve().as_uri());page.locator('[data-age="8"]').click()
    page.clock.run_for(80)
    observe(page)
    panel(page,'train');click(page,'garden-install-loop')
    result=page.evaluate("""()=>{
      const r=GardenLife.findRoutes(s.studio.pieces).cycles[0];
      let gapMin=Infinity,gapMax=0,turn=0,last=null;
      for(let d=0;d<r.length+.01;d+=.01){
        const [a,b]=GardenLife.consist(r,d);
        const gap=Math.hypot(a.x-.345*a.dx-b.x-.345*b.dx,a.z-.345*a.dz-b.z-.345*b.dz);
        gapMin=Math.min(gapMin,gap);gapMax=Math.max(gapMax,gap);
        if(last!==null)turn=Math.max(turn,Math.abs(Math.atan2(Math.sin(a.heading-last),Math.cos(a.heading-last))));
        last=a.heading;
      }
      const coords=r.segments.map(q=>q.p);
      const center=['x','z'].map(k=>(Math.min(...coords.map(p=>p[k]))+Math.max(...coords.map(p=>p[k])))/2);
      return {gapMin,gapMax,turn,center};
    }""")
    assert .045<result['gapMin']<result['gapMax']<.115,result
    assert result['turn']<.022,result
    print('RAIL geometry',result,flush=True)
    click(page,'garden-train-toggle')
    page.clock.run_for(240);d1=page.evaluate('s.studio.gardenLife.train.distance')
    page.clock.run_for(240);d2=page.evaluate('s.studio.gardenLife.train.distance')
    assert .007<d1<.065 and d2-d1>d1*1.5,(d1,d2)
    frames=[]
    for i in range(46):
        page.clock.run_for(80)
        if args.demo:frames.append(crop(page,*result['center'],3.85))
    assert page.evaluate("new Set(motionSamples['rail-engine'].map(q=>q.angle)).size>=12")
    panel(page,'train');click(page,'garden-train-toggle')
    d=page.evaluate('s.studio.gardenLife.train.distance')
    page.clock.run_for(240);coast=page.evaluate('s.studio.gardenLife.train.distance')-d
    page.clock.run_for(900);park=page.evaluate('s.studio.gardenLife.train.distance')
    page.clock.run_for(400)
    assert .08<coast<.25 and page.evaluate('s.studio.gardenLife.train.distance')==park,(d,coast,park)
    panel(page,'puppy');page.locator('#garden-dog-name').fill('도리');click(page,'garden-adopt')
    page.clock.run_for(200)
    start=page.evaluate("['x','z'].map(k=>s.studio.gardenLife.dog[k])")
    panel(page,'puppy');click(page,'garden-care-ball')
    end=page.evaluate("['x','z'].map(k=>s.studio.gardenLife.dog[k])")
    assert dist(start,end)>=1,(start,end)
    center=[(a+b)/2 for a,b in zip(start,end)]
    for i in range(33):
        page.clock.run_for(80)
        if args.demo:frames.append(crop(page,*center,max(2.8,dist(start,end)*.7+1.35)))
    gait=page.evaluate("""Array.from(new Set(motionSamples['pet-dog-corgi'].map(q=>
      q.mesh ? (q.action==='walk'?1+Math.floor(8*(q.phase%1)):0) : q.pose).filter(n=>n>=1&&n<=8)))""")
    assert len(gait)>=7,gait
    for action in ('pet','feed','walk','paw'):
        panel(page,'puppy');click(page,'garden-care-'+action);page.clock.run_for(3500 if action=='walk' else 1200)
    assert page.evaluate("""['feed','paw','pet'].every(action=>{
      const [s,n]=GARDEN_MOTION['pet-dog-corgi'].poses[action];
      return new Set(motionSamples['pet-dog-corgi'].filter(q=>q.mesh?q.action===action:q.pose>=s&&q.pose<s+n)
        .map(q=>q.mesh?Math.floor((q.phase%1)*n):q.pose)).size>=4;
    })""")
    dog=page.evaluate('s.studio.gardenLife.dog')
    page.reload();click(page,'resume-game');page.clock.run_for(90)
    after=page.evaluate('s.studio.gardenLife')
    assert after['dog']['name']=='도리' and after['dog']['care']==dog['care']
    assert abs(park-after['train']['distance'])<.01,(park,after)
    page.emulate_media(reduced_motion='reduce')
    observe(page);panel(page,'puppy');click(page,'garden-care-walk');page.clock.run_for(400)
    assert page.evaluate("motionSamples['pet-dog-corgi'].every(q=>q.mesh?q.action==='idle':q.pose===0)")
    click(page,'tower-overview');page.clock.run_for(100)
    direction=page.evaluate("motionSamples['rail-engine'].at(-1).angle")
    for quarter in range(1,5):
        click(page,'orbit-view');page.clock.run_for(100)
        assert page.evaluate("motionSamples['rail-engine'].at(-1).angle")==(direction-12*quarter)%48
    print('ORBIT engine and camera turn through all four sides',flush=True)
    assert not errors,errors
    print(f'ACTUAL CANVAS acceleration {d1:.3f}, {d2-d1:.3f}; brake {coast:.3f}; {len(gait)}/8 gait frames, care, reload and reduced motion passed',flush=True)
    if args.demo:
        args.demo.parent.mkdir(parents=True,exist_ok=True)
        frames[0].save(args.demo,'WEBP',save_all=True,append_images=frames[1:],duration=80,loop=0,quality=88,method=4)
        with Image.open(args.demo) as clip:
            assert clip.is_animated and clip.n_frames>=60 and clip.size==(496,318)
        print(f'CAPTURE {args.demo} ({args.demo.stat().st_size:,} bytes)',flush=True)
    context.close()


with sync_playwright() as p:
    shells=sorted((Path.home()/'AppData/Local/ms-playwright').glob('chromium_headless_shell-*/**/chrome-headless-shell.exe'))
    browser=p.chromium.launch(executable_path=str(shells[-1]) if shells else None)
    run(browser);browser.close()
