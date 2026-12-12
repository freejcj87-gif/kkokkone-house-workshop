from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path('work/storyboard')
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome')
    page=browser.new_page()
    for f in ['resident_face.js','resident_art.js']:page.add_script_tag(content=(base/f).read_text(encoding='utf-8-sig'))
    rows=page.evaluate("""()=>{
      const defaults={outfit:'stripe',color:'forest',hair:'long',hairColor:'ink',skin:'peach',makeup:'none',prop:'none',accessory:'none'};
      const seen=new Set(), hashes=new Set(),poses=['idle','walk','read','rest','music','eat','play'];
      function digest(c){
        const pix=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        let hash=0,left=c.width,top=c.height,right=0,bottom=0,area=0;
        for(let i=0;i<pix.length;i+=4){
          const x=(i>>2)%c.width,y=Math.floor((i>>2)/c.width);
          hash=((hash*31)^pix[i]^pix[i+1]*17^pix[i+2]*13^pix[i+3])>>>0;
          if(pix[i+3]>24){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);area++}
        }
        if(area<200||left<1||top<1||right>c.width-2||bottom>c.height-2)throw new Error('clipped '+[left,top,right,bottom,area]);
        return hash;
      }
      const timings=[];
      for(const pose of poses)for(let a=0;a<16;a++){
        const t=performance.now();const pic=ResidentArt.picture(defaults,-Math.PI/4+a*Math.PI/8,pose,a%8,120);timings.push(performance.now()-t);
        const hash=pose+'/'+digest(pic);if(seen.has(hash))throw new Error('duplicate rotation '+pose+' '+a);seen.add(hash);
        if(pic!==ResidentArt.picture(defaults,-Math.PI/4+a*Math.PI/8,pose,a%8,120))throw new Error('cache');
      }
      for(const [key,value] of Object.entries({...defaults,skin:'umber',outfit:'dress',hair:'buns',hairColor:'honey',makeup:'star',prop:'satchel',accessory:'glasses',color:'berry'})){
        const st={...defaults,[key]:value};hashes.add(digest(ResidentArt.picture(st,-Math.PI/4,'idle',0,320,'mirror')));
      }
      const baseline=digest(ResidentArt.picture(defaults,-Math.PI/4,'idle',0,320,'mirror'));
      if(hashes.size!==8||hashes.has(baseline))throw new Error('styling');
      return {directionalPoses:seen.size,distinctCustomizations:hashes.size,medianRenderMs:timings.sort((a,b)=>a-b)[Math.floor(timings.length/2)],maxRenderMs:Math.max(...timings)};
    }""");print(rows,flush=True);browser.close()
