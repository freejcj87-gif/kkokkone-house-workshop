/* A recipe follows the child between the cabinet, study table and building lot. */
window.Crafting = (() => {
 function current() {
  const plan=s.craftPlan;
  if(!plan||!Object.hasOwn(Studio.parts,plan.kind))return null;
  const part=Studio.parts[plan.kind];
  if(['hidden','legacy'].includes(part.section))return null;
  return {part,color:TowerArt.validColor(plan.color)};
 }
 function progress(part) {
  const materials=Object.entries(part.cost).map(([key,need])=>({
   key,need,lack:Math.max(0,need-s.stock[key]-s.bag[key])
  }));
  const sets=Math.max(0,(part.ticket||0)-s.balance.tickets);
  const subjects=SUBJECT.map((_,index)=>index).filter(index=>s.balance.stamps[index]<sets);
  return {materials,subjects,ready:!materials.some(entry=>entry.lack)&&!subjects.length};
 }
 function recommendSubject() {
  const target=current();
  if(!target||s.pending||s.lastReward)return;
  const subjects=progress(target.part).subjects;
  if(subjects.length&&!subjects.includes(s.subject))s.subject=subjects[0];
 }
 function study() {
  recommendSubject();setMode('gather');
 }
 function start(kind,color) {
  s.craftPlan={kind,color:TowerArt.validColor(color)};
  const plan=current();
  if(!plan){delete s.craftPlan;return}
  if(progress(plan.part).ready)Studio.choose(kind,plan.color);
  else study();
 }
 function cancel() {
  delete s.craftPlan;save();render('만들기 목표를 내려놓았어. 모은 재료는 그대로야.');
 }
 function equip(message='') {
  const plan=current();
  if(!plan||s.mode!=='build'||!progress(plan.part).ready)return false;
  Studio.choose(plan.part.id,plan.color,message);
  return true;
 }
 function painted(kind,color) {
  if(current()?.part.id===kind){s.craftPlan.color=color;save()}
 }
 function placed(piece) {
  const plan=current();
  if(!plan||piece.kind!==plan.part.id||TowerArt.validColor(piece.color)!==plan.color)return '';
  const history=s.studio.history.at(-1);
  if(history?.after?.uid===piece.uid)history.crafted={...s.craftPlan};
  delete s.craftPlan;
  return plan.part.label+' 만들기 성공! 원하는 자리에 놓았어.';
 }
 function unplaced(history) {
  if(history.crafted&&!current())s.craftPlan={...history.crafted};
 }
 function action(text,id,click) {
  const btn=button(text,'craft-action',click);btn.id=id;return btn;
 }
 function renderPanel() {
  byId('craft-panel')?.remove();
  const plan=current();
  if(!plan||document.body.hasAttribute('data-touch-tool')||Studio.view.tour&&s.mode==='build')return;
  const {part,color}=plan,studyMode=s.mode==='gather',{materials,subjects,ready}=progress(part);
  const box=document.createElement('section');box.id='craft-panel';box.setAttribute('aria-label','만들고 싶은 부품');
  const im=new Image();im.alt='';im.className='craft-icon';im.src=Studio.icon(part.id);
  if(color)Studio.previewIcon(part.id,color).then(src=>{if(src&&im.isConnected)im.src=src}).catch(()=>{});
  const text=document.createElement('div'),name=document.createElement('strong'),note=document.createElement('small');
  text.className='craft-copy';name.textContent=part.label;
  const missing=materials.filter(m=>m.lack).map(m=>MATERIAL[m.key][0]+' '+m.lack+'개');
  if(subjects.length)missing.push(subjects.map(j=>SUBJECT[j]).join('·')+' 도장');
  note.textContent=ready?(studyMode?'집에 가져가면 만들 수 있어!':'놓고 싶은 칸을 골라 봐.'):'더 모으자 · '+missing.join(', ');
  text.append(name,note);box.append(im,text);
  if(!studyMode&&!ready)box.append(action('재료 모으기','craft-study',study));
  if(studyMode&&ready)box.append(action('집에 놓으러 가기','craft-home',returnHome));
  const selected=Studio.view.mode==='add'&&Studio.view.active===part.id&&Studio.view.color===color&&!Studio.view.overview&&!Studio.view.plan;
  if(!studyMode&&ready&&!selected)box.append(action('이 부품 들기','craft-equip',()=>equip()));
  const close=action('×','craft-cancel',cancel);close.ariaLabel='이 부품 만들기 취소';box.append(close);
  if(studyMode){
   byId('content').prepend(box);
   for(const {key,lack} of materials){
    const b=byId('content').querySelector('[data-reward="'+key+'"]');
    if(b&&lack){b.classList.add('craft-needed');const label=document.createElement('small');label.textContent='필요해';b.append(label)}
   }
   for(const j of subjects){const b=byId('content').querySelector('[data-subject="'+j+'"]');if(b){b.classList.add('craft-subject');b.setAttribute('aria-label',SUBJECT[j]+' · 필요한 도장')}}
  }else byId('content').before(box);
 }
 return {current,start,equip,recommendSubject,painted,placed,unplaced,renderPanel};
})();
