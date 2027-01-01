// A small map: the whole island, or the rooms of a large house. Press it to go there.
import { GRID, MASK, HALF, WORLD, clamp } from './shared.js';
import { floors } from './look.js';
import { runs, unkey } from './plan.js';
import { boxOf } from './layout.js';
const N = 160, V = GRID + 1, { max, min, round } = Math, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), C = Object.fromEntries(Object.entries({ deep: '#5fb4cf', shallow: '#93dbe0', sand: '#f4dfae', grass: '#8cc35c', high: '#5d9a4a', river: '#6cc6e2', stone: '#cfc0aa', dirt: '#c49a66' }).map(([k, h]) => [k, rgb(h)]));
const sheet = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; };
export class Chart {
  constructor(game, canvas) { this.g = game; this.c = canvas; canvas.width = canvas.height = N * 2; this.x = canvas.getContext('2d'); this.land = sheet(); this.plan = sheet(); this.wait = 0; this.age = 9; canvas.hidden = true; canvas.onpointerdown = e => { e.stopPropagation(); canvas.setPointerCapture(e.pointerId); this.held = true; this.go(e, true); }; canvas.onpointermove = e => { if (this.held) this.go(e); }; canvas.onpointerup = canvas.onpointercancel = () => { this.held = false; }; }
  // What the map covers: middle and half width.
  get view() { if (this.g.mode === 'isle') return { x: 0, z: 0, r: HALF }; const b = this.g.home.box; return { x: b.x, z: b.z, r: max(b.w, b.d) / 2 + 2 }; }
  go(e, tap) { const g = this.g, R = this.c.getBoundingClientRect(), v = this.view, w = g.world.want; w.x = v.x + clamp((e.clientX - R.left) / R.width * 2 - 1, -1, 1) * v.r; w.z = v.z + clamp((e.clientY - R.top) / R.height * 2 - 1, -1, 1) * v.r; if (tap) { w.dist = min(w.dist, g.mode === 'isle' ? 76 : 30); g.sound.play('select'); } g.bound(); }
  tick(dt) {
    const g = this.g, b = g.home.box, on = g.mode === 'isle' || b.w > 22 || b.d > 16; if (this.c.hidden === on) this.c.hidden = !on; if (!on || (this.wait -= dt) > 0) return; this.wait = .09; this.age += .09;
    if (g.mode === 'isle') { if (this.seen !== g.world.shaped && this.age > .4) { this.seen = g.world.shaped; this.age = 0; this.shore(); } } else if (this.age > .4) { this.age = 0; this.rooms(); } this.draw();
  }
  shore() {
    const f = g_(this.g), x = this.land.getContext('2d'), im = x.createImageData(N, N), d = im.data, a = GRID / N, m = MASK / N; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = round((j + .5) * a) * V + round((i + .5) * a), h = f.target[k], q = ((j * m + m / 2 | 0) * MASK + (i * m + m / 2 | 0)) * 4, up = h - f.target[k - V * 2 - 2 < 0 ? k : k - V * 2 - 2]; let c; if (h < .02) c = f.river[k] < .4 && h > -1.2 ? C.river : h < -1.6 ? C.deep : C.shallow; else if (f.mask[q] > 90) c = C.stone; else if (f.mask[q + 1] > 90) c = C.dirt; else if (h < .42) c = C.sand; else { const t = clamp((h - 1) / 7); c = C.grass.map((v, n) => v + (C.high[n] - v) * t); }
      const s = h > .42 ? clamp(1 - up * .22, .78, 1.2) : 1, o = (j * N + i) * 4; d[o] = c[0] * s; d[o + 1] = c[1] * s; d[o + 2] = c[2] * s; d[o + 3] = 255;
    } x.putImageData(im, 0, 0);
  }
  rooms() {
    const s = this.g.s, v = this.view, x = this.plan.getContext('2d'), k = N / v.r / 2, at = (a, b) => [(a - v.x + v.r) * k, (b - v.z + v.r) * k]; x.fillStyle = '#a9d27c'; x.fillRect(0, 0, N, N); for (const c in s.cells) { const [a, b] = at(...unkey(c)); x.fillStyle = floors[s.cells[c][0]].c; x.fillRect(a, b, k + .6, k + .6); }
    x.fillStyle = 'rgba(120,78,44,.42)'; for (const it of s.items) { const q = boxOf(it), [a, b] = at(q[0], q[2]); x.fillRect(a, b, (q[1] - q[0]) * k, (q[3] - q[2]) * k); } x.strokeStyle = '#7a5334'; x.lineWidth = max(1.2, k * .3); x.beginPath(); for (const r of runs(s)) { const p = r.k === 'h' ? [r.a, r.l, r.b, r.l] : [r.l, r.a, r.l, r.b]; x.moveTo(...at(p[0], p[1])); x.lineTo(...at(p[2], p[3])); } x.stroke();
  }
  draw() {
    const g = this.g, w = g.world, x = this.x, v = this.view, S = N * 2, k = S / v.r / 2, at = (a, b) => [(a - v.x + v.r) * k, (b - v.z + v.r) * k], isle = g.mode === 'isle'; x.drawImage(isle ? this.land : this.plan, 0, 0, S, S); const dot = (a, b, r, c) => { x.beginPath(); x.arc(...at(a, b), r, 0, 7); x.fillStyle = c; x.fill(); x.lineWidth = 2; x.strokeStyle = '#fff'; x.stroke(); };
    if (isle) { x.fillStyle = '#d9683f'; for (const c in g.s.cells) { const [a, b] = at(...unkey(c)); x.fillRect(a, b, k + .7, k + .7); } for (const h of g.s.houses) dot(h.x, h.z, 7, '#f2a23c'); } else for (const c of g.family.all.values()) dot(c.x, c.z, 6, c.type === 'pal' ? '#e9644f' : '#f2b84a');
    const y = 1.5, e = w.camera.position, far = v.r * 3 + e.y * 2, pts = [[0, 0], [w.w, 0], [w.w, w.h], [0, w.h]].map(([a, b]) => { const d = w.ray(a, b).direction, t = d.y < -.01 ? min((y - e.y) / d.y, far) : far; return at(e.x + d.x * t, e.z + d.z * t); }); x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.closePath(); x.fillStyle = 'rgba(255,255,255,.20)'; x.fill(); x.lineWidth = 5; x.strokeStyle = 'rgba(67,53,42,.55)'; x.stroke(); x.lineWidth = 3; x.strokeStyle = '#fff'; x.stroke();
  }
}
const g_ = g => g.world.field; void WORLD;
