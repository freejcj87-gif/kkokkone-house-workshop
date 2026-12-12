// Light received by an actual room floor. Bake in lot coordinates so light stays
// attached to a window or piece of furniture as the camera moves and zooms.
const RoomLight=(()=>{
 const storeys=new Map(),silhouettes=new WeakMap(),pixelBudget=4_000_000;
 const x2=(x,z)=>(x+z)/2, y2=(x,z)=>(z-x)/4;
 const neighbours=[[0,-1],[1,0],[0,1],[-1,0]];
 const key=(x,z)=>x+','+z;
 function floorPath(floors){
  const path=new Path2D(),rows=new Map();
  for(const p of floors){
   if(!rows.has(p.z))rows.set(p.z,[]);
   rows.get(p.z).push(p.x);
  }
  for(const [z,xs] of rows){
   xs.sort((a,b)=>a-b);
   for(let i=0;i<xs.length;i++){
    const left=xs[i]-.5;
    while(i+1<xs.length&&xs[i+1]===xs[i]+1)i++;
    const right=xs[i]+.5;
    path.moveTo(x2(left,z-.5),y2(left,z-.5));path.lineTo(x2(right,z-.5),y2(right,z-.5));
    path.lineTo(x2(right,z+.5),y2(right,z+.5));path.lineTo(x2(left,z+.5),y2(left,z+.5));path.closePath();
   }
  }
  return path;
 }
 function receiver(objects,parts,variant,imageFor){
  const floors=objects.filter(p=>parts[p.kind].layer==='floor');
  if(!floors.length)return null;
  const cells=new Set(floors.map(p=>key(p.x,p.z)));
  const walls=[],furniture=[],covered=new Set();
  for(const p of objects){
   const item=parts[p.kind],onFloor=cells.has(key(p.x,p.z));
   if(item.layer==='edge'&&['wall','structure'].includes(item.section)){
    const [dx,dz]=neighbours[p.r||0];
    if(!onFloor&&!cells.has(key(p.x+dx,p.z+dz)))continue;
    walls.push(p);covered.add(p.uid);
   }else if(item.layer==='object'&&onFloor){
    const v=variant(p),im=imageFor(v.src)?.image;
    furniture.push({p,v,im,legacySize:item.size||1});covered.add(p.uid);
   }
  }
  if(!covered.size)return null;
  const xs=floors.map(p=>x2(p.x,p.z)),ys=floors.map(p=>y2(p.x,p.z));
  const left=Math.min(...xs)-.51,top=Math.min(...ys)-.26;
  const width=Math.max(...xs)+.51-left,height=Math.max(...ys)+.26-top;
  const density=Math.min(112,Math.sqrt(360_000/(width*height)));
  const canvas=document.createElement('canvas');canvas.width=Math.ceil(width*density);canvas.height=Math.ceil(height*density);
  return {canvas,density,left,top,path:floorPath(floors),walls,furniture,covered};
 }
 function shadeWall(c,p){
  const [nx,nz]=neighbours[p.r||0],x=p.x+nx*.5,z=p.z+nz*.5;
  const tx=nz!==0?1:0,tz=nx!==0?1:0;
  const sx=x2(x-tx*.5,z-tz*.5),sy=y2(x-tx*.5,z-tz*.5);
  const ux=x2(tx,tz),uy=y2(tx,tz);
  // Project a wall's height onto the horizontal plane along the afternoon sun.
  // Both visible directions cast towards the same side of the room.
  const dx=.46,dy=.095;
  c.save();c.transform(ux,uy,dx,dy,sx,sy);
  const shade=c.createLinearGradient(0,0,0,1);
  shade.addColorStop(0,'rgba(48,47,62,.33)');shade.addColorStop(.85,'rgba(58,62,75,.23)');shade.addColorStop(1,'rgba(68,67,78,.04)');
  c.fillStyle=shade;
  const window=/window|glass|porthole/.test(p.kind),arch=/arch/.test(p.kind);
  if(window||arch){
   const jamb=arch?.14:.22,sill=arch?0:.31,lintel=arch?.84:.83;
   c.fillRect(0,0,jamb,1);c.fillRect(1-jamb,0,jamb,1);
   if(sill)c.fillRect(jamb,0,1-2*jamb,sill);
   c.fillRect(jamb,lintel,1-2*jamb,1-lintel);
   if(window){
    const beam=c.createLinearGradient(0,sill,0,lintel);
    beam.addColorStop(0,'rgba(255,221,145,.21)');beam.addColorStop(1,'rgba(255,239,178,.39)');
    c.fillStyle=beam;c.fillRect(jamb,sill,1-2*jamb,lintel-sill);
    c.fillStyle='rgba(54,57,64,.25)';c.fillRect(.485,sill,.026,lintel-sill);c.fillRect(jamb,.562,1-2*jamb,.021);
   }
  }else c.fillRect(0,0,1,1);
  c.restore();
  // The soft occlusion along both sides of a baseboard also appears on walls
  // facing away from the sun. Clip it to the receiving room floor.
  c.save();c.transform(ux,uy,x2(nx*.37,nz*.37),y2(nx*.37,nz*.37),sx,sy);
  const seam=c.createLinearGradient(0,-1,0,1);
  seam.addColorStop(0,'rgba(49,43,46,0)');seam.addColorStop(.38,'rgba(51,47,52,.12)');
  seam.addColorStop(.5,'rgba(42,40,49,.40)');seam.addColorStop(.62,'rgba(51,47,52,.12)');seam.addColorStop(1,'rgba(49,43,46,0)');
  c.fillStyle=seam;c.fillRect(0,-1,1,2);c.restore();
 }
 function silhouette(im){
  let mask=silhouettes.get(im);
  if(mask)return mask;
  const ratio=Math.min(1,144/Math.max(im.naturalWidth,im.naturalHeight));
  mask=document.createElement('canvas');mask.width=Math.max(1,Math.round(im.naturalWidth*ratio));mask.height=Math.max(1,Math.round(im.naturalHeight*ratio));
  const c=mask.getContext('2d');c.drawImage(im,0,0,mask.width,mask.height);
  c.globalCompositeOperation='source-in';c.fillStyle='#32343e';c.fillRect(0,0,mask.width,mask.height);
  silhouettes.set(im,mask);return mask;
 }
 function shadeFurniture(c,{p,v,im,legacySize}){
  const x=x2(p.x,p.z),y=y2(p.x,p.z),loaded=im?.naturalWidth&&im.complete;
  const scale=v.legacy?legacySize/(im?.naturalWidth||1):1/(Math.SQRT2*(v.pixelsPerUnit||128));
  const width=loaded?im.naturalWidth*scale:.5,height=loaded?im.naturalHeight*scale:.6;
  const anchorX=v.legacy?width*.5:v.anchor[0]*scale,anchorY=v.legacy?height*.81:v.anchor[1]*scale;
  if(loaded){
   const mask=silhouette(im);
   // v above the feet is negative. Shear the actual silhouette towards the
   // shadow tip; a second, softer imprint gives the penumbra a feathered edge.
   c.save();c.transform(.93,0,-.76,-.17,x,y);
   c.globalAlpha=.19;c.drawImage(mask,-anchorX,-anchorY,width,height);
   c.globalAlpha=.07;c.drawImage(mask,-anchorX-.008,-anchorY+.015,width,height);
   c.drawImage(mask,-anchorX+.010,-anchorY-.025,width,height);c.restore();
  }
  c.save();c.translate(x+.019,y+.009);
  c.scale(Math.max(.075,Math.min(.42,width*.48)),Math.max(.032,Math.min(.15,width*.17)));
  const contact=c.createRadialGradient(0,0,.02,0,0,1);
  contact.addColorStop(0,'rgba(43,36,39,.40)');contact.addColorStop(.42,'rgba(54,47,52,.24)');contact.addColorStop(1,'rgba(54,47,52,0)');
  c.fillStyle=contact;c.fillRect(-1,-1,2,2);c.restore();
 }
 function bake(entry){
  const {canvas,density,left,top,path,walls,furniture}=entry;
  const c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);
  c.save();c.setTransform(density,0,0,density,-left*density,-top*density);c.clip(path);
  for(const wall of walls)shadeWall(c,wall);
  for(const piece of furniture)shadeFurniture(c,piece);
  c.restore();
  entry.pending=furniture.some(f=>f.im&&!f.im.complete);
 }
 function draw(c,objects,level,parts,variant,imageFor,point,tw){
  const signature=objects.map(p=>[p.uid,p.kind,p.x,p.z,p.r].join('/')).join('|');
  let entry=storeys.get(level);
  if(entry?.signature!==signature){
   entry=receiver(objects,parts,variant,imageFor)||{};
   entry.signature=signature;
   storeys.delete(level);storeys.set(level,entry);
   if(entry.canvas){
    bake(entry);
    let pixels=0;
    for(const [otherLevel,other] of [...storeys].reverse()){
     pixels+=(other.canvas?.width||0)*(other.canvas?.height||0);
     if(pixels>pixelBudget)storeys.delete(otherLevel);
    }
   }
  }else if(entry.pending&&entry.furniture.every(f=>!f.im||f.im.complete)){
   bake(entry);
  }
  if(!entry.canvas)return null;
  const at=point(0,0,level),factor=tw/entry.density;
  c.drawImage(entry.canvas,at.x+entry.left*tw,at.y+entry.top*tw,entry.canvas.width*factor,entry.canvas.height*factor);
  return entry.covered;
 }
 return {draw};
})();
