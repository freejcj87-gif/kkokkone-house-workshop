// Runtime actors share the placement camera and the saved house. Tracks remain ordinary editable parts.
window.GardenLife=(()=>{
 const DIR=[[0,-1],[1,0],[0,1],[-1,0]];
 const BREEDS=[['corgi','웰시코기'],['poodle','푸들'],['dalmatian','달마티안'],['golden','골든 리트리버']];
 const CARE={pet:'쓰다듬기',feed:'밥 주기',ball:'공놀이',walk:'산책'};
 const tracks=new Set(['rail-straight','rail-curve']);
 const key=(x,z)=>x+','+z;
 const floor=p=>p.level||1;
 const pond=p=>floor(p)===1&&(p.kind.startsWith('pond-')||p.kind==='manor-pond');
 const wrap=(v,max)=>(v%max+max)%max;
 let lastWorld=null,routeCache=null,trackSource=null,routeKey='',trainOffset=0,trainClock=0;
 let motion=null,awakeAt=0,ball=null,fishEffect=null,dogBubble=null,lastDog=null,nextFrame=null,nextDue=0,dogGround=null;
 let dialog,tab='train',breed='corgi',feedback='',trainHits=[],lastFocus=null;
 const images=new Map();
 function resetTransient(){
   motion=null;awakeAt=0;ball=null;fishEffect=null;dogBubble=null;lastDog=null;dogGround=null;
   trainClock=0;trainOffset=0;routeKey='';routeCache=null;trackSource=null;trainHits=[];
 }
 function state(){
   if(lastWorld!==s.studio){resetTransient();lastWorld=s.studio}
   if(!s.studio.gardenLife)s.studio.gardenLife={train:{running:false,distance:0,anchor:0},dog:null,fishFeeds:0};
   return s.studio.gardenLife;
 }
 function tiles(){return s.studio.pieces}
 function ports(p){
   // The render camera rotates +Z to +X at 90 degrees, so N turns to W.
   return (p.kind==='rail-straight'?[0,2]:[0,1]).map(d=>wrap(d-(p.r||0),4));
 }
 function railMap(pieces){
   const map=new Map();
   for(const p of pieces)if(floor(p)===1&&tracks.has(p.kind))map.set(key(p.x,p.z),p);
   return map;
 }
 function findRoutes(pieces){
   if(trackSource===pieces&&routeCache)return routeCache;
   const map=railMap(pieces),cycles=[],used=new Set();let ends=0;
   function neighbour(p,dir){
     const [dx,dz]=DIR[dir],next=map.get(key(p.x+dx,p.z+dz));
     return next&&ports(next).includes((dir+2)%4)?next:null;
   }
   for(const track of map.values()){
     for(const d of ports(track))if(!neighbour(track,d))ends++;
     if(used.has(track.uid))continue;
     const component=[],waiting=[track];used.add(track.uid);
     while(waiting.length){
       const a=waiting.pop();component.push(a);
       for(const d of ports(a)){const b=neighbour(a,d);if(b&&!used.has(b.uid)){used.add(b.uid);waiting.push(b)}}
     }
     if(component.some(p=>ports(p).some(d=>!neighbour(p,d))))continue;
     const start=component.reduce((a,b)=>a.uid<b.uid?a:b);
     let current=start,entry=ports(start)[0],length=0;
     const segments=[];
     do{
       const exit=ports(current).find(d=>d!==entry);
       const size=(entry+2)%4===exit?1:Math.PI/4;
       segments.push({p:current,entry,exit,begin:length,size});length+=size;
       current=neighbour(current,exit);entry=(exit+2)%4;
     }while(current!==start);
     cycles.push({anchor:start.uid,segments,length,signature:segments.map(q=>[q.p.uid,q.p.x,q.p.z,q.p.r].join('/')).join(';')});
   }
   cycles.sort((a,b)=>b.length-a.length||a.anchor-b.anchor);
   trackSource=pieces;routeCache={cycles,ends,count:map.size};return routeCache;
 }
 function onRoute(route,distance){
   const d=wrap(distance,route.length);
   const seg=route.segments.find(p=>d<p.begin+p.size)||route.segments.at(-1);
   const f=(d-seg.begin)/seg.size,[ax,az]=DIR[seg.entry],[bx,bz]=DIR[seg.exit];
   let x,z,dx,dz;
   if((seg.entry+2)%4===seg.exit){
     x=seg.p.x+ax*.5+f*bx;z=seg.p.z+az*.5+f*bz;dx=bx;dz=bz;
   }else{
     const cx=seg.p.x+(ax+bx)*.5,cz=seg.p.z+(az+bz)*.5;
     const start=Math.atan2(-bz,-bx),end=Math.atan2(-az,-ax);
     const turn=wrap(end-start+Math.PI,2*Math.PI)-Math.PI,theta=start+turn*f;
     x=cx+.5*Math.cos(theta);z=cz+.5*Math.sin(theta);dx=-Math.sin(theta)*turn;dz=Math.cos(theta)*turn;
   }
   return {x,z,r:Math.abs(dx)>Math.abs(dz)?dx>0?1:3:dz>0?0:2};
 }
 function selectRoute(network,data){
   if(!network.cycles.length)return null;
   return network.cycles.find(r=>r.anchor===data.anchor)||(!data.running?network.cycles[0]:null);
 }
 function locateCenter(pieces){
   const minX=Math.min(...pieces.map(p=>p.x)),maxX=Math.max(...pieces.map(p=>p.x));
   const minZ=Math.min(...pieces.map(p=>p.z)),maxZ=Math.max(...pieces.map(p=>p.z));
   return [(minX+maxX)/2,(minZ+maxZ)/2,Math.max(maxX-minX,maxZ-minZ)+3];
 }
 function freePatch(){
   const size=Studio.size,used=new Set(tiles().filter(p=>floor(p)===1).map(p=>key(p.x,p.z)));
   const options=[];
   for(let x=0;x<=size-3;x++)for(let z=0;z<=size-3;z++){
     let clear=true;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(used.has(key(x+i,z+j)))clear=false;
     if(clear)options.push({x,z,d:Math.hypot(x+1-(size-1)/2,z+1-(size-1)/2)});
   }
   if(!options.length)return [];
   options.sort((a,b)=>a.d-b.d);const {x,z}=options[0];
   // Near corner has E,S ports: rotate the base N,E curve three quarters.
   return [[0,0,'rail-curve',3],[1,0,'rail-straight',1],[2,0,'rail-curve',2],
     [2,1,'rail-straight',0],[2,2,'rail-curve',1],[1,2,'rail-straight',1],
     [0,2,'rail-curve',0],[0,1,'rail-straight',0]].map(([a,b,kind,r])=>({kind,r,x:x+a,z:z+b,level:1}));
 }
 function terrain(){
   const n=Studio.size,solid=new Set(),walls=new Set();
   for(const p of tiles()){
     if(floor(p)!==1)continue;
     const h=Studio.parts[p.kind]?.layer;
     if(h==='edge'&&!p.kind.includes('door')&&!p.kind.includes('gate')){
       const [dx,dz]=DIR[p.r||0];walls.add([key(p.x,p.z),key(p.x+dx,p.z+dz)].sort().join('|'));
     }
     if(h==='object'||h==='legacy'||tracks.has(p.kind))solid.add(key(p.x,p.z));
   }
   return {n,solid,walls};
 }
 function closestOpen(x,z,t=terrain()){
   let best=null,dist=Infinity;
   for(let i=0;i<t.n;i++)for(let j=0;j<t.n;j++){
     const m=Math.hypot(x-i,z-j);if(m<dist&&!t.solid.has(key(i,j))){best={x:i,z:j};dist=m}
   }
   return best;
 }
 function dogPath(start,goal,t=terrain()){
   const origin=closestOpen(start.x,start.z,t);if(!origin)return [];
   const from=key(origin.x,origin.z),todo=[origin],parents=new Map([[from,null]]);let best=origin,dist=Infinity;
   for(let i=0;i<todo.length;i++){
     const c=todo[i],name=key(c.x,c.z),d=Math.hypot(c.x-goal.x,c.z-goal.z);
     if(d<dist){dist=d;best=c}if(d===0)break;
     for(const [dx,dz] of DIR){
       const x=c.x+dx,z=c.z+dz,k=key(x,z);
       if(x<0||z<0||x>=t.n||z>=t.n||parents.has(k)||t.solid.has(k)||t.walls.has([name,k].sort().join('|')))continue;
       parents.set(k,c);todo.push({x,z});
     }
   }
   const pts=[];for(let c=best;c;c=parents.get(key(c.x,c.z)))pts.unshift(c);
   return pts;
 }
 function animateDog(dog,dest,action){
   const start=lastDog||dog,pts=dogPath(start,dest);
   if(!pts.length)return;
   if(Math.hypot(start.x-pts[0].x,start.z-pts[0].z)<.7)pts.unshift({x:start.x,z:start.z});
   const route=pts.filter((p,i)=>!i||p.x!==pts[i-1].x||p.z!==pts[i-1].z);
   const now=performance.now(),target=route.at(-1);let length=0;
   const legs=[];
   for(let i=1;i<route.length;i++){
     const a=route[i-1],b=route[i],d=Math.hypot(b.x-a.x,b.z-a.z);
     legs.push({a,b,start:length,d});length+=d;
   }
   motion=legs.length?{legs,length,since:now,speed:action==='ball'?2.4:1.35}:null;
   dog.x=target.x;dog.z=target.z;awakeAt=now+length*850+8400;
   if(action==='ball')ball={...target,until:now+Math.max(2400,1500+length*490)};
 }
 function dogNow(dog,now){
   if(!motion)return {x:dog.x,z:dog.z,r:dog.r||0};
   const at=(now-motion.since)*motion.speed/1000;
   if(at>=motion.length){motion=null;return {x:dog.x,z:dog.z,r:dog.r||0}}
   const leg=motion.legs.find(l=>at<=l.start+l.d)||motion.legs.at(-1),f=(at-leg.start)/leg.d;
   const dx=leg.b.x-leg.a.x,dz=leg.b.z-leg.a.z,r=Math.abs(dx)>Math.abs(dz)?dx>0?1:3:dz>0?0:2;
   dog.r=r;return {x:leg.a.x+dx*f,z:leg.a.z+dz*f,r};
 }
 function roam(dog,now){
   if(!awakeAt){awakeAt=now+12800;return}
   if(now<awakeAt)return;
   const o=lastDog||dog,dir=DIR[Math.floor(Math.random()*4)];
   animateDog(dog,{x:Math.round(o.x)+dir[0]*2,z:Math.round(o.z)+dir[1]*2},'wander');
   awakeAt=now+10000+Math.random()*6000;
 }
 function refresh(){if(typeof Studio!=='undefined')Studio.frame()}
 function schedule(ms){
   if(document.hidden)return;
   const due=performance.now()+ms;
   if(nextFrame!==null&&nextDue<=due)return;
   clearTimeout(nextFrame);nextDue=due;
   nextFrame=setTimeout(()=>{nextFrame=null;refresh()},ms);
 }
 function img(src){
   if(!src)return null;
   if(!images.has(src)){
     const result=new Image();result.onload=refresh;result.src=src;images.set(src,result);
   }
   const result=images.get(src);return result.complete&&result.naturalWidth?result:null;
 }
 function drawActor(ctx,env,id,pos,bob=0,paint=null){
   const item=STUDIO_ART.items[id];if(!item)return;
   const v=item.views.find(v=>v.yaw===(pos.r||0)*90)||item.views[0],im=img(v.src);if(!im)return;
   const scale=env.tw/(Math.SQRT2*v.pixelsPerUnit),base=env.point(pos.x,pos.z);
   ctx.save();ctx.fillStyle='#483f322b';ctx.beginPath();ctx.ellipse(base.x,base.y,env.tw*.18,env.tw*.055,0,0,2*Math.PI);ctx.fill();
   const art=paint&&typeof TowerArt!=='undefined'?TowerArt.tinted(im,paint):im;
   ctx.drawImage(art,base.x-v.anchor[0]*scale,base.y-v.anchor[1]*scale-bob,im.naturalWidth*scale,im.naturalHeight*scale);
   ctx.restore();
 }
 function oval(c,x,y,w,h,fill){
   c.beginPath();c.ellipse(x,y,Math.max(.03,w),Math.max(.03,h),0,0,Math.PI*2);c.fillStyle=fill;c.fill();
 }
 function steam(c,env,pos,now){
   const [dx,dz]=DIR[wrap(2-pos.r,4)],u=env.tw;
   const a=env.point(pos.x+dx*.18,pos.z+dz*.18);
   for(let j=0;j<3;j++){
     const f=wrap(now/1250+j/3,1),w=u*(.011+.027*f);
     oval(c,a.x+u*.05*f,a.y-u*(.32+.22*f),w,w*.76,'rgba(249,245,216,'+(.55*(1-f))+')');
   }
 }
 function fishDraw(ctx,env,p,now,feeding){
   const a=env.point(p.x,p.z),u=env.tw,sec=now/1000,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const t=still?1.5:sec;ctx.save();ctx.translate(a.x,a.y-u*.055);
   for(let i=0;i<2;i++){
     let dx=Math.sin(t*.76+i*1.73)*u*.10,dz=Math.cos(t*.81+i*3)*u*.034;
     if(feeding){dx*=.58;dz*=.6}
     ctx.save();ctx.translate(dx,dz);ctx.scale(Math.cos(t*.76+i*1.73)>=0?1:-1,1);
     oval(ctx,0,0,u*.035,u*.012,i?'#f5d18b':'#dc8050');ctx.fillStyle=i?'#ecc698':'#eeaa76';
     ctx.beginPath();ctx.moveTo(-u*.023,0);ctx.lineTo(-u*.061,-u*.012);ctx.lineTo(-u*.055,u*.013);ctx.fill();ctx.restore();
   }
   if(feeding){
     const progress=1-(fishEffect.until-now)/2700;
     const phase=wrap(progress*2,1);ctx.strokeStyle='rgba(236,255,241,'+(1-phase)*.94+')';ctx.lineWidth=Math.max(.9,u*.011);
     ctx.beginPath();ctx.ellipse(0,0,u*(.035+phase*.16),u*(.015+phase*.054),0,0,Math.PI*2);ctx.stroke();
     for(let i=0;i<3;i++)oval(ctx,(i-1)*u*.042,-u*.018*(i%2),u*.011,u*.007,'#9e693f');
   }
   ctx.restore();
 }
 function heart(ctx,env,pos){
   const a=env.point(pos.x,pos.z),u=Math.max(13,env.tw*.20);
   ctx.save();ctx.translate(a.x,a.y-env.tw*.46);ctx.fillStyle='#d45155';ctx.beginPath();ctx.moveTo(0,u*.4);
   ctx.bezierCurveTo(-u*.83,-u*.05,-u*.39,-u*.63,0,-u*.25);ctx.bezierCurveTo(u*.39,-u*.63,u*.83,-u*.05,0,u*.4);ctx.fill();ctx.restore();
 }
 function actors(env){
   trainHits=[];if(env.level!==1)return [];
   const data=state(),now=performance.now(),items=[],network=findRoutes(tiles()),live=!env.overview;
   const route=selectRoute(network,data.train);
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const list=(pos,draw,extra=0)=>items.push({depth:pos.z-pos.x+.065+extra,draw});
   if(!route&&data.train.running){data.train.running=false;data.train.distance=0;trainClock=0;save()}
   if(route){
     if(route.signature!==routeKey){routeKey=route.signature;trainOffset=data.train.distance||0;trainClock=now}
     if(data.train.running&&live){
       if(trainClock)trainOffset+=Math.min(now-trainClock,180)/1000*(reduced?.62:1.08);
       schedule(reduced?130:40);
     }
     trainClock=now;
     const tunnels=env.pieces.filter(p=>floor(p)===1&&p.kind==='rail-tunnel');
     for(const [i,id] of ['rail-engine','rail-carriage'].entries()){
       const pos=onRoute(route,trainOffset-i*.79);
       trainHits.push(pos);
       const arch=tunnels.find(p=>Math.abs(pos.x-p.x)<.44&&Math.abs(pos.z-p.z)<.44);
       const paint=c=>{
         drawActor(c,env,id,pos,0,data.train.paint);
         if(!i&&!arch&&live&&data.train.running&&!reduced)steam(c,env,pos,now);
       };
       if(arch)items.push({depth:arch.z-arch.x-.02,draw:paint});
       else list(pos,paint,.02);
     }
   }
   if(data.dog){
     const dog=data.dog;
     if(dogGround!==tiles()){
       dogGround=tiles();const ground=terrain();
       if(ground.solid.has(key(Math.round(dog.x),Math.round(dog.z)))){
         const spot=closestOpen(dog.x,dog.z,ground);
         if(spot){Object.assign(dog,spot);motion=null;lastDog=null}
       }
     }
     if(live&&!motion&&!reduced)roam(dog,now);
     lastDog=dogNow(dog,now);
     const pos={...lastDog};list(pos,c=>{
       const recent=dogBubble&&now<dogBubble.until;
       let lift=motion&&!reduced?Math.abs(Math.sin(now/95))*Math.min(2,env.tw*.019):0;
       if(recent&&dogBubble.action==='paw'&&!reduced)lift+=Math.abs(Math.sin(now/175))*env.tw*.068;
       drawActor(c,env,'pet-dog-'+dog.breed,pos,lift);
       if(recent){
         if(dogBubble.action==='feed'){
           const a=env.point(pos.x-.15,pos.z+.23),u=env.tw;
           oval(c,a.x,a.y-u*.012,u*.071,u*.035,'#a65b43');oval(c,a.x,a.y-u*.027,u*.057,u*.022,'#d9a376');
           for(let i=0;i<4;i++)oval(c,a.x+(i-1.5)*u*.018,a.y-u*(.028+i%2*.012),u*.012,u*.008,'#735438');
         }
         heart(c,env,pos);
       }
     });
     if(ball&&now<ball.until)list(ball,c=>{const a=env.point(ball.x,ball.z);oval(c,a.x,a.y-env.tw*.045,env.tw*.042,env.tw*.04,'#db7044');oval(c,a.x-env.tw*.013,a.y-env.tw*.058,env.tw*.012,env.tw*.009,'#fae79e')});
     if(live&&!data.train.running)schedule(motion?48:dogBubble&&now<dogBubble.until?110:reduced?2400:900);
   }
   for(const p of env.pieces.filter(pond)){
     const feeding=fishEffect&&fishEffect.uid===p.uid&&fishEffect.until>now;
     list(p,c=>fishDraw(c,env,p,now,feeding),.05);
     if(live&&(!reduced||feeding))schedule(feeding?80:220);
   }
   return items;
 }
 function el(tag,cls,text){
   const node=document.createElement(tag);
   if(cls)node.className=cls;if(text!==undefined)node.textContent=text;
   return node;
 }
 function control(id,label,action,kind='secondary'){
   const b=el('button','garden-btn '+kind,label);b.type='button';b.id=id;b.onclick=action;return b;
 }
 function notice(message){
   feedback=message;
   if(dialog?.open){const live=dialog.querySelector('.garden-note');if(live)live.textContent=message}
 }
 function tell(message){
   const live=document.getElementById('garden-speech');if(!live)return;
   live.textContent=message;live.hidden=false;clearTimeout(live.timer);
   live.timer=setTimeout(()=>{live.hidden=true},3900);
 }
 function toolbar(parent){
   if(!parent||parent.querySelector('#garden-open'))return;
   const b=control('garden-open','정원 놀이',()=>open('train'));b.className='play-chick garden-open';parent.append(b);
   if(!document.getElementById('garden-speech')){
     const toast=el('div','garden-speech');toast.id='garden-speech';toast.setAttribute('role','status');toast.hidden=true;
     document.getElementById('studio-board').append(toast);
   }
 }
 function ensureDialog(){
   if(dialog)return;
   dialog=el('dialog','garden-dialog');dialog.id='garden-life-dialog';dialog.setAttribute('aria-labelledby','garden-heading');
   dialog.addEventListener('close',()=>{if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})});
   document.body.append(dialog);
 }
 function open(which='train'){
   ensureDialog();state();feedback='';tab=which;
   if(!dialog.open){lastFocus=document.activeElement;dialog.showModal()}
   drawPanel();dialog.scrollTop=0;
   dialog.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
 }
 function close(){if(dialog?.open)dialog.close()}
 function focus(x,z,span=5){
   const fitted=window.innerWidth<540&&span<=6?span*.74:span;
   if(Studio.focusGarden)Studio.focusGarden(x,z,fitted);else Studio.setFloor(1);
   refresh();
 }
 function choose(id){close();Studio.choose(id)}
 function drawPanel(){
   dialog.replaceChildren();
   const top=el('div','garden-dialog-head'),title=el('h2',null,'정원 놀이');title.id='garden-heading';
   top.append(title,control('garden-close','닫기',close));dialog.append(top);
   const switcher=el('div','garden-tabs');switcher.setAttribute('role','group');switcher.setAttribute('aria-label','정원 놀이 종류');
   for(const [id,label] of [['train','기차'],['puppy','강아지'],['pond','연못']]){
     const b=control('garden-tab-'+id,label,()=>{tab=id;feedback='';drawPanel();dialog.querySelector('#garden-tab-'+id).focus()},'tab');
     b.setAttribute('aria-pressed',String(tab===id));switcher.append(b);
   }
   dialog.append(switcher);
   const art=typeof ESTATE_SCENES!=='undefined'?ESTATE_SCENES[tab]:null;
   if(art){const picture=el('img','garden-scene-art');picture.src=typeof art==='string'?art:art.src;picture.alt='';dialog.append(picture)}
   const body=el('div','garden-dialog-body');dialog.append(body);
   if(tab==='train')trainPanel(body);else if(tab==='puppy')dogPanel(body);else pondPanel(body);
   const note=el('p','garden-note',feedback);note.setAttribute('role','status');body.append(note);
 }
 function drawTrain(data,route,run){
   if(run&&!route)return;
   if(run){
     if(data.train.anchor!==route.anchor||routeKey!==route.signature){trainOffset=0;routeKey=route.signature}
     data.train.anchor=route.anchor;data.train.distance=trainOffset;trainClock=performance.now();
   }else{data.train.distance=route?wrap(trainOffset,route.length):0;trainClock=0}
   data.train.running=run;save();close();
   if(route){const [x,z,span]=locateCenter(route.segments.map(a=>a.p));focus(x,z,span)}
   tell(run?'기차가 출발했어. 칙칙폭폭!':'기차가 멈췄어.');refresh();
 }
 function starterLoop(){
   const items=freePatch();
   if(!items.length){notice('선로 도안에는 비어 있는 가로세로 세 칸이 필요해.');return}
   const error=Studio.placeGardenGroup(items,'정원 기찻길을 놓았어.');
   if(error){notice(error);return}
   const data=state(),route=findRoutes(tiles()).cycles.find(c=>c.segments.some(q=>q.p.x===items[0].x&&q.p.z===items[0].z));
   if(route){data.train.anchor=route.anchor;data.train.distance=0;trainOffset=0;routeKey=route.signature;save()}
   feedback='기찻길을 한 바퀴 이었어. 출발해 볼까?';drawPanel();refresh();
 }
 function trainColors(body,train){
   const details=el('details','garden-paints'),summary=el('summary',null,'기차 색 고르기');
   const inner=el('div','garden-paint-inner'),chips=el('div','garden-paint-buttons');
   const thumbnail=el('canvas','garden-paint-preview');
   thumbnail.width=170;thumbnail.height=125;thumbnail.setAttribute('role','img');thumbnail.setAttribute('aria-label','기차 색 미리보기');
   let previewImage=null;
   const swatches=[['원래색',null],['딸기색','#D45768'],['하늘색','#68BBD8'],['보라색','#9875C5'],['노란색','#E5B55A']];
   const custom=el('label','garden-color-input','내 색'),picker=el('input');picker.type='color';picker.id='garden-train-custom';picker.value=train.paint||'#638D82';custom.append(picker);
   function update(){
     for(const [i,b]of [...chips.children].entries())b.setAttribute('aria-pressed',String((train.paint||null)===swatches[i][1]));
     const c=thumbnail.getContext('2d');c.clearRect(0,0,thumbnail.width,thumbnail.height);
     if(previewImage?.complete&&previewImage.naturalWidth){
       const art=train.paint?TowerArt.tinted(previewImage,train.paint):previewImage;
       const scale=Math.min(150/previewImage.naturalWidth,109/previewImage.naturalHeight),w=scale*previewImage.naturalWidth,h=scale*previewImage.naturalHeight;
       c.drawImage(art,(thumbnail.width-w)/2,(thumbnail.height-h)/2,w,h);
     }
   }
   function setColor(hex){train.paint=hex;if(hex)picker.value=hex;save();update();refresh()}
   for(const [name,hex]of swatches){
     const b=control('garden-train-paint-'+(hex?hex.slice(1):'original'),name,()=>setColor(hex));
     b.style.setProperty('--paint',hex||'#719B84');chips.append(b);
   }
   picker.oninput=()=>setColor(picker.value.toUpperCase());
   const src=STUDIO_ART.items['rail-engine']?.views[0]?.src;
   if(src){previewImage=new Image();previewImage.onload=update;previewImage.src=src}
   inner.append(thumbnail,chips,custom);details.append(summary,inner);body.append(details);update();
 }
 function trainPanel(body){
   const data=state(),net=findRoutes(tiles()),route=selectRoute(net,data.train);
   body.append(el('h3',null,'정원 기차'));
   const msg=route?'기찻길 '+route.segments.length+'칸이 한 바퀴 이어졌어.':net.count?
     '선로 끝 '+net.ends+'곳이 열려 있어. 같은 방향끼리 이어서 한 바퀴를 만들어 봐.':'직선과 굽은 선로를 이어 한 바퀴 달려 보자.';
   body.append(el('p','garden-help',msg));
   if(net.cycles.length>1){
     const row=el('label','garden-line','달릴 선로');const select=el('select');select.id='garden-route';
     net.cycles.forEach((c,i)=>{const o=el('option',null,(i+1)+'번 선로 · '+c.segments.length+'칸');o.value=c.anchor;o.selected=c.anchor===route?.anchor;select.append(o)});
     select.onchange=()=>{data.train.running=false;data.train.anchor=Number(select.value);data.train.distance=0;routeKey='';save();drawPanel();refresh()};row.append(select);body.append(row);
   }
   if(route)body.append(control('garden-train-toggle',data.train.running?'기차 멈추기':'기차 출발',()=>drawTrain(data,route,!data.train.running),'primary'));
   else{const plan=control('garden-install-loop','작은 순환선 짓기',starterLoop,'primary');body.append(plan,el('p','garden-cost','선로 8칸 · 나무 4개와 돌 4개'))}
   const row=el('div','garden-pair');row.append(control('garden-pick-straight','직선 놓기',()=>choose('rail-straight')),control('garden-pick-curve','곡선 놓기',()=>choose('rail-curve')));
   body.append(row);trainColors(body,data.train);
 }
 function adopt(){
   const name=document.getElementById('garden-dog-name').value.trim();
   if(!name){notice('강아지를 부를 이름을 적어 줘.');document.getElementById('garden-dog-name').focus();return}
   const c=(Studio.size-1)/2,spot=closestOpen(c,c+1);
   if(!spot){notice('강아지가 설 마당 한 칸을 비워 줘.');return}
   const data=state();if(data.dog)return;
   data.dog={name:name.slice(0,12),breed,x:spot.x,z:spot.z,r:0,care:{pet:0,feed:0,ball:0,walk:0}};
   save();dogBubble={until:performance.now()+2600,action:'pet'};close();focus(spot.x,spot.z,4);
   tell(name+'! 우리 집에 온 걸 환영해.');refresh();
 }
 function bond(dog){return Object.keys(CARE).filter(k=>dog.care?.[k]>0).length}
 function careDog(action,inGarden=false,fixture=null){
   const dog=state().dog;if(!dog)return;
   if(action==='paw'&&bond(dog)<4)return;
   const now=performance.now(),pos=lastDog||dog;
   const openGround=closestOpen(pos.x,pos.z);if(!openGround){notice('강아지가 놀 마당 한 칸을 비워 줘.');return}
   if(Math.hypot(pos.x-openGround.x,pos.z-openGround.z)>1.2){dog.x=openGround.x;dog.z=openGround.z;motion=null;lastDog=null}
   if(fixture||action==='ball'||action==='walk'){
     const range=action==='ball'?2:3,axis=DIR[((dog.care[action]||0)+1)%4];
     const aim=fixture?closestOpen(fixture.x-.22,fixture.z+.35):closestOpen(pos.x+axis[0]*range,pos.z+axis[1]*range);
     if(aim)animateDog(dog,aim,action);
   }
   dog.care[action]=(dog.care[action]||0)+1;dog.last=action;
   dogBubble={until:now+2700,action};save();close();
   if(!inGarden){
     const dest=(action==='walk'||action==='ball')?dog:pos;
     focus((dest.x+pos.x)/2,(dest.z+pos.z)/2,Math.max(4,Math.hypot(dest.x-pos.x,dest.z-pos.z)+3));
   }
   const lines={pet:'가만히 눈을 감고 손에 기대.',feed:'꼬리를 흔들며 밥을 먹어.',ball:'공을 잡으러 달려가!',walk:'총총 걸어가며 풀 냄새를 맡아.',paw:'앞발을 번쩍! 하이파이브!'};
   tell(dog.name+'! '+lines[action]);refresh();
 }
 function dogPanel(body){
   const dog=state().dog;
   if(!dog){
     body.append(el('h3',null,'어떤 강아지와 살까?'));
     const choices=el('div','garden-breeds');choices.setAttribute('role','group');choices.setAttribute('aria-label','입양할 강아지');
     for(const [id,label]of BREEDS){
       const b=control('garden-breed-'+id,'',()=>{
         breed=id;choices.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
       });b.setAttribute('aria-pressed',String(id===breed));
       const item=STUDIO_ART.items['pet-dog-'+id];
       if(item){const pic=el('img');pic.alt='';pic.src=item.views[0].src;b.append(pic)}
       b.append(el('span',null,label));choices.append(b);
     }
     body.append(choices);
     const label=el('label','garden-line','강아지 이름'),input=el('input');
     input.type='text';input.id='garden-dog-name';input.placeholder='예) 두부';input.maxLength=12;input.autocomplete='off';
     input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();adopt()}};
     label.append(input);body.append(label,control('garden-adopt','우리 집에 데려오기',adopt,'primary'));return;
   }
   const count=bond(dog),title=el('h3',null,dog.name);
   body.append(title,el('p','garden-help',BREEDS.find(([k])=>k===dog.breed)?.[1]+' · '+(count===4?'단짝 친구':count>=2?'꼬리 흔드는 친구':'새 식구')));
   const row=el('div','garden-care');
   for(const [k,label]of Object.entries(CARE)){
     const b=control('garden-care-'+k,label,()=>careDog(k));if(dog.care[k]){b.append(el('small',null,dog.care[k]+'번'))}row.append(b);
   }
   body.append(row);
   if(count===4)body.append(control('garden-care-paw','손! 하이파이브',()=>careDog('paw'),'primary'));
   else body.append(el('p','garden-cost','네 가지 놀이를 해 보면 ‘손!’을 배워. '+count+' / 4'));
 }
 function feedFish(p,inGarden=false){
   if(!p)return;
   const data=state();data.fishFeeds=(data.fishFeeds||0)+1;
   fishEffect={uid:p.uid,until:performance.now()+2700};save();close();if(!inGarden)focus(p.x,p.z,4);
   tell('첨벙! 물고기들이 먹이 주위로 모였어.');refresh();
 }
 function pondPanel(body){
   const list=tiles().filter(pond);body.append(el('h3',null,'물고기 연못'));
   body.append(el('p','garden-help',list.length?'작은 물고기가 헤엄치는 연못이 '+list.length+'곳 있어.':'연못을 놓으면 물고기가 찾아와. 먹이를 주고 물결을 살펴봐.'));
   if(list.length){
     let selected=list[0];
     if(list.length>1){
       const row=el('label','garden-line','먹이 줄 연못'),select=el('select');
       for(const p of list){const o=el('option',null,Studio.parts[p.kind].label+' · '+String.fromCharCode(65+p.x)+(p.z+1));o.value=p.uid;select.append(o)}
       select.onchange=()=>selected=list.find(p=>p.uid===Number(select.value))||list[0];row.append(select);body.append(row);
     }
     body.append(control('garden-feed-fish','물고기 먹이 주기',()=>feedFish(selected),'primary'));
   }
   const row=el('div','garden-pair');row.append(control('garden-pick-pond','수련 연못 놓기',()=>choose('pond-lily')),control('garden-pick-koi','비단잉어 연못 놓기',()=>choose('pond-koi')));body.append(row);
 }
 function tap(cell,piece){
   if(!cell&&!piece)return false;
   const data=state();
   if(piece&&pond(piece)){feedFish(piece,true);return true}
   if(piece?.kind.startsWith('pet-')){
     if(!data.dog){open('puppy');return true}
     const toy={'pet-bowl':'feed','pet-ball':'ball','pet-toys':'ball','pet-leash':'walk','pet-hoop':'ball','pet-ramp':'walk','pet-slalom':'walk'};
     careDog(toy[piece.kind]||'pet',true,piece);return true;
   }
   if(piece?.kind.startsWith('rail-')&&!tracks.has(piece.kind)){open('train');return true}
   if(cell&&data.dog&&lastDog&&Math.hypot(cell.x-lastDog.x,cell.z-lastDog.z)<.68){careDog('pet',true);return true}
   if(cell&&trainHits.some(p=>Math.hypot(cell.x-p.x,cell.z-p.z)<.6)){open('train');return true}
   return false;
 }
 window.addEventListener('pagehide',()=>{
   if(!lastWorld||lastWorld!==s.studio||!s.studio.gardenLife)return;
   const data=s.studio.gardenLife;
   if(data.train.running)data.train.distance=trainOffset;
   if(lastDog&&data.dog)Object.assign(data.dog,{x:lastDog.x,z:lastDog.z,r:lastDog.r});
   save();
 });
 return {toolbar,actors,tap,open,findRoutes,onRoute,ports};
})();
