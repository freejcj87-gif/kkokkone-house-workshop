"""Exercise real placement meshes, rail clearance, orbit and grade-school sized touch controls."""
from pathlib import Path
import argparse
import json
import struct
from playwright.sync_api import sync_playwright
from garden_landscape_qa import camera, after_frames, address
ROOT=Path(__file__).resolve().parents[2]
COVER=ROOT/'outputs'
PROOF=ROOT/'work/review/mesh-views'
FIXTURE="""()=>{
 const pieces=[],add=(kind,x,z,r=0,level=1)=>pieces.push({uid:pieces.length+1,kind,x,z,r,level});
 for(let x=0;x<8;x++)for(let z=0;z<6;z++){
  add('floor-oak',x,z);
  if(!z)add(x===0?'manor-bakery':x===7?'manor-glass':x===3?'wall-window':'wall-brick',x,z,0);
  if(x===7)add('wall-brick',x,z,1);
  if(z===5)add(x===2?'wall-door':'wall-brick',x,z,2);
  if(!x)add(z===2||z===4?'wall-window':'wall-brick',x,z,3);
 }
 add('bed-quilt',4,1);add('bookshelf',3,0);add('lamp-shade',3,1);add('rug-woven',3,1);
 add('sofa-mint',1,4);add('table-round',1,5);add('star-lantern',7,0);
 add('garden-bench',0,7);add('garden-bridge',8,6);add('manor-gate',8,8);add('greenhouse',10,6);
 add('tree-apple',11,9);add('pond-koi',9,6);add('tree-apple',0,9);
 for(const [x,z,r] of [[4,8,3],[6,8,2],[6,10,1],[4,10,0]])add('rail-curve',x,z,r);
 for(const [x,z,r] of [[5,8,1],[5,10,1],[4,9,0],[6,9,0]])add('rail-straight',x,z,r);
 s.studio.pieces=pieces;s.studio.nextId=pieces.length+1;
 s.studio.gardenLife={train:{running:false,distance:.5,anchor:0},dog:null,fishFeeds:0};
 Studio.view.mode='inspect';Studio.view.selected=null;Studio.view.frontOpen=false;Studio.view.roofs=true;
 render();return pieces.length
}"""
def check_stock_clearance(page,doc,data):
    def footprint(name):
        prim=next(m for m in doc['meshes'] if m['name']==name)['primitives'][0]
        a=doc['accessors'][prim['attributes']['POSITION']]
        start=doc['bufferViews'][a['bufferView']]['byteOffset']
        vertices=struct.iter_unpack('<fff',data[start:start+a['count']*12])
        return list(set((round(x,5),round(z,5)) for x,y,z in vertices))
    gap=page.evaluate("""shapes=>{
      const route=GardenLife.findRoutes(s.studio.pieces).cycles[0];
      let minimum=Infinity;
      for(let d=0;d<route.length;d+=.01){
        const [a,b]=GardenLife.consist(route,d);
        const dx=a.x-b.x,dz=a.z-b.z,length=Math.hypot(dx,dz);
        function extent(body,points,sign){
          const across=sign*(dx*body.dz-dz*body.dx)/length;
          const along=sign*(dx*body.dx+dz*body.dz)/length;
          let far=0;
          for(const [x,z] of points)far=Math.max(far,x*across+z*along);
          return far;
        }
        minimum=Math.min(minimum,length-extent(a,shapes[0],-1)-extent(b,shapes[1],1));
      }
      return minimum;
    }""",[footprint('rail-engine'),footprint('rail-carriage')])
    print('smallest coach clearance',round(gap,5),flush=True)
    assert gap>0,gap

