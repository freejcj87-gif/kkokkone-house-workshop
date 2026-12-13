// The resident moves between reachable floor cells. The house remains editable and
// furniture activities always resolve against the pieces in the current save.
window.ResidentLife=(()=>{
 const directions=[[0,-1],[1,0],[0,1],[-1,0]];
 const looks=ResidentCloset.defaults;
 const labels={read:'책 읽기',music:'연주하기',rest:'쉬기',eat:'간식 먹기',play:'장난감 놀이'};
 const doing={read:'책을 읽고 있어.',music:'곡을 연주하고 있어.',rest:'편하게 쉬고 있어.',eat:'간식을 먹고 있어.',play:'장난감을 가지고 놀고 있어.'};
 let run=null,closet=null,timer=0,status='',suppressed=false;
 const key=(x,z)=>x+','+z;
 const seam=(a,b)=>[a,b].sort().join('/');
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 function record(){
  return s.studio.resident||(s.studio.resident={style:{...looks},name:'나',auto:true,positions:{}});
 }
 function activity(p){
  const id=p.kind;
  if(/piano|harp|violin|drum|xylophone|guitar|music|gramophone/.test(id))return 'music';
  if(/bookshelf|bookcase|books-cart|books-|book-|desk|reading/.test(id))return 'read';
  if(id!=='bed-table'&&/bed-|bunk|canopy|sofa|chaise|couch|armchair|rocker$|bench|pillow|inside-bed|chair/.test(id))return 'rest';
  if(/table|dining|kitchen|fridge|baker|stove|teapot|teacart|teaset/.test(id))return 'eat';
  if(/toy|puppet|carousel|rocking-horse|globe|dollhouse|teddy|play-|planetarium|telescope|swing|slide/.test(id))return 'play';
  return null;
 }
 function floorSpace(level){
  const pieces=s.studio.pieces.filter(p=>TowerArt.level(p)===level);
  const floors=new Set(pieces.filter(p=>Studio.parts[p.kind]?.layer==='floor').map(p=>key(p.x,p.z)));
  const solid=new Set(),walls=new Set();
  for(const p of pieces){
   const layer=Studio.parts[p.kind]?.layer;
   if(layer==='edge'&&!/door|gate|arch|entry/.test(p.kind)){
    const [dx,dz]=directions[p.r||0];walls.add(seam(key(p.x,p.z),key(p.x+dx,p.z+dz)));
   }
   if(layer==='object'||layer==='legacy'||/^rail-(straight|curve)$/.test(p.kind))solid.add(key(p.x,p.z));
  }
  const cells=new Map();
  for(let x=0;x<Studio.size;x++)for(let z=0;z<Studio.size;z++){
   const k=key(x,z);
   if((floors.size?floors.has(k):level===1)&&!solid.has(k))cells.set(k,{x,z});
  }
  return {cells,walls,pieces,floors};
 }
 const nearest=(cells,point)=>[...cells.values()].reduce((best,p)=>!best||Math.hypot(p.x-point.x,p.z-point.z)<Math.hypot(best.x-point.x,best.z-point.z)?p:best,null);
 function routeTo(target,fixture){
  const {cells,walls}=run.space,origin=nearest(cells,run.pos);
  if(!origin)return null;
  const start=key(origin.x,origin.z),to=key(target.x,target.z),queue=[origin],prev=new Map([[start,null]]);
  let nextBest=null;
  const dock=fixture&&LivingRig.dock(target);
  const front=dock&&!dock.bed?directions[(2-(target.r||0)+4)%4]:null;
  for(let i=0;i<queue.length;i++){
   const a=queue[i],here=key(a.x,a.z);
   const reached=fixture?Math.abs(a.x-target.x)+Math.abs(a.z-target.z)===1&&!walls.has(seam(here,to)):here===to;
   if(reached){
    const path=[];for(let k=here;k!==null;k=prev.get(k))path.unshift(cells.get(k));
    if(!front||a.x===target.x+front[0]&&a.z===target.z+front[1])return path;
    nextBest??=path;
   }
   for(const [dx,dz] of directions){
    const next=key(a.x+dx,a.z+dz);
    if(cells.has(next)&&!prev.has(next)&&!walls.has(seam(here,next))){prev.set(next,here);queue.push(cells.get(next))}
   }
  }
  return nextBest;
 }
 function notify(msg){
  status=msg;const out=document.getElementById('resident-status');if(out&&out.textContent!==msg)out.textContent=msg;
 }
 function remember(){
  if(!run?.pos||run.world!==s.studio)return;
  const cell=nearest(run.space.cells,run.pos);if(cell){const r=record();r.positions||={};r.positions[run.level]={...cell,heading:run.heading};save()}
 }
 function begin(level){
  leave();suppressed=false;const r=record(),space=floorSpace(level),last=r.positions?.[level];
  const target=last||space.pieces.find(p=>p.kind.includes('door'))||space.pieces.find(p=>activity(p))||{x:5,z:5};
  const pos=nearest(space.cells,target);
  run={world:s.studio,space,level,pos:pos&&{...pos},heading:Number.isFinite(last?.heading)?last.heading:-Math.PI/4,
   action:'idle',time:0,start:0,path:[],goal:null,until:performance.now()+2700,lastUid:0,pausedAt:0};
  document.body.classList.add('residing');
  notify(pos?'가구나 가고 싶은 자리를 눌러 봐.':'캐릭터가 설 수 있는 빈 바닥 한 칸을 만들어 줘.');
 }
 function leave(){
  if(run){remember();Studio.endResidentFollow()}clearTimeout(timer);timer=0;run=null;
  document.body.classList.remove('residing');if(closet?.open)closet.close();
 }
 function schedule(ms){if(timer||!run||document.hidden)return;timer=setTimeout(()=>{timer=0;Studio.frame()},ms)}
 function arrive(now){
  const goal=run.goal;run.path=[];run.start=now;run.enterYaw=run.heading;
  if(goal){
   run.action=activity(goal)||'idle';
   run.heading=LivingRig.dock(goal)?.yaw??Math.atan2(goal.x-run.pos.x,goal.z-run.pos.z);
   if(run.action==='read'&&goal.kind!=='desk')run.heading=-Math.PI*.22;
   notify(Studio.parts[goal.kind].label+'에서 '+(doing[run.action]||'구경하고 있어.'));run.lastUid=goal.uid;
  }else{run.action='idle';notify('도착했어.')}
  run.until=now+(goal?5500:3400);remember();
 }
 // Round corners inside the current free tile. The sampled arc length drives
 // step phase, so changes in frame rate cannot alter the number of steps.
 function curve(points){
  if(points.length<3)return points;
  const out=[points[0]],lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t});
  for(let i=1;i<points.length-1;i++){
   const a=points[i-1],b=points[i],c=points[i+1];
   const d=Math.min(.24,.32*Math.hypot(a.x-b.x,a.z-b.z),.32*Math.hypot(c.x-b.x,c.z-b.z));
   if(Math.abs((a.x-b.x)*(c.z-b.z)-(a.z-b.z)*(c.x-b.x))<.001){out.push(b);continue}
   const u=lerp(b,a,d/Math.hypot(a.x-b.x,a.z-b.z)),v=lerp(b,c,d/Math.hypot(c.x-b.x,c.z-b.z));
   for(let n=0;n<=6;n++){const f=n/6;out.push(lerp(lerp(u,b,f),lerp(b,v,f),f))}
  }
  out.push(points.at(-1));return out;
 }
 function startPath(target,fixture){
  if(!run?.pos||!target)return false;
  const path=routeTo(target,fixture);if(!path)return false;
  const points=curve([{...run.pos},...path.map(p=>({...p}))].filter((p,i,all)=>!i||Math.hypot(p.x-all[i-1].x,p.z-all[i-1].z)>.01));
  const now=performance.now();
  if(!reduced()&&run.action!=='walk'&&run.goal&&run.last?.blend>0){
   run.exit={pose:run.last,at:now,duration:Math.max(220,run.last.blend*710)};
  }
  run.path=points;run.length=0;run.fromYaw=run.heading;
  for(let i=1;i<points.length;i++){
   const d=Math.hypot(points[i].x-points[i-1].x,points[i].z-points[i-1].z);run.length+=d;points[i].end=run.length;points[i].span=d;
  }
  run.goal=fixture;run.start=run.exit?run.exit.at+run.exit.duration:now;run.action='walk';
  const first=points[1]||points[0];
  run.turn=LivingRig.delta(run.heading,Math.atan2(first.x-points[0].x,first.z-points[0].z));
  run.pivot=Math.abs(run.turn)*.118;
  run.ramp=Math.min(.29,run.length/1.24);run.duration=run.length/1.24+run.ramp;
  notify(fixture?Studio.parts[fixture.kind].label+' 쪽으로 가는 중이야.':'걸어가는 중이야.');
  if(reduced()||points.length<2&&!run.exit){run.exit=null;run.pos={...points[points.length-1]};arrive(now)}
  Studio.frame();return true;
 }
 function choose(p,cell){
  if(!run)return;
  const target=p&&activity(p)?p:null;
  if(!startPath(target||cell,target))notify('거기까지 가는 길이 없어. 이어진 빈 바닥을 눌러 봐.');
 }
 function fixtures(){return run.space.pieces.filter(p=>activity(p))}
 function automatic(now){
  const items=fixtures(),last=items.findIndex(p=>p.uid===run.lastUid);
  for(let i=1;i<=items.length;i++){const p=items[(last+i)%items.length];if(startPath(p,p))return}
  const around=[...run.space.cells.values()].filter(p=>{const d=Math.hypot(run.pos.x-p.x,run.pos.z-p.z);return d>1&&d<=3});
  if(around.length){
   const first=Math.floor(now/1000)%around.length;
   for(let i=0;i<around.length;i++)if(startPath(around[(first+i)%around.length],null))return;
  }
  run.until=now+5000;
 }
 function freeze(pause){
  if(!run)return;
  if(pause&&!run.pausedAt)run.pausedAt=performance.now();
  if(!pause&&run.pausedAt){const elapsed=performance.now()-run.pausedAt;run.start+=elapsed;run.until+=elapsed;if(run.exit)run.exit.at+=elapsed;run.pausedAt=0;Studio.frame()}
 }
 document.addEventListener('visibilitychange',()=>freeze(document.hidden||!!closet?.open));
 window.addEventListener('pagehide',remember);
 function actor(env){
  if(!run||run.world!==s.studio||s.mode!=='build'||env.level!==run.level||!run.pos)return null;
  const now=run.pausedAt||performance.now();
  let phase=0,walk=0,travel=0;
  const still=reduced();
  if(run.exit&&now>=run.start)run.exit=null;
  if(run.action==='walk'&&!run.exit&&run.path.length<2)arrive(now);
  if(run.action==='walk'&&!run.exit&&run.path.length>1){
   const {path,ramp,duration,pivot}=run;
   const t=still?duration:Math.min(duration,(now-run.start)/1000-pivot);
   const length=t<=0?0:t<ramp?.62*t*t/ramp:t>duration-ramp?run.length-.62*(duration-t)**2/ramp:1.24*(t-ramp*.5);
   travel=length;walk=Math.max(0,Math.min(1,t/ramp,(duration-t)/ramp));
   const i=path.findIndex((p,i)=>i&&p.end>=length);
   if(i>0){
    const a=path[i-1],b=path[i],f=1-(b.end-length)/b.span;
    run.pos={x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f};
    const angle=Math.atan2(b.x-a.x,b.z-a.z),next=path[i+1];
    run.heading=t<0?run.fromYaw+LivingRig.smooth(1+t/pivot)*run.turn:angle;
    if(t>=0&&next)run.heading+=LivingRig.delta(angle,Math.atan2(next.x-b.x,next.z-b.z))*f;
    phase=Math.floor(length*14)%8;
   }
   if(t>=duration){run.pos={...path.at(-1)};arrive(now)}
  }
  if(!run.pausedAt){
   if(run.action!=='walk'&&record().auto!==false&&now>=run.until)automatic(now);
   if(run.action==='walk'||!still&&run.action!=='idle')schedule(run.action==='rest'&&now-run.start>1400?90:33);
   else if(!still)schedule(100);
   else if(record().auto!==false)schedule(Math.min(1000,Math.max(50,run.until-now)));
  }
  const {action,pos,goal,heading}=run,style=record().style||looks;
  if(action!=='walk'&&!reduced())phase=Math.floor((now-run.start)/210)%8;
  let x=pos.x,z=pos.z,elevation=0;
  if(action==='rest'&&goal){
   // Rest on the mattress/cushion; the walking route ends in the adjacent free cell.
   x=goal.x;z=goal.z;elevation=.29;
  }
  const pianoSeat=action==='music'&&goal?.kind.includes('piano');
  if(pianoSeat){x+=(goal.x-x)*.39;z+=(goal.z-z)*.39}
  const clock=still?0:Math.max(0,(now-run.start)/1000);
  let figure={type:'kid',action,style:{...looks,...style},x:pos.x,z:pos.z,base:(run.level-1)*Construction.rise+.006,level:run.level,
   time:clock,travel,walk,goal:action==='walk'?null:goal,heading,still,blend:still?1:LivingRig.smooth(clock/(action==='rest'?1.32:.86))};
  if(run.exit){
   const a=run.exit,f=LivingRig.smooth((now-a.at)/a.duration);
   figure={...a.pose,blend:a.pose.blend*(1-f),style:figure.style};
  }else if(goal&&action!=='walk'&&!still){
   figure.heading=run.enterYaw+LivingRig.delta(run.enterYaw,heading)*LivingRig.smooth(clock/.38);
  }
  run.last=figure;
  const current=LivingRig.pose(figure);
  if(!env.orbit&&record().follow!==false)Studio.followResident(current.x,current.z);
  if(env.orbit)return {figure};
  const at=env.point(x,z),depth=z-x+(action==='rest'?.65:.12);
  const unit=env.tw/Math.SQRT2,bodyY=at.y-elevation*unit*.866;
  const sight=[[at.x,bodyY-unit*.58],[at.x-unit*.095,bodyY-unit*.44],[at.x+unit*.095,bodyY-unit*.44],[at.x,bodyY-unit*.30]];
  return {depth,sight,pos:{x,z},figure,draw(c){
   const img=ResidentArt.picture(style,heading,action,phase),u=env.tw/Math.SQRT2,w=u/.99;
   c.save();c.fillStyle='rgba(49,43,35,.20)';c.beginPath();c.ellipse(at.x,at.y-elevation*u*.866,u*.17,u*.052,-.08,0,2*Math.PI);c.fill();
   if(pianoSeat){
    c.save();c.translate(at.x,at.y);c.scale(u,u);c.lineWidth=.022;c.lineCap='round';c.strokeStyle='#75513c';
    for(const dx of [-.105,.105]){c.beginPath();c.moveTo(dx*.88,-.16);c.lineTo(dx,-.015);c.stroke()}
    c.fillStyle='#966849';c.beginPath();c.ellipse(0,-.154,.145,.047,0,0,7);c.fill();
    c.fillStyle='#b68060';c.beginPath();c.ellipse(0,-.169,.145,.045,0,0,7);c.fill();c.restore();
   }
   c.drawImage(img,at.x-w*.5,at.y-w*.86-elevation*u*.866,w,w);
   if(action==='music'){
    c.font='bold '+Math.max(10,u*.18)+'px sans-serif';c.fillStyle='#315c69';c.fillText('♪',at.x+u*.16,at.y-u*(.60+phase*.009));
   }
   c.restore();
  }};
 }
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
 function button(id,label,fn){const b=el('button','',label);b.type='button';b.id=id;b.onclick=fn;return b}
 function wardrobe(){
  if(closet?.open)return;
  freeze(true);
  closet=ResidentCloset.open(record(),()=>{
   closet=null;freeze(document.hidden);
   if(s.mode==='build')document.getElementById('resident-dress')?.focus({preventScroll:true});
  },made=>{notify(made?'새로 만든 모습으로 갈아입었어.':'옷장에서 골라 입었어.');render()});
 }
 function panel(c){
  const dock=el('section','resident-dock');dock.setAttribute('aria-label','우리 집 생활');
  const intro=el('div','resident-intro'),h=el('strong','',record().name+'의 집 생활'),msg=el('span','',status);
  msg.id='resident-status';msg.setAttribute('role','status');intro.append(h,msg);dock.append(intro);
  const controls=el('div','resident-buttons');
  controls.append(button('resident-dress','내 캐릭터 꾸미기',wardrobe));
  const zoom=button('resident-orbit','3D 가까이 보기',()=>Studio.lifeCamera());
  zoom.hidden=!GardenLandscape.ready||!LivingModels.ready;controls.append(zoom);
  const levels=[...new Set([1,run.level,...s.studio.pieces.filter(p=>Studio.parts[p.kind]?.layer==='floor').map(p=>TowerArt.level(p))])].sort((a,b)=>a-b);
  if(levels.length>1){
   const floor=el('select');floor.id='resident-floor';floor.setAttribute('aria-label','생활할 층 고르기');
   for(const level of levels){const option=el('option','',level+'층 생활');option.value=String(level);floor.append(option)}
   floor.value=String(run.level);
   floor.onchange=()=>{Studio.setFloor(Number(floor.value));document.getElementById('visit').click()};
   controls.append(floor);
  }
  const follow=button('resident-follow','따라 보기',()=>{
   const r=record();r.follow=r.follow===false;save();follow.setAttribute('aria-pressed',String(r.follow));
   if(!r.follow)Studio.endResidentFollow();Studio.frame();
  });follow.setAttribute('aria-pressed',String(record().follow!==false));controls.append(follow);
  const toggle=button('resident-auto','혼자 생활하기',()=>{
   record().auto=record().auto===false;save();run.until=performance.now()+1200;
   toggle.setAttribute('aria-pressed',String(record().auto));notify(record().auto?'직접 가구를 찾아갈게.':'가고 싶은 곳을 눌러 줘.');Studio.frame();
  });toggle.setAttribute('aria-pressed',String(record().auto!==false));controls.append(toggle);
  controls.append(button('resident-chick','꼬꼬와 놀기',()=>{leave();suppressed=true;render()}));
  const activities=el('div','resident-activities');
  for(const act of new Set(fixtures().map(activity))){
   activities.append(button('resident-do-'+act,labels[act],()=>{if(!fixtures().some(p=>activity(p)===act&&startPath(p,p)))notify('가구 옆까지 걸어갈 수 있게 길을 열어 줘.')}));
  }
  dock.append(controls);if(activities.children.length)dock.append(activities);c.append(dock);
 }
 return {begin,leave,choose,actor,panel,wardrobe,fixtures,activity,labels,perform(p){
   if(!startPath(p,p)){notify('가구 옆까지 걸어갈 수 있게 길을 열어 줘.');return false}
   return true;
 },get active(){return !!run&&!suppressed}};
})();
