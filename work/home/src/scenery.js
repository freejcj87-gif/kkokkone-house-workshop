// Ground, sea, sky, meadow and drifting particles.
import * as THREE from 'three';
import { WORLD, HALF, GRID, U, dress, shadowOf, glsl, random, mix, clamp } from './shared.js';

// The land is laid in tiles. Each one is drawn finely near the eye and coarsely far away, and a tile of plain sea bed is not drawn at all.
const TILE = 64, SIDE = WORLD / GRID * TILE, detail = [64, 32, 16];
// A square sheet with a hem that hangs down, so that two neighbours of different detail never show a gap.
function sheetOf(n) {
  const p = [], ix = [], put = (i, j, y) => { p.push((i / n - .5) * SIDE, y, (j / n - .5) * SIDE); return p.length / 3 - 1; }; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) put(i, j, 0);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const drop = -38 / n, hem = f => { let a = -1, b = -1; for (let t = 0; t <= n; t++) { const [i, j] = f(t), c = j * (n + 1) + i, d = put(i, j, drop); if (t) ix.push(a, b, c, b, d, c); a = c; b = d; } }; hem(t => [t, n]); hem(t => [n, n - t]); hem(t => [n - t, 0]); hem(t => [0, t]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(ix); return g;
}
export function ground() {
  const lift = 'transformed.y+=hAt((modelMatrix*vec4(position,1.)).xz);';
  const mat = dress(new THREE.MeshStandardMaterial({ roughness: .96, metalness: 0 }), {
    key: 'ground', normal: 'objectNormal=hNormal((modelMatrix*vec4(position,1.)).xz);', vertex: lift, snow: 0, glow: 1,
    fragmentPars: 'float groundRough;',
    surface: `
      vec2 p=vWP.xz; float h=vWP.y; vec4 m=texture2D(uMask,p/WORLD+.5);
      vec4 n1=texture2D(uNoise,p*.11),n2=texture2D(uNoise,p*.47),fine=texture2D(uNoise,p*1.35);
      vec3 sand=mix(vec3(.80,.63,.40),vec3(.92,.77,.54),n1.r*.6+n2.g*.4); sand*=.90+.20*fine.a;
      float ripple=sin(h*30.+n2.r*7.+n1.g*9.); sand*=1.+.035*ripple*smoothstep(.0,.35,h);
      float damp=smoothstep(.20,.02,h+(n1.r-.5)*.10-uSea); sand*=mix(vec3(1.),vec3(.67,.62,.58),damp);
      sand=mix(sand,vec3(.55,.62,.50),smoothstep(-.3,-2.4,h)*.6);
      float pebble=smoothstep(.62,.80,fine.b)*smoothstep(.55,.72,n1.g); sand=mix(sand,vec3(.52,.47,.43)*(.8+.4*n2.a),pebble*.75);
      float strata=.5+.5*sin(vWP.y*7.5+n1.r*5.);
      vec3 rock=mix(vec3(.36,.31,.27),vec3(.56,.49,.41),n2.r*.7+strata*.3); rock*=.72+.45*smoothstep(.03,.22,n2.b)*(.6+.4*fine.a);
      vec3 soil=mix(vec3(.40,.27,.16),vec3(.53,.38,.23),n2.g);
      float steep=1.-smoothstep(.62,.84,wn.y+(n2.r-.5)*.22);
      vec3 base=mix(sand,mix(soil,rock,smoothstep(.15,.65,n1.r+h*.10)),steep*smoothstep(-.6,.3,h));
      float grass=meadow(p,h,wn.y,m);
      vec3 turf=meadowColor(p)*(.80+.34*fine.a)*(.84+.32*n2.g);
      base=mix(base,mix(sand*.86,turf,.55),smoothstep(.0,.35,grass)); base=mix(base,turf,smoothstep(.25,.8,grass));
      vec4 st=texture2D(uStones,p*.225); float wob=(n2.r-.5)*.5;
      float cob=smoothstep(.34,.60,m.r+wob*.55),dirt=smoothstep(.26,.66,m.g+wob*.7);
      vec3 trail=mix(vec3(.60,.44,.28),vec3(.74,.57,.38),n2.g)*(.82+.34*fine.a)*(1.-.22*pebble);
      base=mix(base,trail,dirt);
      vec3 stone=st.rgb*mix(vec3(.80,.72,.64),vec3(.98,.92,.84),n1.g);
      stone=mix(turf*.62,stone,smoothstep(.10,.34,st.a+wob*.2)); base=mix(base,stone,cob);
      float e=.02; vec2 bump=vec2(texture2D(uStones,(p+vec2(e,0.))*.225).a-st.a,texture2D(uStones,(p+vec2(0.,e))*.225).a-st.a)*cob*1.35;
      bump+=(vec2(texture2D(uNoise,(p+vec2(.05,0.))*.47).r,texture2D(uNoise,(p+vec2(0.,.05))*.47).r)-n2.r)*1.4*(1.-cob);
      wn=normalize(wn-vec3(bump.x,0.,bump.y)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
      float drift=(n1.r-.5)*.42+(n2.g-.5)*.18;
      float sn=uSnow*smoothstep(.10,.34,h+drift*.5)*smoothstep(.46,.74,wn.y+drift*.3)*(1.-.58*cob*smoothstep(.3,.8,st.a+drift));
      base=mix(base,mix(vec3(.74,.83,.96),vec3(.95,.97,1.),smoothstep(.25,.8,n1.g)),sn);
      base*=mix(1.,.66,m.a*.55);
      diffuseColor.rgb=base; roughnessFactor=mix(.97,.42,damp*(1.-grass)); roughnessFactor=mix(roughnessFactor,.78,cob);`
  });
  const group = new THREE.Group(), sheets = detail.map(sheetOf), depth = shadowOf({ key: 'ground', vertex: lift }), tiles = [], n = GRID / TILE;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const m = new THREE.Mesh(sheets[2], mat); m.position.set((i + .5) * SIDE - HALF, 0, (j + .5) * SIDE - HALF); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(), SIDE); m.receiveShadow = m.castShadow = true; m.customDepthMaterial = depth; m.visible = false; tiles.push({ m, i: i * TILE, j: j * TILE }); group.add(m); }
  // The deep sea hides what lies under it, so a plain sheet will do there.
  const bed = new THREE.PlaneGeometry(3400, 3400); bed.rotateX(-Math.PI / 2); const floor = new THREE.Mesh(bed, new THREE.MeshBasicMaterial({ color: '#05344f', fog: false })); floor.position.y = -6.03; floor.renderOrder = -1; group.add(floor);
  // The ground changed inside this rectangle of the height grid.
  group.reshape = (field, r) => { for (const t of tiles) if (t.i <= r[2] && t.j <= r[3] && t.i + TILE >= r[0] && t.j + TILE >= r[1]) { const [lo, hi] = field.range(t.i, t.j, t.i + TILE, t.j + TILE); t.m.visible = hi > -5.99; t.m.boundingSphere.center.y = (lo + hi) / 2; t.m.boundingSphere.radius = Math.hypot(SIDE * .7072, (hi - lo) / 2 + .6); } };
  // Sharp enough for the eye: near tiles get every point of the grid.
  group.focus = (cam, k = 1) => { const p = cam.position; for (const { m } of tiles) if (m.visible) { const dx = Math.max(0, Math.abs(p.x - m.position.x) - SIDE / 2), dz = Math.max(0, Math.abs(p.z - m.position.z) - SIDE / 2), d = Math.hypot(dx, dz, p.y) * k, was = m.level ?? 9, far = d > 210 ? 2 : d > 96 ? 1 : 0, near = d > 196 ? 2 : d > 88 ? 1 : 0, l = was > far ? far : was < near ? near : was; if (l !== was) { m.level = l; m.geometry = sheets[l]; } } };
  return group;
}

