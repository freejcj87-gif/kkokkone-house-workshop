// Learned materials belong to the same workshop wallet used when building a house.
// A fitting is a draft until the child presses the priced action in the footer.
const ResidentCloset=(()=>{
 const defaults=Object.freeze({skin:'peach',hair:'long',hairColor:'ink',outfit:'stripe',color:'forest',makeup:'none',prop:'none',accessory:'none'});
 const options={
  outfit:[['stripe','줄무늬 티'],['overalls','멜빵바지',{cloth:2,metal:1}],['dress','꽃잎 원피스',{cloth:2,leaf:1}],['hoodie','후드티',{cloth:2,wood:1}]],
  color:[['forest','숲색'],['mint','민트',{leaf:1}],['berry','딸기',{leaf:1,clay:1}],['sky','하늘',{glass:1}],['honey','살구',{clay:1}],['violet','보라',{leaf:1,stone:1}]],
  hair:[['long','긴 머리'],['bob','단발',{cloth:1}],['short','짧은 머리',{cloth:1,leaf:1}],['buns','양쪽 묶음',{cloth:1,metal:1}]],
  hairColor:[['ink','검정'],['chestnut','밤색',{wood:1,leaf:1}],['honey','꿀색',{clay:1,leaf:1}]],
  makeup:[['none','그대로'],['peachblush','복숭아 볼',{clay:1,leaf:1}],['freckles','주근깨',{wood:1}],['star','별빛 무늬',{glass:1,leaf:1},true]],
  prop:[['none','들지 않기'],['satchel','어깨 가방',{cloth:2,metal:1}],['backpack','배낭',{cloth:2,wood:1}],['scarf','목도리',{cloth:1,leaf:1}]],
  accessory:[['none','장식 없이'],['bow','머리 리본',{cloth:1}],['glasses','동그란 안경',{glass:2,metal:1}],['flower','꽃 머리핀',{leaf:2,clay:1}]],
  skin:[['peach','복숭아빛'],['gold','꿀빛'],['umber','밤빛']]
 };
 const shelves=[
  ['clothes','옷',[['outfit','옷 모양'],['color','옷 색']]],
  ['hair','머리',[['hair','머리 모양'],['hairColor','머리 색']]],
  ['face','화장',[['makeup','얼굴 꾸미기']]],
  ['props','패션 소품',[['prop','소품']]],
  ['accessories','액세서리',[['accessory','장식']]],
  ['profile','내 모습',[['skin','피부색']]]
 ];
 const fields=Object.keys(defaults),entries=new Map();
 for(const prop of fields)for(const [value,name,price,ticket] of options[prop])entries.set(prop+':'+value,{prop,value,name,price,ticket});
 const chooseStyle=raw=>Object.fromEntries(fields.map(k=>[k,entries.has(k+':'+raw?.[k])?raw[k]:defaults[k]]));
 function wardrobe(r){
  const prior=r.wardrobe;
  if(prior?.version===1&&Array.isArray(prior.owned))return prior;
  const old=new Set(Array.isArray(prior?.owned)?prior.owned.filter(k=>entries.has(k)):[]);
  // A look worn before the cabinet had prices remains available after changing clothes.
  const worn=chooseStyle(r.style);
  for(const k of fields){const id=k+':'+worn[k];if(entries.get(id).price)old.add(id)}
  r.wardrobe={version:1,owned:[...old]};
  save();return r.wardrobe;
 }
 function quote(style,owned){
  const due={},items=[];
  let tickets=0;
  for(const prop of fields){
   const id=prop+':'+style[prop],item=entries.get(id);
   if(!item?.price||owned.includes(id))continue;
   items.push(id);
   if(item.ticket)tickets++;
   for(const [material,count] of Object.entries(item.price))due[material]=(due[material]||0)+count;
  }
  const missing=Object.fromEntries(Object.entries(due).filter(([k,n])=>s.stock[k]<n).map(([k,n])=>[k,n-s.stock[k]]));
  return {items,due,missing,tickets};
 }
 function ticketGap(tickets){
  const need=tickets-s.balance.tickets;
  if(need<=0)return null;
  const subjects=[0,1,2].filter(j=>s.balance.stamps[j]<need);
  return {need,subjects,readyToReturn:StudyBalance.ready(s.balance)>=need};
 }
 function wishTicket(){
  const cabinet=s.studio.resident?.wardrobe;
  if(!cabinet?.wish)return null;
  return ticketGap(quote(chooseStyle(cabinet.wish.style),Array.isArray(cabinet.owned)?cabinet.owned:[]).tickets);
 }
 function wishNeeds(){
  const cabinet=s.studio.resident?.wardrobe;
  if(!cabinet?.wish)return null;
  const {due}=quote(chooseStyle(cabinet.wish.style),Array.isArray(cabinet.owned)?cabinet.owned:[]);
  const missing={};
  for(const [k,count] of Object.entries(due)){
   const need=count-s.stock[k]-s.bag[k];
   if(need>0)missing[k]=need;
  }
  return missing;
 }
 const materials=cost=>Object.entries(cost).map(([k,n])=>MATERIAL[k][0]+' '+n+'개').join(' · ');
 const node=(tag,cls,label)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(label)el.textContent=label;return el};
 const button=(id,word,cb)=>{const b=node('button',null,word);b.type='button';b.id=id;b.onclick=cb;return b};
 function open(resident,onClose,onCommit){
  const cabinet=wardrobe(resident),draft=chooseStyle(cabinet.wish?.style||resident.style);
  const savedName=cabinet.wish?.name??resident.name;
  let draftName=typeof savedName==='string'?savedName.slice(0,12):'나',done=false;
  let active=shelves.some(([id])=>id===cabinet.wish?.shelf)?cabinet.wish.shelf:'clothes';
  const bestAngle=()=>active==='props'&&draft.prop==='backpack'?Math.PI/2:-Math.PI/4;
  let angle=bestAngle();
  const dialog=node('dialog','resident-closet');dialog.id='resident-closet';dialog.setAttribute('aria-labelledby','closet-title');
  const header=node('header'),title=node('h2',null,'내 캐릭터 꾸미기');title.id='closet-title';
  header.append(title,button('closet-close','닫기',()=>dialog.close()));
  const body=node('div','closet-body'),mirror=node('section','resident-mirror'),picture=node('canvas');picture.width=picture.height=208;
  picture.id='closet-mirror';picture.setAttribute('role','img');picture.setAttribute('aria-label','선택한 모습 미리보기');
  const rotate=button('closet-turn','돌려 보기',()=>{angle+=Math.PI/2;paint()});
  const first=button('closet-first-look','첫 차림 입어 보기',()=>{
   const skin=draft.skin;Object.assign(draft,defaults,{skin});active='clothes';angle=bestAngle();update(true);choices.scrollTop=0;
  });
  const ill=node('img');ill.alt='';
  if(ART['resident-first-look'])ill.src=ART['resident-first-look'];else ill.src=ResidentArt.picture(defaults,-Math.PI/4,'idle',0,64,'mirror').toDataURL();
  first.prepend(ill);
  const mirrorActions=node('div','mirror-actions');mirrorActions.append(rotate,first);mirror.append(picture,mirrorActions);
  const catalog=node('div','closet-catalog'),tabs=node('nav','closet-shelves'),choices=node('div','closet-options');
  tabs.setAttribute('aria-label','꾸밀 곳');choices.id='closet-choices';choices.tabIndex=-1;
  for(const [id,label] of shelves){
   const b=button('closet-tab-'+id,label,()=>{active=id;angle=bestAngle();update(true);choices.scrollTop=0});
   const art=ART['closet-'+id];
   if(art){const icon=node('img');icon.src=art;icon.alt='';b.prepend(icon)}
   b.dataset.closetTab=id;b.setAttribute('aria-controls','closet-choices');tabs.append(b);
  }
  catalog.append(tabs,choices);body.append(mirror,catalog);
  const footer=node('footer'),receipt=node('div','closet-receipt'),total=node('strong'),lack=node('small');
  total.id='closet-cost';lack.id='closet-short';receipt.setAttribute('role','status');receipt.append(total,lack);
  const apply=button('closet-apply','입기',()=>{
   if(done||!dialog.open||resident!==s.studio.resident)return;
   const bill=quote(draft,cabinet.owned);
   if(Object.keys(bill.missing).length||ticketGap(bill.tickets)){update(false);return}
   if(bill.tickets&&!StudyBalance.spend(s.balance)){update(false);return}
   done=true;
   for(const [k,n] of Object.entries(bill.due))s.stock[k]-=n;
   cabinet.owned.push(...bill.items);
   resident.style={...draft};resident.name=draftName.trim().slice(0,12)||'나';
   delete cabinet.wish;
   save();dialog.close();onCommit(bill.items.length);
  });
  const study=button('closet-study','공부방에서 모으기',()=>{
   if(done||!dialog.open||resident!==s.studio.resident)return;
   done=true;cabinet.wish={style:{...draft},name:draftName.trim().slice(0,12),shelf:active};
   save();dialog.close();setMode('gather');
  });
  const actions=node('div','closet-checkout');actions.append(apply,study);footer.append(receipt,actions);
  dialog.append(header,body,footer);
  function paint(){
   const c=picture.getContext('2d'),size=picture.width;c.clearRect(0,0,size,size);
   const detail=['hair','face','accessories','profile'].includes(active);
   picture.setAttribute('aria-label',detail?'선택한 머리와 얼굴 크게 보기':'선택한 차림 전신 보기');
   if(LivingModels.mirror(picture,{type:'kid',style:{...draft}},angle+Math.PI/4,detail))return;
   const sprite=ResidentArt.picture(draft,angle,'idle',0,size,'mirror');
   if(['hair','face','accessories','profile'].includes(active)){
    const side=size*(active==='face'?.44:.56);
    c.drawImage(sprite,(size-side)/2,0,side,side,0,0,size,size);
    picture.setAttribute('aria-label','선택한 머리와 얼굴 크게 보기');
   }else{
    c.drawImage(sprite,0,0);
    picture.setAttribute('aria-label','선택한 차림 전신 보기');
   }
  }
  function sample(prop,value){
   const pigment=prop==='color'?ResidentArt.palettes[value]?.[0]:prop==='skin'?ResidentArt.skinColors[value]:prop==='hairColor'?ResidentArt.hairColors[value]:null;
   if(pigment){const chip=node('i','closet-swatch');chip.style.backgroundColor=pigment;return chip}
   const cv=node('canvas');cv.width=cv.height=54;cv.ariaHidden='true';
   const view=prop==='prop'&&value==='backpack'?Math.PI/2:-Math.PI/4;
   if(LivingModels.mirror(cv,{type:'kid',style:{...draft,[prop]:value}},view+Math.PI/4,['accessory','makeup','hair'].includes(prop)))return cv;
   const pic=ResidentArt.picture({...draft,[prop]:value},view,'idle',0,80,'mirror');
   if(['accessory','makeup','hair'].includes(prop))cv.getContext('2d').drawImage(pic,18,2,45,47,0,0,54,54);
   else cv.getContext('2d').drawImage(pic,16,20,48,54,0,0,54,54);
   return cv;
  }
  function drawChoices(){
   choices.replaceChildren();
   if(active==='profile'){
    const label=node('label','resident-name','내 이름'),name=node('input');name.id='resident-name';name.maxLength=12;name.autocomplete='off';name.value=draftName;
    name.oninput=()=>{draftName=name.value};label.append(name);choices.append(label);
   }
   for(const [key,label] of shelves.find(([id])=>id===active)[2]){
    const group=node('fieldset'),row=node('div','closet-choices');group.append(node('legend',null,label));
    for(const [value,word,price,ticket] of options[key]){
     const id=key+':'+value;
     const b=button('look-'+key+'-'+value,'',()=>{
      draft[key]=value;
      if(key==='prop')angle=value==='backpack'?Math.PI/2:-Math.PI/4;
      for(const option of row.children)option.setAttribute('aria-pressed',String(option===b));
      // Keep the outfit and haircut samples in the newly chosen colours.
      if(key==='color'||key==='hairColor'){
       const companion=key==='color'?'outfit':'hair';
       for(const [v] of options[companion]){
        const icon=choices.querySelector('#look-'+companion+'-'+v+' canvas');
        if(icon)icon.replaceWith(sample(companion,v));
       }
      }
      update(false);
     });
     b.setAttribute('aria-pressed',String(draft[key]===value));
     const priceTag=price?materials(price)+(ticket?' · 꾸미기권 1장':''):'기본';
     b.append(sample(key,value),node('strong',null,word),node('small',null,cabinet.owned.includes(id)?'내 옷장':priceTag));
     row.append(b);
    }
    group.append(row);choices.append(group);
   }
  }
  function update(list){
   paint();
   if(list){
    for(const b of tabs.children)b.setAttribute('aria-pressed',String(active===b.dataset.closetTab));
    drawChoices();
   }
   const {items,due,missing,tickets}=quote(draft,cabinet.owned),gap=ticketGap(tickets);
   const short=Object.keys(missing).length>0||!!gap;
   total.textContent=items.length?'만들 재료 · ':'가진 모습으로 입기 · 재료 0개';
   Object.entries(due).forEach(([k,n],index)=>{
    if(index)total.append(' · ');
    const cost=node('span','closet-material');
    if(ART['material-'+k]){const icon=node('img');icon.src=ART['material-'+k];icon.alt='';cost.append(icon)}
    cost.append(MATERIAL[k][0]+' '+n+'개');total.append(cost);
   });
   if(tickets)total.append(' · 꾸미기권 '+tickets+'장');
   const need=[];
   if(Object.keys(missing).length)need.push(materials(missing)+' 더 필요해.');
   if(gap)need.push(gap.readyToReturn?'도장 세트를 집으로 가져오면 꾸미기권이 생겨.':
     '꾸미기권을 받으려면 '+gap.subjects.map(j=>SUBJECT[j]).join('·')+' 도장을 모아 줘.');
   lack.textContent=short?need.join(' '):items.length?'만들면 다음부터 꺼내 입을 수 있어.':'';
   apply.disabled=short;apply.textContent=items.length?'만들고 입기':'이 모습으로 입기';study.hidden=!short;
  }
  dialog.addEventListener('close',()=>{
   if(!done&&cabinet.wish){delete cabinet.wish;save()}
   dialog.remove();onClose();
  },{once:true});
  document.body.append(dialog);update(true);dialog.showModal();return dialog;
 }
 return {defaults,open,wishNeeds,wishTicket};
})();
