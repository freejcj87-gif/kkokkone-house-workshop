/* Touch placement is a draft. The saved lot and the material bag change only on confirmation. */
window.TouchBuilder=(()=>{
 let board,draft=null,gesture=null,pinch=null,loupe=null;
 const contacts=new Map();
 const directions=[['↖','왼쪽 위',0,-1],['↗','오른쪽 위',1,0],['↙','왼쪽 아래',-1,0],['↘','오른쪽 아래',0,1]];
 const level=p=>TowerArt.level(p);
 const el=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=value;return n};
 function control(id,label,fn,cls=''){const b=el('button',cls,label);b.type='button';b.id=id;b.onclick=fn;return b}
 function labelCell(p){return String.fromCharCode(65+p.x)+(p.z+1)}
 function tileKey(p){return p.x+','+p.z}
 function inside(p){return p&&p.x>=0&&p.z>=0&&p.x<board.n&&p.z<board.n}
 function houseParts(){
  const lot=s.studio.pieces,foot=new Set(lot.filter(p=>level(p)===1&&board.parts[p.kind].layer==='floor').map(tileKey));
  return lot.filter(p=>{
   const item=board.parts[p.kind];
   if(item.layer==='legacy'||level(p)>1)return true;
   if(board.groundOnly(item))return false;
   return ['floor','wall','roof','structure'].includes(item.section)||foot.has(tileKey(p));
  });
 }
 function midpoint(pieces){
  const floor=pieces.filter(p=>level(p)===1&&board.parts[p.kind].layer==='floor'),options=floor.length?floor:pieces;
  const x=options.reduce((total,p)=>total+p.x,0)/options.length,z=options.reduce((total,p)=>total+p.z,0)/options.length;
  const best=options.reduce((a,b)=>Math.hypot(a.x-x,a.z-z)<=Math.hypot(b.x-x,b.z-z)?a:b);
  return {x:best.x,z:best.z};
 }
 function translated(piece,dx,dz){return {...piece,x:piece.x+dx,z:piece.z+dz}}
 function snapshot(){const v=board.view;return {mode:v.mode,selected:v.selected,level:v.level,overview:v.overview,roofs:v.roofs,zoom:v.zoom,panX:v.panX,panY:v.panY,cursor:{...v.cursor}}}
 function enter(type,target,extra={}){
  const v=board.view,back=snapshot();
  const cell={x:target.x,z:target.z};
  draft={type,back,target:cell,origin:{...cell},error:'',...extra};
  if(type==='house'&&v.overview)v.roofs=v.editRoofs??true;
  if(type==='house'){v.level=1;v.overview=false;v.mode='inspect';v.zoom=1;v.panX=v.panY=0;v.selected=null}
  if(type==='item'){v.mode='move';v.selected=extra.piece.uid}
  v.cursor={...cell};check();render();board.frame();
 }
 function movePiece(piece){
  const error=board.floorDependency(piece);if(error){board.feedback(error);return false}
  enter('item',piece,{piece,turn:piece.r||0});return true;
 }
 function startHouse(){
  const pieces=houseParts();if(!pieces.length)return;
  const ids=new Set(pieces.map(p=>p.uid)),outside=s.studio.pieces.filter(p=>!ids.has(p.uid));
  enter('house',midpoint(pieces),{pieces,ids,outside});
 }
 function startPan(){
  enter('pan',board.view.cursor);
  if(board.view.zoom===1)board.zoom(.8);
 }
 function addAt(cell){enter('add',cell,{kind:board.view.active,turn:board.view.turn,color:board.view.color})}
 function proposed(){
  if(!draft)return null;
  const v=board.view;
  if(draft.type==='item')return {...draft.piece,...draft.target,r:draft.turn,level:v.level};
  if(draft.type==='add')return {uid:s.studio.nextId,kind:draft.kind,...draft.target,r:draft.turn,level:v.level,...(draft.color?{color:draft.color}:{})};
  return null;
 }
 function check(){
  if(!draft)return;
  const d=draft,v=board.view;d.error='';d.changed=true;
  if(d.type==='pan')return;
  if(d.type==='house'){
   const dx=d.target.x-d.origin.x,dz=d.target.z-d.origin.z;d.changed=!!(dx||dz);
   const lookup=new Map(d.pieces.map(p=>[p.uid,translated(p,dx,dz)]));
   d.shifted=s.studio.pieces.map(p=>lookup.get(p.uid)||p);
   if(!d.changed)return;
   const garden=new Set(d.outside.filter(p=>level(p)===1&&['object','ground','legacy'].includes(board.parts[p.kind].layer)).map(tileKey));
   for(const p of lookup.values()){
    if(!inside(p)){d.error='집이 집터 밖으로 나가. 안쪽으로 한 칸 옮겨 봐.';break}
    if(level(p)===1&&garden.has(tileKey(p))){d.error='마당에 다른 물건이 있어. 빈 쪽을 골라 봐.';break}
    const error=board.blocked(p,p.uid,d.shifted);if(error){d.error=error;break}
   }
  }else{
   const p=proposed();
   d.error=board.blocked(p,d.piece?.uid)||'';
   if(d.type==='item'){
    const old=d.piece;d.changed=old.x!==p.x||old.z!==p.z||level(old)!==v.level||old.r!==p.r;
   }else{
    const item=board.parts[p.kind];
    const missing=Object.entries(item.cost).filter(([k,count])=>count>s.stock[k]).map(([k,count])=>MATERIAL[k][0]+' '+(count-s.stock[k])+'개');
    if(!d.error&&missing.length)d.error=missing.join(' · ')+' 더 모으면 놓을 수 있어.';
    if(!d.error&&(item.ticket||0)>s.balance.tickets)d.error='세 과목 도장을 모아 꾸미기권을 받아 줘.';
   }
  }
 }
 function discard(){draft=null;gesture=null;hideLoupe();document.body.removeAttribute('data-touch-tool')}
 function cancel(){
  if(!draft)return;
  const {back,type}=draft,cam={zoom:board.view.zoom,panX:board.view.panX,panY:board.view.panY};
  discard();Object.assign(board.view,back);
  if(type==='pan')Object.assign(board.view,cam);
  if(type==='item'){s.studio.level=back.level;s.studio.overview=back.overview;save()}
  render();board.frame();
 }
 function accept(){
  if(!draft)return;
  check();if(draft.error||!draft.changed){refresh();return}
  const d=draft,v=board.view;
  if(d.type==='house'){
   s.studio.pieces=d.shifted;
   s.studio.history.push({houseMove:{ids:[...d.ids],dx:d.target.x-d.origin.x,dz:d.target.z-d.origin.z}});
   if(s.studio.history.length>24)s.studio.history.shift();
   discard();v.cursor={...d.target};s.studio.level=v.level;s.studio.overview=v.overview;save();board.feedback('집을 옮겼어. 마당은 제자리에 있어!');return;
  }
  const next=proposed();discard();
  if(d.type==='item'){v.mode='inspect';v.selected=d.piece.uid}
  if(d.type==='add')v.turn=d.turn;
  board.commit(d.piece||null,next,board.parts[next.kind].label+(d.type==='item'?' 옮겼어!':' 놓았어!'));
 }
 function undoHouse(h){
  const ids=new Set(h.ids);
  s.studio.pieces=s.studio.pieces.map(p=>ids.has(p.uid)?translated(p,-h.dx,-h.dz):p);
  s.studio.history.pop();board.view.selected=null;save();board.feedback('집이 원래 자리로 돌아왔어.');
 }
 function target(cell){
  if(!draft||draft.type==='pan')return;
  if(!inside(cell)){
   draft.error='집터 안에서 자리를 골라 줘.';refresh();board.frame();return;
  }
  if(draft.target.x===cell.x&&draft.target.z===cell.z&&!draft.error)return;
  draft.target={x:cell.x,z:cell.z};board.view.cursor={...draft.target};
  check();refresh();board.frame();
 }
 function step(dx,dz){if(draft)target({x:draft.target.x+dx,z:draft.target.z+dz})}
 function rotate(){
  if(!draft||!['add','item'].includes(draft.type))return;
  const kind=draft.kind||draft.piece.kind;if(board.parts[kind].fixed)return;
  draft.turn=(draft.turn+1)%4;check();refresh();board.frame();
 }
 function refresh(){
  if(!draft)return;
  const d=draft,status=byId('touch-status'),ok=byId('touch-place'),location=byId('touch-cell');
  if(location)location.textContent=labelCell(d.target)+' 칸';
  if(status){
   const message=d.error||(d.type==='house'?'모든 층을 함께 옮겨. 정원은 그대로야.':d.type==='pan'?'손가락으로 밀어 봐. 두 손가락을 벌리면 커져.':'원하는 칸을 톡 누르거나 끌어 봐.');
   if(status.textContent!==message)status.textContent=message;
   status.classList.toggle('touch-error',!!d.error);
  }
  if(ok)ok.disabled=!!d.error||!d.changed;
 }
 function houseButton(parent){
  const b=control('touch-house','집 통째로 옮기기',startHouse,'touch-entry');b.disabled=!houseParts().length;parent.append(b);
 }
 function editTools(parent){
  const bar=el('div','touch-entries');houseButton(bar);bar.append(control('touch-pan','화면 밀기',startPan,'touch-entry'));parent.append(bar);
 }
 function panel(parent){
  if(!draft)return false;
  const d=draft,box=el('section','touch-editor');box.setAttribute('aria-labelledby','touch-heading');parent.append(box);
  const intro=el('div','touch-intro'),heading=el('h2','');heading.id='touch-heading';
  const name=d.kind||d.piece?.kind,copy=d.type==='house'?'집 통째로 옮기기':d.type==='pan'?'화면 밀기':board.parts[name].label+(d.type==='add'?' 놓기':' 옮기기');
  heading.textContent=copy;intro.append(heading);
  if(d.type!=='pan'){const chip=el('span','touch-cell');chip.id='touch-cell';intro.append(chip)}
  const status=el('p','');status.id='touch-status';status.setAttribute('role','status');intro.append(status);box.append(intro);
  if(d.type!=='pan'){
   const pad=el('div','touch-pad');pad.setAttribute('role','group');pad.setAttribute('aria-label','한 칸씩 움직이기');
   const label=el('small','','한 칸씩');pad.append(label);
   directions.forEach(([glyph,caption,dx,dz],i)=>{const b=control('touch-nudge-'+i,glyph,()=>step(dx,dz));b.setAttribute('aria-label',caption+' 한 칸');pad.append(b)});
   if(name&&!board.parts[name].fixed){const rot=control('touch-turn','↻',rotate);rot.setAttribute('aria-label','방향 돌리기');pad.append(rot)}
   box.append(pad);
  }
  const actions=el('div','touch-decisions');actions.append(control('touch-cancel',d.type==='pan'?'다시 꾸미기':'취소',cancel));
  if(d.type!=='pan')actions.append(control('touch-place',d.type==='house'?'여기로 옮기기':'여기에 놓기',accept));box.append(actions);
  document.body.dataset.touchTool=d.type;refresh();return true;
 }
 function markers(c,point,tw){
  if(!draft||draft.type==='pan'||board.view.tour||board.view.overview)return;
  const d=draft,at=point(d.target.x,d.target.z);
  c.save();c.lineJoin='round';
  const ring=(x,z,color,width,dash=[])=>{
   c.beginPath();for(const [i,[a,b]] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].entries()){
    const v=point(x+a,z+b);if(i)c.lineTo(v.x,v.y);else c.moveTo(v.x,v.y);
   }c.closePath();c.setLineDash(dash);c.lineWidth=width;c.strokeStyle=color;c.stroke();
  };
  if(d.type==='house'){
   const distinct=new Map(d.pieces.filter(p=>level(p)===1).map(p=>[tileKey(p),p]));
   for(const p of distinct.values())ring(p.x,p.z,'#fff7e3b8',2,[4,4]);
  }
  const ink=d.error?'#a43a36':'#1b6043';
  ring(d.target.x,d.target.z,'#fffdf0',Math.max(3,Math.min(5,tw*.12)));
  ring(d.target.x,d.target.z,ink,Math.max(1.5,Math.min(2.6,tw*.06)));
  // A pin over the model remains legible when the grid becomes small.
  const base=at.y+tw*.25,offset=Math.max(6,Math.min(tw*.19,12));
  c.setLineDash([]);c.beginPath();c.arc(at.x,base+offset,4,0,Math.PI*2);c.fillStyle=ink;c.fill();c.lineWidth=1.5;c.strokeStyle='#fffdf0';c.stroke();c.restore();
 }
 function hitFriendly(pos,isTouch){
  const exact=board.hit(pos.x,pos.y);if(exact||!isTouch)return exact;
  for(const radius of [6,12,17])for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0],[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){
   const p=board.hit(pos.x+dx*radius,pos.y+dy*radius);if(p)return p;
  }
  return null;
 }
 function hideLoupe(){if(loupe)loupe.hidden=true}
 function showLoupe(pos){
  if(!draft||draft.type==='pan')return;
  if(!loupe){
   loupe=el('div','touch-loupe');loupe.setAttribute('aria-hidden','true');
   loupe.append(el('canvas'),el('span'));byId('studio-board').append(loupe);
  }
  const b=board.canvas,preview=loupe.firstChild,caption=loupe.lastChild;
  loupe.hidden=false;
  // Move below the finger only when there is no headroom above it.
  loupe.style.left=Math.min(b.clientWidth-39,Math.max(39,pos.x))+'px';
  loupe.style.top=(pos.y>98?pos.y-94:Math.min(b.clientHeight-79,pos.y+24))+'px';
  const current=board.point(draft.target.x,draft.target.z),next=board.point(draft.target.x+1,draft.target.z),tile=Math.abs(next.x-current.x)*2;
  const ratio=b.width/b.clientWidth,side=Math.max(31,Math.min(84,tile*1.55)),cropX=(current.x-side/2)*ratio,cropY=(current.y-side*.79)*ratio;
  preview.width=80;preview.height=68;const c=preview.getContext('2d');c.fillStyle='#e6e8bf';c.fillRect(0,0,80,68);c.drawImage(b,cropX,cropY,side*ratio,side*.85*ratio,0,0,80,68);
  caption.textContent=labelCell(draft.target);
 }
 function position(e){const b=board.canvas.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}}
 function rawCell(pos){
  const origin=board.point(0,0),next=board.point(1,0),tw=(next.x-origin.x)*2;
  return {x:Math.round((pos.x-origin.x-2*(pos.y-origin.y))/tw),z:Math.round((pos.x-origin.x+2*(pos.y-origin.y))/tw)};
 }
 function panFrom(g,pos){
  board.view.panX=g.panX+pos.x-g.start.x;board.view.panY=g.panY+pos.y-g.start.y;board.clampPan();board.frame();
 }
 function pairs(){const [a,b]=[...contacts.values()];return {distance:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
 function down(e){
  if(e.button!==0&&e.pointerType==='mouse')return;
  const pos=position(e),v=board.view;
  contacts.set(e.pointerId,pos);board.canvas.setPointerCapture(e.pointerId);
  if(contacts.size>1){
   gesture=null;hideLoupe();if(contacts.size===2){const pair=pairs();pinch={...pair,zoom:v.zoom}}
   return;
  }
  board.draw();const isTouch=e.pointerType!=='mouse';
  gesture={id:e.pointerId,start:pos,last:pos,panX:v.panX,panY:v.panY,touch:isTouch,moved:false,
   picked:!draft&&v.mode==='inspect'&&!v.tour&&!v.overview?hitFriendly(pos,isTouch):null,
   source:rawCell(pos),tileWidth:(board.point(1,0).x-board.point(0,0).x)*2,original:draft?{...draft.target}:null};
 }
 function move(e){
  const pos=position(e),v=board.view;
  if(!contacts.has(e.pointerId)){
   if(!draft&&!contacts.size&&!v.tour&&e.pointerType==='mouse'){const cell=board.cellAt(pos.x,pos.y);if(cell){v.cursor=cell;board.frame()}}
   return;
  }
  contacts.set(e.pointerId,pos);
  if(contacts.size>1){
   if(contacts.size!==2||!pinch||v.overview||v.tour)return;
   const pair=pairs(),wanted=pinch.zoom*pair.distance/Math.max(1,pinch.distance);
   if(Math.abs(wanted-v.zoom)>=.08)board.zoom(wanted-v.zoom,pair);
   v.panX+=pair.x-pinch.x;v.panY+=pair.y-pinch.y;board.clampPan();board.frame();pinch.x=pair.x;pinch.y=pair.y;return;
  }
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  if(!g.moved&&Math.hypot(pos.x-g.start.x,pos.y-g.start.y)<(g.touch?9:6))return;
  if(!g.moved){
   g.moved=true;
   if(!draft&&!v.tour&&!v.overview){
    if(g.picked){if(movePiece(g.picked))g.original={x:g.picked.x,z:g.picked.z}}
    else if(g.touch&&v.mode==='add'&&v.active&&inside(g.source)){addAt(g.source);g.original={...g.source}}
   }
  }
  g.last=pos;
  if(draft&&draft.type!=='pan'){
   const cell=rawCell(pos);
   // Preserve the point at which a child grabbed a tall object or a whole footprint.
   if(g.original){
    const dx=pos.x-g.start.x,dy=pos.y-g.start.y;
    target({x:g.original.x+Math.round((dx-2*dy)/g.tileWidth),z:g.original.z+Math.round((dx+2*dy)/g.tileWidth)});
   }else target(cell);
   if(g.touch){board.draw();showLoupe(pos)}return;
  }
  if(!v.tour&&!v.overview&&v.zoom>1)panFrom(g,pos);
 }
 function end(e,cancelled=false){
  if(!contacts.has(e.pointerId))return;
  contacts.delete(e.pointerId);hideLoupe();
  const g=gesture;gesture=null;
  if(pinch){if(!contacts.size)pinch=null;return}
  if(cancelled||!g||g.id!==e.pointerId||g.moved)return;
  const pos=position(e),v=board.view,cell=board.cellAt(pos.x,pos.y);
  if(draft){if(draft.type!=='pan')target(cell);return}
  if(g.touch&&!v.tour&&!v.overview&&v.mode==='add'&&v.active){
   if(cell)addAt(cell);else board.feedback('집터 안에서 놓고 싶은 칸을 눌러 봐.');return;
  }
  if(g.picked&&g.touch){v.cursor={x:g.picked.x,z:g.picked.z};board.inspect(g.picked.uid);return}
  board.tap(pos.x,pos.y);
 }
 function attach(api){
  board=api;const c=api.canvas;
  c.addEventListener('pointerdown',down);c.addEventListener('pointermove',move);
  c.addEventListener('pointerup',e=>end(e));c.addEventListener('pointercancel',e=>end(e,true));
  c.addEventListener('lostpointercapture',e=>end(e,true));
 }
 function key(e){
  if(!draft)return false;
  const arrows={ArrowLeft:[0,-1],ArrowUp:[1,0],ArrowDown:[-1,0],ArrowRight:[0,1]};
  if(e.key==='Escape')cancel();
  else if(draft.type==='pan')return false;
  else if(arrows[e.key])step(...arrows[e.key]);
  else if(e.key==='Enter'||e.key===' ')accept();
  else if(e.key.toLowerCase()==='r')rotate();
  else return false;
  e.preventDefault();return true;
 }
 function sync(){
  if(draft&&(s.mode!=='build'||board.view.tour)){
   const back=draft.back;discard();
   if(s.mode!=='build'){Object.assign(board.view,back);s.studio.level=back.level;s.studio.overview=back.overview;save()}
  }
 }
 return {attach,key,ghost:proposed,editing:()=>!!draft,wholeHouse:()=>draft?.type==='house',visibleLot:()=>draft?.shifted,locksFloor:()=>draft?.type==='house'||draft?.type==='pan',
  reset:discard,floorChanged:()=>{check();refresh()},movePiece,undoHouse,editTools,houseButton,panel,markers,sync};
})();
