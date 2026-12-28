// The way to 꼬꼬 섬. The 3D island is a separate bundle that loads the first time it is visited.
const KkokkoFerry=(()=>{
 const shell=byId('app-shell'),door=byId('island-visit');
 let game=null,busy=false,loading=null;
 const bundle=()=>loading||=new Promise((ok,fail)=>{
  const el=document.createElement('script');el.src=ISLAND_SRC;
  el.onload=()=>window.KkokkoIsland?ok():fail(Error('Island bundle is empty'));
  el.onerror=()=>{loading=null;el.remove();fail(Error('Island bundle did not load'))};
  document.head.append(el);
 });
 // Residents normally arrive with the garden. Fetch them here when the island is opened first.
 async function residents(){
  if(LivingModels.ready)return;
  try{const data=await GardenLandscape.read(LIVING_KIT);if(!LivingModels.ready)LivingModels.install(data)}
  catch(e){console.warn('Using plush island friends',String(e))}
 }
 const affordable=d=>Object.entries(d).every(([k,n])=>n<=(s.stock[k]||0));
 const host={
  load:()=>s.island,
  save(island){s.island=island;save()},
  stock:()=>s.stock,
  spend(d){
   if(!affordable(d))return false;
   for(const [k,n] of Object.entries(d))s.stock[k]=(s.stock[k]||0)-n;
   return true;
  },
  icon:materialIcon,name:k=>MATERIAL[k][0],
  models:LivingModels,rig:LivingRig,
  look:()=>({...ResidentCloset.defaults,...s.studio.resident?.style}),
  dog(){const d=s.studio.gardenLife?.dog;return d?{breed:d.breed,style:d.style||{},name:d.name}:null},
  closed(where){game=null;ashore(where)}
 };
 function mark(on){history.replaceState(null,'',on?'#island':location.pathname+location.search)}
 function ashore(where){
  mark(false);shell.hidden=false;shell.inert=false;document.body.classList.remove('on-island');
  if(where==='study'&&s.mode!=='gather'){setMode('gather');return}
  render();door.focus({preventScroll:true});
 }
 function notice(text){
  const box=document.createElement('div');box.className='ferry';box.setAttribute('role','status');
  const picture=new Image();picture.src=ART['island-door'];picture.alt='';
  const words=document.createElement('p');words.textContent=text;
  box.append(picture,words);document.body.append(box);return box;
 }
 async function open(){
  if(busy||game||EstateExhibit.enabled)return;
  busy=true;Studio.exitTour();
  const boat=notice('꼬꼬 섬으로 가는 중…');
  try{
   await Promise.all([bundle(),residents()]);
   shell.hidden=true;shell.inert=true;document.body.classList.add('on-island');mark(true);
   game=await KkokkoIsland.open(host,document.body);
   boat.remove();
  }catch(e){
   console.warn('Island closed',String(e));
   shell.hidden=false;shell.inert=false;document.body.classList.remove('on-island');mark(false);render();
   boat.querySelector('p').textContent='이 기기에서는 꼬꼬 섬을 열 수 없어. 집공방에서 놀자!';
   const back=button('집공방으로','action',()=>{boat.remove();door.focus({preventScroll:true})});boat.append(back);back.focus();
  }finally{busy=false}
 }
 door.onclick=open;
 // #island goes straight to the shore, once a child's age is known.
 if(location.hash==='#island'&&!ParentReport.active()&&!EstateExhibit.enabled){
  if(validAge(s.age)){resume();open()}
  else ageDialog.addEventListener('close',()=>{if(validAge(s.age))open()},{once:true});
 }
 return {open,get game(){return game}};
})();
