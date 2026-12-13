const byId = id => document.getElementById(id);
const KEYS=Studio.materials;
const MATERIAL={wood:['나무','🪵'],clay:['흙','🟤'],stone:['돌','🪨'],glass:['유리','🪟'],metal:['금속','🔩'],cloth:['천','🧵'],leaf:['잎','🍃']};
const SUBJECT=['한글','영어','수학'];
const PIC={
 log:['통나무','🪵'],rock:['돌','🪨'],brick:['벽돌','🧱'],duck:['오리','🦆'],rabbit:['토끼','🐇'],butterfly:['나비','🦋'],turtle:['거북','🐢'],apple:['사과','🍎'],door:['문','🚪'],window:['창문','🪟'],roof:['지붕',''],flower:['꽃','🌷'],
 dog:['강아지','🐶'],cat:['고양이','🐱'],sun:['해','☀️'],moon:['달','🌙'],banana:['바나나','🍌'],orange:['귤','🍊'],sunflower:['해바라기','🌻'],tree:['나무 한 그루','🌳'],twoTrees:['나무 두 그루','🌳🌳'],threeTrees:['나무 세 그루','🌳🌳🌳'],
 fish:['물고기','🐟'],book:['책','📖'],hat:['모자','👒'],shoe:['신발','👟'],chair:['의자','🪑'],lamp:['전등','💡'],key:['열쇠','🔑'],clock:['시계','🕒'],bird:['새','🐦'],
 greenApple:['초록 사과','🍏'],redBall:['빨간 공','🔴'],pinkFlower:['분홍 꽃','🌸'],lemon:['레몬','🍋'],
 cup:['컵','🥤'],bus:['버스','🚌'],bed:['침대','🛏️'],boat:['배','⛵'],sock:['양말','🧦'],spoon:['숟가락','🥄'],bread:['빵','🍞'],bee:['벌','🐝'],drum:['북','🥁'],snowman:['눈사람','⛄']
};
const HOME_STORE='kkokkone-house-workshop-free-build-v1';
const STORE=EstateExhibit.enabled?HOME_STORE+'-exhibit-clock-manor':HOME_STORE;
const emptyBag=()=>Object.fromEntries(KEYS.map(k=>[k,0]));
const validAge=a=>Number.isInteger(a)&&a>=1&&a<=99;
const fresh=()=>{
 const record={age:null,mode:'build',stock:{...Studio.starter},bag:emptyBag(),balance:StudyBalance.restore(null),studio:Studio.make(),subject:0,next:[0,0,0],lessonPlaces:{},practice:{},shownBand:[null,null,null],misses:[[],[],[]],pending:false,pendingSubject:null,pendingAmount:2,lastReward:null,lastAmount:2};
 if(!EstateExhibit.enabled)return record;
 try{const age=JSON.parse(localStorage.getItem(HOME_STORE))?.age;if(validAge(age))record.age=age}catch{}
 return EstateExhibit.furnish(record);
};
function restore(){
 try{
  const p=JSON.parse(localStorage.getItem(STORE));
  if(!p||!['wood','clay','stone'].every(k=>Number.isSafeInteger(p.stock?.[k])&&p.stock[k]>=0))return fresh();
  if(![0,1,2].includes(p.subject))return fresh();
  const legacy=p.studio?.version!==3;
  p.studio=Studio.migrate(p);p.bag||={};
  for(const k of KEYS){
   if(!Number.isSafeInteger(p.stock[k])||p.stock[k]<0)p.stock[k]=legacy?(Studio.starter[k]||0):0;
   if(!Number.isSafeInteger(p.bag[k])||p.bag[k]<0)p.bag[k]=0;
  }
  if(p.lastReward&&!KEYS.includes(p.lastReward))return fresh();
  if(!['build','gather'].includes(p.mode)||typeof p.pending!=='boolean')return fresh();
  if(!Array.isArray(p.misses)||p.misses.length!==3||!p.misses.every(x=>Array.isArray(x)&&x.length<5))return fresh();
  p.age=validAge(p.age)?p.age:null;
  p.balance=StudyBalance.restore(p.balance);
  p.pendingSubject=p.pending?([0,1,2].includes(p.pendingSubject)?p.pendingSubject:p.subject):null;
  // Old question sets were equivalent to the seven-year-old level.
  if(!Array.isArray(p.shownBand)||p.shownBand.length!==3){
   p.shownBand=p.misses.map((m,j)=>m.length||p.pendingSubject===j?7:null);
  }else p.shownBand=p.shownBand.map(b=>Object.hasOwn(LEARNING,b)?Number(b):null);
  const hasBookmarks=!!p.lessonPlaces&&typeof p.lessonPlaces==='object'&&!Array.isArray(p.lessonPlaces);
  if(!hasBookmarks)p.lessonPlaces={};
  // Older saves have only the current age's raw slots. Keep a pending reward on its original course.
  p.next=SUBJECT.map((_,j)=>{
   const cursor=p.next?.[j],band=p.shownBand[j]||levelForAge(p.age||7);
   if(hasBookmarks&&!p.shownBand[j])return savedLesson(p,band,j);
   if(Number.isInteger(cursor)&&cursor>=0&&cursor<LEARNING[band][j].length){
    rememberLesson(p,band,j,cursor);return cursor;
   }
   p.misses[j]=[];return savedLesson(p,band,j);
  });
  p.pendingAmount=p.pendingAmount===1?1:2;p.lastAmount=p.lastAmount===1?1:2;
  if(!p.practice||typeof p.practice!=='object'||Array.isArray(p.practice))p.practice={};
  // A miss from an earlier release still needs a fresh answer. An earned
  // reward, including an older pending two-piece reward, is always honoured.
  for(let j=0;j<SUBJECT.length;j++){
   if(p.shownBand[j]&&p.misses[j].length&&p.pendingSubject!==j){
    const key=p.shownBand[j]+'-'+j;
    if(!p.practice[key])p.practice[key]={base:p.next[j],check:null,seen:[],misses:p.misses[j].slice()};
   }
  }
  return p;
 }catch{return fresh()}
}
let s=restore();
function save(){
 try{localStorage.setItem(STORE,JSON.stringify(s))}
 catch{const el=byId('storage-notice');el.hidden=false;el.textContent='이 브라우저에서는 집을 저장할 수 없어. 지금 연 창에서 계속 놀 수 있어.'}
}
function materialIcon(k){const src=ART['material-'+k];return src?'<img alt="" src="'+src+'">':'<i aria-hidden="true">'+MATERIAL[k][1]+'</i>'}
function materialCounts(stock,skipEmpty=false){return KEYS.filter(k=>!skipEmpty||stock[k]>0).map(k=>'<span class="material">'+materialIcon(k)+MATERIAL[k][0]+' <b>'+stock[k]+'</b></span>').join('')}
function renderBalance(){
 const counts=s.balance.stamps,ready=StudyBalance.ready(s.balance);
 const progress=SUBJECT.map((name,j)=>'<span class="stamp '+(counts[j]?'complete':'')+'" data-stamp="'+j+'">'+name+' <b>'+counts[j]+'</b></span>').join('');
 const missingNames=SUBJECT.filter((_,j)=>!counts[j]);
 for(const id of ['home-stamps','study-stamps']){
  const box=byId(id);if(!box)continue;
  const note=ready?'집으로 가져가면 꾸미기권 '+ready+'장':missingNames.length===1?missingNames[0]+' 도장 1개를 더 모으면 한 세트!':'한글·영어·수학 도장을 하나씩 모으면 꾸미기권 1장';
  box.innerHTML='<div class="stamp-row" aria-label="가지고 있는 과목 도장">'+progress+'</div><small class="stamp-note">'+note+'</small>';
 }
 for(const id of ['home-tickets','study-tickets'])byId(id).textContent='꾸미기권 '+s.balance.tickets+'장';
}
function button(label,klass,handle){const b=document.createElement('button');b.type='button';b.className=klass;b.textContent=label;b.addEventListener('click',handle);return b}
function render(msg=''){
 document.body.classList.toggle('studying',s.mode==='gather');
 byId('lesson').ariaLabel=s.mode==='gather'?'공부방':'집 짓기 놀이';
 byId('bag-count').innerHTML=materialCounts(s.bag,true)||'<span class="empty-bag">아직 빈 꾸러미야.</span>';
 renderBalance();
 Studio.renderBoard();byId('to-build').setAttribute('aria-pressed',s.mode==='build');byId('to-gather').setAttribute('aria-pressed',s.mode==='gather');
 byId('action-slot').replaceChildren();byId('feedback').textContent=msg||(s.mode==='build'&&!s.studio.pieces.length&&!Studio.view.plan&&Studio.view.active==='floor-oak'&&Studio.view.mode==='add'?'마루를 놓고 싶은 칸을 눌러 줘.':'');
 if(s.mode==='build')Studio.panel();else renderGather();
 Crafting.renderPanel();
 if(s.mode==='gather')showClosetMaterials();
}
function showClosetMaterials(){
 const needed=ResidentCloset.wishNeeds();if(!needed)return;
 const list=Object.entries(needed),ticket=ResidentCloset.wishTicket?.(),note=document.createElement('p');
 note.className='closet-study-goal';note.setAttribute('role','status');
 if(list.length){
  note.textContent='내 차림에 더 필요한 재료 · '+list.map(([k,n])=>MATERIAL[k][0]+' '+n+'개').join(' · ');
  for(const [k] of list){
   const reward=byId('content').querySelector('[data-reward="'+k+'"]');
   if(!reward)continue;
   const label=document.createElement('small');label.className='closet-needed';label.textContent='옷장에 필요';reward.append(label);
  }
 }
 if(ticket){
  const stamps=ticket.subjects.map(j=>SUBJECT[j]).join('·');
  const guide=ticket.readyToReturn?'집에 가면 꾸미기권을 받아.':stamps+' 도장을 모으면 꾸미기권을 받아.';
  note.textContent+=(list.length?' / ':'')+guide;
  for(const j of ticket.subjects){const b=byId('content').querySelector('[data-subject="'+j+'"]');if(b){b.classList.add('craft-subject');b.ariaLabel=SUBJECT[j]+' · 옷장에 필요한 도장'}}
 }
 if(!list.length&&!ticket)note.textContent='만들 재료를 다 모았어. 집으로 가져가자!';
 byId('content').append(note);
}
function returnHome(){
 if(s.mode!=='gather')return;
 const total=KEYS.reduce((n,k)=>n+s.bag[k],0);
 for(const k of KEYS)s.stock[k]+=s.bag[k];
 const issued=StudyBalance.settle(s.balance);
 s.bag=emptyBag();s.lastReward=null;s.mode='build';save();
 const message=(total?'꾸러미 속 재료 '+total+'개를 집으로 가져왔어.':'집으로 돌아왔어.')+(issued?' 도장 세트를 모아 꾸미기권 '+issued+'장을 받았어!':'');
 if(s.studio.resident?.wardrobe?.wish){
  if(!ResidentLife.active)byId('visit').click();
  ResidentLife.wardrobe();return;
 }
 if(!Crafting.equip(message))render(message);
 byId('to-build').focus({preventScroll:true});
}
function setMode(v){if(v==='build'&&s.mode==='gather'){returnHome();return}if(v==='gather')Studio.exitTour();s.mode=v;if(v==='gather'&&!validAge(s.age)){openAge(false);return}save();render()}
byId('to-build').onclick=()=>setMode('build');byId('to-gather').onclick=()=>setMode('gather');
byId('return-home').onclick=returnHome;
function lessonPractice(){
 const j=s.subject,band=s.shownBand[j],p=s.practice[band+'-'+j];
 return p&&p.base===s.next[j]&&Array.isArray(p.seen)&&Array.isArray(p.misses)&&
  (p.check===null||Number.isInteger(p.check)&&checkBank[band][j][p.check])?p:null;
}
function currentLesson(){
 const j=s.subject,band=s.shownBand[j],p=lessonPractice();
 return checkBank[band][j][p?.check??s.next[j]];
}
function choiceName(q,k){return q.format==='picture'?PIC[k][0]:k}
function say(word,locale,q,checking){
 const synth=window.speechSynthesis;
 function written(){byId('feedback').textContent=checking?(q.pron?'읽는 소리 ‘'+q.pron+'’':word):(q.pron?'읽는 소리 ‘'+q.pron+'’. ':'')+q.hint}
 if(!synth){written();return}
 const voices=synth.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().startsWith(locale.slice(0,2)));
 if(!voices.length){written();return}
 try{const u=new SpeechSynthesisUtterance(word);u.lang=locale;u.voice=voices[0];u.rate=.8;u.onerror=written;synth.cancel();synth.speak(u)}catch{written()}
}
function paintTile(canvas,roof=false){
 const c=canvas.getContext('2d');canvas.width=110;canvas.height=100;
 function poly(pts,color){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill()}
 if(roof){poly([[7,68],[37,27],[79,17],[103,61],[64,78]],'#9b442e');poly([[7,66],[37,25],[82,17],[64,70]],'#d9814b');poly([[37,25],[79,17],[101,58],[65,70]],'#c35f39');poly([[7,66],[64,70],[65,77],[7,73]],'#9c4d33');for(let j=0;j<3;j++)poly([[40+j*12,29-j*3],[43+j*12,28-j*3],[66+j*10,62-j*2],[63+j*10,63-j*2]],'#e89861')}
 else{poly([[12,35],[60,18],[98,44],[50,65]],'#eb985d');poly([[12,35],[50,65],[50,78],[12,48]],'#b9633b');poly([[50,65],[98,44],[96,58],[50,78]],'#994f31');poly([[24,36],[62,23],[67,27],[30,41]],'#f3b180')}
}
function picChoice(k,format){
 if(format==='text'){const span=document.createElement('span');span.className='choice-text';span.textContent=k;return span}
 const artKey={log:'material-wood',rock:'material-stone'}[k];
 if(artKey&&ART[artKey]){const img=new Image();img.src=ART[artKey];img.className='pict-art';img.alt='';return img}
 if(k==='roof'){const p=document.createElement('canvas');p.ariaHidden='true';paintTile(p,true);return p}
 const p=document.createElement('span');p.className=PIC[k]?'pict':'num';p.textContent=PIC[k]?PIC[k][1]:k;if(k==='twoTrees'||k==='threeTrees')p.classList.add('several-trees');p.ariaHidden='true';return p;
}
function mathImage(q){
 const d=document.createElement('div');d.className='math-objects';d.setAttribute('role','img');
 if(q.icons){d.ariaLabel=q.diagram;d.textContent=q.icons.join(' ')}
 if(q.math==='tile'){d.ariaLabel='기와 두 장 더하기 한 장';for(const v of [1,1,0,1]){if(v){const a=document.createElement('canvas');a.width=40;a.height=40;a.style.width='42px';a.style.height='40px';paintTile(a);d.append(a)}else{const b=document.createElement('b');b.textContent='+';d.append(b)}}}
 if(q.math==='pot'){d.ariaLabel='화분 세 개 중 한 개를 옮겨요';d.innerHTML='<span>🪴</span><span>🪴</span><span class="faded">🪴</span>'}
 if(q.math==='stone'){d.ariaLabel='돌 네 개';d.textContent='🪨 🪨 🪨 🪨'}
 return d;
}
function reward(k){
 if(!s.pending||!KEYS.includes(k))return;
 const j=s.pendingSubject;
 if(![0,1,2].includes(j))return;
 s.lastAmount=s.pendingAmount;s.bag[k]+=s.lastAmount;StudyBalance.credit(s.balance,j);s.pending=false;s.pendingSubject=null;s.lastReward=k;s.misses[j]=[];
 const band=s.shownBand[j]||levelForAge(s.age);
 delete s.practice[band+'-'+j];
 rememberLesson(s,band,j,nextLesson(band,j,s.next[j]));
 s.next[j]=savedLesson(s,levelForAge(s.age),j);s.shownBand[j]=null;
 save();render();byId('next-question').focus({preventScroll:true});
}
function renderGather(){
 const c=byId('content');
 if(s.pending){
  c.innerHTML='<div class="lesson-top"><span class="subject">'+SUBJECT[s.pendingSubject]+' 정답</span></div><h2 class="work-title">어떤 재료를 받을까?</h2><p class="directions">고른 재료 '+s.pendingAmount+'개와 '+SUBJECT[s.pendingSubject]+' 도장을 받을 수 있어.</p><div class="reward-choices"></div>';
  for(const k of KEYS){const name=MATERIAL[k][0];const b=button('','',()=>{if(b.isConnected)reward(k)});b.dataset.reward=k;b.innerHTML=materialIcon(k)+'<span>'+name+' +'+s.pendingAmount+'</span>';c.lastChild.append(b)}
  return;
 }
 if(s.lastReward){const k=s.lastReward;
  c.innerHTML='<span class="subject">재료 모으기</span><h2 class="work-title">'+MATERIAL[k][0]+' '+s.lastAmount+'개를 담았어!</h2><p class="directions">더 모으거나 꾸러미를 들고 집으로 가자.</p>';
  const b=button('한 문제 더','action next-q',()=>{s.lastReward=null;Crafting.recommendSubject();save();render();c.querySelector('[data-subject="'+s.subject+'"]')?.focus({preventScroll:true})});b.id='next-question';c.append(b);return;
 }
 if(!s.shownBand[s.subject]){
  s.shownBand[s.subject]=levelForAge(s.age);s.next[s.subject]=savedLesson(s,s.shownBand[s.subject],s.subject);
  s.misses[s.subject]=lessonPractice()?.misses.slice()||[];save();
 }
 const j=s.subject,band=s.shownBand[j],p=lessonPractice(),q=currentLesson();
 const checking=p?.check!=null,locked=!!(p?.misses.length||p?.assisted);
 c.replaceChildren();
 const tabs=document.createElement('div');tabs.className='subjects';tabs.setAttribute('role','group');tabs.ariaLabel='문제 과목';
 SUBJECT.forEach((label,j)=>{const b=button(label,'',()=>{s.subject=j;save();render();c.querySelector('[data-subject="'+j+'"]').focus({preventScroll:true})});b.dataset.subject=j;b.setAttribute('aria-pressed',j===s.subject);tabs.append(b)});c.append(tabs);
 const rule=document.createElement('p');rule.className='instr';
 rule.textContent=locked?'함께 풀이를 읽어 보자.':checking?'확인 문제 · 한 번에 맞히면 재료 1개와 도장 1개!':'처음에 맞히면 재료 2개와 도장 1개!';
 c.append(rule);
 const title=document.createElement('h2');title.className='prompt '+(q.format==='text'?'reading':s.subject===2?'math':s.subject===1?'word-en':'');title.textContent=q.word;if(s.subject===1&&q.format==='picture')title.lang='en';c.append(title);
 if(q.passage){const passage=document.createElement('p');passage.className='reading-passage';passage.textContent=q.passage;passage.lang=q.passageLang||'ko';c.append(passage)}
 if(q.cue){const cue=document.createElement('span');cue.className='picture-cue';cue.setAttribute('role','img');cue.ariaLabel=q.cueName;cue.textContent=q.cue;c.append(cue)}
 if(!locked&&!q.passage&&!q.cue){const instr=document.createElement('p');instr.className='instr';instr.textContent=q.format==='number'?'맞는 수를 골라 줘.':q.format==='picture'?'이 낱말에 맞는 그림을 골라 줘.':'알맞은 답을 골라 줘.';c.append(instr)}
 if(q.math||q.icons)c.append(mathImage(q));
 const row=document.createElement('div');row.className='audio-row';
 const listenLabel=q.passage?'▷ 글 듣기':q.cue||s.subject===2?'▷ 문제 듣기':'▷ 낱말 듣기';
 row.append(button(listenLabel,'quiet-button',()=>say(q.passage||q.word,s.subject===1?'en-US':'ko-KR',q,checking)));
 if(!locked){
  if(checking){
   const together=button('같이 풀기','quiet-button',()=>{
    if(!together.isConnected)return;
    ParentReport.hint(q);p.assisted=true;save();render();c.querySelector('#answer-explained').focus();
   });together.id='practice-help';row.append(together);
  }else row.append(button('힌트 보기','hint-btn quiet-button',()=>{ParentReport.hint(q);byId('feedback').textContent=(q.pron?'읽는 소리 ‘'+q.pron+'’. ':'')+q.hint}));
 }
 c.append(row);
 const choices=document.createElement('div');choices.className='choices'+(q.format==='text'?' text-choices':'')+(q.choices.length===2?' two-choices':'');
 const choicesInOrder=checking&&Array.isArray(p.choices)&&p.choices.length===q.choices.length&&q.choices.every(k=>p.choices.includes(k))?p.choices:q.choices;
 for(const k of choicesInOrder){const wrong=p?.misses.includes(k),b=button('','choice'+(wrong?' miss':''),()=>{
  if(!b.isConnected||s.pending||locked)return;
  ParentReport.answer(q,k);
  if(k===q.answer){s.pending=true;s.pendingSubject=j;s.pendingAmount=checking?1:2;save();render();c.querySelector('[data-reward]').focus({preventScroll:true})}
  else{
   const record=p||{base:s.next[j],check:null,seen:[]};
   record.misses=[k];s.misses[j]=[k];s.practice[band+'-'+j]=record;save();render();
   c.querySelector('#answer-explained').focus();
  }
 });b.dataset.choice=k;b.disabled=locked;b.ariaLabel=choiceName(q,k);b.append(picChoice(k,q.format));
  if(locked&&k===q.answer){
   b.classList.add('explained-choice');
   const mark=document.createElement('small');mark.className='answer-mark';mark.textContent='정답';
   b.append(mark);b.ariaLabel+=' · 정답';
  }
  choices.append(b)}
 c.append(choices);
 if(locked){
  const solution=document.createElement('p');solution.className='reading-passage';solution.id='answer-explained';solution.tabIndex=-1;
  solution.textContent='정답은 ‘'+choiceName(q,q.answer)+'’! '+q.help;c.append(solution);
  const advance=button('확인 문제 풀기','action next-q',()=>{
   if(!advance.isConnected)return;
   nextCheck(band,j,p);s.misses[j]=[];save();render();
   const prompt=c.querySelector('.prompt');prompt.tabIndex=-1;prompt.focus();
  });advance.id='practice-next';c.append(advance);
  byId('feedback').textContent='다른 문제를 한 번에 맞히면 재료 1개와 도장을 받을 수 있어.';
 }
}
const shell=byId('app-shell'),ageDialog=byId('age-dialog'),settings=byId('settings-dialog'),resetDialog=byId('restart-dialog');
let editingAge=false;
function showApp(){
 shell.hidden=false;shell.inert=false;document.body.classList.remove('age-gating');render();
}
function showSettings(){
 byId('settings-age-value').textContent=validAge(s.age)?s.age+'살':'아직 고르지 않았어';
 settings.showModal();
}
function openAge(edit){
 editingAge=edit;byId('age-picker').hidden=false;byId('resume-panel').hidden=true;ageDialog.setAttribute('aria-labelledby','age-heading');ageDialog.setAttribute('aria-describedby','age-help');
 if(!edit){shell.hidden=true;shell.inert=true;document.body.classList.add('age-gating')}
 byId('age-cancel').hidden=!edit;
 byId('age-custom-wrap').hidden=true;byId('age-custom').value='';byId('age-error').textContent='';
 byId('age-other').setAttribute('aria-expanded','false');
 ageDialog.querySelectorAll('[data-age]').forEach(b=>b.setAttribute('aria-pressed',edit&&Number(b.dataset.age)===s.age));
 ageDialog.showModal();byId('age-heading').focus();
}
function confirmAge(age){
 if(!validAge(age))return;
 if(!s.age||levelForAge(s.age)!==levelForAge(age)){
  for(let j=0;j<SUBJECT.length;j++){
   if(s.pending&&s.pendingSubject===j)continue;
   if(s.age)rememberLesson(s,s.shownBand[j]||levelForAge(s.age),j,s.next[j]);
   s.shownBand[j]=null;s.misses[j]=[];s.next[j]=savedLesson(s,levelForAge(age),j);
  }
 }
 s.age=age;save();ageDialog.close();showApp();
 if(editingAge){showSettings()}else{byId(s.mode==='build'?'to-build':'return-home').focus({preventScroll:true})}
}
function cancelAge(){if(!editingAge)return;ageDialog.close();showSettings()}
ageDialog.querySelectorAll('[data-age]').forEach(b=>{b.onclick=()=>confirmAge(Number(b.dataset.age))});
byId('age-other').onclick=()=>{
 const row=byId('age-custom-wrap');row.hidden=!row.hidden;byId('age-other').setAttribute('aria-expanded',String(!row.hidden));
 byId('age-error').textContent='';if(!row.hidden)byId('age-custom').focus();
};
function submitCustomAge(){
 const input=byId('age-custom'),age=Number(input.value);
 if(!/^\d{1,2}$/.test(input.value)||!validAge(age)){byId('age-error').textContent='1부터 99까지 나이를 숫자로 적어 줘.';input.focus();return}
 confirmAge(age);
}
byId('age-custom-ok').onclick=submitCustomAge;
byId('age-custom').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitCustomAge()}};
byId('age-cancel').onclick=cancelAge;
ageDialog.addEventListener('cancel',e=>{e.preventDefault();if(editingAge)cancelAge()});
byId('settings-open').onclick=showSettings;byId('settings-close').onclick=()=>settings.close();
byId('settings-change-age').onclick=()=>{settings.close();openAge(true)};
byId('restart').onclick=()=>{settings.close();resetDialog.returnValue='';resetDialog.showModal()};
resetDialog.addEventListener('close',()=>{
 if(resetDialog.returnValue==='reset'){const age=s.age;s=fresh();Studio.resetUI();s.age=age;save();render('새 집터가 준비됐어.');byId('settings-open').focus({preventScroll:true})}
 else showSettings();
});
for(const id of ['age-chick','brand-chick']){const img=byId(id);if(img&&ART['chick-guide'])img.src=ART['chick-guide']}
function resume(){
 ageDialog.close();byId('resume-panel').hidden=true;byId('age-picker').hidden=false;showApp();Crafting.equip();save();
}
byId('resume-game').onclick=resume;
if(EstateExhibit.enabled){
 document.body.classList.add('exhibit-world');
 const mark=document.querySelector('.mast .mark');mark.replaceChildren();
 const exit=button('‹ 내 집으로','sample-exit',()=>EstateExhibit.visit(false));exit.id='sample-exit';mark.append(exit);
 mark.append(Object.assign(document.createElement('h1'),{textContent:'견본집'}));
 byId('restart').textContent='견본집을 처음 모습으로';
}
ParentReport.connect();
if(ParentReport.active()){ParentReport.open()}else if(EstateExhibit.enabled&&(validAge(s.age)||s.mode==='build')){
 const gardenLink=location.hash==='#garden';
 if(gardenLink||location.hash==='#3d'||location.hash==='#life')s.mode='build';
 showApp();
 if(location.hash==='#life'){
  Studio.setFloor(1);byId('visit').click();
  const couch=ResidentLife.fixtures().find(p=>p.kind==='sofa-mint');
  if(couch)ResidentLife.perform(couch);
 }
 if(gardenLink){
  Studio.focusGarden(7,7,window.innerWidth<600?12:17);
  Studio.view.mode='inspect';render();
 }
 save();
}else if(validAge(s.age)){
 shell.hidden=true;shell.inert=true;document.body.classList.add('age-gating');
 byId('age-picker').hidden=true;byId('resume-panel').hidden=false;
 byId('resume-age').textContent=s.age+'살 · '+(s.mode==='gather'?'공부방':'집공방');
 ageDialog.setAttribute('aria-labelledby','resume-game');ageDialog.setAttribute('aria-describedby','resume-age');
 ageDialog.showModal();byId('resume-game').focus();
}else openAge(false);
