// The same geometry is used in the editor, in the free camera and for picking.
// Library models and generated pieces share the same Y-up, one-cell coordinate system.
const Construction=(()=>{
 const rise=.435/Math.sqrt(3/8),quarter=Math.PI/2;
 const edges=[[0,-.5],[.5,0],[0,.5],[-.5,0]];
 const substitute={'legacy-house':'house-roof','legacy-walls':'house-walls','legacy-floor':'house-floor'};
 const linear=c=>{
  const n=parseInt(c.slice(1),16);
  const channels=c.startsWith('rgb(')?c.slice(4,-1).split(',').map(Number):[16,8,0].map(k=>(n>>k)&255);
  return channels.map(channel=>{const v=channel/255;return v<.04045?v/12.92:((v+.055)/1.055)**2.4});
 };
 const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
 const sub=(a,b)=>a.map((v,i)=>v-b[i]);
 const unit=a=>{const m=Math.hypot(...a)||1;return a.map(v=>v/m)};
 const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(Math.PI*2*i/n,i));
 function shape(){
  const pos=[],nor=[],col=[],idx=[];
  function face(v,c){
   if(v.length<3)return;
   let normal=[0,0,0];
   for(let j=1;j<v.length-1;j++){
    normal=cross(sub(v[j],v[0]),sub(v[j+1],v[0]));
    if(Math.hypot(...normal)>1e-10)break;
   }
   if(Math.hypot(...normal)<1e-10)return;
   normal=unit(normal);
   const a=pos.length/3,paint=linear(c).map(v=>Math.round(v*255));
   for(const p of v){pos.push(...p);nor.push(...normal);col.push(...paint,255)}
   for(let i=1;i<v.length-1;i++)idx.push(a,a+i,a+i+1);
  }
  function rings(base,top,c){
   face(base.slice().reverse(),c);face(top,c);
   base.forEach((p,i)=>{const j=(i+1)%base.length;face([p,base[j],top[j],top[i]],c)});
  }
  function finish(){
   return {pos:new Float32Array(pos),nor:new Float32Array(nor),col:new Uint8Array(col),
      idx:pos.length/3<65536?new Uint16Array(idx):new Uint32Array(idx)};
  }
  return {face,rings,finish};
 }
 // Catalogue drawing functions emit actual solids before their old SVG projection.
 function catalogue(item){
  const g=shape(),edge=item.layer==='edge',green=item.id.startsWith('green-');
  const f=edge?46:green?61:68;
  const coord=([x,y,z])=>edge?[x/f,z/60,-y/f]:[-y/f,z/f,x/f];
  const face=(v,c)=>g.face(v.map(coord).reverse(),c);
  function shell(a,b,c){g.rings(a.map(coord).reverse(),b.map(coord).reverse(),c)}
  function solid(base,z,h,c,taper=1,dx=0,dy=0){
   const x=base.reduce((a,p)=>a+p[0],0)/base.length,y=base.reduce((a,p)=>a+p[1],0)/base.length;
   shell(base.map(p=>[...p,z]),base.map(([a,b])=>[x+(a-x)*taper+dx,y+(b-y)*taper+dy,z+h]),c);
  }
  function box(x,y,z,w,d,h,c){solid([[x-w/2,y-d/2],[x+w/2,y-d/2],[x+w/2,y+d/2],[x-w/2,y+d/2]],z,h,c)}
  function cyl(x,y,z,r,h,c,n=12,taper=1){solid(loop(n,a=>[x+Math.cos(a)*r,y+Math.sin(a)*r]),z,h,c,taper)}
  function rod(a,b,w,c){
   const d=unit(sub(b,a)),s=unit(cross(d,Math.abs(d[2])>.95?[1,0,0]:[0,0,1])),t=cross(d,s);
   const ring=p=>loop(6,u=>p.map((k,i)=>k+.5*w*(s[i]*Math.cos(u)+t[i]*Math.sin(u))));
   shell(ring(a),ring(b),c);
  }
  function ball(x,y,z,rx,ry,c,kind){
   const ring=(h,r)=>loop(7,a=>[x+r*rx*Math.cos(a),y+r*rx*Math.sin(a),z+h*ry]);
   let lo=ring(-.94,.23);
   for(const [h,r] of [[-.46,.88],[.16,1],[.74,.66],[kind==='pear'?1.36:1,.17]]){
    const hi=ring(h,r);
    lo.forEach((v,i)=>face([v,lo[(i+1)%7],hi[(i+1)%7],hi[i]],c));lo=hi;
   }
   face(lo,c);
  }
  function mark(x,y,z,r,c,n=5){
   solid(loop(n*2,(a,i)=>[x+r*Math.cos(a)*(i%2?.55:1),y+r*Math.sin(a)*(i%2?.55:1)]),z,.49,c);
  }
  item.model({box,cyl,solid,rod,ball,face,mark});
  const a=g.finish(),p=a.pos;
  let min=Infinity,max=-Infinity,reach=0;
  for(let i=0;i<p.length;i+=3){min=Math.min(min,p[i+1]);max=Math.max(max,p[i+1]);reach=Math.max(reach,Math.abs(p[i]),Math.abs(p[i+2]))}
  const fit=Math.min(1,(edge?.53:.475)/reach,item.groundOnly?1:.646/(max-min));
  for(let i=0;i<p.length;i+=3){p[i]*=fit;p[i+1]=(p[i+1]-min)*fit;p[i+2]*=fit}
  return a;
 }
 function post(){
  const g=shape();
  for(const [y,h,w,c] of [[-.03,.08,.063,'#a07254'],[.03,.62,.041,'#d0a06b'],[.61,.06,.06,'#855838']]){
   const ring=y=>[[-w,y,-w],[-w,y,w],[w,y,w],[w,y,-w]];
   g.rings(ring(y),ring(y+h),c);
  }
  return g.finish();
 }
 // Each panel keeps its owner ID, even where many panels form a continuous roof.
 function roof(group,u,t){
  const g=shape(),pal=group.palette;
  const w=group.alongX?group.w:group.h,h=group.alongX?group.h:group.w;
  const mid=h/2,l=u===0?-.047:u,r=u===w-1?w+.047:u+1;
  const first=t===0?-.068:t,last=t===h-1?h+.068:t+1;
  const pt=(x,z,y)=>{
   const a=x-u-.5,b=z-t-.5;return group.alongX?[a,y,b]:[b,y,a];
  };
  const at=(x,z,d=0)=>pt(x,z,.72+Math.min(1.28,.18+.28*h)*(1-Math.abs(z-mid)/(mid+.068))+d);
  function sheet(x0,x1,z0,z1,d,c,thick){
   const panel=y=>{
    const pts=[at(x0,z0,y),at(x0,z1,y),at(x1,z1,y),at(x1,z0,y)];
    return group.alongX?pts:pts.reverse();
   };
   g.rings(panel(d-thick),panel(d),c);
  }
  for(const [a,b] of [[first,Math.min(mid,last)],[Math.max(first,mid),last]]){
   if(a>=b)continue;
   sheet(l,r,a,b,.002,pal.line,.059);
   const rows=Math.max(1,Math.round((b-a)*6));
   for(let i=0;i<rows;i++)for(let j=0;j<4;j++){
    const p=pal.far;
    sheet(l+(r-l)*j/4+.003,l+(r-l)*(j+1)/4-.003,a+(b-a)*i/rows+.004,a+(b-a)*(i+1)/rows-.004,.021,p[(j+u+3*i)%p.length],.025);
   }
   // Frosted ridges and a small overhang. Keep the coloured trim and tiles
   // visible along the eaves. Floral finishes are left completely exposed.
   {
    const left=l-(l<0?.028:0),right=r+(r>w?.028:0);
    const trim=group.color?Math.min(.24,h*.135):.042;
    const near=a+(a<0?trim:0),far=b-(b>h?trim:0);
    sheet(left,right,near,far,.09,'#eef3ff',.064);
    if(a<0||b>h){
     const z=a<0?near:far;
     for(let j=0;j<5;j++){
      const x=left+(right-left)*(j+.5)/5;
      const outset=.013+.023*(1+Math.sin((u*5+j)*2.78));
      const ring=(y,d)=>loop(6,a=>at(x+.036*d*Math.cos(a),z+.026*d*Math.sin(a),y));
      g.rings(ring(-outset,.16),ring(.047,1),'#d6e6ff');
     }
     // A real drooping cable, recessed sockets and warm lamps along the eaves.
     const cable=t=>pt(l+(r-l)*t,a<0?first-.026:last+.026,.674-.047*Math.sin(Math.PI*t));
     const cord=t=>loop(5,i=>{
      const q=cable(t);q[1]+=.009*Math.sin(i);q[group.alongX?2:0]+=.009*Math.cos(i);return q;
     });
     for(let j=0;j<4;j++){
      g.rings(cord(j/4),cord((j+1)/4),'#653b33');
      const bulb=(dy,r)=>loop(7,i=>{
       const q=cable((j+.5)/4);q[0]+=r*Math.cos(i);q[2]+=r*Math.sin(i);q[1]-=dy;return q;
      });
      g.rings(bulb(.009,.019),bulb(.038,.032),'#ffce55');
      g.rings(bulb(.038,.032),bulb(.068,.011),'#ffce55');
     }
    }
   }
   for(const x of [l,r])if(x<0||x>w){
    g.face([pt(x,a,.657),pt(x,b,.657),at(x,b,-.035),at(x,a,-.035)],'#f8d9a1');
    sheet(x-.012,x+.012,a,b,.026,pal.ridge,.085);
   }
  }
  if(first<=mid&&last>mid){
   const ring=x=>loop(10,a=>{const p=at(x,mid,.054+.057*Math.sin(a));p[group.alongX?2:0]+=.053*Math.cos(a);return p});
   g.rings(ring(l),ring(r),'#f4f9ff');
  }
  return g.finish();
 }
 function build(kit,gl){
  const {doc,bytes}=kit;
  const library=new Map(doc.meshes.map(m=>[m.name,m.primitives[0]]));
  const meshes=new Map();
  let batches=[],refs=[],layout='',serial=0;
  function raw(id){
   const a=library.get(id);
   if(!a)throw Error('Unknown construction mesh '+id);
   function read(i,C,n){
    const t=doc.accessors[i],v=doc.bufferViews[t.bufferView];
    return new C(bytes.buffer,bytes.byteOffset+(v.byteOffset||0)+(t.byteOffset||0),n*t.count);
   }
   return {pos:read(a.attributes.POSITION,Float32Array,3),nor:read(a.attributes.NORMAL,Float32Array,3),
    col:read(a.attributes.COLOR_0,Uint8Array,4),idx:read(a.indices,Uint16Array,1)};
  }
  function upload(key,make){
   const a=make(),vao=gl.createVertexArray(),buffers=[];
   gl.bindVertexArray(vao);
   const buffer=t=>{const b=gl.createBuffer();buffers.push(b);gl.bindBuffer(t,b);return b};
   for(const [i,data] of [a.pos,a.nor,a.col].entries()){
    buffer(gl.ARRAY_BUFFER);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
    gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===2?4:3,i===2?gl.UNSIGNED_BYTE:gl.FLOAT,i===2,0,0);
   }
   buffer(gl.ELEMENT_ARRAY_BUFFER);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,a.idx,gl.STATIC_DRAW);
   const instance=buffer(gl.ARRAY_BUFFER);
   for(const [slot,len,offset] of [[3,4,0],[4,2,16],[5,4,24]]){
    gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,len,gl.FLOAT,false,40,offset);gl.vertexAttribDivisor(slot,1);
   }
   gl.bindVertexArray(null);
   const m={key,vao,buffers,instance,length:a.idx.length,type:a.idx instanceof Uint16Array?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT,
    material:key.startsWith('roof-')&&key.includes('/')?13:/^(wall-.*window|manor-(glass|window|bakery|door))$/.test(key)?12:key==='floor-oak'?7:key.startsWith('floor-')?10:key.startsWith('wall-')||key.startsWith('manor-')?8:key.startsWith('rail-')?9:6};
   meshes.set(key,m);return m;
  }
  function update(b){
   if(b.key===layout)return;
   refs=[null];batches=[];serial++;
   const active=new Set(),joined=new Map();
   const levels=new Set(b.objects.map(p=>p.level||1));
   for(const level of levels)for(const [id,g] of JoinedRoofs.connected(b.objects.filter(p=>(p.level||1)===level)))joined.set(id,g);
   const base=l=>((l||1)-1)*rise;
   function add(key,make,x,y,z,rot,scale,color,ref){
    const m=meshes.get(key)||upload(key,make);
    if(!active.has(key)){batches.push(m);m.data=[];active.add(key)}
    const tint=color?linear(color):[-1,-1,-1];
    m.data.push(x,y,z,scale,Math.cos(rot),Math.sin(rot),...tint,ref?refs.push(ref)-1:0);
   }
   for(const p of b.objects){
    const item=Studio.parts[p.kind],edge=item.layer==='edge',r=p.r||0;
    const [dx,dz]=edge?edges[r]:[0,0];
    let id=substitute[p.kind]||p.kind;
    if(p.kind==='legacy-house'&&p.tone&&library.has('house-roof-'+p.tone))id='house-roof-'+p.tone;
    if(item.layer==='roof'&&p.floral)id='roof-floral';
    const group=joined.get(p.uid);
    let angle=(edge?-r:r)*quarter,scale=1,key=id,make=()=>item.model?catalogue(item):raw(id);
    if(group){
     const u=group.alongX?p.x-group.x:p.z-group.z,t=group.alongX?p.z-group.z:p.x-group.x;
     key=[id,p.color,group.w,group.h,group.alongX,u,t].join('/');make=()=>roof({...group,color:p.color},u,t);angle=0;
    }else if(item.fixed&&!item.model&&!id.startsWith('manor-')&&library.has(id)){
     const bounds=doc.accessors[library.get(id).attributes.POSITION];
     const size=Math.max(...[0,2].map(i=>bounds.max[i]-bounds.min[i]));
     if(item.layer==='legacy'||item.size)scale=Math.min(.94/size,1.05/bounds.max[1]);
     if(p.kind==='flower-pot'||p.kind==='mailbox')scale=.65/bounds.max[1];
     if(p.kind==='star-lantern')scale=.79/bounds.max[1];
    }
    const lift=item.layer==='ground'?.003:item.layer==='object'?.008:0;
    add(key,make,p.x+dx,base(p.level)+lift,p.z+dz,angle,scale,group?null:p.color,p);
   }
   for(const p of b.posts)add('support',post,p.x,base(p.level),p.z,0,1,null,null);
   for(const m of batches){
    m.count=m.data.length/10;gl.bindBuffer(gl.ARRAY_BUFFER,m.instance);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.data),gl.DYNAMIC_DRAW);
    m.data=null;
   }
   // Generated roof panels and catalogue items need not live beyond their building.
   for(const [key,m] of meshes)if(!active.has(key)){
    for(const buffer of m.buffers)gl.deleteBuffer(buffer);
    gl.deleteVertexArray(m.vao);meshes.delete(key);
   }
   layout=b.key;
  }
  function draw(material,foreground=false){
   for(const m of batches){
    if(foreground&&(m.material===9||m.material===7||m.material===10||Studio.parts[m.key]?.layer==='ground'))continue;
    gl.bindVertexArray(m.vao);gl.uniform1i(material,m.material);
    gl.drawElementsInstanced(gl.TRIANGLES,m.length,m.type,0,m.count);
   }
  }
  let vehicles,drawbar;
  function moving(id,make){
   const m=upload('moving/'+id,make);meshes.delete(m.key);return m;
  }
  function train(material,cars){
   if(!cars?.length)return;
   if(!vehicles){
    vehicles=['rail-engine','rail-carriage'].map(id=>moving(id,()=>raw(id)));
    drawbar=moving('drawbar',()=>{
     const g=shape(),end=z=>loop(8,a=>[.078*Math.cos(a),.078*Math.sin(a),z]);
     g.rings(end(-.5),end(.5),'#5b4540');return g.finish();
    });
   }
   if(cars.length===2){
    const [a,b]=cars,ax=a.x-a.dx*.207,az=a.z-a.dz*.207,bx=b.x+b.dx*.207,bz=b.z+b.dz*.207;
    const gap=Math.hypot(ax-bx,az-bz)||.001;
    gl.bindVertexArray(drawbar.vao);gl.bindBuffer(gl.ARRAY_BUFFER,drawbar.instance);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([(ax+bx)*.5,.261,(az+bz)*.5,gap,(az-bz)/gap,(ax-bx)/gap,-1,-1,-1,0]),gl.DYNAMIC_DRAW);
    gl.uniform1i(material,9);gl.drawElementsInstanced(gl.TRIANGLES,drawbar.length,drawbar.type,0,1);
   }
   for(const [i,p] of cars.entries()){
    const m=vehicles[i],tint=p.color?linear(p.color):[-1,-1,-1];
    gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,m.instance);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([p.x,.074,p.z,1,Math.cos(p.heading),Math.sin(p.heading),...tint,p.roll]),gl.STREAM_DRAW);
    gl.uniform1i(material,11);gl.drawElementsInstanced(gl.TRIANGLES,m.length,m.type,0,1);
   }
  }
  return {update,draw,train,ref:i=>refs[i],get version(){return serial},get count(){return refs.length-1}};
 }
 return {build,catalogue,rise};
})();
