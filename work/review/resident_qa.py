"""Play the wardrobe economy and resident activities with an eight-year-old profile."""
import argparse
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from playwright.sync_api import expect, sync_playwright


TABS = ('clothes', 'hair', 'face', 'props', 'accessories', 'profile')
DRESS = '#look-outfit-dress'


def settle(page):
    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')


def observe_world(page):
    # Observe the image actually painted to the house. Preview pictures, detached
    # canvases and calls to the model renderer alone do not count as a world frame.
    page.evaluate("""()=>{
      if(window.__residentCanvasProbe)return;
      const probe=window.__residentCanvasProbe={last:null,calls:null};
      const images=new WeakMap(),picture=ResidentArt.picture,draw=CanvasRenderingContext2D.prototype.drawImage;
      ResidentArt.picture=function(style,heading,pose,...rest){
        const image=picture.call(this,style,heading,pose,...rest);
        images.set(image,{style:{...style},pose});return image;
      };
      CanvasRenderingContext2D.prototype.drawImage=function(image,...args){
        const result=draw.call(this,image,...args),model=images.get(image);
        const mesh=image.liveFrame?.find(p=>p.type==='kid');
        if(mesh&&this.canvas.id==='lot-canvas'){
          probe.last={style:mesh.style,pose:mesh.action,level:mesh.level,mesh:true};
        }
        if(model && this.canvas.id==='lot-canvas'){
          probe.last={...model,level:Studio.view.level};
        }
        if(probe.calls && this.canvas.id==='lot-canvas' && args.length===4){
          probe.calls.push({model,image,bounds:args,alpha:this.globalAlpha});
        }
        return result;
      };
    }""")


def wait_world(page, outfit=None, pose=None, level=None):
    page.wait_for_function("""([outfit,pose,level])=>{
      const item=window.__residentCanvasProbe?.last;
      return item && (!outfit || item.style.outfit===outfit) && (!pose || item.pose===pose)
        && (!level || item.level===level);
    }""", arg=[outfit, pose, level])


def foreground_coverage(page):
    """Measure visible vs full silhouette in the live depth pass or sprite stack."""
    return page.evaluate("""async()=>{
      const probe=window.__residentCanvasProbe;probe.calls=[];
      const gl=window.WebGL2RenderingContext?.prototype,draw=gl?.drawElements;
      let coverage=null;
      if(gl)gl.drawElements=function(...args){
        const res=draw.apply(this,args),pr=this.getParameter(this.CURRENT_PROGRAM);
        if(coverage!==null||!this.isEnabled(this.SCISSOR_TEST)||!this.getUniformLocation(pr,'bones[0]'))return res;
        const [x,y,w,h]=this.getParameter(this.SCISSOR_BOX),a=new Uint8Array(w*h*4);
        const pixels=()=>{
          this.readPixels(x,y,w,h,this.RGBA,this.UNSIGNED_BYTE,a);
          let n=0;for(let i=3;i<a.length;i+=4)if(a[i]>150)n++;return n;
        };
        const seen=pixels();
        this.disable(this.DEPTH_TEST);
        try{draw.apply(this,args);const total=pixels();coverage=total?1-seen/total:1}
        finally{this.enable(this.DEPTH_TEST)}
        return res;
      };
      try{Studio.frame();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}
      finally{if(gl)gl.drawElements=draw}
      const calls=probe.calls;probe.calls=null;
      if(coverage!==null)return coverage;
      const index=calls.findLastIndex(c=>c.model),actor=calls[index];
      const [x,y,w,h]=actor.bounds;
      function pixels(image){
        const canvas=document.createElement('canvas');
        canvas.width=image.naturalWidth||image.width;canvas.height=image.naturalHeight||image.height;
        const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
        return ctx.getImageData(0,0,canvas.width,canvas.height);
      }
      const doll=pixels(actor.image),mask=new Uint8Array(doll.width*doll.height);
      for(const call of calls.slice(index+1)){
        const [left,top,width,height]=call.bounds;
        if(call.alpha<.65 || left>=x+w || left+width<=x || top>=y+h || top+height<=y)continue;
        const sprite=pixels(call.image);
        for(let j=0;j<doll.height;j++)for(let i=0;i<doll.width;i++){
          const dx=Math.floor((x+(i+.5)*w/doll.width-left)*sprite.width/width);
          const dy=Math.floor((y+(j+.5)*h/doll.height-top)*sprite.height/height);
          if(dx>=0 && dy>=0 && dx<sprite.width && dy<sprite.height &&
             sprite.data[(dy*sprite.width+dx)*4+3]>150)mask[j*doll.width+i]=1;
        }
      }
      let visible=0,covered=0;
      for(let i=0;i<mask.length;i++)if(doll.data[i*4+3]>50){visible++;covered+=mask[i]}
      return visible?covered/visible:1;
    }""")


