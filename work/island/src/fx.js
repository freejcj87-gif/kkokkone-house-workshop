// Chimney smoke, camp fires, fountains, and the small bursts that answer a touch.
import * as THREE from 'three';
import { U, random } from './shared.js';

export class Steady { // endless emitters, animated entirely in the shader
  constructor(scene) {
    this.max = 1600; const g = this.g = new THREE.BufferGeometry(); for (const [n, s] of [['position', 3], ['seed', 4]]) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(this.max * s), s).setUsage(THREE.DynamicDrawUsage)); g.setDrawRange(0, 0);
    this.u = { ...U, uScale: { value: 800 } };
    this.m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 seed;uniform float uTime,uScale,uWind;varying vec4 vK;varying float vL;
        void main(){ float kind=floor(seed.x+.5),r=seed.y; vec3 p=position; float life=kind<.5?5.2:kind<1.5?.95:kind<2.5?1.05:1.7; float t=fract(uTime/life+r); vL=t; float a=seed.z*6.283; float s;
          if(kind<.5){ p.y+=t*3.3+.1; p.xz+=vec2(.75,.28)*t*t*2.0*uWind+vec2(cos(a),sin(a))*(.06+t*.34); s=mix(.22,1.05,sqrt(t)); }
          else if(kind<1.5){ p.xz+=vec2(cos(a),sin(a))*.24*(1.-t)*seed.w; p.y+=.10+t*(.95+.4*seed.w); s=mix(.62,.12,t); }
          else if(kind<2.5){ float v=.72+.12*seed.w; p.xz+=vec2(cos(a),sin(a))*t*v; p.y+=2.3*t-3.35*t*t; s=.105; }
          else { p.xz+=vec2(cos(a),sin(a))*(.12+t*.5); p.y+=.3+t*2.3; p.x+=sin(uTime*4.+r*30.)*.10; s=.06*(1.-t); }
          vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(s*uScale/-v.z,1.,220.); vK=seed; }`,
      fragmentShader: `varying vec4 vK;varying float vL;uniform float uNight,uTime;uniform vec3 uCloud,uSkyLow;uniform sampler2D uNoise;
        void main(){ vec2 q=gl_PointCoord*2.-1.; float d=length(q),kind=floor(vK.x+.5);
          if(kind<.5){ float n=texture2D(uNoise,q*.10+vK.yz+uTime*.01).r; float a=smoothstep(1.,.15,d+(n-.5)*1.1)*smoothstep(0.,.10,vL)*pow(1.-vL,1.5)*.55; vec3 c=mix(vec3(.93,.92,.90),uSkyLow,.35)*mix(1.,.30,uNight)*(1.06-.22*q.y); gl_FragColor=vec4(c*a,a); }
          else if(kind<1.5){ q.y=q.y*.72+.12; d=length(q); float a=smoothstep(1.,.05,d)*(1.-vL); vec3 c=mix(vec3(2.6,1.55,.42),vec3(2.0,.42,.07),smoothstep(.0,.8,vL+d*.35)); gl_FragColor=vec4(c*a*1.15,a*.35); }
          else if(kind<2.5){ float a=smoothstep(1.,.3,d)*.8; gl_FragColor=vec4(vec3(.80,.94,1.)*mix(1.,.45,uNight)*a,a*.8); }
          else { float a=smoothstep(1.,.1,d); gl_FragColor=vec4(vec3(3.2,1.3,.3)*a,0.); } }` }));
    this.m.frustumCulled = false; this.m.renderOrder = 8; scene.add(this.m);
  }
  set(list) { // [kind, x, y, z]
    const p = this.g.attributes.position, s = this.g.attributes.seed, r = random(3); let n = 0; const each = [16, 26, 34, 7];
    for (const [k, x, y, z] of list) for (let i = 0; i < each[k] && n < this.max; i++, n++) { p.setXYZ(n, x, y, z); s.setXYZW(n, k, (i + r() * .6) / each[k], r(), r()); }
    p.needsUpdate = s.needsUpdate = true; this.g.setDrawRange(0, n);
  }
}
const HEART = 0, STAR = 1, PUFF = 2, NOTE = 3, LEAF = 4, DROP = 5; export const shapes = { HEART, STAR, PUFF, NOTE, LEAF, DROP };
export class Burst {
  constructor(scene) {
    const n = this.n = 260, c = document.createElement('canvas'); c.width = 768; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.lineCap = 'round';
    x.beginPath(); x.moveTo(64, 104); x.bezierCurveTo(-8, 58, 22, 8, 64, 42); x.bezierCurveTo(106, 8, 136, 58, 64, 104); x.fill();
    x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 24 : 54; x.lineTo(192 + Math.cos(a) * r, 66 + Math.sin(a) * r); } x.fill();
    const g = x.createRadialGradient(320, 64, 4, 320, 64, 58); g.addColorStop(0, '#fff'); g.addColorStop(.55, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(256, 0, 128, 128); x.fillStyle = '#fff';
    x.lineWidth = 11; x.beginPath(); x.moveTo(440, 92); x.lineTo(440, 28); x.lineTo(484, 18); x.lineTo(484, 82); x.stroke(); for (const [a, b] of [[428, 94], [472, 84]]) { x.beginPath(); x.ellipse(a, b, 17, 13, -.3, 0, 7); x.fill(); }
    x.beginPath(); x.moveTo(536, 104); x.quadraticCurveTo(540, 26, 612, 22); x.quadraticCurveTo(612, 100, 536, 104); x.fill(); x.beginPath(); x.moveTo(704, 14); x.bezierCurveTo(746, 66, 742, 110, 704, 112); x.bezierCurveTo(666, 110, 662, 66, 704, 14); x.fill();
    const g2 = this.g = new THREE.BufferGeometry(); for (const [k, s] of [['position', 3], ['tint', 4], ['kind', 3]]) g2.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n * s), s).setUsage(THREE.DynamicDrawUsage));
    this.u = { t: { value: new THREE.CanvasTexture(c) }, uScale: { value: 800 } };
    this.m = new THREE.Points(g2, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'attribute vec4 tint;attribute vec3 kind;uniform float uScale;varying vec4 vT;varying vec2 vK;void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=tint.a>0.?clamp(kind.y*uScale/-v.z,1.,160.):0.;vT=tint;vK=kind.xz;}', fragmentShader: 'uniform sampler2D t;varying vec4 vT;varying vec2 vK;void main(){float c=cos(vK.y),s=sin(vK.y);vec2 q=mat2(c,-s,s,c)*(gl_PointCoord-.5)*1.15+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)discard;float a=texture2D(t,vec2((vK.x+q.x)/6.,1.-q.y)).a*vT.a;if(a<.02)discard;gl_FragColor=vec4(vT.rgb,a);}' }));
    this.m.frustumCulled = false; this.m.renderOrder = 10; scene.add(this.m); this.list = Array.from({ length: n }, () => ({ t: 1, life: 0 })); this.next = 0; this.r = random(55); this.quiet = true;
  }
  one(o) { Object.assign(this.list[this.next++ % this.n], { t: 0, life: 1, vx: 0, vy: 0, vz: 0, g: 0, drag: 1.5, spin: 0, turn: 0, size: .3, grow: 0, kind: PUFF, c: [1, 1, 1], a: 1 }, o); this.quiet = false; }
  pop(kind, x, y, z, count, colors, o = {}) {
    const r = this.r, c = new THREE.Color(); for (let i = 0; i < count; i++) { const a = r() * 6.283, v = (o.speed ?? 2) * (.5 + r() * .7); c.set(colors[i % colors.length]); this.one({ kind, x: x + (r() - .5) * (o.spread ?? .5), y: y + (r() - .5) * (o.spread ?? .5) * .5, z: z + (r() - .5) * (o.spread ?? .5), vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: (o.up ?? 2.2) * (.6 + r() * .7), g: o.g ?? 3, drag: o.drag ?? 1.6, life: (o.life ?? 1.2) * (.7 + r() * .6), size: (o.size ?? .32) * (.7 + r() * .6), spin: (r() - .5) * (o.spin ?? 2), turn: (r() - .5) * (o.tilt ?? .6), grow: o.grow ?? 0, c: [c.r, c.g, c.b], a: o.a ?? 1 }); }
  }
  ring(x, y, z, radius, colors, count = 18) { const c = new THREE.Color(); for (let i = 0; i < count; i++) { const a = i / count * 6.283, r = this.r; c.set(colors[i % colors.length]); this.one({ kind: PUFF, x: x + Math.cos(a) * radius, y: y + .15, z: z + Math.sin(a) * radius, vx: Math.cos(a) * 1.8, vz: Math.sin(a) * 1.8, vy: .5 + r() * .5, drag: 2.6, life: .8 + r() * .4, size: .7 + r() * .5, grow: 1.3, c: [c.r, c.g, c.b], a: .7 }); } }
  tick(dt) {
    if (this.quiet) return; const { position: P, tint: T, kind: K } = this.g.attributes; let live = 0;
    this.list.forEach((p, i) => { if (p.life <= 0 || p.t >= p.life) { T.setW(i, 0); return; } live++; p.t += dt; const d = Math.exp(-p.drag * dt); p.vx *= d; p.vz *= d; p.vy = p.vy * d - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.turn += p.spin * dt; const q = p.t / p.life; P.setXYZ(i, p.x, p.y, p.z); T.setXYZW(i, ...p.c, p.a * Math.min(1, q * 9) * Math.min(1, (1 - q) * 3)); K.setXYZ(i, p.kind, p.size * (1 + p.grow * q) * Math.min(1, .35 + q * 6), p.turn); });
    P.needsUpdate = T.needsUpdate = K.needsUpdate = true; this.quiet = !live;
  }
}
