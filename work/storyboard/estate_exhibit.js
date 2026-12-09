// The show house is assembled from ordinary catalog pieces and gets its own save.
const EstateExhibit=(()=>{
 const enabled=new URLSearchParams(location.search).get('house')==='show';
 function visit(show){
  const url=new URL(location.href);
  if(show)url.searchParams.set('house','show');else url.searchParams.delete('house');
  url.hash='';location.assign(url.href);
 }
 function furnish(record){
  const world=record.studio;
  function place(kind,x,z,level=1,r=0,color=null){
   const p={uid:world.nextId++,kind,x,z,level,r};
   if(color)p.color=color;
   world.pieces.push(p);
   return p;
  }
  // Read a column from bottom to top. A roof goes on its last supported cell.
  // The bakery, reading hall and music pavilion have separate ridges. The observatory
  // at the back rises above all three, framed by a projecting bay and a roof terrace.
  const heights=[
   [0,0,0,0,0,0,0,0,0,0,0,0],
   [0,3,3,3,5,5,5,8,8,4,4,0],
   [0,3,3,3,5,5,5,10,9,4,4,0],
   [0,3,3,3,5,5,5,9,9,4,4,4],
   [0,0,0,2,2,2,4,6,6,4,6,6],
   [0,0,0,2,2,2,4,6,6,2,6,6],
   [0,0,0,0,0,1,1,1,0,0,0,0]
  ];
  const height=(x,z)=>heights[z]?.[x]||0;
  const directions=[[0,-1],[1,0],[0,1],[-1,0]];
  const copper='#B75B42',peacock='#287F82';
  const flooring=['floor-parquet','floor-oak','floor-parquet','floor-check','floor-oak',
   'floor-parquet','floor-oak','floor-hex','floor-parquet','floor-oak'];
  function terrace(x,z,h){
   return z===6 || (z>=4 && h===2) || (z>=4 && x===6 && h===4) || (z===1 && h===8);
  }
  function edge(x,z,level,r,h){
   const front=r===2,side=r===3;
   if(terrace(x,z,h)&&level===h){
    if(z===6&&((front&&x===7)||(side&&x===5)))return;
    return place('balcony',x,z,level,r);
   }
   // Low arcades and the door on the path make the entrance readable from the garden.
   if(level===1&&front&&z>=5){
    return place(x===7?'manor-door':x===5||x===6?'arch-brick':'wall-window',x,z,level,r);
   }
   let kind='wall-window';
   if(x<=3){
    if(level===1 && (side&&z===2 || front&&x===2))kind='manor-bakery';
    else if(level>=2 && (side&&z===2 || front&&x===2))kind='manor-window';
    else if(level===1&&(x+z)%2===0)kind='arch-brick';
    else if((front&&x===3)||(side&&z===1))kind='wall-timber';
   }else if(x>=10 && z>=4){
    kind=level===1?'arch-brick':level===5?'manor-glass':level===3&&(front||side)?'manor-window':
     (front&&x===11 || side&&z===5) && level%2===0?'wall-timber':'wall-window';
   }else if(level>=7){
    // A recessed reading balcony and vertically aligned timber corners break up the
    // tower shaft. Reserve the leaded roundels for the clock gallery above them.
    if(level===10)kind='wall-timber';
    else if(level===9)kind=side&&z===2||front&&x===8?'manor-glass':'wall-timber';
    else if(level===8)kind=side&&z===2||front&&x===8?'manor-window':'wall-timber';
    else if(side&&z===2)kind='balcony';
    else if(front&&x===8)kind='manor-window';
    else kind=side&&z===1?'wall-cream':'wall-timber';
   }else if(x>=7 && x<=8 && z>=4){
    kind=level===2?'arch-brick':level===5?'wall-round':level===3&&x===8?'wall-cream':
     level===6&&(front||side)?(front&&x===8||side&&z===4?'manor-window':'wall-timber'):
     (front||side)&&level===4?'manor-window':'wall-window';
   }else if(level===1){
    kind=(x+z)%2?'wall-brick':'arch-brick';
   }else if(level===2&&x>=4&&x<=6){
    kind=front||side?'arch-brick':'wall-window';
   }else if((front||side)&&level>=3&&(x===5||z===2&&x===4)){
    kind='manor-window';
   }else if(x===4||x===9||r===0&&x===6){
    kind=level%2===1?'wall-timber':'wall-cream';
   }
   place(kind,x,z,level,r);
  }
  for(let z=0;z<heights.length;z++)for(let x=0;x<heights[z].length;x++){
   const h=height(x,z);
   for(let level=1;level<=h;level++){
    const isTerrace=level===h&&terrace(x,z,h);
    place(isTerrace?'floor-hex':flooring[level-1],x,z,level);
    directions.forEach(([dx,dz],r)=>{
     if(height(x+dx,z+dz)<level)edge(x,z,level,r,h);
     // Open galleries still have a real doorway into the adjacent upper room.
     else if(isTerrace&&!terrace(x+dx,z+dz,height(x+dx,z+dz))&&
             height(x+dx,z+dz)>level){
      const door=x===7&&z===6||x===5&&z===4||x===6&&z===5||x===8&&z===1;
      place(door?'manor-door':'wall-window',x+dx,z+dz,level,(r+2)%4);
     }
    });
    if(level!==h||isTerrace)continue;
    if(h===10){place('manor-clock',x,z,level);continue}
    const turret=h===9||h===6&&x>=10;
    const roof=turret?'roof-slate':'roof-tile';
    const color=turret?peacock:h===4?'#AA6054':copper;
    place(roof,x,z,level,x<=3||h===6&&x<=8?1:0,color);
   }
  }
  // Rooms are visible individually in floor mode and through the unroofed terraces.
  const rooms=[
   [['baker-oven',1,1],['bakery-case',2,2],['cake-stand',3,3],['pantry',3,1],
    ['fireplace',4,2],['sofa-mint',5,2],['grand-clock',6,2],['stairs-stone',6,5],
    ['vase',5,6],['teaset',6,6],['rail-clock',0,6]],
   [['bunk',2,2],['quilt-rack',3,1],['bookshelf',4,2],['table-round',5,3],['teaset',4,5],
    ['vase',3,5],['rocker',5,5],['print-wildflower',6,3],['stairs-open',8,2]],
   [['handloom',2,1],['spool-rack',1,2],['sewing-machine',3,2],['sofa-mint',4,3],
    ['desk',5,2],['globe',6,1],['aquarium',8,4],['vase',9,2],['easel',10,4]],
   [['bookshelf',4,1],['books-cart',4,3],['rocker',5,3],['print-starlight',6,2],
    ['cloud-rug',5,3],['lamp-shade',6,4],['vase',6,5],['grand-piano',10,4],['harp',11,5]],
   [['easel',4,1],['painting',5,2],['canopy',6,3],['moon-lamp',8,4],
    ['gramophone',10,4],['violin',11,5],['rocker',10,5]],
   [['dollhouse',7,5],['rocking-horse',8,4],['xylophone',8,5],
    ['harp',10,4],['grand-piano',11,4],['paper-lantern',11,5]],
   [['desk',7,2],['bookshelf',8,2],['print-starlight',8,1],['star-rug',7,2]],
   [['vase',7,1],['rocker',8,1],['planetarium',7,3],['print-balloon',8,3]],
   [['globe',7,2],['telescope',8,3],['desk',8,2],['star-rug',8,3]],
   [['telescope',7,2]]
  ];
  rooms.forEach((items,j)=>items.forEach(([kind,x,z])=>place(kind,x,z,j+1)));
  // A loop runs around the water garden and stops beside the sheltered bakery.
  let firstTrack=0;
  for(let x=1;x<=6;x++)for(let z=7;z<=10;z++){
   const side=x===1||x===6,end=z===7||z===10;
   if(!side&&!end)continue;
   const corner=side&&end;
   const r=corner?(x===1?(z===7?3:0):(z===7?2:1)):(end?1:0);
   const track=place(corner?'rail-curve':'rail-straight',x,z,1,r);
   if(!firstTrack)firstTrack=track.uid;
  }
  const green=(family,species,shape)=>['green',family,family,species,shape].join('-');
  const path=green('footpath',1,0),flower=green('flowerbed',4,0);
  // A brick walk links the gate, front door and station. Keep a clear lane by the kennel.
  function pave(x,z,turn,color){
   place('floor-stone',x,z,1,0,color);
   place(path,x,z,1,turn);
  }
  for(let z=7;z<=11;z++)pave(7,z,0,'#CEAF8E');
  for(let x=1;x<=4;x++)pave(x,6,1,'#CAAD90');
  for(let x=8;x<=10;x++)pave(x,9,1,'#CEAF8E');
  // Stone apron around the tearoom and softer gravel beneath the garden pavilion.
  for(const [x,z] of [[8,6],[8,7],[8,10],[9,10]])place('floor-stone',x,z,1,0,'#CDB799');
  const yard=[
   ['rail-station',2,6],['rail-tickets',3,6],['rail-platform',4,6],['rail-signal',0,7],
   ['rail-tunnel',1,8],['manor-pond',3,8],[green('foliage',4,0),5,9],
   ['garden-bridge',4,9],['flower-hydra',5,8],
   ['tree-cherry',0,3],['manor-blossom',0,5],['tree-pine',0,1],
   [green('fruit',0,0),1,4],['flower-tulip',2,4],['garden-bench',1,5],['flower-hydra',2,5],
   [green('flowerbed',2,3),8,8],['star-lantern',0,8],['tree-cherry',0,10],
   ['flower-hydra',0,9],[flower,1,11],['flower-tulip',2,11],[flower,3,11],
   ['flower-tulip',4,11],[flower,5,11],['topiary',6,11],['topiary',8,11],
   ['manor-gate',7,6],['flower-hydra',8,6],['garden-bench',8,7],['pet-bowl',9,7],
   ['pet-kennel',10,7],['tree-cherry',11,6],['flower-tulip',11,7],['pet-hoop',10,8],
   ['pet-ball',10,10],['pet-toys',11,8],['flower-hydra',11,10],['manor-blossom',11,11,2],
   ['tree-willow',9,11],['gazebo',9,10],['flower-swing',11,1],['tree-maple',11,0],
   [green('yardlight',0,1),8,10],['flower-pot',9,6]
  ];
  // Trees and lights outside the roof lines leave the windows and the train visible.
  yard.forEach(([kind,x,z,r=0])=>place(kind,x,z,1,r));
  const whiteFence=green('picket',1,0);
  for(const x of [1,2,3,4,5,6,8,9,10])place(whiteFence,x,11,1,2);
  place(green('entrygate',3,1),7,11,1,2);
  for(const z of [6,7,8,9,10,11])place(whiteFence,11,z,1,1);
  world.overview=true;world.level=1;
  world.gardenLife={train:{running:true,anchor:firstTrack,distance:2.5},
   dog:{name:'두부',breed:'golden',x:9,z:9,r:0,care:{pet:0,feed:0,ball:0,walk:0}},fishFeeds:0};
  return record;
 }
 return {enabled,visit,furnish};
})();
