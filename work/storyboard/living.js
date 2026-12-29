// Rest-space transforms of the rigid bone groups in living.blend, in tiles.
const LivingRig=(()=>{
 const {cos,sin,PI,hypot,min,max,sqrt}=Math,tau=2*PI;
 const clamp=x=>max(0,min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const mix=(a,b,t)=>a+(b-a)*t,delta=(a,b)=>Math.atan2(sin(b-a),cos(b-a));
 const T=(x=0,y=0,z=0)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1];
 function multiply(a,b){
  const r=[];
  for(let j=0;j<16;j+=4)for(let i=0;i<4;i++)r.push(a[i]*b[j]+a[i+4]*b[j+1]+a[i+8]*b[j+2]+a[i+12]*b[j+3]);
  return r;
 }
 const join=(...args)=>args.reduce(multiply);
 const X=a=>[1,0,0,0,0,cos(a),sin(a),0,0,-sin(a),cos(a),0,0,0,0,1];
 const Y=a=>[cos(a),0,-sin(a),0,0,1,0,0,sin(a),0,cos(a),0,0,0,0,1];
 const Z=a=>[cos(a),sin(a),0,0,-sin(a),cos(a),0,0,0,0,1,0,0,0,0,1];
 const move=(m,[x,y,z])=>[0,1,2].map(i=>m[i]*x+m[i+4]*y+m[i+8]*z+m[i+12]);
 const add=(a,b,k=1)=>a.map((u,i)=>u+k*b[i]),sub=(a,b)=>add(a,b,-1);
 const times=(v,k)=>v.map(x=>x*k),unit=v=>times(v,1/(hypot(...v)||1)),dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0);
 const lerp=(a,b,t)=>add(a,sub(b,a),t);
 const aim=([x,y,z])=>join(Y(Math.atan2(x,z)),X(-Math.atan2(hypot(x,z),-y)),Y(-Math.atan2(x,z)));
 const fit=(from,to,R)=>join(T(...to),R,T(...times(from,-1)));
 function limb(j,trans,upper,lower,end,target,pole){
  const a=j[upper][1],b=j[lower][1],c=j[end][1],u=hypot(...sub(b,a)),v=hypot(...sub(c,b));
  const ray=unit(sub(target,a)),len=min(u+v-.00001,max(.017,hypot(...sub(target,a))));
  const height=(u*u-v*v+len*len)/(2*len),out=unit(add(pole,ray,-dot(pole,ray)));
  const elbow=add(add(a,ray,height),out,sqrt(max(0,u*u-height*height)));
  const handle=add(a,ray,len);
  return [join(trans,fit(a,a,aim(sub(elbow,a)))),join(trans,fit(b,elbow,aim(sub(handle,elbow)))),join(trans,T(...sub(handle,c)))];
 }
 const isBed=id=>/^(bed-quilt|bunk|canopy|crib)$|inside-bed|bedroom-bed|daybed/.test(id);
 // A fixture's local +Z is the foot of the bed, the open side of a seat, or the keyboard.
 function dock(g){
  const id=g.kind,angle=(g.r||0)*PI/2;
  const bed=isBed(id),piano=id.includes('piano'),seat=/sofa|bench|armchair|chair|rocker|couch|chaise|stool/.test(id);
  if(!bed&&!piano&&!seat&&id!=='desk')return null;
  // Keep the crown inside the headboard and the heels inside the foot rail.
  const distance=bed?(id==='bed-quilt'?.146:id==='crib'?.073:.121):piano?.478:id==='desk'?.446:.094;
  return {x:g.x+sin(angle)*distance,z:g.z+cos(angle)*distance,yaw:angle+(piano||id==='desk'?PI:0),bed,piano,seat,
   height:({bunk:.688,canopy:.288,'bed-quilt':.375,rocker:.309,'sofa-mint':.312,'garden-bench':.257})[id]??(bed?.30:.258)};
 }
 function pose(a){
  const g=a.goal,action=a.action,anchor=g&&dock(g),k=a.blend??1;
  const bed=!!anchor?.bed&&action==='rest',sleep=bed?smooth((k-.37)/.63):0;
  const sit=action==='rest'&&anchor&&!bed?smooth((k-.2)/.8):0;
  const stool=anchor&&(anchor.piano&&action==='music'||g.kind==='desk'&&action==='read')?smooth((k-.15)/.85):0;
  const t=a.time||0,walk=a.walk||0;
  const p={...a,bed,sleep,sit,stool,walk};
  if(anchor){
   const step=smooth(k*1.45);
   p.x=mix(a.x,anchor.x,step);p.z=mix(a.z,anchor.z,step);
   // If only the side of a desk is reachable, round the corner before sitting.
   if(anchor.piano||g.kind==='desk'){
    const dx=sin(anchor.yaw),dz=cos(anchor.yaw);
    const arc=.205*sin(step*PI)*abs((a.x-g.x)*dz-(a.z-g.z)*dx);
    p.x-=dx*arc;p.z-=dz*arc;
   }
   p.heading=a.heading+delta(a.heading,anchor.yaw)*smooth(min(k*1.6,1));
   p.travel=step*hypot(a.x-anchor.x,a.z-anchor.z);
   p.walk=.68*sin(step*PI);
   p.mount=(bed?anchor.height+.062:sit?anchor.height+.051:.27);
   p.lift=sin(k*PI)*(.055+(bed?.11:0));
  }
  const blink=!a.still&&t%4.8>4.65;
  const object=k>.43?({read:'book',eat:'snack',play:'teddy'})[action]:null;
  p.wear={...a.style,eye:blink||sleep>.63?'closed':'open',object:object||'none',seat:stool>.02?'yes':'no',quilt:sleep>.44?'yes':'no'};
  return p;
 }
 function child(j,p,m,turn){
  const t=p.time||0,k=p.blend??1,act=p.action,walk=p.walk;
  const seated=p.sit+p.stool,phase=(p.travel||0)/.445*tau,wave=sin(phase);
  const music=act==='music'?k:0,play=act==='play'?k:0,read=act==='read'?k:0,eat=act==='eat'?k:0;
  const bite=eat*(.5-.5*cos(t*3.4)),bob=sin(t*2.6),breath=p.still?0:.004*bob;
  const squat=play*(.074+.012*sin(t*4));
  const hipY=.26+((p.mount||.26)-.26)*(p.bed?smooth(k*1.55):seated)+(p.lift||0)-squat
             -.022*walk*wave*wave+.011*walk*abs(cos(phase));
  const root=join(turn,T(0,hipY-.26,0));
  function local(id,r){const [parent,origin]=j[id];m[id]=join(m[parent]||root,fit(origin,origin,r))}
  local('hip',join(X(-PI*.5*p.sleep),Z(walk*wave*.033)));
  local('spine',join(T(0,breath,0),X(.054*walk+.10*read+.11*music+.25*play-.08*p.sit+.15*p.sleep),Y(-.115*walk*wave+.042*music*sin(t*5))));
  local('skirt',X(-.73*seated));
  local('head',join(Y((p.still?0:.072*sin(t*1.67))+.16*p.sleep-.10*p.sit),X(.18*read+.166*music+.14*play-.055*p.sit+.30*p.sleep+.04*eat*sin(t*3.4)+breath*2+.022*walk*sin(2*phase)),Z(.055*music*sin(t*3.4)+.045*play*bob)));
  local('book',play?join(T(0,.015*sin(5*t),0),Z(.15*cos(t*5))):join(T(0,.004*sin(t*2.7),0),X(.69)));
  const page=smooth(((t+1)%3.8-2.77)/.9);
  local('page',Y(PI*page));
  if(p.sleep>.44){
   const d=smooth((p.sleep-.44)/.56);
   const room=p.goal.kind==='crib'?.76:1;
   m.quilt=join(turn,T(0,p.mount-.069,.245*(1-d)),[room,0,0,0,0,d*(1+breath*3),0,0,0,0,.815*d*room,0,0,0,0,1]);
  }
  m.seat=turn;
  for(const [sign,side] of [[-1,'L'],[1,'R']]){
   const q=phase+(sign<0?PI:0),swing=sin(q),height=.051*max(0,cos(q))*walk;
   const ankle=[.049*sign,.041+height+.26-hipY+.006*seated,.108*walk*swing];
   const chair=lerp(ankle,[.051*sign,.151+.014*p.sit*sin(t*3+sign),.145+.026*p.sit*cos(t*3+sign)],seated);
   const foot=lerp(chair,[sign*.048,.045,.012-.051*p.sleep],p.bed?k:0);
   const parts=limb(j,m.hip,'thigh'+side,'shin'+side,'shoe'+side,foot,[0,0,1]);
   m['thigh'+side]=parts[0];m['shin'+side]=parts[1];
   m['shoe'+side]=join(parts[2],fit(j['shoe'+side][1],j['shoe'+side][1],X(.19*seated+.29*swing*walk)));
   const swingArm=-.093*walk*swing;
   let palm=[sign*(.121+.006*bob),.205+.032*walk*swing*swing,.026+swingArm];
   if(seated)palm=lerp(palm,[sign*.097,.328,.084],seated);
   if(read)palm=lerp(palm,[sign*.112,.315,.153],read);
   if(music){
    const key=t*9+sign*1.43;
    palm=lerp(palm,[sign*(.083+.029*sin(t*2+sign)),.437+.018*max(0,sin(key)),.183+.01*cos(t*3+sign)],music);
   }
   if(play)palm=lerp(palm,[sign*.075,.317+.015*sin(5*t)+sign*.011*cos(5*t),.147],play);
   if(eat&&sign===1)palm=lerp(palm,lerp([.08,.346,.15],[.028,.526,.151],bite),eat);
   if(p.bed)palm=lerp(palm,[sign*.066,.315,.101],p.sleep);
   const arms=limb(j,m.spine,'arm'+side,'fore'+side,'hand'+side,palm,[sign*.59,-1,-.4]);
   m['arm'+side]=arms[0];m['fore'+side]=arms[1];m['hand'+side]=arms[2];
  }
 }
 function dogPose(a){
  const t=a.time||0,act=a.action;
  const eye=act==='pet'||!a.still&&t%4>3.84?'closed':'open';
  return {...a,wear:{...a.style,breed:a.breed,eye,dish:act==='feed'?'yes':'no',toy:a.ball?'yes':'no'}};
 }
 function dog(j,p,m,turn){
  const t=p.time||0,phase=(p.phase||0)*tau,act=p.action;
  const walking=act==='walk',feed=act==='feed',paw=act==='paw',pet=act==='pet';
  const care=smooth(min(1,(p.phase||0)*5))*smooth((p.left??1)*3);
  const wag=sin(t*(pet||walking?14:7)),stride=walking?.98:0;
  const down=feed?care*(.82+.16*sin(phase*1.42)):0;
  const lean=pet?care:0,lift=paw?care:0;
  const short=p.breed==='corgi'?.027:0;
  function local(id,r){const [parent,origin]=j[id];m[id]=join(m[parent]||turn,fit(origin,origin,r))}
  local('pup',join(T(0,-short-.037*down+.012*stride*sin(2*phase)-.017*lift+.003*sin(t*3),0),X(.34*down-.14*lift),Y(.054*wag)));
  local('muzzle',join(X(.77*down-.24*lean-.14*lift+.047*stride*sin(2*phase+.6)),Z(.26*lean+.105*lift+.062*sin(t*2)),Y(.095*sin(t*2.1))));
  local('tail',join(Y(wag*(pet?.97:.72)),X(.24*wag)));
  m.bowl=turn;
  if(p.ball)m.ball=join(T(p.ball.x,p.ball.y,p.ball.z),X(p.ball.spin));
  for(const [s,side] of [[-1,'L'],[1,'R']]){
   local('ear'+side,Z(s*(.063*sin(t*5)+stride*.16*cos(2*phase))));
   for(const leg of ['front','hind']){
    const front=leg==='front',angle=phase+(front?0:PI)+(s<0?PI:0);
    const id=leg+side;
    const reach=front&&s===-1?lift:0;
    local(id,X(-.54*stride*sin(angle)-1.46*reach+.13*down));
    local(id+'Paw',X(.49*stride*max(0,cos(angle))-.42*reach+.13*reach*sin(phase)));
    const foot=move(m[id+'Paw'],[s*.075,.026,(front?.122:-.122)+.017]);
    const base=(p.base||0)+.027;
    if(!reach){
     const y=base+.046*stride*max(0,cos(angle))-foot[1];
     m[id+'Paw']=join(T(0,y,0),m[id+'Paw']);
    }
   }
  }
 }
 const abs=Math.abs;
 function animate(joints,input){
  const human=input.type==='kid',p=human?pose(input):dogPose(input);
  const turn=join(T(p.x,p.base||0,p.z),Y(p.heading)),m={};
  if(human)child(joints,p,m,turn);else dog(joints,p,m,turn);
  return {p,m};
 }
 return {animate,pose,dock,isBed,move,delta,smooth};
})();

