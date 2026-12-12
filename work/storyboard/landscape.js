// Blender glTF plus an orthographic Cycles rendering for devices without WebGL2.
// The editor supplies its projection so a world unit always remains one building cell.
const GardenLandscape=(()=>{
 const types={Meadow:0,Water:1,Rock:2,Foliage:3,Wood:4,Flowers:5};
 const isoHeight=Math.sqrt(3/8);
 let scene,device,started=false,modelFailed=false,revision=0,lastPaint='';
 let previousLot=null,previousPreview='',layoutVersion=0,groups=[],portable=[],hiddenCount=0;
 const vertex=`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 layout(location=1) in vec3 normal;
 layout(location=2) in vec4 color;
 layout(location=3) in vec4 placement;
 layout(location=4) in vec2 yaw;
 uniform vec2 size,origin,basisX,basisZ;
 uniform float elevation;
 uniform bool shadowPass;
 out vec3 world,norm,albedo,lightClip;
 vec3 rotateY(vec3 p){return vec3(yaw.x*p.x+yaw.y*p.z,p.y,-yaw.y*p.x+yaw.x*p.z);}
 void main(){
   world=placement.xyz+rotateY(position)*placement.w;
   norm=rotateY(normal); albedo=color.rgb;
   vec3 sun=normalize(vec3(-.60,.82,-.34)), across=normalize(cross(vec3(0.,1.,0.),sun)), up=cross(sun,across);
   vec3 relative=world-vec3(11.,0.,11.);
   lightClip=vec3(dot(relative,across)/29.,dot(relative,up)/29.,-dot(relative,sun)/50.);
   vec2 pixel=origin+basisX*world.x+basisZ*world.z-vec2(0.,world.y*elevation);
   float depth=(basisX.y*world.x+basisZ.y*world.z)*1.5/elevation+world.y*.5;
   gl_Position=shadowPass?vec4(lightClip,1.):vec4(pixel.x*2./size.x-1.,1.-pixel.y*2./size.y,-depth/820.,1.);
 }`;
 const fragment=`#version 300 es
 precision highp float;
 in vec3 world,norm,albedo,lightClip;
 uniform int surface;
 uniform bool shadowPass;
 uniform sampler2D shadows;
 out vec4 pixel;
 float hash(vec2 p){return fract(sin(dot(p,vec2(24.97,78.23)))*4375.1);}
 float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
 float shade(){
   vec3 p=lightClip*.5+.5;
   if(any(lessThan(p,vec3(.001)))||any(greaterThan(p,vec3(.999))))return 1.;
   float sum=0.;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     float d=texture(shadows,p.xy+vec2(x,y)*.00105).r;
     sum+=step(p.z-.00085,d);
   }
   return sum/9.;
 }
 void main(){
   if(shadowPass){pixel=vec4(1);return;}
   vec2 p=world.xz;
   vec3 N=normalize(norm),sun=normalize(vec3(-.60,.82,-.34));
   float shadow=shade(),lambert=max(dot(N,sun),0.);
   vec3 light=vec3(.52,.60,.64)+(.52+.13*max(N.y,0.))*vec3(1.17,1.04,.83)*lambert*mix(.15,1.,shadow);
   vec3 base=albedo;
   if(surface==0){
     float broad=noise2(p*.91),grain=noise2(p*12.);
     base*=.88+.17*broad+.066*grain;
     // Small alternating grass tufts and grit follow the soil in world units.
     vec2 turf=p*9.;vec2 f=fract(turf)-.5;float seed=hash(floor(turf));
     float blade=1.-smoothstep(.018,.14+fwidth(turf.x)*.5,abs(f.x+f.y*.55));
     base*=1.-.14*blade*smoothstep(.38,.97,seed)*step(abs(f.y),.24);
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
   if(surface==5)light=mix(light,vec3(1),.30);
   vec3 linear=base*light;
   pixel=vec4(mix(12.92*linear,1.055*pow(max(linear,0.),vec3(1./2.4))-.055,step(vec3(.0031308),linear)),1.);
 }`;

 function unpack(buffer){
  const v=new DataView(buffer);
  if(v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==buffer.byteLength)throw Error('Invalid garden model');
  const length=v.getUint32(12,true),doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,length)));
  const bytes=new Uint8Array(buffer,28+length);
  const nodes=doc.nodes.filter(n=>Number.isInteger(n.mesh)).map(n=>{
   const [x,y,z]=n.translation||[0,0,0],q=n.rotation||[0,0,0,1],scale=n.scale?.[0]||1;
   const radius=n.extras?.clearance||0;
   return {x,y,z,scale,cos:1-2*q[1]*q[1],sin:2*q[3]*q[1],mesh:n.mesh,radius,
    removable:radius>0&&x>=-.5-radius&&x<=23.5+radius&&z>=-.5-radius&&z<=23.5+radius};
  });
  return {doc,bytes,nodes};
 }
 async function load(redraw){
  if(started)return;
  started=true;
  try{
   let buffer;
   if(GARDEN_SCENE.startsWith('data:')){
    const raw=atob(GARDEN_SCENE.slice(GARDEN_SCENE.indexOf(',')+1)),bytes=new Uint8Array(raw.length);
    for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(i);
    buffer=bytes.buffer;
   }else{
    const res=await fetch(GARDEN_SCENE);
    if(!res.ok)throw Error('Garden HTTP '+res.status);
    buffer=await res.arrayBuffer();
   }
   scene=unpack(buffer);
   try{device=makeDevice(scene,redraw)}catch(e){console.warn('Using rendered garden',String(e))}
  }catch(e){console.warn('Using rendered landscape',String(e));modelFailed=true}
  revision++;redraw();
 }

 function makeDevice({doc,bytes},redraw){
  const surface=document.createElement('canvas');
  const gl=surface.getContext('webgl2',{alpha:false,antialias:true,depth:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
  if(!gl)return null;
  // A software GPU can stall the building controls on tablets and remote desktops.
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  const gpuName=debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):'';
  if(/swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(gpuName)){
   gl.getExtension('WEBGL_lose_context')?.loseContext();return null;
  }
  surface.addEventListener('webglcontextlost',e=>{
   e.preventDefault();device=null;revision++;redraw();
  });
  surface.addEventListener('webglcontextrestored',()=>{
   try{device=makeDevice(scene,redraw)}catch(e){device=null}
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
  for(const name of ['origin','basisX','basisZ','size','elevation','shadowPass','surface','shadows'])u[name]=gl.getUniformLocation(program,name);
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
  gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,1024,1024);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Shadow map unavailable');
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
  let uploaded=-1;
  function paintMeshes(shadow){
   for(const m of meshes){
    if(!m.count)continue;
    for(const p of m.primitives){
     if(shadow&&p.kind===types.Water)continue;
     gl.bindVertexArray(p.vao);gl.uniform1i(u.surface,p.kind);gl.drawElementsInstanced(gl.TRIANGLES,p.count,p.type,p.offset,m.count);
    }
   }
  }
  function draw(c,w,h,pw,ph,origin,dx,dz,tw){
   if(surface.width!==pw||surface.height!==ph){surface.width=pw;surface.height=ph}
   gl.useProgram(program);
   if(uploaded!==layoutVersion){
    for(let i=0;i<meshes.length;i++){
     const m=meshes[i],data=groups[i];m.count=data.length/6;m.visible=null;
     gl.bindBuffer(gl.ARRAY_BUFFER,m.instances);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);
    }
    gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,1024,1024);
    gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(u.shadowPass,1);paintMeshes(true);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    uploaded=layoutVersion;
   }
   gl.viewport(0,0,pw,ph);gl.clearColor(.32,.55,.57,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.bindTexture(gl.TEXTURE_2D,depth);gl.uniform1i(u.shadows,0);gl.uniform1i(u.shadowPass,0);
   gl.uniform2f(u.origin,origin.x,origin.y);gl.uniform2f(u.basisX,dx.x,dx.y);gl.uniform2f(u.basisZ,dz.x,dz.y);
   gl.uniform2f(u.size,w,h);gl.uniform1f(u.elevation,tw*isoHeight);
   // Reuse the all-world shadow. Only send nearby plants through the camera pass.
   for(let i=0;i<meshes.length;i++){
    const m=meshes[i],data=groups[i];
    if(m.radius>8)continue;
    const visible=[];
    for(let j=0;j<data.length;j+=6){
     const x=data[j],y=data[j+1],z=data[j+2],scale=data[j+3];
     const px=origin.x+dx.x*x+dz.x*z,py=origin.y+dx.y*x+dz.y*z-tw*isoHeight*y;
     const reach=tw*scale*m.radius/Math.SQRT2;
     if(px+reach>=-1&&px-reach<=w+1&&py+reach*.5-tw*isoHeight*scale*m.minY>=-1&&py-reach*.5-tw*isoHeight*scale*m.maxY<=h+1)visible.push(j);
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
  }
  return {draw};
 }

 function layout(lot,preview){
  const pk=preview&&((preview.level||1)===1)?preview.x+','+preview.z:'';
  if(!scene||(lot===previousLot&&pk===previousPreview))return;
  previousLot=lot;previousPreview=pk;layoutVersion++;
  const cells=new Set();
  for(const p of lot)if((p.level||1)===1)cells.add(p.x+','+p.z);
  if(pk)cells.add(pk);
  groups=scene.doc.meshes.map(()=>[]);portable=[];hiddenCount=0;
  for(const node of scene.nodes){
   const {x,y,z,scale,cos,sin,mesh,radius}=node;
   if(node.removable){
    let covered=false;
    for(let i=Math.max(0,Math.ceil(x-radius-.5));i<=Math.min(23,Math.floor(x+radius+.5))&&!covered;i++){
     for(let j=Math.max(0,Math.ceil(z-radius-.5));j<=Math.min(23,Math.floor(z+radius+.5));j++){
      if(cells.has(i+','+j)&&Math.hypot(Math.max(0,Math.abs(i-x)-.5),Math.max(0,Math.abs(j-z)-.5))<=radius){covered=true;break}
     }
    }
    if(covered){hiddenCount++;continue}
    portable.push(node);
   }
   groups[mesh].push(x,y,z,scale,cos,sin);
  }
 }

 function draw({back,w,h,pw,ph,tw,point,lot,preview,turn,imageFor,frame}){
  if(!started)load(frame);
  layout(lot,preview);
  const o=point(0,0,1),ex=point(1,0,1),ez=point(0,1,1);
  const dx={x:ex.x-o.x,y:ex.y-o.y},dz={x:ez.x-o.x,y:ez.y-o.y};
  let plate=null,thumbs=[];
  if(!device){
   plate=imageFor(ART['landscape-valley-'+turn]);
   if(scene)thumbs=scene.doc.meshes.map(m=>imageFor(ART['landscape-'+m.name.toLowerCase().replaceAll(' ','-')]));
  }
  const key=[pw,ph,o.x,o.y,tw,turn,revision,layoutVersion,plate?.ready,thumbs.filter(v=>v?.ready).length].join('/');
  if(lastPaint===key)return;lastPaint=key;
  if(back.width!==pw||back.height!==ph){back.width=pw;back.height=ph}
  const c=back.getContext('2d');c.setTransform(pw/w,0,0,ph/h,0,0);
  if(device){device.draw(c,w,h,pw,ph,o,dx,dz,tw)}
  else{
   c.fillStyle=plate?.ready?'#69989a':'#a9bd78';c.fillRect(0,0,w,h);
   if(plate?.ready){
    const im=plate.image,mid=point(11.5,11.5,1),width=62*tw/Math.SQRT2,height=width*im.naturalHeight/im.naturalWidth;
    const l=mid.x-width/2,t=mid.y-height/2,r=l+width,b=t+height;
    const iw=im.naturalWidth,ih=im.naturalHeight;
    // At the widest camera setting, carry the distant water to every screen edge.
    if(l>0)c.drawImage(im,0,0,1,ih,0,t,l+1,height);
    if(r<w)c.drawImage(im,iw-1,0,1,ih,r-1,t,w-r+1,height);
    if(t>0)c.drawImage(im,0,0,iw,1,l,0,width,t+1);
    if(b<h)c.drawImage(im,0,ih-1,iw,1,l,b-1,width,h-b+1);
    for(const [left,top,cw,ch,sx,sy] of [[0,0,l,t,0,0],[r,0,w-r,t,iw-1,0],[0,b,l,h-b,0,ih-1],[r,b,w-r,h-b,iw-1,ih-1]]){
     if(cw>0&&ch>0)c.drawImage(im,sx,sy,1,1,left,top,cw,ch);
    }
    c.drawImage(im,l,t,width,height);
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
 }
 return {draw};
})();
