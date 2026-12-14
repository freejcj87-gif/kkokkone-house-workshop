// A second camera on the live construction. It never writes camera changes into the save.
const HouseOrbit=(()=>{
 let current=null;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 function open(game){
  if(current||!GardenLandscape.ready)return;
  const dialog=document.createElement('dialog');
  dialog.id='orbit-room';dialog.setAttribute('aria-label','우리 집 3D 둘러보기');
  dialog.innerHTML='<canvas tabindex="0" aria-label="손가락으로 돌리고 두 손가락으로 확대해 봐."></canvas>'+
   '<div class="snow-air" aria-hidden="true"></div><div class="orbit-top"><button data-act="close">‹ 꾸미기로</button><select aria-label="어디까지 볼까?"></select>'+
   '<button data-act="roof"></button><button data-act="wall"></button></div>'+
   '<div class="orbit-tip">한 손으로 돌리고, 두 손으로 크기를 바꿔 봐. 물건을 톡 누르면 고칠 수 있어!</div>'+
   '<div class="orbit-bottom"><button data-act="left" aria-label="왼쪽으로 돌리기">↶</button><button data-act="right" aria-label="오른쪽으로 돌리기">↷</button>'+
   '<button data-act="less" aria-label="작게">−</button><button data-act="more" aria-label="크게">+</button>'+
   '<button data-act="reset">한눈에</button><button data-act="ride" hidden>기차 따라가기</button><button data-act="edit" hidden></button></div>';
  const canvas=dialog.querySelector('canvas'),ctx=canvas.getContext('2d'),back=document.createElement('canvas');
  const find=a=>dialog.querySelector('[data-act="'+a+'"]'),floor=dialog.querySelector('select'),pointers=new Map();
  const routes=GardenLife.findRoutes(game.pieces).cycles,train=game.garden?.train;
  const route=routes.find(r=>r.anchor===train?.anchor)||routes[0];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ride=false,distance=train?.distance||0,previous=0,timer;
  find('ride').hidden=!route;
  const top=Math.max(1,...game.pieces.map(p=>p.level||1)),living=!!game.living;
  let subject=living?'kid':null;
  const dog=game.garden?.dog;
  const task=document.createElement('select'),tip=dialog.querySelector('.orbit-tip');
  function lifeMenu(){
   task.replaceChildren(new Option('뭐 할까?',''));
   if(subject==='dog'){
    for(const [k,label] of [['pet','쓰다듬기'],['feed','밥 주기'],['walk','산책'],['ball','공놀이']])task.add(new Option(label,k));
    find('who').textContent='나 보기';
   }else{
    for(const p of ResidentLife.fixtures())task.add(new Option(Studio.parts[p.kind].label+' · '+ResidentLife.labels[ResidentLife.activity(p)],String(p.uid)));
    find('who').textContent='강아지 보기';
   }
   task.disabled=task.options.length===1;
  }
  function choose(p){
   const ok=p&&ResidentLife.activity(p)?ResidentLife.perform(p):false;
   if(!ok){tip.textContent='가구 옆에 걸어갈 수 있는 빈칸이 필요해.';tip.hidden=false;return}
   framed=null;
   tip.hidden=true;subject='kid';lifeMenu();request();
  }
  if(living){
   dialog.classList.add('life-camera');dialog.setAttribute('aria-label','3D 가까이 보기');
   find('close').textContent='‹ 돌아가기';find('ride').hidden=true;find('roof').hidden=true;
   task.setAttribute('aria-label','생활 고르기');find('wall').before(task);
   const who=document.createElement('button');who.dataset.act='who';who.hidden=!dog;
   find('reset').after(who);
   who.onclick=()=>{
    subject=subject==='dog'?'kid':'dog';
    if(subject==='dog'&&maxLevel()!==1){floor.value='1';game.changeFloor(1)}
    reset();lifeMenu();tip.hidden=true;
   };
   task.onchange=()=>{
    const id=task.value;task.value='';if(!id)return;
    if(subject==='dog'){GardenLife.careDog(id,true);tip.hidden=true;request()}
    else choose(ResidentLife.fixtures().find(p=>p.uid===Number(id)));
   };
   tip.textContent='가구를 누르거나 위에서 하고 싶은 일을 골라 봐.';
   find('reset').textContent='처음 각도';lifeMenu();
  }else floor.add(new Option('집 전체','all'));
  for(let i=1;i<=top;i++)floor.add(new Option(i===1?(living?'1층':'1층 · 정원'):i+(living?'층':'층까지'),i));
  floor.value=game.overview?'all':String(Math.min(game.level,top));
  let ceiling=game.roofs,cutaway=game.frontOpen,spin,pitch,zoom,panX,panY,queued=0,model=null,target=null,moved=false;
  const maxLevel=()=>floor.value==='all'?top:Number(floor.value);
  const setTarget=p=>{
   target=p;find('edit').hidden=!p;
   if(p)find('edit').textContent=Studio.parts[p.kind].label+' 고치기';
  };
  let framed=null,reframe=null,freeAngle=false;
  function frameActivity(focus,now){
   const g=focus?.goal;
   if(g&&g.uid!==framed&&!freeAngle){
    const dock=LivingRig.dock(g);
    framed=g.uid;
    if(dock){
     const angle=(dock.piano?1.33:.48)-(g.r||0)*Math.PI/2;
     const high=dock.bed&&g.kind!=='canopy'?.61:.395;
     const shift=LivingRig.delta(spin,angle);
     if(focus.still||focus.blend>.98){spin=angle;pitch=high;reframe=null}
     else reframe={at:now,from:spin,tilt:pitch,shift,high};
    }
   }
   if(!reframe)return;
   const f=LivingRig.smooth((now-reframe.at)/560);
   spin=reframe.from+reframe.shift*f;
   pitch=reframe.tilt+(reframe.high-reframe.tilt)*f;
   if(f<1)request();else reframe=null;
  }
  function reset(){
   freeAngle=false;framed=null;reframe=null;
   ride=false;previous=0;find('ride').textContent='기차 따라가기';find('ride').setAttribute('aria-pressed','false');
   spin=living?.48:Math.PI*.21;pitch=living?.395:.57;zoom=1;panX=0;panY=0;setTarget(null);request();
  }
  function request(){
   if(!queued&&current===request)queued=requestAnimationFrame(paint);
  }
  function paint(now){
   queued=0;if(!GardenLandscape.ready){dialog.close();return}
   clearTimeout(timer);
   if(route&&(ride||train?.running&&!reduced)){
    if(previous)distance+=Math.min(.16,(now-previous)/1000)*(reduced?.55:1);
    previous=now;
    timer=setTimeout(request,reduced?80:26);
   }
   const cars=route?GardenLife.consist(route,distance).map(p=>({...p,color:train?.paint})):[];
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const dpr=Math.min(devicePixelRatio||1,Math.sqrt(2500000/(w*h)),2);
   const pw=Math.round(w*dpr),ph=Math.round(h*dpr);
   if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph}
   ctx.setTransform(pw/w,0,0,ph/h,0,0);
   const level=maxLevel(),lot=game.pieces.filter(p=>(p.level||1)<=level);
   const child=living?ResidentLife.actor({orbit:true,level})?.figure:null;
   const pup=dog?GardenLife.dogModel(dog,now):null;
   if(pup&&!reduced&&!timerNeedsTrain())timer=setTimeout(request,pup.action==='idle'?95:34);
   function timerNeedsTrain(){return route&&(ride||train?.running&&!reduced)}
   const focus=subject==='dog'?pup:child?LivingRig.pose(child):null;
   if(subject==='kid')frameActivity(focus,now);
   const ax=Math.cos(spin),az=Math.sin(spin),bx=-az*Math.sin(pitch),bz=ax*Math.sin(pitch),up=Math.cos(pitch);
   const visible=p=>{
    const item=Studio.parts[p.kind];
    if(!ceiling&&item.layer==='roof')return false;
    // Cut a narrow sight line through props, keeping the active fixture in place.
    const edge=item.layer==='edge';
    if(cutaway&&focus&&p.uid!==focus.goal?.uid&&(p.level||1)===(focus.level||1)&&
      (edge||item.layer==='object'||item.layer==='legacy')){
     // A recessed room can put the back of another wall in the sight line.
     const r=p.r||0,dx=p.x-focus.x+(edge?[0,.5,0,-.5][r]:0);
     const dz=p.z-focus.z+(edge?[-.5,0,.5,0][r]:0),ahead=dz*ax-dx*az;
     const span=edge?.25+.5*Math.abs(r%2?az:ax):.86;
     if(ahead>.28&&ahead<Math.min(3.4,1.35/Math.tan(pitch)+.65)&&Math.abs(dx*ax+dz*az)<span)return false;
    }
    if(!cutaway||item.layer!=='edge'||!['structure','wall'].includes(item.section))return true;
    return [-bz,bx,bz,-bx][p.r||0]<=.0001;
   };
   const b=game.structure(lot,level,visible);
   const xs=lot.map(p=>p.x),zs=lot.map(p=>p.z);
   const cx=focus?focus.x:ride?cars[0].x:xs.length?(Math.min(...xs)+Math.max(...xs))*.5:5,cz=focus?focus.z:ride?cars[0].z:zs.length?(Math.min(...zs)+Math.max(...zs))*.5:5;
   const diameter=xs.length?Math.hypot(Math.max(...xs)-Math.min(...xs)+1,Math.max(...zs)-Math.min(...zs)+1):4;
   const bedLift=focus?.bed?LivingRig.smooth(focus.blend*1.55)*(2*focus.mount-.52)-.32*focus.sleep:0;
   const height=focus?2*(focus.base||0)+(subject==='dog'?.43:.81+bedLift+.18*(focus.sit||0)):ride?.64:(level-1)*Construction.rise+1.2;
   const scale=(focus?Math.min(w/(w<h?1.63:2.45),h/1.97,340)*(subject==='dog'?1.33:1):ride?Math.min(w/4,h/3.2,180):Math.max(5,Math.min(172,(w-32)/(diameter+.55),(h-140)/(.56*diameter+height+.65))))*zoom;
   const point=(x,z,l=1)=>({x:w*.5+panX+scale*((x-cx)*ax+(z-cz)*az),
    y:h*.50+panY+scale*((x-cx)*bx+(z-cz)*bz+up*(height/2-(l-1)*Construction.rise))});
   model=GardenLandscape.draw({back,w,h,pw,ph,tw:scale*Math.SQRT2,elevation:scale*up,point,lot,
     preview:null,turn:spin,building:b,imageFor:game.imageFor,frame:request});
   ctx.drawImage(back,0,0,w,h);
   if(model){
    ctx.drawImage(model.house,0,0,w,h);
    const rig=model.hasRig();
    model.train(ctx,cars,rig?[child,pup].filter(Boolean):[]);
    if(dog&&!rig){
     const a=Math.PI/4-spin;
     const orient=(x,z)=>({x:x*Math.cos(a)-z*Math.sin(a),z:x*Math.sin(a)+z*Math.cos(a)});
     GardenLife.showPet(ctx,{point,tw:scale*Math.SQRT2,orient,orbit:true},dog);
     model.foreground(ctx,dog,point(dog.x,dog.z));
    }
   }
   canvas.dataset.angle=spin.toFixed(4);canvas.dataset.pitch=pitch.toFixed(4);
   canvas.dataset.zoom=String(zoom);canvas.dataset.meshParts=String(model?.count||0);
   if(cars.length)canvas.dataset.trainPosition=[cars[0].x,cars[0].z].map(v=>v.toFixed(3)).join(',');
   find('roof').textContent=ceiling?'지붕 열기':'지붕 닫기';
   find('wall').textContent=cutaway?'앞벽 닫기':'앞벽 열기';
  }
  function turn(delta,vertical=0){freeAngle=true;reframe=null;spin+=delta;pitch=clamp(pitch+vertical,.31,1.36);request()}
  function magnify(k){zoom=clamp(zoom*k,.46,5);request()}
  const actions={
   close:()=>dialog.close(),reset,left:()=>turn(-Math.PI/4),right:()=>turn(Math.PI/4),
   less:()=>magnify(.8),more:()=>magnify(1.25),
   roof(){ceiling=!ceiling;setTarget(null);request()},
   wall(){cutaway=!cutaway;setTarget(null);request()},
   ride(){
    if(ride){reset();return}
    ride=true;previous=0;setTarget(null);pitch=.53;zoom=1;panX=0;panY=0;
    dialog.querySelector('.orbit-tip').hidden=true;find('ride').textContent='집으로';find('ride').setAttribute('aria-pressed','true');request();
   },
   edit(){if(target){dialog.close();game.edit(target)}}
  };
  for(const [name,fn] of Object.entries(actions))find(name).onclick=fn;
  floor.onchange=()=>{
   if(living){game.changeFloor(maxLevel());subject='kid';lifeMenu();tip.hidden=true}
   reset();
  };
  function info(){
   const [a,b]=Array.from(pointers.values());
   return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(4,Math.hypot(a.x-b.x,a.y-b.y))}:a;
  }
  canvas.onpointerdown=e=>{
   if(pointers.size>=2)return;
   canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   moved=pointers.size>1;
  };
  canvas.onpointermove=e=>{
   if(!pointers.has(e.pointerId))return;
   const old=info(),x=e.clientX,y=e.clientY;
   if(!moved&&Math.hypot(x-old.x,y-old.y)<5)return;
   pointers.set(e.pointerId,{x,y});moved=true;
   const p=info();dialog.querySelector('.orbit-tip').hidden=true;
   if(p.d){
    panX=clamp(panX+p.x-old.x,-canvas.clientWidth*.46,canvas.clientWidth*.46);
    panY=clamp(panY+p.y-old.y,-canvas.clientHeight*.42,canvas.clientHeight*.42);
    magnify(p.d/old.d);
   }else turn((p.x-old.x)*.009,(p.y-old.y)*.006);
  };
  canvas.onpointerup=e=>{
   if(!pointers.delete(e.pointerId)||moved||!model)return;
   const box=canvas.getBoundingClientRect();
   const hit=model.hit(e.clientX-box.left,e.clientY-box.top);
   if(living){
    if(hit&&(hit.level||1)===maxLevel()){
     if(ResidentLife.activity(hit))choose(hit);
     else if(Studio.parts[hit.kind]?.layer==='floor'){subject='kid';lifeMenu();ResidentLife.choose(null,hit);tip.hidden=true}
    }
    return;
   }
   setTarget(hit);
   dialog.querySelector('.orbit-tip').hidden=true;
  };
  canvas.onpointercancel=canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
  canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0014))};
  dialog.onkeydown=e=>{
   const keys={ArrowLeft:actions.left,ArrowRight:actions.right,ArrowUp:()=>turn(0,.1),ArrowDown:()=>turn(0,-.1),
     '+':actions.more,'=':actions.more,'-':actions.less,Home:reset};
   if(e.target!==floor&&e.target!==task&&keys[e.key]){e.preventDefault();e.stopPropagation();keys[e.key]()}
  };
  const observer=new ResizeObserver(request);
  dialog.onclose=()=>{
   observer.disconnect();cancelAnimationFrame(queued);clearTimeout(timer);current=null;dialog.remove();
   game.frame();
  };
  current=request;document.body.append(dialog);dialog.showModal();observer.observe(canvas);reset();
 }
 return {open,get active(){return !!current},request(){current?.()}};
})();
