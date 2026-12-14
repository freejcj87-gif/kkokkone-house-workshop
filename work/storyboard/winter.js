// Weather is a local viewing preference, independent of the child's save.
(()=>{
 const key='kkokkone-snowfall',button=document.getElementById('winter-weather');
 document.documentElement.style.setProperty('--winter-sky','url("'+ART['winter-clouds']+'")');
 function weather(on){
  document.documentElement.classList.toggle('snow-off',!on);
  button.setAttribute('aria-pressed',String(on));
  button.textContent=on?'눈 내리기 켜짐':'눈 내리기 꺼짐';
 }
 document.getElementById('winter-visit').onclick=()=>EstateExhibit.visit(true);
 let active=true;
 try{active=localStorage.getItem(key)!=='off'}catch{}
 weather(active);
 button.onclick=()=>{
  active=!active;weather(active);
  try{localStorage.setItem(key,active?'on':'off')}catch{}
 };
})();
