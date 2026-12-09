// Roof tiles keep individual ownership and costs. Neighbouring tiles share a ridge.
const JoinedRoofs=(()=>{
  const palettes={
    'roof-tile':{near:['#c47146','#cf8051','#cc784d','#bf7047'],far:['#df975e','#e3a16d','#d79160','#e0a16e'],line:'#ac623e',ridge:'#efb581'},
    'roof-slate':{near:['#5c7887','#617c8a','#587281','#69828d'],far:['#879ba2','#90a2aa','#8299a3','#8da1a6'],line:'#496270',ridge:'#adc0bf'},
    'roof-green':{near:['#74834c','#7c9054','#788b4f','#819358'],far:['#9daf70','#a5b277','#9aaa6b','#a7b87b'],line:'#647445',ridge:'#c2c883'}
  };
  function connected(pieces){
    const cells=new Map(),output=new Map(),used=new Set();
    for(const p of pieces)if(palettes[p.kind]&&!p.floral)cells.set(p.x+','+p.z,p);
    for(const p of [...cells.values()].sort((a,b)=>a.z-b.z||a.x-b.x)){
      if(used.has(p.uid))continue;
      const matches=(x,z)=>{
        const q=cells.get(x+','+z);
        return q&&!used.has(q.uid)&&q.kind===p.kind&&q.r===p.r&&(q.color||null)===(p.color||null);
      };
      let w=1,h=1;
      while(matches(p.x+w,p.z))w++;
      while(Array.from({length:w},(_,i)=>matches(p.x+i,p.z+h)).every(Boolean))h++;
      if(w*h<2)continue;
      const alongX=(w>=h)!==!!(p.r%2);
      const group={x:p.x,z:p.z,w,h,alongX,palette:TowerArt.roofPalette(p.color,palettes[p.kind])};
      for(let z=p.z;z<p.z+h;z++)for(let x=p.x;x<p.x+w;x++){
        const q=cells.get(x+','+z);used.add(q.uid);output.set(q.uid,group);
      }
    }
    return output;
  }
  const slatePatterns=new WeakMap();
  function slateSurface(c,texture,quad,u0,u1,a,b,mid){
    if(!texture?.naturalWidth)return;
    let pattern=slatePatterns.get(c);
    if(!pattern){pattern=c.createPattern(texture,'repeat');if(!pattern)return;slatePatterns.set(c,pattern)}
    const dir=(a+b)/2<mid?-1:1,d0=(a-mid)*dir,d1=(b-mid)*dir;
    const [p,q,,s]=quad,ux=(q[0]-p[0])/(u1-u0),uy=(q[1]-p[1])/(u1-u0);
    const vx=(s[0]-p[0])/(d1-d0),vy=(s[1]-p[1])/(d1-d0),pixels=texture.naturalWidth/1.65;
    c.save();c.transform(ux/pixels,uy/pixels,vx/pixels,vy/pixels,p[0]-ux*u0-vx*d0,p[1]-uy*u0-vy*d0);
    c.globalCompositeOperation='soft-light';c.fillStyle=pattern;
    c.fillRect(u0*pixels,Math.min(d0,d1)*pixels,(u1-u0)*pixels,Math.abs(d1-d0)*pixels);c.restore();
  }
  function draw(c,part,g,project,tw,texture){
    const outer=.045, eave=.735, depth=.064, uSize=g.alongX?g.w:g.h,tSize=g.alongX?g.h:g.w;
    const iu=g.alongX?part.x-g.x:part.z-g.z,it=g.alongX?part.z-g.z:part.x-g.x;
    const u0=iu===0?-outer:iu,u1=iu+1===uSize?iu+1+outer:iu+1;
    const t0=it===0?-outer:it,t1=it+1===tSize?it+1+outer:it+1;
    const mid=tSize/2,rise=Math.min(1.28,.18+.28*tSize);
    const height=t=>eave+rise*(1-Math.abs(t-mid)/(mid+outer));
    function pt(u,t,y){
      const a=project(g.x-.5+(g.alongX?u:t),g.z-.5+(g.alongX?t:u));
      return [a.x,a.y-y*tw*Math.sqrt(3/8)];
    }
    const outline=[];
    function poly(points,fill,seam=fill,edge=Math.max(.4,tw*.006)){
      c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
      c.fillStyle=fill;c.fill();if(seam){c.strokeStyle=seam;c.lineWidth=edge;c.stroke()}
    }
    function beam(a,b,color,width){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
    const profile=t0<mid&&mid<t1?[t0,mid,t1]:[t0,t1];
    const nearEnd=g.alongX?iu===0:iu+1===uSize,nearU=g.alongX?u0:u1;
    // A timber gable closes the space between the wall top and the slopes.
    if(nearEnd){
      const face=[pt(nearU,t0,eave-depth),pt(nearU,t1,eave-depth),...profile.slice().reverse().map(t=>pt(nearU,t,height(t)))];
      poly(face,'#d9bd8c');outline.push(face);
      for(let i=0;i<profile.length-1;i++)beam(pt(nearU,profile[i],height(profile[i])-.03),pt(nearU,profile[i+1],height(profile[i+1])-.03),'#966846',Math.max(1,tw*.035));
      if(t0<=mid&&mid<t1)beam(pt(nearU,mid,eave),pt(nearU,mid,height(mid)),'#a4794e',Math.max(1,tw*.04));
      if(tSize>=2){
        c.save();c.beginPath();face.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();
        for(const end of [0,tSize]){
          beam(pt(nearU,end,eave),pt(nearU,mid,eave+rise*.65),'#986a4b',Math.max(.8,tw*.034));
        }
        const pane=Array.from({length:8},(_,i)=>{const a=Math.PI*i/4;return pt(nearU,mid+Math.cos(a)*.16,eave+rise*.43+Math.sin(a)*.12)});
        poly(pane,'#526b6a','#e8bc7d',Math.max(.8,tw*.025));c.restore();
        for(const post of [mid*.48,tSize-mid*.48]){
          if(t0<=post&&post<t1)beam(pt(nearU,post,eave),pt(nearU,post,height(post)-.038),'#af8359',Math.max(1,tw*.028));
        }
      }
    }
    for(const t of [t0,t1]){
      if(t!==-outer&&t!==tSize+outer)continue;
      const lip=[pt(u0,t,eave-depth),pt(u1,t,eave-depth),pt(u1,t,eave),pt(u0,t,eave)];
      poly(lip,'#916748');outline.push(lip);
    }
    for(let i=0;i<profile.length-1;i++){
      const a=profile[i],b=profile[i+1],near=g.alongX?(a+b)/2>mid:(a+b)/2<mid;
      const shades=near?g.palette.near:g.palette.far;
      const panel=[pt(u0,a,height(a)),pt(u1,a,height(a)),pt(u1,b,height(b)),pt(u0,b,height(b))];
      poly(panel,shades[1]);outline.push(panel);
      const steps=3;
      for(let row=Math.floor(a*steps);row<Math.ceil(b*steps);row++){
        const lo=Math.max(a,row/steps),hi=Math.min(b,(row+1)/steps);
        if(hi-lo<.00001)continue;
        const off=(Math.abs(row)%2)/6;
        for(let col=Math.floor((u0-off)*3);col<Math.ceil((u1-off)*3);col++){
          const l=Math.max(u0,col/3+off),r=Math.min(u1,(col+1)/3+off);
          if(r-l<.00001)continue;
          const tile=[pt(l,lo,height(lo)),pt(r,lo,height(lo)),pt(r,hi,height(hi)),pt(l,hi,height(hi))];
          const color=shades[Math.abs((row+5)*17+(col+5)*7)%shades.length];
          poly(tile,color,color,Math.max(.4,tw*.005));
          if(Math.abs(l-(col/3+off))<.001)beam(tile[0],tile[3],g.palette.line,Math.max(.35,tw*.004));
        }
        if(Math.abs(hi-(row+1)/steps)<.001)beam(pt(u0,hi,height(hi)),pt(u1,hi,height(hi)),g.palette.line,Math.max(.45,tw*.006));
      }
      slateSurface(c,texture,panel,u0,u1,a,b,mid);
    }
    if(t0<=mid&&mid<t1)beam(pt(u0,mid,height(mid)),pt(u1,mid,height(mid)),g.palette.ridge,Math.max(1,tw*.034));
    return outline;
  }
  function contains(polys,x,y){
    return polys.some(poly=>{
      let inside=false;
      for(let i=0,j=poly.length-1;i<poly.length;j=i++){
        const [xi,yi]=poly[i],[xj,yj]=poly[j];
        if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside;
      }
      return inside;
    });
  }
  return {connected,draw,contains};
})();
