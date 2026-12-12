// Puppy accessories use the same orthographic camera, joint pivots, yaw steps and
// pose phases as garden_motion.py. The dog's head, ears and body mask the cloth.
const PetStyle=(()=>{
 const names={none:'장식 없이',scarf:'목스카프',bow:'나비넥타이',flower:'꽃 머리핀'};
 const colors=[['딸기','#CD5368'],['노랑','#F1AD35'],['풀잎','#669A69'],['바다','#468CA7'],['보라','#986BBA']];
 const accents=['#FBE6AF','#D89837'];
 const cache=new Map(),meshes=new Map(),tau=2*Math.PI;
 const defaults={kind:'none',color:colors[0][1]};
 function read(raw){
  return {kind:Object.hasOwn(names,raw?.kind)?raw.kind:'none',color:/^#[\da-f]{6}$/i.test(raw?.color||'')?raw.color.toUpperCase():defaults.color};
 }
 function mesh(breed,kind){
  const id=breed+'-'+kind;
  if(meshes.has(id))return meshes.get(id);
  const faces=[],hip=breed==='corgi'?.23:.305,hy=hip+.169,hz=.174;
  // mat = -1 writes only depth; the coloured dog is already in the atlas.
  let head=false,mat=-1;
  function tri(a,b,c){faces.push({vs:[a,b,c],head,mat})}
  function rings(rows){
   for(let j=0;j<rows.length-1;j++)for(let i=0;i<rows[j].length;i++){
    const next=(i+1)%rows[j].length,a=rows[j][i],b=rows[j][next],c=rows[j+1][next],d=rows[j+1][i];
    tri(a,b,c);tri(a,c,d);
   }
   for(const ring of [rows[0],rows.at(-1)])for(let i=1;i+1<ring.length;i++)tri(ring[0],ring[i],ring[i+1]);
  }
  function gem(x,y,z,rx,ry,rz,n=8){
   rings([[-.95,.23],[-.45,.82],[.12,1],[.7,.65],[1,.16]].map(([dy,r])=>
    Array.from({length:n},(_,i)=>[x+rx*r*Math.cos(i*tau/n),y+ry*dy,z+rz*r*Math.sin(i*tau/n)])));
  }
  gem(0,hip,-.012,.172,.129,.241,10);gem(0,hip+.036,.142,.144,.149,.122,10);
  head=true;gem(0,hy,hz,.159,.166,.131,10);
  for(const side of [-1,1]){
   if(breed==='corgi'){
    const x=side*.112;
    rings([hz-.015,hz+.028].map(z=>[[x-side*.054,hy+.098,z],[x+side*.05,hy+.093,z],[x+side*.063,hy+.243,z]]));
   }else{
    const x=side*.146;gem(x,hy+.003,hz+.006,.057,.12,.078);
    if(breed==='poodle')for(const y of [.056,-.02,-.07])gem(x*1.07,hy+y,hz+.017,.062,.059,.062);
   }
   gem(side*.033,hy-.059,hz+.127,.057,.05,.062);
  }
  if(breed==='poodle')for(const x of [-.09,0,.09])gem(x,hy+.124,hz+.010,.082,.072,.083);
  mat=0;head=false;
  if(kind==='scarf'||kind==='bow'){
   // A continuous neck piece remains visible from side and rear cameras.
   rings([[hip+.058,1],[hip+.080,1.035],[hip+.112,.96]].map(([y,s])=>
    Array.from({length:16},(_,i)=>[.15*s*Math.cos(i*tau/16),y,.147+.141*s*Math.sin(i*tau/16)])));
   if(kind==='scarf'){
    const l=[-.127,hip+.103,.255],r=[.127,hip+.103,.255],mid=[.008,hip+.103,.305],tip=[.023,hip-.054,.263];
    tri(l,mid,tip);tri(mid,r,tip);
    mat=1;tri([-.076,hip+.044,.275],[.017,hip-.036,.271],[.024,hip-.022,.279]);
   }else{
    for(const side of [-1,1]){
     const center=[side*.009,hip+.082,.296],end=side*.115;
     const top=[end,hip+.128,.294],bottom=[end,hip+.039,.297],fold=[side*.075,hip+.083,.329];
     tri(center,top,fold);tri(center,fold,bottom);tri(top,bottom,fold);
    }
    mat=1;gem(0,hip+.08,.314,.031,.028,.022);
   }
  }else{
   head=true;
   const x=breed==='corgi'?-.137:-.177,y=hy+(breed==='corgi'?.157:.065),z=hz+(breed==='corgi'?.037:.049);
   for(let i=0;i<6;i++){
    const a=i*tau/6;
    gem(x-.008,y+.037*Math.cos(a),z+.036*Math.sin(a),.024,.030,.028,7);
   }
   mat=2;gem(x-.032,y,z,.025,.027,.026);
  }
  meshes.set(id,faces);return faces;
 }
 function stamp(breed,style,dir,action,phase){
  const id=[breed,style.kind,style.color,dir,action,phase].join('/');
  if(cache.has(id))return cache.get(id);
  const W=140,H=136,canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d'),rgba=ctx.createImageData(W,H),depth=new Float32Array(W*H).fill(-Infinity);
  const angle=tau*dir/16,ca=Math.cos(angle),sa=Math.sin(angle);
  const hip=breed==='corgi'?.23:.305,amount=(1-Math.cos(tau*phase))/2;
  const bend=action==='walk'?.055*Math.sin(2*tau*phase):action==='feed'?.19+.57*amount:action==='pet'?-.10-.18*amount:0;
  const cy=hip+(action==='walk'?.08:action==='feed'?.045:.10),cz=action==='feed'?.10:.13;
  const cp=Math.cos(bend),sp=Math.sin(bend),bob=action==='walk'?.009*(1-Math.cos(2*tau*phase)):0;
  const palette=[style.color,...accents].map(hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)));
  function project(v,head){
   let [x,y,z]=v;y+=bob;
   if(head&&bend){
    const dy=y-cy,dz=z-cz;y=cy+dy*cp-dz*sp;z=cz+dy*sp+dz*cp;
   }
   const a=x*ca+z*sa,b=z*ca-x*sa;
   return [70+128*(a+b)*Math.SQRT1_2,108+128*((b-a)*.35355339-y*.8660254),(b-a)*.61237244+y*.5];
  }
  for(const face of mesh(breed,style.kind)){
   const [a,b,c]=face.vs.map(v=>project(v,face.head)),ex=b[0]-a[0],ey=b[1]-a[1],fx=c[0]-a[0],fy=c[1]-a[1],det=ex*fy-ey*fx;
   if(Math.abs(det)<.001)continue;
   const minX=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),maxX=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],c[0])));
   const minY=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),maxY=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],c[1])));
   const dz=b[2]-a[2],fz=c[2]-a[2];
   const dx=128*(dz*fy-ey*fz)/det,dy=128*(ex*fz-dz*fx)/det;
   const shade=.68+.43*Math.max(0,(.52*dx+.55*dy+.62)/Math.hypot(dx,dy,1));
   const pigment=face.mat<0?null:palette[face.mat].map(v=>Math.round(v*shade));
   for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
    const rx=x+.5-a[0],ry=y+.5-a[1],u=(rx*fy-ry*fx)/det,v=(ex*ry-ey*rx)/det;
    if(u<0||v<0||u+v>1)continue;
    const index=y*W+x,z=a[2]+u*dz+v*fz;if(z<depth[index])continue;
    depth[index]=z;
    if(!pigment)continue;
    const k=index*4;rgba.data[k]=pigment[0];rgba.data[k+1]=pigment[1];rgba.data[k+2]=pigment[2];rgba.data[k+3]=255;
   }
  }
  ctx.putImageData(rgba,0,0);cache.set(id,canvas);
  if(cache.size>80)cache.delete(cache.keys().next().value);
  return canvas;
 }
 function draw(c,breed,raw,direction,action,phase,base,scale){
  const style=read(raw);if(style.kind==='none')return;
  const tile=stamp(breed,style,direction,action,phase);
  c.drawImage(tile,base.x-70*scale,base.y-108*scale,tile.width*scale,tile.height*scale);
 }
 function mount(body,dog,preview,apply){
  const form=document.createElement('details');form.className='pet-style';form.id='pet-wardrobe';
  form.innerHTML='<summary>강아지 꾸미기</summary><canvas width="260" height="158" role="img"></canvas><div class="pet-style-turn"></div><div class="pet-shapes" role="group" aria-label="강아지 장식"></div><div class="pet-swatches" role="group" aria-label="장식 색"></div><button type="button" class="garden-btn primary" id="pet-style-apply">이대로 입히기</button><p role="status"></p>';
  body.append(form);
  const canvas=form.querySelector('canvas'),status=form.querySelector('p'),draft=read(dog.style);
  let direction=0;
  function button(parent,label,action){
   const b=document.createElement('button');b.type='button';b.className='garden-btn';b.textContent=label;b.onclick=action;parent.append(b);return b;
  }
  function update(){
   if(!form.open)return;
   canvas.setAttribute('aria-label',dog.name+' 장식 미리보기 · '+names[draft.kind]);
   for(const b of form.querySelectorAll('[data-pet-kind]'))b.setAttribute('aria-pressed',String(draft.kind===b.dataset.petKind));
   for(const b of form.querySelectorAll('[data-pet-color]')){b.disabled=draft.kind==='none';b.setAttribute('aria-pressed',String(draft.color===b.dataset.petColor))}
   preview(canvas,draft,direction);
  }
  const rotate=button(form.querySelector('.pet-style-turn'),'돌려 보기',()=>{direction=(direction+4)%16;update()});rotate.id='pet-style-turn';
  for(const [id,name] of Object.entries(names)){
   const b=button(form.querySelector('.pet-shapes'),name,()=>{draft.kind=id;status.textContent='';update()});b.dataset.petKind=id;
  }
  for(const [name,color] of colors){
   const b=button(form.querySelector('.pet-swatches'),name,()=>{draft.color=color;status.textContent='';update()});b.dataset.petColor=color;b.style.setProperty('--swatch',color);
  }
  form.ontoggle=update;form.querySelector('#pet-style-apply').onclick=()=>{
   apply({...draft});status.textContent=draft.kind==='none'?'장식을 벗었어.':dog.name+'의 새 장식은 '+names[draft.kind]+'!';
  };
 }
 return {draw,mount};
})();
