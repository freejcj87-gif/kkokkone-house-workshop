// A second camera on the live construction. It never writes camera changes into the save.
const HouseOrbit=(()=>{
 let current=null;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 function open(game){
  if(current||!GardenLandscape.ready)return;
  const dialog=document.createElement('dialog');
  dialog.id='orbit-room';dialog.setAttribute('aria-label','우리 집 3D 둘러보기');
  dialog.innerHTML='<canvas tabindex="0" aria-label="손가락으로 돌리고 두 손가락으로 확대해 봐."></canvas>'+
   '<div class="orbit-top"><button data-act="close">‹ 꾸미기로</button><select aria-label="어디까지 볼까?"></select>'+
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
  const top=Math.max(...game.pieces.map(p=>p.level||1));
  floor.add(new Option('집 전체','all'));
  for(let i=1;i<=top;i++)floor.add(new Option(i===1?'1층 · 정원':i+'층까지',i));
  floor.value=game.overview?'all':String(Math.min(game.level,top));
  let ceiling=game.roofs,cutaway=game.frontOpen,spin,pitch,zoom,panX,panY,queued=0,model=null,target=null,moved=false;
  const maxLevel=()=>floor.value==='all'?top:Number(floor.value);
  const setTarget=p=>{
   target=p;find('edit').hidden=!p;
   if(p)find('edit').textContent=Studio.parts[p.kind].label+' 고치기';
  };
  function reset(){
   ride=false;previous=0;find('ride').textContent='기차 따라가기';find('ride').setAttribute('aria-pressed','false');
   spin=Math.PI*.21;pitch=.57;zoom=1;panX=0;panY=0;setTarget(null);request();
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
   const ax=Math.cos(spin),az=Math.sin(spin),bx=-az*Math.sin(pitch),bz=ax*Math.sin(pitch),up=Math.cos(pitch);
   const visible=p=>{
    const item=Studio.parts[p.kind];
    if(!ceiling&&item.layer==='roof')return false;
    if(!cutaway||item.layer!=='edge'||!['structure','wall'].includes(item.section))return true;
    return [-bz,bx,bz,-bx][p.r||0]<=.0001;
   };
   const b=game.structure(lot,level,visible);
   const xs=lot.map(p=>p.x),zs=lot.map(p=>p.z);
   const cx=ride?cars[0].x:(Math.min(...xs)+Math.max(...xs))*.5,cz=ride?cars[0].z:(Math.min(...zs)+Math.max(...zs))*.5;
   const diameter=Math.hypot(Math.max(...xs)-Math.min(...xs)+1,Math.max(...zs)-Math.min(...zs)+1);
   const height=ride?.64:(level-1)*Construction.rise+1.2;
   const scale=(ride?Math.min(w/4,h/3.2,180):Math.max(5,Math.min(172,(w-32)/(diameter+.55),(h-140)/(.56*diameter+height+.65))))*zoom;
   const point=(x,z,l=1)=>({x:w*.5+panX+scale*((x-cx)*ax+(z-cz)*az),
    y:h*.50+panY+scale*((x-cx)*bx+(z-cz)*bz+up*(height/2-(l-1)*Construction.rise))});
   model=GardenLandscape.draw({back,w,h,pw,ph,tw:scale*Math.SQRT2,elevation:scale*up,point,lot,
     preview:null,turn:spin,building:b,imageFor:game.imageFor,frame:request});
   ctx.drawImage(back,0,0,w,h);
   if(model){
    ctx.drawImage(model.house,0,0,w,h);
    model.train(ctx,cars);
    const dog=game.garden?.dog;
    if(dog){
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
  function turn(delta,vertical=0){spin+=delta;pitch=clamp(pitch+vertical,.31,1.36);request()}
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
  floor.onchange=reset;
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
   setTarget(model.hit(e.clientX-box.left,e.clientY-box.top));
   dialog.querySelector('.orbit-tip').hidden=true;
  };
  canvas.onpointercancel=canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
  canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0014))};
  dialog.onkeydown=e=>{
   const keys={ArrowLeft:actions.left,ArrowRight:actions.right,ArrowUp:()=>turn(0,.1),ArrowDown:()=>turn(0,-.1),
     '+':actions.more,'=':actions.more,'-':actions.less,Home:reset};
   if(e.target!==floor&&keys[e.key]){e.preventDefault();e.stopPropagation();keys[e.key]()}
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
