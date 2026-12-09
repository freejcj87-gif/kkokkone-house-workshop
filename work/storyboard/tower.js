// Shared by the catalog swatches, painted construction parts and the stacked view.
const TowerArt=(()=>{
 const maxLevel=10, rise=.435;
 const validColor=raw=>typeof raw==='string'&&/^#[0-9a-f]{6}$/i.test(raw)?raw.toUpperCase():null;
 function level(p){return Number.isInteger(p?.level)&&p.level>=1&&p.level<=maxLevel?p.level:1}
 const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 function shade(channels,factor){return 'rgb('+channels.map(v=>Math.min(255,Math.round(v*factor))).join(',')+')'}
 function roofPalette(color,original){
  const hex=validColor(color);if(!hex)return original;
  const base=rgb(hex).map(v=>v*.87+22);
  return {near:[.76,.82,.79,.72].map(n=>shade(base,n)),far:[.94,1.04,.98,1.08].map(n=>shade(base,n)),line:shade(base,.59),ridge:shade(base,1.22)};
 }
 const painted=new Map(),keyedImages=new WeakMap();let keyNumber=0;
 function tinted(image,color,protectPoly){
  const hex=validColor(color);if(!hex)return image;
  if(!keyedImages.has(image))keyedImages.set(image,++keyNumber);
  const key=keyedImages.get(image)+hex;
  if(painted.has(key)){const hit=painted.get(key);painted.delete(key);painted.set(key,hit);return hit}
  const out=document.createElement('canvas');out.width=image.naturalWidth;out.height=image.naturalHeight;
  const c=out.getContext('2d',{willReadFrequently:true});c.drawImage(image,0,0);
  const data=c.getImageData(0,0,out.width,out.height),pixels=data.data,target=rgb(hex);
  for(let i=0;i<pixels.length;i+=4){
   if(!pixels[i+3])continue;
   const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
   const light=(.24*r+.56*g+.2*b)/255;
   // Keep dark joins, bright glaze and a little of the underlying material grain.
   const mix=.9*Math.min(1,.22+light*2.1,2.6-light*1.85);
   const shade=.28+light*.88,shine=Math.max(0,light-.62)*55;
   for(let j=0;j<3;j++)pixels[i+j]=pixels[i+j]*(1-mix)+(target[j]*shade+shine)*mix;
  }
  c.putImageData(data,0,0);
  if(Array.isArray(protectPoly)&&protectPoly.length>=3){
   c.save();c.beginPath();protectPoly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();
   c.drawImage(image,0,0);c.restore();
  }
  painted.set(key,out);
  if(painted.size>80)painted.delete(painted.keys().next().value);
  return out;
 }
 function overviewMap(w,h,pieces,anchor,size){
  if(!pieces.length)return {w,h,tw:Math.min(w*.82/size,h*1.08/size),cx:w/2,cy:h*.55};
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  for(const p of pieces){
   const a=anchor(p),x=(a.x+a.z-(size-1))/2,y=(a.z-a.x)/4-(level(p)-1)*rise;
   left=Math.min(left,x-.72);right=Math.max(right,x+.72);top=Math.min(top,y-1.24);bottom=Math.max(bottom,y+.34);
  }
  const safeWidth=w-Math.min(32,w*.06),safeTop=Math.min(70,h*.15),safeBottom=Math.min(62,h*.14);
  const tw=Math.min(safeWidth/(right-left),(h-safeTop-safeBottom)/(bottom-top),Math.max(78,w*.15));
  return {w,h,tw,cx:w/2-(left+right)*tw/2,cy:safeTop+(h-safeBottom-safeTop)/2-(top+bottom)*tw/2};
 }
 // Measure the actual sprite around its projected anchor, including tall trees and towers.
 function exhibitBounds(pieces,anchor,art,size){
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  for(const p of pieces){
   const a=anchor(p),x=(a.x+a.z-(size-1))*.5,y=(a.z-a.x)*.25-(level(p)-1)*rise;
   const v=art(p.kind)?.views.find(v=>v.yaw===(p.r||0)*90);
   const unit=Math.SQRT2*(v?.pixelsPerUnit||128);
   const box=v&&Array.isArray(v.anchor)?[-v.anchor[0]/unit,-v.anchor[1]/unit,(v.width-v.anchor[0])/unit,(v.height-v.anchor[1])/unit]:[-.6,-1.07,.6,.28];
   left=Math.min(left,x+box[0]);top=Math.min(top,y+box[1]);right=Math.max(right,x+box[2]);bottom=Math.max(bottom,y+box[3]);
  }
  return {left,right,top,bottom};
 }
 function exhibitMap(w,h,bounds,close){
  const {left,right,top,bottom}=bounds;
  const insetX=Math.max(8,Math.min(32,w*.029)),insetY=Math.max(10,Math.min(24,h*.028));
  const tw=Math.min((w-insetX*2)/(right-left),(h-insetY*2)/(bottom-top),close?210:175);
  return {w,h,tw,cx:(w-(left+right)*tw)/2,cy:(h-(top+bottom)*tw)/2};
 }
 return {maxLevel,rise,validColor,level,tinted,roofPalette,overviewMap,exhibitBounds,exhibitMap};
})();
