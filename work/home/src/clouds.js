// A sea of clouds around the garden. When the child has grown enough it drifts apart and the island is there.
import * as THREE from 'three';
import { U, random, smooth } from './shared.js';
import { YARD, EDGE } from './plan.js';
const { PI, cos, sin, hypot, max, min, abs } = Math, X = YARD[2], Z = YARD[3];
// Distance from the edge of a garden whose middle and half size are given.
const off = (x, z, cx, cz, hx, hz) => hypot(max(abs(x - cx) - hx, 0), max(abs(z - cz) - hz, 0)) - EDGE, edge = `uniform vec4 uYard;float edge(vec2 p){vec2 q=max(abs(p-uYard.xy)-uYard.zw,0.);return length(q)-${EDGE.toFixed(1)};}`;
export class Clouds {
  constructor(scene, tier) {
    // Puffs are placed around the first garden. The shader moves them out as the garden grows, each keeping its distance, and the later ones of the list fill the longer sides.
    const r = random(12), list = [], add = (x, z, late) => { const d = off(x, z, 0, 0, X, Z), s = 1.15 + smooth(0, 34, d) * 5.2 + r() * .9; if (d >= s * .62 + .2) list.push([x, .55 + r() * .7 + smooth(4, 40, d) * 2.6, z, s, r(), d, late]); };
    for (let i = 0; list.length < (tier ? 620 : 380) && i < 9000; i++) { const far = r() * r(), a = r() * PI * 2, R = 13 + far * 66; add(cos(a) * R * 1.12, sin(a) * R, 0); } this.base = list.length; const more = tier ? 520 : 260;
    for (let i = 0; list.length < this.base + more && i < 9000; i++) { const out = EDGE + .8 + r() * r() * 44, way = r() < .5 ? -1 : 1, late = .04 + (list.length - this.base) / more * .9; if (r() < .6) add((r() * 2 - 1) * X, way * (Z + out), late); else add(way * (X + out), (r() * 2 - 1) * Z, late); } this.more = list.length - this.base;
    const g = new THREE.InstancedBufferGeometry().copy(new THREE.IcosahedronGeometry(1, tier ? 3 : 2)); g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(q => q.slice(0, 4))), 4)); g.setAttribute('seed', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(q => [q[4], q[5], q[6]])), 3));
    this.puff = g; this.u = { ...U, uPart: { value: 0 }, uYard: { value: new THREE.Vector4(0, 0, X, Z) }, uMore: { value: 0 } }; const shade = 'vec3 tint(float l){vec3 lit=mix(vec3(1.02,1.0,.97),uSunColor,.30),low=mix(uSkyLow,vec3(.74,.80,.93),.55);vec3 c=mix(low,lit,l);return mix(c,mix(vec3(.10,.13,.27),vec3(.30,.36,.60),l),uNight*.88);}';
    this.puffs = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, vertexShader: `attribute vec4 at;attribute vec3 seed;uniform vec4 uYard;uniform float uTime,uPart,uWind,uMore;varying vec3 vN;varying float vY,vA;
      void main(){ float go=clamp(uPart*1.9-seed.y*.018-seed.x*.35,0.,1.); go=go*go*(3.-2.*go); float s=at.w*(1.+.05*sin(uTime*.7+seed.x*20.))*(1.-go*.98)*(seed.z>0.?smoothstep(seed.z,seed.z+.05,uMore):1.); vec2 first=vec2(8.5,5.5),spot=at.xz+clamp(at.xz/first,-1.,1.)*(uYard.zw-first); vec3 n=position; float b=sin(n.x*3.1+seed.x*30.)*sin(n.y*2.7+seed.x*11.)*sin(n.z*3.3+seed.x*7.); vec3 p=position*(1.+b*.16)*vec3(1.18,.78,1.05)*s; vec2 out2=normalize(spot); p.xz+=uYard.xy+spot; p.y+=at.y; p.xz+=out2*go*(14.+seed.x*22.); p.y+=go*(3.+seed.x*7.)+sin(uTime*.45+seed.x*40.)*.14; p.x+=sin(uTime*.11+seed.x*9.)*.35*uWind; vN=normal; vY=position.y; vA=1.-smoothstep(.55,1.,go); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform vec3 uSun,uSunColor,uSkyLow;uniform float uNight;varying vec3 vN;varying float vY,vA;${shade} void main(){ vec3 n=normalize(vN); float l=clamp(dot(n,normalize(uSun))*.42+.40+vY*.30,0.,1.)*mix(.66,1.,smoothstep(.05,.85,n.y)); gl_FragColor=vec4(tint(l*l*(3.-2.*l)),vA); }` }));
    this.puffs.frustumCulled = false; this.puffs.renderOrder = 2;
    const p = new THREE.CircleGeometry(700, 64); p.rotateX(-PI / 2); this.floor = new THREE.Mesh(p, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: true, vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform vec3 uSun,uSunColor,uSkyLow;uniform float uNight,uPart,uTime;uniform sampler2D uNoise;varying vec3 vP;${edge}${shade} void main(){ float d=edge(vP.xz),n=texture2D(uNoise,vP.xz*.021+uTime*.0012).r; float a=smoothstep(1.4,3.4,d+n*1.6)*(1.-smoothstep(.0,.55,uPart)); if(a<.01)discard; float m=texture2D(uNoise,vP.xz*.0063-uTime*.0007).g; gl_FragColor=vec4(tint(.16+.42*n+.52*m),a); }` })); this.floor.position.y = .95; this.floor.renderOrder = 1; this.floor.frustumCulled = false; scene.add(this.floor, this.puffs); this.on = true; this.fit(YARD, 9);
  }
  // Follow the garden as it grows. Several times as many puffs are needed around a very large one.
  fit(y, dt) {
    const v = this.u.uYard.value, k = 1 - Math.exp(-dt * 5); v.x += ((y[0] + y[2]) / 2 - v.x) * k; v.y += ((y[1] + y[3]) / 2 - v.y) * k; v.z += ((y[2] - y[0]) / 2 - v.z) * k; v.w += ((y[3] - y[1]) / 2 - v.w) * k;
    const more = this.u.uMore.value = min(1, (v.z - X + v.w - Z) / 34); this.puff.instanceCount = this.base + Math.ceil(min(1, more * 1.12) * this.more);
  }
  edge(x, z) { const v = this.u.uYard.value; return off(x, z, v.x, v.y, v.z, v.w); }
  part(k) { this.u.uPart.value = k; this.on = k < 1; this.puffs.visible = this.floor.visible = this.on; }
  touch(x, z) { return this.on && this.edge(x, z) > .6; }
}