const skyGlsl = `
uniform vec3 uSkyTop,uSkyLow,uSun,uSunColor,uFogColor,uCloud;
vec3 skyColor(vec3 d){
  float y=clamp(d.y,0.,1.); vec3 c=mix(uSkyLow,uSkyTop,pow(smoothstep(-.02,.72,y),.62));
  float s=max(0.,dot(d,normalize(uSun))); c+=uSunColor*(pow(s,9.)*.13+pow(s,90.)*.34)*(1.-uNight*.6);
  return c;
}`;
export function sky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { ...U },
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
    fragmentShader: 'varying vec3 vD;' + glsl + skyGlsl + `
      void main(){
        vec3 d=normalize(vD),c=skyColor(d); float s=dot(d,normalize(uSun));
        c+=uSunColor*smoothstep(.9992,.9996,s)*mix(6.,1.7,uNight);
        if(d.y>.0){
          vec2 q=d.xz/(d.y+.16); float t=uTime*.0035;
          float a=textureLod(uNoise,q*.105+vec2(t,0.),0.).r,b=textureLod(uNoise,q*.29-vec2(t*1.6,.2),0.).g,e=textureLod(uNoise,q*.71+t,0.).r;
          float cl=smoothstep(.52,.80,a*.68+b*.28+e*.12)*smoothstep(.02,.20,d.y);
          vec3 cc=mix(uCloud*.82,uCloud*1.08,smoothstep(.3,.7,b+(s*.2)))+uSunColor*pow(max(s,0.),6.)*.16; c=mix(c,cc,cl*.82);
          vec2 g=q*46.,id=floor(g); float r=hash21(id); vec2 o=fract(g)-.5-vec2(hash21(id+7.)-.5,hash21(id+3.)-.5)*.7;
          float star=step(.972,r)*smoothstep(.10,.0,length(o))*(.55+.45*sin(uTime*(1.+r*2.)+r*90.)); c+=star*uNight*(1.-cl)*smoothstep(.02,.25,d.y)*vec3(.95,.97,1.)*1.5;
        }
        c=mix(uFogColor,c,smoothstep(-.01,.10,d.y));
        gl_FragColor=vec4(c,1.);
      }`
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(10, 40, 24), mat); m.frustumCulled = false; m.renderOrder = -10; return m;
}

