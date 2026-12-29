// A sea of clouds around the garden. When the child has grown enough it drifts apart and the island is there.
import * as THREE from 'three';
import { U, random, smooth } from './shared.js';
const { PI, cos, sin, hypot, max, abs, sqrt } = Math;
const edge = 'float edge(vec2 p){vec2 q=max(abs(p)-vec2(8.5,5.5),0.);return length(q)-6.2;}';
export const cloudEdge = (x, z) => hypot(max(abs(x) - 8.5, 0), max(abs(z) - 5.5, 0)) - 6.2;
export class Clouds {
  constructor(scene, tier) {
    const r = random(12), list = []; for (let i = 0; list.length < (tier ? 620 : 380) && i < 9000; i++) { const far = r() * r(), a = r() * PI * 2, R = 13 + far * 66, x = cos(a) * R * 1.12, z = sin(a) * R, d = cloudEdge(x, z), s = 1.15 + smooth(0, 34, d) * 5.2 + r() * .9; if (d < s * .62 + .2) continue; list.push([x, .55 + r() * .7 + smooth(4, 40, d) * 2.6, z, s, r(), d]); }
    const g = new THREE.InstancedBufferGeometry().copy(new THREE.IcosahedronGeometry(1, tier ? 3 : 2)); g.instanceCount = list.length; g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(q => q.slice(0, 4))), 4)); g.setAttribute('seed', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(q => [q[4], q[5]])), 2));
    this.u = { ...U, uPart: { value: 0 } }; const shade = 'vec3 tint(float l){vec3 lit=mix(vec3(1.02,1.0,.97),uSunColor,.30),low=mix(uSkyLow,vec3(.74,.80,.93),.55);vec3 c=mix(low,lit,l);return mix(c,mix(vec3(.10,.13,.27),vec3(.30,.36,.60),l),uNight*.88);}';
    this.puffs = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, vertexShader: `attribute vec4 at;attribute vec2 seed;uniform float uTime,uPart,uWind;varying vec3 vN;varying float vY,vA;
      void main(){ float go=clamp(uPart*1.9-seed.y*.018-seed.x*.35,0.,1.); go=go*go*(3.-2.*go); float s=at.w*(1.+.05*sin(uTime*.7+seed.x*20.))*(1.-go*.98); vec3 n=position; float b=sin(n.x*3.1+seed.x*30.)*sin(n.y*2.7+seed.x*11.)*sin(n.z*3.3+seed.x*7.); vec3 p=position*(1.+b*.16)*vec3(1.18,.78,1.05)*s; vec2 out2=normalize(at.xz); p+=at.xyz; p.xz+=out2*go*(14.+seed.x*22.); p.y+=go*(3.+seed.x*7.)+sin(uTime*.45+seed.x*40.)*.14; p.x+=sin(uTime*.11+seed.x*9.)*.35*uWind; vN=normal; vY=position.y; vA=1.-smoothstep(.55,1.,go); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform vec3 uSun,uSunColor,uSkyLow;uniform float uNight;varying vec3 vN;varying float vY,vA;${shade} void main(){ vec3 n=normalize(vN); float l=clamp(dot(n,normalize(uSun))*.42+.40+vY*.30,0.,1.); gl_FragColor=vec4(tint(l*l*(3.-2.*l)),vA); }` }));
    this.puffs.frustumCulled = false; this.puffs.renderOrder = 2;
    const p = new THREE.CircleGeometry(230, 48); p.rotateX(-PI / 2); this.floor = new THREE.Mesh(p, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: true, vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform vec3 uSun,uSunColor,uSkyLow;uniform float uNight,uPart,uTime;uniform sampler2D uNoise;varying vec3 vP;${edge}${shade} void main(){ float d=edge(vP.xz),n=texture2D(uNoise,vP.xz*.021+uTime*.0012).r; float a=smoothstep(1.4,3.4,d+n*1.6)*(1.-smoothstep(.0,.55,uPart)); if(a<.01)discard; gl_FragColor=vec4(tint(.52+.42*n),a); }` })); this.floor.position.y = .95; this.floor.renderOrder = 1; this.floor.frustumCulled = false; scene.add(this.floor, this.puffs); this.on = true; void sqrt;
  }
  part(k) { this.u.uPart.value = k; this.on = k < 1; this.puffs.visible = this.floor.visible = this.on; }
  touch(x, z) { return this.on && cloudEdge(x, z) > .6; }
}