def closet_state(page):
    return page.evaluate("""()=>{const {style,wardrobe,name}=s.studio.resident;
      return {style,name,owned:[...wardrobe.owned].sort(),stock:{...s.stock},bag:{...s.bag}}}""")


def open_life(page):
    if not page.locator('#resident-dress').is_visible():
        page.locator('#visit').tap()
    expect(page.locator('#resident-dress')).to_be_visible()
    if page.locator('#resident-auto').get_attribute('aria-pressed') == 'true':
        page.locator('#resident-auto').tap()


def open_closet(page):
    if not page.locator('#resident-closet[open]').is_visible():
        open_life(page)
        page.locator('#resident-dress').tap()
    expect(page.locator('#resident-closet[open]')).to_be_visible()


def walk_to(page, x, z):
    point=page.evaluate("""([x,z])=>{
      const p=Studio.point(x,z),r=document.querySelector('#lot-canvas').getBoundingClientRect();
      return [r.left+p.x,r.top+p.y];
    }""",[x,z])
    page.touchscreen.tap(*point)


def tab(page, category):
    page.locator(f'[data-closet-tab="{category}"]').tap()


def check_tabs(page):
    for name in TABS:
        button = page.locator(f'[data-closet-tab="{name}"]')
        tab(page, name)
        assert button.inner_text().strip(), name
        if name == 'profile':
            expect(page.locator('#resident-name')).to_be_visible()
        else:
            options = page.locator('#resident-closet [id^="look-"]:visible')
            assert options.count() >= 2, name
            assert all(option.inner_text().strip() or option.get_attribute('aria-label')
                       for option in options.all()), name
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), name
        bounds=button.bounding_box()
        assert bounds['height']>=42 and bounds['width']>=42, (name,bounds)


def exercise_wardrobe(page, url, shots):
    page.goto(url)
    page.locator('[data-age="8"]').tap()
    # Building the room uses four rolls of cloth. Earn the next two in real play.
    page.locator('[data-plan="window"]').tap()
    page.locator('#apply-plan').tap()
    assert page.evaluate('s.stock.cloth===0 && s.studio.pieces.length===12')
    observe_world(page)
    open_life(page)
    wait_world(page, level=1)
    open_closet(page)
    check_tabs(page)
    before = closet_state(page)
    tab(page, 'clothes')
    mirror = page.locator('#closet-mirror')
    initial = mirror.screenshot()
    page.locator(DRESS).tap()
    settle(page)
    dress_mirror=mirror.screenshot()
    assert dress_mirror!=initial, 'Selecting a dress did not update the mirror'
    page.locator('#closet-turn').tap()
    settle(page)
    assert mirror.screenshot()!=dress_mirror, 'Turning the mirror did not change the pose'
    assert closet_state(page)==before, 'Preview charged materials or equipped its draft'
    expect(page.locator('#closet-apply')).to_be_disabled()
    expect(page.locator('#closet-study')).to_be_visible()
    page.locator('#closet-first-look').tap()
    expect(page.locator('#closet-cost')).to_contain_text('0개')
    expect(page.locator('#closet-apply')).to_be_enabled()
    page.locator('#closet-close').tap()
    assert closet_state(page)==before
    open_closet(page)
    page.locator(DRESS).tap()
    page.locator('#closet-study').tap()
    expect(page.locator('[data-subject="0"]')).to_be_visible()
    expect(page.locator('.closet-study-goal')).to_contain_text('천')
    page.locator('[data-subject="0"]').tap()
    question=page.evaluate('currentLesson()')
    next(b for b in page.locator('[data-choice]').all()
         if b.get_attribute('data-choice')==question['answer']).tap()
    expect(page.locator('[data-reward="cloth"]')).to_contain_text('옷장에 필요')
    page.locator('[data-reward="cloth"]').tap()
    assert page.evaluate('s.bag.cloth===2 && s.stock.cloth===0')
    page.locator('#return-home').tap()
    expect(page.locator('#resident-closet[open]')).to_be_visible()
    expect(page.locator(DRESS)).to_have_attribute('aria-pressed','true')
    expect(page.locator('#closet-apply')).to_be_enabled()
    funded=closet_state(page)
    assert funded['stock']['cloth']==2 and funded['bag']['cloth']==0
    if shots:
        page.screenshot(path=shots/'캐릭터-옷장-2026-12-12.png')
    tab(page, 'profile')
    page.locator('#resident-name').fill('봄이')
    page.locator('#closet-apply').tap()
    expect(page.locator('#resident-closet[open]')).to_have_count(0)
    wait_world(page, outfit='dress', level=1)
    crafted=closet_state(page)
    assert crafted['style']['outfit']=='dress' and crafted['name']=='봄이'
    expected_stock={**funded['stock'],'cloth':0,'leaf':funded['stock']['leaf']-1}
    assert crafted['stock']==expected_stock and 'outfit:dress' in crafted['owned'], crafted
    initial_outfit=before['style']['outfit']
    for outfit in (initial_outfit,'dress'):
        open_closet(page)
        tab(page, 'clothes')
        page.locator(f'#look-outfit-{outfit}').tap()
        page.locator('#closet-apply').tap()
        wait_world(page, outfit=outfit, level=1)
        current=closet_state(page)
        assert current['stock']==crafted['stock'] and current['owned']==crafted['owned']
    page.reload()
    if page.locator('#resume-game').is_visible():
        page.locator('#resume-game').tap()
    observe_world(page)
    open_life(page)
    wait_world(page, outfit='dress', level=1)
    assert closet_state(page)==crafted, 'Purchased outfit or name lost on reload'
    page.locator('#resident-do-rest').tap()
    wait_world(page, outfit='dress', pose='rest', level=1)
    if page.evaluate('window.__residentCanvasProbe.last.mesh===true'):
        # The window plan has a rotated bed. The first close-up should face
        # the sleeper, and choosing another angle must stay under touch control.
        page.locator('#resident-orbit').tap()
        page.wait_for_function("""()=>{
          const view=document.querySelector('#orbit-room canvas')?.dataset;
          const bed=ResidentLife.fixtures().find(f=>f.kind==='bed-quilt');
          return view&&Math.cos(Number(view.angle)+(bed.r||0)*Math.PI/2)>.8&&Number(view.pitch)>.5
        }""")
        canvas=page.locator('#orbit-room canvas')
        before=canvas.get_attribute('data-angle')
        page.locator('#orbit-room [data-act=left]').tap()
        settle(page)
        assert canvas.get_attribute('data-angle')!=before
        page.locator('#orbit-room [data-act=close]').tap()
        settle(page)
    print('  Wardrobe tabs, free previews, cancel, first-try cloth, craft, re-equip, saved outfit and resting passed.',flush=True)


