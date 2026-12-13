/* Expand the two illustrated collections into ordinary buildable game items.
   Drawing a new view only when needed keeps the phone's start screen light. */
(() => {
 const catalogs=window.EXTRA_LIBS||[];
 for(const library of catalogs){
  for(const family of library.families){
   for(const variant of family.variants){
    const id=[library.key,family.key,variant.key].join('-');
    const layer=variant.layer||family.layer||'object';
    const item={id,label:variant.name,section:family.group,layer,
     cost:variant.cost||family.cost||{wood:1},model:pen=>family.model(variant,pen),
     family:family.key,familyName:family.name,groundOnly:family.group!=='interior'};
    if(STUDIO_ART.items[id])throw new Error('Repeated part '+id);
    const views=Array.from({length:4},(_,angle)=>({
     yaw:angle*90,anchor:[60,98],width:120,height:120,
     pixelsPerUnit:family.pixelsPerUnit||(library.key==='green'&&['edge','ground'].includes(layer)?55:layer==='ground'?70:76),
     get thumbnail(){
      const box=HANDBOOK_BOUNDS[id]?.[angle];
      const url=box?this.src.replace('0%200%20120%20120',encodeURIComponent(box.join(' '))):this.src;
      Object.defineProperty(this,'thumbnail',{value:url,enumerable:false});
      return url;
     },
     get src(){
      const orientation=library.key==='green'&&layer==='edge'?(angle+1)%4:angle;
      const shape=family.draw(variant,orientation);
      const xml='<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">'+shape+'</svg>';
      const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);
      Object.defineProperty(this,'src',{value:url,enumerable:true});
      return url;
     }
    }));
    STUDIO_ART.items[id]={id,label:item.label,category:item.section,placement:layer,views};
    window.ESTATE_CATALOG.push(item);
   }
  }
 }
})();
