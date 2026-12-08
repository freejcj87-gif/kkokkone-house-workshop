// A furnished example uses its own save so that visiting never spends the child's materials.
const EstateExhibit=(()=>{
 const enabled=new URLSearchParams(location.search).get('house')==='show';
 function visit(show){
  const url=new URL(location.href);
  if(show)url.searchParams.set('house','show');else url.searchParams.delete('house');
  url.hash='';location.assign(url.href);
 }
 function furnish(record){
  const world=record.studio,parts=world.pieces;
  const place=(kind,x,z,level=1,r=0,color=null)=>{
   if(!Studio.parts[kind])return null;
   const piece={uid:world.nextId++,kind,x,z,level,r};if(color)piece.color=color;
   parts.push(piece);return piece;
  };
  const rooms=[
   ['floor-parquet','wall-window','wall-cream','#C28E69','fireplace','sofa-mint','grand-clock','rocker'],
   ['floor-check','wall-round','wall-brick','#B47258','baker-oven','pantry','island','cake-stand'],
   ['floor-oak','wall-window','wall-timber','#84ACB1','grand-piano','harp','drums','gramophone'],
   ['floor-tile','wall-round','wall-cream','#8CBB9E','aquarium','claw-tub','screen','bath-shelf'],
   ['floor-flower','wall-window','wall-shoji','#CF8FA4','canopy','dresser','moon-lamp','quilt-rack'],
   ['floor-parquet','wall-round','wall-timber','#C0A077','easel','vase','painting','dollhouse'],
   ['floor-oak','wall-window','wall-cream','#9AA5C5','bookshelf','desk','rocker','books-cart'],
   ['floor-hex','wall-round','wall-timber','#91B394','tent','rocking-horse','xylophone','trunk'],
   ['floor-tile','wall-window','wall-shoji','#A390BD','harp','reading-tipi','globe','round-cushions'],
   ['floor-parquet','wall-round','wall-timber','#79ACB9','telescope','globe','desk','moon-lamp']
  ];
  rooms.forEach(([base,window,wall,tint,...objects],j)=>{
   const level=j+1,left=j<3?4:j<6?5:6,right=8,back=2,front=j<3?5:j<8?4:3;
   for(let x=left;x<=right;x++)for(let z=back;z<=front;z++)place(base,x,z,level);
   for(let x=left;x<=right;x++){
    place((right-x)%3===0?wall:window,x,back,level,0,tint);
    if(j<9&&x===left)place('balcony',x,front,level,2);
   }
   for(let z=back;z<=front;z++)place(z%2?window:wall,right,z,level,1,tint);
   // The street elevations alternate glazed rooms, open loggias and timber bays.
   for(let z=back;z<=front;z++){
    const index=z-back;
    if(index===0)place(j===0?'arch-brick':j%3===0?'wall-timber':'wall-round',left,z,level,3,j%3===0?null:tint);
    else if(z===front)place(j===0?'wall-door':'wall-window',left,z,level,3,tint);
    else if((level+index)%3!==1)place(j%2?'wall-window':'wall-cream',left,z,level,3,j%2?tint:null);
   }
   for(let x=left+1;x<=right;x++){
    if(x===right)place(j%2?'wall-timber':'wall-round',x,front,level,2,j%2?null:tint);
    else if((x-left+level)%3!==1)place(j===0?'wall-door':'wall-window',x,front,level,2,tint);
   }
   const spots=[[right,back],[left,back],[right,front],[left,front]];
   objects.forEach((id,i)=>place(id,...spots[i],level,(i===0||i===2)?1:0));
   if(j===5)place('print-wildflower',left+1,front,level);
   if(j===6)place('print-starlight',left+1,front,level);
   if(j===8)place('print-balloon',left+1,back,level);
   if(level===10){
    for(let x=left;x<=right;x++)for(let z=back;z<=front;z++)
     place(x===right?'roof-dome':'roof-slate',x,z,level,0,x===right?'#76A898':'#7893B9');
   }else if(level===3||level===6)place('roof-dome',left,back,level,0,tint);
  });
  let anchor;
  for(let x=1;x<=6;x++)for(let z=7;z<=10;z++){
   const side=(x===1||x===6),end=(z===7||z===10);if(!side&&!end)continue;
   let r,id;if(side&&end){id='rail-curve';r=x===1?(z===7?3:0):(z===7?2:1)}
   else{id='rail-straight';r=end?1:0}
   const track=place(id,x,z,1,r);if(track&&!anchor)anchor=track.uid;
  }
  const yard=[['rail-station',5,6],['rail-signal',1,6],['rail-platform',4,6],['rail-tickets',6,6],
   ['pond-koi',3,8],['pond-lotus',4,8],['garden-bridge',4,9],['flower-hydra',5,9],
   ['pet-kennel',8,7],['pet-bowl',8,8],['pet-hoop',10,7],['pet-ball',9,9],['tree-cherry',10,3],
   ['tree-lemon',3,3],['windmill',2,5],['greenhouse',9,5],['flower-tulip',8,10],
   ['tree-willow',0,9],['flower-sun',6,11],['hedge-flower',10,5]];
  yard.forEach(([id,x,z])=>place(id,x,z));
  world.overview=true;world.level=1;world.gardenLife={train:{running:!!anchor,anchor:anchor||0,distance:0},
   dog:{name:'두부',breed:'golden',x:8,z:9,r:0,care:{pet:0,feed:0,ball:0,walk:0}},fishFeeds:0};
  return record;
 }
 return {enabled,visit,furnish};
})();
