// A small articulated figure. Clothes, skin and hair share the same body space in the
// house and dressing mirror. The face is mapped from the original character artwork.
const ResidentArt=(()=>{
 const palettes={forest:['#344e41','#f3e7ca'],mint:['#67a58b','#cce2b6'],berry:['#bb5871','#f1b4aa'],sky:['#567fa9','#bddbe5'],honey:['#d29553','#f6d391'],violet:['#9273aa','#dbbfde']};
 const hairColors={chestnut:'#643d30',ink:'#3b2c26',honey:'#af7946'};
 const skinColors={peach:'#f6bd94',gold:'#dca478',umber:'#a27256'};
 const pi=Math.PI,tau=2*pi,clamp=(x,l=0,h=1)=>Math.max(l,Math.min(x,h)),mix=(a,b,t)=>a+(b-a)*t;
 const cache=new Map(),models=new Map(),finishes=new Map(),faces=new Map(),white='#fff4df',brass='#d3a350';
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mult=(a,s)=>a.map(x=>x*s);
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const norm=a=>mult(a,1/(Math.hypot(...a)||1));
 const gauss=(x,w)=>Math.exp(-x*x/(w*w));
 const decode=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0));
 const [fw,fh,openData,lidsData,lidsTop]=ResidentFace;
 const openFace=decode(openData),lids=decode(lidsData);
 function keep(map,key,value,limit){map.set(key,value);if(map.size>limit)map.delete(map.keys().next().value);return value}
 function faceMap(style,asleep){
  const key=[style.skin,style.makeup,asleep].join('/');if(faces.has(key))return faces.get(key);
  const out=new Uint8ClampedArray(openFace),skin=rgb(skinColors[style.skin]||skinColors.peach),reference=rgb(skinColors.peach);
  if(asleep)out.set(lids,lidsTop*fw*4);
  function spot(x,y,sx,sy,rx,ry){return gauss(x-sx,rx)*gauss(y-sy,ry)}
  for(let y=0;y<fh;y++)for(let x=0;x<fw;x++){
   const i=(y*fw+x)*4; if(!out[i+3])continue;
   const r=out[i],g=out[i+1],b=out[i+2];
   const inEye=Math.min((x-40)**2,(x-110)**2)/350+(y-92)**2/95<1;
   const tint=inEye?clamp((r-g-18)/45)*clamp((r-48)/85):1;
   let makeup=0,blend=[0,0,0];
   if(style.makeup==='peachblush'){
    makeup=.48*(spot(x,y,31,118,15,7)+spot(x,y,123,117,15,7));blend=[223,116,119];
   }else if(style.makeup==='freckles'){
    for(const side of [-1,1])for(const [cx,cy,r] of [[39,112,1.9],[44,119,1.3],[31,116,1.4],[33,108,1.2],[24,114,1.5]])
     makeup=Math.max(makeup,spot(x,y,76+side*cx,cy,r,r)*.8);
    blend=[133,77,49];
   }else if(style.makeup==='star'){
    const dx=x-117,dy=y-117,theta=Math.atan2(dx,-dy),radius=Math.hypot(dx,dy);
    const edge=2.9+4.7*Math.pow(.5+.5*Math.cos(theta*5),2);
    makeup=clamp(edge+.6-radius)*.96;blend=[255,208,107];
   }
   for(let k=0;k<3;k++)out[i+k]=mix(out[i+k]*mix(1,skin[k]/reference[k],tint),blend[k],makeup);
  }
  return keep(faces,key,{w:fw,h:fh,data:out},28);
 }
 function fabric(type){
  if(finishes.has(type))return finishes.get(type);
  const w=160,h=192,data=new Float32Array(w*h*2);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=x/w,v=y/h,i=(y*w+x)*2;
   const weave=Math.sin(x*1.2+v)*Math.cos(y*1.5)*.014;
   let tone=1+weave,pattern=0;
   if(type==='hair'){
    const strand=tau*(u+.018*Math.sin(v*6+u*7)+.015*Math.sin(v*3.5));
    const ribbon=.5+.5*Math.cos(strand*12+v*2+.65*Math.sin(7*u+v*8));
    tone=.96+.12*Math.cos(strand*14)+.060*Math.cos(strand*29+v*4)+.023*Math.sin(strand*57-v*1.8);
    pattern=.085*ribbon**3*(.35+.65*Math.sin(v*4+u*7)**2);
   }else if(type==='stripe'){
    const bend=Math.sin(u*tau*3+.3)+.4*Math.cos(u*tau*7);
    const band=(v*5+.044*bend*(.4+1-v))%1;
    const dist=Math.min(Math.abs(band-.18),Math.abs(band-.30));
    pattern=clamp((.059-dist)*30)*.96;
    tone+=.040*Math.cos(u*tau*7+.6*v)*Math.pow(1-v,.6);
   }else if(type==='denim'||type==='cotton'){
    tone+=.027*Math.sin(u*tau*8+Math.sin(v*4+u*7)*1.4);
   }else if(type==='skirt'){
    tone+=.09*Math.cos(u*tau*13+v*.35)*(1-v*.6);
    if(v<.047)pattern=.60;
   }
   data[i]=tone;data[i+1]=pattern;
  }
  return keep(finishes,type,{w,h,data},12);
 }
 function figure(style,pose,phase,small){
  const meshes=[],skin=skinColors[style.skin]||skinColors.peach,hair=hairColors[style.hairColor]||hairColors.ink;
  const [cloth,trim]=palettes[style.color]||palettes.forest;
  const striped=style.outfit==='stripe',hooded=style.outfit==='hoodie',dress=style.outfit==='dress',overalls=style.outfit==='overalls';
  const pants=striped?'#e4cfae':hooded?'#697c8a':'#466b79';
  const walk=pose==='walk',rest=pose==='rest',read=pose==='read',music=pose==='music',eat=pose==='eat',play=pose==='play';
  const w=phase*pi/4,swing=walk?Math.sin(w):0,wave=Math.sin(w),seat=read||music||eat;
  const drop=seat?.136:0,bob=walk?.008*(1-Math.cos(w*2)):0,shift=walk?.006*Math.sin(w):0;
  const torsoY=.501-drop,headY=.731-drop;
  const mat=(color,finish='',accent=white)=>({base:rgb(color),type:finish,trim:rgb(accent),map:finish==='face'?faceMap(style,rest):finish?fabric(finish):null});
  // Each closed ring shares its vertices with its neighbours. Normals come from
  // tangents on the full surface so shoulders, cheeks and cloth bends stay smooth.
  function shell(n,rings,material,at){
   const rows=[];
   for(let j=0;j<rings;j++){
    const row=[];
    for(let i=0;i<n;i++){
     const t=-pi+tau*i/n,point=at(t,j,i);
     row.push({p:point.slice(0,3),u:point[3]??i/n,v:point[4]??j/(rings-1),f:point[5]??0});
    }rows.push(row);
   }
   for(let j=0;j<rings;j++)for(let i=0;i<n;i++){
    const a=sub(rows[j][(i+1)%n].p,rows[j][(i+n-1)%n].p);
    const b=sub(rows[Math.min(j+1,rings-1)][i].p,rows[Math.max(0,j-1)][i].p);
    rows[j][i].n=norm(cross(a,b));
   }
   meshes.push({rows,n,mat:material});
  }
  function ring(levels,material,warp=null,n=20){
   shell(n,levels.length,material,(t,j)=>{
    const [y,rx,rz,x=0,z=0]=levels[j],v=j/(levels.length-1);
    let p=[x+rx*Math.sin(t),y,z+rz*Math.cos(t)];
    if(warp)p=warp(p,t,v,j);
    return p;
   });
  }
  function bead(cx,cy,cz,rx,ry,rz,material,n=12){
   const levels=[];
   for(let j=0;j<=8;j++){
    const a=(j/8-.5)*pi,s=Math.max(.008,Math.cos(a));
    levels.push([cy+ry*Math.sin(a),rx*s,rz*s,cx,cz]);
   }ring(levels,material,null,n);
  }
  // Cross sections follow each arm/leg, so elbow and knee remain inside
  // the sleeve/trouser even when the hand reaches towards an object.
  function limb(nodes,material,n=14,shirtBands=false){
   shell(n,nodes.length,material,(t,j)=>{
    const node=nodes[j],pos=node.slice(0,3);
    const axis=norm(sub(nodes[Math.min(j+1,nodes.length-1)].slice(0,3),nodes[Math.max(0,j-1)].slice(0,3)));
    const across=norm(sub([1,0,0],mult(axis,axis[0]))),round=cross(across,axis);
    const p=add(pos,add(mult(across,Math.sin(t)*node[3]),mult(round,Math.cos(t)*(node[4]??node[3]))));
    return shirtBands?[...p,(t+pi)/tau,clamp((p[1]-torsoY+.136)/.252)]:p;
   });
  }
  function thread(points,r,color){
   for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],t=norm(sub(b,a));
    if(Math.abs(t[0])>.97){t[2]=.025}
    const normal=norm(cross(t,Math.abs(t[1])>.85?[0,0,1]:[0,1,0])),bin=norm(cross(t,normal));
    shell(7,2,mat(color),(theta,j)=>add(j?b:a,add(mult(normal,r*Math.cos(theta)),mult(bin,-r*Math.sin(theta)))));
   }
  }
  const legs=mat(dress?skin:pants,dress?'':'cotton'),sock=mat('#eee1cd','cotton'),sole=mat('#c5a887'),shoe=mat(striped||dress?'#f8edda':'#9b6848','cotton');
  for(const s of [-1,1]){
   const step=s*swing,bend=walk?Math.max(0,-step)*.026:0,foot=seat?.144:.009+.085*step;
   const footY=seat?.023:.014+bend,kneeY=seat?.220:.189+bend*.74;
   const kneeZ=seat?.141:.012+.056*step+bend;
   const hipX=s*.054+shift,ankleX=s*.064;
   const legRows=[
    [ankleX,footY+.066,foot-.004,.028,.031],[ankleX,footY+.090,foot-.006,.031,.032],
    [s*.069,(kneeY+footY+.10)*.5,(kneeZ+foot)*.5,.038,.040],
    [s*.065,kneeY,kneeZ,.040,.044],[s*.061,(kneeY+.374-drop)*.5,(kneeZ-.008)*.5,.047,.051],
    [hipX,.379-drop,-.008,.051,.054],[hipX,.397-drop,-.010,.043,.047]];
   if(!dress){
    for(let j=0;j<legRows.length;j++){
     const row=legRows[j],extra=j===0?.007:j===1?.014:j===2?.019:j===3?.016:j>=5?.004:.012;
     row[3]+=extra;row[4]+=extra;
    }
   }
   limb(legRows,legs,18);
   limb([[ankleX,footY+.026,foot,.027,.030],[ankleX,footY+.058,foot,.028,.031],[ankleX,footY+.087,foot-.004,.029,.031]],sock);
   if(!dress)limb([[ankleX,footY+.065,foot-.004,.038,.039],[ankleX,footY+.068,foot-.005,.043,.043],[ankleX,footY+.089,foot-.006,.043,.045],[ankleX,footY+.093,foot-.005,.040,.042]],mat(striped?'#ddc7a6':pants,'cotton'));
   ring([[footY-.012,.001,.001,ankleX,foot+.012],[footY-.011,.030,.053,ankleX,foot+.012],[footY-.008,.036,.061,ankleX,foot+.018],[footY,.037,.061,ankleX,foot+.018]],sole);
   ring([[footY-.001,.037,.061,ankleX,foot+.018],[footY+.011,.038,.060,ankleX,foot+.018],[footY+.026,.034,.051,ankleX,foot+.009],[footY+.049,.028,.031,ankleX,foot-.006],[footY+.053,.026,.029,ankleX,foot-.004]],shoe);
  }
  if(!dress)ring([[.335-drop,.082,.049,shift,-.006],[.352-drop,.102,.061,shift,-.009],[.394-drop,.108,.070,shift,-.009],[.412-drop,.099,.065,shift,-.010]],mat(pants,'cotton'));
  const shirt=mat(cloth,striped?'stripe':'cotton',trim),shirtHem=mat(cloth,'cotton');
  const bodyLevels=[[-.140,.119,.086],[-.135,.122,.093],[-.108,.116,.092],[-.063,.105,.081],[-.023,.098,.067],[.018,.102,.066],[.057,.110,.070],[.081,.106,.066],[.095,.091,.061],[.108,.064,.046],[.115,.047,.039],[.116,.039,.033]];
  const blouse=(p,t,v)=>{
   const drape=.0035*Math.cos(t*7+.6)*Math.pow(1-v,1.8);
   p[0]+=Math.sin(t)*drape+shift;p[2]+=Math.cos(t)*drape;
   return [...p,(t+pi)/tau,clamp((p[1]-torsoY+.136)/.252)];
  };
  ring(bodyLevels.filter(([y])=>!dress||y>-.080).map(([y,a,b])=>[torsoY+y,a,b]),shirt,blouse,28);
  if(!dress)ring([[torsoY-.142,.120,.087,shift],[torsoY-.139,.123,.094,shift],[torsoY-.132,.122,.094,shift]],shirtHem);
  ring([[torsoY+.102,.069,.049,shift],[torsoY+.110,.062,.047,shift],[torsoY+.116,.052,.041,shift],[torsoY+.119,.042,.036,shift]],mat(hooded?trim:cloth,'cotton'));
  ring([[torsoY+.10,.037,.033,shift],[torsoY+.117,.037,.033,shift],[headY-.082,.040,.039,shift,.002],[headY-.071,.044,.042,shift,.003]],mat(skin));
  if(dress){
   const skirt=[[-.229,.139,.095],[-.226,.150,.101],[-.209,.146,.100],[-.159,.132,.090],[-.113,.113,.078],[-.081,.095,.067],[-.059,.089,.064]];
   ring(skirt.map(([y,a,b])=>[torsoY+y,a,b]),mat(cloth,'skirt',trim),(p,t,v)=>{
    const fold=(1-v)*.007*Math.cos(t*13+.2);
    return [p[0]+shift+fold*Math.sin(t),p[1]+(1-v)*.002*Math.sin(t*13),p[2]+fold*Math.cos(t)];
   },52);
   ring([[torsoY-.079,.099,.069,shift],[torsoY-.072,.101,.070,shift],[torsoY-.058,.099,.069,shift]],mat(trim,'cotton'));
   bead(shift+.023,torsoY-.068,.071,.014,.013,.005,mat(brass));
   for(const s of [-1,1])bead(shift+s*.030,torsoY+.094,.045,.034,.016,.017,mat('#f5e9d1'));
  }else if(overalls){
   const bib='#456f80';
   ring([[torsoY-.120,.105,.070,shift],[torsoY-.093,.105,.070,shift],[torsoY-.024,.091,.075,shift]],mat(bib,'denim'));
   bead(shift,torsoY+.002,.066,.076,.074,.012,mat(bib,'denim'));
   for(const s of [-1,1]){
    thread([[shift+s*.056,torsoY+.037,.073],[shift+s*.063,torsoY+.085,.054],[shift+s*.055,torsoY+.103,.028],[shift+s*.058,torsoY+.102,-.031],[shift+s*.064,torsoY+.023,-.062]],.010,bib);
    bead(shift+s*.057,torsoY+.040,.081,.007,.008,.004,mat(brass));
   }
   bead(shift,torsoY-.008,.077,.033,.020,.005,mat('#608695','denim'));
  }else if(hooded){
   bead(shift,torsoY+.074,-.056,.089,.056,.056,mat(trim,'cotton'));
   bead(shift,torsoY-.061,.064,.058,.023,.008,mat(trim,'cotton'));
   for(const s of [-1,1])thread([[shift+s*.028,torsoY+.090,.049],[shift+s*.020,torsoY+.047,.069],[shift+s*.024,torsoY+.020,.069]],.0028,white);
  }
  for(const s of [-1,1]){
   const beat=Math.sin(w+s*1.5),active=read||music||eat||play||rest;
   let hand=[shift+s*.126,torsoY-.176,.021-s*swing*.080];
   if(read)hand=[shift+s*.066,torsoY-.068,.136];
   if(music)hand=[shift+s*.075,torsoY-.098+beat*.011,.171];
   if(eat)hand=s>0?[shift+.048,torsoY+.091+wave*.010,.108]:[shift-.085,torsoY-.109,.094];
   if(play)hand=[shift+s*.148,torsoY-.092+beat*.044,.101+beat*.022];
   if(rest)hand=[shift+s*.048,torsoY-.070+s*.013,.093];
   const shoulder=[shift+s*.094,torsoY+.069,.002];
   const elbow=[shift+s*(active?.14:.120),torsoY-.061,active?.047:.004-s*swing*.038];
   const lower=sub(hand,elbow),upper=sub(shoulder,elbow),pt=(v,d,f)=>add(v,mult(d,f));
   const wrist=pt(hand,lower,-.17);
   limb([[...wrist,.016,.018],[...pt(elbow,lower,.58),.021,.022],[...elbow,.024,.025],[...pt(elbow,upper,.6),.029,.029],[...shoulder,.034,.036]],mat(skin));
   const cuff=hooded?pt(wrist,lower,-.08):pt(elbow,upper,.30);
   const shoulderTop=add(shoulder,[-s*.008,.013,-.002]);
   const sleeve=[cuff,pt(cuff,sub(shoulder,cuff),.12),pt(cuff,sub(shoulder,cuff),.67),shoulder,shoulderTop];
   const radii=hooded?[.026,.029,.039,.039,.026]:[.040,.040,.043,.037,.020];
   limb(sleeve.map((p,j)=>[...p,radii[j],radii[j]*1.08]),shirt,20,striped);
   const hemTop=pt(cuff,sub(shoulder,cuff),hooded?.14:.11);
   limb([[...cuff,radii[0]+.001,radii[0]*1.08+.001],[...hemTop,radii[1]+.001,radii[1]*1.08+.001]],shirtHem,20);
   const fingers=pt(hand,lower,.085);
   limb([[...fingers,.010,.011],[...hand,.021,.016],[...pt(hand,lower,-.14),.021,.017],[...pt(wrist,lower,-.055),.015,.017]],mat(skin),14);
   const thumb=add(hand,[-s*.014,.004,.009]);
   bead(...thumb,.009,.014,.010,mat(skin));
  }
  const hx=shift,hy=headY,hz=.002;
  const headLevels=[[-.107,.006,.020,.026],[-.104,.029,.048,.019],[-.096,.050,.062,.013],[-.079,.073,.076,.008],
                    [-.055,.091,.086,.006],[-.030,.101,.092,.005],[-.005,.108,.096,.004],[.018,.109,.095,.002],
                    [.043,.105,.096,-.002],[.068,.100,.093,-.005],[.091,.087,.084,-.006],[.108,.066,.069,-.006],[.118,.040,.044,-.006],[.123,.005,.008,-.006]];
  // The nose and the cheeks belong to the face itself, including in profile.
  const profile=[];
  const divisions=small?2:3;
  for(let j=0;j<headLevels.length-1;j++)for(let k=0;k<divisions;k++)profile.push(headLevels[j].map((v,i)=>mix(v,headLevels[j+1][i],k/divisions)));
  profile.push(headLevels.at(-1));
  ring(profile.map(([y,a,b,z])=>[hy+y,a,b,hx,hz+z]),mat(skin,'face'),(p,t)=>{
   const x=p[0]-hx,y=p[1]-hy,forward=clamp(Math.cos(t));
   p[2]+=forward*(.015*gauss(x,.017)*gauss(y+.021,.022)+.009*gauss(x,.011)*gauss(y+.033,.010)
                  +.0048*gauss(Math.abs(x)-.056,.024)*gauss(y+.038,.027)+.003*gauss(x,.034)*gauss(y+.061,.014));
   return [...p,(x+.107)/.214,(.096-y)/.200,Math.cos(t)];
  },small?32:48);
  for(const s of [-1,1]){
   bead(hx+s*.104,hy-.018,hz-.003,.020,.030,.019,mat(skin),16);
   bead(hx+s*.115,hy-.018,hz+.004,.010,.018,.011,mat(style.skin==='umber'?'#966148':style.skin==='gold'?'#c48b70':'#df9e7e'),14);
  }
  const hairMat=mat(hair,'hair'),long=style.hair==='long',bobbed=style.hair==='bob',knots=style.hair==='buns';
  // A continuous parted cap extends into the locks. Each angle has a different
  // hem length, leaving the forehead and cheeks open underneath a side part.
  const bands=small?22:30,sectors=small?64:96;
  shell(sectors,bands,hairMat,(t,j)=>{
   const v=j/(bands-1),frontness=Math.cos(t),side=Math.sin(t),part=.17;
   const angleDist=Math.abs(t-part),forehead=Math.exp(-Math.pow(angleDist/1.20,6));
   const backY=long?-.236:bobbed?-.110:knots?-.054:-.047;
   const sideCut=(long?.015:bobbed?.011:.007)*Math.sin(t*6+.5)+.004*Math.sin(t*10-.9);
   const bottom=backY+sideCut+( .079-backY-sideCut)*forehead;
   const hairline=.016*gauss(t-.22,.26)-.027*gauss(t+.59,.44);
   const y=mix(bottom+forehead*hairline,.150,v);
   const tucked=clamp((.040-y)/.13);
   const partSweep=.25*Math.sin(pi*clamp((y+.035)/.19))*gauss(t+.30,.85);
   const tWave=t+partSweep+.45*tucked*Math.sin(t)+.084*Math.sin((y+.18)*23+t*2)*clamp((.06-y)*8);
   const low=clamp(-y/.23),waveY=.004*Math.sin(t*7+y*19)*clamp((.05-y)*9);
   let rx=.129,rz=.119;
   if(y>-.003){
    const round=Math.sqrt(Math.max(.0003,1-((y+.002)/.152)**2));rx*=round;rz*=round;
   }else{
    rx*=1+.075*Math.sin(low*4)+.06*low;
    rz*=1+.07*Math.sin(low*4);
   }
   rx-=.024*gauss(y+.016,.036)*gauss(Math.abs(tWave)-1.52,.36);
   const scallop=.003*Math.cos(t*13+.45*Math.sin(y*21+t*2))*(.3+.7*(1-v));
   const topSwing=.009*Math.pow(clamp((y+.005)/.155),1.46);
   const zBack=-.004-.037*low;
   let x=hx+topSwing+(rx+scallop)*Math.sin(tWave)+swing*.014*low*low;
   const z=hz+zBack+(rz+scallop)*Math.cos(tWave)+.006*Math.max(0,frontness)*Math.cos(low*3);
   x+=.012*side*Math.sin(low*8+side)*low;
   return [x,hy+y+waveY,z,(t+pi)/tau+.032*Math.sin(v*pi)*gauss(t+.35,1),1-v];
  });
  if(knots){
   for(const s of [-1,1]){
    bead(hx+s*.085,hy+.056,-.065,.029,.031,.027,mat(trim));
    bead(hx+s*.106,hy+.066,-.079,.046,.046,.045,hairMat,24);
   }
  }
  if(read){
   for(const s of [-1,1]){
    function leaf(width,near,far,base,thick,color){
     const low=[[0,near],[1,near],[1,far],[0,far]].map(([across,z])=>
      [shift+s*(.002+width*across),torsoY+base+.012*across+.075*(z-.145),z]);
     const top=low.map(p=>add(p,[0,thick,0])),center=mult(add(low[0],top[2]),.5);
     function panel(a,b,c,d){
      let n=norm(cross(sub(b,a),sub(d,a)));
      if(dot(n,sub(mult(add(a,c),.5),center))<0)n=mult(n,-1);
      const vert=p=>({p,n,u:0,v:0,f:0});
      meshes.push({rows:[[vert(a),vert(b)],[vert(d),vert(c)]],n:2,mat:mat(color)});
     }
     panel(...top);panel(...low);
     for(let i=0;i<4;i++){const n=(i+1)%4;panel(low[i],low[n],top[n],top[i])}
    }
    leaf(.086,.108,.187,-.074,.0035,'#496451');
    leaf(.082,.110,.184,-.070,.008,'#ead9b8');
    for(const z of [.137,.151,.165])thread([[shift+s*.014,torsoY-.059+.075*(z-.145),z],[shift+s*.064,torsoY-.052+.075*(z-.145),z]],.0011,'#aa9878');
   }
  }
  if(eat){bead(shift+.042,torsoY+.112+wave*.010,.111,.028,.029,.026,mat('#c65544'));thread([[shift+.043,torsoY+.135,.111],[shift+.047,torsoY+.146,.109]],.002,'#735139');bead(shift+.051,torsoY+.144,.109,.010,.004,.005,mat('#769657'))}
  if(style.prop==='satchel'){
   thread([[shift-.065,torsoY+.100,.030],[shift-.055,torsoY+.073,.059],[shift+.006,torsoY+.014,.072],[shift+.092,torsoY-.091,.038]],.009,'#966244');
   const bag=[[-.163,.042,.024],[-.153,.052,.031],[-.090,.053,.032],[-.077,.044,.027]];
   ring(bag.map(([y,x,z])=>[torsoY+y,x,z,shift+.100,.035]),mat('#985d41','cotton'));
   bead(shift+.100,torsoY-.094,.058,.051,.024,.013,mat('#bd8154'));
   bead(shift+.099,torsoY-.108,.072,.007,.008,.003,mat(brass));
  }else if(style.prop==='backpack'){
   for(const s of [-1,1])thread([[shift+s*.075,torsoY-.048,.052],[shift+s*.071,torsoY+.067,.053],[shift+s*.061,torsoY+.102,.016],[shift+s*.061,torsoY+.080,-.060]],.009,'#c39869');
   ring([[-.11,.063,.029],[-.094,.089,.049],[.022,.089,.054],[.060,.069,.044],[.068,.035,.027]].map(([y,a,b])=>[torsoY+y,a,b,shift,-.091]),mat('#b47851','cotton'));
   bead(shift,torsoY-.062,-.137,.065,.033,.021,mat('#d49b60'));
  }else if(style.prop==='scarf'){
   ring([[torsoY+.091,.058,.048,shift],[torsoY+.097,.076,.061,shift],[torsoY+.123,.064,.051,shift],[torsoY+.129,.046,.040,shift]],mat('#cc8061','cotton'));
   limb([[shift-.067,torsoY-.014,.068,.013,.008],[shift-.052,torsoY+.025,.064,.019,.009],[shift-.033,torsoY+.094,.055,.015,.010]],mat('#cc8061','cotton'));
  }
  if(style.accessory==='glasses'){
   const copper='#8c6148',outer=.035,eyeY=hy-.003;
   for(const s of [-1,1]){
    const points=[];
    for(let i=0;i<=24;i++){const a=tau*i/24,x=s*.051+outer*Math.cos(a);points.push([hx+x,eyeY+.029*Math.sin(a),.109-.30*Math.abs(x)**1.35])}
    thread(points,.0028,copper);
    thread([[hx+s*.085,eyeY+.004,.096],[hx+s*.112,hy+.010,.051],[hx+s*.117,hy+.006,-.012]],.0028,copper);
   }
   thread([[hx-.017,eyeY+.002,.108],[hx,eyeY+.007,.109],[hx+.017,eyeY+.002,.108]],.0028,copper);
  }else if(style.accessory==='bow'||style.accessory==='flower'){
   const ax=hx+.091,ay=hy+.063,az=.047;
   if(style.accessory==='bow'){
    for(const s of [-1,1])bead(ax+s*.016,ay+s*.008,az-s*.010,.021,.014,.013,mat('#c86b7c'),16);
    bead(ax,ay,az+.004,.009,.010,.010,mat('#f5a099'));
   }else{
    for(let i=0;i<5;i++){const t=i*tau/5;bead(ax+.015*Math.sin(t),ay+.015*Math.cos(t),az-.004*Math.sin(t),.010,.012,.009,mat('#fff0c6'))}
    bead(ax,ay,az+.008,.009,.009,.008,mat(brass));
   }
  }
  if(walk)for(const m of meshes)for(const row of m.rows)for(const v of row)v.p[1]+=bob;
  return meshes;
 }
 function picture(style,heading=-pi/4,pose='idle',phase=0,size=120,camera='room'){
  const direction=((Math.round(heading*8/pi)%16)+16)%16;
  const animated=['walk','music','eat','play'].includes(pose);
  const tick=animated?((Math.floor(phase)%8)+8)%8:0;
  const small=size<=128;
  const modelKey=[style.skin,style.hair,style.hairColor,style.outfit,style.color,style.makeup,style.prop,style.accessory,pose,tick,small].join('/');
  const key=[modelKey,direction,size,camera].join('/');
  if(cache.has(key))return cache.get(key);
  const meshes=models.get(modelKey)||keep(models,modelKey,figure(style,pose,tick,small),10);
  const targetSize=size;size=Math.ceil(size*(size<144?1.50:1.35));
  const cv=document.createElement('canvas');cv.width=cv.height=size;
  const ctx=cv.getContext('2d'),img=ctx.createImageData(size,size),rgba=img.data,depth=new Float32Array(size*size).fill(-Infinity);
  const mirror=camera==='mirror',pitch=mirror?.095:pi/6,sa=Math.sin(pitch),ca=Math.cos(pitch);
  const angle=direction*pi/8+pi/4,C=Math.cos(angle),S=Math.sin(angle);
  const scale=size*(mirror?1.04:.99),ox=size*.5,oy=size*(mirror?.941:.86);
  const resting=pose==='rest';
  function view(x,y,z,isPoint){
   if(resting){const vertical=.066*y+.998*z,forward=-.998*y+.066*z;
    y=vertical+(isPoint?.151:0);z=forward+(isPoint?.402:0)}
   const right=C*x+S*z,front=C*z-S*x;
   return [right,-ca*y+sa*front,sa*y+ca*front];
  }
  for(const mesh of meshes){
   const material=mesh.mat,map=material.map,face=material.type==='face',hair=material.type==='hair';
   const vert=mesh.rows.map(row=>row.map(v=>{
    const [x,y,z]=view(...v.p,true),[nx,ny,nz]=view(...v.n,false);
    const direct=Math.max(0,-.47*nx-.70*ny+.54*nz),sky=.5-.5*ny;
    const shade=.63+.314*direct+.114*sky+.015*Math.max(0,nx);
    const shine=(hair?27:face?3:4)*Math.pow(Math.max(0,-.24*nx-.50*ny+.831*nz),hair?9:17);
    return [ox+x*scale,oy+y*scale,z,v.u,v.v,v.f,shade,shine,nz];
   }));
   const base=material.base,trim=material.trim;
   function triangle(a,b,c,wrap){
    if(!hair&&a[8]<-.03&&b[8]<-.03&&c[8]<-.03)return;
    const ax=a[0],ay=a[1],bx=b[0],by=b[1],cx=c[0],cy=c[1];
    const x1=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5)),x2=Math.min(size-1,Math.floor(Math.max(ax,bx,cx)-.5));
    const y1=Math.max(0,Math.ceil(Math.min(ay,by,cy)-.5)),y2=Math.min(size-1,Math.floor(Math.max(ay,by,cy)-.5));
    if(x1>x2||y1>y2)return;
    const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(det)<1e-7)return;
    const ia=(by-cy)/det,ib=(cx-bx)/det,ja=(cy-ay)/det,jb=(ax-cx)/det;
    let ua=a[3],ub=b[3],uc=c[3];
    if(wrap&&!face){if(ua<.3)ua+=1;if(ub<.3)ub+=1;if(uc<.3)uc+=1}
    for(let y=y1;y<=y2;y++){
     let w1=ia*(x1+.5-cx)+ib*(y+.5-cy),w2=ja*(x1+.5-cx)+jb*(y+.5-cy);
     for(let x=x1;x<=x2;x++,w1+=ia,w2+=ja){
      const w3=1-w1-w2;if(w1<-.00001||w2<-.00001||w3<-.00001)continue;
      const idx=y*size+x,z=w1*a[2]+w2*b[2]+w3*c[2];if(z<depth[idx])continue;
      depth[idx]=z;
      let r=base[0],g=base[1],bl=base[2],shade=w1*a[6]+w2*b[6]+w3*c[6],spec=w1*a[7]+w2*b[7]+w3*c[7];
      if(map){
       const u=w1*ua+w2*ub+w3*uc,v=w1*a[4]+w2*b[4]+w3*c[4];
       if(face){
        const f=w1*a[5]+w2*b[5]+w3*c[5];
        if(f>.10&&u>=0&&u<1&&v>=0&&v<1){
         const mi=(Math.floor(v*map.h)*map.w+Math.floor(u*map.w))*4,am=map.data[mi+3]/255*clamp((f-.10)*3.5);
         r=mix(r,map.data[mi],am);g=mix(g,map.data[mi+1],am);bl=mix(bl,map.data[mi+2],am);
         // The painting already contains soft light; maintain that modelling as the head turns.
         shade=mix(shade,.95+.05*shade,am*.82);spec*=1-am*.86;
        }
       }else{
        const mi=(clamp(Math.floor(v*map.h),0,map.h-1)*map.w+((Math.floor(u*map.w)%map.w)+map.w)%map.w)*2;
        const f=map.data[mi+1];
        r=mix(r,trim[0],f);g=mix(g,trim[1],f);bl=mix(bl,trim[2],f);
        shade*=map.data[mi];
       }
      }
      const i=idx*4;
      rgba[i]=r*shade+spec;rgba[i+1]=g*shade+spec*.91;rgba[i+2]=bl*(shade+.014)+spec*.85;rgba[i+3]=255;
     }
    }
   }
   for(let j=1;j<vert.length;j++)for(let i=0;i<mesh.n;i++){
    const next=(i+1)%mesh.n,prev=vert[j-1],row=vert[j];
    triangle(prev[i],prev[next],row[i],next===0);triangle(row[i],prev[next],row[next],next===0);
   }
  }
  ctx.putImageData(img,0,0);
  const result=document.createElement('canvas');result.width=result.height=targetSize;
  const out=result.getContext('2d');out.imageSmoothingQuality='high';out.drawImage(cv,0,0,targetSize,targetSize);
  return keep(cache,key,result,72);
 }
 return {picture,palettes,hairColors,skinColors};
})();
