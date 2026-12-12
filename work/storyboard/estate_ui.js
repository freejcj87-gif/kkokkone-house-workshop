/* The child's illustrated cabinet and paint box. Both use the real buildable parts. */
window.EstateUI=(()=>{
 const groups=[
  ['all','모두',[]],['landscape','정원',['landscape']],['fences','담장과 대문',['fences']],['interior','집 안 꾸미기',['interior']],['shell','바닥·벽·지붕',['floor','wall','roof','structure']],
  ['bed','거실·침실',['inside','bedroom']],['kitchen','주방',['kitchen']],['bath','욕실',['bath']],
  ['play','놀이·음악',['play']],['decor','장식',['decor']],['prints','그림 액자',['prints']],['plants','꽃·정원',['garden','botany']],
  ['ponds','연못·물가',['water']],['train','기찻길',['rail']],['dogs','강아지',['pet']],['special','도장 장식',['special']]
 ];
 const paints=[
  ['원래 색',null],['딸기','#D65469'],['살구','#EC9372'],['귤','#EE9B37'],['개나리','#F0CE49'],
  ['새싹','#A0B950'],['숲','#42815B'],['민트','#65BCA7'],['하늘','#73B5DA'],
  ['바다','#466DA8'],['라벤더','#A48ACE'],['분홍','#ECA2BF'],['밤','#8E684F']
 ];
 const featured=['green-fruit-fruit-1-1','green-entrygate-entrygate-1-0','inside-seat-sofa-ears',
  'green-footbridge-footbridge-5-0','inside-soft-pillow-whale','green-trellis-trellis-3-0',
  'inside-light-sconce-tulip','green-flowerbed-flowerbed-5-0','inside-play-puppet-tree',
  'carousel','canopy','rail-station','pond-koi','print-starlight','grand-piano','treehouse','sewing-machine',
  'print-reef','claw-tub','observatory','garden-slide','pet-basket','baker-oven','puppet-theater','greenhouse'];
 let gallery,paintBox,group='all',search='',active=null,color=null,turn=0,shortlist=false,readyOnly=false;
 let paintColor=null,paintKind=null,previewNonce=0,paintNonce=0;
 const chapters=['landscape','fences','interior'],pageSize=24;
 let page=0,family=null;
 const favorites=()=>Array.isArray(s.studio.favorites)?s.studio.favorites:[];
 const parts=()=>Object.values(Studio.parts).filter(p=>p.section!=='legacy'&&p.section!=='hidden');
 const by=(parent,q)=>parent.querySelector(q);
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 function btn(text,cls,fn){const b=el('button',cls,text);b.type='button';b.onclick=fn;return b}
 const art=id=>Studio.icon(id)||'';
 function groupOf(p){return groups.find(g=>g[2].includes(p.section))||groups[0]}
 const manorGroup=['manor','별시계 저택',[]];
 const shelves=[
  {key:'browse',name:'둘러보기',default:'all',groups:['all','manor','special']},
  {key:'build',name:'집 짓기',default:'shell',groups:['shell','fences']},
  {key:'rooms',name:'집 안',default:'interior',groups:['interior','bed','kitchen','bath','play','decor','prints']},
  {key:'garden',name:'마당',default:'landscape',groups:['landscape','plants','ponds','train','dogs']}
 ];
 const inDrawer=(g,p)=>g[0]==='all'||(g===manorGroup?p.id.startsWith('manor-'):g[2].includes(p.section));
 function needs(p){return Object.entries(p.cost||{}).filter(([k,v])=>v>(s.stock[k]||0)).map(([k,v])=>MATERIAL[k][0]+' '+(v-(s.stock[k]||0))+'개').concat((p.ticket||0)>s.balance.tickets?['꾸미기권 1장']:[])}
 function allFeatured(items){
  const ordered=items.filter(p=>featured.includes(p.id)).sort((a,b)=>featured.indexOf(a.id)-featured.indexOf(b.id));
  const buckets=groups.slice(1).map(g=>items.filter(p=>g[2].includes(p.section)&&!featured.includes(p.id)));
  for(let i=0;buckets.some(b=>b[i]);i++)for(const b of buckets)if(b[i])ordered.push(b[i]);
  return ordered;
 }
 function pickGroup(key){
  group=key;family=null;page=0;search='';by(gallery,'input').value='';select(null);renderGroups();renderList(true);
 }
 function changeFilter(){
  select(null);page=0;renderList(true);
 }
 function chapterLinks(){
  const nav=el('div','cab-chapters');nav.setAttribute('aria-label','그림으로 부품 찾기');
  for(const [i,key] of chapters.entries()){
   const title=groups.find(g=>g[0]===key)[1],b=btn('','cab-chapter',()=>pickGroup(key));
   const ill=el('i','cab-cover');if(ESTATE_SCENES.rooms)ill.style.backgroundImage='url("'+ESTATE_SCENES.rooms+'")';
   ill.style.backgroundPositionX=(i*50)+'%';b.append(ill,el('strong','',title));nav.append(b);
  }
  return nav;
 }
 function image(id){const im=el('img');im.alt='';im.decoding='async';im.loading='lazy';const src=art(id);if(src)im.src=src;return im}
 function thumb(p){
  const b=btn('', 'cab-card',()=>select(p.id));b.dataset.cabItem=p.id;b.setAttribute('aria-pressed',String(active===p.id));
  const pic=el('span','cab-sample');pic.append(image(p.id));b.append(pic,el('strong','',p.label));
  if(favorites().includes(p.id)){const star=el('span','cab-saved','★');star.ariaLabel='찜한 부품';b.append(star)}
  return b;
 }
 function makeGallery(){
  gallery=el('dialog','cabinet');gallery.id='estate-cabinet';gallery.setAttribute('aria-labelledby','cab-title');
  gallery.innerHTML='<header class="cab-header"><div class="cab-hero-art"></div><div class="cab-heading"><h2 id="cab-title">꼬꼬의 부품 도감</h2><p id="cab-count"></p></div><button id="cab-close" type="button" aria-label="도감 닫기">닫기 ×</button></header><div class="cab-body"><nav class="cab-groups" aria-label="부품 종류"></nav><main class="cab-results"><div class="cab-searchbar"><label><span aria-hidden="true">⌕</span><input type="search" placeholder="부품 이름 찾기" aria-label="부품 이름 찾기"></label><button type="button" id="cab-stars">★ 찜</button><button type="button" id="cab-ready">만들 수 있어</button></div><p class="cab-results-title" role="status"></p><div class="cab-items"></div></main><aside class="cab-detail" hidden></aside></div>';
  document.body.append(gallery);
  const bg=ESTATE_SCENES.catalog;if(bg)by(gallery,'.cab-hero-art').style.backgroundImage='url("'+bg+'")';
  by(gallery,'#cab-close').onclick=()=>gallery.close();
  if(!EstateExhibit.enabled){
   const show=btn('10층 견본집 구경 ›','cab-exhibit',()=>EstateExhibit.visit(true));show.id='cab-exhibit';
   by(gallery,'.cab-header').append(show);
  }
  const results=by(gallery,'.cab-results'),pager=el('nav','cab-pager');pager.setAttribute('aria-label','도감 쪽 넘기기');results.append(pager);
  by(gallery,'input').oninput=e=>{search=e.target.value;changeFilter()};
  by(gallery,'#cab-stars').onclick=()=>{shortlist=!shortlist;changeFilter()};
  by(gallery,'#cab-ready').onclick=()=>{readyOnly=!readyOnly;changeFilter()};
  gallery.addEventListener('cancel',ev=>{if(active&&matchMedia('(max-width:720px)').matches){ev.preventDefault();select(null)}});
 }
 function renderGroups(){
  const nav=by(gallery,'.cab-groups');nav.replaceChildren();
  const shelf=shelves.find(s=>s.groups.includes(group))||shelves[0];
  const headings=el('div','cab-shelves'),drawers=el('div','cab-drawers');
  headings.setAttribute('role','group');headings.setAttribute('aria-label','꾸밀 곳');
  drawers.setAttribute('role','group');drawers.setAttribute('aria-label',shelf.name+' 부품 종류');
  for(const section of shelves){
   const b=btn(section.name,'',()=>{
    pickGroup(section.default);
    by(gallery,'[data-shelf="'+section.key+'"]').focus({preventScroll:true});
   });
   b.dataset.shelf=section.key;b.setAttribute('aria-pressed',String(shelf===section));headings.append(b);
  }
  const catalog=parts();
  for(const key of shelf.groups){
   const g=key==='manor'?manorGroup:groups.find(row=>row[0]===key);
   const count=catalog.filter(p=>inDrawer(g,p)).length;
   if(!count)continue;
   const b=btn(g[1],'',()=>{
    pickGroup(key);by(gallery,'[data-cab-group="'+key+'"]').focus({preventScroll:true});
   });
   b.dataset.cabGroup=key;b.setAttribute('aria-pressed',String(key===group));b.append(el('small','',String(count)));drawers.append(b);
  }
  nav.append(headings,drawers);
 }
 function renderList(top){
  const g=group===manorGroup[0]?manorGroup:groups.find(row=>row[0]===group)||groups[0],q=search.trim().toLowerCase().replace(/\s+/g,'');
  const matches=p=>(p.label+' '+(p.familyName||'')+' '+groupOf(p)[1]+' '+p.id).toLowerCase().replace(/\s+/g,'').includes(q);
  const allowed=parts().filter(p=>inDrawer(g,p)&&(!shortlist||favorites().includes(p.id))&&(!readyOnly||!needs(p).length)
   &&(!family||family==='*'||p.family===family)&&matches(p));
  const grid=by(gallery,'.cab-items'),frag=document.createDocumentFragment();
  const families=chapters.includes(group)&&!family&&!q&&!shortlist&&!readyOnly;
  const label=allowed.find(p=>p.family===family)?.familyName||g[1];
  const status=by(gallery,'.cab-results-title');status.replaceChildren();
  if(chapters.includes(group)&&family){
   status.append(btn('‹ 종류 고르기','cab-crumb',()=>{family=null;changeFilter()}));
  }
  status.append(document.createTextNode((shortlist?'찜한 부품':g[0]==='all'?'전체 부품':label)+' · '+allowed.length.toLocaleString('ko-KR')+'종'));
  let entries=group==='all'?allFeatured(allowed):allowed;
  if(families)entries=Array.from(new Map(allowed.map(p=>[p.family,p])).values());
  const pages=Math.max(1,Math.ceil(entries.length/pageSize));page=Math.min(page,pages-1);
  if(group==='all'&&!q&&!shortlist&&!readyOnly&&page===0)frag.append(chapterLinks());
  if(families){
   status.append(btn('한꺼번에 보기','cab-crumb cab-all-family',()=>{family='*';changeFilter()}));
   for(const p of entries.slice(page*pageSize,(page+1)*pageSize)){
    const b=btn('','cab-card family-card',()=>{family=p.family;changeFilter()});
    b.dataset.cabFamily=p.family;const sample=el('span','cab-sample');sample.append(image(p.id));
    b.append(sample,el('strong','',p.familyName));frag.append(b);
   }
  }else for(const p of entries.slice(page*pageSize,(page+1)*pageSize))frag.append(thumb(p));
  if(!allowed.length){
   const other=q&&parts().some(matches);
   const message=other?'여기에는 없어. 도감 전체에서 찾아볼까?':shortlist?'아직 이 목록에 찜한 부품이 없어. 마음에 드는 부품에서 별을 눌러 봐.':'찾은 부품이 없어. 다른 이름이나 종류를 골라 봐.';
   const empty=el('div','cab-empty',message);
   if(other){
    const reset=btn('도감 전체에서 찾기','cab-search-all',()=>{group='all';family=null;shortlist=false;readyOnly=false;renderGroups();changeFilter();by(gallery,'[data-cab-item]')?.focus({preventScroll:true})});
    empty.append(reset);
   }
   frag.append(empty);
  }
  grid.replaceChildren(frag);
  const pager=by(gallery,'.cab-pager');pager.replaceChildren();pager.hidden=pages===1;
  if(pages>1){
   const flip=delta=>{select(null);page+=delta;renderList(true);const target=by(gallery,delta>0?'.cab-next':'.cab-prev');if(!target.disabled)target.focus({preventScroll:true})};
   const prev=btn('‹ 이전','cab-prev',()=>flip(-1)),next=btn('다음 ›','cab-next',()=>flip(1));
   prev.disabled=page===0;next.disabled=page===pages-1;
   const mark=el('span','',(page+1)+' / '+pages+'쪽');mark.setAttribute('aria-live','polite');pager.append(prev,mark,next);
  }
  by(gallery,'#cab-stars').setAttribute('aria-pressed',String(shortlist));by(gallery,'#cab-ready').setAttribute('aria-pressed',String(readyOnly));
  if(top)grid.scrollTop=0;
 }
 function openCatalog(initialId=null){
  if(!gallery)makeGallery();
  if(gallery.open)return;
  group='all';family=null;page=0;search='';shortlist=false;readyOnly=false;by(gallery,'input').value='';select(null);
  by(gallery,'#cab-count').textContent='꾸밀 수 있는 부품 '+parts().length.toLocaleString('ko-KR')+'종';
  renderGroups();renderList(true);gallery.showModal();
  if(initialId&&Studio.parts[initialId]){select(initialId);by(gallery,'.cab-color').focus({preventScroll:true})}
  else by(gallery,'#cab-close').focus({preventScroll:true});
 }
 function select(id){
  active=id;color=null;turn=0;
  const aside=by(gallery,'.cab-detail');aside.hidden=!id;
  gallery.classList.toggle('has-detail',!!id);
  gallery.querySelectorAll('[data-cab-item][aria-pressed=true]').forEach(b=>b.setAttribute('aria-pressed','false'));
  if(!id)return;
  by(gallery,'[data-cab-item="'+id+'"]')?.setAttribute('aria-pressed','true');
  detail();
 }
 function showPreview(im,id,tint,rotation,scope){
  const token=scope==='paint'?++paintNonce:++previewNonce;
  const src=art(id);if(src)im.src=src;
  Promise.resolve(Studio.previewIcon(id,tint,rotation)).then(url=>{
   if(token===(scope==='paint'?paintNonce:previewNonce)&&url&&im.isConnected)im.src=url;
  }).catch(()=>{});
 }
 function makeCost(p){
  const list=el('div','cab-cost');
  for(const [k,count] of Object.entries(p.cost||{})){
   const chip=el('span',s.stock[k]<count?'short':'');chip.append(image('material-'+k),document.createTextNode(MATERIAL[k][0]+' '+count));list.append(chip);
  }
  if(p.ticket)list.append(el('span','', '꾸미기권 '+p.ticket+'장'));
  return list;
 }
 function detail(){
  const p=Studio.parts[active],aside=by(gallery,'.cab-detail');aside.replaceChildren();
  const back=btn('‹ 부품 목록','cab-back',()=>{const prev=active;select(null);by(gallery,'[data-cab-item="'+prev+'"]')?.focus({preventScroll:true})});
  const hero=el('div','cab-preview');const im=image(p.id);hero.append(im);
  const marked=favorites().includes(p.id);
  const star=btn(marked?'★':'☆','cab-star',()=>{s.studio.favorites=marked?favorites().filter(id=>id!==p.id):[...favorites(),p.id];save();renderList(false);detail()});star.ariaLabel=marked?'찜 해제':'이 부품 찜하기';star.setAttribute('aria-pressed',String(marked));hero.append(star);
  if((STUDIO_ART.items[p.id]?.views.length||0)>1){const rot=btn('↻ 돌려 보기','cab-spin',()=>{turn=(turn+1)%4;showPreview(im,p.id,color,turn,'part')});hero.append(rot)}
  if(ESTATE_PRINTS[p.id]){
   const large=btn('그림 크게','cab-art-zoom',()=>{
    const frame=el('dialog','cab-full-art');frame.setAttribute('aria-label',p.label+' 그림');
    const original=el('img');original.src=ESTATE_PRINTS[p.id];original.alt=p.label;
    frame.append(original,btn('닫기 ×','paint-close',()=>frame.close()));
    document.body.append(frame);frame.addEventListener('close',()=>frame.remove(),{once:true});frame.showModal();
   });hero.append(large);
  }
  aside.append(back,hero,el('p','cab-room',groupOf(p)[1]),el('h3','',p.label),makeCost(p));
  const paintName=paints.find(pair=>pair[1]===color)?.[0]||'내 색';
  const choosePaint=btn(color?paintName+' · 색 바꾸기':'색 고르기','cab-color',()=>openPaint({kind:p.id,color,fromCabinet:true}));const chip=el('i','color-dot');chip.style.background=color||'linear-gradient(120deg,#eda466,#9fb95a,#74babb,#cb93b4)';choosePaint.prepend(chip);aside.append(choosePaint);
  const lack=needs(p),target=Crafting.current();
  const action=lack.length?'공부해서 만들기':'집터에 놓으러 가기';
  const start=btn(target&&target.part.id!==p.id?'이 부품으로 바꾸기':action,'cab-primary',()=>{gallery.close();Crafting.start(p.id,color)});
  start.id='craft-start';
  if(lack.length){
   const missing=(p.ticket||0)>s.balance.tickets;
   const stamps=missing?SUBJECT.filter((name,j)=>!s.balance.stamps[j]):[];
   const tip=missing?(stamps.length?stamps.join('·')+' 문제를 풀고 도장을 모아 봐.':'모은 도장을 집으로 가져와 보자.'):'더 모을 재료 · '+lack.join(', ');
   aside.append(el('p','cab-short',tip));
  }
  aside.append(start);
  if(lack.length)aside.append(btn('집터에서 미리 보기','cab-secondary',()=>{gallery.close();Studio.choose(p.id,color)}));
  showPreview(im,p.id,color,turn,'part');
 }
 function makePaint(){
  paintBox=el('dialog','paintbox');paintBox.id='estate-paint';paintBox.setAttribute('aria-labelledby','paint-title');
  paintBox.innerHTML='<header><h2 id="paint-title">색칠 공방</h2><button type="button" class="paint-close" aria-label="색칠 공방 닫기">닫기 ×</button></header><div class="paint-stage"><img alt=""><strong></strong></div><div class="paint-controls"><div class="paint-swatches" role="group" aria-label="물감 색"></div><label class="paint-custom"><input type="color" value="#ac77bd">내가 고른 색 <span></span></label><button type="button" class="cab-primary" id="paint-apply">이 색으로 칠하기</button></div>';
  document.body.append(paintBox);by(paintBox,'.paint-close').onclick=()=>paintBox.close();
 }
 function openPaint(target){
  const pick=target||Studio.paintTarget();if(!pick)return;
  if(!paintBox)makePaint();if(paintBox.open)return;
  paintColor=pick.color||null;paintKind=pick.kind;
  const swatches=by(paintBox,'.paint-swatches'),im=by(paintBox,'img'),custom=by(paintBox,'input[type=color]');
  function refresh(){
   swatches.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.color||'').toLowerCase()===(paintColor||'').toLowerCase())));
   const name=paints.find(pair=>(pair[1]||'').toLowerCase()===(paintColor||'').toLowerCase())?.[0]||'내 색';
   by(paintBox,'.paint-stage strong').textContent=Studio.parts[paintKind].label+' · '+name;
   if(paintColor)custom.value=paintColor;
   by(paintBox,'.paint-custom span').textContent=name==='내 색'?paintColor.toUpperCase():'';
   showPreview(im,paintKind,paintColor,0,'paint');
  }
  swatches.replaceChildren();for(const [name,value] of paints){
   const b=btn(name,'swatch',()=>{paintColor=value;refresh()});b.dataset.color=value||'';
   const dot=el('i','');dot.style.background=value||'linear-gradient(125deg,#f0bb78,#91b894,#bc90b0)';b.prepend(dot);swatches.append(b);
  }
  custom.oninput=()=>{paintColor=custom.value.toUpperCase();refresh()};
  by(paintBox,'#paint-apply').onclick=()=>{
   paintBox.close();
   if(pick.fromCabinet){color=paintColor;detail()}else Studio.setColor(paintColor);
  };
  paintBox.showModal();refresh();
 }
 return {openCatalog,openPaint,groups,paints};
})();
