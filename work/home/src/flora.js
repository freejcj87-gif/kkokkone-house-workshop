// Trees, bushes and bedding plants. Leaves are soft clusters lit as rounded crowns.
import * as THREE from 'three';
import { U, dress, shadowOf, random, mix } from './shared.js';
import { Carve, WOOD, SOFT, STONE, PLASTER } from './carve.js';

function leafSheet(kind) {
  const s = 256, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'), r = random(kind.length * 31 + 7);
  const petal = (px, py, a, l, w, v) => { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.moveTo(0, -l); x.quadraticCurveTo(w, -l * .2, 0, l); x.quadraticCurveTo(-w, -l * .2, 0, -l); x.fill(); x.restore(); };
  if (kind === 'needle') {
    for (let b = 0; b < 5; b++) { const y0 = 28 + b * 44, dir = b % 2 ? 1 : -1; for (let i = 0; i < 64; i++) { const t = i / 64, px = 128 + dir * (t * 120 - 60) * (1 - b * .02), py = y0 + t * 22; for (const e of [-1, 1]) petal(px, py, e * .9 + dir * .4 + (r() - .5) * .5, 16 * (1 - t * .35), 4.6, 140 + r() * 100); } }
  } else {
    const n = kind === 'blossom' ? 120 : 92; for (let i = 0; i < n; i++) {
      const q = Math.sqrt(r()) * 108, a = r() * 6.283, px = 128 + Math.cos(a) * q, py = 128 + Math.sin(a) * q, v = 118 + 137 * (i / n) * (.8 + .2 * r());
      if (kind === 'blossom') { const R = 9 + r() * 5, t = r() * 6; for (let k = 0; k < 5; k++) { const b = t + k * 1.2566; x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.ellipse(px + Math.cos(b) * R * .62, py + Math.sin(b) * R * .62, R * .62, R * .46, b, 0, 7); x.fill(); } x.fillStyle = `rgb(${v * .8 | 0},${v * .62 | 0},${v * .6 | 0})`; x.beginPath(); x.arc(px, py, 2.2, 0, 7); x.fill(); }
      else petal(px, py, r() * 6.283, 15 + r() * 9, 11 + r() * 5, Math.min(255, v));
    }
  }
  const t = new THREE.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t;
}
function crown(blobs, o) {
  const p = [], n = [], u = [], t = [], ix = [], r = random(o.seed), v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3();
  let lo = 1e9, hi = -1e9; for (const [, y, , R] of blobs) { lo = Math.min(lo, y - R); hi = Math.max(hi, y + R); }
  for (const [cx, cy, cz, R, sq = 1] of blobs) {
    const cards = Math.round(o.density * R * R); for (let i = 0; i < cards; i++) {
      const e = 1 - 2 * (i + .5) / cards, g = i * 2.39996 + r(), q = Math.sqrt(1 - e * e); v.set(Math.cos(g) * q, e, Math.sin(g) * q); const k = R * (.68 + .32 * r()), x = cx + v.x * k, y = cy + v.y * k * sq, z = cz + v.z * k;
      const s = o.size * (.75 + r() * .5); a.set(r() - .5, r() - .5, r() - .5).cross(v).normalize(); b.crossVectors(v, a).normalize(); const tilt = (r() - .5) * 1.1; a.addScaledVector(v, tilt).normalize(); b.addScaledVector(v, (r() - .5) * 1.1).normalize();
      up.set(x, (y - (lo + hi) / 2) * 1.05, z).normalize().multiplyScalar(.55).addScaledVector(v, .75).normalize(); if (up.y < -.3) up.y = -.3;
      const shade = mix(.52, 1.12, Math.pow(Math.max(0, (y - lo) / (hi - lo)), .8)) * mix(.80, 1.05, (k / R - .68) / .32), rnd = r(), w = p.length / 3;
      for (const [f, h] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(x + (a.x * f + b.x * h) * s, y + (a.y * f + b.y * h) * s, z + (a.z * f + b.z * h) * s); n.push(up.x, up.y, up.z); u.push(f * .5 + .5, h * .5 + .5); t.push(shade, rnd); } ix.push(w, w + 1, w + 2, w, w + 2, w + 3);
    }
  }
  const g = new THREE.BufferGeometry(); const f = (d, s) => new THREE.Float32BufferAttribute(d, s); g.setAttribute('position', f(p, 3)); g.setAttribute('normal', f(n, 3)); g.setAttribute('uv', f(u, 2)); g.setAttribute('leaf', f(t, 2)); g.setIndex(ix); return g;
}
const grow = `float age=uTime-born; float pop=age>1.6?1.:clamp(age/.75,0.,1.); float el=age>1.6?1.:1.-exp(-6.*pop)*cos(pop*9.); transformed*=max(.001,el);`;
const sway = k => `{vec3 at0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec2 gust=(textureLod(uNoise,at0.xz*.014+uTime*vec2(.022,.013),0.).rg-.5)*uWind; float hh=max(0.,transformed.y); transformed.xz+=gust*hh*hh*${k}; `;
function trunk(fn, seed) { const g = new Carve(seed); fn(g); const o = g.geometry(); o.deleteAttribute('home'); o.deleteAttribute('kind'); o.deleteAttribute('grain'); return o; }
const bark = ['#6f4c36', '#7d5840', '#61422f'];