export function sea() {
  const g = new THREE.PlaneGeometry(3400, 3400, 1, 1); g.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { ...U, uShadeless: { value: 0 }, uTouch: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -99, 0)) } },
    vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'varying vec3 vW;uniform vec4 uTouch[6];uniform float uFog;' + glsl + skyGlsl + `
      void main(){
        vec2 p=vW.xz; float t=uTime; vec2 a=abs(p); float rim=max(a.x,a.y);
        float h=rim<WORLD*.5?hAt(p):-6.; h=mix(h,-6.,smoothstep(WORLD*.5-8.,WORLD*.5,rim));
        float depth=max(0.,vW.y-h); vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW);
        vec4 fl=rim<WORLD*.5?texture2D(uFlow,hUv(p)):vec4(.5,.5,0.,0.); vec2 dir=(fl.rg-.502)*2.; float run=smoothstep(.25,.8,fl.b);
        float calm=1./(1.+dist*.012);
        vec4 w1=texture2D(uNoise,p*.031+vec2(t*.010,t*.006)),w2=texture2D(uNoise,p*.083-vec2(t*.013,-t*.009)),w3=texture2D(uNoise,p*.27+vec2(-t*.03,t*.024));
        vec2 slope=((w1.rg-.5)*.50+(w2.gr-.5)*.42+(w3.rg-.5)*.24*calm)*mix(1.,.55,run);
        float f1=fract(t*.22),f2=fract(t*.22+.5); vec2 q=p*.31;
        vec4 r1=texture2D(uNoise,q-dir*f1*1.0),r2=texture2D(uNoise,q+.37-dir*f2*1.0); vec4 rv=mix(r1,r2,abs(f1*2.-1.));
        slope+=(rv.rg-.5)*.75*run;
        float ring=0.; for(int i=0;i<6;i++){float age=t-uTouch[i].z; if(age<2.6){float d=length(p-uTouch[i].xy); float k=(1.-age/2.6)*uTouch[i].w; ring+=k*smoothstep(.16,.0,abs(d-age*.95))+k*.6*smoothstep(.12,.0,abs(d-age*.55));}}
        vec3 N=normalize(vec3(slope.x,1.,slope.y));
        vec3 shallow=mix(vec3(.24,.74,.66),vec3(.075,.58,.60),smoothstep(.05,.75,depth)),mid=vec3(.025,.40,.52),deep=vec3(.018,.205,.355);
        vec3 body=mix(shallow,mid,smoothstep(.35,2.3,depth)); body=mix(body,deep,smoothstep(1.9,5.7,depth+(w1.r-.5)*1.6));
        float day=clamp(dot(uSunColor,vec3(.33))*.86,.0,1.15);
        vec3 light=mix(vec3(.105,.15,.29),vec3(1.),1.-uNight)*mix(1.,day,.75); body*=light;
        vec3 R=reflect(-V,N); R.y=abs(R.y); float fr=.02+.50*pow(1.-max(dot(N,V),0.),4.6);
        vec3 refl=mix(skyColor(normalize(R)),mix(uSkyLow,uSkyTop,.62),.86); vec3 col=mix(body,refl,fr);
        vec3 H=normalize(V+normalize(uSun)); float glint=pow(max(dot(normalize(vec3(slope.x*1.5,1.,slope.y*1.5)),H),0.),260.); col+=uSunColor*glint*1.7*(1.-uNight*.65);
        float caustic=smoothstep(.13,.0,texture2D(uNoise,p*.23+(w2.rg-.5)*.16+t*.006).b)*smoothstep(2.1,.25,depth)*smoothstep(.03,.3,depth); col+=vec3(.34,.42,.34)*caustic*.34*light*(1.-uNight);
        // Lace that thickens at the shoreline and travels in with each swell.
        float web=texture2D(uNoise,p*.150+(w2.rg-.5)*.10+vec2(t*.004,0.)).b,web2=texture2D(uNoise,p*.34-(w1.rg-.5)*.18).b;
        float swell=.5+.5*sin(depth*5.6+t*.95+w1.r*7.); float near=smoothstep(1.22,.02,depth);
        float lace=smoothstep(.02+.32*near*near+.10*swell*near,.0,web)*smoothstep(1.55,.45,depth);
        lace=max(lace*.85,smoothstep(.24*near,.0,web2)*smoothstep(.75,.2,depth)*.65);
        float band=smoothstep(.78,.98,swell)*smoothstep(1.05,.30,depth)*smoothstep(.02,.22,web+.12*w3.r)*.72;
        float edge=smoothstep(.135+.05*(w3.r-.5),.02,depth);
        float foam=clamp(max(max(lace*(.35+.65*near),band),edge*.95),0.,1.)*(1.-run*.72);
        float streak=run*smoothstep(.56,.80,rv.g*.72+rv.r*.42)*smoothstep(-.02,.20,depth)*.62; foam=max(foam,streak); foam=max(foam,clamp(ring,0.,1.)*.8);
        vec3 fc=mix(vec3(.28,.36,.55),vec3(1.0,.985,.95),1.-uNight)*mix(1.,day,.8);
        col=mix(col,fc,foam*.93);
        vec3 warm=rim<WORLD*.5?texture2D(uGlow,p/WORLD+.5).rgb:vec3(0.); col+=warm*warm*uNight*(.30+.9*glint+.35*foam);
        float alpha=mix(.34,.96,smoothstep(.0,1.15,depth))+.04*smoothstep(3.6,5.6,depth); alpha=max(alpha,fr); alpha=max(alpha,foam); alpha*=smoothstep(.0,.028,depth);
        float haze=1.-exp(-pow(dist*uFog,2.)); col=mix(col,uFogColor,haze); alpha=max(alpha,haze*step(WORLD*.5-9.6,rim));
        gl_FragColor=vec4(col,alpha);
      }`
  });
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 5;
  let n = 0;
  m.ripple = (x, z, k = 1) => mat.uniforms.uTouch.value[n++ % 6].set(x, z, U.uTime.value, k);
  return m;
}