def exercise_house(page, url, shots):
    parts=urlsplit(url)
    query=dict(parse_qsl(parts.query))
    page.goto(urlunsplit(parts._replace(query=urlencode({**query,'house':'show'}))))
    page.locator('#floor-select').select_option('2')
    observe_world(page)
    open_life(page)
    page.locator('#resident-do-read').tap()
    wait_world(page, pose='read', level=2)
    follow=page.locator('#resident-follow')
    expect(follow).to_have_attribute('aria-pressed','true')
    follow.tap()
    expect(follow).to_have_attribute('aria-pressed','false')
    settle(page)
    full=page.evaluate('Studio.point(6,5).x-Studio.point(5,5).x')
    follow.tap()
    settle(page)
    close=page.evaluate('Studio.point(6,5).x-Studio.point(5,5).x')
    assert 44<=close<=67 and close>full, (full,close)
    floor=page.locator('#resident-floor')
    floor.select_option('4')
    # On the approach from the door, the corner window previously hid the performer.
    page.locator('#resident-do-music').tap()
    wait_world(page, pose='music', level=4)
    coverage=foreground_coverage(page)
    assert coverage<.25, f'Foreground covers {coverage:.0%} of the performer'
    # Approach from the far side of the piano by walking across the actual room.
    # This also exercises interpolation and the tracking camera at normal motion.
    page.emulate_media(reduced_motion='no-preference')
    follow.tap()
    settle(page)
    walk_to(page,11,4)
    wait_world(page, pose='walk', level=4)
    follow.tap()
    page.wait_for_function("""()=>{const p=s.studio.resident.positions[4];
      return p?.x===11 && p.z===4 && window.__residentCanvasProbe.last.pose==='idle'}""")
    page.locator('#resident-do-music').tap()
    wait_world(page, pose='music', level=4)
    assert page.evaluate('s.studio.resident.positions[4]!=null')
    expect(page.locator('#resident-status')).to_contain_text('연주')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    if shots:
        settle(page)
        page.screenshot(path=shots/'우리-집-생활-2026-12-12.png')
    print('  Floor 2 reading, camera tracking, floor 4 music and real world pose rendering passed.',flush=True)


def run(browser,url,width,height,shots):
    with browser.new_context(viewport={'width':width,'height':height},has_touch=True,
                             is_mobile=width<600,locale='ko-KR',reduced_motion='reduce') as context:
        page=context.new_page()
        page.set_default_timeout(13000)
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        print(f'Testing {width}x{height}',flush=True)
        exercise_wardrobe(page,url,shots)
        exercise_house(page,url,shots)
        assert not errors,errors


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('game',help='Local HTML file or deployed HTTP(S) URL')
    parser.add_argument('--shots',type=Path,help='Write desktop gameplay and wardrobe PNGs here')
    args=parser.parse_args()
    if args.shots:
        args.shots.mkdir(parents=True,exist_ok=True)
    url=args.game if args.game.startswith(('http://','https://')) else Path(args.game).resolve().as_uri()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        try:
            run(browser,url,390,844,None)
            run(browser,url,1200,840,args.shots)
        finally:
            browser.close()
