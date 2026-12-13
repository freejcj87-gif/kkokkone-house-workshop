"""Check the real Blender pass in a disposable show house. No player profile is needed."""
import argparse
from playwright.sync_api import sync_playwright
from garden_landscape_qa import address, after_frames

PROBE="""()=>{
 const draw=CanvasRenderingContext2D.prototype.drawImage;
 window.dolls={};
 CanvasRenderingContext2D.prototype.drawImage=function(im,...args){
  const ok=draw.call(this,im,...args);
  if(this.canvas.closest('#orbit-room'))for(const p of im.liveFrame||[])dolls[p.type]=p;
  return ok;
 };
 HouseOrbit.request();
}"""

FITTING="""()=>{
 const c=document.createElement('canvas');c.width=166;c.height=194;
 function stamp(item,angle=-.22){
  if(!LivingModels.mirror(c,item,angle)||c.dataset.model!=='blender')throw Error('No Blender mirror');
  const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
  let hash=0,pixels=0;
  for(let i=0;i<a.length;i+=4)if(a[i+3]>140){
   hash=Math.imul(hash^i^a[i]^a[i+1]<<8^a[i+2]<<16,16777619);
   pixels++;
  }
  if(pixels<1600)throw Error('Mirror is empty');
  return hash;
 }
 const groups={
  hair:['long','bob','short','buns'],hairColor:['ink','honey','chestnut'],
  skin:['peach','umber','gold'],accessory:['none','flower','glasses','bow'],
  outfit:['stripe','overalls','hoodie','dress'],makeup:['none','peachblush','freckles','star'],
  color:['forest','mint','berry','sky','honey','violet'],prop:['none','satchel','backpack','scarf']
 };
 const kid={type:'kid',style:ResidentCloset.defaults};
 const pup={type:'dog',breed:'golden',style:{kind:'scarf',color:'#E55976'}};
 const count=(slot,pics)=>{if(new Set(pics).size!==pics.length)throw Error('Identical renders in '+slot);return pics.length};
 const seen={};
 for(const [slot,names] of Object.entries(groups)){
  seen[slot]=count(slot,names.map(v=>stamp({...kid,style:{...kid.style,[slot]:v}},slot==='prop'?1.24:-.22)));
 }
 seen.dogs=count('dog',['corgi','golden','poodle','dalmatian'].map(breed=>stamp({...pup,breed})));
 seen.decoration=count('collar',['none','scarf','bow','flower'].map(kind=>stamp({...pup,style:{...pup.style,kind}})));
 seen.tint=count('dog tint',['#35A982','#E55976','#F1AD35'].map(color=>stamp({...pup,style:{...pup.style,color}})));
 return seen;
}"""

RIG="""()=>{
 const j=LivingModels.joints,stats={},motion=LivingRig;
 const measure=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
 const fixtures=[['rest','bunk'],['music','grand-piano'],['read','bookshelf'],['rest','sofa-mint'],['eat','table-round'],['play','teddy']];
 for(const [action,kind] of fixtures)for(let r=0;r<4;r++){
  const goal={kind,x:2,z:2,r},yaw=r*Math.PI/2,anchor=motion.dock(goal);
  let last,delta=0;
  for(let i=0;i<=80;i++){
   const {m,p}=motion.animate(j,{type:'kid',action,goal,heading:yaw,style:ResidentCloset.defaults,
     x:2+Math.sin(yaw),z:2+Math.cos(yaw),blend:motion.smooth(i/80),time:i/50});
   if(!Object.values(m).flat().every(Number.isFinite))throw Error('Invalid transforms '+kind);
   const hip=motion.move(m.hip,j.hip[1]);
   if(last)delta=Math.max(delta,measure(last,hip));last=hip;
   if(i===80&&anchor&&Math.hypot(p.x-anchor.x,p.z-anchor.z)>.0001)throw Error('Missed '+kind);
   if(i===80&&kind==='bunk'&&(p.wear.quilt!=='yes'||p.wear.eye!=='closed'))throw Error('Bed');
   if(i===80&&kind==='grand-piano'&&!p.stool)throw Error('Keyboard');
  }
  if(delta>.09)throw Error('Abrupt pose change '+kind+' '+delta);
  stats[kind]=+delta.toFixed(3);
 }
 for(const [f,parts] of [[{...dolls.kid,action:'music',goal:{kind:'grand-piano',x:2,z:2}},['handL','handR','head']],
   [{...dolls.dog,action:'walk'},['tail','frontLPaw','hindRPaw','earL']]]){
  for(const bone of parts){
   const m=t=>motion.animate(j,{...f,time:t,phase:t,still:false}).m[bone];
   if(!(measure(m(.03),m(.32))>.002))throw Error('Fixed bone '+bone);
  }
 }
 return {joints:Object.keys(j).length,maxStep:stats};
}"""

def inspect(game):
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
        p=browser.new_page(viewport={'width':940,'height':620},has_touch=True,locale='ko-KR',reduced_motion='reduce')
        errors=[]
        p.on('pageerror',lambda error:errors.append(str(error)))
        p.goto(address(game)+'?house=show#life',timeout=90000)
        p.wait_for_function("document.querySelector('#orbit-room canvas')?.dataset.angle&&LivingModels.ready",timeout=60000)
        p.evaluate("s.studio.resident.auto=false")
        p.evaluate(PROBE)
        p.wait_for_function("dolls.kid&&dolls.dog")
        print('Blender wardrobe',p.evaluate(FITTING),flush=True)
        print('Rotations and joint movement',p.evaluate(RIG),flush=True)
        bar=p.locator('#orbit-room .orbit-top select')
        task=bar.nth(1)
        def act(kind,action):
            uid=p.evaluate("kind=>ResidentLife.fixtures().find(p=>p.kind===kind)?.uid",kind)
            assert uid,kind
            task.select_option(str(uid))
            p.wait_for_function("([uid,act])=>dolls.kid.goal?.uid===uid&&dolls.kid.action===act",arg=[uid,action])
            return p.evaluate("dolls.kid")
        assert act('sofa-mint','rest')['sit']==1
        p.locator('#orbit-room [data-act=who]').tap()
        task.select_option('feed')
        p.wait_for_function("dolls.dog.wear.dish==='yes'")
        assert p.evaluate("dolls.dog.breed===s.studio.gardenLife.dog.breed")
        task.select_option('ball')
        p.wait_for_function("dolls.dog.wear.toy==='yes'")
        bar.first.select_option('2')
        assert act('bookshelf','read')['wear']['object']=='book'
        assert act('bunk','rest')['sleep']==1
        bar.first.select_option('4')
        assert act('grand-piano','music')['stool']==1
        p.set_viewport_size({'width':390,'height':844})
        after_frames(p)
        assert p.evaluate("""()=>[...document.querySelectorAll('#orbit-room :is(button,select)')]
          .filter(el=>el.offsetWidth).every(el=>{const b=el.getBoundingClientRect();
            return b.width>=40&&b.height>=40&&b.left>=-1&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1})""")
        p.locator('#orbit-room [data-act=close]').tap()
        p.locator('#resident-orbit').tap()
        p.locator('#orbit-room canvas').wait_for()
        assert not errors,errors
        browser.close()
        print('PASS actual draw, meals, ball, seat, reading, sleep, piano, mobile controls and reopening')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('game')
    inspect(parser.parse_args().game)