// Every tuft sits on a lattice that wraps around the focus. The ground texture decides its size,
// so digging, paving and planting never touch these buffers.
function blades(count, step, geometry, o) {
  const g = new THREE.InstancedBufferGeometry(); g.index = geometry.index; for (const k in geometry.attributes) g.setAttribute(k, geometry.attributes[k]);
  const id = new Float32Array(count * count * 2); for (let j = 0, k = 0; j < count; j++) for (let i = 0; i < count; i++) { id[k++] = i; id[k++] = j; }
  g.setAttribute('cell', new THREE.InstancedBufferAttribute(id, 2)); g.instanceCount = count * count;
  const uniforms = { uFocus: { value: new THREE.Vector2() }, uStep: { value: step }, uTall: { value: 1 } };
  const mat = dress(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .92, vertexColors: true }), {
    key: o.key, uniforms, snow: 0, normal: 'objectNormal=vec3(0.,1.,0.);',
    vertexPars: `attribute vec2 cell;uniform vec2 uFocus;uniform float uStep,uTall;centroid varying vec3 vTint;const float COUNT=${count.toFixed(1)};\n` + (o.pars || ''),
    vertex: `
      vec2 lat=cell-COUNT*.5; vec2 wrap=floor((uFocus/uStep-lat)/COUNT+.5)*COUNT; vec2 key=lat+wrap;
      float r1=hash21(key+17.),r2=hash21(key*1.7+3.),r3=hash21(key*.7+41.);
      vec2 at=(key+vec2(r1,r2)-.5)*uStep; float gh=hAt(at); vec3 gn=hNormal(at); vec4 gm=textureLod(uMask,at/WORLD+.5,0.);
      float grow=meadow(at,gh,gn.y,gm)*(1.-smoothstep(.02,.35,gm.a));
      float reach=COUNT*uStep*.5; grow*=1.-smoothstep(.72,.98,length(at-uFocus)/reach);
      float turn=r3*6.283; vec3 q=position; q.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*q.xz;
      float left=1.;
      ${o.size}
      float bend=q.y*q.y; vec2 gust=(textureLod(uNoise,at*.018+uTime*vec2(.028,.017),0.).rg-.5)*uWind;
      transformed=vec3(at.x,gh,at.y)+q; transformed.xz+=(gust*1.5+.05*sin(uTime*2.1+r1*6.)*uWind)*bend*${o.sway || '1.6'};
      if(left<.02)transformed=vec3(0.,-60.,0.); // folded away for good, or it leaves a stray pixel`,
    fragmentPars: 'centroid varying vec3 vTint;', color: 'diffuseColor.rgb=vTint;',
    patch(sh) { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);'); }
  });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.uniforms = uniforms; return mesh;
}
export function grass(count) {
  const p = [], c = [], n = [], ix = []; const r = random(5), blades_ = 6;
  for (let b = 0; b < blades_; b++) {
    const a = b / blades_ * Math.PI * 2 + r() * .8, d = .05 + r() * .11, x = Math.cos(a) * d, z = Math.sin(a) * d, lean = .06 + r() * .10, h = .42 + r() * .30, w = .030 + r() * .012, t = a + 1.3 + r();
    const sx = Math.cos(t) * w, sz = Math.sin(t) * w, k = p.length / 3;
    for (const [f, y, s] of [[0, 0, 1], [.38, .55, .78], [1, 1, .02]]) for (const e of [-1, 1]) { p.push(x + Math.cos(a) * lean * f + sx * e * s, h * y, z + Math.sin(a) * lean * f + sz * e * s); n.push(0, 1, 0); c.push(y, r(), 0); }
    ix.push(k, k + 1, k + 3, k, k + 3, k + 2, k + 2, k + 3, k + 5, k + 2, k + 5, k + 4);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix);
  return blades(count, .3, g, {
    key: 'grass', size: `
      float big=mix(.55,1.18,r2)*(.72+.6*textureLod(uNoise,at*.05,0.).g); left=smoothstep(.12,.75,grow); q*=left*big*uTall*(1.-.62*uSnow);
      vTint=meadowColorV(at)*mix(.62,1.32,color.r)*(.9+.2*color.g); vTint=mix(vTint,vec3(.84,.90,.98),uSnow*(.35+.65*color.r));`,
    pars: `vec3 meadowColorV(vec2 p){float a=textureLod(uNoise,p*.021,0.).r,b=textureLod(uNoise,p*.067+.3,0.).g;vec3 c=mix(uGrassA,uGrassB,smoothstep(.34,.72,a));return mix(c,uGrassC,smoothstep(.50,.80,b)*.72);}`
  });
}
export function wildflowers(count) {
  const p = [], c = [], n = [], ix = [];
  const quad = (a, b, d, e, col) => { const k = p.length / 3; for (const v of [a, b, d, e]) { p.push(...v); n.push(0, 1, 0); c.push(...col); } ix.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  quad([-.012, 0, 0], [.012, 0, 0], [.010, .5, 0], [-.010, .5, 0], [0, 0, 0]);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, b = a + .30, m = a - .30, R = .15; quad([Math.cos(a) * .02, .5, Math.sin(a) * .02], [Math.cos(m) * R * .72, .525, Math.sin(m) * R * .72], [Math.cos(a) * R, .515, Math.sin(a) * R], [Math.cos(b) * R * .72, .525, Math.sin(b) * R * .72], [1, 0, 0]); }
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3, x = Math.cos(a) * .046, z = Math.sin(a) * .046; quad([-x, .53, -z], [z * .8, .545, -x * .8], [x, .53, z], [-z * .8, .545, x * .8], [0, 1, 0]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix);
  return blades(count, .6, g, {
    key: 'flowers', sway: '1.2', pars: '', size: `
      float bed=textureLod(uNoise,at*.034+.61,0.).r,bed2=textureLod(uNoise,at*.025+.17,0.).g;
      float keep=step(r1,mix(.05,.72,smoothstep(.50,.72,bed)))*step(.66,grow)*mix(.7,1.,grow);
      q*=keep*mix(.58,.98,r2)*uTall*(1.-uSnow)*uBloomSeason; q.y*=mix(.8,1.5,r3);
      left=keep*(1.-uSnow)*uBloomSeason; vec3 petal=bed2<.44?vec3(.96,.94,.88):bed2<.58?(r3<.5?vec3(.98,.80,.26):vec3(.96,.94,.88)):(r3<.6?vec3(.93,.46,.60):vec3(.62,.48,.84));
      vTint=color.r>.5?petal:color.g>.5?vec3(.95,.62,.10):vec3(.22,.42,.13);`
  });
}