const species = {
  cherry: { name: '벚나무', r: .5, h: 5.4, leaf: 'blossom', tint: ['#ffb4cc', '#71a848', '#de7a3c', '#dfe8f6'],
    trunk: g => { g.rod([0, -.7, 0], [.10, 1.2, .02], .27, bark[0], WOOD, { r1: .19 }); for (const [x, y, z, r] of [[-1.1, 2.9, .3, .13], [1.15, 3.0, -.2, .13], [.2, 3.5, .9, .11], [-.1, 3.3, -1.0, .11]]) g.rod([.10, 1.1, .02], [x, y, z], r, bark[1], WOOD, { r1: r * .45 }); },
    blobs: [[-1.25, 3.15, .3, 1.12, .82], [1.3, 3.3, -.2, 1.15, .82], [.15, 3.75, .75, 1.15, .85], [-.1, 3.65, -.95, 1.1, .85], [.05, 4.35, 0, 1.05, .8], [-.7, 2.75, 1.0, .72, .8], [.9, 2.8, .95, .70, .8]], density: 23, size: .54 },
  oak: { name: '참나무', r: .55, h: 6.4, leaf: 'leaf', tint: ['#86b64a', '#55923a', '#e0902f', '#dbe5f2'],
    trunk: g => { g.rod([0, -.7, 0], [0, 1.9, 0], .32, bark[2], WOOD, { r1: .22 }); for (const [x, y, z] of [[-1.2, 3.5, .2], [1.2, 3.6, .4], [.1, 3.9, -1.0], [0, 4.4, .3]]) g.rod([0, 1.7, 0], [x, y, z], .15, bark[2], WOOD, { r1: .06 }); for (let i = 0; i < 4; i++) { const a = i * 1.57 + .4; g.rod([Math.cos(a) * .5, -.35, Math.sin(a) * .5], [0, .55, 0], .13, bark[2], WOOD, { r1: .08 }); } },
    blobs: [[-1.3, 3.7, .2, 1.3, .86], [1.3, 3.8, .3, 1.3, .86], [0, 3.8, -1.1, 1.3, .86], [.1, 3.7, 1.25, 1.2, .86], [0, 4.9, 0, 1.4, .82], [-.7, 4.6, .8, 1.0, .85], [.8, 4.7, -.7, 1.0, .85]], density: 20, size: .58 },
  pine: { name: '전나무', r: .42, h: 6.8, leaf: 'needle', evergreen: true, tint: ['#4a8b55', '#377a4b', '#40764f', '#4c8068'],
    trunk: g => g.rod([0, -.7, 0], [0, 6.0, 0], .22, bark[2], WOOD, { r1: .05 }), cone: true },
  birch: { name: '자작나무', r: .36, h: 6.2, leaf: 'leaf', tint: ['#b2cf62', '#86b34e', '#f2c743', '#e6edf8'],
    trunk: g => { for (let i = 0; i < 9; i++) g.rod([.05 * Math.sin(i), -.7 + i * .6, 0], [.05 * Math.sin(i + 1), -.1 + i * .6, 0], .155 - i * .012, i % 3 === 1 ? '#8f8a82' : '#f2ede4', PLASTER, { r1: .145 - i * .012, vary: .03 }); for (const [y, a] of [[2.6, .4], [3.2, 2.5], [3.8, 4.6]]) g.rod([0, y, 0], [Math.cos(a) * .9, y + 1.0, Math.sin(a) * .9], .06, '#e6dfd4', PLASTER, { r1: .02 }); },
    blobs: [[0, 5.2, 0, .85, 1.1], [.45, 4.3, .3, .85, 1.0], [-.5, 4.1, -.2, .85, 1.0], [.1, 3.5, -.5, .75, .9], [-.1, 3.35, .55, .72, .9]], density: 27, size: .46 },
  apple: { name: '사과나무', r: .45, h: 4.4, leaf: 'leaf', tint: ['#93bf55', '#69a043', '#c99a3a', '#dfe8f4'], fruit: '#dd3b34',
    trunk: g => { g.rod([0, -.6, 0], [0, 1.2, 0], .22, bark[1], WOOD, { r1: .15 }); for (const [x, y, z] of [[-.8, 2.4, .2], [.8, 2.5, -.1], [0, 2.7, .7]]) g.rod([0, 1.0, 0], [x, y, z], .10, bark[1], WOOD, { r1: .04 }); for (let i = 0; i < 15; i++) { const a = i * 2.4, e = -.45 + (i * .618 % 1) * 1.0, q = Math.sqrt(1 - e * e) * 1.58; g.ball(Math.cos(a) * q, 2.75 + e * 1.25, Math.sin(a) * q, .13, .125, .13, '#dd3b34', SOFT, { seg: 8, rows: 6, vary: .08 }); } },
    blobs: [[-.7, 2.6, .2, 1.0, .86], [.75, 2.7, -.2, 1.0, .86], [0, 2.7, .75, .92, .86], [0, 2.7, -.75, .9, .86], [0, 3.35, 0, 1.0, .82]], density: 24, size: .46 },
  bush: { name: '덤불', r: 0, h: 1.2, leaf: 'leaf', tint: ['#6ea246', '#4f8b3a', '#c0793a', '#c5d3dc'], trunk: g => g.rod([0, -.3, 0], [0, .4, 0], .08, bark[0]), blobs: [[0, .52, 0, .62, .8], [.46, .40, .18, .46, .8], [-.42, .42, -.12, .48, .8], [.02, .36, .44, .42, .8]], density: 62, size: .24 },
  hydrangea: { name: '수국', r: 0, h: 1.2, leaf: 'blossom', tint: ['#8ea2f0', '#7d95ee', '#c08ab6', '#c9d6ec'], trunk: g => { for (let i = 0; i < 16; i++) { const a = i * 2.4, q = .25 + .45 * (i * .618 % 1); g.ball(Math.cos(a) * q, .22 + .2 * (i * .37 % 1), Math.sin(a) * q, .20, .10, .20, ['#4d8238', '#5d9443', '#437531'][i % 3], SOFT, { seg: 6, rows: 4 }); } }, blobs: [[0, .82, 0, .30], [.40, .66, .16, .28], [-.36, .68, -.16, .28], [.06, .60, .46, .27], [-.10, .62, -.46, .26], [-.44, .52, .32, .24], [.42, .52, -.34, .24]], density: 210, size: .15 }
};
const plants = {
  sunflower: { name: '해바라기', r: 0, h: 1.7, make: g => { g.rod([0, -.3, 0], [.04, 1.35, .02], .035, '#4f8a35', SOFT); for (const [y, a] of [[.45, 0], [.75, 2.4], [1.0, 4.4]]) g.at(0, y, 0, a, () => g.ball(.20, .02, 0, .22, .025, .11, '#5b9a3d', SOFT, { seg: 8, rows: 4 }), 0, .35); g.at(.04, 1.42, .06, 0, () => { for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283; g.at(0, 0, 0, 0, () => g.ball(0, .235, 0, .062, .15, .022, i % 2 ? '#ffc926' : '#ffb30f', SOFT, { seg: 6, rows: 4 }), 0, a); } g.ball(0, 0, .02, .145, .145, .06, '#5e3a1e', SOFT, { seg: 12 }); }, -.30); } },
  tulip: { name: '튤립', r: 0, h: .7, make: g => { const c = ['#f0506a', '#ffb52e', '#fff2ea', '#b46be0', '#ff8fb0']; for (let i = 0; i < 7; i++) { const a = i * 2.4, q = i ? .16 + .22 * (i * .618 % 1) : 0, x = Math.cos(a) * q, z = Math.sin(a) * q, h = .40 + .16 * (i * .37 % 1); g.rod([x, -.2, z], [x * 1.1, h, z * 1.1], .016, '#5a9a40', SOFT, { seg: 5 }); g.at(x * 1.1, h, z * 1.1, a, () => g.lathe(0, 0, 0, [[.001, 0], [.062, .02], [.078, .09], [.060, .17], [.045, .19]], c[i % 5], SOFT, { seg: 7 })); g.at(x, .1, z, a, () => g.ball(.06, .10, 0, .025, .16, .045, '#6aa84a', SOFT, { seg: 6, rows: 4 }), 0, -.35); } } },
  toadstool: { name: '버섯', r: 0, h: .6, make: g => { for (const [x, z, k] of [[0, 0, 1], [.28, .12, .62], [-.20, .22, .48]]) { g.cyl(x, -.2, z, .10 * k, .075 * k, .2 + .34 * k, '#fff1dc', PLASTER); g.lathe(x, .30 * k, z, [[.001, -.01], [.26 * k, -.015], [.29 * k, .04 * k], [.20 * k, .19 * k], [.001, .26 * k]], '#d9432f', SOFT, { seg: 14 }); for (let i = 0; i < 6; i++) { const a = i * 2.4, q = (.07 + .13 * (i / 6)) * k; g.ball(x + Math.cos(a) * q, .30 * k + .235 * k * (1 - (q / (.31 * k)) ** 2), z + Math.sin(a) * q, .035 * k, .018 * k, .035 * k, '#fff8ec', SOFT, { seg: 6, rows: 4 }); } } } },
  rock: { name: '바위', r: .5, h: .9, make: g => { for (const [x, y, z, s] of [[0, .18, 0, .72], [.62, .02, .30, .42], [-.50, .02, .36, .34]]) g.ball(x, y, z, s, s * .74, s * .86, '#9c9288', STONE, { seg: 9, rows: 6, wobble: .10, vary: .08 }); } }
};
export const catalog = { ...species, ...plants };

