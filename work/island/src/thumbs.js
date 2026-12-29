// Buttons show the real models: each picture is a small render of the thing it places.
import * as THREE from 'three';
import { U } from './shared.js';
import { Carve, built, WOOD, STONE, SOFT, PAINT, PLASTER, GLASS } from './carve.js';
import { buildHouse, styles } from './houses.js';
import { Flora, catalog } from './flora.js';
import { buildProp, buildSpin, buildFence, props } from './props.js';
import { creature, animate, friends, neighbours } from './critters.js';
const { PI, sin, cos } = Math, turf = '#7fb648', turf2 = '#94c653', sand = '#ecd3a0', sea = '#4fc0c4';
const slab = (g, c = turf, r = 1.5) => { g.lathe(0, 0, 0, [[.001, 0], [r * .8, 0], [r, .16], [r, .30]], '#c79a63', SOFT, { seg: 28, wobble: .04 }); g.lathe(0, .30, 0, [[r, 0], [r * .97, .12], [r * .8, .17], [.001, .18]], c, SOFT, { seg: 28, wobble: .04 }); };
const minis = {
  look(g) { slab(g, turf, 1.45); g.cyl(0, .4, 0, .05, .05, 1.5, '#fff1d8', WOOD); g.slab(.04, 1.25, -.03, [[0, 0], [.95, .28], [0, .62]], .06, '#ee6a55', SOFT); g.ball(-.6, .55, .5, .34, .3, .34, '#5f9a3e', SOFT); g.ball(.7, .5, .4, .22, .2, .22, '#6fae48', SOFT); },
  land(g) { g.lathe(0, -.1, 0, [[.001, .1], [1.75, .1], [1.75, .0]].reverse(), sea, GLASS, { seg: 30, vary: 0 }); g.lathe(0, 0, 0, [[1.35, 0], [1.05, .16], [.001, .2]], sand, SOFT, { seg: 24, wobble: .08, vary: 0 }); g.lathe(0, .12, 0, [[.98, 0], [.9, .24], [.6, .32], [.001, .34]], turf, SOFT, { seg: 22, wobble: .07, vary: 0 }); g.rod([0, .4, 0], [.22, 1.35, 0], .09, '#a87848', WOOD, { r1: .06 }); for (let i = 0; i < 7; i++) g.at(.22, 1.36, 0, i * PI * 2 / 7, () => g.ball(.40, -.03, 0, .46, .05, .15, i % 2 ? '#5fa345' : '#4f9240', SOFT), 0, -.32); },
  sea(g) { g.lathe(0, -.1, 0, [[.001, .1], [1.75, .1], [1.75, .0]].reverse(), sea, GLASS, { seg: 30, vary: 0 }); g.lathe(-.35, 0, 0, [[1.1, 0], [.9, .16], [.001, .2]], sand, SOFT, { seg: 24, wobble: .08, vary: 0 }); g.lathe(-.35, .12, 0, [[.76, 0], [.66, .24], [.4, .32], [.001, .34]], turf, SOFT, { seg: 22, vary: 0 }); for (let i = 0; i < 3; i++) g.ball(1.0 + (i - 1) * .1, .05, -.7 + i * .7, .34, .04, .09, '#ffffff', SOFT); },
  up(g) { slab(g, turf2, 1.6); g.lathe(0, .4, 0, [[1.3, 0], [1.0, .45], [.55, .95], [.22, 1.15], [.001, 1.2]], turf, SOFT, { seg: 24, wobble: .05, vary: 0 }); g.lathe(.75, .4, .55, [[.62, 0], [.42, .32], [.001, .46]], turf2, SOFT, { seg: 18, vary: 0 }); },
  down(g) { slab(g, turf2, 1.6); g.lathe(0, .44, 0, [[1.25, .06], [.8, .02], [.001, .01]], '#c79a63', SOFT, { seg: 24, vary: 0 }); g.at(0, 1.05, 0, 0, () => { g.box(0, 0, 0, .26, .6, .26, '#ee6a55', PAINT, { bevel: .05 }); g.lathe(0, -.40, 0, [[.001, 0], [.42, .42]], '#ee6a55', PAINT, { seg: 18 }); }); },
  river(g) { slab(g, turf, 1.6); for (let i = 0; i < 16; i++) { const t = i / 15 * 2 - 1; g.ball(sin(t * 2.6) * .42, .47, t * 1.52, .40, .035, .22, i % 5 === 2 ? '#c9f3ee' : '#49b8c6', PAINT, { vary: 0, rows: 5 }); } for (const [x, z] of [[-1.0, .4], [.95, -.5]]) g.ball(x, .56, z, .25, .22, .25, '#5f9a3e', SOFT); },
  stone(g) { slab(g, turf, 1.6); for (let i = 0; i < 13; i++) { const t = i / 12 * 2 - 1, x = sin(t * 2.4) * .45; for (const s of [-1, 1]) g.ball(x + s * .24, .48, t * 1.4 + s * .05, .24, .06, .17, ['#e8dfd0', '#d3c8b7', '#f2ebde'][i % 3], STONE, { wobble: .08, rows: 5, vary: .02 }); } },
  dirt(g) { slab(g, turf, 1.6); for (let i = 0; i < 18; i++) { const t = i / 17 * 2 - 1; g.ball(sin(t * 2.4) * .45, .47, t * 1.46, .42, .035, .2, '#c08a56', SOFT, { rows: 5, vary: .01 }); } },
  fence(g) { slab(g, turf, 1.6); const f = buildFence([-1.2, .3, 1.2, .3], () => .42, () => false); g.p.push(...f.p); g.n.push(...f.n); g.c.push(...f.c); g.m.push(...f.m); g.u.push(...f.u); const k = g.q.length; g.q.push(...f.q.map(q => q + g.pieces)); g.i.push(...f.i.map(i => i + k)); g.pieces += f.pieces; },
  erase(g) { g.at(0, .1, 0, .5, () => { g.box(0, 0, 0, 2.1, .8, 1.0, '#fff6ec', SOFT, { bevel: .18 }); g.box(.62, -.02, 0, .95, .85, 1.05, '#f58aa2', SOFT, { bevel: .19 }); g.box(-.16, -.01, 0, .62, .83, 1.03, '#5aa9d6', PAINT, { bevel: .06 }); }, 0, .30); },
  mix(g) { slab(g, turf, 1.5); for (const [x, z, c, r] of [[-.55, -.2, '#ffb4cc', .55], [.6, -.4, '#7fb84a', .5]]) { g.rod([x, .4, z], [x, 1.2, z], .09, '#7d5840'); g.ball(x, 1.5, z, r, r * .85, r, c, SOFT, { wobble: .05 }); } for (const [x, z, c] of [[-.2, .75, '#f0506a'], [.35, .9, '#ffb52e'], [.8, .5, '#fff2ea'], [-.8, .6, '#b46be0']]) { g.rod([x, .4, z], [x, .72, z], .03, '#5a9a40'); g.ball(x, .82, z, .13, .13, .13, c, SOFT); } }
};
export class Thumbs {
  constructor(renderer) {
    this.r = renderer; this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(22, 1, .1, 200); this.done = new Map(); this.queue = []; this.size = 176; this.rt = new THREE.WebGLRenderTarget(this.size * 2, this.size * 2, { type: THREE.HalfFloatType, samples: 4 });
    const sun = new THREE.DirectionalLight('#fff0d6', 3.3); sun.position.set(-3, 6, 5); this.scene.add(sun, new THREE.HemisphereLight('#dcefff', '#b7a57e', 2.0)); this.dark = new THREE.DataTexture(new Uint8Array(4), 1, 1); this.dark.needsUpdate = true;
  }
  want(key, use) { if (this.done.has(key)) use(this.done.get(key)); else { const q = this.queue.find(q => q.key === key); if (q) q.uses.push(use); else this.queue.push({ key, uses: [use] }); } }
  make(key) {
    const [kind, id, hue] = key.split(':'), group = new THREE.Group(); let box, pose = [.55, .42];
    if (kind === 'mini') { const g = new Carve(3); minis[id](g); group.add(built(g)); }
    else if (kind === 'house') { const { carve } = buildHouse({ id: 7, style: id, w: 5, d: 4.6, f: 1, hue: +hue || 0 }); group.add(built(carve)); pose = [.6, .34]; box = new THREE.Box3().setFromObject(group); box.min.y = 0; }
    else if (kind === 'prop') { group.add(built(buildProp(id, 3))); const s = props[id]; if (s.turn) { const m = built(buildSpin(id)); m.position.set(...s.turn); group.add(m); } box = new THREE.Box3().setFromObject(group); box.min.y = 0; }
    else if (kind === 'plant') { this.flora = new Flora(this.scene); this.flora.rebuild([{ t: id, x: 0, z: 0, s: 1, r: .6, id: 0 }], () => .03); this.flora.tick([1, 0, 0, 0]); const h = catalog[id].h, r = Math.max(.5, h * .36); box = new THREE.Box3(new THREE.Vector3(-r, 0, -r), new THREE.Vector3(r, h, r)); }
    else { const c = kind === 'pal' ? creature(null, 0, neighbours[+id]) : creature(id, 0); animate(c, .4, { walk: 0, phase: 0, seed: 0 }); group.add(c.root); pose = [.5, .20]; box = new THREE.Box3(); c.mesh.geometry.computeBoundingBox(); if (kind === 'pal') pose = [.35, .1]; box.copy(c.mesh.geometry.boundingBox).applyMatrix4(new THREE.Matrix4().makeScale(c.scale, c.scale, c.scale)); }
    this.scene.add(group); box ||= new THREE.Box3().setFromObject(group); const s = box.getBoundingSphere(new THREE.Sphere()), d = s.radius / Math.sin(11 * PI / 180) * .94, c = s.center; this.cam.position.set(c.x + sin(pose[0]) * cos(pose[1]) * d, c.y + sin(pose[1]) * d, c.z + cos(pose[0]) * cos(pose[1]) * d); this.cam.lookAt(c);
    const keep = [U.uSnow.value, U.uNight.value, U.uGlow.value, U.uWind.value]; U.uSnow.value = U.uNight.value = U.uWind.value = 0; U.uGlow.value = this.dark; const r = this.r, clear = new THREE.Color(); r.getClearColor(clear); const alpha = r.getClearAlpha(), shadow = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setClearColor(0, 0); r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, this.cam); const n = this.size * 2, px = new Uint16Array(n * n * 4); r.readRenderTargetPixels(this.rt, 0, 0, n, n, px); r.setRenderTarget(null); r.setClearColor(clear, alpha); r.shadowMap.autoUpdate = shadow; [U.uSnow.value, U.uNight.value, U.uGlow.value, U.uWind.value] = keep;
    this.scene.remove(group); group.traverse(o => { if (kind !== 'animal' && kind !== 'pal' && o.geometry) { o.geometry.dispose(); o.material.dispose(); } o.skeleton?.dispose(); }); if (kind === 'plant') for (const set of Object.values(this.flora.sets)) for (const m of set.parts) { this.scene.remove(m); m.geometry.dispose(); m.material.dispose(); m.dispose(); }
    const cv = document.createElement('canvas'); cv.width = cv.height = this.size; const x = cv.getContext('2d'), im = x.createImageData(n, n), h = THREE.DataUtils.fromHalfFloat, tone = v => { v = Math.max(0, v * .82); v = (v * (2.35 * v + .055)) / (v * (2.24 * v + .62) + .145); return 255 * (v < .0031308 ? v * 12.92 : 1.055 * Math.pow(Math.min(1, v), 1 / 2.4) - .055); };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = ((n - 1 - j) * n + i) * 4, b = (j * n + i) * 4, al = Math.min(1, h(px[a + 3])); if (al <= 0) continue; for (let q = 0; q < 3; q++) im.data[b + q] = tone(h(px[a + q]) / al); im.data[b + 3] = al * 255; }
    const big = document.createElement('canvas'); big.width = big.height = n; big.getContext('2d').putImageData(im, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(big, 0, 0, this.size, this.size); return cv.toDataURL('image/webp', .92);
  }
  tick() { const q = this.queue.shift(); if (!q) return false; try { const url = this.make(q.key); this.done.set(q.key, url); q.uses.forEach(f => f(url)); } catch (e) { console.warn('thumb', q.key, e); } return true; }
  dispose() { this.rt.dispose(); this.dark.dispose(); }
}
void styles; void friends; void PLASTER;