def sample(browser,url,photos,touch):
    size={'width':390,'height':844} if touch else {'width':1440,'height':900}
    ctx=browser.new_context(viewport=size,locale='ko-KR',has_touch=touch,reduced_motion='reduce')
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(address(url)+'?house=show#3d',wait_until='load')
    p.wait_for_function("document.querySelector('#orbit-room canvas')?.dataset.angle",timeout=55000)
    after_frames(p)
    canvas=p.locator('#orbit-room canvas')
    count=int(canvas.get_attribute('data-mesh-parts'))
    assert count>500 and p.locator('#orbit-room select').input_value()=='all',count
    assert p.locator('#orbit-room select option').count()==11
    assert p.locator('#orbit-room [data-act=ride]').is_visible()
    if touch:
        cdp=ctx.new_cdp_session(p)
        def fingers(kind,*points):
            cdp.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[
                dict(x=x,y=y,id=i) for i,(x,y) in enumerate(points)]))
        fingers('touchStart',(138,421),(252,421))
        fingers('touchMove',(101,425),(289,425))
        fingers('touchEnd')
        p.wait_for_function("Number(document.querySelector('#orbit-room canvas').dataset.zoom)>1.4")
        p.locator('#orbit-room [data-act=reset]').tap()
        after_frames(p)
    if photos:
        PROOF.mkdir(parents=True,exist_ok=True)
        p.locator('#orbit-room').screenshot(path=PROOF/('showcase-phone.png' if touch else 'showcase.png'))
    p.locator('#orbit-room [data-act=close]').click()
    p.locator('#orbit-room').wait_for(state='hidden')
    with (COVER/'assets/landscape/house-kit.glb').open('rb') as src:
        src.seek(12)
        length=int.from_bytes(src.read(4),'little')
        src.read(4)
        doc=json.loads(src.read(length))
        names={m['name'] for m in doc['meshes']}
        src.read(8)
        if not touch:check_stock_clearance(p,doc,src.read())
    static=p.evaluate("Object.entries(Studio.parts).filter(([,q])=>!q.model).map(([k])=>k)")
    missing=set(static)-names-{'legacy-house','legacy-walls','legacy-floor'}
    assert not missing,missing
    assert not errors,errors[:2]
    print('PASS 10 floors, direct 3D link,',count,'placements,',len(static),'static catalogue entries',flush=True)
    ctx.close()

