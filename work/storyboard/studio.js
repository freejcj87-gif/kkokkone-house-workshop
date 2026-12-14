const Studio=(()=>{
 const n=24, exhibitSize=12, startCenter=5.5;
 const materials=['wood','clay','stone','glass','metal','cloth','leaf'];
 const starter={wood:10,clay:7,stone:8,glass:4,metal:3,cloth:4,leaf:4};
 const parts={};
 function register(id,label,section,layer,cost,extra={}){parts[id]={id,label:STUDIO_ART.items[id]?.label||label,section,layer,cost,...extra}}
 register('floor-oak','참나무 마루','floor','floor',{wood:1});
 register('floor-stone','돌 바닥','floor','floor',{stone:1});
 register('floor-tile','비취 타일','floor','floor',{clay:1});
 register('floor-check','체크 바닥','floor','floor',{stone:1,clay:1});
 register('wall-cream','크림 벽','wall','edge',{clay:1,wood:1});
 register('wall-brick','벽돌 벽','wall','edge',{clay:2});
 register('wall-timber','나무 벽','wall','edge',{wood:2});
 register('wall-window','유리창 벽','wall','edge',{wood:1,glass:1});
 register('wall-door','문이 달린 벽','wall','edge',{wood:1,metal:1});
 register('roof-tile','주황 기와','roof','roof',{clay:2});
 register('roof-slate','돌판 지붕','roof','roof',{stone:2});
 register('roof-green','초록 지붕','roof','roof',{wood:1,leaf:1});
 register('bed-quilt','이불 침대','inside','object',{wood:2,cloth:2});
 register('table-round','원목 탁자','inside','object',{wood:2});
 register('bookshelf','책장','inside','object',{wood:2,cloth:1});
 register('rug-woven','짜임 러그','inside','ground',{cloth:2});
 register('sofa-mint','민트 소파','inside','object',{wood:1,cloth:2});
 register('lamp-shade','갓 조명','inside','object',{metal:1,cloth:1});
 register('fence-picket','나무 울타리','garden','edge',{wood:1});
 register('gate-wood','정원 대문','garden','edge',{wood:2,metal:1});
 register('pond-lily','수련 연못','garden','object',{stone:2,leaf:1});
 register('tree-apple','사과나무','garden','object',{wood:1,leaf:2});
 register('hedge-flower','꽃 울타리','garden','edge',{leaf:2});
 register('swing','나무 그네','garden','object',{wood:2,cloth:1});
 register('path-stones','징검돌 길','garden','ground',{stone:1});
 register('fountain','분수','garden','object',{stone:2,metal:1});
 register('greenhouse','유리 온실','garden','object',{glass:2,metal:1});
 register('flower-pot','꽃화분','garden','object',{clay:1},{fixed:true,size:.52});
 register('mailbox','우편함','garden','object',{wood:1,stone:1},{fixed:true,size:.58});
 register('garden-bench','나무 벤치','garden','object',{wood:2},{fixed:true,size:.86});
 register('rose-arch','장미 아치','special','object',{},{fixed:true,ticket:1,size:.96});
 register('star-lantern','별빛 정원등','special','object',{},{fixed:true,ticket:1,size:.72});
 register('legacy-floor','예전 집 마루','legacy','legacy',{wood:1},{fixed:true,size:1.3});
 register('legacy-walls','예전 집 벽과 문','legacy','legacy',{wood:3,stone:1},{fixed:true,size:1.3});
 register('legacy-house','예전 숲속 오두막','legacy','legacy',{wood:4,stone:1,clay:2},{fixed:true,size:1.3});
 for(const item of window.ESTATE_CATALOG||[]){
  if(!parts[item.id])register(item.id,item.label,item.section,item.layer,item.cost,item);
 }
 const gardenSections=new Set(['garden','water','botany','pet','rail','special']);
 const groundOnly=item=>item.groundOnly||gardenSections.has(item.section)||item.layer==='legacy';
 const floorOf=TowerArt.level;
 const sections={first:'처음 꾸미기',floor:'바닥',wall:'벽·문',roof:'지붕',inside:'실내',garden:'마당',special:'특별'};
 const first=['floor-oak','wall-door','wall-window','roof-tile','bed-quilt','tree-apple'];
 const plans={
  window:{label:'창가의 방',pieces:[
   ['floor-oak',3,2],['floor-oak',4,2],['floor-tile',3,3],['floor-tile',4,3],
   ['wall-door',3,2,0],['wall-window',4,2,0],['wall-cream',4,2,1],['roof-tile',4,2],
   ['rug-woven',3,3],['bed-quilt',4,2,1],['roof-tile',3,2],['tree-apple',2,4]
  ]},
  tea:{label:'정원 찻집',pieces:[
   ['floor-stone',3,2],['floor-stone',4,2],['floor-stone',3,3],['wall-window',4,2,0],
   ['wall-timber',3,2,0],['roof-green',3,2],['table-round',3,3],['sofa-mint',4,2,1],
   ['gate-wood',2,5,0],['hedge-flower',3,5,0],['path-stones',2,4],['path-stones',2,5],['pond-lily',5,4]
  ]},
  loft:{label:'두 층 책방',pieces:[
   ['floor-oak',5,5],['floor-oak',6,5],['wall-door',5,5,0],['wall-window',6,5,1],
   ['bookshelf',6,5],['floor-stone',5,5,0,2],['floor-stone',6,5,0,2],
   ['wall-window',5,5,0,2],['wall-cream',6,5,1,2],['lamp-shade',6,5,0,2],
   ['roof-tile',5,5,0,2],['roof-tile',6,5,0,2]
  ]}
 };
 const heading=['뒤','오른쪽','앞','왼쪽'];
 const oldTones={terra:'house-roof',teal:'house-roof-teal',honey:'house-roof-honey',floral:'house-roof-floral'};
 const lots=[[3,1],[5,2],[6,4],[0,3],[1,5],[3,6],[4,7]];
 const view={category:'first',active:'floor-oak',mode:'add',turn:0,selected:null,cursor:{x:5,z:5},roofs:true,frontOpen:false,zoom:1,panX:0,panY:0,tour:false,bird:[3,5],bubble:'',notice:'',walk:null,level:1,overview:false,color:null};
 function make(){return {version:3,level:1,nextId:1,pieces:[],history:[]}}
 function migrate(p){
  if(p.studio?.version===3&&Array.isArray(p.studio.pieces)){
   if(!Array.isArray(p.studio.history))p.studio.history=[];
   p.studio.level=floorOf(p.studio);
   p.studio.nextId=Math.max(1,p.studio.nextId||1,...p.studio.pieces.map(item=>item.uid+1));return p.studio;
  }
  const world=make();
  function old(kind,i,tone){
   const [x,z]=lots[i];world.pieces.push({uid:world.nextId++,kind,x,z,r:0,...(tone?{tone}:{})});
  }
  (p.rooms||[]).slice(0,3).forEach((level,i)=>{if(level)old(['','legacy-floor','legacy-walls','legacy-house'][level],i,p.tones?.[i]||'terra')});
  (p.yard||[]).slice(0,4).forEach((kind,i)=>{if(parts[kind])old(kind,i+3)});
  return world;
 }
 const getArt=id=>typeof STUDIO_ART!=='undefined'?STUDIO_ART.items?.[id]:null;
 function variant(p,r=p.r||0){
  let id=p.kind;
  if(parts[id].layer==='roof'&&p.floral&&getArt('roof-floral'))id='roof-floral';
  const a=getArt(id);
  if(a){const v=a.views.find(v=>v.yaw===r*90)||a.views[0];return {...v,src:v.src}}
  const original=id==='legacy-floor'?'house-floor':id==='legacy-walls'?'house-walls':id==='legacy-house'?(oldTones[p.tone]||'house-roof'):id;
  return {src:ART[original],legacy:true};
 }
 function icon(id){const v=getArt(id)?.views[0];return v?.thumbnail||v?.src||ART[id]}
 function normalizedEdge(p){
  return p.r===0?'h:'+p.x+':'+p.z:p.r===2?'h:'+p.x+':'+(p.z+1):p.r===1?'v:'+(p.x+1)+':'+p.z:'v:'+p.x+':'+p.z;
 }
 const at=(x,z,level=view.level)=>s.studio.pieces.filter(p=>p.x===x&&p.z===z&&floorOf(p)===level);
 const byUid=id=>s.studio.pieces.find(p=>p.uid===id);
 function frontWall(p){const item=parts[p.kind];return item.layer==='edge'&&(item.section==='wall'||item.section==='structure')&&(p.r===2||p.r===3)}
 function shown(p){
  const living=view.tour&&window.ResidentLife?.active;
  return ((view.roofs&&!living)||parts[p.kind].layer!=='roof')&&(!(view.frontOpen||living)||!frontWall(p));
 }
 function blocked(p,skipId=null,lot=s.studio.pieces){
  if(!Number.isInteger(p.x)||!Number.isInteger(p.z)||p.x<0||p.x>=n||p.z<0||p.z>=n)return '집터 안의 칸을 골라 줘.';
  const level=p.level??1;
  if(!Number.isInteger(level)||level<1||level>TowerArt.maxLevel)return '집은 1층부터 10층까지 지을 수 있어.';
  const item=parts[p.kind];if(!item)return '도감에서 부품을 골라 줘.';
  if(level>1&&groundOnly(item))return '정원 부품은 1층 마당에 놓아 줘.';
  const layer=item.layer,others=lot.filter(o=>o.uid!==skipId&&floorOf(o)===level);
  const here=others.filter(o=>o.x===p.x&&o.z===p.z);
  const track=k=>k==='rail-straight'||k==='rail-curve';
  // A segment owns its two exits, including the edge of the neighbouring cell.
  // A fence beside the line is fine. A fence across either exit stops a train.
  const crosses=GardenLife.crossesEdge;
  if((track(p.kind)&&others.some(o=>parts[o.kind].layer==='edge'&&crosses(p,o)))||
      (layer==='edge'&&others.some(o=>track(o.kind)&&crosses(o,p)))){
   return '여기는 기차가 지나가. 벽이나 울타리를 옆으로 돌려 줘.';
  }
  const coversRail=l=>['floor','object','legacy','roof'].includes(l);
  const tunnelFits=o=>((o.kind==='rail-tunnel'&&p.kind==='rail-straight')||(p.kind==='rail-tunnel'&&o.kind==='rail-straight'))&&o.r%2===p.r%2;
  for(const o of here){
   if(tunnelFits(o))continue;
   if((track(p.kind)&&coversRail(parts[o.kind].layer))||(coversRail(layer)&&track(o.kind))){
    if(o.kind==='rail-tunnel'||p.kind==='rail-tunnel')return '터널은 직선 선로와 나란하게 돌려 놓아 줘.';
    return '기차가 지나는 칸은 선로만 놓아 줘.';
   }
  }
  if(level>1&&layer==='floor'){
   const below=lot.filter(o=>o.x===p.x&&o.z===p.z&&floorOf(o)===level-1);
   if(!below.some(o=>parts[o.kind].layer==='floor'))return (level-1)+'층의 같은 자리에 바닥을 먼저 놓아 줘.';
   if(below.some(o=>parts[o.kind].layer==='roof'))return (level-1)+'층의 지붕을 먼저 거두면 여기에 방을 더 지을 수 있어.';
  }
  if(level>1&&layer!=='floor'&&!here.some(o=>parts[o.kind].layer==='floor'))return level+'층 바닥 위에 놓아 줘.';
  if(layer==='roof'&&lot.some(o=>o.x===p.x&&o.z===p.z&&floorOf(o)===level+1&&parts[o.kind].layer==='floor'))return '윗층이 있는 자리야. 지붕은 꼭대기에 놓아 줘.';
  if(here.some(o=>parts[o.kind].layer==='legacy')||(layer==='legacy'&&here.length))return '예전 집은 빈 칸에 통째로 놓아 줘.';
  if(layer==='edge'&&others.some(o=>parts[o.kind].layer==='edge'&&normalizedEdge(o)===normalizedEdge(p)))return '이 경계에 이미 벽이 있어. 다른 변을 골라 줘.';
  if(layer!=='edge'&&here.some(o=>parts[o.kind].layer===layer))return '이 자리에 같은 종류의 부품이 있어. 다른 칸을 골라 줘.';
  if(layer==='roof'&&!here.some(o=>parts[o.kind].layer==='floor'))return '지붕 아래에 먼저 바닥을 놓아 줘.';
  return '';
 }
 function floorDependency(p){
  if(parts[p.kind].layer!=='floor')return '';
  const level=floorOf(p),here=at(p.x,p.z,level);
  if(at(p.x,p.z,level+1).some(o=>parts[o.kind].layer==='floor'))return (level+1)+'층 바닥을 받치고 있어. 위층부터 옮기거나 거둬 줘.';
  if(here.some(o=>parts[o.kind].layer==='roof'))return '지붕을 먼저 옮기거나 거둬 줘.';
  if(level>1&&here.some(o=>o.uid!==p.uid))return '이 칸의 가구와 벽을 옮긴 다음 바닥을 거둬 줘.';
  return '';
 }
 function value(p){if(!p)return {cost:{},tickets:0};return {cost:parts[p.kind].cost,tickets:(parts[p.kind].ticket||0)+(p.floral||p.tone==='floral'?1:0)}}
 function apply(before,after,record=true){
  const a=value(before),b=value(after),charge=b.tickets-a.tickets;
  if(charge>s.balance.tickets)return '세 과목 도장을 모아 꾸미기권을 받아 줘.';
  const needed=materials.flatMap(k=>{const delta=(b.cost[k]||0)-(a.cost[k]||0)-s.stock[k];return delta>0?[MATERIAL[k][0]+' '+delta+'개']:[]});
  if(needed.length)return needed.join(' · ')+' 더 필요해. 공부방에서 모아 보자.';
  for(const k of materials)s.stock[k]+=(a.cost[k]||0)-(b.cost[k]||0);
  s.balance.tickets-=charge;
  const uid=(before||after).uid;
  s.studio.pieces=s.studio.pieces.filter(p=>p.uid!==uid);
  if(after)s.studio.pieces.push({...after});
  if(record){s.studio.history.push({before:before?{...before}:null,after:after?{...after}:null});if(s.studio.history.length>24)s.studio.history.shift()}
  return '';
 }
 function commit(before,after,msg){
  const moving=before&&(!after||before.x!==after.x||before.z!==after.z||floorOf(before)!==floorOf(after));
  const error=(moving&&floorDependency(before))||(after&&blocked(after,before?.uid))||apply(before,after);
  if(!error){
   if(after&&!before){s.studio.nextId++;msg=Crafting.placed(after)||msg}
   save();
  }
  feedback(error||msg);return !error;
 }
 function undo(){
  const h=s.studio.history.at(-1);if(!h)return;
  if(h.houseMove){window.TouchBuilder.undoHouse(h.houseMove);return}
  if(h.extension){
   for(const p of h.roofs){const current=byUid(p.uid);if(current)apply(current,p,false)}
   for(const uid of h.extension){const floor=byUid(uid);if(floor)apply(floor,null,false)}
   s.studio.history.pop();view.selected=null;save();feedback('새 바닥을 거두고 지붕도 제자리로 돌렸어.');return;
  }
  if(h.group){
   const installed=h.group.map(uid=>byUid(uid));if(installed.some(p=>!p))return;
   for(const p of installed)apply(p,null,false);
   s.studio.history.pop();view.selected=null;save();feedback('도안을 되돌리고 재료를 모두 돌려받았어.');return;
  }
  const error=apply(h.after,h.before,false);if(error){feedback(error);return}
  s.studio.history.pop();Crafting.unplaced(h);view.selected=null;save();feedback('방금 한 꾸미기를 되돌렸어.');
 }
 function feedback(message){
  view.notice=message;render(message);frame();
 }
 // Rendering and controls below share the same world coordinates and art anchors.
 let canvas,ctx,uiReady=false,scheduled=false,drawn=[],meshPass=null,sample=null,map={w:1,h:1,tw:1,cx:0,cy:0};
 let renderLevel=1,drawingSupport=false,exhibitStop='house',exhibitFraming=null,exhibitStoreys=null,exhibitShade=null;
 let editCamera=null,residentFocus=null;
 view.orbit=0;
 const scenic=()=>EstateExhibit.enabled&&view.overview&&s.mode==='build';
 function orient(x,z,turn=view.overview&&!scenic()?view.orbit:0){
  switch(turn){
   case 1:return {x:n-1-z,z:x};
   case 2:return {x:n-1-x,z:n-1-z};
   case 3:return {x:z,z:n-1-x};
   default:return {x,z};
  }
 }
 function worldPoint(x,z,level){
  const a=orient(x,z);return point(a.x,a.z,level);
 }
 function cameraCell(){
  const a=cellAt(map.w/2,map.h*.57);
  if(a&&map.w>1)return orient(a.x,a.z,view.overview&&!scenic()?(4-view.orbit)%4:0);
  return homeCell();
 }
 function resetExhibitCamera(){exhibitFraming=null;exhibitStoreys=null;exhibitShade=null}
 function sceneMap(w,h){
  if(!exhibitFraming){
   const pieces=s.studio.pieces;
   const track=pieces.filter(p=>floorOf(p)===1&&['rail-straight','rail-curve','rail-station','manor-pond','pond-koi','pond-lotus'].includes(p.kind));
   const tower=pieces.filter(p=>floorOf(p)>=7);
   const focus=exhibitStop==='garden'&&track.length?track:exhibitStop==='tower'&&tower.length?tower:pieces;
   exhibitFraming=TowerArt.exhibitBounds(focus,anchor,getArt,n);
   if(exhibitStop==='house'){
    const offset=(exhibitSize-n)/2;
    exhibitFraming.left=Math.min(exhibitFraming.left,offset-exhibitSize*.5);exhibitFraming.right=Math.max(exhibitFraming.right,offset+exhibitSize*.5);
    exhibitFraming.bottom=Math.max(exhibitFraming.bottom,exhibitSize*.25+1.20);
   }
  }
  return TowerArt.exhibitMap(w,h,exhibitFraming,exhibitStop!=='house');
 }
 function drawEstateGround(c,w,h){
  const u=map.tw;
  c.save();
  for(const route of window.GardenLife?.findRoutes(s.studio.pieces).cycles||[]){
   const gravel=new Path2D();
   for(let t=0;t<route.length;t+=.09){
    const {x,z}=GardenLife.onRoute(route,t),at=point(x,z,1);
    if(t===0)gravel.moveTo(at.x,at.y);else gravel.lineTo(at.x,at.y);
   }
   gravel.closePath();c.lineJoin='round';c.lineWidth=u*.305;c.strokeStyle='#9a9073';c.stroke(gravel);
   c.lineWidth=u*.272;c.strokeStyle='#c5b994';c.stroke(gravel);
  }
  c.restore();
 }
 function castExhibitShadow(w,h,dpr){
  if(!exhibitShade||exhibitShade.width!==canvas.width||exhibitShade.height!==canvas.height){
   const surface=document.createElement('canvas');surface.width=canvas.width;surface.height=canvas.height;
   const shade=surface.getContext('2d'),path=new Path2D(),columns=new Map();
   // A taller part of the house throws a longer shadow onto the garden.
   for(const p of s.studio.pieces){
    if(parts[p.kind].layer!=='floor')continue;
    const k=p.x+','+p.z,prev=columns.get(k);
    if(!prev||floorOf(p)>floorOf(prev))columns.set(k,p);
   }
   for(const p of columns.values()){
    const a=point(p.x,p.z,1),u=map.tw,dx=.14*floorOf(p),dy=.048*floorOf(p);
    const outline=[[-.50,0],[0,-.25],[dx,dy-.25],[dx+.50,dy],[dx,dy+.25],[0,.25]];
    outline.forEach(([x,y],i)=>{if(i)path.lineTo(a.x+x*u,a.y+y*u);else path.moveTo(a.x+x*u,a.y+y*u)});
    path.closePath();
   }
   shade.setTransform(dpr,0,0,dpr,0,0);drawEstateGround(shade,w,h);shade.fillStyle='rgba(50,61,39,.19)';
   shade.shadowColor='rgba(53,62,35,.21)';shade.shadowBlur=Math.min(18,map.tw*.10)*dpr;
   shade.fill(path);exhibitShade=surface;
  }
  ctx.drawImage(exhibitShade,0,0,w,h);
 }
 const cache=new Map();
 function imageFor(src){
  if(!src)return null;
  if(cache.has(src))return cache.get(src);
  const image=new Image(),entry={image,ready:false};cache.set(src,entry);
  image.onload=()=>{entry.ready=true;exhibitStoreys=null;frame()};image.src=src;return entry;
 }
 function frame(){if(!scheduled&&canvas){scheduled=true;requestAnimationFrame(()=>{scheduled=false;draw()})}}
 function point(x,z,level=renderLevel){
  const lift=drawingSupport?-TowerArt.rise*map.tw:view.overview||window.TouchBuilder?.wholeHouse()?(level-1)*TowerArt.rise*map.tw:0;
  return {x:map.cx+(x+z-(n-1))*map.tw/2,y:map.cy+(z-x)*map.tw/4-lift};
 }
 function cellAt(px,py){
  const sum=(px-map.cx)*2/map.tw+n-1,diff=(py-map.cy)*4/map.tw;
  const x=Math.round((sum-diff)/2),z=Math.round((sum+diff)/2);
  return x>=0&&x<n&&z>=0&&z<n?{x,z}:null;
 }
 // Camera scale is independent of the number of buildable tiles.
 const tileWidth=(w,h)=>Math.max(1,Math.min(89,Math.max(47,w/17.7),Math.max(42,h/9.6)));
 function minZoom(w=canvas.clientWidth,h=canvas.clientHeight){
  const fitWidth=w*.90/n,fitHeight=h*.73/(n/2+1);
  return Math.max(.035,Math.min(.62,fitWidth/tileWidth(w,h),fitHeight/tileWidth(w,h)));
 }
 function fitAll(){
  fitLot=true;view.zoom=minZoom();centerOn((n-1)/2,(n-1)/2);renderTools();frame();
 }
 function centerOn(x,z,w=canvas.clientWidth,h=canvas.clientHeight){
  previousBase=tileWidth(w,h);
  const tw=previousBase*view.zoom;
  view.panX=-(x+z-2*startCenter)*tw/2;
  view.panY=-(z-x)*tw/4;
 }
 function homeCell(){
  const pieces=s.studio.pieces;
  return pieces.find(p=>floorOf(p)===1&&parts[p.kind]?.layer==='floor')||pieces[0]||{x:startCenter,z:startCenter};
 }
 function centerHome(){
  const p=homeCell();fitLot=false;view.zoom=1;centerOn(p.x,p.z);frame();
 }
 function frameEditedFloor(level){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  let floor=s.studio.pieces.filter(p=>parts[p.kind].layer==='floor'&&floorOf(p)===level);
  if(!floor.length&&level>1)floor=s.studio.pieces.filter(p=>parts[p.kind].layer==='floor'&&floorOf(p)===level-1);
  if(!floor.length)return;
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
  for(const p of floor){
   const x=(p.x+p.z)/2,y=(p.z-p.x)/4;
   l=Math.min(l,x-.55);r=Math.max(r,x+.55);t=Math.min(t,y-1.12);b=Math.max(b,y+.62);
  }
  const base=tileWidth(w,h);
  view.zoom=Math.max(minZoom(w,h),Math.min(1,w*.81/((r-l)*base),h*.66/((b-t)*base)));
  const horizontal=(l+r)/2,vertical=(t+b)/2+.035*h/(base*view.zoom);
  centerOn(horizontal-2*vertical,horizontal+2*vertical);clampPan();
 }
 function clampPan(){
  if(!canvas)return;
  if(fitLot){fitLot=false;refreshScaleControls()}
  const w=canvas.clientWidth,h=canvas.clientHeight,tw=tileWidth(w,h)*view.zoom;
  const bound=v=>Math.max(0,Math.min(n-1,v));
  centerOn(bound(startCenter+(-view.panX+2*view.panY)/tw),bound(startCenter+(-view.panX-2*view.panY)/tw));
 }
 function pathThrough(points){
  const path=new Path2D();points.forEach((p,i)=>i?path.lineTo(p.x,p.y):path.moveTo(p.x,p.y));path.closePath();return path;
 }
 let previousBase=0,fitLot=false,pendingFloor=null;
 function groundGrid(){
  if(view.tour||view.overview)return;
  const end=Number(byId('world-landscape').dataset.skySpan||n)-.5,u=map.tw;
  ctx.save();ctx.lineJoin='round';ctx.lineWidth=Math.max(.55,Math.min(1,u*.011));
  const target=ghost();
  if(target&&view.level===1){
   const x0=Math.max(-.5,target.x-2.5),x1=Math.min(end,target.x+2.5);
   const z0=Math.max(-.5,target.z-2.5),z1=Math.min(end,target.z+2.5);
   ctx.strokeStyle='rgba(93,124,175,.42)';ctx.beginPath();
   for(let x=x0;x<=x1;x++){const a=point(x,z0,1),b=point(x,z1,1);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}
   for(let z=z0;z<=z1;z++){const a=point(x0,z,1),b=point(x1,z,1);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}
   ctx.stroke();
  }
  const corners=[point(-.5,-.5,1),point(end,-.5,1),point(end,end,1),point(-.5,end,1)];
  ctx.lineWidth=Math.max(1,Math.min(2,u*.027));ctx.setLineDash([Math.max(4,u*.12),Math.max(3,u*.08)]);
  ctx.strokeStyle='rgba(75,104,160,.27)';ctx.stroke(pathThrough(corners));ctx.setLineDash([]);
  // Four short survey pegs mark the usable plot without a raised tabletop edge.
  for(const p of corners){
   const radius=Math.max(2.3,u*.043),height=radius*3.0;
   ctx.fillStyle='#36442c69';ctx.beginPath();ctx.ellipse(p.x+radius*.8,p.y+radius*.30,radius*2.2,radius*.55,.15,0,Math.PI*2);ctx.fill();
   const paint=(dx,dy,color)=>{
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+dx,p.y+dy);
    ctx.lineTo(p.x+dx,p.y+dy-height);ctx.lineTo(p.x,p.y-height);ctx.closePath();ctx.fill();
   };
   paint(-radius,-radius*.45,'#b89463');paint(radius,-radius*.45,'#755d43');
   ctx.fillStyle='#efe0b1';ctx.beginPath();ctx.moveTo(p.x-radius,p.y-height-radius*.45);ctx.lineTo(p.x,p.y-height-radius*.9);
   ctx.lineTo(p.x+radius,p.y-height-radius*.45);ctx.lineTo(p.x,p.y-height);ctx.closePath();ctx.fill();
  }
  ctx.restore();
 }
 function drawFoundations(objects,level){
  const floors=objects.filter(p=>parts[p.kind].layer==='floor');
  const cells=new Set(floors.map(p=>p.x+','+p.z)),u=map.tw;
  for(const p of floors){
   const left=point(p.x-.5,p.z-.5),front=point(p.x-.5,p.z+.5),right=point(p.x+.5,p.z+.5);
   const profiles=[[cells.has((p.x-1)+','+p.z),left,front,'#ac8966','#d6b58a'],[cells.has(p.x+','+(p.z+1)),front,right,'#775e50','#ab8f72']];
   for(const [shared,a,b,base,trim] of profiles){
    if(shared)continue;
    const depth=u*(level===1?.119:.084);
    ctx.fillStyle=base;ctx.fill(pathThrough([a,b,{x:b.x,y:b.y+depth},{x:a.x,y:a.y+depth}]));
    ctx.strokeStyle=trim;ctx.lineWidth=Math.max(.65,u*.019);ctx.beginPath();
    ctx.moveTo(a.x,a.y+depth*.35);ctx.lineTo(b.x,b.y+depth*.35);ctx.stroke();
   }
  }
 }
 function diamond(x,z,fill,stroke,width=1){
  ctx.beginPath();for(const [j,[a,b]]of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].entries()){
   const p=point(x+a,z+b);if(j===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y)
  }ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
 }
 const edgeShift=[[0,-.5],[.5,0],[0,.5],[-.5,0]];
 function anchor(p){const [dx,dz]=parts[p.kind].layer==='edge'?edgeShift[p.r]:[0,0];return {x:p.x+dx,z:p.z+dz}}
 function order(p){
  const layer=parts[p.kind].layer,depth=p.z-p.x;
  if(layer==='floor')return -100+depth*.08;
  if(layer==='ground')return -90+depth*.08;
  const a=anchor(p);return (a.z-a.x)+(layer==='roof'?.72:layer==='edge'?0:.01);
 }
 function opaqueAt(entry,left,top,w,h,px,py){
  if(px<left||py<top||px>=left+w||py>=top+h)return false;
  const im=entry.image;
  if(!entry.alpha){
   const off=document.createElement('canvas');off.width=im.naturalWidth;off.height=im.naturalHeight;
   const c=off.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0);entry.alpha=c.getImageData(0,0,off.width,off.height).data;
  }
  const x=Math.floor((px-left)*im.naturalWidth/w),y=Math.floor((py-top)*im.naturalHeight/h);
  return entry.alpha[(y*im.naturalWidth+x)*4+3]>34;
 }
 function sprite(p,opacity=1,sight=null){
  const a=anchor(p),at=point(a.x,a.z),v=variant(p),cached=imageFor(v.src);
  if(!cached?.ready)return;
  const im=cached.image;
  const scale=v.legacy?map.tw*(parts[p.kind].size||1)/im.naturalWidth:map.tw/(Math.SQRT2*(v.pixelsPerUnit||128));
  const w=im.naturalWidth*scale,h=im.naturalHeight*scale;
  const ax=v.legacy?w*.5:v.anchor[0]*scale;
  const ay=v.legacy?h*(p.kind.startsWith('legacy')?.73:p.kind==='garden-bench'?.73:.81):v.anchor[1]*scale;
  const left=at.x-ax,top=at.y-ay;
  if(sight&&parts[p.kind].layer==='edge'&&sight.some(([x,y])=>opaqueAt(cached,left,top,w,h,x,y)))opacity=.22;
  ctx.save();ctx.globalAlpha=opacity;ctx.drawImage(TowerArt.tinted(im,p.color,v.protectPoly),left,top,w,h);
  if(p.floral&&!getArt('roof-floral')){
   ctx.font=Math.max(12,map.tw*.25)+'px serif';ctx.textAlign='center';ctx.fillText('✿',at.x,top+h*.3);
  }ctx.restore();
  if(opacity===1)drawn.push({p,entry:cached,left,top,w,h});
 }
 function hit(px,py){
  if(meshPass){
   const item=meshPass.hit(px,py);
   return item&&(view.overview||floorOf(item)===view.level)?item:null;
  }
  for(let i=drawn.length-1;i>=0;i--){const h=drawn[i];
   if(h.roofFaces){if(JoinedRoofs.contains(h.roofFaces,px,py))return h.p;continue}
   if(opaqueAt(h.entry,h.left,h.top,h.w,h.h,px,py))return h.p;
  }return null;
 }
 function ghost(){
  if(view.tour||view.overview)return null;
  if(window.TouchBuilder?.editing())return window.TouchBuilder.ghost();
  if(view.mode==='move'){const p=byUid(view.selected);return p?{...p,...view.cursor,level:view.level}:null}
  return view.mode==='add'&&view.active?{kind:view.active,...view.cursor,r:view.turn,level:view.level,color:view.color}:null;
 }
 function groundShadows(objects){
  const indoors=RoomLight.draw(ctx,objects,renderLevel,parts,variant,imageFor,point,map.tw);
  ctx.save();
  const sun=new Path2D(),u=map.tw;
  for(const p of objects){
   if(indoors?.has(p.uid))continue;
   const layer=parts[p.kind].layer;
   if(!['object','edge','legacy'].includes(layer))continue;
   const a=anchor(p),base=point(a.x,a.z),s=map.tw;
   if(layer==='edge'&&(!scenic()||['wall','structure'].includes(parts[p.kind].section))){
    const dx=s*.24,dy=s*.084,half=s*.25,rise=(p.r%2?1:-1)*s*.125;
    const quad=[{x:base.x-half,y:base.y-rise},{x:base.x+half,y:base.y+rise},
     {x:base.x+half+dx,y:base.y+rise+dy},{x:base.x-half+dx,y:base.y-rise+dy}];
    sun.addPath(pathThrough(rise<0?quad:quad.reverse()));
   }
   ctx.save();ctx.translate(base.x+s*.034,base.y+s*.013);
   if(layer==='edge')ctx.rotate((p.r%2?1:-1)*Math.atan(.5));
   const long=layer==='edge'?.30:p.kind==='tree-apple'?.28:layer==='legacy'?.40:.22;
   ctx.scale(s*long,s*(layer==='edge'?.047:p.kind==='tree-apple'?.10:.087));
   const shade=ctx.createRadialGradient(0,0,.08,0,0,1);
   shade.addColorStop(0,'rgba(62,55,30,.28)');shade.addColorStop(.53,'rgba(70,63,38,.13)');shade.addColorStop(1,'rgba(80,72,39,0)');
   ctx.fillStyle=shade;ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  ctx.fillStyle='rgba(62,65,43,.19)';ctx.shadowColor='rgba(62,65,43,.12)';ctx.shadowBlur=u*.028;ctx.fill(sun);
  ctx.restore();
 }
 function buildingShadow(lot){
  const columns=new Map(),u=map.tw;
  for(const p of lot){
   if(parts[p.kind].layer!=='floor')continue;
   const key=p.x+','+p.z;
   columns.set(key,Math.max(columns.get(key)||0,view.overview||window.TouchBuilder?.wholeHouse()?floorOf(p):1));
  }
  const shade=new Path2D();
  for(const [key,height] of columns){
   const [x,z]=key.split(',').map(Number),p=point(x,z,1),dx=.12+.19*height,dy=.06+.064*height;
   shade.addPath(pathThrough([[-.5,0],[0,-.25],[dx,dy-.25],[dx+.5,dy],[dx,dy+.25],[0,.25]].map(([a,b])=>({x:p.x+a*u,y:p.y+b*u}))));
  }
  ctx.save();ctx.shadowColor='#5149294d';ctx.shadowBlur=u*.065;ctx.fillStyle='#4558344f';ctx.fill(shade);ctx.restore();
 }
 function supportingStorey(living){
  const lower=s.studio.pieces.filter(p=>floorOf(p)===view.level-1&&
   (parts[p.kind].layer==='floor'||['wall','structure'].includes(parts[p.kind].section)&&(living||shown(p))));
  if(!lower.length)return;
  // Lower the actual supporting room by one storey; translucent parts remain click-through.
  drawingSupport=true;
  for(const p of lower.sort((a,b)=>order(a)-order(b)))sprite(p,living?.94:.60);
  drawingSupport=false;
 }
 function openPosts(objects,level,lot,full=false){
  if((!full&&!view.overview&&!window.TouchBuilder?.wholeHouse())||level>=TowerArt.maxLevel)return [];
  const higher=new Set(lot.filter(p=>floorOf(p)===level+1&&parts[p.kind].layer==='floor').map(p=>p.x+','+p.z));
  const ends=new Set();
  const corners=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];
  for(const p of objects.filter(p=>parts[p.kind].layer==='edge')){
   for(const k of [p.r,(p.r+1)%4]){
    const [dx,dz]=corners[k];ends.add((p.x+dx)+','+(p.z+dz));
   }
  }
  const nodes=new Map();
  for(const p of objects.filter(p=>parts[p.kind].layer==='floor'&&higher.has(p.x+','+p.z))){
   for(const [dx,dz] of corners){
    const x=p.x+dx,z=p.z+dz,key=x+','+z;
    if(!ends.has(key)){const prior=nodes.get(key);nodes.set(key,{x,z,count:(prior?.count||0)+1})}
   }
  }
  return [...nodes.values()].filter(node=>node.count<4);
 }
 function drawPost(post){
  const a=point(post.x,post.z),w=Math.max(1.5,map.tw*.033),bottom=a.y-map.tw*.012,top=bottom-map.tw*TowerArt.rise;
  ctx.fillStyle='#bc9265';ctx.beginPath();ctx.moveTo(a.x-w,bottom);ctx.lineTo(a.x,bottom+w*.5);ctx.lineTo(a.x,top);ctx.lineTo(a.x-w,top-w*.45);ctx.closePath();ctx.fill();
  ctx.fillStyle='#946d50';ctx.beginPath();ctx.moveTo(a.x,bottom+w*.5);ctx.lineTo(a.x+w,bottom);ctx.lineTo(a.x+w,top-w*.45);ctx.lineTo(a.x,top);ctx.closePath();ctx.fill();
 }
 function structure(lot,limit,visible,proposed=null){
  const objects=[],posts=[];
  for(const p of lot){
   if(floorOf(p)>limit||!visible(p)||p.uid===proposed?.uid)continue;
   objects.push(!view.roofs&&p.kind==='legacy-house'?{...p,kind:'legacy-walls'}:p);
  }
  if(proposed)objects.push({...proposed,uid:proposed.uid??-1});
  for(let level=1;level<limit;level++){
   for(const post of openPosts(objects.filter(p=>floorOf(p)===level),level,objects,true))posts.push({...post,level});
  }
  const key=limit+':'+objects.map(p=>[p.uid,p.kind,p.x,p.z,p.r,floorOf(p),p.color,p.tone,p.floral].join(',')).join('|');
  // This 2:1 map follows world coordinates even when the camera is turned.
  return {objects,posts,key,lightLevel:limit,bake(c){
   RoomLight.draw(c,objects.filter(p=>floorOf(p)===limit),limit,parts,variant,imageFor,()=>({x:16,y:192}),32);
  }};
 }
 let visit3D=EstateExhibit.enabled&&location.hash==='#3d';
 let closeLook=EstateExhibit.enabled&&location.hash==='#life';
 function lifeCamera(){
  if(!view.tour||!ResidentLife.active||!meshPass?.hasRig())return;
  HouseOrbit.open({living:true,structure,frame,level:view.level,pieces:s.studio.pieces,garden:s.studio.gardenLife,
   imageFor,roofs:false,frontOpen:true,changeFloor(n){setFloor(n);if(!view.tour)switchTour()}});
 }
 function draw(){
  if(!canvas||s.mode!=='build'||canvas.clientWidth===0)return;
  if(HouseOrbit.active){HouseOrbit.request();return}
  const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  if(pendingFloor!==null){
   if(!view.tour&&!view.overview)frameEditedFloor(pendingFloor);
   pendingFloor=null;
  }
  const base=tileWidth(w,h);
  if(!view.overview&&!view.tour&&fitLot&&(map.w!==w||map.h!==h)){
   view.zoom=minZoom(w,h);centerOn((n-1)/2,(n-1)/2,w,h);refreshScaleControls();
  }else if(previousBase&&previousBase!==base&&!view.overview){
   view.panX*=base/previousBase;view.panY*=base/previousBase;
  }
  previousBase=base;
  if(!view.tour)residentFocus=null;
  if(view.tour&&residentFocus)updateResidentCamera(w,h,base);
  const showcase=scenic()&&s.studio.pieces.length>0;
  const turn=view.overview&&!showcase?view.orbit:0;
  const world=sample?s.studio.pieces.map(p=>p.uid===sample.uid?sample:p):window.TouchBuilder?.visibleLot()||s.studio.pieces;
  // Draw rotated copies; editing and undo always refer to the original UID and coordinates.
  const lot=turn?world.map(p=>({...p,...orient(p.x,p.z,turn),r:((p.r||0)+turn)%4})):world;
  map=showcase?sceneMap(w,h):view.overview?TowerArt.overviewMap(w,h,lot,anchor,n):{w,h,tw:base*view.zoom,cx:w/2+view.panX+(n-1-2*startCenter)*base*view.zoom/2,cy:h*.57+view.panY};
  drawn=[];const selected=byUid(view.selected);
  renderLevel=view.level;
  const proposed=ghost(),whole=view.overview||window.TouchBuilder?.wholeHouse();
  const conflict=proposed&&blocked(proposed,view.mode==='move'?view.selected:null,world);
  const building=(!view.tour||window.ResidentLife?.active)&&GardenLandscape.ready?structure(world,whole?TowerArt.maxLevel:view.level,
    p=>shown(turn?{...p,r:((p.r||0)+turn)%4}:p)&&!(view.mode==='move'&&p.uid===view.selected),
    conflict?null:proposed):null;
  if(building&&!whole)building.groundLift=(view.level-1)*TowerArt.rise*map.tw;
  const aim=cameraCell();
  // Entering a distant part of the plot extends the snow bed before placing.
  const extent=fitLot?24:whole||view.tour?12:Math.max(12,Math.ceil(Math.max(aim.x,aim.z)+5));
  meshPass=GardenLandscape.draw({extent,back:byId('world-landscape'),w,h,pw:canvas.width,ph:canvas.height,tw:map.tw,
   point:worldPoint,lot:world,preview:conflict?null:proposed,turn,imageFor,frame,building});
  const spin=byId('house-orbit');if(spin)spin.hidden=!GardenLandscape.ready;
  const closeBy=byId('resident-orbit');
  if(closeBy)closeBy.hidden=!meshPass?.hasRig();
  if(closeLook&&view.tour&&meshPass?.hasRig()){
   closeLook=false;requestAnimationFrame(lifeCamera);
  }
  if(visit3D&&spin&&meshPass){
   spin.dataset.fullHouse='true';visit3D=false;
   requestAnimationFrame(()=>{if(spin.isConnected&&s.mode==='build')spin.click();delete spin.dataset.fullHouse});
  }
  if(meshPass){
   groundGrid();
   ctx.drawImage(meshPass.house,0,0,w,h);
   if(!view.tour&&!whole&&view.level>1){
    const built=new Set(world.filter(p=>floorOf(p)===view.level&&parts[p.kind].layer==='floor'||
     floorOf(p)===view.level-1&&parts[p.kind].layer==='roof').map(p=>p.x+','+p.z));
    for(const p of world)if(floorOf(p)===view.level-1&&parts[p.kind].layer==='floor'&&!built.has(p.x+','+p.z)){
     diamond(p.x,p.z,'#fff0ca47','#466847',1.15);
    }
   }
   if(!whole&&selected&&view.mode==='inspect')diamond(selected.x,selected.z,'#a9eabc33','#2f7759',2);
   if(proposed)diamond(proposed.x,proposed.z,conflict?'#e5706730':'#f7ecac26',conflict?'#ad4034':'#297455',2);
   const actors=[],cars=[],figures=meshPass.hasRig()?[]:null;
   if((whole||view.level===1)&&window.GardenLife){
    actors.push(...GardenLife.actors({point:worldPoint,orient,orbit:turn,tw:map.tw,n,pieces:world.filter(p=>floorOf(p)===1),
     frame,level:1,overview:view.overview&&!showcase,cars,figures}));
   }
   if(view.tour&&window.ResidentLife?.active){
    const actor=ResidentLife.actor({point:worldPoint,tw:map.tw,level:view.level});
    if(actor&&figures)figures.push(actor.figure);
    else if(actor)actors.push(actor);
   }
   meshPass.train(ctx,cars,figures||[]);
   for(const actor of actors.sort((a,b)=>a.depth-b.depth)){
    ctx.save();actor.draw(ctx);ctx.restore();
    if(!figures&&(actor.pos?.pet||actor.sight))meshPass.foreground(ctx,actor.pos,worldPoint(actor.pos.x,actor.pos.z,view.level));
   }
   window.TouchBuilder?.markers(ctx,point,map.tw);return;
  }
  if(showcase)castExhibitShadow(w,h,dpr);
  else{
   groundGrid();
   if(view.level===1||view.overview)buildingShadow(lot);
  }
  if(view.level>1&&!view.overview&&(!view.tour||window.ResidentLife?.active))supportingStorey(view.tour);
  if(!view.tour&&!view.overview){
   if(view.level>1)for(const p of s.studio.pieces){
    if(floorOf(p)===view.level-1&&parts[p.kind].layer==='floor')diamond(p.x,p.z,'#fff0caa8','#466847',1.2);
   }
   if(selected&&view.mode==='inspect')diamond(selected.x,selected.z,'#a9eabc70','#2f7759',2);
   if(view.mode!=='inspect')diamond(view.cursor.x,view.cursor.z,'#f7ecac89','#297455',2);
  }
  if(view.walk){
   const t=Math.min(1,(performance.now()-view.walk.start)/view.walk.time),k=t*t*(3-2*t);
   view.bird=[view.walk.from[0]+(view.walk.to[0]-view.walk.from[0])*k,view.walk.from[1]+(view.walk.to[1]-view.walk.from[1])*k];
   if(t<1)frame();else{view.walk=null;speech(view.bubble)}
  }
  const levels=view.overview||window.TouchBuilder?.wholeHouse()?[...new Set([1,...s.studio.pieces.map(floorOf)])].sort((a,b)=>a-b):[view.level];
  const screen=ctx;
  let lowerHits=0;
  if(showcase&&exhibitStoreys&&(exhibitStoreys.canvas.width!==canvas.width||exhibitStoreys.canvas.height!==canvas.height))exhibitStoreys=null;
  for(const current of levels){
   // The garden has moving actors. The storeys above it only change with the view or building.
   if(showcase&&current>1&&ctx===screen){
    if(exhibitStoreys){
     screen.drawImage(exhibitStoreys.canvas,0,0,w,h);
     drawn.push(...exhibitStoreys.hits);break;
    }
    const layer=document.createElement('canvas');layer.width=canvas.width;layer.height=canvas.height;
    ctx=layer.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);lowerHits=drawn.length;
   }
   renderLevel=current;
   const objects=lot.filter(o=>floorOf(o)===current&&shown(o)&&!(view.mode==='move'&&o.uid===view.selected));
   drawFoundations(objects,current);
   const list=objects.map(p=>({p,d:order(p)}));
   for(const post of openPosts(objects,current,lot))list.push({post,d:post.z-post.x});
   if(proposed)list.push({p:proposed,d:order(proposed)+.001,ghost:true});
   let resident=null;
   if(view.tour&&window.ResidentLife?.active){
    resident=ResidentLife.actor({point:worldPoint,tw:map.tw,level:current});
    if(resident)list.push({actor:resident,d:resident.depth});
   }else if(view.tour)list.push({bird:true,d:view.bird[1]-view.bird[0]+.38});
   if(current===1&&window.GardenLife){
    const gardenParts=s.studio.pieces.filter(p=>floorOf(p)===1);
    const actors=window.GardenLife.actors({point:worldPoint,orient,orbit:turn,tw:map.tw,n,pieces:gardenParts,frame,level:current,overview:view.overview&&!showcase});
    for(const actor of actors||[])list.push({actor,d:actor.depth});
   }
   list.sort((a,b)=>a.d-b.d);
   const joined=view.roofs?JoinedRoofs.connected(objects):new Map();
   let cast=false;
   for(const o of list){
    if(!cast&&o.d>-80){groundShadows(objects);cast=true}
    if(o.bird){drawBird();continue}
    if(o.post){drawPost(o.post);continue}
    if(o.actor){ctx.save();o.actor.draw(ctx);ctx.restore();continue}
    const connected=!o.ghost&&joined.get(o.p.uid);
    if(connected){
     const roofFaces=JoinedRoofs.draw(ctx,o.p,connected,point,map.tw,imageFor(ART['manor-slate'])?.image);
     drawn.push({p:o.p,roofFaces});continue;
    }
    const opacity=o.ghost?(window.TouchBuilder?.editing()?.78:.48):1;
    if(!view.roofs&&o.p.kind==='legacy-house')sprite({...o.p,kind:'legacy-walls'},opacity);
    else sprite(o.p,opacity,resident&&o.d>=resident.depth?resident.sight:null);
   }
  }
  if(ctx!==screen){
   exhibitStoreys={canvas:ctx.canvas,hits:drawn.slice(lowerHits)};ctx=screen;
   ctx.drawImage(exhibitStoreys.canvas,0,0,w,h);
  }
  renderLevel=view.level;
  if(view.tour&&view.bubble&&!view.walk){const at=point(...view.bird),b=byId('bird-speech');const hw=(b.offsetWidth||100)/2;b.style.left=Math.max(hw+5,Math.min(w-hw-5,at.x))+'px';b.style.top=Math.max(40,at.y-map.tw*.65)+'px'}
  window.TouchBuilder?.markers(ctx,point,map.tw);
 }
 function drawBird(){
  const bird=imageFor(ART['chick-guide']);if(!bird?.ready)return;
  const a=point(...view.bird),size=Math.max(26,map.tw*.5),bob=view.walk?Math.abs(Math.sin(performance.now()/82))*3:0;
  ctx.drawImage(bird.image,a.x-size/2,a.y-size*.8-bob,size,size);
 }
 function speech(message){
  const b=byId('bird-speech');if(!b)return;b.textContent=message;b.hidden=!message;frame();
 }
 function goPlay(p,cell){
  if(window.ResidentLife?.active){ResidentLife.choose(p,cell);return}
  const aim=p?{x:p.x,z:p.z}:cell;if(!aim)return;
  const lines={'bed-quilt':'폭신폭신! 잠깐 누울까?','table-round':'여기서 간식을 먹자.','bookshelf':'오늘은 어떤 책을 읽을까?','sofa-mint':'쏙, 내 자리가 생겼어!','swing':'그네를 타면 바람이 솔솔!','pond-lily':'수련 잎이 물에 둥둥 떠.','tree-apple':'사과가 빨갛게 익었어!','fountain':'시원한 물소리가 들려.','greenhouse':'새싹이 자라고 있어.','garden-bench':'내 옆에 앉을래?','rose-arch':'장미 터널을 지나가자!','star-lantern':'반짝, 별빛이 켜졌어!','wall-door':'똑똑! 꼬꼬가 왔어요.','wall-window':'창밖 풍경이 참 좋아.'};
  const here=[Math.max(-.2,Math.min(n-.8,aim.x-.18)),Math.max(-.2,Math.min(n-.8,aim.z+.38))];
  view.bubble=p?(lines[p.kind]||parts[p.kind].label+' 곁이 마음에 들어!'):'사박사박, 같이 걷자.';
  const dist=Math.hypot(here[0]-view.bird[0],here[1]-view.bird[1]);
  view.walk={from:[...view.bird],to:here,start:performance.now(),time:matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1250,230+dist*150)};
  speech('');frame();
 }
 function switchTour(){
  if(view.overview){view.overview=false;s.studio.overview=false;save()}
  view.tour=!view.tour;view.walk=null;centerHome();view.mode='inspect';view.selected=null;view.bubble='';
  if(view.tour)window.ResidentLife?.begin(view.level);else window.ResidentLife?.leave();
  document.body.classList.toggle('touring',view.tour);speech('');render(view.tour?'':'다시 꾸며 보자.');canvas.focus({preventScroll:true});
  if(view.tour)requestAnimationFrame(frameTour);
 }
 function frameTour(){
  if(residentFocus)return;
  const occupants=s.studio.pieces.filter(p=>floorOf(p)===view.level);
  if(!view.tour||!occupants.length)return;
  const door=occupants.find(p=>['wall-door','legacy-house','garden-bench'].includes(p.kind))||occupants[0];
  view.bird=[Math.max(0,Math.min(n-1,door.x-.68)),Math.max(0,Math.min(n-1,door.z+1.03))];
  const centers=[...occupants.map(anchor),{x:view.bird[0],z:view.bird[1]}];
  const ux=centers.map(a=>(a.x+a.z-2*startCenter)/2),uy=centers.map(a=>(a.z-a.x)/4);
  const l=Math.min(...ux)-.85,r=Math.max(...ux)+.85,t=Math.min(...uy)-1.38,b=Math.max(...uy)+.5;
  const w=canvas.clientWidth,h=canvas.clientHeight,base=tileWidth(w,h);
  const scale=Math.min(w*.84/(r-l),h*.77/(b-t),base*(w<600?2.6:1.85));
  view.zoom=scale/base;view.panX=-(l+r)*scale/2;view.panY=-(t+b)*scale/2-h*.028;frame();
 }
 function followResident(x,z){
  if(!view.tour||!canvas||!Number.isFinite(x)||!Number.isFinite(z))return false;
  if(residentFocus?.x===x&&residentFocus.z===z)return true;
  if(!residentFocus){
   const u=tileWidth(canvas.clientWidth,canvas.clientHeight)*view.zoom;
   residentFocus={fromX:startCenter+(-view.panX+2*view.panY)/u,fromZ:startCenter+(-view.panX-2*view.panY)/u,
    fromZoom:view.zoom,since:performance.now()};
  }
  residentFocus.x=x;residentFocus.z=z;frame();return true;
 }
 function updateResidentCamera(w,h,base){
  const c=residentFocus,duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:280;
  const t=duration?Math.min(1,(performance.now()-c.since)/duration):1,blend=t*t*(3-2*t);
  const target=Math.min(3.2,Math.max(90,Math.min(132,w*.24,h*.32))/base);
  view.zoom=c.fromZoom+(target-c.fromZoom)*blend;
  centerOn(c.fromX+(c.x-c.fromX)*blend,c.fromZ+(c.z-c.fromZ)*blend);
  clampPan();if(t<1)frame();
 }
 function endResidentFollow(){
  if(!residentFocus)return;
  residentFocus=null;
  if(!view.tour)return;
  if(s.studio.pieces.some(p=>floorOf(p)===view.level))frameTour();else centerHome();
 }
 function moneyText(part){return part.ticket?'꾸미기권 1장':Object.entries(part.cost).map(([k,v])=>MATERIAL[k][0]+' '+v).join(' · ')}
 function planItems(key){
  return plans[key].pieces.map(([kind,x,z,r=0,level=1],i)=>({kind,x,z,r,level,uid:s.studio.nextId+i}));
 }
 function planCost(items){
  const total={};for(const p of items)for(const [k,v]of Object.entries(parts[p.kind].cost))total[k]=(total[k]||0)+v;
  return total;
 }
 function installGroup(items,message){
  const total=planCost(items),missing=Object.entries(total).filter(([k,v])=>s.stock[k]<v);
  if(missing.length)return missing.map(([k,v])=>MATERIAL[k][0]+' '+(v-s.stock[k])+'개').join(' · ')+' 더 필요해.';
  if(items.reduce((sum,p)=>sum+value(p).tickets,0)>s.balance.tickets)return '꾸미기권을 더 모아 줘.';
  const staged=[...s.studio.pieces];
  for(const p of items){const reason=blocked(p,null,staged);if(reason)return reason;staged.push(p)}
  for(const p of items)apply(null,p,false);
  s.studio.nextId+=items.length;s.studio.history.push({group:items.map(p=>p.uid)});if(s.studio.history.length>24)s.studio.history.shift();
  view.plan=null;view.mode='inspect';view.selected=null;save();feedback(message);return '';
 }
 function placeGardenGroup(raw,message){
  if(!Array.isArray(raw)||!raw.length||raw.some(p=>!parts[p.kind]||floorOf(p)!==1))return '1층 마당에 놓을 부품을 골라 줘.';
  const items=raw.map((p,i)=>({kind:p.kind,x:p.x,z:p.z,r:p.r||0,level:1,uid:s.studio.nextId+i}));
  return installGroup(items,message);
 }
 function applyPlan(key){
  if(s.studio.pieces.length)return;
  view.roofs=true;
  const reason=installGroup(planItems(key),plans[key].label+' 완성! 물건을 눌러 바꿔 봐.');
  if(reason){feedback(reason);return}
  if(key==='loft')toggleOverview();
 }
 function lowerFootprint(){
  return s.studio.pieces.filter(p=>parts[p.kind].layer==='floor'&&floorOf(p)===view.level-1&&
   !at(p.x,p.z,view.level).some(q=>parts[q.kind].layer==='floor'));
 }
 function copyFootprint(){
  const available=lowerFootprint();
  if(!available.length){feedback('아래층 바닥을 먼저 놓아 줘.');return}
  const items=available.map((p,i)=>({...p,level:view.level,uid:s.studio.nextId+i}));
  const total=planCost(items),missing=Object.entries(total).filter(([k,v])=>s.stock[k]<v);
  if(missing.length){feedback(missing.map(([k,v])=>MATERIAL[k][0]+' '+(v-s.stock[k])+'개').join(' · ')+' 더 필요해.');return}
  const cover=available.flatMap(p=>at(p.x,p.z,view.level-1).filter(q=>parts[q.kind].layer==='roof'));
  const coverIds=new Set(cover.map(p=>p.uid)),staged=s.studio.pieces.filter(p=>!coverIds.has(p.uid));
  const lifted=cover.map(p=>({...p,level:view.level}));
  for(const p of [...items,...lifted]){
   const reason=blocked(p,null,staged);if(reason){feedback(reason);return}staged.push(p);
  }
  for(const p of items)apply(null,p,false);
  for(let i=0;i<cover.length;i++)apply(cover[i],lifted[i],false);
  s.studio.nextId+=items.length;s.studio.history.push({extension:items.map(p=>p.uid),roofs:cover.map(p=>({...p}))});
  if(s.studio.history.length>24)s.studio.history.shift();
  view.selected=null;view.roofs=!cover.length;save();
  feedback(view.level+'층 바닥을 이었어.'+(cover.length?' 지붕도 새 층 위로 올렸어.':''));
 }
 // Render the actual pieces in each plan, with the same camera used on the lot.
 function previewPlan(canvas,key){
  const pieces=planItems(key).sort((a,b)=>floorOf(a)-floorOf(b)||order(a)-order(b));
  const images=pieces.map(p=>{const entry=imageFor(variant(p).src);return entry?.image});
  Promise.all(images.map(im=>im?.decode().catch(()=>{}))).then(()=>{
   if(!canvas.isConnected)return;
   const c=canvas.getContext('2d'),draws=[];
   for(let i=0;i<pieces.length;i++){
    const p=pieces[i],v=variant(p),im=images[i];if(!im||!im.naturalWidth)continue;
    const a=anchor(p),scale=1/(Math.SQRT2*(v.pixelsPerUnit||128));
    draws.push({p,im,x:(a.x+a.z)/2-v.anchor[0]*scale,y:(a.z-a.x)/4-(floorOf(p)-1)*TowerArt.rise-v.anchor[1]*scale,w:im.naturalWidth*scale,h:im.naturalHeight*scale});
   }
   if(!draws.length)return;
   const minX=Math.min(...draws.map(d=>d.x)),minY=Math.min(...draws.map(d=>d.y)),maxX=Math.max(...draws.map(d=>d.x+d.w)),maxY=Math.max(...draws.map(d=>d.y+d.h));
   canvas.width=430;canvas.height=220;const ratio=Math.min(404/(maxX-minX),210/(maxY-minY));
   const ox=(430-(maxX-minX)*ratio)/2-minX*ratio,oy=(220-(maxY-minY)*ratio)/2-minY*ratio;
   const joined=new Map();
   for(const level of new Set(pieces.map(floorOf)))for(const [id,g] of JoinedRoofs.connected(pieces.filter(p=>floorOf(p)===level)))joined.set(id,g);
   for(const d of draws){
    const group=joined.get(d.p.uid);
    const project=(x,z)=>({x:ox+(x+z)*ratio/2,y:oy+((z-x)/4-(floorOf(d.p)-1)*TowerArt.rise)*ratio});
    if(group)JoinedRoofs.draw(c,d.p,group,project,ratio,imageFor(ART['manor-slate'])?.image);else c.drawImage(d.im,d.x*ratio+ox,d.y*ratio+oy,d.w*ratio,d.h*ratio);
   }
  });
 }
 function planCards(c){
  const wrap=document.createElement('div');wrap.className='studio-plans';const h=document.createElement('strong');h.textContent='작은 집 도안';
  const grid=document.createElement('div');grid.className='plan-grid';wrap.append(h,grid);c.append(wrap);
  for(const [key,plan]of Object.entries(plans)){
   const b=button('','plan-card',()=>{view.plan=key;render()});b.dataset.plan=key;
   const miniature=document.createElement('canvas');miniature.ariaHidden='true';const t=document.createElement('span');t.textContent=plan.label;b.append(miniature,t);grid.append(b);previewPlan(miniature,key);
  }
 }
 function tap(px,py,fromKey=false){
  const cell=cellAt(px,py),piece=fromKey?null:hit(px,py);
  if(view.overview){
   if(scenic()&&exhibitStop==='garden'&&window.GardenLife?.tap(cell,piece))return;
   if(piece){
    const original=byUid(piece.uid);
    setFloor(floorOf(original));centerOn(original.x,original.z);
    view.cursor={x:original.x,z:original.z};inspect(original.uid);
   }
   return;
  }
  if(view.tour){
   if(view.level===1&&window.GardenLife?.tap(cell,piece))return;
   const placed=cell?at(cell.x,cell.z).filter(shown):[];
   const nearby=piece||placed.find(p=>['object','legacy','edge'].includes(parts[p.kind].layer))||placed[0];
   goPlay(nearby,cell);return;
  }
  if(view.mode==='inspect'){
   const next=piece||((cell&&at(cell.x,cell.z).filter(shown).sort((a,b)=>order(b)-order(a))[0])||null);
   view.selected=next?.uid||null;if(next)view.cursor={x:next.x,z:next.z};else if(cell)view.cursor=cell;
   feedback(next?'':cell?'이 칸에는 아직 물건이 없어.':'집터 안을 눌러 줘.');return;
  }
  if(!cell){feedback('마름모 집터 안을 눌러 줘.');return}
  view.cursor=cell;
  if(view.mode==='move'){
   const p=byUid(view.selected);if(!p)return;
   const changed=commit(p,{...p,...cell,level:view.level},'새 자리에 옮겼어.');
   if(changed){view.mode='inspect';render('새 자리에 옮겼어.')}return;
  }
  if(!view.active)return;
  const p={uid:s.studio.nextId,kind:view.active,...cell,r:view.turn,level:view.level};
  if(view.color)p.color=view.color;
  commit(null,p,parts[p.kind].label+' 놓았어.');
 }
 function turn(){
  if(view.mode==='inspect'){
   const p=byUid(view.selected);if(!p||parts[p.kind].fixed)return;
   commit(p,{...p,r:(p.r+1)%4},'방향을 돌렸어.');return;
  }
  view.turn=(view.turn+1)%4;feedback('');
 }
 function inspect(uid){view.mode='inspect';view.selected=uid;view.notice='';render();frame()}
 function choose(k,color=null,notice=''){
  const item=parts[k];if(!item||item.section==='legacy')return;
  view.overview=false;s.studio.overview=false;
  if(view.level>1&&groundOnly(item)){view.level=s.studio.level=1;centerHome()}
  view.mode='add';view.active=k;view.plan=null;view.color=TowerArt.validColor(color);view.turn=0;view.selected=null;
  const inside=['inside','kitchen','bath','bedroom','play','decor','interior'].includes(item.section);
  const underRoof=inside&&view.roofs&&s.studio.pieces.some(p=>floorOf(p)===view.level&&parts[p.kind].layer==='roof');
  if(item.layer==='roof')view.roofs=true;
  if(underRoof)view.roofs=false;
  save();
  const hint=underRoof?'집 안이 보이게 지붕을 숨겼어. 원하는 칸을 눌러 줘.':item.layer==='edge'?'놓을 칸을 고르고, 방향 버튼으로 벽이 설 변을 바꿔 봐.':'집터에서 원하는 칸을 눌러 줘.';
  feedback(notice?notice+' '+hint:hint);
 }
 function paintTarget(){
  const p=view.mode==='add'?null:byUid(view.selected);
  if(p)return {kind:p.kind,color:p.color||null,placed:true};
  return view.mode==='add'&&view.active?{kind:view.active,color:view.color||null,placed:false}:null;
 }
 function setColor(request){
  const color=TowerArt.validColor(request),target=paintTarget();
  if(!target||request&&!color)return false;
  if(target.placed){
   const p=byUid(view.selected);if((p.color||null)===color)return true;
   const next={...p};if(color)next.color=color;else delete next.color;
   return commit(p,next,color?'골라 준 색으로 칠했어.':'원래 색으로 돌렸어.');
  }
  view.color=color;Crafting.painted(target.kind,color);feedback('선택한 색으로 놓을 칸을 눌러 줘.');return true;
 }
 async function previewIcon(kind,request,turn=0){
  if(!parts[kind])return icon(kind)||'';
  const viewRecord=getArt(kind)?.views.find(v=>v.yaw===turn*90);
  const record=viewRecord?.thumbnail?{...viewRecord,src:viewRecord.thumbnail}:variant({kind,r:turn}),hex=TowerArt.validColor(request);
  if(!hex||!record.src)return record.src||'';
  const entry=imageFor(record.src);await entry.image.decode();
  return TowerArt.tinted(entry.image,hex,record.protectPoly).toDataURL('image/png');
 }
 function erase(p){
  if(commit(p,null,'쓴 재료를 모두 돌려받았어.')){view.selected=null;render('쓴 재료와 꾸미기권을 돌려받았어.')}
 }
 function setFloor(asked){
  const level=Number(asked);if(!Number.isInteger(level)||level<1||level>TowerArt.maxLevel)return;
  if(window.TouchBuilder?.locksFloor())return;
  if(view.tour)switchTour();
  if(view.overview)view.roofs=view.editRoofs??true;
  view.overview=false;view.orbit=0;editCamera=null;s.studio.overview=false;view.level=s.studio.level=level;
  view.plan=null;view.walk=null;view.bubble='';
  if(view.mode!=='move'){
   view.selected=null;view.mode='add';view.active||='floor-oak';
   if(view.mode==='add'&&view.active&&groundOnly(parts[view.active])&&level>1){view.active='floor-oak';view.color=null}
  }
  centerHome();
  pendingFloor=level;
  save();
  window.TouchBuilder?.floorChanged();
  feedback(level===1?'1층 집과 정원을 꾸며 봐.':level+'층 · 밝은 칸은 아래층 바닥이 받치고 있어.');
 }
 function toggleOverview(){
  exhibitStop='house';resetExhibitCamera();
  if(view.tour)switchTour();
  if(view.overview){
   view.overview=false;view.orbit=0;view.roofs=view.editRoofs??true;
   if(editCamera){
    Object.assign(view,{zoom:editCamera.zoom,selected:editCamera.selected,mode:editCamera.mode,cursor:editCamera.cursor});
    centerOn(editCamera.x,editCamera.z);editCamera=null;
   }else{view.selected=null;view.mode='inspect';centerHome()}
  }else{
   const u=tileWidth(canvas.clientWidth,canvas.clientHeight)*view.zoom;
   editCamera={x:startCenter+(-view.panX+2*view.panY)/u,z:startCenter+(-view.panX-2*view.panY)/u,
    zoom:view.zoom,selected:view.selected,mode:view.mode,cursor:{...view.cursor}};
   view.editRoofs=view.roofs;view.roofs=true;view.overview=true;view.orbit=0;
   view.selected=null;view.mode='inspect';
  }
  s.studio.overview=view.overview;view.plan=null;
  save();feedback(view.overview?'집을 누르면 그 층을 열어 볼 수 있어.':view.level+'층을 열었어.');
 }
 function focusGarden(x,z,span=5){
  if(view.level!==1||view.overview||view.tour)setFloor(1);
  if(!canvas||!Number.isFinite(x)||!Number.isFinite(z))return;
  const w=canvas.clientWidth,h=canvas.clientHeight,base=tileWidth(w,h);
  fitLot=false;pendingFloor=null;view.zoom=Math.max(minZoom(w,h),Math.min(3.2,Math.min(w*.86,h*1.35)/(base*Math.max(2,span))));
  centerOn(x,z);
  clampPan();renderTools();frame();
 }
 function zoom(by,from,to=from){
  if(view.overview||view.tour||!canvas)return;
  const old=view.zoom,low=minZoom(),next=Math.max(low,Math.min(3.2,old+by));
  if(by<0&&next<=low+.00001){if(!fitLot)fitAll();return}
  const rootX=canvas.clientWidth/2,rootY=canvas.clientHeight*.57;
  const start=from||{x:rootX,y:rootY},end=to||start;
  if(Math.abs(next-old)<.00001&&start.x===end.x&&start.y===end.y)return;
  fitLot=false;view.zoom=next;
  const ratio=next/old;
  view.panX=(rootX+view.panX-start.x)*ratio+end.x-rootX;
  view.panY=(rootY+view.panY-start.y)*ratio+end.y-rootY;
  clampPan();frame();refreshScaleControls();
 }
 function refreshScaleControls(){
  const minus=byId('zoom-out'),plus=byId('zoom-in'),fit=byId('fit-view');
  if(minus)minus.disabled=view.zoom<=minZoom()+.00001;
  if(plus)plus.disabled=view.zoom>=3.19999;
  if(fit)fit.textContent=fitLot?'집 가까이':'집터 한눈에';
 }
 function widget(id,label,action,disabled=false){
  const b=button(label,'studio-tool',action);b.id=id;b.disabled=disabled;return b;
 }
 function openPlotMap(){
  const dialog=document.createElement('dialog');dialog.className='plot-map';dialog.setAttribute('aria-labelledby','plot-map-title');
  dialog.innerHTML='<h2 id="plot-map-title">집터 지도</h2><p id="plot-map-tip">가고 싶은 곳을 톡 눌러 봐.</p><canvas id="plot-map-surface" width="720" height="420" tabindex="0" aria-label="집터 지도. 화살표로 이동하고 엔터로 선택" aria-describedby="plot-map-tip"></canvas><div class="plot-map-key"><span>내 집</span><span>정원 물건</span><span>보고 있는 곳</span></div><div class="plot-map-actions"></div>';
  const field=dialog.querySelector('canvas'),c=field.getContext('2d'),width=field.width,height=field.height;
  const scale=(width-56)/n,px=(x,z)=>width/2+(x+z-(n-1))*scale/2,py=(x,z)=>height/2+(z-x)*scale/4;
  const rows=new Map();
  for(const p of s.studio.pieces){
   const k=p.x+','+p.z,row=rows.get(k)||{x:p.x,z:p.z,floors:0};
   if(['floor','legacy'].includes(parts[p.kind].layer))row.floors=Math.max(row.floors,floorOf(p));
   rows.set(k,row);
  }
  const mid=cellAt(map.w/2,map.h*.57)||homeCell();
  let chosen={x:Math.round(mid.x),z:Math.round(mid.z)};
  function tile(x,z,side,fill){
   const a=px(x,z),b=py(x,z);
   c.fillStyle=fill;c.fill(pathThrough([{x:a-side/2,y:b},{x:a,y:b-side/4},{x:a+side/2,y:b},{x:a,y:b+side/4}]));
  }
  function paint(){
   c.clearRect(0,0,width,height);
   c.save();c.translate(0,8);tile((n-1)/2,(n-1)/2,scale*n,'#967b59');c.restore();
   for(let x=0;x<n;x++)for(let z=0;z<n;z++){
    const bands=(Math.floor(x/4)+Math.floor(z/4))%2;
    tile(x,z,scale+.8,bands?'#b1c985':'#a2be7d');
   }
   for(const p of [...rows.values()].sort((a,b)=>(a.z-a.x)-(b.z-b.x))){
    if(p.floors){tile(p.x,p.z,scale,'#936b49');c.save();c.translate(0,-Math.min(12,2+p.floors));tile(p.x,p.z,scale,'#cd8358');c.restore()}
    else tile(p.x,p.z,scale*.82,'#487966');
   }
   const x=px(chosen.x,chosen.z),y=py(chosen.x,chosen.z);
   c.beginPath();c.arc(x,y,15,0,2*Math.PI);c.lineWidth=9;c.strokeStyle='#fff9df';c.stroke();c.lineWidth=4.5;c.strokeStyle='#374e64';c.stroke();
  }
  function go(x,z){
   fitLot=false;view.zoom=Math.max(1,view.zoom);centerOn(x,z);clampPan();
   if(!window.TouchBuilder?.editing())view.cursor={x:Math.round(x),z:Math.round(z)};
   dialog.close();renderTools();frame();
  }
  field.onclick=e=>{
   const r=field.getBoundingClientRect(),dx=(e.clientX-r.left)*width/r.width-width/2,dy=(e.clientY-r.top)*height/r.height-height/2;
   const x=Math.round((n-1)/2+(dx-2*dy)/scale),z=Math.round((n-1)/2+(dx+2*dy)/scale);
   if(x>=0&&x<n&&z>=0&&z<n)go(x,z);
  };
  field.onkeydown=e=>{
   const d={ArrowUp:[1,-1],ArrowDown:[-1,1],ArrowLeft:[-1,-1],ArrowRight:[1,1]}[e.key];
   if(d){e.preventDefault();chosen={x:Math.max(0,Math.min(n-1,chosen.x+d[0])),z:Math.max(0,Math.min(n-1,chosen.z+d[1]))};paint()}
   if(e.key==='Enter'||e.key===' '){e.preventDefault();go(chosen.x,chosen.z)}
  };
  const bar=dialog.querySelector('.plot-map-actions');
  bar.append(widget('map-home','내 집으로',()=>{const p=homeCell();go(p.x,p.z)}),widget('map-close','닫기',()=>dialog.close()));
  dialog.addEventListener('close',()=>{dialog.remove();byId('plot-map-open')?.focus({preventScroll:true})},{once:true});
  document.body.append(dialog);paint();dialog.showModal();
 }
 function renderTools(){
  const tools=byId('board-tools');tools.replaceChildren();
  const floorTools=byId('floor-tools');floorTools.replaceChildren();
  if(EstateExhibit.enabled){
   const overview=scenic(),dock=byId('exhibit-controls'),destination=overview?dock:byId('scene');
   document.body.classList.toggle('exhibit-overview',overview);
   if(overview)byId('scene').dataset.camera=exhibitStop;else delete byId('scene').dataset.camera;
   if(floorTools.parentNode!==destination)destination.append(floorTools,tools);
   dock.hidden=!overview;
   exhibitStoreys=null;
  }
  floorTools.hidden=view.tour;
  const select=document.createElement('select');select.id='floor-select';select.setAttribute('aria-label','꾸밀 층 선택');
  const built=new Set(s.studio.pieces.map(floorOf));
  if(scenic()){
   const intro=new Option('층 구경하기','',true,true);intro.disabled=true;select.append(intro);
  }
  for(let level=1;level<=TowerArt.maxLevel;level++){
   const option=document.createElement('option');option.value=level;option.textContent=level+'층'+(level===1?' · 정원':built.has(level)?' · 지은 층':'');
   option.selected=!scenic()&&level===view.level;select.append(option);
  }
  select.onchange=()=>setFloor(select.value);
  const all=widget('tower-overview',view.overview?'층 꾸미기':'집 전체 보기',toggleOverview);
  all.setAttribute('aria-pressed',String(view.overview));
  floorTools.append(select);if(built.size||view.overview)floorTools.append(all);
  if(built.size&&!view.tour){
   const spin=widget('house-orbit','3D 둘러보기',()=>HouseOrbit.open({structure,frame,level:view.level,overview:view.overview||spin.dataset.fullHouse==='true',
    pieces:s.studio.pieces,garden:s.studio.gardenLife,imageFor,roofs:view.roofs,frontOpen:view.frontOpen,edit(p){
     setFloor(floorOf(p));view.cursor={x:p.x,z:p.z};inspect(p.uid);
    }}));
   spin.hidden=!GardenLandscape.ready;floorTools.append(spin);
  }
  if((view.tour||view.overview)&&s.studio.pieces.length){
   tools.append(widget('postcard-open','집 사진 찍기',()=>HousePostcard.open(draw,cache)));
  }
  if(view.overview&&!scenic()&&s.studio.pieces.length){
   const rotate=widget('orbit-view','↻ 집 돌려 보기',()=>{
    view.orbit=(view.orbit+1)%4;
    const sides=['처음 보던 쪽','오른쪽','뒤쪽','왼쪽'];
    byId('feedback').textContent=sides[view.orbit]+'에서 본 집이야.';
    frame();
   });
   rotate.setAttribute('aria-label','집을 90도 돌려 보기');tools.prepend(rotate);
  }
  if(built.size||parts[view.active]?.layer==='roof'){
   const roofs=widget('roof-toggle',view.roofs?'지붕 숨기기':'지붕 보기',()=>{view.roofs=!view.roofs;renderTools();frame()});
   roofs.setAttribute('aria-pressed',String(!view.roofs));tools.append(roofs);
  }
  if(view.frontOpen||s.studio.pieces.some(p=>(view.overview||floorOf(p)===view.level)&&frontWall(p))){
   const open=widget('front-toggle',view.frontOpen?'앞벽 닫기':'앞벽 열기',()=>{view.frontOpen=!view.frontOpen;renderTools();frame()});
   open.setAttribute('aria-pressed',String(view.frontOpen));tools.append(open);
  }
  if(!view.tour&&!view.overview){
   const minus=widget('zoom-out','−',()=>{
    if(view.zoom/1.45<=minZoom()+.00001)fitAll();else zoom(view.zoom/1.45-view.zoom);
   }),plus=widget('zoom-in','＋',()=>zoom(view.zoom*.45));minus.ariaLabel='축소';plus.ariaLabel='확대';
   const atlas=widget('plot-map-open','집터 지도',openPlotMap);atlas.setAttribute('aria-haspopup','dialog');tools.prepend(atlas);
   tools.append(minus,plus,widget('fit-view','집터 한눈에',()=>{
    if(!fitLot){fitAll();return}
    centerHome();frameEditedFloor(view.level);renderTools();frame();
   }));
   refreshScaleControls();
   if(s.studio.history.length)tools.append(widget('undo-edit','↶ 되돌리기',undo));
  }
  byId('visit').textContent=view.tour?'꾸미기로 돌아가기':'우리 집 생활';
  window.GardenLife?.toolbar(byId('visit').parentElement);
 }
 function setup(){
  if(uiReady)return;uiReady=true;canvas=byId('lot-canvas');ctx=canvas.getContext('2d');
  view.level=floorOf(s.studio);view.overview=s.studio.overview===true;
  if(!view.overview&&s.studio.pieces.length){const home=homeCell();centerOn(home.x,home.z);view.cursor={x:home.x,z:home.z};pendingFloor=view.level}
  if(EstateExhibit.enabled){
   const dock=document.createElement('div');dock.id='exhibit-controls';dock.hidden=true;byId('lesson').append(dock);
   const name=document.createElement('h2');name.id='exhibit-scene-name';name.textContent='별시계 정원 저택';byId('scene').append(name);
  }
  const floors=document.createElement('nav');floors.id='floor-tools';floors.setAttribute('aria-label','집의 층');byId('scene').append(floors);
  const speechBox=document.createElement('span');speechBox.id='bird-speech';speechBox.setAttribute('role','status');speechBox.hidden=true;byId('studio-board').append(speechBox);
  if(window.TouchBuilder){
   window.TouchBuilder.attach({canvas,view,parts,n,cellAt,hit,at,shown,order,point,blocked,floorDependency,groundOnly,commit,inspect,feedback,frame,draw,centerOn,clampPan,zoom,tap,turn,byUid,icon,renderTools});
  }else{
  let drag=null;
  const pos=e=>{const b=canvas.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}};
  canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;if(map.w!==canvas.clientWidth||map.h!==canvas.clientHeight)draw();const a=pos(e);drag={...a,px:view.panX,py:view.panY,moved:false};canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{const a=pos(e);
   if(drag&&!view.overview&&!view.tour&&(drag.moved||Math.hypot(a.x-drag.x,a.y-drag.y)>7)){
    drag.moved=true;view.panX=drag.px+a.x-drag.x;view.panY=drag.py+a.y-drag.y;clampPan();frame();
   }else if(!drag&&!view.tour&&e.pointerType==='mouse'){const c=cellAt(a.x,a.y);if(c){view.cursor=c;frame()}}
  });
  canvas.addEventListener('pointerup',e=>{if(!drag||!e.isPrimary)return;const moved=drag.moved,a=pos(e);drag=null;if(!moved)tap(a.x,a.y)});
  canvas.addEventListener('pointercancel',()=>{drag=null});
  }
  const pointerPosition=e=>{const b=canvas.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}};
  canvas.addEventListener('wheel',e=>{
   if(view.overview||view.tour)return;e.preventDefault();
   const unit=e.deltaMode===1?16:e.deltaMode===2?canvas.clientHeight:1;
   const factor=Math.exp(-Math.max(-180,Math.min(180,e.deltaY*unit))*.0022);
   zoom(view.zoom*(factor-1),pointerPosition(e));
  },{passive:false});
  canvas.addEventListener('keydown',e=>{
   if(window.TouchBuilder?.key(e))return;
   const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(d){e.preventDefault();view.cursor={x:Math.max(0,Math.min(n-1,view.cursor.x+d[0])),z:Math.max(0,Math.min(n-1,view.cursor.z+d[1]))};if(view.tour)goPlay(null,view.cursor);frame()}
   if(e.key==='Enter'||e.key===' '){e.preventDefault();const p=point(view.cursor.x,view.cursor.z);tap(p.x,p.y,true)}
   if(e.key.toLowerCase()==='r'&&!view.tour)turn();
   if(e.key==='Escape'){if(view.tour)switchTour();else inspect(null)}
  });
  new ResizeObserver(frame).observe(canvas);byId('visit').onclick=switchTour;
 }
 function slot(p){return parts[p.kind].layer==='edge'?heading[p.r]+'쪽 경계':{floor:'바닥',roof:'지붕',ground:'바닥 장식',object:'물건',legacy:'예전 집'}[parts[p.kind].layer]}
 function tileLabel(p){return String.fromCharCode(65+p.x)+(p.z+1)}
 function toolButton(parent,label,id,fn,disabled=false){const b=button(label,'studio-action',fn);b.id=id;b.disabled=disabled;parent.append(b);return b}
 function remodel(original){
  const eligible=item=>item.layer==='edge'?['structure','wall'].includes(item.section):['floor','roof'].includes(item.layer);
  const layer=parts[original.kind].layer;
  const options=Object.values(parts).filter(p=>p.layer===layer&&eligible(p));
  const dialog=document.createElement('dialog');dialog.id='remodel';dialog.setAttribute('aria-label','우리 집 부품 바꾸기');
  dialog.innerHTML='<div class="remodel-options"></div><div class="remodel-actions"><p role="status"></p>'+
    '<button id="remodel-back">그만 보기</button><button id="remodel-place">이걸로 바꾸기</button></div>';
  const items=dialog.firstChild,place=dialog.querySelector('#remodel-place'),status=dialog.querySelector('p');
  const old=value(original);
  function preview(item){
   sample={...original,kind:item.id};
   if(item.id!==original.kind){delete sample.floral;delete sample.tone}
   const next=value(sample),spend=[],refund=[],missing=[];
   for(const k of materials){
    const delta=(next.cost[k]||0)-(old.cost[k]||0);
    if(delta>0)spend.push(MATERIAL[k][0]+' '+delta+'개');
    if(delta<0)refund.push(MATERIAL[k][0]+' '+(-delta)+'개');
    if(delta>s.stock[k])missing.push(MATERIAL[k][0]+' '+(delta-s.stock[k])+'개');
   }
   if(next.tickets<old.tickets)refund.push('꾸미기권 '+(old.tickets-next.tickets)+'장');
   if(next.tickets>old.tickets)spend.push('꾸미기권 '+(next.tickets-old.tickets)+'장');
   if(next.tickets>old.tickets+s.balance.tickets)missing.push('꾸미기권');
   for(const b of items.children)b.setAttribute('aria-pressed',String(item.id===b.dataset.kind));
   place.disabled=!!missing.length||item.id===original.kind;
   status.textContent=original.kind===item.id?'지금 모습이야. 다른 모양을 눌러 봐.':
    missing.length?missing.join(', ')+' 더 모으면 바꿀 수 있어.':
    (spend.length?spend.join(', ')+' 사용':'더 필요한 재료 없음')+(refund.length?' · '+refund.join(', ')+' 돌려받기':'');
   frame();
  }
  for(const item of options){
   const b=button(item.label,'',()=>preview(item));b.dataset.kind=item.id;
   const art=new Image();art.alt='';art.src=icon(item.id);b.prepend(art);items.append(b);
  }
  function close(){sample=null;dialog.close();dialog.remove();frame()}
  dialog.oncancel=e=>{e.preventDefault();close()};
  dialog.querySelector('#remodel-back').onclick=close;
  place.onclick=()=>{
   const next=sample;close();
   if(next&&byUid(original.uid)===original)commit(original,next,'같은 자리에 새 부품을 끼웠어!');
  };
  document.body.append(dialog);dialog.showModal();preview(parts[original.kind]);
  items.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'center'});
 }
 function panel(){
  const c=byId('content');c.replaceChildren();
  if(view.tour&&window.ResidentLife?.active){ResidentLife.panel(c);return}
  if(window.TouchBuilder?.panel(c))return;
  if(scenic()){
   const gallery=document.createElement('div');gallery.className='exhibit-gallery';
   const name=document.createElement('h2');name.textContent='별시계 정원 저택';
   const stops=document.createElement('div');stops.className='exhibit-stops';stops.setAttribute('role','group');stops.ariaLabel='견본집 구경할 곳';
   for(const [stop,label] of [['house','집 전체'],['tower','시계탑'],['garden','기차 정원']]){
    const b=toolButton(stops,label,'exhibit-'+stop,()=>{
     exhibitStop=stop;resetExhibitCamera();render();byId('exhibit-'+stop).focus({preventScroll:true});
    });
    b.setAttribute('aria-pressed',String(exhibitStop===stop));
   }
   gallery.append(name,stops);c.append(gallery);return;
  }
  if(view.overview){
   const title=document.createElement('strong');title.className='tower-title';
   const levels=s.studio.pieces.map(floorOf);
   title.textContent=levels.length?Math.max(...levels)+'층 집 전체 보기':'집 전체 보기';
   const section=document.createElement('div');section.className='studio-selection';section.append(title);
   toolButton(section,view.level+'층 돌아가기','back-to-floor',toggleOverview);window.TouchBuilder?.houseButton(section);c.append(section);return;
  }
  if(view.plan&&!s.studio.pieces.length){
   const key=view.plan,plan=plans[key],items=planItems(key);
   const box=document.createElement('div');box.className='plan-preview';c.append(box);
   const h=document.createElement('h2');h.className='work-title';h.textContent=plan.label;
   const cv=document.createElement('canvas');cv.ariaHidden='true';const cost=document.createElement('p');cost.className='studio-hint';cost.textContent=items.length+'개 부품 · '+moneyText({cost:planCost(items)});
   box.append(h,cv,cost);previewPlan(cv,key);toolButton(box,'이 도안으로 짓기','apply-plan',()=>applyPlan(key));toolButton(box,'돌아가기','cancel-plan',()=>{view.plan=null;render()});return;
  }
  const modes=document.createElement('div');modes.className='studio-mode';
  const firstLot=!s.studio.pieces.length&&view.level===1&&view.mode==='add'&&!s.craftPlan;
  if(firstLot){
   modes.classList.add('first-lot-actions');
   toolButton(modes,'첫 부품 고르기','estate-catalog-open',()=>EstateUI.openCatalog());
   const goal=toolButton(modes,'장미 아치 만들기','first-rose',()=>EstateUI.openCatalog('rose-arch'));
   const preview=new Image();preview.alt='';preview.src=icon('rose-arch');goal.prepend(preview);
  }else{
   const add=toolButton(modes,'부품 놓기','add-mode',()=>{view.mode='add';view.selected=null;view.active=view.active||'floor-oak';feedback('')});
   const select=toolButton(modes,'옮기기·고치기','edit-mode',()=>inspect(null));
   if(window.EstateUI)toolButton(modes,'전체 부품 도감','estate-catalog-open',()=>window.EstateUI.openCatalog());
   add.setAttribute('aria-pressed',String(view.mode==='add'));select.setAttribute('aria-pressed',String(view.mode!=='add'));
  }
  c.append(modes);
  if(view.mode!=='add'){
   const selected=byUid(view.selected);
   const wrap=document.createElement('div');wrap.className='studio-selection';c.append(wrap);
   const h=document.createElement('h2');h.className='work-title';h.textContent=selected?parts[selected.kind].label:'고칠 물건을 눌러 줘';wrap.append(h);
   if(!selected){const help=document.createElement('p');help.className='studio-hint';help.textContent='옮길 물건을 톡 눌러 봐. 아래 가려진 물건은 지붕을 숨기면 보여.';wrap.append(help);window.TouchBuilder?.editTools(wrap);return}
   const description=document.createElement('p');description.className='studio-hint';
   description.textContent=floorOf(selected)+'층 · '+tileLabel(selected)+' · '+slot(selected)+(view.mode==='move'?' · 새 자리를 눌러 줘.':'');wrap.append(description);
   const actions=document.createElement('div');actions.className='studio-action-row';wrap.append(actions);
   if(view.mode==='move'){toolButton(actions,'이동 취소','cancel-move',()=>inspect(selected.uid));return}
   const kind=parts[selected.kind];
   if(['floor','roof'].includes(kind.layer)||kind.layer==='edge'&&['wall','structure'].includes(kind.section))
    toolButton(actions,kind.layer==='edge'?'창·문·벽 바꾸기':kind.layer==='floor'?'바닥 바꾸기':'지붕 바꾸기','remodel-open',()=>remodel(selected));
   toolButton(actions,'옮기기','move',()=>{const dep=floorDependency(selected);if(dep){feedback(dep);return}if(window.TouchBuilder){window.TouchBuilder.movePiece(selected);return}view.mode='move';feedback('층과 자리를 고르면 옮길 수 있어.')});
   if(window.EstateUI)toolButton(actions,'색 고르기','estate-paint-open',()=>window.EstateUI.openPaint());
   if(!parts[selected.kind].fixed)toolButton(actions,'↻ 돌리기','rotate-piece',turn);
   toolButton(actions,'거두기 · 환급','remove',()=>erase(selected));
   if(parts[selected.kind].layer==='roof'||selected.kind==='legacy-house'){
    const paid=selected.floral||selected.tone==='floral';
    toolButton(actions,paid?'꽃무늬 빼기 · 1장 환급':'꽃무늬 입히기 · 1장','floral-finish',()=>{
     const next={...selected};
     if(selected.kind==='legacy-house'){if(paid){next.tone=next.baseTone||'terra';delete next.baseTone}else{next.baseTone=next.tone||'terra';next.tone='floral'}}
     else next.floral=!paid;
     commit(selected,next,paid?'꾸미기권 1장을 돌려받았어.':'꽃무늬 지붕이 됐어!');
    },!paid&&!s.balance.tickets);
   }
   const stack=at(selected.x,selected.z);
   if(stack.length>1){const menu=document.createElement('div');menu.className='studio-layers';menu.setAttribute('role','group');menu.ariaLabel='이 칸의 부품';
    for(const p of stack){const b=button(slot(p)+' · '+parts[p.kind].label,'',()=>inspect(p.uid));b.dataset.layerUid=p.uid;b.setAttribute('aria-pressed',String(p.uid===selected.uid));menu.append(b)}wrap.append(menu)}
   window.TouchBuilder?.editTools(wrap);return;
  }
  const tabs=document.createElement('div');tabs.className='studio-tabs';tabs.setAttribute('role','group');tabs.ariaLabel='부품 종류';
  for(const [k,label]of Object.entries(sections)){
   const b=button(label,'',()=>{view.category=k;view.active=null;view.notice='';render();tabs.focus?.()});b.dataset.category=k;
   const samples={first:'star-lantern',floor:'floor-oak',wall:'wall-door',roof:'roof-tile',inside:'bed-quilt',garden:'tree-apple',special:'rail-straight'};
   const sample=icon(samples[k]);
   if(sample){const img=new Image();img.src=sample;img.alt='';img.className='section-art';b.prepend(img)}
   b.setAttribute('aria-pressed',String(view.category===k));tabs.append(b)
  }c.append(tabs);
  if(view.category==='first'&&!s.studio.pieces.length&&view.level===1)planCards(c);
  const ids=view.category==='first'?[...first]:Object.keys(parts).filter(k=>parts[k].section===view.category);
  if(view.active&&!ids.includes(view.active))ids.unshift(view.active);
  const grid=document.createElement('div');grid.className='studio-catalog';c.append(grid);
  const active=parts[view.active];
  for(const id of ids){const item=parts[id],deficit=Object.entries(item.cost).some(([k,v])=>s.stock[k]<v)||(item.ticket&&s.balance.tickets<1);
   const b=button('','studio-item'+(deficit?' limited':'')+(id===view.active?' selected':''),()=>choose(id));b.dataset.pick=id;b.setAttribute('aria-pressed',String(view.active===id));
   const img=new Image();img.alt='';const thumb=icon(id);if(thumb)img.src=thumb;
   if(id===view.active&&view.color)previewIcon(id,view.color).then(src=>{if(img.isConnected)img.src=src});
   const name=document.createElement('strong');name.textContent=item.label;const cost=document.createElement('small');cost.textContent=moneyText(item);b.append(img,name,cost);grid.append(b)
  }
  if(view.category==='special'){
   const finish=button('','studio-item',()=>{
    const available=s.studio.pieces.some(p=>parts[p.kind].layer==='roof'||p.kind==='legacy-house');
    if(!available){feedback('먼저 바닥에 지붕을 놓아 줘. 지은 지붕을 꽃무늬로 바꿀 수 있어.');return}
    view.roofs=true;view.mode='inspect';view.selected=null;feedback('집터의 지붕을 누르고 꽃무늬 입히기를 골라 줘.');
   });
   finish.dataset.finish='floral';const img=new Image();img.alt='';img.src=icon('roof-floral');
   const name=document.createElement('strong');name.textContent='꽃무늬 지붕';const cost=document.createElement('small');cost.textContent='지은 지붕 · 꾸미기권 1장';
   finish.append(img,name,cost);grid.append(finish);
  }
  if(active){
   const controls=document.createElement('div');controls.className='studio-controls';const name=document.createElement('strong');name.textContent=active.label;controls.append(name);
   if(window.EstateUI)toolButton(controls,'색 고르기','estate-paint-open',()=>window.EstateUI.openPaint());
   if(!active.fixed){const label=active.layer==='edge'?heading[view.turn]+'쪽 벽':(view.turn*90)+'°';
    toolButton(controls,'↻ '+label,'rotate-draft',turn)}
   c.append(controls);
  }
  if(view.level>1){
   const footprint=lowerFootprint();
   if(footprint.length){
    const cost=moneyText({cost:planCost(footprint)});
    const copy=toolButton(c,'한 층 증축 · '+cost,'copy-floor',copyFootprint);copy.classList.add('tower-copy');copy.title='아래층의 바닥을 복사하고 지붕을 한 층 올려요.';
   }
  }
 }
 function renderBoard(){
  if(EstateExhibit.enabled)resetExhibitCamera();
  window.TouchBuilder?.sync();
  setup();byId('inventory').innerHTML=materialCounts(s.stock);byId('scene-state').textContent=s.studio.pieces.length+'개 놓음';
  renderTools();frame();
 }
 function resetUI(){window.ResidentLife?.leave();residentFocus=null;window.TouchBuilder?.reset();editCamera=null;fitLot=false;Object.assign(view,{category:'first',active:'floor-oak',mode:'add',plan:null,turn:0,selected:null,roofs:true,frontOpen:false,zoom:1,panX:0,panY:0,cursor:{x:5,z:5},tour:false,bubble:'',walk:null,level:1,color:null,overview:false,orbit:0});document.body.classList.remove('touring');speech('')}
 return {materials,starter,parts,make,migrate,panel,renderBoard,resetUI,icon,point:worldPoint,cameraCell,view,size:n,followResident,endResidentFollow,lifeCamera,
  exitTour(){if(view.tour)switchTour()},setFloor,toggleOverview,choose,setColor,previewIcon,paintTarget,placeGardenGroup,frame,focusGarden};
})();