// One particle system: petals, summer fireflies, falling leaves or snow, wrapped around the camera.
export function flurry(count) {
  const g = new THREE.BufferGeometry(), a = new Float32Array(count * 4), r = random(77);
  for (let i = 0; i < a.length; i++) a[i] = r();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3)); g.setAttribute('seed', new THREE.BufferAttribute(a, 4));
  const u = { ...U, uCenter: { value: new THREE.Vector3() }, uKind: { value: 0 }, uAmount: { value: 0 }, uScale: { value: 1 }, uBox: { value: new THREE.Vector3(44, 20, 44) }, uHome: { value: new THREE.Vector4(0, 0, 0, 0) } };
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: u,
    vertexShader: `attribute vec4 seed;uniform vec4 uHome;uniform vec3 uCenter,uBox;uniform float uTime,uKind,uAmount,uScale;varying vec4 vS;varying float vA;
      void main(){ float t=uTime; vec3 p=seed.xyz*uBox; float fall=uKind<.5?.75:uKind<1.5?.0:uKind<2.5?.9:1.5;
        p.y-=t*fall*(.6+.8*seed.w); p.x+=t*(uKind<1.5?.35:.5)*(.5+seed.w)+sin(t*(.7+seed.w)+seed.x*30.)*.9; p.z+=cos(t*(.6+seed.y)+seed.z*30.)*.9;
        if(uKind>.5&&uKind<1.5)p.y=seed.y*4.5+sin(t*.6+seed.x*30.)*.7;
        vec3 lo=uCenter-uBox*vec3(.5,.0,.5); p=uKind>.5&&uKind<1.5?vec3(lo.x+mod(p.x-lo.x,uBox.x),p.y+.8,lo.z+mod(p.z-lo.z,uBox.z)):lo+mod(p-lo,uBox);
        vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float s=uKind<.5?.17:uKind<1.5?.24:uKind<2.5?.20:.115;
        gl_PointSize=clamp(s*(.7+.6*seed.w)*uScale/-v.z,1.2,60.); vS=seed; vA=step(seed.w,uAmount)*smoothstep(uBox.y,uBox.y*.8,p.y-lo.y)*smoothstep(1.2,3.,-v.z); if(abs(p.x-uHome.x)<uHome.z&&abs(p.z-uHome.y)<uHome.w)vA=0.; if(vA<.01)gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: `varying vec4 vS;varying float vA;uniform float uTime,uKind,uNight;
      void main(){ vec2 q=gl_PointCoord*2.-1.; float t=uTime*(1.+vS.w)+vS.x*30.; float c=cos(t),s=sin(t); q=mat2(c,-s,s,c)*q; vec4 col;
        if(uKind<.5){ q.y*=1.+.9*abs(sin(t*.8)); float d=length(q*vec2(1.55,1.)); if(d>.92)discard; col=vec4(mix(vec3(1.,.70,.80),vec3(1.,.90,.93),vS.y)*mix(1.,.34,uNight),1.); }
        else if(uKind<1.5){ float d=length(q); float bl=.35+.65*pow(.5+.5*sin(uTime*(1.+vS.w*1.4)+vS.z*40.),2.); col=vec4(vec3(1.7,1.55,.55)*2.2,(exp(-d*d*7.)-.02)*bl*uNight); }
        else if(uKind<2.5){ q.y*=1.+1.3*abs(sin(t*.7)); float d=length(q*vec2(1.7,1.)); if(d>.95)discard; col=vec4(mix(vec3(.80,.29,.08),vec3(.95,.65,.17),vS.y)*mix(1.,.34,uNight),1.); }
        else { float d=length(q); col=vec4(mix(vec3(1.),vec3(.62,.70,.92),uNight),smoothstep(1.,.35,d)*.92); }
        gl_FragColor=vec4(col.rgb,col.a*vA); }`
  });
  const m = new THREE.Points(g, mat); m.frustumCulled = false; m.renderOrder = 9; m.uniforms = u; return m;
}

// Quiet company on the horizon: hazy hills and a few sailing boats. They stand well beyond the widest island.
export function horizon() {
  const group = new THREE.Group(), r = random(12);
  const mat = new THREE.ShaderMaterial({ uniforms: { ...U }, vertexShader: 'varying float vY;varying vec3 vN;void main(){vY=position.y;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying float vY;varying vec3 vN;uniform vec3 uFogColor,uSkyTop,uSun;uniform float uSnow;void main(){vec3 c=mix(uSkyTop*vec3(.52,.68,.72),uSkyTop*.42+vec3(.05,.12,.06),clamp(vY/26.,0.,1.));c*=.86+.24*dot(normalize(vN),normalize(uSun));c=mix(c,uFogColor*1.08,.5+.45*uSnow*smoothstep(8.,22.,vY));c=mix(uFogColor,c,smoothstep(-1.,13.,vY)*.75);gl_FragColor=vec4(c,1.);}' });
  for (const [a, d, s] of [[.3, 330, 1.2], [.62, 390, 1.7], [1.9, 360, 1.3], [2.5, 420, 1.9], [3.6, 340, 1.1], [4.4, 400, 1.6], [5.5, 370, 1.4]]) {
    const g = new THREE.ConeGeometry(46 * s, 27 * s, 26, 7), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i) / (27 * s) + .5, k = 1 + (r() - .5) * .34 * (1 - y) + Math.sin(i * 1.7) * .11; p.setX(i, p.getX(i) * k * 1.7); p.setZ(i, p.getZ(i) * k); p.setY(i, p.getY(i) + (r() - .5) * 2.8 * s * y); }
    g.translate(0, 10 * s, 0); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.position.set(Math.cos(a) * d * 2.1, 0, Math.sin(a) * d * 2.1); m.scale.setScalar(2.1); m.rotation.y = r() * 6; group.add(m);
  }
  const boats = [];
  for (const [d, w, off] of [[148, .0062, .5], [176, -.0050, 2.9], [205, .0044, 4.4]]) {
    const b = new THREE.Group(), m = (g, c) => new THREE.Mesh(g, dress(new THREE.MeshStandardMaterial({ color: c, roughness: .8, side: THREE.DoubleSide }), { key: 'boat', glow: 0, snow: 0 }));
    const hull = new THREE.CapsuleGeometry(1.15, 4.6, 4, 12); hull.rotateX(Math.PI / 2); hull.scale(1, .78, 1); b.add(m(hull, '#8a4f33'));
    const mast = new THREE.CylinderGeometry(.09, .12, 7.6, 8); mast.translate(0, 4.2, .4); b.add(m(mast, '#6d4a34'));
    for (const [z0, z1, y1, c] of [[.2, -2.9, 7.4, '#fff3df'], [.7, 3.2, 6.2, '#f6b7a0']]) { const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute([0, 1.5, z0, .55, 1.6, z1, .1, y1, z0], 3)); s.setIndex([0, 1, 2]); s.computeVertexNormals(); b.add(m(s, c)); }
    b.scale.setScalar(1.5); boats.push({ b, d, w, off }); group.add(b);
  }
  group.tick = t => { for (const { b, d, w, off } of boats) { const a = off + t * w; b.position.set(Math.cos(a) * d, Math.sin(t * .8 + off) * .16 + .25, Math.sin(a) * d); b.rotation.set(Math.sin(t * .7 + off) * .05, -a + (w > 0 ? Math.PI : 0), Math.sin(t * .9) * .06); } };
  return group;
}

// Hour of day and season become light, sky and foliage colours.
const hours = [
  //  h  skyTop    skyLow    fog       sun       I    amb  hemiSky   hemiLow   night cloud
  [0, '#0e1a44', '#2f4279', '#2b3c70', '#8fa8ea', .85, .92, '#5a70b8', '#262f52', 1, '#3d4b7c'],
  [4.6, '#14235a', '#44508a', '#3c4a80', '#8fa8ea', .75, .88, '#5a70b8', '#262f52', 1, '#46548a'],
  [6, '#5a7fc4', '#ffc9a0', '#e8bfae', '#ffb27a', 1.9, 1.05, '#a9bfe8', '#7a6250', .42, '#ffd9c4'],
  [8, '#5b9fe2', '#dcecee', '#c9e0e6', '#ffe6bd', 3.1, 1.25, '#bcd9f2', '#8d7c58', 0, '#ffffff'],
  [12.5, '#4b95e0', '#d8edf3', '#c6e2ea', '#fff1d6', 3.5, 1.32, '#c4e0f6', '#93845c', 0, '#ffffff'],
  [16, '#5c9ad6', '#f1e4c8', '#dcdccb', '#ffdfa6', 3.3, 1.2, '#c2d6ea', '#96805a', 0, '#fff6e8'],
  [18.2, '#586fb8', '#ffb07a', '#e8ae92', '#ff9a58', 2.5, 1.0, '#b3aed6', '#80604f', .32, '#ffc4a4'],
  [19.6, '#26356f', '#a3709a', '#73649a', '#c79ac8', 1.0, .95, '#7681c4', '#3a3556', .88, '#8a6e9c'],
  [21, '#101d4b', '#364a83', '#2f4177', '#8fa8ea', .85, .92, '#5a70b8', '#262f52', 1, '#3f4e80'],
  [24, '#0e1a44', '#2f4279', '#2b3c70', '#8fa8ea', .85, .92, '#5a70b8', '#262f52', 1, '#3d4b7c']
];
const seasons = [
  ['#5c9136', '#97b94a', '#3c7a33', 1], ['#3f8232', '#7dab3c', '#2b6630', 1], ['#94863a', '#c49a45', '#7c6a31', .45], ['#8aa07a', '#a4b18a', '#728a70', 0]
];
const c1 = new THREE.Color(), c2 = new THREE.Color();
export class Weather {
  constructor(scene) {
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true; this.hemi = new THREE.HemisphereLight('#fff', '#888', 1);
    const s = this.sun.shadow; s.bias = -.0006; s.normalBias = .045; s.radius = 3.4; s.camera.near = 1; s.camera.far = 170;
    scene.add(this.sun, this.sun.target, this.hemi); this.scene = scene; scene.fog = new THREE.FogExp2('#cde2ea', .0042);
    this.hour = 10; this.season = 0; this.blend = [1, 0, 0, 0];
  }
  tick(dt, focus, radius) {
    const e = 1 - Math.exp(-dt * 2.2); let sum = 0;
    for (let i = 0; i < 4; i++) { this.blend[i] = mix(this.blend[i], i === this.season ? 1 : 0, e); if (this.blend[i] < .002) this.blend[i] = 0; sum += this.blend[i]; }
    for (let i = 0; i < 4; i++) this.blend[i] /= sum;
    const h = ((this.hour % 24) + 24) % 24; let i = 0; while (hours[i + 1][0] < h) i++;
    const a = hours[i], b = hours[i + 1], t = (h - a[0]) / (b[0] - a[0] || 1), col = (k, to) => to.copy(c1.set(a[k])).lerp(c2.set(b[k]), t);
    col(1, U.uSkyTop.value); col(2, U.uSkyLow.value); col(3, U.uFogColor.value); col(10, U.uCloud.value);
    col(4, this.sun.color); col(7, this.hemi.color); col(8, this.hemi.groundColor);
    this.sun.intensity = mix(a[5], b[5], t); this.hemi.intensity = mix(a[6], b[6], t) * 1.32; U.uNight.value = mix(a[9], b[9], t);
    U.uSnow.value = this.blend[3];
    U.uSunColor.value.copy(this.sun.color).multiplyScalar(this.sun.intensity / 3.1); this.scene.fog.color.copy(U.uFogColor.value);
    const mixTo = (k, to) => { to.setRGB(0, 0, 0); for (let j = 0; j < 4; j++) { c1.set(seasons[j][k]); to.r += c1.r * this.blend[j]; to.g += c1.g * this.blend[j]; to.b += c1.b * this.blend[j]; } };
    mixTo(0, U.uGrassA.value); mixTo(1, U.uGrassB.value); mixTo(2, U.uGrassC.value); U.uBloomSeason.value = seasons.reduce((n, s, j) => n + s[3] * this.blend[j], 0);
    const day = h > 5.3 && h < 19, f = day ? (h - 5.3) / 13.7 : ((h + 24 - 19) % 24) / 10.3, el = Math.sin(clamp(f) * Math.PI), az = mix(-1.0, 2.1, clamp(f));
    U.uSun.value.set(Math.cos(az) * mix(1, .52, el), Math.max(.22, el * 1.02), Math.sin(az) * mix(1, .52, el) * .9 + .28).normalize();
    const texel = radius * 2 / (this.sun.shadow.mapSize.x || 2048), x = Math.round(focus.x / texel / 4) * texel * 4, z = Math.round(focus.z / texel / 4) * texel * 4;
    this.sun.target.position.set(x, 0, z); const away = Math.max(85, radius * 1.55); this.sun.position.copy(U.uSun.value).multiplyScalar(away).add(this.sun.target.position);
    const s = this.sun.shadow, cam = s.camera; if (cam.right !== radius) { cam.left = cam.bottom = -radius; cam.right = cam.top = radius; cam.far = away * 2; s.bias = -.102 / cam.far; s.normalBias = Math.max(.045, texel * .8); cam.updateProjectionMatrix(); }
    // A wide view would drown in the same mist that flatters a near one.
    this.scene.fog.density = U.uFog.value = .0042 * clamp(66 / (focus.dist || 60), .2, 1);
  }
}