// Body groups are rigidly weighted to the bones exported by Blender. Batch the
// visible garments once per look. During motion only the bone matrices change.
const LivingModels=(()=>{
 let source=null,preview=null;
 const pending=new Map(),failures=new WeakSet();
 function install(data){
  const {doc,bytes}=data;
  const j=doc.extras.joints,ids=Object.keys(j);
  if(ids.length>36)throw Error('Too many living joints');
  function read(i,ctor,n){
   const a=doc.accessors[i],v=doc.bufferViews[a.bufferView];
   return new ctor(bytes.buffer,bytes.byteOffset+(v.byteOffset||0)+(a.byteOffset||0),a.count*n);
  }
  const groups=doc.meshes.map(g=>{
   const a=g.primitives[0],attr=a.attributes;
   return {human:g.extras.human,joint:ids.indexOf(g.extras.bone),when:g.extras.when.split(' ').filter(Boolean).map(t=>t.split('=')),
    points:read(attr.POSITION,Float32Array,3),normals:read(attr.NORMAL,Float32Array,3),colors:read(attr.COLOR_0,Uint8Array,4),
    paint:read(attr._DYE,Uint8Array,4),indices:read(a.indices,Uint16Array,1)};
  });
  source={j,ids,groups,dyes:Object.values(doc.extras.dyes)};
  for(const [c,fn] of pending)if(c.isConnected)fn();
  pending.clear();
 }
 const linear=hex=>[0,2,4].map(i=>Math.pow((parseInt(hex.replace('#','').slice(i,i+2),16)/255+.055)/1.055,2.4));
 function assemble(human,look){
  const outfit=ResidentArt.palettes[look.color]||ResidentArt.palettes.forest;
  const colors=[ResidentArt.skinColors[look.skin],ResidentArt.hairColors[look.hairColor],...outfit,human?null:look.color];
  const tints=source.dyes.map((base,i)=>{
   const a=linear(base);
   return linear(colors[i]||base).map((x,j)=>x/a[j]);
  });
  const vertices=[],indices=[];
  for(const g of source.groups){
   if(g.human!==human||g.when.some(([k,v])=>look[k]!==v))continue;
   const offset=vertices.length/10;
   for(let i=0,k=0;i<g.points.length;i+=3,k+=4){
    const tint=tints[g.paint[k]-1];
    vertices.push(g.points[i],g.points[i+1],g.points[i+2],g.normals[i],g.normals[i+1],g.normals[i+2]);
    for(let c=0;c<3;c++)vertices.push(g.colors[k+c]/255*(tint?.[c]??1));
    vertices.push(g.joint);
   }
   for(const i of g.indices)indices.push(i+offset);
  }
  return [new Float32Array(vertices),new Uint32Array(indices)];
 }
 const vertex='#version 300 es\n'+
 'layout(location=0) in vec3 pt;layout(location=1) in vec3 normal;layout(location=2) in vec3 color;layout(location=3) in float joint;\n'+
 'uniform mat4 bones[36];uniform vec2 size,origin,dx,dz;uniform float elevation;uniform vec3 contact;uniform bool shade;\n'+
 'out vec3 N,C,lightClip;out vec2 uv;\n'+
 'void main(){vec3 w;if(shade){int i=gl_VertexID;uv=vec2(i%2,i/2)*2.-1.;w=contact+vec3(uv.x*.26,0.,uv.y*.26);N=vec3(0.,1.,0.);C=vec3(0.);}'+
 'else{mat4 M=bones[int(joint)];w=(M*vec4(pt,1.)).xyz;N=mat3(M)*normal;C=color;uv=vec2(0.);}'+
 'vec3 sun=normalize(vec3(-.60,.82,-.34)),across=normalize(cross(vec3(0.,1.,0.),sun)),up=cross(sun,across);vec3 rel=w-vec3(11.,0.,11.);'+
 'lightClip=vec3(dot(rel,across)/29.,dot(rel,up)/29.,-dot(rel,sun)/50.);'+
 'vec2 px=origin+dx*w.x+dz*w.z-vec2(0.,w.y*elevation);float side=length(vec2(dx.y,dz.y));'+
 'float depth=((dx.y*w.x+dz.y*w.z)*elevation/side+w.y*side)/length(vec2(side,elevation));'+
 'gl_Position=vec4(px.x*2./size.x-1.,1.-px.y*2./size.y,-depth/780.,1.);}';
 const fragment='#version 300 es\nprecision highp float;in vec3 N,C,lightClip;in vec2 uv;out vec4 pixel;uniform bool shade,mirror;uniform sampler2D depthMap;uniform vec3 eye;\n'+
 'void main(){if(shade){float a=.37*(1.-smoothstep(.1,.96,length(uv)));pixel=vec4(.14,.065,.025,a);return;}'+
 'vec3 n=normalize(N),q=lightClip*.5+.5;float shadow=mirror?1.:step(q.z-.0006,texture(depthMap,q.xy).r);'+
 'vec3 sun=normalize(vec3(-.58,.83,.49));float light=max(dot(n,sun),0.);float edge=pow(1.-clamp(dot(n,eye),0.,1.),3.);'+
 'vec3 col=C*(vec3(.53,.49,.53)+.11*n.y+.23*max(dot(n,eye),0.)+vec3(.6,.55,.48)*light*mix(.34,1.,shadow));'+
 'col+=edge*vec3(.084,.056,.036)*(.6+.4*n.y)+.026*pow(max(0.,dot(n,normalize(eye+sun))),26.);'+
 'pixel=vec4(max(vec3(0.),1.055*pow(max(col,vec3(0.)),vec3(1./2.4))-.055),1.);}';
 function renderer(gl,mirror=false){
  const pr=gl.createProgram(),u={},cache=new Map();
  for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
   const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(pr,sh);gl.deleteShader(sh);
  }
  gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
  for(const name of ['bones[0]','contact','eye','shade','size','origin','dx','dz','elevation','mirror','depthMap'])u[name]=gl.getUniformLocation(pr,name);
  const buffer=new Float32Array(36*16);
  function batch(human,look){
   const id=(human?'kid':'dog')+JSON.stringify(look);
   if(cache.has(id))return cache.get(id);
   if(cache.size>=(mirror?12:8)){
    const [k,old]=cache.entries().next().value;
    gl.deleteVertexArray(old.vao);gl.deleteBuffer(old.v);gl.deleteBuffer(old.i);cache.delete(k);
   }
   const [data,tri]=assemble(human,look);
   const vao=gl.createVertexArray(),v=gl.createBuffer(),i=gl.createBuffer();
   gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
   for(let a=0;a<4;a++){gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,a===3?1:3,gl.FLOAT,false,40,12*a)}
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,tri,gl.STATIC_DRAW);
   const b={vao,v,i,count:tri.length};cache.set(id,b);return b;
  }
  return (list,projection)=>{
   const {w,h,origin,dx,dz,elevation}=projection;
   gl.useProgram(pr);
   gl.uniform2f(u.size,w,h);
   for(const [id,p] of Object.entries({origin,dx,dz}))gl.uniform2f(u[id],p.x,p.y);
   gl.uniform1f(u.elevation,elevation);
   const side=Math.hypot(dx.y,dz.y),scale=Math.hypot(side,elevation);
   gl.uniform3f(u.eye,dx.y/side*elevation/scale,side/scale,dz.y/side*elevation/scale);
   gl.uniform1i(u.mirror,mirror);gl.uniform1i(u.depthMap,0);
   const poses=list.map(o=>LivingRig.animate(source.j,o));
   gl.bindVertexArray(null);gl.uniform1i(u.shade,1);
   gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   gl.depthMask(false);
   for(const {p} of poses){
    gl.uniform3f(u.contact,p.x,(p.base||0)+.014,p.z);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    if(p.sleep>.85||p.sit>.90||p.stool>.90){
     gl.uniform3f(u.contact,p.x,(p.base||0)+p.mount-.044,p.z);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    }
   }
   gl.depthMask(true);gl.disable(gl.BLEND);gl.uniform1i(u.shade,0);
   for(const {p,m} of poses){
    const b=batch(p.type==='kid',p.wear);
    source.ids.forEach((id,i)=>{if(m[id])buffer.set(m[id],16*i)});
    gl.uniformMatrix4fv(u['bones[0]'],false,buffer);
    gl.bindVertexArray(b.vao);gl.drawElements(gl.TRIANGLES,b.count,gl.UNSIGNED_INT,0);
   }
   gl.bindVertexArray(null);
   return poses.map(({p})=>p);
  };
 }
 function attach(gl){
  if(!source||failures.has(gl))return null;
  try{return renderer(gl)}catch(error){failures.add(gl);console.warn('Living models unavailable',error);return null}
 }
 function mirror(canvas,info,angle,detail=false){
  if(!source){
   if(pending.size>20)pending.clear();
   pending.set(canvas,()=>mirror(canvas,info,angle,detail));return false;
  }
  if(!preview){
   const surface=document.createElement('canvas');
   const gl=surface.getContext('webgl2',{alpha:true,antialias:true});
   if(!gl)return false;
   try{
    const draw=renderer(gl,true);gl.enable(gl.DEPTH_TEST);
    surface.addEventListener('webglcontextlost',()=>{preview=null});
    preview={surface,gl,draw};
   }catch(err){console.warn('Living mirror unavailable',err);return false}
  }
  const {surface,gl,draw}=preview,w=canvas.width,h=canvas.height,kid=info.type==='kid';
  if(surface.width!==w)surface.width=w;if(surface.height!==h)surface.height=h;
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const pitch=kid?.067:.18,scale=h*(kid?(detail?2.29:1.17):1.78);
  const p={...info,x:0,z:0,heading:angle,action:'idle',still:true,time:0};
  draw([p],{w,h,origin:{x:w*.5,y:h*.5+scale*(kid?(detail?.61:.395):.23)},dx:{x:scale,y:0},dz:{x:0,y:Math.sin(pitch)*scale},elevation:Math.cos(pitch)*scale});
  const ctx=canvas.getContext('2d');ctx.clearRect(0,0,w,h);ctx.drawImage(surface,0,0);
  canvas.dataset.model='blender';return true;
 }
 // The island borrows the same dressed figure for its own scene.
 const figure=(human,look)=>{const [data,tri]=assemble(human,look);return {data,tri,ids:source.ids}};
 return {install,attach,mirror,figure,get ready(){return !!source},get joints(){return source?.j}};
})();
