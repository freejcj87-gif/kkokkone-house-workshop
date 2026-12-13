// Tiny, paintable garden miniatures. Coordinates are in a common toy-world space.
(function gardenIllustrations() {
  'use strict';
  const families = [];
  const wood = '#aa7047', woodLight = '#e4b178', stone = '#a2aab0';
  const moss = '#79ab70', leaf = '#548b62', water = '#79ccd0', brass = '#dcab61';
  const n = x => Number(x.toFixed(2));
  const pts = list => list.map(v => v.map(n).join(',')).join(' ');
  const poly = (v, c, extra = '') => '<polygon points="'+pts(v)+'" fill="'+c+'" '+extra+'/>';
  const path = (d,c,extra='') => '<path d="'+d+'" fill="'+c+'" '+extra+'/>';
  function tone(c, d) {
    const num = parseInt(c.slice(1),16);
    return '#'+[16,8,0].map(s => Math.max(0,Math.min(255,(num>>s&255)+d)).toString(16).padStart(2,'0')).join('');
  }
  const ring = (r,k,x=0,y=0,phase=0) => Array.from({length:k},(_,i) => [x+r*Math.cos(phase+2*Math.PI*i/k),y+r*Math.sin(phase+2*Math.PI*i/k)]);
  const at = (x,y,z) => [x,y,z];
  function scene(angle) {
    const turn = (Math.abs(angle)>3 ? Math.round(angle/90) : Math.round(angle||0))%4;
    function rotate(x,y) {
      return [[x,y],[-y,x],[-x,-y],[y,-x]][(turn+4)%4];
    }
    function project(x,y,z=0) {
      const [a,b] = rotate(x,y);
      return [60+0.88*(a-b),97+0.44*(a+b)-z];
    }
    const shapes = [];
    const pigments = new Map();
    function roundedPaint(color){
      if(!pigments.has(color)){
        const id='round-'+color.slice(1);
        pigments.set(color,'<radialGradient id="'+id+'" cx="33%" cy="26%" r="78%"><stop stop-color="'+tone(color,27)+'"/><stop offset=".48" stop-color="'+color+'"/><stop offset="1" stop-color="'+tone(color,-38)+'"/></radialGradient>');
      }
      return 'url(#round-'+color.slice(1)+')';
    }
    function put(x,y,z,svg,bias=0) {
      const [a,b] = rotate(x,y);
      shapes.push({d:0.5*(a+b)+1.15*z+bias,svg});
    }
    function solid(base,z,h,c,taper=1,dx=0,dy=0) {
      const x=base.reduce((sum,p)=>sum+p[0],0)/base.length, y=base.reduce((sum,p)=>sum+p[1],0)/base.length;
      const top=base.map(p=>[x+(p[0]-x)*taper+dx,y+(p[1]-y)*taper+dy]);
      const bottom2=base.map(p=>project(...p,z)), top2=top.map(p=>project(...p,z+h));
      let svg='';
      const faces=base.map((p,i)=>{
        const j=(i+1)%base.length, q=base[j], mid=[(p[0]+q[0])/2-x,(p[1]+q[1])/2-y];
        const [a,b]=rotate(...mid);
        const length=Math.hypot(a,b)||1;
        return {i,j,d:a+b,shade: Math.round(-21-19*(a-b)/length)};
      }).sort((a,b)=>a.d-b.d);
      for(const f of faces) svg+=poly([bottom2[f.i],bottom2[f.j],top2[f.j],top2[f.i]],tone(c,f.shade));
      if(taper>0.03) svg+=poly(top2,tone(c,11));
      put(x,y,z+h*0.54,svg);
    }
    const box=(x,y,z,w,d,h,c) => solid([[x-w/2,y-d/2],[x+w/2,y-d/2],[x+w/2,y+d/2],[x-w/2,y+d/2]],z,h,c);
    const cyl=(x,y,z,r,h,c,facets=12,taper=1) => solid(ring(r,facets,x,y,0.15),z,h,c,taper);
    function rod(a,b,w,c){
      const A=project(...a),B=project(...b);
      put((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,path('M'+pts([A])+'L'+pts([B]),'none','stroke="'+c+'" stroke-width="'+n(w)+'" stroke-linecap="round"'));
    }
    function face(points,color){
      const mid=[0,1,2].map(i=>points.reduce((sum,p)=>sum+p[i],0)/points.length);
      put(...mid,poly(points.map(p=>project(...p)),color));
    }
    function ball(x,y,z,rx,ry,c,kind='round'){
      const [u,v]=project(x,y,z), tip=kind==='pear' ? 1.38 : 1;
      const hw=rx, hh=ry;
      let svg;
      if(kind==='wisp'){
        svg=path('M'+n(u-hw)+','+n(v+hh*.25)+'Q'+n(u-hw*.45)+','+n(v-hh*.8)+' '+n(u+hw*.68)+','+n(v-hh)+'Q'+n(u+hw*.9)+','+n(v+hh*.75)+' '+n(u-hw)+','+n(v+hh*.25)+'Z',c);
      }else{
        svg=path('M'+n(u)+','+n(v-hh*tip)+'C'+n(u+hw*.58)+','+n(v-hh*tip)+' '+n(u+hw*1.05)+','+n(v-hh*.38)+' '+n(u+hw)+','+n(v+hh*.12)+'C'+n(u+hw*.98)+','+n(v+hh*.73)+' '+n(u+hw*.48)+','+n(v+hh)+' '+n(u)+','+n(v+hh)+'C'+n(u-hw*.62)+','+n(v+hh)+' '+n(u-hw*1.04)+','+n(v+hh*.52)+' '+n(u-hw)+','+n(v+hh*.05)+'C'+n(u-hw)+','+n(v-hh*.5)+' '+n(u-hw*.48)+','+n(v-hh*tip)+' '+n(u)+','+n(v-hh*tip)+'Z',roundedPaint(c));
      }
      put(x,y,z,svg);
    }
    function mark(x,y,z,r,c,arms=5) {
      const [u,v]=project(x,y,z);
      put(x,y,z,poly(ring(1,arms*2,0,0,-Math.PI/2).map(([a,b],i)=>[u+a*r*(i%2?.5:1),v+b*r*(i%2?.5:1)]),c),0.1);
    }
    return {box,cyl,solid,rod,ball,face,mark,finish:()=>'<defs>'+[...pigments.values()].join('')+'</defs>'+shapes.sort((a,b)=>a.d-b.d).map(a=>a.svg).join('')};
  }
  // Each option combines a species/construction with a separately modelled physical form.
  function family(key,name,group,layer,cost,subjects,forms,draw,makeName=(a,b)=>a+' '+b){
    const variants=[];
    subjects.forEach((subject,i)=>forms.forEach((form,j)=>variants.push({key:key+'-'+i+'-'+j,name:makeName(subject[0],form),i,j})));
    families.push({key,name,group,layer,cost,variants,
    model(v,pen){draw(pen,subjects[v.i],v.i,v.j);},
    draw(v,angle=0){
      const s=scene(angle); draw(s,subjects[v.i],v.i,v.j); return s.finish();
    }});
  }
  function petals(s,x,y,z,r,c,type=0) {
    if(type===1){ // upright bells with folded points
      s.ball(x,y,z,r*.75,r,c,'pear');
      s.mark(x,y,z+r*.72,r*.58,tone(c,22),3);
    }else if(type===2){ // vertical cluster
      for(let k=0;k<4;k++)s.ball(x+(k%2?.8:-.8)*r*.28,y,z+k*r*.46,r*(.8-k*.1),r*.51,k%2?c:tone(c,11));
    }else if(type===3){ // rose, three nested overlapping petals
      s.ball(x,y,z,r,r*.83,c);s.ball(x+.4,y+.3,z+.7,r*.6,r*.53,tone(c,15));s.ball(x+.7,y+.3,z+1.1,r*.25,r*.24,tone(c,-12));
    }else{
      const count=type===4 ? 8:5;
      for(let k=0;k<count;k++){
        const a=2*Math.PI*k/count;
        s.ball(x+Math.cos(a)*r*.49,y,z+Math.sin(a)*r*.5,r*(type===4?.28:.43),r*.41,c);
      }
      s.ball(x+.7,y+.7,z,r*.33,r*.32,'#edb654');
    }
  }
  function stoneCluster(s,x,y,z,rx,h,c,seed=0){
    const base=ring(1,7,x,y,.23+seed*.5).map(([a,b],k)=>[x+(a-x)*rx*(1+.12*Math.cos(k*3+seed)),y+(b-y)*rx*(.7+.15*Math.sin(k*2+seed))]);
    s.solid(base,z,h*.48,c,.99);
    s.solid(base,z+h*.47,h*.52,tone(c,5),.56,rx*.1,0);
  }
  function pot(s,x,y,style,r=13,c='#d99570'){
    if(style===0){ s.cyl(x,y,0,r*.73,3,'#b89a7a');s.cyl(x,y,3,r*.76,11,c,10,1.3);s.cyl(x,y,13,r*1.08,2,tone(c,14));s.cyl(x,y,15,r*.87,1,'#795e4a'); return 16; }
    if(style===1){ s.box(x,y,0,r*2.15,r*1.5,11,woodLight);s.box(x,y,1,r*2.3,r*1.65,2,wood);s.box(x,y,10,r*2.3,r*1.65,2,wood);s.box(x,y,12,r*2,r*1.36,1,'#715842');return 13; }
    s.cyl(x,y,0,r,4,'#b5ac98',6);s.cyl(x,y,4,r*.48,6,'#b7b7a5',6);s.cyl(x,y,10,r*.63,8,'#dfd6bd',8,1.65);s.cyl(x,y,18,r*.88,1,'#77604e');return 19;
  }
  const orchard=[
    ['사과나무','#73a463','#ec755c','round'],['배나무','#94ae71','#e9c67c','pear'],['감나무','#6b9c68','#ef9850','flat'],
    ['복숭아나무','#91ad75','#f3a4a1','peach'],['레몬나무','#91b868','#e5cd5d','point'],['귤나무','#699e6d','#f8a044','round'],
    ['자두나무','#73936e','#9c6b98','oval'],['체리나무','#82a975','#c55b60','pair']];
  const shade=[
    ['단풍나무','#ce805e','star'],['자작나무','#a1bd76','birch'],['버드나무','#89b77b','willow'],['은행나무','#e2bd59','fan'],
    ['목련나무','#a0b48a','magnolia'],['벚나무','#e6a2b0','cherry'],['떡갈나무','#6e9d67','oak'],['야자나무','#76a773','palm'],
    ['올리브나무','#96ad88','olive'],['대나무','#89ae69','bamboo']];
  function treeBase(s,j) {
    if(j===0){s.cyl(-1,0,0,14,1.5,'#a7bb7e',9);s.ball(8,-5,2,3,2,'#83a365','wisp');}
    if(j===1){
      s.cyl(0,0,0,25,3,'#baa785',8);
      for(const [x,y,a] of [[0,-16,0],[0,16,0],[-16,0,1],[16,0,1]]){
        s.box(x,y,3,a?5:25,a?25:5,5,wood);s.box(x,y,8,a?8:27,a?27:8,3,woodLight);
      }
    }
    if(j===2){
      s.cyl(0,0,0,13,2,'#afb97f',8);s.rod([1,0,36],[24,0,40],4,wood);
      s.rod([16,0,39],[16,0,15],1.4,'#ad8d60');s.rod([24,0,40],[24,0,15],1.4,'#ad8d60');s.box(20,0,14,13,6,2.7,'#dfac70');
    }
  }
  const trunk=(s,x,y,z,h,w,c=wood)=>s.cyl(x,y,z,w,h,c,7,.77);
  function branching(s,v,kind){
    const c=v[1], bark=kind==='birch'?'#e1d8bd':wood;
    trunk(s,0,0,0,44,4.8,bark);s.rod([0,0,25],[-10,-2,43],3.6,bark);s.rod([0,0,27],[10,4,45],4,bark);
    if(kind==='birch')for(let k=0;k<6;k++)s.rod([-2,2,k*5+4],[.6,2.5,k*5+5],1.4,'#817c70');
    const crowns=kind==='willow'?[[-11,-1,45,13,15],[9,-4,50,14,15],[2,7,45,13,14],[0,0,58,12,13]]:kind==='oak'?[[-11,0,48,14,12],[8,-7,50,17,13],[7,6,50,16,13],[-1,1,61,15,14]]:kind==='olive'?[[-13,-2,43,10,8],[9,3,45,11,8],[-4,5,50,10,8],[3,-4,56,9,8]]:[[-9,0,45,12,12],[10,-3,47,13,13],[2,6,49,12,11],[-1,-2,58,13,15]];
    for(const [k,b] of crowns.entries()) s.ball(...b,tone(c,[-9,2,0,11][k]));
    return crowns;
  }
  family('fruit','과일나무','landscape','object',{leaf:2,wood:1},orchard,['한 그루','둘레 의자','가지 그네'],(s,v,i,j)=>{
    treeBase(s,j);branching(s,v,'fruit');
    const count=[7,5,6,5,7,9,6,5][i];
    for(let k=0;k<count;k++){
      const a=2.4*k+i*.2,x=13*Math.cos(a),y=11*Math.sin(a),z=42+(k*7+i)%17,c=v[2],r=i===7?2.15:i===5?2.8:3.25;
      s.rod([x,y,z+1.5],[x+1,y,z+5],.85,wood);
      const kind=v[3],ry=kind==='oval'?1.45:kind==='flat'?.68:kind==='point'?1.23:1;
      s.ball(x,y,z,r,r*ry,c,kind==='pear'||kind==='point'?'pear':'round');
      if(kind==='pair'){s.rod([x+1,y,z+5],[x+3.5,y,z],.75,wood);s.ball(x+3.5,y,z,r,r,c);}
      if(kind==='peach')s.rod([x,y+.6,z-1],[x+.35,y+.7,z+1],.65,'#cf8182');
      if(kind==='flat')s.mark(x,y,z+1.85,1.75,leaf,4);
    }
  });
  family('grove','그늘 나무','landscape','object',{leaf:2,wood:1},shade,['한 그루','둘레 의자','가지 그네'],(s,v,i,j)=>{
    treeBase(s,j); const c=v[1],kind=v[2];
    if(kind==='palm'){
      trunk(s,0,0,0,50,4.8,'#b88c5d');
      for(let k=0;k<8;k++){
        const a=k*.785,dx=Math.cos(a),dy=Math.sin(a);
        s.face([[0,0,51],[dx*12-dy*4,dy*12+dx*4,61],[dx*25,dy*25,43],[dx*12+dy*4,dy*12-dx*4,54]],tone(c,k%3*8-5));
        s.rod([0,0,51],[dx*13,dy*13,57],1.2,'#adc184');
      }
      s.ball(2,1,49,3,3,'#af8855');return;
    }
    if(kind==='bamboo'){
      for(let k=0;k<6;k++){
        const x=[-9,-4,1,8,5,-1][k],y=[-2,6,0,-3,6,-7][k],h=41+9*(k%4);
        trunk(s,x,y,1,h,2,c);for(let z=12;z<h;z+=13){s.cyl(x,y,z,2.15,1.1,tone(c,-21),7);s.ball(x+(z%2?3:-3),y,z+3,5,2.8,leaf,'wisp');}
      }return;
    }
    branching(s,v,kind);
    for(let k=0;k<15;k++){
      const a=k*2.4+i*.6,x=Math.cos(a)*14,y=Math.sin(a)*12,z=41+(k*5)%23;
      if(kind==='willow'){s.rod([x,y,z+3],[x+1,y,z-8],1.2,c);s.ball(x+.7,y,z-5,2.7,5,tone(c,7),'wisp');}
      if(kind==='star')s.mark(x,y,z,3.4,tone(c,k%2?15:-10),5);
      if(kind==='cherry'||kind==='magnolia')petals(s,x,y,z,kind==='cherry'?1.9:2.8,kind==='cherry'?'#f6cbce':'#f2d7d7',kind==='cherry'?0:1);
      if(kind==='fan')s.face([[x-2,y,z+1],[x,y,z+3],[x+2,y,z+2],[x+.5,y,z-1]],'#eed27d');
      if(kind==='olive')s.ball(x,y,z,1.3,1.8,'#5a7160');
      if(kind==='oak'&&k%3===0){s.ball(x,y,z,1.7,2.2,'#c19a62');s.ball(x,y,z+1.2,1.8,1,'#92754f');}
    }
  });
  const clipped=[['공 모양'],['두 단 구슬'],['나선 고깔'],['별 꼭대기'],['하트 모양'],['토끼 모양'],['곰 모양'],['버섯 모양'],['세 단 전나무']];
  family('topiary','모양 나무','landscape','object',{leaf:2,clay:1},clipped,['토분 나무','나무 상자 나무','돌 받침 나무'],(s,v,i,j)=>{
    const z=pot(s,0,0,j,13);trunk(s,0,0,z,17,2.8);
    const h=z+22,c='#73a978';
    switch(i){
      case 0:s.ball(0,0,h,15,15,c);break;
      case 1:s.ball(0,0,h-3,13,11,c);s.ball(0,0,h+14,9,9,tone(c,6));break;
      case 2:s.cyl(0,0,h-11,14,34,c,12,.04);for(let k=0;k<21;k++){const a=k*.55,r=13-k*.5;s.ball(r*Math.cos(a),r*Math.sin(a),h-9+k*1.4,3.5,2.4,tone(c,11));}break;
      case 3:s.ball(0,0,h-4,10,8,c);s.mark(0,0,h+13,14,c,5);break;
      case 4:s.cyl(0,0,h-10,.65,15,c,10,17);s.ball(-5,1,h+7,8,8,c);s.ball(5,-1,h+7,8,8,c);break;
      case 5:s.ball(0,0,h-4,11,10,c);s.ball(0,0,h+8,9,8,c);s.ball(-3,1,h+19,3.4,10,c);s.ball(4,0,h+20,3,10,'#84b286');s.ball(1,8,h-6,4,4,'#a1c99b');break;
      case 6:s.ball(0,0,h-3,12,13,c);s.ball(0,0,h+12,10,9,c);s.ball(-6,2,h+18,4.5,4.5,c);s.ball(6,-2,h+18,4.5,4.5,c);s.ball(4,4,h+11,3.8,2.7,'#a0bd85');break;
      case 7:s.cyl(0,0,h-10,5,16,c,8,.86);s.ball(0,0,h+8,16,8,c);for(let k=0;k<5;k++)s.ball(Math.cos(k*2)*10,Math.sin(k*2)*8,h+12,2,1.1,'#afcc91');break;
      default:for(let k=0;k<3;k++)s.cyl(0,0,h-12+k*10,16-3.7*k,21-3*k,tone(c,k*5),10,0.03);
    }
  });
  const flowers=[
    ['튤립','#e88887',1,12],['해바라기','#f3c45d',4,24],['수국','#a69bd4',5,13],['라벤더','#a19acb',2,17],['장미','#d9818a',3,15],
    ['데이지','#f0e5bd',4,12],['은방울꽃','#ece9c8',6,13],['양귀비','#e88468',0,17],['수선화','#e9c455',7,14],['붓꽃','#9488c4',8,17],['코스모스','#eaaec3',0,20]];
  function bloom(s,x,y,z,item,size=1,lean=0) {
    const [,c,type,height]=item,top=z+height*size;
    s.rod([x,y,z],[x+lean,y,top],1.5*size,'#6c9669');
    s.ball(x-2.5*size,y,z+height*.4*size,4.3*size,2.8*size,leaf,'wisp');
    s.ball(x+2*size,y+1,z+height*.58*size,3.2*size,2.8*size,'#83a771','wisp');
    x+=lean;const r=(type===4&&height>20?6.2:4.2)*size;
    if(type===5){for(let k=0;k<6;k++){const a=k*2.4;s.ball(x+Math.cos(a)*r*.67,y+Math.sin(a)*r*.47,top+(k%3-1)*r*.45,r*.68,r*.65,tone(c,k%3*8));}return;}
    if(type===6){for(let k=0;k<3;k++){s.rod([x,y,top-k*2.5],[x+2+k*.6,y,top-k*3],.65,leaf);s.cyl(x+2+k*.6,y,top-k*3-2.8,1.8*size,3*size,c,7,.54);}return;}
    if(type===7){petals(s,x,y,top,r,c,4);s.ball(x+1,y+1,top,r*.39,r*.5,'#db9a49');return;}
    if(type===8){s.ball(x-2,y,top,r*.64,r*.84,c,'wisp');s.ball(x+2,y,top,r*.55,r*.78,tone(c,11),'wisp');s.ball(x,y,top+2,r*.53,r,c,'pear');return;}
    petals(s,x,y,top,r,c,type);
    if(type===4&&height>20)s.ball(x+.8,y+.8,top,r*.45,r*.42,'#89663f');
  }
  function smallBed(s,x,y,w,d){
    s.box(x,y,0,w,d,3,'#aba77f');s.box(x,y,3,w-3,d-3,1,'#8f7656');
  }
  family('flowerbed','꽃밭과 화분','landscape','object',{leaf:2,clay:1},flowers,['둥근 화단','창가 꽃상자','층층 꽃선반','꽃수레'],(s,v,i,j)=>{
    let spots=[];
    if(j===0){s.cyl(0,0,0,21,4,'#c6ad8b',10);s.cyl(0,0,4,18,1,'#8f795b',10);spots=[[-8,-5,5],[2,-7,5],[8,2,5],[-5,7,5],[0,0,5]];}
    if(j===1){s.box(0,0,1,42,16,12,'#b88562');s.box(0,0,12,44,18,3,'#d8ad80');s.box(0,0,15,40,14,1,'#897757');spots=[[-14,1,16],[-4,-2,16],[6,1,16],[14,0,16]];}
    if(j===2){for(let k=0;k<3;k++){const x=k*13-13,y=-k*4,z=k*5;s.box(x,y,0,13,12,z+3,woodLight);s.cyl(x,y,z+3,5.5,7,'#ce9172',9,1.2);spots.push([x,y,z+11]);}}
    if(j===3){s.box(0,0,7,32,18,10,'#c69668');s.box(0,0,17,34,20,2,'#e3b981');s.box(0,0,19,29,15,.8,'#806d50');for(const x of [-10,10])for(const y of [-9,9]){s.ball(x,y,5,4.6,4.6,'#907451');s.ball(x,y+Math.sign(y),5,2,2,brass);}s.rod([16,0,10],[26,0,16],2.5,wood);spots=[[-10,-2,20],[1,2,20],[10,-1,20]];}
    spots.forEach(([x,y,z],k)=>bloom(s,x,y,z,v,.81+(k%3)*.1,(k%2?1:-1)*1.4));
  });
  const crops=[['당근','#e79b5c','root'],['무','#e6dec8','rootfat'],['양배추','#8bb47b','round'],['딸기','#df8276','berry'],['토마토','#dd8267','vine'],['옥수수','#deb65b','corn'],['호박','#dfad65','squash'],['가지','#9982a7','long'],['상추','#8db678','leaf'],['버섯','#ca9372','cap']];
  function crop(s,x,y,z,v){
    const [,c,kind]=v;
    if(kind==='root'||kind==='rootfat'){
      s.ball(x,y,z+2.5,kind==='root'?2.8:4,3,c);for(let k=-1;k<2;k++)s.ball(x+k*2,y,z+6,2.2,4.7,leaf,'wisp');
    }else if(kind==='round'||kind==='leaf'){
      for(let k=0;k<5;k++){const a=k*1.256;s.ball(x+Math.cos(a)*2.2,y+Math.sin(a)*2.2,z+3+k%2,3.4,kind==='leaf'?5.8:3.2,tone(c,k*4-10),kind==='leaf'?'wisp':'round');}
    }else if(kind==='corn'){
      s.rod([x,y,z],[x,y,z+21],1.8,leaf);s.ball(x+1,y,z+11,2.7,5,c);s.ball(x-2,y,z+9,4.3,6,leaf,'wisp');s.mark(x,y,z+21,3,'#d9b477',3);
    }else if(kind==='cap'){
      s.cyl(x,y,z,2,5,'#e7d3af',8);s.ball(x,y,z+5.8,4.5,3.5,c);s.ball(x+.5,y,z+7,1,1,'#f1ddba');
    }else if(kind==='squash'){
      s.rod([x-4,y+2,z+1],[x+3,y-1,z+2],1.4,leaf);for(let k=-1;k<2;k++)s.ball(x+k*1.6,y,z+3,2.3,3.4,c);s.rod([x,y,z+5],[x+1,y,z+7],1.2,wood);
    }else{
      const h=kind==='vine'?14:9;s.rod([x,y,z],[x,y,z+h],1.4,leaf);
      for(let k=0;k<3;k++){s.ball(x+(k%2?2.5:-2.5),y,z+h-k*2.5,3.6,2.4,leaf,'wisp');s.ball(x+(k%2?-2:2),y+.8,z+h-k*2.5-2,kind==='berry'?1.9:2.5,kind==='long'?4:2.5,c,kind==='long'?'pear':'round');}
    }
  }
  family('kitchenGarden','텃밭','landscape','object',{leaf:2,wood:1},crops,['두둑 밭','상자 텃밭','계단 텃밭'],(s,v,i,j)=>{
    if(j===0){smallBed(s,0,0,35,27);for(const y of [-7,5]){s.box(0,y,4,31,5,2,'#ac8d63');for(const x of [-10,1,11])crop(s,x,y,6,v);}}
    if(j===1){s.box(0,0,0,33,25,11,'#bd936d');s.box(0,0,10,35,27,3,'#d4ad7d');s.box(0,0,13,30,22,1,'#8c765b');for(const x of [-8,6])for(const y of [-5,5])crop(s,x,y,14,v);s.rod([14,-8,11],[14,-8,25],1.8,wood);s.box(14,-8,24,7,1.7,4,'#e2c897');}
    if(j===2){for(let k=0;k<3;k++){const x=k*11-11,h=4+k*5;s.box(x,0,0,11,27,h,'#b2a183');s.box(x,0,h,10,23,1,'#96805e');for(const y of [-6,5])crop(s,x,y,h+1,v);}}
  });
  const foliage=[['알로에','spike'],['부채선인장','paddle'],['기둥선인장','arm'],['용설란','fan'],['고사리','fern'],['억새','plume'],['부들','reed'],['연잎','lily'],['갈대','grass']];
  family('foliage','잎과 풀','landscape','object',{leaf:2},foliage,['조약돌 화단','나무통 화분','돌 항아리'],(s,v,i,j)=>{
    let z;
    if(j===0){s.cyl(0,0,0,18,2,'#a9b187',11);for(let k=0;k<6;k++)stoneCluster(s,Math.cos(k)*14,Math.sin(k)*10,1,3.3,3.2,'#b4b3a1',k);z=3;}
    else if(j===1){s.cyl(0,0,0,11,16,woodLight,10,1.14);s.cyl(0,0,4,11.8,2,'#9c8a71',10);s.cyl(0,0,12,12.5,2,'#9c8a71',10);z=16;}
    else z=pot(s,0,0,2,14);
    const kind=v[1];
    if(kind==='paddle'){for(const [x,y,h,r] of [[0,0,7,6],[-5,0,15,5],[6,1,16,6],[9,2,25,4],[-8,-1,23,3]])s.ball(x,y,z+h,r,r*1.27,'#74a68b');petals(s,9,2,z+29,2.6,'#dd9a9f',3);return;}
    if(kind==='arm'){s.cyl(0,0,z,4,26,'#80af8d',9);s.ball(0,0,z+26,4.1,3,'#80af8d');for(const k of [-1,1]){s.rod([0,0,z+10+k*3],[k*8,0,z+14+k*3],4.5,'#78a785');s.rod([k*8,0,z+14+k*3],[k*8,0,z+21+k*3],4.5,'#78a785');}return;}
    for(let k=0;k<9;k++){
      const a=k*2.4,r=5+k%3*3,dx=Math.cos(a),dy=Math.sin(a),h=12+(k*7)%17;
      if(['spike','fan','grass'].includes(kind)){
        const w=kind==='grass'?1:kind==='fan'?3.8:2.8;
        s.face([[-dy*w,dx*w,z],[dx*r*.5-dy*w,dy*r*.5+dx*w,z+h*.55],[dx*r*1.3,dy*r*1.3,z+h],[dx*r*.5+dy*w,dy*r*.5-dx*w,z+h*.4]],tone('#75a47a',k%3*8));
      }else if(kind==='lily'){s.rod([0,0,z],[dx*r,dy*r,z+h*.62],1.25,leaf);s.cyl(dx*r,dy*r,z+h*.62,4+k%3,1.2,'#8cb784',10);}
      else {s.rod([dx,dy,z],[dx*r,dy*r,z+h],1.1,leaf);if(kind==='reed')s.ball(dx*r,dy*r,z+h,1.7,4.2,'#a77c58');if(kind==='plume')s.ball(dx*r,dy*r,z+h,2.5,6,'#e5cca4','wisp');if(kind==='fern')for(let t=2;t<8;t++)s.ball(dx*r*t/8+(t%2?2:-2),dy*r*t/8,z+h*t/8,3.3,1.8,tone(leaf,k%3*5),'wisp');}
    }
  });
  const fountain=[['조개 샘'],['세 단 분수'],['물항아리 샘'],['대나무 물길'],['돌폭포'],['새들의 샘'],['풍차 물레방아'],['연꽃 분수']];
  function pool(s,j){
    if(j===0){s.cyl(0,0,0,23,4,'#b9ad93',12);s.cyl(0,0,4,20,1.1,water,12);}
    if(j===1){s.box(0,0,0,37,33,6,'#d49e7d');s.box(0,0,6,33,29,.7,water);for(const x of [-15,-7,1,9,16])s.box(x,15,6,5.5,3,1.2,'#dfb293');}
    if(j===2){const b=ring(22,9,0,0,.2);s.solid(b,0,4,'#91a885');s.solid(b.map(([x,y])=>[x*.88,y*.82]),4,.9,water);for(let k=0;k<5;k++)stoneCluster(s,Math.cos(k*1.45)*18,Math.sin(k*1.45)*15,3,3.3+k%2,3.5,'#b8b7a7',k);}
  }
  function stream(s,x,y,z,x2,y2,z2){
    s.rod([x,y,z],[x2,y2,z2],2.6,'#94d6d9');s.ball(x2,y2,z2+.3,3.8,1.1,'#d5eeea');
  }
  family('waterworks','물가와 분수','landscape','object',{stone:2,glass:1},fountain,['둥근 물가','벽돌 물가','바위 물가'],(s,v,i,j)=>{
    pool(s,j);const z=6,c='#cfbe9e';
    switch(i){
      case 0: s.cyl(-3,-1,z,6,6,c,9);for(let k=0;k<7;k++) {const a=(k-3)*.34;s.rod([-3,-1,z+6],[-3+Math.sin(a)*12,-2,z+8+Math.cos(a)*10],3.6,'#e9c8ae');}stream(s,-2,0,z+11,3,5,z);break;
      case 1: for(let k=0;k<3;k++){s.cyl(0,0,z+k*8,2.7,7,c,8);s.cyl(0,0,z+5+k*8,8-k*1.6,3,k%2?'#a5c1b6':c,12,1.2);}s.ball(0,0,z+28,2.1,3.5,water);stream(s,6,1,z+8,9,4,z);break;
      case 2: s.cyl(-6,-5,z,6,9,'#c98f6f',10,1.3);s.cyl(-6,-5,z+9,8,6,'#d09674',10,.54);s.cyl(-6,-5,z+15,4.6,2.2,'#d3a384');s.cyl(-6,-5,z+17,3.2,.7,'#846e59');stream(s,-3,-1,z+14,4,7,z);break;
      case 3: for(const k of [-1,1])trunk(s,k*7,-4,z,13,1.7,'#a7ae72');s.rod([-11,-5,z+17],[9,-4,z+11],5,'#b8ba80');s.rod([-8,-5,z+16],[-5,-5,z+15],5.7,'#909e66');stream(s,9,-4,z+10,11,1,z);break;
      case 4: for(const [x,y,h,r] of [[-8,-6,15,11],[0,-7,9,8],[-9,3,7,7]])stoneCluster(s,x,y,z,r,h,'#a7afa3',r);stream(s,-4,-3,z+15,2,0,z+9);stream(s,2,0,z+9,7,4,z);break;
      case 5: s.cyl(0,0,z,6,10,c,9,.7);s.cyl(0,0,z+10,5,5,'#c8baa0',12,2);s.cyl(0,0,z+15,8.8,1,water);s.ball(-5,1,z+18,3.6,2.8,'#c69e73');s.ball(-3,1,z+21,2.3,2,'#b99877');s.mark(-1,1,z+20,1.6,'#dda453',3);break;
      case 6: trunk(s,-3,0,z,18,3.2);for(let k=0;k<8;k++){const a=k*Math.PI/4,x=Math.cos(a)*10,h=Math.sin(a)*10;s.rod([0,0,z+14],[x,0,z+14+h],1.4,wood);s.box(x,0,z+13+h,3.5,7,3.5,woodLight);}s.box(-9,-8,z+18,17,6,2,wood);stream(s,-1,-8,z+19,3,-4,z+10);break;
      case 7: for(let k=0;k<6;k++){const a=k*1.05;s.ball(Math.cos(a)*4,Math.sin(a)*4,z+8,4.6,6,'#e6a5b1','pear');}s.cyl(0,0,z,2.4,5,leaf);s.ball(0,0,z+12,3.3,2,'#e8bd71');stream(s,0,0,z+19,1,1,z+13);break;
    }
  });
  const rocks=[['동굴 바위'],['쌍둥이 바위'],['돌탑'],['수정 무리'],['현무암 기둥'],['암모나이트 바위'],['이끼 절벽'],['돌고리']];
  family('rockery','바위 정원','landscape','object',{stone:2,leaf:1},rocks,['풀섬','모래 정원','고사리 언덕'],(s,v,i,j)=>{
    if(j===0){s.cyl(0,0,0,20,3,'#a4b681',10);for(let k=0;k<5;k++)s.ball(Math.cos(k)*14,Math.sin(k)*12,4,3.6,2.4,leaf,'wisp');}
    if(j===1){s.box(0,0,0,37,32,2.3,'#bfac91');s.box(0,0,2.3,34,29,1,'#e8d6a6');for(let k=0;k<4;k++)s.rod([-14,k*5-8,3.5],[12,k*5-8,3.5],.7,'#cbb98e');}
    if(j===2){s.cyl(0,0,0,19,4,'#94a97b',9,.82);for(let k=0;k<7;k++){const x=Math.cos(k*2.4)*12,y=Math.sin(k*2.4)*11;s.rod([x,y,3],[x+3,y,11],1,leaf);s.ball(x+2,y,9,4.4,3.2,'#79a275','wisp');}}
    const z=4,c='#a6acaa';
    if(i===0){stoneCluster(s,-7,0,z,8,13,c);stoneCluster(s,8,0,z,6,14,c,2);s.box(0,0,z+12,23,11,6,'#a1ada8');}
    if(i===1){stoneCluster(s,-6,-2,z,10,18,'#a6afa6');stoneCluster(s,7,3,z,7,12,'#b8b7aa',2);}
    if(i===2){let h=z;for(let k=0;k<5;k++){const r=12-k*1.85;stoneCluster(s,k%2,0,h,r,4.7,c,k);h+=4.6;}}
    if(i===3){for(let k=0;k<6;k++){const a=k*2.4,x=Math.cos(a)*7,y=Math.sin(a)*7,h=11+k*2,c2=['#a799c2','#9ebcc8','#b6a5c4'][k%3];s.cyl(x,y,z,3.2+k%2,h,c2,5);s.cyl(x,y,z+h,3.2+k%2,5,tone(c2,8),5,.03);}}
    if(i===4){for(let k=0;k<8;k++){const a=k*2.4,r=k?7.3:0;s.cyl(Math.cos(a)*r,Math.sin(a)*r,z,4.6,8+(k*5)%16,'#9ba8ac',6);}}
    if(i===5){stoneCluster(s,0,0,z,12,14,c);let prev=[0,5,z+9];for(let k=1;k<=24;k++){const a=k*.42,r=k*.26,next=[Math.cos(a)*r,5.5,z+9+Math.sin(a)*r];s.rod(prev,next,1.5,'#d6c9a5');prev=next;}}
    if(i===6){for(let k=0;k<3;k++){const x=k*5-4,h=15-3*k;stoneCluster(s,x,0,z,8.5,h,c,k);s.ball(x,0,z+h,6.5,2.4,'#92ac77');}}
    if(i===7){for(let k=0;k<10;k++){const a=k*Math.PI/5;stoneCluster(s,Math.cos(a)*9,0,z+10+Math.sin(a)*10,4.3,4.6,tone(c,k%3*7),k);}}
  });
  const paving=[['둥근 징검돌'],['벽돌 길'],['통나무 디딤판'],['별무늬 타일'],['자갈길'],['조개 돌길'],['나뭇잎 디딤돌'],['판석 길']];
  const directions=['곧은 길','굽은 길','세 갈래','네거리'];
  family('footpath','오솔길과 디딤돌','landscape','ground',{stone:1},paving,directions,(s,v,i,j)=>{
    const arms=[[[1,0],[-1,0]],[[1,0],[0,1]],[[1,0],[-1,0],[0,1]],[[1,0],[-1,0],[0,1],[0,-1]]][j];
    function tile(x,y,k,dx,dy){
      if(i===0)s.cyl(x,y,0,4.4,2.4,'#b4b7a4',8);
      if(i===1){s.box(x-dy*2,y+dx*2,0,dx?5.8:2.8,dx?2.8:5.8,2.2,'#ce9b80');s.box(x+dy*2,y-dx*2,0,dx?5.8:2.8,dx?2.8:5.8,2.2,'#ddb094');}
      if(i===2){s.cyl(x,y,0,4.4,2.8,woodLight,9);s.cyl(x,y,2.8,2.3,.3,'#be9266',9);s.cyl(x,y,3.1,1.3,.2,'#dfb280',8);}
      if(i===3){s.box(x,y,0,6.6,6.6,1.9,'#9ab9b7');s.solid(ring(1,10,x,y).map(([a,b],q)=>[x+(a-x)*(q%2?1.1:2.7),y+(b-y)*(q%2?1.1:2.7)]),1.9,.2,'#f0d7a4');}
      if(i===4){for(let q=0;q<4;q++){const a=k*.8+q*1.9;stoneCluster(s,x+Math.cos(a)*2.3,y+Math.sin(a)*2.3,0,1.8+q%2,1.7,['#b4af9a','#c7bb9e','#a8ac9f','#c4b4a0'][q],q);}}
      if(i===5){s.cyl(x,y,0,4.5,1.8,'#dcc1ad',7);for(let q=-1;q<2;q++)s.rod([x-2,y-1,2.1],[x+2,y+q*2,2.1],.65,'#b59885');}
      if(i===6){s.solid([[x-5,y-2],[x-1,y-3],[x+4,y],[x+5,y+2],[x+1,y+3],[x-3,y+1]],0,1.8,'#99b387');s.rod([x-4,y-1,2],[x+3,y+1,2],.8,'#d1cf9f');}
      if(i===7){s.solid([[x-3,y-3],[x+2,y-3],[x+4,y-.5],[x+3,y+3],[x-3,y+2]],0,2.4,k%2?'#b9b6ad':'#acb2ab');}
    }
    tile(0,0,0,1,0);for(const [dx,dy] of arms)for(let k=1;k<=3;k++)tile(dx*k*6.6,dy*k*6.6,k,dx,dy);
  });
  // Fence construction follows the segment from end to end, including a true corner.
  function segment(s,a,b){
    const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
    const point=(t,z,d=0)=>[a[0]+dx*t-uy*d,a[1]+dy*t+ux*d,z];
    const beam=(t1,z1,t2,z2,w,c,d=0)=>s.rod(point(t1,z1,d),point(t2,z2,d),w,c);
    function panel(outline,c,d=0,thick=2.1){
      const front=outline.map(([t,z])=>point(t,z,d+thick/2)),back=outline.map(([t,z])=>point(t,z,d-thick/2));
      s.face(back,tone(c,-5));
      for(let k=0;k<front.length;k++){const n2=(k+1)%front.length;s.face([front[k],front[n2],back[n2],back[k]],tone(c,k%2?-13:-7));}
      s.face(front,c);
    }
    function post(t,h,c,width=3.5){
      const [x,y]=point(t,0);
      s.box(x,y,0,width,width,h,c);s.box(x,y,h-.5,width+1.15,width+1.15,1.5,tone(c,13));
    }
    return {point,beam,panel,post,len};
  }
  function fenceRoute(j){
    if(j===0)return [[[-22,0],[22,0]]];
    if(j===1)return [[[-20,-9],[12,-9]],[[12,-9],[12,16]]];
    if(j===2)return [[[-21,0],[-1,7]],[[-1,7],[21,0]]];
    return [[[-20,-10],[-20,8]],[[-20,8],[20,8]],[[20,8],[20,-10]]];
  }
  const fences=[['뾰족 말뚝'],['둥근 판자'],['튤립 판자'],['십자 목책'],['대나무'],['밧줄 기둥'],['가지 엮은'],['통나무'],['물결 널판'],['연필 말뚝']];
  const fenceForms=['일자 울타리','모퉁이 울타리','꺾임 울타리','세 면 울타리'];
  family('picket','정원 울타리','fences','edge',{wood:2},fences,fenceForms,(s,v,i,j)=>{
    for(const [a,b] of fenceRoute(j)){
      const S=segment(s,a,b), c=[woodLight,'#d9b892','#dba47e',wood,'#a8b378','#aa845e','#b69270',wood,'#d1ac84','#dab178'][i];
      const cnt=Math.max(3,Math.round(S.len/5.4));
      if(i===3||i===7){
        S.beam(0,5,1,5,i===7?4.4:2.8,c);S.beam(0,17,1,17,i===7?4.4:2.8,c);
        if(i===3)for(let k=0;k<2;k++){S.beam(k/2,5,(k+1)/2,17,2.5,woodLight);S.beam(k/2,17,(k+1)/2,5,2.5,woodLight);}
        if(i===7)S.beam(0,11,1,11,4.2,c);
      }else if(i===5||i===6){
        for(const h of [7,13])for(let k=0;k<6;k++){
          const z=k2=>h+(i===5?-3*Math.sin(k2*Math.PI/3):1.4*(k2%2?1:-1));S.beam(k/6,z(k),(k+1)/6,z(k+1),i===5?1.8:2.1,i===5?'#c6ab7c':c,i===6?k%2*.8:0);
        }
        S.post(.5,17,c,2.7);
        if(i===6)for(let k=1;k<cnt;k++)S.post(k/cnt,15,c,1.7);
      }else{
        S.beam(0,6,1,6,2.2,wood,-1);S.beam(0,13,1,13,2.2,wood,-1);
        for(let k=0;k<cnt;k++){
          const t=(k+.5)/cnt,w=.37/cnt,h=i===8?15+4*Math.cos(t*Math.PI*2):18+(k%2)*1.1;
          if(i===4){
            const p=S.point(t,0);s.cyl(p[0],p[1],0,1.8,h+1,c,8);for(const z of [6,13])s.cyl(p[0],p[1],z,2,.9,'#869765',8);
          }else{
            let top;
            if(i===2)top=[[t+w,h+2],[t+w*.5,h],[t,h+3],[t-w*.5,h],[t-w,h+2]];
            else if(i===1||i===8)top=[[t+w,h-1.2],[t+w*.6,h+.3],[t,h+.85],[t-w*.65,h+.3],[t-w,h-1.2]];
            else top=[[t+w,h-2.5],[t,h+1.5],[t-w,h-2.5]];
            S.panel([[t-w,1.7],[t+w,1.7],...top],tone(c,k%3*3));
            if(i===9){S.panel([[t-w,h-2.5],[t+w,h-2.5],[t,h+1.5]],'#ead4a4',.3,2.3);const p=S.point(t,h+.7);s.ball(...p,1,1.35,'#695f57');}
          }
        }
      }
      S.post(0,20.5,i===4?'#889f6f':wood,3.5);S.post(1,20.5,i===4?'#889f6f':wood,3.5);
    }
  });
  const gates=[['달문'],['오두막 문'],['쌍여닫이문'],['장미 아치문'],['성곽 문'],['동그라미 철문'],['농장 빗장문'],['격자 미닫이문'],['조개 부채문'],['초가 대문']];
  family('entrygate','대문과 아치','fences','edge',{wood:2,stone:1},gates,['등불 기둥','화분 기둥','새집 기둥'],(s,v,i,j)=>{
    const S=segment(s,[-19,0],[19,0]), c='#bd9270', metal='#718b83';
    for(const t of [0,1]){
      S.post(t,28,i===4?'#a8aaa4':c,5);const [x,y]=S.point(t,0);s.box(x,y,0,7,7,4,'#bab39b');
      if(j===0){s.box(x,y,29,4.2,4.2,5,'#f0d19c');s.solid(ring(3.8,4,x,y,.78),34,3,'#83938a',.05);}
      if(j===1){s.cyl(x,y,28,3,4,'#d19b78',8,1.3);petals(s,x,y,35,2.7,'#df9c9d',3);}
      if(j===2){s.box(x,y,29,6.3,5.2,6,'#c2a078');s.solid(ring(4.8,4,x,y,.78),35,3.4,'#b87e67',.04);s.ball(x+.7,y+2.7,32,1.25,1.25,'#74685a');}
    }
    if(i===0||i===3){
      const r=i===0?18:19;let prev=null;
      for(let k=0;k<=14;k++){const a=(i===0?-.74:0)+(i===0?4.62:Math.PI)*k/14;
        const p=[Math.cos(a)*r,0,(i===0?18:24)+Math.sin(a)*r];if(prev)s.rod(prev,p,i===0?4.7:3.5,i===0?'#dbbc92':woodLight);
        if(i===3&&k%2===0){s.ball(p[0],1,p[2],3,2,leaf,'wisp');petals(s,p[0],1,p[2]+.5,2.1,'#db8e98',3);}prev=p;
      }
      if(i===3){S.beam(.08,2,.08,24,2.3,wood);S.beam(.92,2,.92,24,2.3,wood);}
    } else if(i===1||i===9){
      const h=i===9?36:40;
      for(const depth of [-4,4]){S.beam(-.09,28,.5,h,3.4,wood,depth);S.beam(.5,h,1.09,28,3.4,wood,depth);}
      for(const side of [-1,1])s.face([[-23,-5,28],[0,-5,h],[0,5,h],[-23,5,28]].map(([x,y,z])=>[x*side,y,z]),i===9?'#d7ba80':'#c18472');
      S.panel([[.06,2],[.92,2],[.92,18],[.5,22],[.06,18]],woodLight);
      for(let k=1;k<7;k++)S.beam(k/7,4,k/7,17,1.2,'#b48c66',1.7);
      if(i===9)for(let k=0;k<11;k++){const t=k*.095;S.beam(t-.035,28+Math.sin(t*Math.PI)*7,t,29+Math.sin(t*Math.PI)*7,2,'#e0c389',3);}
    } else if(i===4){
      for(const t of [0,.24,.48,.72,.96])S.panel([[t,26],[t+.1,26],[t+.1,33],[t,33]],'#b7b9af');
      S.panel([[-.02,24],[1.02,24],[1.02,28],[-.02,28]],'#a4aaa6');
      for(let k=1;k<8;k++)S.beam(k/8,3,k/8,23,2.2,'#9c8e79');S.beam(.06,13,.94,13,2.5,wood);
    } else if(i===5){
      for(let k=1;k<8;k++){const t=k/8;S.beam(t,3,t,16+Math.sin(t*Math.PI)*7,1.45,metal);}
      S.beam(.04,4,.96,4,2.1,metal);S.beam(.06,16,.94,16,1.4,metal);
      let prev;for(let k=0;k<=14;k++){const a=k*Math.PI/7,p=[Math.cos(a)*6.5,0,15+Math.sin(a)*6.5];if(prev)s.rod(prev,p,1.8,metal);prev=p;}
    }else if(i===8){
      for(let k=0;k<9;k++){const t=k/8;S.beam(.5,2,t,16+Math.sin(t*Math.PI)*11,2.4,k%2?'#dca993':'#e7bba3');if(k)S.beam((k-1)/8,16+Math.sin((k-1)/8*Math.PI)*11,t,16+Math.sin(t*Math.PI)*11,2,'#cea48c');}
    }else{
      const split=i===2; const sections=split?[[.04,.48],[.52,.96]]:[[.04,.96]];
      for(const [a,b] of sections){
        const h=i===7?23:19;for(const z of [3,h])S.beam(a,z,b,z,2.6,wood);
        for(let k=0;k<=4;k++){const t=a+(b-a)*k/4;S.beam(t,3,t,h,i===7?1.65:2.6,woodLight);}
        if(i===7){for(const z of [9,16])S.beam(a,z,b,z,1.5,woodLight);}
        else{S.beam(a,3,b,h,3.1,wood,1);if(i===6)S.beam(a,h,b,3,2.5,wood,1);}
      }
    }
  });
  const masonry=[['줄눈 벽돌'],['무지개 조약돌'],['돌기둥 판벽'],['물결 기와'],['작은 성벽'],['꽃창 담장'],['통풍 블록'],['풀 얹은 흙벽']];
  const wallNames=['일자 담','모퉁이 담','꺾임 담','안뜰 담'];
  family('masonry','담벼락과 돌담','fences','edge',{stone:2,clay:1},masonry,wallNames,(s,v,i,j)=>{
    for(const [a,b] of fenceRoute(j)){
      const S=segment(s,a,b), c=['#c68e76','#b5b4a2','#b4b3a7','#d2b89d','#aeb3ae','#d9bb9e','#c49f88','#bd9b76'][i],h=i===4?21:17;
      if(i===0||i===4){
        S.panel([[0,0],[1,0],[1,h],[0,h]],tone(c,-16),0,5);
        for(let row=0;row<3;row++)for(let k=-1;k<5;k++){const lo=Math.max(0,(k+(row%2)*.5)/4),hi=Math.min(1,(k+1+(row%2)*.5)/4);if(hi-lo>.04)S.panel([[lo+.008,row*h/3+.45],[hi-.008,row*h/3+.45],[hi-.008,(row+1)*h/3-.4],[lo+.008,(row+1)*h/3-.4]],tone(c,k%3*5),0,5.7);}
        if(i===4)for(let k=0;k<4;k++)S.panel([[k/4,h],[k/4+.13,h],[k/4+.13,h+4],[k/4,h+4]],c,0,5.5);
      }else if(i===1){
        S.panel([[0,0],[1,0],[1,13],[0,13]],'#aeaa99',0,4);
        for(let row=0;row<3;row++)for(let k=0;k<6;k++){const t=(k+.5+(row%2)*.16)/6,[x,y]=S.point(t,row*4.8+2.8);stoneCluster(s,x,y,row*4.8,3.9,5.3,tone(c,(k+row)%3*6),k+row);}
      }else if(i===5||i===6){
        S.panel([[0,0],[1,0],[1,4],[0,4]],c,0,4.5);S.panel([[0,15],[1,15],[1,18],[0,18]],c,0,4.5);
        for(let k=0;k<4;k++){const lo=k/4;S.post(lo,16,c,2.8);if(i===5){const p=S.point(lo+.125,10);s.mark(...p,3.6,'#ba987d',4);}else S.beam(lo,4,lo+.25,16,2.3,c);}
      }else{
        S.panel([[0,0],[1,0],[1,h],[0,h]],c,0,5);
        if(i===2){for(const t of [0,.5,1])S.post(t,h+3,'#a4aaa2',5.2);S.beam(0,6,1,6,1.5,'#babcb0',3);}
        if(i===3){for(let k=0;k<9;k++)S.panel([[k/9,h],[(k+1)/9,h],[(k+1)/9,h+2],[(k+.5)/9,h+4],[k/9,h+2]],k%2?'#819e9d':'#99ada5',0,6.4);}
        if(i===7){S.beam(0,h+1,1,h+1,4.1,'#87a473');for(let k=0;k<7;k++){const p=S.point((k+.4)/7,h+2);s.ball(...p,3.5,2,'#94ad7e','wisp');}}
      }
    }
  });
  const trellis=[['부채꼴'],['벌집'],['마름모'],['둥근 아치'],['사다리'],['창살'],['삼각'],['물결']];
  family('trellis','덩굴 가림막','fences','edge',{wood:1,leaf:2},trellis,['나팔꽃 가림막','포도 가림막','콩깍지 가림막'],(s,v,i,j)=>{
    const S=segment(s,[-17,0],[17,0]),c='#bd9b70';S.post(0,29,c);S.post(1,29,c);
    S.beam(0,4,1,4,2.4,c);
    if(i===0){for(let k=0;k<8;k++)S.beam(.5,4,k/7,23+Math.sin(k/7*Math.PI)*8,1.9,c);S.beam(0,16,1,16,1.5,c);}
    if(i===1){for(let row=0;row<2;row++)for(let k=0;k<3;k++){const mid=(k+.5)/3,z=9+row*10;let prev=null;for(let q=0;q<=6;q++){const a=Math.PI*q/3,p=S.point(mid+Math.cos(a)*.15,z+Math.sin(a)*5.7);if(prev)s.rod(prev,p,1.5,c);prev=p;}}}
    if(i===2){for(let row=0;row<2;row++)for(let k=0;k<3;k++){const a=k/3,b=(k+1)/3,mid=(a+b)/2,z=4+row*11;S.beam(a,z+5.5,mid,z+11,1.6,c);S.beam(mid,z+11,b,z+5.5,1.6,c);S.beam(b,z+5.5,mid,z,1.6,c);S.beam(mid,z,a,z+5.5,1.6,c);}}
    if(i===3||i===7){for(let k=0;k<12;k++){const t=k/12,h=t2=>i===3?23+9*Math.sin(Math.PI*t2):26+4*Math.sin(2*Math.PI*t2);S.beam(t,h(t),t+1/12,h(t+1/12),2.3,c);if(k%3===0)S.beam(t,4,t,h(t),1.6,c);}S.beam(0,13,1,13,1.5,c);}
    if(i===4){for(const z of [8,15,22,29])S.beam(.06,z,.94,z,2.4,c);S.beam(.18,4,.18,30,1.8,c);S.beam(.82,4,.82,30,1.8,c);}
    if(i===5){for(let k=1;k<7;k++)S.beam(k/7,4,k/7,28,1.7,c);for(const z of [11,21,28])S.beam(0,z,1,z,1.65,c);}
    if(i===6){for(let k=0;k<3;k++){S.beam(k/3,5,(k+.5)/3,27,2.1,c);S.beam((k+.5)/3,27,(k+1)/3,5,2.1,c);}S.beam(0,23,1,23,1.4,c);}
    for(let k=0;k<14;k++){const t=k/14,z=5+k*1.6+Math.sin(k*.9)*3,p=S.point(t,z,1.8),p2=S.point((k+1)/14,5+(k+1)*1.6+Math.sin((k+1)*.9)*3,1.9);
      s.rod(p,p2,1.5,leaf);s.ball(p[0],p[1]+.65,p[2]+1.4,2.9,2,'#81a675','wisp');
      if(k%3===1&&j===0){s.cyl(p[0],p[1],p[2]+1,1.2,3,'#a091cc',7,2.1);s.ball(p[0],p[1],p[2]+4,1.2,.8,'#eee5c9');}
      if(k%4===1&&j===1){for(let q=0;q<4;q++)s.ball(p[0]+(q===3?0:q-1)*1.2,p[1]+1,p[2]-(q===3?3:1),1.65,1.8,'#9e84a9');}
      if(k%3===1&&j===2)s.ball(p[0]+.7,p[1]+1,p[2]-2,1.5,3.5,'#a8bb78','pear');
    }
  });
  const lampTypes=[['유리집'],['나팔꽃'],['둥근 달'],['별빛'],['버섯갓'],['풍선'],['촛불'],['종 모양']];
  function luminaire(s,x,y,z,i){
    const glow='#f8d79b',c='#82978e';
    if(i===0){s.box(x,y,z,7,7,8,glow);s.box(x,y,z-.4,8,8,1.5,c);s.solid(ring(6.5,4,x,y,.785),z+8,4,c,.04);for(const a of [-1,1])for(const b of [-1,1])s.rod([x+a*3.5,y+b*3.5,z],[x+a*3.5,y+b*3.5,z+8],.8,c);}
    if(i===1){for(let k=0;k<5;k++){const a=k*1.26;s.ball(x+Math.cos(a)*2.8,y+Math.sin(a)*2.8,z+4,3.2,4.5,'#eab7b3','pear');}s.ball(x,y,z+4,2,2,glow);}
    if(i===2){s.ball(x,y,z+6,6.5,6.5,'#f3d792');s.ball(x-2,y+.7,z+7,1.1,1.3,'#ded09d');}
    if(i===3){s.mark(x,y,z+6,8,'#ebbc79',5);s.mark(x,y+.6,z+6,5,'#fce2a7',5);}
    if(i===4){s.ball(x,y,z+3,3,3.7,glow);s.cyl(x,y,z+6,8,5,'#c88673',12,.28);for(let k=0;k<3;k++)s.ball(x+Math.cos(k*2)*4,y+Math.sin(k*2)*3,z+8,1.15,.7,'#eee0bd');}
    if(i===5){s.ball(x,y,z+8,5.6,7,'#f2c9b2','pear');s.cyl(x,y,z,2.2,1.8,c,6);s.rod([x-2,y,z+1],[x-3,y,z+6],.7,c);s.rod([x+2,y,z+1],[x+3,y,z+6],.7,c);}
    if(i===6){s.cyl(x,y,z,3.5,6,'#e7cb9b',9);s.ball(x,y,z+9,2,3.3,'#f2ba76','pear');s.cyl(x,y,z-.4,5,.9,c);}
    if(i===7){s.cyl(x,y,z+2,7,7,'#d6b378',11,.28);s.ball(x,y,z+1,3,2.3,glow);s.ball(x,y,z+10,1.4,1.5,c);}
  }
  family('yardlight','정원 등불','landscape','object',{metal:1,glass:1},lampTypes,['발밑 정원등','두 팔 가로등','문 위 등불'],(s,v,i,j)=>{
    const c='#82958a';
    if(j===0){s.cyl(0,0,0,8.5,3,'#b2b2a1',8);s.cyl(0,0,3,2.5,9,c,8);luminaire(s,0,0,12,i);}
    if(j===1){s.cyl(0,0,0,7,3,'#aaa998',8);s.cyl(0,0,3,2.4,31,c,9);s.ball(0,0,35,2.7,2,brass);for(const k of [-1,1]){s.rod([0,0,23],[k*10,0,30],2.2,c);s.rod([k*10,0,30],[k*10,0,33],1.8,c);luminaire(s,k*10,0,33,i);}}
    if(j===2){for(const x of [-14,14]){s.box(x,0,0,5,5,25,wood);s.box(x,0,0,7,7,3,'#b1afa1');}s.box(0,0,25,35,5,3,woodLight);s.rod([0,0,19],[0,0,25],1.8,c);luminaire(s,0,0,11,i);}
  });
  const seats=[['통나무'],['바퀴 달린'],['물결 등받이'],['조개 등받이'],['나뭇잎 등받이'],['피아노 건반'],['그루터기'],['공원 철제']];
  family('gardenSeat','쉼터와 벤치','landscape','object',{wood:2,leaf:1},seats,['긴 의자','차양 쉼터','꽃상자 쉼터'],(s,v,i,j)=>{
    const S=segment(s,[-17,-4],[17,-4]),c=i===7?'#8eaa9c':woodLight;
    if(i===6){for(const x of [-10,10]){s.cyl(x,0,0,7.5,8,wood,9);s.cyl(x,0,8,8,2.1,woodLight,9);s.cyl(x,0,10.1,3.6,.3,'#c39869',8);}}
    else{
      for(const x of [-12,12])for(const y of [-4,4]){
        if(i===1){s.ball(x,y,4.2,4.4,4.4,'#978269');s.ball(x,y+Math.sign(y),4.2,1.7,1.7,'#cbae77');}
        else if(i===0)s.cyl(x,y,0,3.1,9,wood,8);
        else s.box(x,y,0,2.8,2.8,9,i===7?'#778d85':wood);
      }
      for(const y of [-4,0,4])s.box(0,y,9,33,3.7,2.6,c);
      if(i===5){for(let k=0;k<10;k++){const x=k*3.15-14.2;s.box(x,0,11.6,2.9,10,.9,'#e9ddc5');if(k%4!==2)s.box(x+1,-2,12.5,1.6,5,.8,'#716d68');}}
      if(i!==0&&i!==5){
        S.post(.08,20,wood,2.6);S.post(.92,20,wood,2.6);
        if(i===2)for(let k=0;k<10;k++){const h=t=>19+3*Math.sin(t*Math.PI*2);S.beam(k/10,h(k/10),(k+1)/10,h((k+1)/10),3.7,c);}
        else if(i===3)for(let k=0;k<7;k++)S.beam(.5,12,k/6,17+Math.sin(Math.PI*k/6)*6,2.8,'#dbaf97');
        else if(i===4)for(let k=0;k<5;k++){const p=S.point((k+.5)/5,18);s.ball(...p,4.2,3.2,'#a3b487','wisp');}
        else {S.beam(0,16,1,16,2.8,c);S.beam(0,20,1,20,2.8,c);}
      }
    }
    if(j===1){for(const x of [-17,17])s.rod([x,-6,0],[x,-6,31],2.5,wood);for(let k=0;k<6;k++){const a=-20+k*6.7,b=a+6.8;s.face([[a,-11,31],[b,-11,31],[b,0,35],[a,0,35]],k%2?'#efcc9d':'#d9a38d');s.face([[a,0,35],[b,0,35],[b,10,30],[a,10,30]],k%2?'#f4d8ad':'#e1b29c');}}
    if(j===2){for(const k of [-1,1]){s.box(k*20,0,0,7,11,8,'#c39876');for(let q=0;q<3;q++)bloom(s,k*20,q*3-3,8,flowers[q],.42);}}
  });
  const spans=[['판자'],['밧줄'],['통나무'],['무지개 아치'],['돌 아치'],['꽃잎 징검'],['기와'],['유리창']];
  family('footbridge','개울 다리','landscape','object',{wood:2,stone:1},spans,['작은 다리','돌계단 다리','덩굴 지붕 다리'],(s,v,i,j)=>{
    // Open space under the span stays visible, including beneath the arch.
    const span=17, deck=t=>i===3||i===4?6+7*Math.sin(Math.PI*t):i===1?8-3*Math.sin(Math.PI*t):7;
    for(const x of [-span,span])for(const y of [-5,5])s.box(x,y,0,3.8,3.8,7,'#a59981');
    if(i===4){
      for(const y of [-5,5]){
        const S=segment(s,[-span,y],[span,y]);for(let k=0;k<9;k++){const t=k/9,b=(k+1)/9;
          S.panel([[t,Math.max(0,deck(t)-4)],[b,Math.max(0,deck(b)-4)],[b,deck(b)+1],[t,deck(t)+1]],k%2?'#b8b9ad':'#aab1a9',0,2.4);
        }
      }
    }
    if(i===2){for(let k=-1;k<2;k++)s.rod([-span,k*4,8],[span,k*4,8],4.2,k%2?'#bb936c':'#caa077');}
    else for(let k=0;k<9;k++){
      const t=(k+.5)/9,x=(t-.5)*span*2,h=deck(t);
      if(i===5){s.cyl(x,Math.sin(k*2)*1.8,h-4,4.8,4,'#b6b8a5',6);s.mark(x,Math.sin(k*2)*1.8,h+.2,1.7,'#e8cfb4',5);}
      else if(i===7){s.box(x,0,h,3.5,11.8,1.7,'#b2d7d3');s.box(x,-5.8,h+.2,3.6,1.4,1.9,'#8b9f9c');s.box(x,5.8,h+.2,3.6,1.4,1.9,'#8b9f9c');}
      else if(i===6){for(const y of [-3,3])s.box(x,y,h,3.5,5.8,2.4,(k+(y>0))%2?'#91aba3':'#b1bbad');}
      else s.box(x,0,h,3.6,13.5,2.1,i===4?'#c3c0ad':i===3?'#d79c85':k%2?woodLight:'#d0a278');
    }
    if(i===0||i===1||i===3||i===7)for(const y of [-6.7,6.7]){
      const S=segment(s,[-span,y],[span,y]),c=i===7?'#92a8a0':i===3?'#c18471':wood;
      for(const t of [0,.5,1])S.post(t,deck(t)+9,c,1.9);
      for(let k=0;k<8;k++){
        const a=k/8,b=(k+1)/8,h=t=>deck(t)+8-(i===1?3*Math.abs(Math.sin(t*2*Math.PI)):0);
        S.beam(a,h(a),b,h(b),i===1?1.2:1.7,i===1?'#c6a779':c);
      }
    }
    if(j===1)for(const u of [-1,1])for(let k=0;k<2;k++)s.box(u*(19+k*3.7),0,0,4.1,14,5-k*2.5,k?'#b5b4a4':'#c3bdab');
    if(j===2){
      for(const x of [-14,14])for(const y of [-7,7])s.box(x,y,deck((x+span)/(2*span)),2.2,2.2,21,wood);
      for(const y of [-7,7])s.box(0,y,27,33,2.2,2.2,woodLight);
      for(const x of [-15,-8,0,8,15]){s.box(x,0,29,2.3,18,1.8,woodLight);s.ball(x,6,31.5,3.9,2.7,'#8daa79','wisp');}
      for(let k=0;k<6;k++){const x=k*5.5-14;s.rod([x,-5,30],[x+3,-4,31.2],1.2,leaf);s.ball(x,-4,31,2.8,1.9,leaf,'wisp');if(k%2)petals(s,x,-4,32,1.6,'#dca6a8',3);}
    }
  });
  (window.EXTRA_LIBS ||= []).push({key:'green',families});
})();