def check(browser,url,mode,photos,touch=False):
    size={'width':390,'height':844} if touch else {'width':1536,'height':1000}
    ctx=browser.new_context(viewport=size,locale="ko-KR",reduced_motion="reduce",has_touch=touch)
    if mode=='off':
        ctx.add_init_script("""{const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){
          return k==='webgl2'?null:orig.call(this,k,...a)}}""")
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e: (print(str(e)[:180],flush=True),errors.append(str(e))) if not errors else None)
    p.on('console',lambda m: print(m.text[:400],flush=True) if m.type in ('error','warning') and 'GPU stall' not in m.text else None)
    p.goto(address(url)+'?house=show#garden',wait_until='load')
    def shot(name,sel='#lot-canvas'):
        if photos:
            PROOF.mkdir(parents=True,exist_ok=True)
            p.locator(sel).screenshot(path=PROOF/(mode+('-touch' if touch else '')+'-'+name+'.png'),animations='disabled')
    p.wait_for_function("document.querySelector('#world-landscape').dataset.landscapeReady==='true'",timeout=45000)
    if mode=='on':
        p.wait_for_function("document.querySelector('#world-landscape').dataset.houseRenderer==='mesh'",timeout=30000)
    print('ready',p.locator('#world-landscape').evaluate('c=>({...c.dataset})'),flush=True)
    if mode=='on' and not touch:
        p.locator('#floor-select').select_option('4')
        after_frames(p);shot('floor4')
        p.locator('#floor-select').select_option('1')
        after_frames(p)
    n=p.evaluate(FIXTURE);after_frames(p)
    camera(p,4.9,5.2,37 if touch else 87);after_frames(p)
    print('layout',p.locator('#world-landscape').evaluate('c=>({...c.dataset})'),flush=True)
    assert p.evaluate("GardenLife.findRoutes(s.studio.pieces).cycles.length")==1
    shot('house')
    if mode=='on':
        assert int(p.locator('#world-landscape').get_attribute('data-mesh-parts'))==n
        before=p.evaluate('JSON.stringify(s.studio.pieces)')
        p.locator('#house-orbit').click()
        p.wait_for_function("document.querySelector('#orbit-room canvas')?.dataset.angle")
        canvas=p.locator('#orbit-room canvas')
        box=canvas.bounding_box()
        if touch:
            assert p.locator('#orbit-room').evaluate("d=>d.scrollWidth<=d.clientWidth+1")
            p.locator('#orbit-room [data-act=right]').tap()
        else:
            p.mouse.move(box['width']*.52,box['height']*.55)
            p.mouse.down()
            p.mouse.move(box['width']*.52-114,box['height']*.55-34,steps=3)
            p.mouse.up()
        p.wait_for_function("document.querySelector('#orbit-room canvas').dataset.angle!=='0.6597'")
        p.locator('#orbit-room [data-act=more]').click()
        p.locator('#orbit-room [data-act=wall]').click()
        after_frames(p);shot('orbit','#orbit-room')
        assert float(canvas.get_attribute('data-zoom'))>1
        assert int(canvas.get_attribute('data-mesh-parts'))<n
        p.locator('#orbit-room [data-act=ride]').click()
        pos=canvas.get_attribute('data-train-position')
        p.wait_for_function("pos=>document.querySelector('#orbit-room canvas').dataset.trainPosition!==pos",arg=pos)
        shot('ride','#orbit-room')
        p.locator('#orbit-room [data-act=reset]').click()
        after_frames(p)
        canvas.click(position={'x':box['width']*.45,'y':box['height']*.49})
        assert p.locator('#orbit-room [data-act=edit]').is_visible()
        p.locator('#orbit-room [data-act=edit]').click()
        after_frames(p)
        assert p.evaluate("Studio.view.mode==='inspect' && !!Studio.view.selected")
        assert p.evaluate('JSON.stringify(s.studio.pieces)')==before
        if not touch:
            total=p.evaluate("""()=>{
              let total=0;
              for(const item of Object.values(Studio.parts))if(item.model){
                const a=Construction.catalogue(item);
                if(!a.idx.length||!a.pos.every(Number.isFinite)||!a.nor.every(Number.isFinite))throw Error(item.id);
                total++;
              }
              return total;
            }""")
            print('procedural',total,flush=True)
            assert total>=928
            camera(p,4.9,5.2,87)
            p.evaluate('()=>{s.stock={...Studio.starter};s.studio.history=[]}')
            stock=p.evaluate('s.stock')
            wall=p.evaluate("s.studio.pieces.find(q=>q.x===5&&q.z===0&&q.kind==='wall-brick')")
            pos=p.evaluate('()=>{const q=Studio.point(5,-.5);return {x:q.x,y:q.y-18}}')
            p.locator('#lot-canvas').click(position=pos)
            assert p.evaluate("Studio.view.selected")==wall['uid']
            for action in ['back','place']:
                p.locator('#remodel-open').click()
                p.locator('#remodel [data-kind="manor-window"]').click()
                after_frames(p)
                assert p.evaluate('s.stock')==stock
                assert p.evaluate('JSON.stringify(s.studio.pieces)')==before
                if action=='back':shot('preview','body')
                p.locator('#remodel-'+action).click()
                after_frames(p)
            read="id=>s.studio.pieces.find(q=>q.uid===id)"
            assert p.evaluate(read,wall['uid'])==dict(wall,kind='manor-window')
            assert p.evaluate('s.stock')==dict(stock,wood=stock['wood']-2,glass=stock['glass']-1,leaf=stock['leaf']-1,clay=stock['clay']+2)
            p.locator('#undo-edit').click()
            assert p.evaluate(read,wall['uid'])==wall and p.evaluate('s.stock')==stock
            for kind,r,x,z in [('fence-picket',0,4,9),('wall-cream',2,4,8),('tree-apple',0,4,9),('rail-tunnel',1,4,9)]:
                p.evaluate("([id,r])=>{Studio.choose(id);Studio.view.turn=r;Studio.frame()}",[kind,r])
                after_frames(p)
                p.locator('#lot-canvas').click(position=p.evaluate('([x,z])=>Studio.point(x,z)',[x,z]))
                assert p.evaluate('s.studio.pieces.length')==n and p.evaluate('s.stock')==stock,kind
            p.evaluate("()=>{Studio.choose('rail-tunnel');Studio.view.turn=0;Studio.frame()}")
            after_frames(p)
            p.locator('#lot-canvas').click(position=p.evaluate('Studio.point(4,9)'))
            assert p.evaluate("s.studio.pieces.at(-1).kind==='rail-tunnel'")
            assert p.evaluate("GardenLife.findRoutes([...s.studio.pieces,{kind:'fence-picket',x:4,z:9,r:0,uid:350}]).cycles.length")==0
            print('PASS mesh picking, preview, cancel, material cost, undo, exits, tunnel, old crossing',flush=True)
    assert not errors,errors[:2]
    ctx.close()

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('game')
    parser.add_argument('--before')
    parser.add_argument('--photos',action='store_true')
    parser.add_argument('--touch',action='store_true')
    parser.add_argument('--fallback',action='store_true')
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
        if args.before:check(browser,args.before,'before',True)
        sample(browser,args.game,args.photos,args.touch)
        check(browser,args.game,'on',args.photos,args.touch)
        if args.fallback:check(browser,args.game,'off',args.photos,args.touch)
        browser.close()
