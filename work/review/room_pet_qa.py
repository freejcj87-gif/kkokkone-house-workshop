"""Exercise indoor light, the dog wardrobe, actual garden drawing and saved outfits."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright


def room(page, shots):
    page.evaluate("""()=>{
      let n=1;const pieces=[];
      const put=(kind,x,z,level,r=0)=>pieces.push({uid:n++,kind,x,z,level,r});
      for(let x=3;x<=7;x++)for(let z=4;z<=7;z++){
        put('floor-oak',x,z,1);put('floor-stone',x,z,2);
        if(z===4)put(x%2===0?'wall-window':'wall-timber',x,z,2);
        if(x===7)put('wall-cream',x,z,2,1);
      }
      put('grand-piano',5,5,2);put('rocking-horse',4,6,2);put('globe',6,7,2);put('puppet-theater',6,5,2);
      Object.assign(s.studio,{pieces,nextId:n});
      const real=RoomLight.draw;RoomLight.draw=function(...args){window.lightArguments=args;return real.apply(this,args)};
      Studio.setFloor(2);Studio.frame()
    }""")
    page.wait_for_function('window.lightArguments?.[2]===2')
    page.wait_for_timeout(550)
    values=page.evaluate("""()=>{
      const [,pieces,level,parts,variant,imageFor]=lightArguments,w=560,h=260,tw=96;
      const c=document.createElement('canvas');c.width=w;c.height=h;
      const g=c.getContext('2d',{willReadFrequently:true});
      const point=(x,z)=>({x:270+(x+z-10)*tw/2,y:120+(z-x)*tw/4});
      function read(ps){
        g.clearRect(0,0,w,h);const ids=RoomLight.draw(g,ps,level,parts,variant,imageFor,point,tw);
        return [g.getImageData(0,0,w,h).data,ids];
      }
      const [image,ids]=read(pieces);
      const [wallClosed]=read(pieces.map(p=>p.kind==='wall-window'?{...p,kind:'wall-cream'}:p));
      const [noFurniture]=read(pieces.filter(p=>parts[p.kind].layer!=='object'));
      let lit=0,windowChanges=0,objectChanges=0,outside=0;
      for(let i=3;i<image.length;i+=4){
       const pixel=(i-3)/4;const a=(pixel%w+.5-270)/tw,b=(Math.floor(pixel/w)+.5-120)/tw;
       const x=5+a-2*b,z=5+a+2*b;
       if(image[i]>5){lit++;if(x<2.43||x>7.57||z<3.43||z>7.57)outside++}
       if(Math.abs(image[i]-wallClosed[i])>6||Math.abs(image[i-1]-wallClosed[i-1])>30)windowChanges++;
       if(Math.abs(image[i]-noFurniture[i])>8)objectChanges++;
      }
      const start=performance.now();for(let i=0;i<30;i++)RoomLight.draw(g,pieces,level,parts,variant,imageFor,point,tw);
      Studio.frame();return {lit,windowChanges,objectChanges,outside,casters:ids.size,cached:(performance.now()-start)/29}
    }""")
    assert values['lit']>1000 and values['windowChanges']>40 and values['objectChanges']>80 and values['outside']==0,values
    if shots:
        page.locator('#zoom-in').click()
        page.locator('#studio-board').screenshot(path=shots/'room-light.png')
    print('PASS room',values,flush=True)


def wardrobe(page,url,breed,shots):
    page.goto(url)
    page.locator('[data-age="8"]').click()
    def panel():
        page.locator('#garden-open').click();page.locator('#garden-tab-puppy').click()
    def dresser():
        panel();page.locator('#pet-wardrobe summary').click()
    panel();page.locator(f'#garden-breed-{breed}').click();page.locator('#garden-dog-name').fill('두부');page.locator('#garden-adopt').click()
    dresser()
    for kind in ('bow','flower','scarf'):
        page.locator(f'[data-pet-kind="{kind}"]').click()
        page.locator('[data-pet-color="#468CA7"]').click()
        page.locator('#pet-style-turn').click()
        page.locator('#pet-style-apply').click()
        assert page.evaluate('s.studio.gardenLife.dog.style')=={'kind':kind,'color':'#468CA7'}
    if shots and breed=='corgi':page.locator('#pet-wardrobe').screenshot(path=shots/'pet-wardrobe.png')
    page.reload();page.locator('#resume-game').click()
    assert page.evaluate('s.studio.gardenLife.dog.style.kind')=='scarf'
    draws=page.evaluate("""async()=>{
      window.outfitPoses=[];const real=PetStyle.draw;PetStyle.draw=function(...a){
       if(a[0].canvas.id==='lot-canvas')outfitPoses.push([a[1],a[2].kind,a[4],a[5]]);
       return real.apply(this,a)};
      const draw=CanvasRenderingContext2D.prototype.drawImage;
      CanvasRenderingContext2D.prototype.drawImage=function(image,...args){
       if(this.canvas.id==='lot-canvas')for(const p of image.liveFrame||[]){
        if(p.type==='dog')outfitPoses.push([p.breed,p.style.kind,p.action,p.phase]);
       }
       return draw.call(this,image,...args);
      };
      Studio.frame();await new Promise(done=>setTimeout(done,180));return outfitPoses
    }""")
    assert any(row[:2]==[breed,'scarf'] for row in draws),draws
    if breed=='corgi':
        panel();page.locator('#garden-care-feed').click()
        page.wait_for_function("outfitPoses.some(p=>p[1]==='scarf'&&p[2]==='feed')")
        panel();page.locator('#garden-care-walk').click()
        page.wait_for_function("new Set(outfitPoses.filter(p=>p[1]==='scarf'&&p[2]==='walk').map(p=>p[3])).size>=3")
    geometry=page.evaluate("""breed=>{
      const c=document.createElement('canvas');c.width=140;c.height=136;
      const g=c.getContext('2d',{willReadFrequently:true});
      function mask(kind,dir,action='idle',phase=0){
       g.clearRect(0,0,140,136);PetStyle.draw(g,breed,{kind,color:'#F1AD35'},dir,action,phase,{x:70,y:108},1);
       return g.getImageData(0,0,140,136).data;
      }
      const counts={};
      for(const kind of ['scarf','bow','flower']){
       counts[kind]=[];for(let d=0;d<16;d++){
        const rgba=mask(kind,d);let n=0;for(let i=3;i<rgba.length;i+=4)if(rgba[i])n++;counts[kind].push(n);
       }
      }
      const a=mask('flower',0),b=mask('flower',0,'feed',.5);
      return {counts,moved:a.reduce((n,x,i)=>n+(Math.abs(x-b[i])>50),0)};
    }""",breed)
    flowers=geometry['counts']['flower']
    assert max(flowers)>45 and min(flowers)<max(flowers)*.48 and geometry['moved']>35,geometry
    for n in ('scarf','bow'):assert max(geometry['counts'][n])>100,geometry
    dresser();page.locator('[data-pet-kind="none"]').click();page.locator('#pet-style-apply').click()
    page.reload();page.locator('#resume-game').click()
    assert not page.evaluate('s.studio.gardenLife.dog.style')
    print('PASS',breed,'outfit changes, camera depth, eating pose, field, save, removal',flush=True)


if __name__=='__main__':
    cli=argparse.ArgumentParser();cli.add_argument('game');cli.add_argument('--shots',type=Path);args=cli.parse_args()
    if args.shots:args.shots.mkdir(exist_ok=True,parents=True)
    url=args.game if args.game.startswith('http') else Path(args.game).resolve().as_uri()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        for breed in ('corgi','golden','poodle','dalmatian'):
            viewport={'width':390,'height':844} if breed=='dalmatian' else {'width':800,'height':830}
            with browser.new_context(viewport=viewport,has_touch=True) as ctx:
                page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
                wardrobe(page,url,breed,args.shots)
                if breed=='corgi':room(page,args.shots)
                assert not errors,errors
        browser.close()