export const CAP = 1200; // plants on one map
export class Flora {
  constructor(scene) { this.scene = scene; this.sets = {}; this.sheets = {}; this.season = [1, 0, 0, 0]; }
  set(kind) {
    if (this.sets[kind]) return this.sets[kind]; const k = catalog[kind], cap = CAP, parts = [];
    const add = (geo, mat, depth, color) => { const born = new THREE.InstancedBufferAttribute(new Float32Array(cap).fill(-99), 1); geo.setAttribute('born', born); const m = new THREE.InstancedMesh(geo, mat, cap); m.customDepthMaterial = depth; m.castShadow = m.receiveShadow = true; m.count = 0; m.frustumCulled = false; if (color) m.setColorAt(0, new THREE.Color(1, 1, 1)); this.scene.add(m); parts.push(m); return m; };
    const solid = k.make || k.trunk, w = k.make ? (kind === 'rock' ? '0.' : '.10') : '.0016', spec = { key: 'plant' + w, vertexPars: 'attribute float born;', vertex: grow + sway(w) + '}', snowFrom: .25, snowTo: .7 };
    add(trunk(solid, 5), dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }), spec), shadowOf(spec));
    if (!k.make) {
      const sheet = this.sheets[k.leaf] ||= leafSheet(k.leaf), blobs = k.blobs || [], uniforms = { uTint: { value: new THREE.Color(k.tint[0]) }, uBare: { value: 0 }, map_: { value: sheet } };
      let geo; if (k.cone) { const p = []; for (let i = 0; i < 7; i++) { const y = 1.35 + i * .78, R = 1.72 * (1 - i / 7.4); const n = Math.max(3, Math.round(R * 4.6)); for (let j = 0; j < n; j++) { const a = j / n * 6.283 + i * .9; p.push([Math.cos(a) * R * .60, y - .10, Math.sin(a) * R * .60, R * .50 + .16, .52]); } } p.push([0, 6.35, 0, .30, 1.4]); geo = crown(p, { density: 24, size: .40, seed: 41 }); } else geo = crown(blobs, { density: k.density, size: k.size, seed: kind.length * 7 + 3 });
      const leafy = { key: 'leaf' + (k.evergreen ? 'E' : ''), uniforms, vertexPars: 'attribute float born;attribute vec2 leaf;varying vec2 vLeaf,vCard;', vertex: 'vLeaf=leaf;vCard=uv;' + grow + sway('.0052') + 'float ph=uTime*1.9+at0.x+position.x*2.3+position.z*1.7; transformed+=normal*0.+vec3(sin(ph),cos(ph*.8),sin(ph*1.1))*.035*uWind;}' };
      const mat = dress(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .86, alphaToCoverage: true }), {
        ...leafy, snow: k.evergreen ? .95 : .55, snowFrom: .15, snowTo: .62, fragmentPars: 'uniform vec3 uTint;uniform float uBare;uniform sampler2D map_;varying vec2 vLeaf,vCard;',
        color: `vec4 lf=texture2D(map_,vCard); if(vLeaf.y<uBare)discard; float al=lf.a; float w=fwidth(al); al=clamp((al-.42)/max(w,.0001)+.5,0.,1.); if(al<.05)discard; diffuseColor.a=al;
          vec3 tone=uTint*mix(vec3(1.),vec3(1.10,1.03,.80),(vLeaf.y-.5)*.9);
#ifdef USE_COLOR
          tone*=vColor.rgb;
#endif
          diffuseColor.rgb=tone*(.50+.68*lf.r)*vLeaf.x;`,
        patch(sh) { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);').replace('#include <opaque_fragment>', 'float back=pow(max(0.,dot(-normalize(vViewPosition),normalize((viewMatrix*vec4(uSun_,0.)).xyz))),2.); outgoingLight+=diffuseColor.rgb*uSunColor_*back*.20*(1.-uNight);\n#include <opaque_fragment>').replace('void main() {', 'uniform vec3 uSun,uSunColor;\n#define uSun_ uSun\n#define uSunColor_ uSunColor\nvoid main() {'); }
      });
      const depth = shadowOf({ ...leafy, shadowPars: 'uniform sampler2D map_;uniform float uBare;varying vec2 vLeaf,vCard;', shadowFragment: 'if(texture2D(map_,vCard).a<.42||vLeaf.y<uBare)discard;' }, { side: THREE.DoubleSide });
      const m = add(geo, mat, depth, true); m.uniforms = uniforms;
    }
    return this.sets[kind] = { parts, k, items: [] };
  }
  rebuild(list, lift) {
    const groups = {}; for (const p of list) (groups[p.t] ||= []).push(p); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Color();
    for (const kind of new Set([...Object.keys(this.sets), ...Object.keys(groups)])) {
      const set = this.set(kind), items = groups[kind] || []; set.items = items; for (const m of set.parts) {
        m.count = Math.min(items.length, CAP); const born = m.geometry.attributes.born; for (let i = 0; i < m.count; i++) { const p = items[i], r = p.s || 1; e.set((p.id * .37 % 1 - .5) * .09, p.r || 0, (p.id * .71 % 1 - .5) * .09); M.compose(v.set(p.x, lift(p.x, p.z) - .03, p.z), q.setFromEuler(e), s.set(r, r * (.92 + (p.id * .53 % 1) * .18), r)); m.setMatrixAt(i, M); born.array[i] = p.born ?? -99; if (m.instanceColor) { const k = .90 + (p.id * .83 % 1) * .2; m.setColorAt(i, c.setRGB(k * (1 + (p.id * .29 % 1 - .5) * .10), k, k * .98)); } }
        m.instanceMatrix.needsUpdate = born.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }
    }
  }
  tick(blend) {
    const a = new THREE.Color(); for (const kind in this.sets) { const { parts, k } = this.sets[kind], u = parts[1]?.uniforms; if (!u) continue; const t = u.uTint.value.setRGB(0, 0, 0); for (let i = 0; i < 4; i++) { a.set(k.tint[i]); t.r += a.r * blend[i]; t.g += a.g * blend[i]; t.b += a.b * blend[i]; } u.uBare.value = k.evergreen || k.leaf === 'blossom' && kind === 'hydrangea' ? 0 : blend[3] * .42 + blend[2] * .06; }
  }
}
