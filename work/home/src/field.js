// The island as a set of fields. Strokes are the save format; these arrays are derived from them.
// The world is large, so every step works on the rectangle that changed, never on the whole map.
import * as THREE from 'three';
import { WORLD, HALF, GRID, MASK, GLOW, REACH, U, clamp, mix, smooth } from './shared.js';

const V = GRID + 1, CELL = WORLD / GRID, FAR = 40, PIX = WORLD / MASK, { min, max, floor, ceil, hypot, abs } = Math;
// Rectangles are [x0, z0, x1, z1] in grid steps, ends included. null is an empty one.
const ALL = [0, 0, GRID, GRID];
const join = (a, b) => !a ? b && b.slice() : !b ? a : [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])];
const span = (x0, z0, x1, z1) => { const r = [max(0, floor((x0 + HALF) / CELL)), max(0, floor((z0 + HALF) / CELL)), min(GRID, ceil((x1 + HALF) / CELL)), min(GRID, ceil((z1 + HALF) / CELL))]; return r[0] > r[2] || r[1] > r[3] ? null : r; };
const fine = r => [max(0, r[0] * 2 - 1), max(0, r[1] * 2 - 1), min(MASK - 1, r[2] * 2 + 1), min(MASK - 1, r[3] * 2 + 1)];
const rows = (r, n, fn) => { for (let j = r[1]; j <= r[3]; j++) fn(j * n + r[0], j * n + r[2] + 1); };
const segment = (px, pz, ax, az, bx, bz) => {
  const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz;
  const t = l ? clamp(((px - ax) * dx + (pz - az) * dz) / l) : 0;
  return hypot(px - ax - dx * t, pz - az - dz * t);
};
// How far the mark of a stroke can be felt around its points.
const reachOf = s => s.k === 'land' || s.k === 'yard' ? s.w + 17 : s.k === 'hill' ? s.w : s.k === 'path' ? s.w * .5 + .7 : s.w + 5;
const around = s => { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (let i = 0; i < s.p.length; i += 2) { x0 = min(x0, s.p[i]); x1 = max(x1, s.p[i]); z0 = min(z0, s.p[i + 1]); z1 = max(z1, s.p[i + 1]); } const r = reachOf(s); return span(x0 - r, z0 - r, x1 + r, z1 + r); };
const meets = (a, b) => a && b && a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3];
// Value noise for the whole grid at once: each lattice corner is hashed a single time.
function roughen(out, k, f, ox, oz) {
  const axis = o => { const at = new Int32Array(V), t = new Float32Array(V); for (let i = 0; i < V; i++) { const u = (i * CELL - HALF) * f + o, n = floor(u), q = u - n; at[i] = n; t[i] = q * q * (3 - 2 * q); } return { at, t, lo: at[0], n: at[V - 1] - at[0] + 2 }; };
  const X = axis(ox), Z = axis(oz), h = new Float32Array(X.n * Z.n); for (let j = 0; j < Z.n; j++) for (let i = 0; i < X.n; i++) { const s = Math.sin((i + X.lo) * 127.1 + (j + Z.lo) * 311.7) * 43758.5453; h[j * X.n + i] = s - floor(s); }
  for (let j = 0, c = 0; j < V; j++) { const a = (Z.at[j] - Z.lo) * X.n, v = Z.t[j]; for (let i = 0; i < V; i++, c++) { const q = a + X.at[i] - X.lo, u = X.t[i], p = h[q] + (h[q + 1] - h[q]) * u, r = h[q + X.n] + (h[q + X.n + 1] - h[q + X.n]) * u; out[c] += k * (p + (r - p) * v); } }
}
const layers = (out, k, f, ox, oz) => { roughen(out, k * .55, f, ox, oz); roughen(out, k * .29, f * 2.1, ox * 2.1 + 7, oz * 2.1 + 3); roughen(out, k * .16, f * 4.3, ox * 4.3 + 1, oz * 4.3 + 9); };
// A texture that sends only the rows that changed.
class Sheet {
  constructor(data, size, format, type) {
    const t = this.tex = new THREE.DataTexture(data, size, size, format, type); this.n = size; this.sent = false; this.rect = null;
    t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.onUpdate = () => { this.sent = true; this.rect = null; }; t.needsUpdate = true;
  }
  // A range counts four numbers for every pixel, whatever the format is.
  mark(r) { const t = this.tex, n = this.n; if (!r) r = [0, 0, n - 1, n - 1]; const [a, b, c, d] = this.rect = join(this.rect, r), w = c - a + 1; t.clearUpdateRanges(); if (this.sent && w * (d - b + 1) < n * n * .3) for (let y = b; y <= d; y++) t.addUpdateRange((y * n + a) * 4, w * 4); t.needsUpdate = true; }
}
export class Field {
  constructor() {
    const n = V * V;
    this.land = new Float32Array(n).fill(FAR); this.hill = new Float32Array(n); this.river = new Float32Array(n).fill(FAR);
    this.pre = new Float32Array(n).fill(-6); this.target = new Float32Array(n).fill(-6); this.now = new Float32Array(n).fill(-6);
    this.coast = new Float32Array(n).fill(-2.05); this.rough = new Float32Array(n).fill(-.515);
    layers(this.coast, 3.6, .17, 40, 11); roughen(this.coast, .5, .9, 0, 0); layers(this.rough, .9, .12, 5, 70); roughen(this.rough, .13, .62, 3, 0);
    this.half = new Uint16Array(n).fill(THREE.DataUtils.toHalfFloat(-6));
    this.mask = new Uint8Array(MASK * MASK * 4); this.flow = new Uint8Array(V * V * 4);
    this.glow = new Uint8Array(GLOW * GLOW * 4);
    this.sheets = { height: new Sheet(this.half, V, THREE.RedFormat, THREE.HalfFloatType), mask: new Sheet(this.mask, MASK, THREE.RGBAFormat, THREE.UnsignedByteType), flow: new Sheet(this.flow, V, THREE.RGBAFormat, THREE.UnsignedByteType), glow: new Sheet(this.glow, GLOW, THREE.RGBAFormat, THREE.UnsignedByteType) };
    U.uHeight.value = this.sheets.height.tex; U.uMask.value = this.sheets.mask.tex; U.uFlow.value = this.sheets.flow.tex; U.uGlow.value = this.sheets.glow.tex;
    this.pads = []; this.padded = new Map(); this.blocked_ = new Map(); this.done = []; this.loose = null; this.stale = null; this.active = null; this.clip = null; this.moving = false;
    this.clear(ALL);
  }
  clear(r) {
    rows(r, V, (a, b) => { this.land.fill(FAR, a, b); this.hill.fill(0, a, b); this.river.fill(FAR, a, b); for (let k = a * 4; k < b * 4; k += 4) { this.flow[k] = this.flow[k + 1] = 128; this.flow[k + 2] = 0; } });
    rows(fine(r), MASK, (a, b) => { for (let k = a * 4; k < b * 4; k += 4) this.mask[k] = this.mask[k + 1] = 0; });
  }
  each(ax, az, bx, bz, reach, fn) {
    const c = this.clip || ALL, i0 = max(c[0], floor((min(ax, bx) - reach + HALF) / CELL)), i1 = min(c[2], ceil((max(ax, bx) + reach + HALF) / CELL));
    const j0 = max(c[1], floor((min(az, bz) - reach + HALF) / CELL)), j1 = min(c[3], ceil((max(az, bz) + reach + HALF) / CELL));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * V + i, i * CELL - HALF, j * CELL - HALF);
  }
  // The same walk over the finer picture of paths and house floors.
  pixels(x0, z0, x1, z1, fn) {
    const c = this.clip ? fine(this.clip) : [0, 0, MASK - 1, MASK - 1], i0 = max(c[0], floor((x0 + HALF) / PIX)), i1 = min(c[2], ceil((x1 + HALF) / PIX)), j0 = max(c[1], floor((z0 + HALF) / PIX)), j1 = min(c[3], ceil((z1 + HALF) / PIX));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn((j * MASK + i) * 4, (i + .5) * PIX - HALF, (j + .5) * PIX - HALF);
  }
  // Apply one capsule of a stroke. A single point is a capsule with two equal ends.
  dab(s, ax, az, bx, bz) {
    if (!this.working) { const q = reachOf(s), r = span(min(ax, bx) - q, min(az, bz) - q, max(ax, bx) + q, max(az, bz) + q); this.loose = join(this.loose, r); this.stale = join(this.stale, r); if (r && (s.k === 'river' || s.k === 'wipe')) this.sheets.flow.mark(r); if (r && (s.k === 'path' || s.k === 'wipe')) this.sheets.mask.mark(fine(r)); }
    if (s.k === 'land' || s.k === 'yard') {
      const r = s.w, yard = s.k === 'yard', cx = (ax + bx) / 2, cz = (az + bz) / 2, hx = abs(bx - ax) / 2, hz = abs(bz - az) / 2;
      this.each(ax, az, bx, bz, r + 17, (k, x, z) => {
        let d; if (yard) { const u = abs(x - cx) - hx, v = abs(z - cz) - hz; d = hypot(max(u, 0), max(v, 0)) + min(max(u, v), 0) - r; } else d = segment(x, z, ax, az, bx, bz) - r;
        const a = this.land[k];
        if (s.cut) { const h = clamp(.5 - .5 * (a + d) / 1.8); this.land[k] = mix(a, -d, h) + 1.8 * h * (1 - h); return; }
        const h = clamp(.5 + .5 * (a - d) / 2.6); this.land[k] = mix(a, d, h) - 2.6 * h * (1 - h);
      });
    } else if (s.k === 'hill') {
      this.each(bx, bz, bx, bz, s.w, (k, x, z) => {
        const d = hypot(x - bx, z - bz) / s.w; if (d >= 1) return;
        const f = (1 - d * d); this.hill[k] = clamp(this.hill[k] + s.a * f * f, -1.2, 16);
      });
    } else if (s.k === 'river') {
      const l = hypot(bx - ax, bz - az) || 1, fx = (bx - ax) / l, fz = (bz - az) / l;
      this.each(ax, az, bx, bz, s.w + 5, (k, x, z) => {
        const d = segment(x, z, ax, az, bx, bz) - s.w * .5;
        if (d < this.river[k]) {
          this.river[k] = d;
          if (fx || fz) { this.flow[k * 4] = 128 + fx * 120; this.flow[k * 4 + 1] = 128 + fz * 120; }
          this.flow[k * 4 + 2] = max(this.flow[k * 4 + 2], 255 * smooth(.9, -.1, d));
        }
      });
    } else if (s.k === 'wipe') {
      this.each(ax, az, bx, bz, s.w + 5, (k, x, z) => {
        const d = segment(x, z, ax, az, bx, bz) - s.w * .5; if (this.river[k] < -d) { this.river[k] = -d; this.flow[k * 4 + 2] = min(this.flow[k * 4 + 2], 255 * smooth(-.1, .9, d)); }
      });
      const q = s.w * .5 + .7; this.pixels(min(ax, bx) - q, min(az, bz) - q, max(ax, bx) + q, max(az, bz) + q, (k, x, z) => { const c = 255 * smooth(s.w * .5 - .28, s.w * .5 + .3, segment(x, z, ax, az, bx, bz)); this.mask[k] = min(this.mask[k], c); this.mask[k + 1] = min(this.mask[k + 1], c); });
    } else if (s.k === 'path') {
      const q = s.w * .5 + .7, ch = s.t === 'dirt' ? 1 : 0; this.pixels(min(ax, bx) - q, min(az, bz) - q, max(ax, bx) + q, max(az, bz) + q, (k, x, z) => { const c = 255 * smooth(s.w * .5 + .3, s.w * .5 - .28, segment(x, z, ax, az, bx, bz)); if (c > this.mask[k + ch]) { this.mask[k + ch] = c; this.mask[k + 1 - ch] = min(this.mask[k + 1 - ch], 255 - c); } });
    }
  }
  stroke(s) {
    const p = s.p;
    if (s.k === 'hill') { for (let i = 0; i < p.length; i += 2) this.dab(s, p[i], p[i + 1], p[i], p[i + 1]); return; }
    if (p.length === 2) this.dab(s, p[0], p[1], p[0], p[1]);
    for (let i = 0; i + 3 < p.length; i += 2) this.dab(s, p[i], p[i + 1], p[i + 2], p[i + 3]);
  }
  // Strokes that were drawn live are on the map already.
  adopt(strokes) { this.done = strokes.map(s => ({ s, k: JSON.stringify(s), box: around(s) })); }
  // Redraw only where the list differs from the last one, or where a hand drew live.
  rebuild(strokes) {
    const was = this.done; this.adopt(strokes); const now = this.done; let a = 0, b = 0; while (a < was.length && a < now.length && was[a].k === now[a].k) a++; while (b < was.length - a && b < now.length - a && was.at(-1 - b).k === now.at(-1 - b).k) b++;
    let r = this.loose; this.loose = null; for (const list of [was, now]) for (let i = a; i < list.length - b; i++) r = join(r, list[i].box); if (!r) return;
    this.clear(r); this.clip = r; this.working = true; for (const d of now) if (meets(d.box, r)) this.stroke(d.s); this.working = false; this.clip = null;
    this.stale = join(this.stale, r); this.sheets.flow.mark(r); this.sheets.mask.mark(fine(r)); this.shape();
  }
  shape() {
    if (!this.stale) return; rows(this.stale, V, (from, to) => {
      for (let k = from; k < to; k++) {
        const edge = this.land[k] >= FAR ? FAR : this.land[k] + this.coast[k], inside = -edge;
        let h;
        if (inside < 0) h = max(-6, inside * .30 - .02 * inside * inside * .5);
        else h = .36 * smooth(0, 2.0, inside) + .92 * smooth(1.7, 3.3, inside) + this.rough[k] * smooth(2.2, 6, inside);
        const hill = this.hill[k];
        if (hill && inside > 0) h += hill * smooth(.8, 4.4, inside) * (1 + this.rough[k] * .16);
        const r = this.river[k];
        if (r < 6) {
          const bed = -.72 + .18 * this.rough[k], bank = 1.05 + max(0, h) * .16;
          if (h > bed) h = mix(bed, h, smooth(-.55, bank, r + this.coast[k] * .09));
        }
        this.pre[k] = h;
      }
    });
    this.level();
  }
  // Houses stand on level ground, however the hill around them was drawn.
  level() {
    let r = this.stale; this.stale = null; const keep = new Map();
    for (const p of this.pads) { p.y = p.fix ?? max(.72, this.read(this.pre, p.x, p.z)); const q = hypot(p.w, p.d) * .5 + 2.6; keep.set([p.x, p.z, p.r, p.w, p.d, p.y].join(), span(p.x - q, p.z - q, p.x + q, p.z + q)); }
    for (const [k, b] of this.padded) if (!keep.has(k)) r = join(r, b); for (const [k, b] of keep) if (!this.padded.has(k)) r = join(r, b); this.padded = keep; if (!r) return;
    rows(r, V, (a, b) => this.target.set(this.pre.subarray(a, b), a)); this.clip = r;
    for (const p of this.pads) {
      const c = Math.cos(p.r), s = Math.sin(p.r), reach = hypot(p.w, p.d) * .5 + 2.6;
      this.each(p.x, p.z, p.x, p.z, reach, (k, x, z) => {
        const dx = x - p.x, dz = z - p.z, u = abs(dx * c - dz * s) - p.w * .5, v = abs(dx * s + dz * c) - p.d * .5;
        const out = hypot(max(0, u), max(0, v));
        this.target[k] = mix(p.y - .04, this.target[k], smooth(.55, 2.5, out));
      });
    }
    this.clip = null; this.active = join(this.active, r); this.moving = true; this.onShape?.(r);
  }
  // House footprints, so that no grass grows indoors.
  blocks(pads) {
    const keep = new Map(); let r = null; for (const p of pads) { const q = hypot(p.w, p.d) * .5 + .6; keep.set([p.x, p.z, p.r, p.w, p.d, !!p.round].join(), span(p.x - q, p.z - q, p.x + q, p.z + q)); }
    for (const [k, b] of this.blocked_) if (!keep.has(k)) r = join(r, b); for (const [k, b] of keep) if (!this.blocked_.has(k)) r = join(r, b); this.blocked_ = keep; if (!r) return;
    rows(fine(r), MASK, (a, b) => { for (let k = a * 4 + 3; k < b * 4; k += 4) this.mask[k] = 0; }); this.clip = r;
    for (const p of pads) {
      const c = Math.cos(p.r), s = Math.sin(p.r), q = hypot(p.w, p.d) * .5 + .6;
      this.pixels(p.x - q, p.z - q, p.x + q, p.z + q, (k, x, z) => {
        const dx = x - p.x, dz = z - p.z, u = abs(dx * c - dz * s) - p.w * .5, v = abs(dx * s + dz * c) - p.d * .5;
        const out = p.round ? hypot(dx, dz) - min(p.w, p.d) * .5 : max(u, v); this.mask[k + 3] = max(this.mask[k + 3], 255 * smooth(.42, .02, out));
      });
    }
    this.clip = null; this.sheets.mask.mark(fine(r));
  }
  // Warm pools of light.
  lights(list) {
    const g = this.glow, n = GLOW; g.fill(0);
    for (const [x, z, r, [cr, cg, cb]] of list) {
      const a = (x + HALF) / WORLD * n, b = (z + HALF) / WORLD * n, q = r / WORLD * n;
      for (let j = max(0, floor(b - q)); j <= min(n - 1, b + q); j++) for (let i = max(0, floor(a - q)); i <= min(n - 1, a + q); i++) {
        const d = hypot(i + .5 - a, j + .5 - b) / q; if (d >= 1) continue;
        const f = (1 - d) * (1 - d) * 255, k = (j * n + i) * 4;
        g[k] = min(255, g[k] + cr * f); g[k + 1] = min(255, g[k + 1] + cg * f); g[k + 2] = min(255, g[k + 2] + cb * f);
      }
    }
    this.sheets.glow.mark();
  }
  tick(dt) {
    if (!this.moving || !this.active) return false;
    const k = 1 - Math.exp(-dt * 6.5 * (this.pace || 1)), { now, target, half } = this, hf = THREE.DataUtils.toHalfFloat; let most = 0;
    rows(this.active, V, (a, b) => {
      for (let i = a; i < b; i++) {
        const d = target[i] - now[i]; if (!d) continue; const q = d < 0 ? -d : d;
        if (q > most) most = q; now[i] = q < .0015 ? target[i] : now[i] + d * k; half[i] = hf(now[i]);
      }
    });
    this.sheets.height.mark(this.active); this.moving = most > .0015; if (!this.moving) this.active = null;
    return true;
  }
  settle() { if (!this.active) return; const hf = THREE.DataUtils.toHalfFloat; rows(this.active, V, (a, b) => { for (let i = a; i < b; i++) { this.now[i] = this.target[i]; this.half[i] = hf(this.now[i]); } }); this.sheets.height.mark(this.active); this.active = null; this.moving = false; }
  read(a, x, z) {
    const u = clamp((x + HALF) / CELL, 0, GRID - .001), v = clamp((z + HALF) / CELL, 0, GRID - .001), i = u | 0, j = v | 0, k = j * V + i;
    return mix(mix(a[k], a[k + 1], u - i), mix(a[k + V], a[k + V + 1], u - i), v - j);
  }
  height(x, z) { return abs(x) >= HALF || abs(z) >= HALF ? -6 : this.read(this.now, x, z); }
  goal(x, z) { return abs(x) >= HALF || abs(z) >= HALF ? -6 : this.read(this.target, x, z); }
  slope(x, z) { const e = .5; return hypot(this.goal(x + e, z) - this.goal(x - e, z), this.goal(x, z + e) - this.goal(x, z - e)); }
  wet(x, z) { const i = clamp(Math.round((x + HALF) / CELL), 0, GRID), j = clamp(Math.round((z + HALF) / CELL), 0, GRID); return this.river[j * V + i] < .4; }
  paved(x, z) {
    const i = floor((x + HALF) / PIX), j = floor((z + HALF) / PIX);
    if (i < 0 || j < 0 || i >= MASK || j >= MASK) return 0; const k = (j * MASK + i) * 4;
    return max(this.mask[k], this.mask[k + 1]) / 255;
  }
  blocked(x, z) {
    const i = floor((x + HALF) / PIX), j = floor((z + HALF) / PIX);
    return i >= 0 && j >= 0 && i < MASK && j < MASK && this.mask[(j * MASK + i) * 4 + 3] > 90;
  }
  inside(x, z) { return max(abs(x), abs(z)) < REACH; }
  // Lowest and highest ground of a piece of the map, now or once it has settled.
  range(i0, j0, i1, j1) { let lo = 1e9, hi = -1e9; const { now, target } = this; for (let j = j0; j <= j1; j++) for (let k = j * V + i0, e = j * V + i1; k <= e; k++) { const a = now[k], b = target[k]; if (a < lo) lo = a; if (b < lo) lo = b; if (a > hi) hi = a; if (b > hi) hi = b; } return [lo, hi]; }
  // First point where a view ray meets the ground or the sea surface.
  hit(ray, seaLevel = true) {
    const o = ray.origin, d = ray.direction; if (d.y > -.001) return null;
    const floor = (x, z) => seaLevel ? max(0, this.height(x, z)) : this.height(x, z);
    let t = max(0, (o.y - 17) / -d.y), last = t; const end = (o.y + 6.5) / -d.y;
    for (; t < end + 1; t += max(.28, (o.y + d.y * t) * .05)) {
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      if (y <= floor(x, z)) {
        let a = last, b = t;
        for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (o.y + d.y * m <= floor(o.x + d.x * m, o.z + d.z * m)) b = m; else a = m; }
        return new THREE.Vector3(o.x + d.x * b, o.y + d.y * b, o.z + d.z * b);
      }
      last = t;
    }
    return null;
  }
}
export { CELL };
