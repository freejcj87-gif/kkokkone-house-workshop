/* Learning records belong to this browser. The report never grants game rewards. */
const ParentReport=(()=>{
 const prefix='kkokkone-study-journal-v1:';
 const memory=new Map(), fallbackSubjects=['ko','en','math'];
 const formatTime=new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
 // Keep room for the house even in browsers that share a small storage quota.
 const journalLimit=950000,homeMargin=' '.repeat(65536);
 let storedChars=null,unavailable=false,range='week',subject='all',status='all',pageNumber=0,review=null,refreshTimer=0;
 const active=()=>new URL(location.href).searchParams.get('view')==='parent';
 const today=date=>new Date(date.getFullYear(),date.getMonth(),date.getDate()).getTime();
 const dayKey=time=>{const d=new Date(time);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
 function unavailableStorage(){
  unavailable=true;
  const banner=document.getElementById('storage-notice');
  if(banner){banner.hidden=false;banner.textContent='학습 기록을 기기에 저장할 수 없어. 이 창을 연 동안만 볼 수 있어.'}
 }
 function read(key){
  if(memory.has(key))return memory.get(key);
  try{return JSON.parse(localStorage.getItem(prefix+key))}catch{unavailableStorage();return null}
 }
 function write(key,data){
  if(unavailable){memory.set(key,data);return}
  try{
   if(storedChars===null){
    storedChars=0;
    for(let i=0;i<localStorage.length;i++){
     const stored=localStorage.key(i);
     if(stored?.startsWith(prefix)&&stored!==prefix+'margin')storedChars+=stored.length+(localStorage.getItem(stored)?.length||0);
    }
   }
   const full=prefix+key,old=localStorage.getItem(full),payload=JSON.stringify(data);
   const nextSize=storedChars+payload.length-(old?.length||0)+(old===null?full.length:0);
   if(nextSize>journalLimit){memory.set(key,data);unavailableStorage();return}
   // Reserve before writing and immediately release; the remaining capacity belongs to game saves.
   localStorage.setItem(prefix+'margin',homeMargin);
   try{localStorage.setItem(full,payload)}finally{localStorage.removeItem(prefix+'margin')}
   storedChars=nextSize;memory.delete(key);
  }
  catch{memory.set(key,data);unavailableStorage()}
 }
 function dataKeys(){
  const keys=new Set(memory.keys());
  try{
   for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(prefix))keys.add(k.slice(prefix.length))}
  }catch{unavailableStorage()}
  return keys;
 }
 function signature(text){
  let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);
  return (h>>>0).toString(36);
 }
 function question(q,band,sub){
  const id=q.id||[band,fallbackSubjects[sub],String(LEARNING[band][sub].indexOf(q)+1).padStart(3,'0')].join('-');
  const label=value=>q.format==='picture'?(PIC[value]?.[0]||String(value)):String(value);
  const snap={id,title:q.word,passage:q.passage||'',cue:q.cueName||q.diagram||'',cueArt:q.cue||((q.icons||[]).join(' ')),math:q.math||'',
   format:q.format,pictureKeys:q.format==='picture'?q.choices.slice():null,choices:q.choices.map(label),correct:q.choices.indexOf(q.answer),hint:q.hint||'',why:q.help||''};
  const key=id+'-'+signature(JSON.stringify(snap));
  return {key,snap};
 }
 function run(q){
  const sub=s.subject,band=s.shownBand[sub]||levelForAge(s.age),{key,snap}=question(q,band,sub);
  if(!read('q:'+key))write('q:'+key,snap);
  if(!Array.isArray(s.studyRuns))s.studyRuns=[null,null,null];
  let token=s.studyRuns[sub],entry=token&&read('a:'+token);
  if(!entry||entry.q!==key||entry.done||entry.picks.length&&!s.misses[sub].length){
   token=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
   s.studyRuns[sub]=token;
   entry={q:key,sub,band,age:s.age,picks:[],hinted:false,firstKnown:!s.misses[sub].length,done:0};
  }
  return {token,entry};
 }
 function hint(q){
  if(EstateExhibit.enabled||active()||s.pending)return;
  const {token,entry}=run(q);
  if(!entry.hinted){entry.hinted=true;write('a:'+token,entry);save()}
 }
 function answer(q,k){
  if(EstateExhibit.enabled||active()||s.pending)return;
  const ix=q.choices.indexOf(k);if(ix<0)return;
  const {token,entry}=run(q);
  if(entry.picks.some(([n])=>n===ix))return;
  const now=Date.now();entry.picks.push([ix,now]);
  if(k===q.answer){entry.done=now;s.studyRuns[s.subject]=null}
  else{entry.explained=now;s.studyRuns[s.subject]=null}
  write('a:'+token,entry);
 }
 function entries(){
  const qs=new Map(),attempts=[],reviews=new Map();
  for(const key of dataKeys()){
   const target=key.slice(2),v=read(key);if(!v)continue;
   if(key.startsWith('q:')&&Array.isArray(v.choices))qs.set(target,v);
   if(key.startsWith('a:')&&Array.isArray(v.picks)&&v.picks.length&&v.sub>=0&&v.sub<=2)attempts.push(v);
   if(key.startsWith('r:')&&Number.isFinite(v))reviews.set(target,v);
  }
  return {qs,reviews,attempts:attempts.filter(a=>qs.has(a.q)).sort((a,b)=>b.picks[0][1]-a.picks[0][1])};
 }
 const firstRight=(a,q)=>a.firstKnown&&a.picks[0][0]===q.correct;
 function summarize(rows,qs){
  let first=0,known=0,done=0,hints=0;
  for(const a of rows){known+=Number(a.firstKnown);first+=Number(firstRight(a,qs.get(a.q)));done+=Number(!!a.done);hints+=Number(a.hinted)}
  return {total:rows.length,first,known,done,hints,percent:known?Math.round(100*first/known):null};
 }
 function mistakes(data,scoped){
  const notes=new Map(),latestSuccess=new Map(data.reviews);
  for(const a of data.attempts){
   const q=data.qs.get(a.q);
   if(a.done&&firstRight(a,q)&&!a.hinted)latestSuccess.set(a.q,Math.max(latestSuccess.get(a.q)||0,a.done));
  }
  for(const a of scoped){
   const q=data.qs.get(a.q),bad=a.picks.filter(([ix])=>ix!==q.correct);if(!bad.length)continue;
   const t=bad.at(-1)[1],existing=notes.get(a.q);
   if(!existing)notes.set(a.q,{key:a.q,q,a,bad,time:t,times:1});
   else{
    existing.times++;
    if(t>existing.time)Object.assign(existing,{a,bad,time:t});
   }
  }
  const result=Array.from(notes.values());
  result.forEach(note=>{note.reviewed=latestSuccess.get(note.key)||0;note.resolved=note.reviewed>note.time});
  return result.sort((a,b)=>b.time-a.time);
 }
 function el(tag,cls,text){
  const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;
  return node;
 }
 function append(parent,...children){parent.append(...children);return parent}
 function control(label,fn,cls='pr-control'){
  const b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b;
 }
 function section(title,id){
  const box=el('section','pr-section');box.setAttribute('aria-labelledby',id);
  const h=el('h2','',title);h.id=id;box.append(h);return box;
 }
 function pill(title,selected,fn){
  const b=control(title,fn,'pr-pill');b.setAttribute('aria-pressed',String(selected));return b;
 }
 function jump(event,returning=false){
  if(event&&(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
  event?.preventDefault();
  if(returning){
   if(history.state?.fromWorkshop){history.back();return}
   const next=new URL(location.href);next.searchParams.delete('view');location.assign(next.href);return;
  }
  const url=new URL(location.href);url.searchParams.set('view','parent');url.searchParams.delete('house');
  try{history.pushState({fromWorkshop:true},'',url)}catch{location.assign(url.href);return}
  open();
 }
 function open(){
  const settings=document.getElementById('settings-dialog');if(settings.open)settings.close();
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  document.body.classList.remove('age-gating');document.body.classList.add('parent-view');
  const shell=document.getElementById('app-shell');shell.hidden=true;shell.inert=true;
  document.title='부모용 학습 기록 · 꼬꼬네 집공방';
  if(!document.getElementById('pr-root')){const root=el('main');root.id='pr-root';document.body.append(root)}
  paint();document.getElementById('pr-heading').focus({preventScroll:true});window.scrollTo(0,0);
 }
 function connect(){
  const link=document.getElementById('parent-study-link');
  link.hidden=EstateExhibit.enabled;link.addEventListener('click',jump);
  window.addEventListener('popstate',()=>{
   if(active()){open();return}
   if(!document.body.classList.contains('parent-view'))return;
   closeReview();document.getElementById('pr-root')?.remove();document.body.classList.remove('parent-view');
   document.title='꼬꼬네 집공방';
   if(validAge(s.age)){showApp();document.getElementById('settings-open').focus({preventScroll:true})}else openAge(false);
  });
  window.addEventListener('storage',e=>{
   if(e.key===null||(e.key.startsWith(prefix)&&e.key!==prefix+'margin'))storedChars=null;
   if(e.key===prefix+'margin')return;
   if(!active()||review||(e.key!==null&&!e.key.startsWith(prefix)))return;
   clearTimeout(refreshTimer);refreshTimer=setTimeout(paint,100);
  });
 }
 function filters(){
  const nav=el('div','pr-segment');nav.setAttribute('role','group');nav.setAttribute('aria-label','기록 기간');
  for(const [k,t] of [['week','최근 7일'],['all','전체 기간']]){
   const b=pill(t,k===range,()=>{range=k;pageNumber=0;paint('pr-range-'+k)});b.id='pr-range-'+k;nav.append(b);
  }
  return nav;
 }
 function stat(label,value,note,id){
  const tile=el('div','pr-stat'),valueEl=el('strong','',value);valueEl.id=id;
  return append(tile,el('span','pr-stat-label',label),valueEl,el('span','pr-stat-note',note));
 }
 function overview(scoped,qs,notes){
  const a=summarize(scoped,qs),block=section('학습 요약','pr-summary-title'),grid=el('div','pr-stats');
  grid.append(stat('답한 문제',a.total+'문제','정답까지 푼 문제 '+a.done+'개','pr-total'),
   stat('첫 시도 정답률',a.percent===null?'—':a.percent+'%',a.known?'첫 답 정답 '+a.first+' / '+a.known+'문제':'첫 답을 기록하면 표시','pr-first'),
   stat('복습할 문제',notes.filter(x=>!x.resolved).length+'개','오답이 있었던 문제 '+notes.length+'종','pr-open-count'));
  block.append(grid);return block;
 }
 function subjects(rows,qs){
  const block=section('과목별 성취도','pr-subject-title'),grid=el('div','pr-subjects');
  SUBJECT.forEach((name,j)=>{
   const info=summarize(rows.filter(r=>r.sub===j),qs),tile=el('article','pr-subject pr-s'+j);
   const h=append(el('div','pr-sub-head'),el('span','pr-sub-icon',['가','Aa','123'][j]),el('h3','',name));
   const line=append(el('div','pr-sub-count'),el('strong','',info.percent===null?'—':info.percent+'%'),el('span','','첫 시도 정답'));
   const track=el('div','pr-track');track.ariaHidden='true';const bar=el('i');bar.style.width=(info.percent||0)+'%';track.append(bar);
   tile.append(h,line,track,el('p','','풀이 '+info.total+' · 완료 '+info.done+' · 힌트 사용 '+info.hints));grid.append(tile);
  });
  block.append(grid,el('p','pr-info','첫 시도 정답률은 첫 선택을 기록한 풀이 중 처음 고른 답이 맞았던 비율입니다. 힌트를 본 경우도 포함합니다.'));
  return block;
 }
 function dates(rows,qs){
  const dayMap=new Map();
  for(const a of rows){
   const key=dayKey(a.picks[0][1]);if(!dayMap.has(key))dayMap.set(key,[]);dayMap.get(key).push(a);
  }
  const box=el('details','pr-days'),summary=el('summary','','날짜별 풀이 · '+dayMap.size+'일');box.append(summary);
  if(!dayMap.size){box.append(el('p','pr-info','아직 답한 문제가 없습니다.'));return box}
  const wrap=el('div','pr-day-list');
  for(const [day,list] of dayMap){
   const detail=summarize(list,qs);
   wrap.append(append(el('div','pr-day'),el('strong','',day),el('span','',SUBJECT.map((v,j)=>v+' '+list.filter(a=>a.sub===j).length).join(' · ')),
    el('span','','첫 답 '+detail.first+'/'+detail.known)));
  }
  box.append(wrap);return box;
 }
 function contextLine(q){
  if(q.passage)return q.passage;
  if(q.cueArt)return q.cueArt;
  const math={tile:'🧱 🧱 + 🧱',pot:'🪴 🪴 🪴 중 하나를 옮겨요.',stone:'🪨 🪨 🪨 🪨'};
  return math[q.math]||q.cue||'';
 }
 function closeReview(){if(review){review.close();review.remove();review=null}}
 function startReview(n){
  closeReview();const dialog=el('dialog','pr-review');review=dialog;dialog.id='pr-review';dialog.setAttribute('aria-labelledby','pr-review-title');
  const title=el('h2','','다시 풀어 보기');title.id='pr-review-title';
  const close=control('닫기',()=>dialog.close()),head=append(el('div','pr-review-head'),title,close);
  const q=n.q;dialog.append(head,el('span','pr-badge',SUBJECT[n.a.sub]+' · '+n.a.band+'살 단계'),el('h3','',q.title));
  const context=contextLine(q);if(context)dialog.append(el('p','pr-question-context',context));
  const answers=el('div','pr-review-choices'),feedback=el('p','pr-review-feedback');feedback.setAttribute('role','status');
  let failed=false,finished=false;
  q.choices.forEach((label,ix)=>{
   let visible=label;
   if(q.pictureKeys){const emoji=PIC[q.pictureKeys[ix]]?.[1];if(emoji)visible=emoji+' '+label}
   const btn=control(visible,()=>{
    if(finished||btn.disabled)return;
    if(ix!==q.correct){failed=true;btn.disabled=true;feedback.textContent='조금 더 생각해 볼까? '+q.hint;return}
    finished=true;Array.from(answers.children).forEach(b=>b.disabled=true);
    if(!failed)write('r:'+n.key,Date.now());
    feedback.textContent=(failed?'다시 골라 맞혔어요. 다음 복습에서 첫 답을 확인해요.':'첫 답에 맞혔어요. 복습을 마쳤어요.')+' '+q.why;
    close.focus();
   },'pr-review-choice');btn.dataset.reviewChoice=String(ix);answers.append(btn);
  });
  dialog.append(answers,feedback,el('small','pr-info','복습은 공부방의 재료와 도장에 영향을 주지 않습니다.'));
  dialog.addEventListener('close',()=>{if(review===dialog)review=null;dialog.remove();if(active())paint('pr-review-'+n.q.id)});
  document.body.append(dialog);dialog.showModal();
 }
 function noteCard(n){
  const card=el('article','pr-notecard'),top=el('div','pr-notehead');
  top.append(el('span','pr-badge pr-s'+n.a.sub,SUBJECT[n.a.sub]),el('span','pr-note-age',n.a.band+'살 단계'),
   el('span','pr-note-status '+(n.resolved?'pr-reviewed':''),n.resolved?'복습 완료':'복습 전'));card.append(top,el('h3','',n.q.title));
  const context=contextLine(n.q);if(context)card.append(el('p','pr-question-context',context));
  const wrong=n.bad.map(([i])=>n.q.choices[i]).join(' → ');
  const answers=el('dl','pr-answers');
  answers.append(el('dt','','고른 오답'),el('dd','pr-wrong',wrong),el('dt','','정답'),el('dd','pr-correct',n.q.choices[n.q.correct]));
  card.append(answers);
  const details=el('details','pr-note-detail');details.append(el('summary','','보기와 풀이 기록'));
  const text=el('div');text.append(el('p','','보기 · '+n.q.choices.join(' / ')),el('p','','힌트 · '+n.q.hint),
   el('p','','풀이 · '+n.q.why),el('p','','마지막 오답 · '+formatTime.format(n.time)),
   el('p','','이 풀이 · '+(n.a.done?'다시 골라 정답을 맞힘':n.a.explained?'오답 뒤 정답과 풀이를 확인':'아직 진행 중')+' · '+(n.a.hinted?'힌트 사용':'힌트 버튼 사용 안 함')),
   el('p','','선택한 기간에 오답이 있었던 풀이 '+n.times+'회'));
  if(n.resolved)text.append(el('p','','복습 확인 · '+formatTime.format(n.reviewed)));
  details.append(text);const b=control('다시 풀어 보기',()=>startReview(n),'pr-review-start');b.id='pr-review-'+n.q.id;
  card.append(details,b);return card;
 }
 function notesSection(notes){
  const box=section('오답노트','pr-notes-title');
  const toolbar=el('div','pr-note-filters');
  const select=el('select');select.id='pr-subject';select.setAttribute('aria-label','오답노트 과목');
  ['전체 과목',...SUBJECT].forEach((name,i)=>{const opt=el('option','',name);opt.value=i?String(i-1):'all';select.append(opt)});
  select.value=subject;select.onchange=()=>{subject=select.value;pageNumber=0;paint('pr-subject')};
  toolbar.append(select);
  for(const [value,label] of [['all','모두'],['todo','복습 전'],['done','복습 완료']]){
   const b=pill(label,status===value,()=>{status=value;pageNumber=0;paint('pr-status-'+value)});b.id='pr-status-'+value;toolbar.append(b);
  }
  box.append(toolbar);const matched=notes.filter(n=>(subject==='all'||n.a.sub===Number(subject))&&(status==='all'||(status==='done')===n.resolved));
  const size=6;pageNumber=Math.min(pageNumber,Math.max(0,Math.ceil(matched.length/size)-1));
  if(!matched.length){box.append(el('p','pr-empty',notes.length?'이 조건에 맞는 문제가 없습니다.':'이 기간에 기록된 오답이 없습니다.'));return box}
  box.append(el('p','pr-info','같은 문제는 한 장에 모았습니다. 다시 만났을 때 힌트 없이 첫 답에 맞히거나 복습에서 첫 답에 맞히면 완료로 표시합니다.'));
  const list=el('div','pr-notes');
  matched.slice(pageNumber*size,(pageNumber+1)*size).forEach(n=>list.append(noteCard(n)));box.append(list);
  if(matched.length>size){
   const prev=control('이전',()=>{pageNumber--;paint('pr-notes-title')}),next=control('다음',()=>{pageNumber++;paint('pr-notes-title')});
   prev.disabled=pageNumber===0;next.disabled=(pageNumber+1)*size>=matched.length;
   box.append(append(el('div','pr-pages'),prev,el('span','',(pageNumber+1)+' / '+Math.ceil(matched.length/size)),next));
  }
  return box;
 }
 function paint(focusId){
  const root=document.getElementById('pr-root');if(!root)return;
  const data=entries(),now=new Date(),cut=new Date(today(now));cut.setDate(cut.getDate()-6);
  const scoped=data.attempts.filter(a=>range==='all'||a.picks[0][1]>=cut.getTime());
  const notes=mistakes(data,scoped),top=el('header','pr-mast'),inner=el('div','pr-inner');
  const back=el('a','pr-return','게임으로 돌아가기');const url=new URL(location.href);url.searchParams.delete('view');back.href=url.href;back.onclick=e=>jump(e,true);
  const brand=el('div','pr-brand');const chick=new Image();chick.src=ART['chick-guide'];chick.alt='';
  brand.append(chick,el('span','','꼬꼬네 집공방'));inner.append(brand,back);top.append(inner);
  const content=el('div','pr-content'),intro=el('div','pr-intro'),label=el('div'),h=el('h1','','부모용 학습 기록');h.id='pr-heading';h.tabIndex=-1;
  const last=data.attempts.reduce((n,a)=>Math.max(n,a.picks.at(-1)[1]),0);
  label.append(h,el('p','',last?'마지막 풀이 '+formatTime.format(last):'아이의 첫 풀이부터 차곡차곡 기록해요.'));
  intro.append(label,filters());content.append(intro);
  if(unavailable)content.append(el('p','pr-warning','브라우저에 기록을 저장할 수 없습니다. 지금 연 창에서만 최근 풀이를 볼 수 있습니다.'));
  if(!data.attempts.length)content.append(el('p','pr-empty','아직 기록된 풀이가 없습니다. 이 기기의 공부방에서 답을 고르면 여기에 나타납니다.'));
  content.append(overview(scoped,data.qs,notes),subjects(scoped,data.qs),dates(scoped,data.qs),notesSection(notes),
   el('footer','pr-foot','이 기기의 같은 브라우저에서 여러 아이가 놀면 풀이가 한 기록에 함께 쌓입니다. 기간은 처음 답한 날짜를 기준으로 하며, 문제를 다음에 다시 만나 풀면 새 풀이로 셉니다. 기록은 학습 기록 기능을 사용하기 시작한 때부터 쌓입니다.'));
  root.replaceChildren(top,content);
  if(focusId){const target=document.getElementById(focusId);if(target){if(target.matches('h2'))target.tabIndex=-1;target.focus({preventScroll:true})}}
 }
 return {active,open,connect,hint,answer};
})();
