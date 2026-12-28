// Blender glTF plus an orthographic Cycles rendering for devices without WebGL2.
// The editor supplies its projection so a world unit always remains one building cell.
const GardenLandscape=(()=>{
 const types={Meadow:0,Water:1,Rock:2,Foliage:3,Wood:4,Flowers:5,Glow:-1,Cloud:-2};
 const isoHeight=Math.sqrt(3/8);
 let scene,kit,device,started=false,modelFailed=false,revision=0,lastPaint='',lastLayout='';
 let layoutVersion=0,groups=[],portable=[],hiddenCount=0;
 const vertex=`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 layout(location=1) in vec3 normal;
 layout(location=2) in vec4 color;
 layout(location=3) in vec4 placement;
 layout(location=4) in vec2 yaw;
 layout(location=5) in vec4 finishId;
 uniform vec2 size,origin,basisX,basisZ;
 uniform float elevation;
 uniform int surface;
 uniform bool shadowPass;
 out vec3 world,norm,albedo,lightClip;
 flat out float pick;
 vec3 rotateY(vec3 p){return vec3(yaw.x*p.x+yaw.y*p.z,p.y,-yaw.y*p.x+yaw.x*p.z);}
 void main(){
   vec3 local=position,n=normal;
   // Wheel centres and deck height match coach() in garden_house_kit.py.
   if(surface==11 && local.y<.168){
     vec2 axle=vec2(.089,sign(local.z)*.15);
     float r=finishId.w;
     mat2 roll=mat2(cos(r),sin(r),-sin(r),cos(r));
     local.yz=axle+roll*(local.yz-axle);n.yz=roll*n.yz;
   }
   world=placement.xyz+rotateY(local)*placement.w;
   norm=rotateY(n); albedo=color.rgb;pick=finishId.w;
   if(surface>=6&&finishId.x>=0.){
     float value=dot(albedo,vec3(.24,.64,.12));
     albedo=mix(albedo,finishId.rgb*(.32+value*1.33),.76*smoothstep(.026,.12,value));
   }
   vec3 sun=normalize(vec3(-.60,.82,-.34)), across=normalize(cross(vec3(0.,1.,0.),sun)), up=cross(sun,across);
   vec3 relative=world-vec3(11.,0.,11.);
   lightClip=vec3(dot(relative,across)/29.,dot(relative,up)/29.,-dot(relative,sun)/50.);
   vec2 pixel=origin+basisX*world.x+basisZ*world.z-vec2(0.,world.y*elevation);
   float side=length(vec2(basisX.y,basisZ.y));
   float depth=((basisX.y*world.x+basisZ.y*world.z)*elevation/side+world.y*side)/length(vec2(side,elevation));
   gl_Position=shadowPass?vec4(lightClip,1.):vec4(pixel.x*2./size.x-1.,1.-pixel.y*2./size.y,-depth/780.,1.);
 }`;
 const fragment=`#version 300 es
 precision highp float;
 precision highp int;
 in vec3 world,norm,albedo,lightClip;
 flat in float pick;
 uniform int surface;
 uniform bool shadowPass,picking;
 uniform sampler2D shadows;
 uniform sampler2D roomLight,footprints;
 uniform float lightLevel;
 uniform vec4 cut;
 out vec4 pixel;
 float hash(vec2 p){return fract(sin(dot(p,vec2(24.97,78.23)))*4375.1);}
 float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
 float shade(){
   vec3 p=lightClip*.5+.5;
   if(any(lessThan(p,vec3(.001)))||any(greaterThan(p,vec3(.999))))return 1.;
   float sum=0.;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     float d=texture(shadows,p.xy+vec2(x,y)/vec2(textureSize(shadows,0))).r;
     sum+=step(p.z-.00037,d);
   }
   return sum/9.;
 }
 void main(){
   if(shadowPass){pixel=vec4(1);return;}
   if(picking){int id=int(pick+.5);pixel=vec4(float(id&255),float((id>>8)&255),float(id>>16),255.)/255.;return;}
   if(dot(cut.zw,cut.zw)>.1&&dot(world.xz-cut.xy,cut.zw)<.105)discard;
   vec2 p=world.xz;
   vec3 N=normalize(norm),sun=normalize(vec3(-.60,.82,-.34));
   float shadow=shade(),lambert=max(dot(N,sun),0.);
   vec3 light=vec3(.52,.60,.64)+(.52+.13*max(N.y,0.))*vec3(1.17,1.04,.83)*lambert*mix(.15,1.,shadow);
   vec3 base=albedo;
   if(surface==0){
     float flake=noise2(p*17.),drift=noise2(p*.48+noise2(p*1.5));
     light=mix(vec3(.55,.65,.88),vec3(1.055,.979,.951),shadow*lambert*1.31);
     light*=.82+.18*max(0.,N.y);
     base*=.935+.065*drift+.032*flake;
     vec2 crystal=p*5.;
     float sparkle=(1.-smoothstep(.01,.14+fwidth(crystal.x)*.25,length(fract(crystal)-.5)))*step(.94,hash(floor(crystal)));
     base+=sparkle*.21;
     if(all(greaterThanEqual(p,vec2(-.5)))&&all(lessThan(p,vec2(23.5)))){
      vec2 cell=floor(p+.5);
      vec3 contact=texture(footprints,(cell+.5)/24.).rgb;
      float d=length(p-cell);
      base*=1.-contact.r*.37*(1.-smoothstep(.08,.49,d))-.16*contact.g;
     }
   }else if(surface==1){
     float curl=noise2(p*.82)+.55*noise2(p*1.87);
     vec2 local=vec2(p.x-.82*p.y,p.x*.47+p.y);
     float waves=noise2(local*vec2(2.1,6.2)+vec2(curl*1.5,curl*3.7));
     float glint=smoothstep(.71,.93,waves)*smoothstep(.38,.75,noise2(p*1.23));
     float shoal=smoothstep(.265,.52,albedo.g);
     float bankSparkle=shoal*smoothstep(.54,.86,waves);
     base=base*(.83+.17*noise2(p*.36)) + vec3(.033,.050,.047)*glint+vec3(.040,.052,.046)*bankSparkle;
     light=vec3(.92,1.04,1.06)*mix(.62,1.,shadow);
   }else if(surface==2){base*=.93+.14*noise2(p*8.+world.y*2.);}
   else if(surface==3){light+=vec3(.09,.11,.045)*max(0.,N.y);base*=.95+.08*noise2(p*9.+world.y);}
   else if(surface==4){base*=.92+.12*noise2(vec2((p.x+p.y)*12.,world.y*1.5));}
   if(surface==-1)light=vec3(1.6,1.48,1.24);
   if(surface==-2)light=mix(vec3(.58,.64,.92),vec3(1.08,.93,.89),.48+.33*N.y+.19*lambert);
   if(surface==5)light=mix(light,vec3(1),.30);
   if(surface>=6){
     float sky=.50+.28*N.y;
     light=vec3(.84,.88,.99)*sky+vec3(.75,.66,.52)*lambert*mix(.12,1.,shadow);
     light+=vec3(.15,.103,.071)*max(dot(N,normalize(vec3(1.,.12,.64))),0.);
     if(surface==7)base*=.88+.17*noise2(p*vec2(3.,67.)+.34*noise2(p*3.));
     if(surface==8)base*=.955+.082*noise2(vec2((p.x+p.y)*32.,world.y*38.));
     if(surface==9||surface==11)light+=.14*max(0.,N.y);
     if(surface==7||surface==10){
      light*=.88;
      if(abs(world.y-lightLevel)<.065){
       vec2 uv=vec2((p.x+p.y+1.)/48.,.5+(p.y-p.x)/48.);
       vec4 illumination=texture(roomLight,uv);
       light=mix(light,illumination.rgb*illumination.rgb,illumination.a*.90);
      }
     }
   }
   if(surface==13){
    if(base.g>.82&&base.b>.98&&base.r>.79){
     float roll=noise2(p*4.1+noise2(p*2.))+noise2(p*17.)*.21;
     base=mix(vec3(.79,.872,1.),vec3(1.,.972,.945),roll*.49);
     light=mix(vec3(.60,.72,.98),vec3(1.14,.99,.93),lambert*mix(.24,1.,shadow));
    }else if(abs(base.r-1.)<.004&&abs(base.g-.616)<.01&&abs(base.b-.091)<.01){
     light=vec3(1.25,1.32,2.15);
    }
   }
   if(surface==12&&base.b>base.r*1.33&&base.b>.18&&base.g>base.r*1.25){
     base=vec3(1.,.65,.24);light=vec3(1.5,1.19,1.29);
   }
   vec3 linear=base*light;
   pixel=vec4(mix(12.92*linear,1.055*pow(max(linear,0.),vec3(1./2.4))-.055,step(vec3(.0031308),linear)),1.);
 }`;

 function unpack(buffer){
  const v=new DataView(buffer);
  if(v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==buffer.byteLength)throw Error('Invalid garden model');
  const length=v.getUint32(12,true),doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,length)));
  const bytes=new Uint8Array(buffer,28+length);
  const bounds=doc.meshes.map(m=>{
   const pts=m.primitives.map(p=>doc.accessors[p.attributes.POSITION]);
   return {height:Math.max(...pts.map(p=>p.max[1])),width:Math.max(...pts.flatMap(p=>[p.max[0],p.max[2],-p.min[0],-p.min[2]]))};
  });
  const nodes=doc.nodes.filter(n=>Number.isInteger(n.mesh)).map(n=>{
   const [x,y,z]=n.translation||[0,0,0],q=n.rotation||[0,0,0,1],scale=n.scale?.[0]||1;
   const radius=n.extras?.clearance||0;
   return {x,y,z,scale,cos:1-2*q[1]*q[1],sin:2*q[3]*q[1],mesh:n.mesh,radius,
    height:bounds[n.mesh].height*scale,reach:bounds[n.mesh].width*scale,
    removable:radius>0&&x>=-6.5-radius&&x<=29.5+radius&&z>=-6.5-radius&&z<=29.5+radius};
  });
  return {doc,bytes,nodes};
 }
 async function read(url){
   if(url.startsWith('data:')){
    const raw=atob(url.slice(url.indexOf(',')+1)),bytes=new Uint8Array(raw.length);
    for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(i);
    return unpack(bytes.buffer);
   }else{
    const res=await fetch(url);
    if(!res.ok)throw Error('Garden HTTP '+res.status);
    const data=await res.arrayBuffer();
    if(new Uint8Array(data)[0]===31){
     const inflated=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
     return unpack(await new Response(inflated).arrayBuffer());
    }
    return unpack(data);
   }
 }
 async function load(redraw){
  if(started)return;
  started=true;
  try{
   scene=await read(GARDEN_SCENE);
   try{
    device=makeDevice(scene,redraw);
    if(device){
     read(LIVING_KIT).then(data=>{LivingModels.install(data);revision++;redraw()})
      .catch(e=>console.warn('Using illustrated residents',String(e)));
     revision++;redraw();
     kit=await read(HOUSE_KIT);
     device?.attach(kit);
    }
   }catch(e){device=null;console.warn('Using rendered garden',String(e))}
  }catch(e){console.warn('Using rendered landscape',String(e));modelFailed=true}
  revision++;redraw();
 }

 function makeDevice({doc,bytes},redraw){
  const surface=document.createElement('canvas');
  const gl=surface.getContext('webgl2',{alpha:true,antialias:true,depth:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});
  if(!gl)return null;
  // A software GPU can stall the building controls on tablets and remote desktops.
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  const gpuName=debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):'';
  const software=/swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(gpuName);
  surface.addEventListener('webglcontextlost',e=>{
   e.preventDefault();device=null;revision++;redraw();
  });
  surface.addEventListener('webglcontextrestored',()=>{
   try{device=makeDevice(scene,redraw);if(kit)device?.attach(kit)}catch(e){device=null}
   revision++;redraw();
  });
  function compile(type,source){
   const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;
  }
  const program=gl.createProgram();
  for(const [source,type] of [[vertex,gl.VERTEX_SHADER],[fragment,gl.FRAGMENT_SHADER]])gl.attachShader(program,compile(type,source));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const u={};
  for(const name of ['origin','basisX','basisZ','size','elevation','shadowPass','surface','shadows','picking','roomLight','lightLevel','footprints','cut'])u[name]=gl.getUniformLocation(program,name);
  function mapTexture(slot,uniform,filter){
   gl.activeTexture(gl.TEXTURE0+slot);const texture=gl.createTexture();
   gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(uniform,slot);
   for(const param of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,param,filter);
   for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
   gl.activeTexture(gl.TEXTURE0);
  }
  mapTexture(1,u.roomLight,gl.LINEAR);
  mapTexture(2,u.footprints,gl.NEAREST);
  const room=document.createElement('canvas');room.width=768;room.height=384;
  function illuminate(building){
   const data=new Uint8Array(24*24*4);
   if(building){
    for(const p of building.objects){
     if((p.level||1)!==1||p.x<0||p.z<0||p.x>=24||p.z>=24)continue;
     const i=(p.z*24+p.x)*4,layer=Studio.parts[p.kind].layer;
     if(layer==='object'||layer==='legacy')data[i]=255;
     if(layer==='floor')data[i+1]=255;
    }
    const level=building.lightLevel;
    gl.uniform1f(u.lightLevel,level?(level-1)*Construction.rise:-10);
    if(level){
     const r=room.getContext('2d');r.clearRect(0,0,room.width,room.height);
     building.bake(r);
     gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,room);
    }
   }
   gl.activeTexture(gl.TEXTURE2);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,24,24,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
   gl.activeTexture(gl.TEXTURE0);
  }
  const buffers=new Map();
  function bind(viewIndex,to){
   if(!buffers.has(viewIndex)){
    const view=doc.bufferViews[viewIndex],offset=view.byteOffset||0,buffer=gl.createBuffer();
    gl.bindBuffer(to,buffer);gl.bufferData(to,bytes.subarray(offset,offset+view.byteLength),gl.STATIC_DRAW);buffers.set(viewIndex,buffer);
   }else gl.bindBuffer(to,buffers.get(viewIndex));
  }
  const meshes=doc.meshes.map(m=>{
   const instances=gl.createBuffer();
   let radius=0,minY=0,maxY=0;
   const primitives=m.primitives.map(p=>{
    const bounds=doc.accessors[p.attributes.POSITION];
    radius=Math.max(radius,Math.hypot(Math.max(-bounds.min[0],bounds.max[0]),Math.max(-bounds.min[2],bounds.max[2])));
    minY=Math.min(minY,bounds.min[1]);maxY=Math.max(maxY,bounds.max[1]);
    const vao=gl.createVertexArray();gl.bindVertexArray(vao);
    for(const [slot,key,size] of [[0,'POSITION',3],[1,'NORMAL',3],[2,'COLOR_0',4]]){
     const a=doc.accessors[p.attributes[key]];bind(a.bufferView,gl.ARRAY_BUFFER);
     gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,size,a.componentType,!!a.normalized,doc.bufferViews[a.bufferView].byteStride||0,a.byteOffset||0);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,instances);
    for(const [slot,size,offset] of [[3,4,0],[4,2,16]]){
     gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,size,gl.FLOAT,false,24,offset);gl.vertexAttribDivisor(slot,1);
    }
    const a=doc.accessors[p.indices];bind(a.bufferView,gl.ELEMENT_ARRAY_BUFFER);
    return {vao,count:a.count,type:a.componentType,offset:a.byteOffset||0,kind:types[doc.materials[p.material].extras.surface]??0};
   });
   return {instances,primitives,radius,minY,maxY,count:0,visible:null};
  });
  gl.bindVertexArray(null);
  const depth=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,depth);
  const side=software?1024:2048;
  gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,side,side);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Shadow map unavailable');
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
  const house=document.createElement('canvas'),ink=house.getContext('2d');
  let uploaded='',builder=null,active=false,projection=null;
  // A single, non-multisampled pixel under the pointer, using exactly the
  // same geometry and depth test as the colour pass, even on a HiDPI screen.
  const idBuffer=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,idBuffer);
  for(const [format,slot] of [[gl.RGBA8,gl.COLOR_ATTACHMENT0],[gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){
   const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);
   gl.renderbufferStorage(gl.RENDERBUFFER,format,1,1);
   gl.framebufferRenderbuffer(gl.FRAMEBUFFER,slot,gl.RENDERBUFFER,r);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  function hit(x,y){
   if(!active||!projection)return null;
   const {pw,ph,w,h}=projection,id=new Uint8Array(4);
   gl.bindFramebuffer(gl.FRAMEBUFFER,idBuffer);
   gl.viewport(-Math.floor(x*pw/w),Math.floor(y*ph/h)+1-ph,pw,ph);
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform1i(u.picking,1);gl.disable(gl.DITHER);builder.draw(u.surface);
   gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,id);
   gl.enable(gl.DITHER);gl.uniform1i(u.picking,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
   gl.viewport(0,0,pw,ph);gl.bindVertexArray(null);
   return builder.ref(id[0]+id[1]*256+id[2]*65536)||null;
  }
  function paintMeshes(shadow){
   for(const m of meshes){
    if(!m.count)continue;
    for(const p of m.primitives){
     if(shadow&&p.kind===types.Water)continue;
     gl.bindVertexArray(p.vao);gl.uniform1i(u.surface,p.kind);gl.drawElementsInstanced(gl.TRIANGLES,p.count,p.type,p.offset,m.count);
    }
   }
  }
  function draw(c,w,h,pw,ph,origin,dx,dz,tw,elevation,building){
   if(surface.width!==pw||surface.height!==ph){surface.width=pw;surface.height=ph}
   projection={w,h,pw,ph,origin,dx,dz,tw,elevation};
   active=!!(building&&builder);
   if(active)builder.update(building);
   const version=layoutVersion+'/'+(active?builder.version:'off');
   gl.useProgram(program);
   if(uploaded!==version){
    illuminate(active?building:null);
    for(let i=0;i<meshes.length;i++){
     const m=meshes[i],data=groups[i];m.count=data.length/6;m.visible=null;
     gl.bindBuffer(gl.ARRAY_BUFFER,m.instances);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);
    }
    gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,side,side);
    gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(u.shadowPass,1);paintMeshes(true);
    if(active)builder.draw(u.surface);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    uploaded=version;
   }
   gl.viewport(0,0,pw,ph);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.bindTexture(gl.TEXTURE_2D,depth);gl.uniform1i(u.shadows,0);gl.uniform1i(u.shadowPass,0);
   gl.uniform2f(u.origin,origin.x,origin.y);gl.uniform2f(u.basisX,dx.x,dx.y);gl.uniform2f(u.basisZ,dz.x,dz.y);
   gl.uniform2f(u.size,w,h);gl.uniform1f(u.elevation,elevation);
   // Reuse the all-world shadow. Only send nearby plants through the camera pass.
   for(let i=0;i<meshes.length;i++){
    const m=meshes[i],data=groups[i];
    if(m.radius>8)continue;
    const visible=[];
    for(let j=0;j<data.length;j+=6){
     const x=data[j],y=data[j+1],z=data[j+2],scale=data[j+3];
     const px=origin.x+dx.x*x+dz.x*z,py=origin.y+dx.y*x+dz.y*z-elevation*y;
     const reach=tw*scale*m.radius/Math.SQRT2;
     if(px+reach>=-1&&px-reach<=w+1&&py+reach-elevation*scale*m.minY>=-1&&py-reach-elevation*scale*m.maxY<=h+1)visible.push(j);
    }
    const key=visible.join(',');
    if(m.visible!==key){
     const values=new Float32Array(visible.length*6);
     for(let slot=0;slot<visible.length;slot++)for(let k=0;k<6;k++)values[slot*6+k]=data[visible[slot]+k];
     gl.bindBuffer(gl.ARRAY_BUFFER,m.instances);gl.bufferData(gl.ARRAY_BUFFER,values,gl.DYNAMIC_DRAW);
     m.visible=key;m.count=visible.length;
    }
   }
   paintMeshes(false);gl.bindVertexArray(null);
   c.drawImage(surface,0,0,w,h);
   if(active){
    // Keep the terrain depth intact. Only split the colour targets to allow
    // the editing grid and touch hints to appear underneath the structure.
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);builder.draw(u.surface);
    if(house.width!==pw||house.height!==ph){house.width=pw;house.height=ph}
    ink.globalCompositeOperation='copy';ink.drawImage(surface,0,0);
    gl.bindVertexArray(null);
   }
  }
  let rig=null;
  function hasRig(){return !!(active&&(rig||(rig=LivingModels.attach(gl))))}
  function train(ctx,cars,figures=[]){
   surface.liveFrame=null;
   if(!active||!cars?.length&&!figures.length)return;
   const {w,h,pw,ph,origin,dx,dz,tw}=projection;
   const points=[...cars,...figures.map(p=>p.type==='kid'?LivingRig.pose(p):p)];
   for(const f of figures)if(f.ball)points.push(f.ball);
   const xs=points.map(p=>origin.x+dx.x*p.x+dz.x*p.z),ys=points.map(p=>origin.y+dx.y*p.x+dz.y*p.z-projection.elevation*(p.base||0));
   const x=Math.max(0,Math.floor((Math.min(...xs)-tw*.62)*pw/w)),y=Math.max(0,Math.floor((Math.min(...ys)-tw*1.21)*ph/h));
   const sw=Math.min(pw,Math.ceil((Math.max(...xs)+tw*.62)*pw/w))-x,sh=Math.min(ph,Math.ceil((Math.max(...ys)+tw*.59)*ph/h))-y;
   if(sw<=0||sh<=0)return;
   // Restore depth only under moving vehicles, actors and toys. The rest of the map
   // never needs a new shadow or camera pass just because a wheel moved.
   gl.enable(gl.SCISSOR_TEST);gl.scissor(x,ph-y-sh,sw,sh);
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.colorMask(false,false,false,false);builder.draw(u.surface);
   gl.colorMask(true,true,true,true);builder.train(u.surface,cars);
   if(figures.length&&hasRig()){
    surface.liveFrame=rig(figures,projection);
    gl.useProgram(program);
   }
   gl.disable(gl.SCISSOR_TEST);gl.bindVertexArray(null);
   ctx.drawImage(surface,x,y,sw,sh,x*w/pw,y*h/ph,sw*w/pw,sh*h/ph);
  }
  function foreground(ctx,pos,at){
   const {w,h,pw,ph,dx,dz,tw}=projection;
   const x=Math.max(0,Math.floor((at.x-tw*.45)*pw/w)),y=Math.max(0,Math.floor((at.y-tw*.91)*ph/h));
   const sw=Math.min(pw,Math.ceil((at.x+tw*.45)*pw/w))-x,sh=Math.min(ph,Math.ceil((at.y+tw*.16)*ph/h))-y;
   if(sw<=0||sh<=0)return;
   const norm=Math.hypot(dx.y,dz.y);
   gl.enable(gl.SCISSOR_TEST);gl.scissor(x,ph-y-sh,sw,sh);
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform4f(u.cut,pos.x,pos.z,dx.y/norm,dz.y/norm);
   builder.draw(u.surface,true);
   gl.uniform4f(u.cut,0,0,0,0);gl.disable(gl.SCISSOR_TEST);gl.bindVertexArray(null);
   ctx.drawImage(surface,x,y,sw,sh,x*w/pw,y*h/ph,sw*w/pw,sh*h/ph);
  }
  return {draw,hit,train,house,foreground,hasRig,attach(data){builder=Construction.build(data,gl)},get ready(){return !!builder},get count(){return builder?.count||0}};
 }

 // The initial 12-cell clearing has a permanent origin. Its far sides extend as
 // the player explores the map. Changing the frame never rescales the house.
 function layout(lot,preview,dx,dz,tw,elevation,span){
  if(!scene)return;
  const ax=dx.x/tw,az=dz.x/tw,bx=dx.y/tw,bz=dz.y/tw,up=elevation/tw;
  const cells=new Set(),rails=new Set();
  for(const p of preview?[...lot,preview]:lot){
   const k=p.x+24*p.z;
   cells.add(k);
   if(p.kind==='rail-straight'||p.kind==='rail-curve')rails.add(k);
  }
  const key=[span,ax,az,bx,bz,up].map(v=>v.toFixed(5)).join('/')+'|'+[...cells]+'|'+[...rails];
  if(key===lastLayout)return;
  lastLayout=key;
  // Flood only the unoccupied exterior. A tiny railway loop must keep its
  // centre clear even when it contains no placed piece. Never remove user art.
  if(rails.size>=4){
   const free=new Set(),queue=[];
   function visit(x,z){
    if(x<0||z<0||x>=24||z>=24)return;
    const k=x+24*z;if(rails.has(k)||free.has(k))return;free.add(k);queue.push(k);
   }
   for(let i=0;i<24;i++){visit(i,0);visit(i,23);visit(0,i);visit(23,i)}
   for(let i=0;i<queue.length;i++){
    const x=queue[i]%24,z=Math.floor(queue[i]/24);
    visit(x+1,z);visit(x-1,z);visit(x,z+1);visit(x,z-1);
   }
   for(let k=0;k<576;k++)if(!free.has(k))cells.add(k);
  }
  const footprints=[...cells].map(k=>{
   const x=k%24,z=Math.floor(k/24);
   return {x,z,u:x*ax+z*az,v:x*bx+z*bz,rail:rails.has(k)};
  });
  const hidden=[],ratio=(span+3.18)/15.18,mid=(span-1)*.5;
  const nodes=span===12?scene.nodes:scene.nodes.map(n=>{
   const fixed=n.removable;
   return {...n,x:mid+(n.x-5.5)*ratio,z:mid+(n.z-5.5)*ratio,
     y:fixed?n.y:n.y*ratio,scale:fixed?n.scale:n.scale*ratio};
  });
  const du=(Math.abs(ax)+Math.abs(az))*.5,dv=(Math.abs(bx)+Math.abs(bz))*.5;
  const altitude=Math.hypot(bx,bz);
  for(const node of nodes){
   if(!node.removable)continue;
   const {x,z,y,reach,radius,height}=node,u=x*ax+z*az,v=x*bx+z*bz;
   const rad=Math.max(radius,reach*1.06);
   if(footprints.some(p=>{
    const pad=p.rail?.17:.045;
    if(Math.hypot(Math.max(0,Math.abs(x-p.x)-.5),Math.max(0,Math.abs(z-p.z)-.5))<rad+pad)return true;
    if(Math.abs(u-p.u)>du+rad*.78+pad)return false;
    // Ground contacts behind a cell cannot mask it. Test the whole height
    // of foreground crowns, not only the cell that contains the trunk.
    return v+altitude*rad>=p.v-dv-pad&&v-altitude*rad-up*(height+y)<=p.v+dv+pad;
   }))hidden.push(node);
  }
  const signature=span+'|'+hidden.map(n=>n.x+','+n.z).join('/');
  if(groups.length&&signature===layout.signature)return;
  layout.signature=signature;layoutVersion++;
  const skip=new Set(hidden);
  groups=scene.doc.meshes.map(()=>[]);portable=[];hiddenCount=hidden.length;
  for(const node of nodes){
   if(skip.has(node))continue;
   const {x,y,z,scale,cos,sin,mesh}=node;
   if(node.removable)portable.push(node);
   groups[mesh].push(x,y,z,scale,cos,sin);
  }
 }

 let renderTarget=null;
 function draw({back,w,h,pw,ph,tw,point,lot,preview,turn,imageFor,frame,building,extent=12,elevation=tw*isoHeight}){
  if(!started)load(frame);
  const o=point(0,0,1),ex=point(1,0,1),ez=point(0,1,1);
  const dx={x:ex.x-o.x,y:ex.y-o.y},dz={x:ez.x-o.x,y:ez.y-o.y};
  let span=extent;
  for(const p of lot)span=Math.max(span,p.x+1,p.z+1);
  if(preview)span=Math.max(span,preview.x+1,preview.z+1);
  span=Math.min(24,Math.max(12,span));
  layout(lot,preview,dx,dz,tw,elevation,span);
  back.dataset.skySpan=String(span);
  const sky=imageFor(ART['winter-clouds']);
  const use=!!(device?.ready&&building);
  if(use&&building.groundLift)o.y+=building.groundLift;
  let plate=null,thumbs=[];
  if(!device){
   plate=imageFor(ART['landscape-winter-'+turn]);
   if(scene)thumbs=scene.doc.meshes.map(m=>imageFor(ART['landscape-winter-'+m.name.toLowerCase().replaceAll(' ','-')]));
  }
  const key=[pw,ph,o.x,o.y,dx.x,dx.y,dz.x,dz.y,tw,turn,span,sky?.ready,revision,layoutVersion,plate?.ready,thumbs.filter(v=>v?.ready).length,use?building.key:''].join('/');
  if(lastPaint===key&&renderTarget===back)return use?device:null;
  lastPaint=key;renderTarget=back;
  if(back.width!==pw||back.height!==ph){back.width=pw;back.height=ph}
  const c=back.getContext('2d');c.setTransform(pw/w,0,0,ph/h,0,0);
  c.fillStyle='#a7bce6';c.fillRect(0,0,w,h);
  if(sky?.ready){
   const im=sky.image,scale=Math.max(w/im.naturalWidth,h/im.naturalHeight)*1.09;
   const sw=im.naturalWidth*scale,sh=im.naturalHeight*scale,at=point(5.5,5.5,1);
   const parallax=(x,u)=>Math.tanh(x/u)*u*.04;
   c.drawImage(im,(w-sw)/2+parallax(at.x-w/2,w),(h-sh)/2+parallax(at.y-h/2,h),sw,sh);
  }
  if(device){device.draw(c,w,h,pw,ph,o,dx,dz,tw,elevation,use?building:null)}
  else{
   if(plate?.ready){
    const im=plate.image,mid=point((span-1)/2,(span-1)/2,1),width=43*(span+3.18)/15.18*tw/Math.SQRT2,height=width*im.naturalHeight/im.naturalWidth;
    c.drawImage(im,mid.x-width/2,mid.y-height/2,width,height);
    const near=portable.map(n=>({n,p:point(n.x,n.z,1)})).sort((a,b)=>a.p.y-b.p.y);
    for(const {n,p} of near){
     const im=thumbs[n.mesh];if(!im?.ready)continue;
     const unit=tw*n.scale/Math.SQRT2,sz=5.35*unit,ground=p.y-tw*n.y*isoHeight;
     const x=p.x-sz*.5,y=ground-sz*.5-1.85*unit*Math.sqrt(.75);
     if(x>w||x+sz<0||y>h||y+sz<0)continue;
     if(n.radius>.65){
      const a=tw*n.radius*.52,b=a*.31;
      c.fillStyle='rgba(43,69,62,.15)';c.beginPath();c.ellipse(p.x+a*.3,ground+b*.27,a,b,.11,0,Math.PI*2);c.fill();
     }
     c.drawImage(im.image,x,y,sz,sz);
    }
   }
  }
  back.dataset.landscapeRenderer=device?'webgl2':plate?.ready?'blender-cycles':'loading';
  back.dataset.landscapeReady=String(!!device||(!!plate?.ready&&(modelFailed||(!!scene&&portable.every(n=>thumbs[n.mesh]?.ready)))));
  back.dataset.hiddenPlants=String(hiddenCount);
  back.dataset.houseRenderer=use?'mesh':device&&!device.ready?'loading':'illustrated';
  back.dataset.meshParts=String(use?device.count:0);
  return use?device:null;
 }
 return {draw,read,get ready(){return !!device?.ready}};
})();
