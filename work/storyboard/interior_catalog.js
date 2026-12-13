// Toy furniture drawn from buildable profiles. The same geometry drives the catalogue and all four views.
(() => {
  const TAU = Math.PI * 2;
  const C = {
    oak:'#c48f61', honey:'#e6af73', cream:'#ffebc8', white:'#fff4df', ink:'#41515c',
    brass:'#deac4f', teal:'#74b9ae', pine:'#448d83', blush:'#e8a19e', plum:'#a985a8',
    blue:'#86b5c8', ocean:'#548aa2', butter:'#ecd081', moss:'#8fb587', red:'#c76e65',
    brown:'#93684d', iris:'#a8a4c9', orange:'#e39867', glass:'#a3d8d6', soil:'#785d48'
  };
  const schemes = [
    [C.teal,C.pine,C.butter],[C.blush,C.red,C.cream],[C.blue,C.ocean,C.butter],
    [C.plum,'#826a8e',C.blush],[C.moss,'#67865e',C.butter],[C.orange,'#b97956',C.teal],
    [C.iris,'#827fa5',C.cream],[C.butter,'#cf9b53',C.blue]
  ];
  const shadeCache = new Map();
  function tone(c,n) {
    const key=c+n;
    if (!shadeCache.has(key)) {
      const rgb=parseInt(c.slice(1),16);
      const s=[16,8,0].map(k=>Math.max(0,Math.min(255,Math.round(((rgb>>k)&255)*n))).toString(16).padStart(2,'0'));
      shadeCache.set(key,'#'+s.join(''));
    }
    return shadeCache.get(key);
  }
  function area(points) {
    return points.reduce((sum,p,i)=>{const q=points[(i+1)%points.length];return sum+p[0]*q[1]-p[1]*q[0];},0)/2;
  }
  const ring=(a,b,n=12,offset=0)=>Array.from({length:n},(_,i)=>[a*Math.cos(TAU*i/n+offset),b*Math.sin(TAU*i/n+offset)]);
  function rounded(w,d,r=3) {
    const x=w/2,y=d/2,rr=Math.min(x*.9,y*.9,r);
    return [[-x+rr,-y],[x-rr,-y],[x,-y+rr],[x,y-rr],[x-rr,y],[-x+rr,y],[-x,y-rr],[-x,-y+rr]];
  }
  const star=(w,h,n=5,inner=.5)=>Array.from({length:n*2},(_,i)=>{const t=i*Math.PI/n-Math.PI/2,k=i%2?inner:1;return [Math.cos(t)*w*k,Math.sin(t)*h*k];});
  function scallop(w,h,n,size=.18) {
    return Array.from({length:n*5},(_,i)=>{const t=TAU*i/(n*5),q=1-size/2+size*Math.cos(n*t)/2;return [w*q*Math.cos(t),h*q*Math.sin(t)];});
  }
  const fit=(pts,x,y,w,h)=>pts.map(([a,b])=>[x+a*w,y+b*h]);
  class Drawing {
    constructor(a){this.angle=a&3;this.faces=[];}
    coords(x,y) {return [[x,y],[-y,x],[-x,-y],[y,-x]][this.angle];}
    face(vertices,fill,edge=true) {
      const points=vertices.map(([x,y,z])=>{const [u,v]=this.coords(x,y);return [60+(u-v)*.87,97+(u+v)*.34-z*.93,u+v+z*.73];});
      if(area(points)<.12)return;
      const d=points.reduce((s,p)=>s+p[2],0)/points.length;
      const [a,b]=points;
      let dx=0,dy=0;
      for(const c of points.slice(2)){
        const ex=b[0]-a[0],ey=b[1]-a[1],fx=c[0]-a[0],fy=c[1]-a[1],den=ex*fy-ey*fx;
        if(Math.abs(den)<.001)continue;
        dx=((b[2]-a[2])*fy-ey*(c[2]-a[2]))/den;
        dy=(ex*(c[2]-a[2])-(b[2]-a[2])*fx)/den;
        break;
      }
      const xs=points.map(q=>q[0]),ys=points.map(q=>q[1]);
      const path='<path d="M'+points.map(p=>p.slice(0,2).map(q=>Number(q.toFixed(1))).join(' ')).join('L')+'Z" fill="'+fill+'" stroke="'+tone(fill,edge?.76:.96)+'" stroke-width="'+(edge?.62:.35)+'" stroke-linejoin="round"/>';
      this.faces.push({d,path,points,dx,dy,c:a[2]-dx*a[0]-dy*a[1],x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)});
    }
    shell(lo,hi,c) {
      this.face(lo.slice().reverse(),tone(c,.84));
      for(let i=0;i<lo.length;i++){
        const j=(i+1)%lo.length, [ux,uy]=this.coords(lo[j][0]-lo[i][0],lo[j][1]-lo[i][1]);
        const light=uy-ux;
        const vz=lo[j][2]-lo[i][2];
        this.face([lo[i],lo[j],hi[j],hi[i]],tone(c, .86+.16*(light+vz*.48)/(Math.abs(ux)+Math.abs(uy)+Math.abs(vz)+.001)));
      }
      this.face(hi,c);
    }
    footprint(x,y,z,pts,h,c,top=1) {
      if(area(pts)<0)pts=pts.slice().reverse();
      this.shell(pts.map(([a,b])=>[x+a,y+b,z]),pts.map(([a,b])=>[x+a*top,y+b*top,z+h]),c);
    }
    panel(x,y,z,pts,thick,c) {
      if(area(pts)>0)pts=pts.slice().reverse();
      this.shell(pts.map(([a,b])=>[x+a,y-thick/2,z+b]),pts.map(([a,b])=>[x+a,y+thick/2,z+b]),c);
    }
    box(x,y,z,w,d,h,c,rad=0) {this.footprint(x,y,z,rad?rounded(w,d,rad):[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]],h,c);}
    disk(x,y,z,w,d,h,c,n=12,top=1) {this.footprint(x,y,z,ring(w/2,d/2,n),h,c,top);}
    badge(x,y,z,w,h,c,n=12) {this.panel(x,y,z,ring(w/2,h/2,n),1,c);}
    tube(a,b,r,c) {
      const v=b.map((x,i)=>x-a[i]),len=Math.hypot(...v);
      if(!len)return;
      const n=v.map(x=>x/len),e=Math.abs(n[2])>.9?[1,0,0]:[-n[1],n[0],0];
      const el=Math.hypot(...e),u=e.map(x=>x/el);
      const t=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];
      const ends=p=>ring(r,r,6).map(([x,y])=>p.map((q,i)=>q+x*u[i]+y*t[i]));
      this.shell(ends(a),ends(b),c);
    }
    finish(){
      // Compare depth where two surfaces overlap. A shelf face's centre can be closer
      // to the viewer than a book standing on its back corner.
      const faces=this.faces.sort((a,b)=>a.d-b.d),n=faces.length;
      const before=new Int32Array(n),edges=Array.from({length:n},()=>[]);
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
        const a=faces[i],b=faces[j];
        const l=Math.max(a.x0,b.x0),r=Math.min(a.x1,b.x1),t=Math.max(a.y0,b.y0),bt=Math.min(a.y1,b.y1);
        if(r-l<.12||bt-t<.12)continue;
        const sample=overlapPoint(a.points,b.points,l,r,t,bt);
        if(!sample)continue;
        const delta=(b.dx-a.dx)*sample[0]+(b.dy-a.dy)*sample[1]+b.c-a.c;
        if(Math.abs(delta)<.018)continue;
        const lo=delta>0?i:j,hi=delta>0?j:i;edges[lo].push(hi);before[hi]++;
      }
      const out=[];
      for(let step=0;step<n;step++){
        let next=-1,best=Infinity;
        for(let i=0;i<n;i++)if(before[i]>=0&&before[i]<best){
          best=before[i];next=i;if(!best)break;
        }
        before[next]=-1;out.push(faces[next].path);
        for(const after of edges[next])if(before[after]>0)before[after]--;
      }
      return out.join('');
    }
  }
  function contains(pts,x,y) {
    let yes=false;
    for(let i=0,j=pts.length-1;i<pts.length;j=i++){
      const a=pts[i],b=pts[j];
      if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;
    }
    return yes;
  }
  function overlapPoint(a,b,l,r,t,bt) {
    const x=(l+r)/2,y=(t+bt)/2;
    if(contains(a,x,y)&&contains(b,x,y))return [x,y];
    for(const p of a)if(p[0]>l-.01&&p[0]<r+.01&&p[1]>t-.01&&p[1]<bt+.01&&contains(b,p[0],p[1]))return p;
    for(const p of b)if(p[0]>l-.01&&p[0]<r+.01&&p[1]>t-.01&&p[1]<bt+.01&&contains(a,p[0],p[1]))return p;
    for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){
      const p=a[i],q=a[(i+1)%a.length],v=b[j],w=b[(j+1)%b.length];
      const ax=q[0]-p[0],ay=q[1]-p[1],bx=w[0]-v[0],by=w[1]-v[1],den=ax*by-ay*bx;
      if(Math.abs(den)<.02)continue;
      const u=((v[0]-p[0])*by-(v[1]-p[1])*bx)/den, k=((v[0]-p[0])*ay-(v[1]-p[1])*ax)/den;
      if(u>.001&&u<.999&&k>.001&&k<.999)return [p[0]+u*ax,p[1]+u*ay];
    }
    return null;
  }
  function feet(s,w,d,z,h,style=0){
    for(const x of [-w/2,w/2])for(const y of [-d/2,d/2]){
      if(style===1)s.tube([x*1.14,y*1.12,z],[x,y,z+h],2.25,C.oak);
      else s.box(x,y,z,4.5,4.5,h,C.oak,1.2);
    }
  }
  function slats(s,w,d,y,z,h,c,spacing=9) {
    const n=Math.max(2,Math.ceil(w/spacing));
    for(let k=0;k<n;k++)s.box((k/(n-1)-.5)*w,y,z,3.3,d,h,c,1);
  }
  const BOOKS=[C.teal,C.red,C.butter,C.ocean,C.iris];
  function books(s,x,y,z,count,seed=0,scale=1) {
    for(let i=0;i<count;i++){
      const xx=x+i*3.8*scale,h=(9+(i*5+seed*2)%6)*scale,col=BOOKS[(i+seed)%BOOKS.length];
      s.box(xx,y,z,3.3*scale,7*scale,h,col);
      s.box(xx,y+3.58*scale,z+2*scale,2.7*scale,.5*scale,1.2*scale,C.cream);
    }
  }
  function flower(s,x,y,z,size=1) {
    s.disk(x,y,z,7*size,7*size,6*size,C.orange,8,1.3);
    s.tube([x,y,z+5*size],[x,y,z+16*size],.7*size,C.pine);
    s.panel(x-1.8*size,y,z+11*size,fit([[-1,0],[0,.6],[1,0],[.1,-.5]],0,0,3*size,3*size),1,C.moss);
    s.panel(x,y,z+17*size,scallop(4*size,4*size,5,.45),1.3,C.blush);
    s.badge(x,y+1,z+17*size,2.5*size,2.5*size,C.butter,8);
  }
  function cup(s,x,y,z,cl=C.teal,k=1) {
    s.disk(x,y,z,5*k,5*k,5.5*k,cl,8,1.25);
    s.disk(x,y,z+5.6*k,4.5*k,4.5*k,.38,C.brown,8);
    s.tube([x+2.2*k,y,z+4*k],[x+4.4*k,y,z+3.7*k],.8*k,cl);
    s.tube([x+4.4*k,y,z+3.7*k],[x+2.8*k,y,z+1*k],.8*k,cl);
  }
  const families=[];
  function group(key,name,profiles,types,draw,baseCost,layer='object'){
    types.forEach(([type,noun,extra],j)=>{
      const family={key:key+'-'+type,name:noun,group:'interior',cost:extra||baseCost,layer,
        variants:profiles.map(([id,label],i)=>({key:id,name:label+' '+noun,i})),
        model(v,pen) {
          const s=new Drawing(0);
          s.face=pen.face;
          draw(s,type,v.i,schemes[(v.i+3*j)%schemes.length]);
        },
        draw(v,a) {const s=new Drawing(a),p=schemes[(v.i+3*j)%schemes.length];draw(s,type,v.i,p);return s.finish();}
      };
      families.push(family);
    });
  }
  const list=s=>s.split('|').map(a=>a.split('~'));
  const backs=list('bow~무지개 아치|ears~토끼 귀|rungs~사다리살|shell~조개 부채|crown~세 봉우리 왕관|cloud~구름 봉우리|weave~바둑 격자|house~작은 지붕|piano~피아노 건반|petals~꽃잎 부채|peaks~숲속 산봉우리|heart~통통 하트');
  function head(s,x,y,z,w,h,i,p) {
    const board=(pts,cl=p[0],dy=0,d=3)=>s.panel(x,y+dy,z,fit(pts,0,0,w/2,h),d,cl);
    const stick=(a,b,cl=p[1],r=1.7)=>s.tube([x+a[0]*w/2,y,z+a[1]*h],[x+b[0]*w/2,y,z+b[1]*h],r,cl);
    const foot=[[-1,-.06],[1,-.06]];
    if (i===0){
      for(let j=0;j<3;j++) {
        const scale=1-j*.19;
        const arc=Array.from({length:11},(_,k)=>[Math.cos(k*Math.PI/10)*scale,.10+Math.sin(k*Math.PI/10)*scale*.87]);
        for(let k=1;k<arc.length;k++)stick(arc[k-1],arc[k],[p[1],p[2],p[0]][j],2.1);
      }
    }else if(i===1){
      board([...foot,[.91,.39],[.53,.52],[-.53,.52],[-.91,.39]]);
      for(const side of [-1,1]){
        const xx=x+side*w*.23;
        s.panel(xx,y,z+h*.7,ring(w*.11,h*.36),4,p[0]);s.panel(xx,y+2.3,z+h*.75,ring(w*.055,h*.20),.7,p[2]);
      }
    }else if(i===2 || i===6 || i===8){
      for(const side of [-.94,.94])stick([side,-.05],[side,1],C.oak);
      if(i===2){for(const yy of [.22,.53,.85])stick([-.92,yy],[.92,yy],p[0],2.45);}
      if(i===6){for(const yy of [.04,.48,.93])stick([-.92,yy],[.92,yy],p[1],1.65);
        for(const xx of [-.6,-.2,.2,.6])stick([xx,.04],[xx,.93],p[0],1.65);}
      if(i===8){for(let j=0;j<7;j++){const xx=x+w*(j-3)/8;
        s.box(xx,y,z,w/8.6,3,h*.88,C.cream,1);
        if(j%4!==2&&j<6)s.box(xx+w/16,y+1.6,z+h*.42,w/16,2,h*.46,p[1],.5);}
      }
    }else if(i===3 || i===9){
      const n=i===3?7:5;
      for(let k=0;k<n;k++){const a=(k/(n-1)-.5)*2,top=1-Math.abs(a)*.23;
        const xx=x+a*w*.38;
        s.panel(xx,y,z+h*(top*.62),ring(w*(i===3?.11:.16),h*top*.42),3,k%2?p[0]:p[2]);
        stick([a*.25,0],[a*.72,top*.67],p[1],1.0);}
      board([...foot,[.67,.22],[-.67,.22]],p[1]);
    }else{
      const outlines={
        4:[[1,.78],[.52,.52],[0,1],[-.52,.52],[-1,.78]],
        5:[[1,.54],[.94,.71],[.68,.81],[.49,.76],[.36,.93],[.10,1],[-.14,.95],[-.30,.82],[-.52,.89],[-.77,.83],[-.88,.7],[-1,.61]],
        7:[[1,.62],[0,1],[-1,.62]],10:[[1,.39],[.46,.89],[.21,.67],[-.2,1],[-1,.38]],
        11:[[.7,.57],[.86,.76],[.74,.93],[.54,1],[.25,.97],[0,.78],[-.25,.97],[-.54,1],[-.74,.93],[-.86,.76],[-.7,.57],[-1,.14]]
      };
      board([...foot,...outlines[i]]);
      if(i===4){for(const [aa,bb] of [[-.81,.59],[0,.83],[.81,.59]])s.badge(x+aa*w/2,y+2,z+bb*h,3,3,p[2],8);}
      if(i===7){stick([-1,.61],[0,1],p[1],2.4);stick([0,1],[1,.61],p[1],2.4);s.box(x,y+2,z+.13*h,w*.22,1.0,h*.36,p[2]);}
      if(i===10)board([[-.5,.62],[-.2,1],[.04,.77],[-.14,.79],[-.25,.70],[-.32,.80]],C.white,1.9,1);
      if(i===11)s.badge(x,y+2,z+h*.45,w*.18,h*.19,p[2]);
    }
  }
  group('seat','의자',backs,[['chair','식탁 의자'],['sofa','두 자리 소파'],['rock','흔들의자'],['bench','현관 긴 의자'],['pouf','폭신 안락의자']],(s,t,i,p)=>{
    const wide=t==='sofa'||t==='bench',w=wide?55:32,d=t==='pouf'?35:27,seat=t==='bench'?19:20;
    if(t==='rock'){
      for(const x of [-w*.39,w*.39]){
        for(let j=-2;j<2;j++)s.tube([x,j*7,1.7+j*j*1.5],[x,(j+1)*7,1.7+(j+1)**2*1.5],2.5,C.honey);
      }
    }
    if(t==='pouf'){s.box(0,0,1,w*.82,d*.85,14,p[1],4);s.box(0,0,13,w,d,seat-10,p[0],6);}
    else feet(s,w-7,d-6,t==='rock'?5:0,seat-4-(t==='rock'?5:0),t==='chair'?1:0);
    s.box(0,0,seat-4,w,d,5,t==='bench'||t==='chair'?C.honey:p[1],4);
    if(t==='sofa'){for(const x of [-w*.23,w*.23])s.box(x,1,seat,w*.45,d*.88,5,p[0],4);}
    else if(t!=='bench')s.box(0,1,seat,w*.9,d*.87,4.7,p[0],4);
    else{for(let k=-1;k<=1;k++)s.box(0,k*d*.29,seat,w*.96,d*.24,2.3,p[2],1);}
    head(s,0,-d*.42,seat+3,w*.92,t==='chair'?28:25,i,p);
    if(t!=='chair'&&t!=='bench')for(const x of [-w/2,w/2]){
      s.box(x,0,seat+2,4,d*.83,t==='rock'?5:8,p[1],1.8);s.box(x,0,seat+(t==='rock'?7:10),5.5,d*.88,2,p[0],2);
    }
    if(t==='bench')s.box(0,1,7,w*.90,d*.65,2.5,C.oak);
  },{wood:1,cloth:1});
  group('sleep','침대',backs,[['bed','이불 침대'],['bunk','이층 침대'],['crib','아기 요람']],(s,t,i,p)=>{
    const w=t==='crib'?32:39,d=t==='crib'?45:55,high=t==='bunk'?39:0;
    if(t==='crib'){
      for(const yy of [-d*.34,d*.34]){
        for(let j=-2;j<2;j++)s.tube([j*6.5,yy,2+j*j],[ (j+1)*6.5,yy,2+(j+1)**2],2.3,C.oak);
      }
    }
    feet(s,w-5,d-4,t==='crib'?4:0,9);
    for(const base of t==='bunk'?[10,high]:[10]){
      s.box(0,0,base,w,d,4,C.oak,2);s.box(0,0,base+4,w-2,d-2,5,C.cream,3);
      s.box(0,6,base+9,w-1,d*.58,3.5,p[0],3);
      for(const yy of [-.08,.19])s.box(0,6+d*yy,base+12.55,w-3,1.7,.75,p[2]);
      s.box(0,-d*.33,base+8.9,w*.68,d*.20,3.8,C.white,3);
      if(t==='crib'||base===high){for(const xx of [-w*.46,w*.46]){
        for(let j=-2;j<=2;j++)s.box(xx,j*d/5,base+8,2,2.1,13,p[1]);
        s.box(xx,0,base+21,2.6,d*.91,2.4,p[0],1);
      }}
    }
    if(t==='bunk'){
      for(const xx of [-w*.47,w*.47])for(const yy of [-d*.47,d*.47])s.box(xx,yy,7,3,3,high+9,C.honey);
      for(const xx of [-8,6])s.tube([xx,d*.54,1],[xx,d*.54,high+10],1.8,C.oak);
      for(const zz of [8,17,26,35,44])s.tube([-8,d*.54,zz],[6,d*.54,zz],1.65,C.honey);
    }
    head(s,0,-d*.47,Math.max(10,high)+8,w,22,i,p);
  },{wood:2,cloth:1});
  const shelfShapes=list('steps~세 칸 계단|tent~다락 지붕|wheel~수레바퀴|twin~쌍둥이 탑|bridge~가운데 다리|arch~무지개 문|chess~엇갈린 칸|loft~다락 사다리|ship~돛단배|village~골목집|round~둥근 창|stairs~양쪽 계단');
  function shelfThings(s,t,x,y,z,w,seed,p){
    if(w<5)return;
    if(t==='book'){books(s,x-w*.25,y,z,Math.max(1,Math.min(4,Math.floor(w/4))),seed,.76);}
    if(t==='dish'){
      for(let j=0;j<3;j++)s.disk(x,y,z+j*1.5,Math.min(13,w*.75),Math.min(11,w*.66),1.3,j===1?p[0]:C.cream);
    }
    if(t==='toy'){
      const width=Math.min(11,w*.7);
      s.box(x,y,z+2,width,5,4,p[2],1);s.box(x+width*.18,y,z+6,width*.42,5,2.8,p[0],1);
      for(const xx of [-.29,.29])s.badge(x+width*xx,y+3,z+2.1,3,3,C.ink,8);
    }
    if(t==='clothes'){
      for(let j=0;j<2+(seed%2);j++)s.box(x+(j%2)*.7,y,z+j*2.8,w*.67,8,2.7,j%2?p[2]:p[0],.8);
    }
    if(t==='curio'){
      s.disk(x,y,z,5,5,3,C.brass,8);s.disk(x,y,z+3,7,7,5.8,p[0],8,.70);s.disk(x,y,z+8,3.2,3.2,3.4,p[2],8);
    }
  }
  group('store','수납장',shelfShapes,[['book','그림책장'],['dish','그릇 찬장'],['toy','장난감 수납장'],['clothes','옷 정리장'],['curio','보물 진열장']],(s,t,i,p)=>{
    const d=t==='clothes'?23:19,y=0;
    const heights=[
      [23,41,59],[36,45,36],[33,33,33],[52,27,52],[47,49,47],[35,49,35],
      [36,51,36],[46,46,46],[25,36,25],[39,49,34],[31,53,31],[23,44,59,44,23]
    ][i], ww=heights.length===5?11.2:17.3;
    const base=i===2?10:5,total=heights.length*ww;
    if(i===2){for(const xx of [-total*.34,total*.34])for(const yy of [-d*.46,d*.46]){
      s.panel(xx,yy,6,ring(5.5,5.5,10),3,C.oak);s.badge(xx,yy+1.7,6,4,4,C.brass,8);}
    }else feet(s,total-6,d-5,0,base);
    s.box(0,0,base,total+2,d+1,3,C.oak,1);
    heights.forEach((h,j)=>{
      const x=(j-(heights.length-1)/2)*ww;
      const low=i===4&&j===1?22:0;
      s.box(x,-d*.45,base+low,ww,d*.12,h-low,p[1]);
      if(i!==4||j!==1){
        s.box(x-ww*.44,0,base,2.4,d,h,C.honey);
        if(j===heights.length-1||heights[j+1]<h)s.box(x+ww*.44,0,base,2.4,d,h,C.honey);
      }
      s.box(x,0,base+h,ww+1.3,d+1,2.6,p[0],1);
      const n=h-low>34?3:2;
      for(let k=0;k<n;k++){
        const z=base+low+(h-low)*k/n+(i===6&&j===1&&k>0?3:0);
        s.box(x,0,z,ww-1,d,2.1,C.honey);
        shelfThings(s,t,x,d*.11,z+2.15,ww-3,j*2+k+p[0].length,p);
      }
      if((i===1&&j===1)||i===9){
        const tr=fit([[-1,0],[1,0],[0,1]],0,0,ww*.61,i===1?12:8+(j%2)*2);
        s.panel(x,0,base+h+2.8,tr,d+2,p[1]);
      }
      if(i===3&&j!==1){for(const xx of [-.3,.3])s.box(x+xx*ww,0,base+h+2.6,ww*.28,d,4,p[0]);}
    });
    if(i===5||i===10){
      const yy=d*.52,h=base+heights[1];
      if(i===10){s.panel(0,yy,h-8,ring(7.5,8.5),2,p[1]);s.panel(0,yy+1.4,h-8,ring(5,6),1,C.glass);}
      else{const arc=Array.from({length:9},(_,k)=>[12*Math.cos(k*Math.PI/8),yy,h+1+8*Math.sin(k*Math.PI/8)]);for(let k=1;k<arc.length;k++)s.tube(arc[k-1],arc[k],1.9,p[2]);}
    }
    if(i===7){const yy=d*.64;for(const xx of [-20,-10])s.tube([xx,yy+4,1],[xx,yy,base+43],1.5,p[1]);
      for(let n=1;n<6;n++)s.tube([-20,yy+4-n*.65,n*7],[-10,yy+4-n*.65,n*7],1.35,p[2]);}
    if(i===8){
      s.tube([-3,0,base+36],[-3,0,base+57],1.2,C.oak);
      s.panel(1,0,base+37,[[-3,1],[12,1],[-3,18]],1.6,p[2]);
      for(const side of [-1,1])s.panel(side*total*.46,0,base+4,[[0,0],[side*6,4],[side*7,8],[0,4]],d,p[0]);
    }
  },{wood:2});
  const tables=list('trestle~사다리 다리|round~동그라미 상판|drawer~서랍 두 칸|wing~접이 날개|kidney~강낭콩 상판|hex~벌집 상판|school~짝꿍 두 자리|cross~가위 다리|tier~두 단 선반|scallop~꽃잎 상판|mobile~바퀴 달린|nook~모서리 기역자');
  function workThings(s,t,x,y,z,p){
    if(t==='dine'){
      for(const xx of [-10,10]){s.disk(xx,y,z,10,9,1.3,C.white);s.disk(xx,y,z+1.35,7,6,.4,p[2]);}
      flower(s,0,-6,z,.72);
    }else if(t==='study'){
      s.box(-7,1,z,15,10,1.2,C.cream);
      s.box(-7,-.2,z+1.3,1,9,.4,p[0]);
      books(s,6,-4,z,3,3,.76);cup(s,-16,-4,z,p[1],.7);
    }else if(t==='sew'){
      s.box(0,0,z,18,9,2,C.ink,1.5);s.box(5,0,z+2,6.3,7,10,p[0],1.4);
      s.box(-.5,0,z+10.5,16,7,4.6,p[0],1.8);s.box(-7,0,z+6,3,4,6.5,p[1],1);
      s.tube([-7,.7,z+3],[-7,.7,z+8],.55,C.ink);s.badge(5,4,z+10.3,4.5,4.5,p[2]);
      for(const xx of [-12,-16]){s.disk(xx,4,z,4.1,4.1,4.2,p[2],8);s.disk(xx,4,z+4.2,5,5,.9,C.honey,8);}
    }else if(t==='plant'){
      for(const xx of [-11,4])flower(s,xx,-2,z,xx===4?.88:.64);
      s.box(12,3,z,7,6,3.8,C.oak,1);s.tube([10,1,z+3],[12,2,z+13],.7,C.ink);
    }else if(t==='draw'){
      s.box(-6,1,z,18,12,.9,C.white);
      for(let k=0;k<3;k++)s.disk(-9+k*3,.7+k*.8,z+.94,3.1,2.7,.3,[C.red,C.teal,C.butter][k],8);
      cup(s,9,-2,z,p[1]);for(let k=0;k<3;k++)s.tube([9,-2,z+4],[8+k*2,-3+k,z+11+k],.55,[C.red,C.ink,C.honey][k]);
    }else if(t==='cook'){
      s.box(-8,1,z,16,10,1.1,C.honey,1.5);
      for(let k=0;k<3;k++)s.disk(-11+k*3,1,z+1.2,4,4,2.3,k%2?C.moss:C.orange,8);
      s.disk(9,-1,z,10,9,4,C.cream,10,1.2);s.disk(9,-1,z+4.1,8.7,7.8,.4,p[2],10);
    }else if(t==='science'){
      for(let k=0;k<2;k++){
        const xx=k*10-7; s.disk(xx,0,z,9,9,5.6,k?p[0]:C.glass,8,.6);
        s.disk(xx,0,z+5.6,4,4,4.3,C.glass,8);s.disk(xx,0,z+10,5.2,5.2,.8,C.cream,8);
      }
      s.tube([12,-3,z],[12,-3,z+16],.85,C.ink);s.disk(12,-3,z,6,6,1.4,C.ink,8);
    }
  }
  group('work','탁자',tables,[['dine','식탁'],['study','공부 책상'],['sew','재봉 작업대'],['plant','분갈이 작업대'],['draw','미술 작업대'],['cook','요리 작업대'],['science','실험대']],(s,t,i,p)=>{
    const w=i===6?56:49,d=32,z=26,c=p[0];
    if(i===0||i===7){
      for(const xx of [-w*.31,w*.31]){
        if(i===0){s.tube([xx,-d*.4,0],[xx,0,z],2.4,C.oak);s.tube([xx,d*.4,0],[xx,0,z],2.4,C.oak);s.box(xx,0,7,3,d*.64,2,C.honey);}
        else{for(const m of [-1,1])s.tube([xx,m*d*.40,0],[xx,-m*d*.35,z],2.3,C.oak);s.badge(xx,d*.02,12,3.8,3.8,C.brass);}
      }
      s.box(0,0,9,w*.65,3,3,p[1]);
    }else if(i===1||i===5||i===9){
      s.disk(0,0,1,23,19,3,p[1],i===5?6:12);
      s.disk(0,0,4,8.4,8.4,z-4,C.oak,8,i===9?1.45:.8);
    }else if(i===11){
      for(const [xx,yy] of [[-.4,-.35],[.4,-.35],[.4,.10],[-.38,.41],[.03,.40]])s.box(w*xx,d*yy,0,4.5,4.5,z,C.oak,1);
    }else{
      feet(s,w-9,d-7,i===10?5:0,z-(i===10?5:0),i===4?1:0);
      if(i===10)for(const xx of [-w*.39,w*.39])for(const yy of [-d*.36,d*.36])s.panel(xx,yy,3.7,ring(3.4,3.4,8),2.2,C.ink);
    }
    const top=i===1?ring(w*.51,d*.60):i===4?fit([[-1,-.35],[-.8,-.86],[-.35,-.95],[.05,-.54],[.32,-.60],[.7,-.94],[.97,-.74],[1,.10],[.78,.69],[.26,.95],[-.34,.9],[-.82,.55]],0,0,w/2,d*.6):
      i===5?ring(w*.53,d*.60,6):i===9?scallop(w*.52,d*.62,7,.15):
      i===11?fit([[-1,-1],[1,-1],[1,.48],[.20,.48],[.20,1],[-1,1]],0,0,w/2,d/2):rounded(w,d,3);
    s.footprint(0,0,z,top,3.4,c);
    if(i===2)for(const xx of [-w*.21,w*.21]){s.box(xx,1,z-8,w*.41,d*.81,8,C.honey,1);s.box(xx,d*.44,z-5,5,1.2,1.8,p[1]);}
    if(i===3){for(const xx of [-w*.55,w*.55]){s.box(xx,0,z-1,7,d*.92,2.8,p[2],2);s.box(xx,0,z-6,2,d*.43,4,C.oak);}}
    if(i===6){s.box(0,0,z+3.4,1.6,d*.93,1,p[2]);}
    if(i===8){s.box(0,0,8,w*.84,d*.82,3,p[1],2);books(s,-10,0,11,4,2,.67);}
    workThings(s,t,i===11?-5:0,0,z+3.42,p);
  },{wood:2,metal:1});
  const lights=list('mushroom~도톰한 버섯|tulip~튤립 봉오리|lantern~격자 초롱|planet~고리 행성|pine~솔방울 층층|bell~방울꽃|star~반짝 별|balloon~열기구|roof~정자 지붕|fluted~주름 부채|moon~초승달|gem~수정 원석');
  function shade(s,x,y,z,r,i,p){
    const disc=(zz,diam,h,col,n=12,top=1)=>s.disk(x,y,z+zz*r,diam*r,diam*r,h*r,col,n,top);
    if(i===0){
      disc(0,1.9,.18,C.cream);disc(.17,1.9,.34,p[0],12,.8);disc(.50,1.53,.23,p[0],12,.5);
      for(const [a,b] of [[-.48,.5],[.40,.4],[.02,-.49]])s.disk(x+a*r,y+b*r,z+.55*r,3.2,3.2,.6,C.white,8);
    }else if(i===1||i===5){
      disc(.12,.9,.65,p[2],10,i===1?1.0:1.5);
      const n=i===1?5:7;
      for(let k=0;k<n;k++){
        const a=TAU*k/n,dx=.42*r*Math.cos(a),dy=.42*r*Math.sin(a);
        s.disk(x+dx,y+dy,z+(i===1?.20:0)*r,.63*r,.62*r,.62*r,k%2?p[0]:p[2],7,i===1?.44:.70);
      }
      disc(.70,.48,.2,p[1],8,.7);
    }else if(i===2||i===8){
      const n=i===2?4:6;
      disc(.04,1.25,.12,p[1],n);
      disc(.15,1.2,.79,C.butter,n);
      for(let k=0;k<n;k++){const a=TAU*k/n,xx=x+Math.cos(a)*r*.64,yy=y+Math.sin(a)*r*.64;s.tube([xx,yy,z+.14*r],[xx,yy,z+.96*r],1.0,p[1]);}
      if(i===2)disc(.50,1.28,.10,p[1],n);
      disc(.94,i===8?1.92:1.44,.47,p[0],n,i===8?.12:.66);
    }else if(i===3||i===7||i===11){
      const n=i===11?6:10;
      disc(.13,.84,.34,p[2],n,1.65);disc(.47,1.40,.38,p[0],n,1.04);disc(.85,1.46,.40,p[0],n,i===11?.16:.55);
      if(i===3){disc(.55,2,.10,p[1],14);}
      else if(i===7){
        s.box(x,y,z-.33*r,.60*r,.52*r,.28*r,C.honey,1);
        for(const m of [-1,1])s.tube([x+m*r*.23,y,z-.06*r],[x+m*r*.47,y,z+.37*r],.62,C.honey);
        disc(.83,1.46,.13,p[2],n);
      }
    }else if(i===4){
      for(let k=0;k<3;k++)disc(k*.32,1.65-k*.27,.45,k%2?p[1]:p[0],9,.38);
    }else if(i===6){
      s.panel(x,y,z+r*.53,star(r*.87,r*.85),r*.4,p[0]);s.panel(x,y+r*.23,z+r*.53,star(r*.61,r*.59),1,p[2]);
    }else if(i===9){
      s.footprint(x,y,z,scallop(r,r,9,.14),r*.85,p[0],.56);
      disc(.84,1.04,.09,p[2]);disc(0,1.9,.10,p[2]);
    }else{
      const moon=[[-.05,-.85],[.48,-.62],[.71,-.26],[.42,-.38],[.08,-.32],[-.15,-.10],[-.17,.24],[.01,.51],[.33,.64],[.56,.56],[.28,.83],[-.13,.90],[-.52,.70],[-.74,.32],[-.77,-.15],[-.55,-.58]];
      s.panel(x,y,z+r*.65,fit(moon,0,0,r,r),r*.32,p[2]);s.panel(x+r*.4,y,z+r*.72,star(r*.28,r*.28),r*.12,p[0]);
    }
  }
  group('light','조명',lights,[['stand','키 큰 스탠드'],['table','탁상등'],['sconce','벽걸이 등'],['triple','세 갈래 조명']],(s,t,i,p)=>{
    if(t==='sconce'){
      s.panel(0,-6,41,rounded(20,28,4),5,C.oak);
      s.tube([0,-4,41],[0,12,41],2,C.brass);s.tube([0,12,41],[0,12,46],1.8,C.brass);
      shade(s,0,12,45,12,i,p);
    }else{
      const z=t==='stand'?50:t==='table'?24:44;
      s.disk(0,0,0,t==='table'?23:21,t==='table'?20:17,3,p[1],12);
      s.disk(0,0,3,10,10,3.7,C.brass,10,.74);s.tube([0,0,5],[0,0,z],t==='table'?2.2:1.65,C.oak);
      if(t==='triple'){
        [[-16,0,1],[12,8,.76],[2,-13,.87]].forEach(([x,y,k])=>{
          s.tube([0,0,24],[x,y,31],1.45,C.brass);s.tube([x,y,31],[x,y,z*k],1.45,C.brass);
          shade(s,x,y,z*k,8,i,p);
        });
      }else{ s.disk(0,0,z-3.4,7.3,7.3,4,C.brass,8,.76);shade(s,0,0,z,t==='stand'?14:13,i,p);}
    }
  },{metal:1,cloth:1});
  const motifs=list('daisy~데이지 꽃|fish~꼬마 물고기|leaf~숲속 잎사귀|cat~고양이 얼굴|bear~동그란 곰|star~별나라|cloud~솜사탕 구름|shell~바닷가 조개|whale~꼬마 고래|orange~오렌지 조각|rocket~별빛 로켓|turtle~등딱지 거북');
  const shapes=[
    scallop(1,1,8,.42),[[-1,0],[-.88,.41],[-.55,.67],[-.1,.73],[.3,.50],[.52,.19],[.97,.64],[.82,.03],[.99,-.55],[.54,-.21],[.28,-.48],[-.12,-.72],[-.56,-.62],[-.88,-.38]],
    [[-1,-.7],[-.4,-.81],[.15,-.75],[.61,-.49],[.88,-.10],[.96,.38],[.93,.81],[.46,.67],[-.12,.69],[-.59,.42],[-.88,-.04]],
    [[-.93,-.39],[-.96,.3],[-.67,.68],[0,.81],[.66,.68],[.95,.30],[.96,-.39],[.83,-.94],[.43,-.70],[0,-.77],[-.44,-.71],[-.85,-.94]],
    [[-.91,-.25],[-.97,-.63],[-.85,-.84],[-.56,-.88],[-.38,-.67],[0,-.75],[.39,-.66],[.56,-.88],[.85,-.84],[.97,-.63],[.91,-.26],[.84,.41],[.56,.70],[0,.85],[-.55,.70],[-.83,.4]],
    star(1,1,5,.55),[[-1,.19],[-.92,-.11],[-.7,-.21],[-.68,-.49],[-.47,-.7],[-.18,-.73],[.06,-.52],[.26,-.73],[.53,-.68],[.65,-.43],[.65,-.26],[.86,-.20],[1,.07],[.94,.37],[.74,.54],[-.73,.55],[-.92,.44]],
    [[-.29,.81],[-.94,-.21],[-.88,-.41],[-.76,-.46],[-.69,-.68],[-.5,-.73],[-.31,-.73],[-.13,-.91],[.10,-.94],[.36,-.73],[.58,-.73],[.73,-.54],[.75,-.41],[.9,-.34],[.96,-.11],[.28,.82]],
    [[-.99,.20],[-.89,-.17],[-.64,-.39],[-.30,-.51],[.12,-.43],[.43,-.23],[.65,.14],[.67,-.24],[.85,-.60],[.99,-.66],[.98,-.11],[.85,.33],[.5,.48],[.06,.70],[-.48,.68],[-.80,.49]],
    ring(1,.94,14),[[0,-1],[-.38,-.64],[-.48,-.14],[-.81,.11],[-.86,.64],[-.47,.46],[-.34,.66],[-.15,.68],[0,1],[.16,.68],[.34,.66],[.47,.46],[.86,.64],[.81,.1],[.47,-.14],[.38,-.64]],
    [[-1,-.1],[-.83,-.31],[-.66,-.31],[-.49,-.55],[-.56,-.87],[-.33,-.84],[-.13,-.65],[.28,-.65],[.59,-.82],[.74,-.72],[.62,-.48],[.79,-.31],[.93,-.31],[1,-.03],[.93,.22],[.74,.22],[.53,.47],[.65,.76],[.47,.84],[.22,.65],[-.22,.64],[-.49,.85],[-.65,.71],[-.56,.44],[-.77,.26],[-.93,.23]]
  ];
  function motif(draw,i) {
    const {mark,stroke,oval}=draw;
    if(i===0){oval(0,0,.29,.29,2);oval(0,0,.17,.17,3);}
    if(i===1){oval(-.68,-.13,.065,.075,3);stroke([[-.37,-.37],[-.29,-.16],[-.3,.14],[-.39,.31]],1);mark([[0,-.1],[.3,0],[-.05,.21]],2);}
    if(i===2){stroke([[-.80,-.57],[.78,.62]],1);for(let k=-1;k<2;k++){stroke([[k*.34-.22,k*.27-.08],[k*.34-.13,k*.27-.37]],1);stroke([[k*.34,k*.27+.1],[k*.34-.24,k*.27+.26]],1);}}
    if(i===3||i===4){for(const x of [-.38,.38])oval(x,-.13,.082,.09,3);oval(0,.12,.12,.085,1);stroke([[0,.16],[0,.31],[-.12,.34]],1);stroke([[0,.31],[.13,.34]],1);
      for(const x of [-.66,.66]){if(i===3){stroke([[x*.75,.18],[x*1.17,.10]],1);stroke([[x*.78,.27],[x*1.17,.31]],1);}else oval(x,-.60,.12,.10,2);}}
    if(i===5){mark(star(.61,.61),2);mark(star(.33,.33),1);}
    if(i===6){for(const x of [-.36,.32])stroke([[x-.09,-.02],[x,.04],[x+.11,-.03]],1);oval(-.52,.16,.09,.05,2);oval(.5,.16,.09,.05,2);}
    if(i===7){for(const k of [-2,-1,0,1,2])stroke([[k*.025,.69],[k*.28,-.56+Math.abs(k)*.07]],1);oval(0,.38,.13,.12,2);}
    if(i===8){oval(-.61,.06,.065,.08,3);mark([[-.26,.23],[.03,.32],[-.28,.55]],2);stroke([[-.78,.33],[-.57,.44],[-.37,.45]],1);}
    if(i===9){oval(0,0,.8,.76,2);for(let k=0;k<8;k++){const phi=TAU*k/8;stroke([[0,0],[.72*Math.cos(phi),.68*Math.sin(phi)]],0);}oval(0,0,.1,.1,0);}
    if(i===10){oval(0,-.20,.25,.26,1);oval(0,-.20,.17,.18,2);stroke([[-.32,.48],[.32,.48]],1);}
    if(i===11){oval(-.05,0,.62,.54,1);mark(ring(.32,.28,6),2);for(let k=0;k<6;k++){const a=TAU*k/6;stroke([[Math.cos(a)*.32-.05,Math.sin(a)*.28],[Math.cos(a)*.57-.05,Math.sin(a)*.49]],0);}oval(.82,-.10,.045,.05,3);}
  }
  function textile(s,t,i,p) {
    const wall=t==='hanging',pillow=t==='pillow',w=wall?20:pillow?22:31,h=wall?22:pillow?18:25,base=wall?34:pillow?5:1;
    const cols=[p[0],p[1],p[2],C.ink];let level=0;
    const draw=(pts,cl,zz,thick)=>{
      if(wall)s.panel(0,zz,base,pts.map(([x,y])=>[x*w,-y*h]),thick,cl);
      else s.footprint(0,0,zz,fit(pts,0,0,w,h),thick,cl);
    };
    if(wall){s.tube([-w-4,-1,base+h+5],[w+4,-1,base+h+5],1.7,C.oak);
      for(const x of [-w*.52,w*.52])s.tube([x,-1,base+h+5],[x,0,base+h*.61],1.0,C.cream);}
    const front=wall?1.6:base+(pillow?3.8:1.2);
    if(pillow)s.footprint(0,0,0,fit(shapes[i],0,0,w*.88,h*.88),base,cols[1],1.12);
    draw(shapes[i],cols[0],wall?0:base,wall?2.2:pillow?3.8:1.2);
    function mark(pts,idx){draw(pts,cols[idx],front+(++level)*.085,.22);}
    function oval(x,y,a,b,idx){mark(fit(ring(1,1,14),x,y,a,b),idx);}
    function stroke(pts,idx){
      for(let j=1;j<pts.length;j++){
        const [ax,ay]=pts[j-1],[bx,by]=pts[j],length=Math.hypot(bx-ax,by-ay),xx=(by-ay)/length*.021,yy=-(bx-ax)/length*.021;
        mark([[ax+xx,ay+yy],[bx+xx,by+yy],[bx-xx,by-yy],[ax-xx,ay-yy]],idx);
      }
    }
    motif({mark,stroke,oval},i);
  }
  for(const [type,name,layer] of [['rug','그림 러그','ground'],['hanging','천 벽걸이','object'],['pillow','큰 바닥 방석','object']]){
    group('soft','패브릭',motifs,[[type,name]],textile,{cloth:2},layer);
  }
  const basinShapes=list('shell~물결 조개|boat~종이배|duck~오리 친구|lily~수련잎|double~두 칸 짝꿍|claw~사자 발|bucket~나무통|corner~세모 모서리|steps~옆 계단|kettle~찻잔 손잡이|rock~매끈한 조약돌|cloud~뭉게구름');
  function basin(s,t,i,p) {
    const tub=t==='tub',fish=t==='aqua',play=t==='splash',z=tub?5:fish?15:play?20:27;
    const w=tub?50:fish?45:play?42:35,d=tub?35:fish?27:play?33:27;
    const shape=i===0?scallop(w*.5,d*.5,7,.2):i===1?fit([[-1,0],[-.59,-.8],[.54,-.82],[1,0],[.59,.80],[-.59,.80]],0,0,w/2,d/2):
      i===3?fit([[-1,0],[-.75,-.65],[-.16,-.96],[.49,-.81],[.88,-.43],[.95,.03],[.23,.07],[.76,.5],[.31,.87],[-.4,.84],[-.88,.47]],0,0,w/2,d/2):
      i===7?fit([[-1,-1],[.95,-1],[1,-.72],[-.68,1],[-1,.83]],0,0,w/2,d/2):
      i===10?fit([[-1,-.09],[-.77,-.62],[-.15,-.96],[.47,-.84],[.87,-.40],[.98,.17],[.69,.62],[.13,.89],[-.52,.79],[-.91,.42]],0,0,w/2,d/2):
      i===11?scallop(w*.52,d*.52,5,.22):i===4||fish?rounded(w,d,4):ring(w*.51,d*.52,i===6?10:14);
    if(t==='sink'&&i!==5){
      s.disk(0,0,1,w*.61,d*.66,3,C.cream);s.disk(0,0,4,w*.35,d*.4,z-4,p[1],8,.85);
    }else if(fish){
      s.box(0,0,0,w*.73,d*.68,z,C.oak,2);s.box(0,0,2,w*.66,d*.72,z*.68,p[1],1);
    }else{
      const center=shape.reduce((a,v)=>[a[0]+v[0]/shape.length,a[1]+v[1]/shape.length],[0,0]);
      for(let k=0;k<4;k++){
        const v=shape[Math.floor((k+.45)*shape.length/4)],x=v[0]*.72+center[0]*.28,y=v[1]*.72+center[1]*.28;
        s.box(x,y,0,3.8,3.8,z+.4,C.oak,1);
        if(i===5)s.disk(x,y,0,6.2,6.2,2,p[2],8);
      }
    }
    const hh=fish?22:tub?13:8,cl=i===6?C.honey:fish?C.glass:p[0];
    s.footprint(0,0,z,shape,hh,cl,1.04);
    s.footprint(0,0,z+hh,shape,2,fish?C.honey:C.white,1.025);
    s.footprint(0,0,z+hh+2.1,fit(shape,0,0,.83,.76),.7,fish?C.teal:C.blue);
    if(i===6){s.footprint(0,0,z+hh*.28,fit(shape,0,0,1.02,1.02),1.9,p[1]);}
    if(i===4){s.box(0,0,z+hh+2.4,2.8,d*.83,1.8,C.white,1);}
    if(i===1){s.tube([-w*.42,0,z+hh+1],[-w*.42,0,z+hh+13],.85,C.oak);s.panel(-w*.42+3.4,0,z+hh+6,[[-3,0],[4,0],[-3,7]],1,p[2]);}
    if(i===2){
      s.disk(-w*.36,-1,z+hh+1,10,10,7,p[2],10,.8);
      s.box(-w*.49,-1,z+hh+2.8,6,5,2.1,C.orange,1);
      s.badge(-w*.38,3.1,z+hh+5,1.9,1.9,C.ink,8);
      s.panel(w*.42,0,z+hh+1,[[-3,0],[4,0],[5,5],[0,4]],3,p[2]);
    }
    if(i===8){for(let k=0;k<2;k++)s.box(w*.50+5-k*5,1,z*.35,8,d*.7,(k+1)*(hh+z*.6)*.34,p[k],1);}
    if(i===9){
      const ry=4.8,xx=w*.48;const chain=[[xx,0,z+hh],[xx+7,0,z+hh+2],[xx+9,0,z+hh-2],[xx+6,0,z+hh-ry],[xx,0,z+hh-ry]];
      for(let k=1;k<chain.length;k++)s.tube(chain[k-1],chain[k],1.9,p[1]);
    }
    if(fish){
      for(let k=0;k<2;k++){
        const x=(k-.5)*w*.37,fy=d*.51,zz=z+hh*.52+k*3;
        s.panel(x,fy,zz,ring(3,1.8,8),.7,k?C.orange:C.butter);
        s.panel(x+3.5,fy,zz,[[-1,0],[2,1.8],[2,-1.8]],.7,k?C.orange:C.butter);
      }
      for(let k=0;k<3;k++)s.tube([-w*.39+k*1.5,d*.47,z+2],[-w*.43+k*2.5,d*.47,z+7+k*2],.85,C.pine);
    }else if(play){for(const k of [-1,1]){
      s.disk(k*w*.2,1,z+hh+2.9,7,5,1.7,k<0?C.red:p[2],6,.75);
      s.panel(k*w*.2,1,z+hh+4.6,[[-2.7,0],[1.8,0],[1.8,4.3]],.65,C.cream);}
    }else{
      const xx=-w*.19,yy=-d*.39;
      s.tube([xx,yy,z+hh+2],[xx,yy,z+hh+9.5],.95,C.brass);
      s.tube([xx,yy,z+hh+9.5],[xx,yy+5.1,z+hh+9.5],.95,C.brass);
      s.tube([xx,yy+5.1,z+hh+9.5],[xx,yy+5.1,z+hh+7.2],.9,C.brass);
      if(tub){s.box(w*.19,0,z+hh+3,4,d*.81,1.6,C.honey,1);cup(s,w*.19,1,z+hh+4.7,p[2],.68);}
    }
  }
  group('water','물 가구',basinShapes,[['tub','목욕 욕조'],['sink','손 씻는 세면대'],['aqua','물고기 어항'],['splash','물놀이 탁자']],basin,{clay:1,glass:1});
  const frames=list('castle~성곽|oval~달걀 타원|gable~삼각 지붕|keyhole~열쇠구멍|bloom~겹꽃 송이|cat~쫑긋 고양이|sail~돛단배|wheel~배 조타륜|scroll~두루마리|pocket~리본 주머니|twin~양쪽 날개|rainbow~무지개 아치');
  function frameShape(i){
    if(i===0)return [[-1,-1],[1,-1],[1,.85],[.78,.85],[.78,.62],[.5,.62],[.5,1],[.21,1],[.21,.68],[-.20,.68],[-.20,1],[-.5,1],[-.5,.62],[-.78,.62],[-.78,.85],[-1,.85]];
    if(i===1)return ring(.95,1,16);
    if(i===2)return [[-1,-.96],[1,-.96],[1,.46],[0,1],[-1,.46]];
    if(i===3)return [[-.69,-1],[.69,-1],[.43,-.15],[.75,.11],[.81,.45],[.68,.76],[.38,.94],[0,1],[-.38,.94],[-.68,.76],[-.81,.45],[-.75,.11],[-.43,-.15]];
    if(i===4)return scallop(1,1,8,.24);
    if(i===5)return shapes[3].map(([x,y])=>[x,-y]);
    if(i===6)return [[-.61,-.88],[.7,-.88],[1,-.49],[.71,-.49],[.64,.53],[.12,.99],[.13,-.48],[-.15,-.48],[-.15,.83],[-.82,-.34],[-.29,-.48],[-1,-.48]];
    if(i===7)return scallop(1,1,8,.42);
    if(i===8)return [[-.89,-.89],[-.69,-1],[.75,-1],[.98,-.88],[.96,-.70],[.78,-.62],[.78,.63],[.96,.71],[.98,.89],[.75,1],[-.73,1],[-.97,.90],[-.97,.71],[-.79,.61],[-.79,-.64],[-.94,-.71]];
    if(i===9)return [[-.62,-.93],[.56,-.94],[.87,-.7],[.92,.17],[.76,.57],[.35,.72],[.63,1],[.18,.96],[0,.72],[-.28,.99],[-.60,1],[-.33,.73],[-.76,.58],[-.94,.19],[-.9,-.64]];
    if(i===10)return [[-.96,-.87],[.96,-.87],[.96,.62],[.71,.75],[.44,.55],[.17,.88],[0,1],[-.17,.88],[-.44,.55],[-.71,.75],[-.96,.62]];
    return [[-1,-.95],[1,-.95],[1,.09],[.94,.39],[.76,.65],[.49,.87],[.19,.98],[-.08,1],[-.43,.90],[-.75,.69],[-.95,.34],[-1,.08]];
  }
  group('frame','벽 장식',frames,[['mirror','단장 거울'],['clock','벽시계'],['window','실내 장식창'],['picture','풍경 액자'],['memo','메모판']],(s,t,i,p)=>{
    const w=t==='clock'?19:24,h=t==='mirror'?28:t==='clock'?20:23,z=h+10,shape=frameShape(i);
    const panel=(pts,dy,c)=>s.panel(0,dy,z,pts,1,c);
    const base=fit(shape,0,0,w,h);
    s.panel(0,0,z,base,4.5,p[1]);panel(fit(shape,0,0,w*.94,h*.94),2.6,p[0]);
    const gl=t==='mirror'?C.glass:t==='window'?C.blue:t==='memo'?C.honey:t==='clock'?C.cream:C.butter;
    const dx=w*(i===6?.61:.67),dz=h*(i===6?.45:.60);
    const inset=i===1||i===4||i===7||t==='clock'?ring(dx,dz,16):rounded(dx*2,dz*2,3);
    panel(inset,3.5,gl);
    if(t==='mirror'){
      for(const m of [-.24,.15]) panel([[dx*(m-.42),-dz*.35],[dx*(m+.18),dz*.62],[dx*(m+.29),dz*.62],[dx*(m-.31),-dz*.35]],4.2,C.white);
      s.box(0,2,z-h*.92,w*1.82,9,2.6,C.oak,1.4);
    }else if(t==='clock'){
      for(let k=0;k<12;k++){
        const a=TAU*k/12; s.badge(dx*.80*Math.sin(a),4.45,z+dz*.80*Math.cos(a),k%3===0?2.2:1.15,k%3===0?2.2:1.15,p[1],6);
      }
      s.tube([0,4.8,z],[dx*.44,4.8,z+dz*.38],1,C.ink);s.tube([0,4.8,z],[-dx*.35,4.8,z+dz*.13],1.2,C.ink);s.badge(0,5.2,z,2.3,2.3,C.brass);
      if(i===3||i===8){s.tube([0,0,z-h*.68],[0,0,z-h-4.6],.9,C.oak);s.badge(0,0,z-h-6.2,5,5,C.brass);}
    }else if(t==='window'){
      s.box(0,4.4,z-dz,1.8,1.2,dz*2,C.cream);s.box(0,4.4,z+dz*.12,dx*2,1.2,1.6,C.cream);
      s.box(0,3,z-dz-2.3,dx*2+5,6.5,2,C.honey,1);
    }else if(t==='picture'){
      s.badge(-dx*.46,4.4,z+dz*.45,dx*.38,dx*.38,C.cream,12);
      panel([[-dx*.88,-dz*.77],[dx*.9,-dz*.77],[dx*.88,-dz*.23],[dx*.43,dz*.32],[0,-dz*.19],[-dx*.26,dz*.03]],4.3,p[1]);
      panel([[-dx*.83,-dz*.7],[dx*.84,-dz*.7],[dx*.81,-dz*.51],[dx*.36,-dz*.22],[0,-dz*.43],[-dx*.32,-dz*.24]],4.95,p[0]);
    }else{
      for(const [xx,zz,cl] of [[-.42,.2,C.white],[.35,.13,p[2]],[0,-.43,C.cream]]){
        const a=xx*dx,b=zz*dz;
        panel([[a-3.8,b-3],[a+3.7,b-3.4],[a+3.4,b+3.6],[a-4.0,b+3.1]],4.3,cl);
        s.badge(a,5.1,z+b+2.5,1.8,1.8,p[1],6);
      }
    }
  },{wood:1,glass:1});
  const huts=list('gable~박공지붕|clock~시계탑|lodge~통나무 산장|dome~별 관측 돔|windmill~바람개비 방앗간|pagoda~두 겹 기와|cabin~배 선실|frost~얼음 궁전|tree~나무 위 오두막|wagon~여행 마차|cafe~줄무늬 카페|castle~기사의 성');
  group('play','놀이방',huts,[['doll','미니 인형집'],['puppet','손인형 무대'],['nook','책놀이 아지트']],(s,t,i,p)=>{
    const w=45,d=t==='puppet'?18:30,b=i===8?15:i===9?9:4,h=t==='nook'?34:40,z=b+h;
    if(i===8){
      s.disk(0,0,0,13,13,b,C.oak,7,.7);s.tube([0,0,6],[-12,0,b],2.9,C.oak);s.tube([0,0,7],[12,-2,b],2.9,C.oak);
    }else if(i===9){for(const xx of [-w*.32,w*.32])for(const yy of [-d*.47,d*.47]){
      s.panel(xx,yy,5.5,ring(6,6,10),3.3,C.oak);s.badge(xx,yy+2,5.5,4,4,p[2]);
    }}else{s.box(0,0,0,w-4,d-3,b,C.oak,2);}
    s.box(0,0,b,w+2,d+2,3,p[1],1.2);
    s.box(0,-d*.46,b+3,w,2.5,h-4,p[0]);s.box(-w*.46,0,b+3,2.8,d,h-4,p[0]);
    if(t==='doll'){
      s.box(w*.46,0,b+3,2.8,d,h-4,p[0]);s.box(0,0,b+h*.48,w,d,2.2,C.cream);
      s.box(-3,0,b+3,2.1,d,h*.38,C.cream);s.box(6,0,b+h*.52,2.1,d,h*.42,C.cream);
      s.box(8,1,b+5,12,7,1.8,C.honey);
      s.box(-12,0,b+h*.55,12,6,4,p[2],1.3);s.box(-12,-3,b+h*.60,12,2,3,p[1],.7);
      books(s,10,1,b+h*.54,2,1,.6);
    }else if(t==='puppet'){
      s.box(0,d*.46,b+3,w*.93,3.4,h*.36,p[0]);
      s.box(0,d*.48,b+h*.41,w,4,2.4,p[2],1);
      for(const xx of [-w*.39,w*.39]){
        s.panel(xx,d*.37,b+h*.68,fit([[-1,1],[1,1],[.57,.36],[.08,-.11],[.55,-.97],[-.64,-.97],[-1,-.36]],0,0,w*.1,h*.30),2.4,p[1]);
      }
      for(const xx of [-7,6]){s.tube([xx,1,b+h*.44],[xx,1,b+h*.69],.85,C.oak);s.badge(xx,1,b+h*.7,6,7,xx<0?C.butter:C.blush);}
    }else{
      s.box(0,0,b+3,w*.73,d*.8,3,p[2],3);
      s.box(-w*.19,-2,b+5,w*.31,d*.49,4,p[0],2.7);books(s,4,-d*.22,b+3,3,i,.72);
      for(const xx of [-w*.44,w*.44])s.tube([xx,d*.41,b+2],[xx,d*.41,z],1.6,C.oak);
    }
    s.box(0,0,z,w+3,d+3,2.8,p[1],1.4);
    if([0,1,2,4,8].includes(i)){
      const cap=fit([[-1,0],[1,0],[0,1]],0,0,w*.57,14);
      s.panel(0,0,z+2.8,cap,d+5,p[0]);
      if(i===1){s.box(0,-2,z+10,11,9,11,p[2],1);s.badge(0,3,z+17,6.3,6.3,C.white);
        s.tube([0,3.8,z+17],[1.8,3.8,z+18.7],.55,C.ink);s.panel(0,-2,z+21,[[-7,0],[7,0],[0,7]],12,p[1]);}
      if(i===2){for(let j=1;j<5;j++)s.box(-w*.47,0,b+3+j*h/5,3.5,d+1,2.6,C.honey,1);}
      if(i===4){const xx=-5,yy=d*.53,zz=z+7;for(let k=0;k<4;k++){
        const a=TAU*k/4+.30,dx=Math.cos(a),dz=Math.sin(a),qx=-dz,qz=dx;
        s.panel(xx,yy,zz,[[dx, dz],[dx*11,dz*11],[dx*10+qx*3.5,dz*10+qz*3.5],[dx*4+qx*2,dz*4+qz*2]],1.2,p[2]);
      }s.badge(xx,yy+1,zz,3.,3.,C.brass);}
    }else if(i===3||i===9){s.disk(0,0,z+2.6,w*.94,d,6,p[0],12,.85);s.disk(0,0,z+8.6,w*.80,d*.85,5,p[1],12,.51);
      if(i===3)s.tube([2,0,z+13],[9,-1,z+20],2.4,C.brass);
    }else if(i===5){for(let j=0;j<2;j++)s.footprint(0,0,z+2.7+j*7,rounded(w*(1.16-j*.27),d*(1.21-j*.30),2.4),7,p[j],.62);}
    else if(i===6){s.box(3,0,z+3,20,12,7,C.cream,1.2);s.box(3,0,z+10,22,14,1.5,p[1],.7);for(let j=0;j<3;j++)s.badge(-3+j*6,d*.48,b+h*.79,4,4,p[2]);}
    else if(i===7){for(const [xx,yy,ht] of [[-16,0,13],[0,-2,18],[16,1,11]]){s.disk(xx,yy,z+2,8,8,ht,C.glass,5,.15);}}
    else if(i===10){for(let j=0;j<7;j++)s.box((j-3)*w/7,d*.38,z+2.8,w/7,d*.73,j%2?2.5:3.0,j%2?p[0]:C.cream);
      for(let j=0;j<7;j++)s.panel((j-3)*w/7,d*.75,z+3,[[-3,0],[3,0],[2,-4],[0,-5],[-2,-4]],1,j%2?p[0]:C.cream);
    }else{for(let j=0;j<5;j++)s.box((j-2)*w*.20,d*.41,z+2.8,w*.12,4,5,p[0]);for(const xx of [-w*.41,w*.41])s.disk(xx,-d*.32,z+2.8,9,9,11,p[0],6,.12);}
  },{wood:2,cloth:1});
  (window.EXTRA_LIBS ||= []).push({key:'inside',families});
})();
