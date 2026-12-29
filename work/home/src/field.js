// The island as a set of fields. Strokes are the save format; these arrays are derived from them.
import * as THREE from 'three';
import { WORLD, HALF, GRID, MASK, U, clamp, mix, smooth, fbm, noise } from './shared.js';

const V = GRID + 1, CELL = WORLD / GRID, FAR = 40, LIMIT = 39;
const segment = (px, pz, ax, az, bx, bz) => {
  const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz;
  const t = l ? clamp(((px - ax) * dx + (pz - az) * dz) / l) : 0;
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
};
export class Field {
  constructor() {
    const n = V * V;
    this.land = new Float32Array(n); this.hill = new Float32Array(n); this.river = new Float32Array(n);
    this.pre = new Float32Array(n); this.target = new Float32Array(n); this.now = new Float32Array(n).fill(-6);
    this.coast = new Float32Array(n); this.rough = new Float32Array(n);
    for (let j = 0; j < V; j++) for (let i = 0; i < V; i++) {
      const x = i * CELL - HALF, z = j * CELL - HALF, k = j * V + i;
      this.coast[k] = (fbm(x * .17 + 40, z * .17 + 11) - .5) * 3.6 + (noise(x * .9, z * .9) - .5) * .5;
      this.rough[k] = (fbm(x * .12 + 5, z * .12 + 70) - .5) * .9 + (noise(x * .62 + 3, z * .62) - .5) * .13;
    }
    this.half = new Uint16Array(n);
    this.mask = new Uint8Array(MASK * MASK * 4); this.flow = new Uint8Array(V * V * 4);
    this.glow = new Uint8Array(256 * 256 * 4);
    const tex = (data, size, format, type) => {
      const t = new THREE.DataTexture(data, size, size, format, type);
      t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t;
    };
    U.uHeight.value = this.heightTex = tex(this.half, V, THREE.RedFormat, THREE.HalfFloatType);
    U.uMask.value = this.maskTex = tex(this.mask, MASK, THREE.RGBAFormat, THREE.UnsignedByteType);
    U.uFlow.value = this.flowTex = tex(this.flow, V, THREE.RGBAFormat, THREE.UnsignedByteType);
    U.uGlow.value = this.glowTex = tex(this.glow, 256, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.pads = []; this.moving = true;
    this.clear();
  }
  clear() {
    this.land.fill(FAR); this.hill.fill(0); this.river.fill(FAR); this.mask.fill(0);
    for (let i = 0; i < this.flow.length; i += 4) { this.flow[i] = this.flow[i + 1] = 128; this.flow[i + 2] = 0; }
  }
  each(ax, az, bx, bz, reach, fn) {
    const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - reach + HALF) / CELL)), i1 = Math.min(GRID, Math.ceil((Math.max(ax, bx) + reach + HALF) / CELL));
    const j0 = Math.max(0, Math.floor((Math.min(az, bz) - reach + HALF) / CELL)), j1 = Math.min(GRID, Math.ceil((Math.max(az, bz) + reach + HALF) / CELL));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * V + i, i * CELL - HALF, j * CELL - HALF);
  }
  // Apply one capsule of a stroke. A single point is a capsule with two equal ends.
  dab(s, ax, az, bx, bz) {
    if (s.k === 'land') {
      const r = s.w;
      this.each(ax, az, bx, bz, r + 17, (k, x, z) => {
        const d = segment(x, z, ax, az, bx, bz) - r, a = this.land[k];
        if (s.cut) { const h = clamp(.5 - .5 * (a + d) / 1.8); this.land[k] = mix(a, -d, h) + 1.8 * h * (1 - h); return; }
        const h = clamp(.5 + .5 * (a - d) / 2.6); this.land[k] = mix(a, d, h) - 2.6 * h * (1 - h);
      });
    } else if (s.k === 'hill') {
      this.each(bx, bz, bx, bz, s.w, (k, x, z) => {
        const d = Math.hypot(x - bx, z - bz) / s.w; if (d >= 1) return;
        const f = (1 - d * d); this.hill[k] = clamp(this.hill[k] + s.a * f * f, -1.2, 16);
      });
    } else if (s.k === 'river') {
      const l = Math.hypot(bx - ax, bz - az) || 1, fx = (bx - ax) / l, fz = (bz - az) / l;
      this.each(ax, az, bx, bz, s.w + 5, (k, x, z) => {
        const d = segment(x, z, ax, az, bx, bz) - s.w * .5;
        if (d < this.river[k]) {
          this.river[k] = d;
          if (fx || fz) { this.flow[k * 4] = 128 + fx * 120; this.flow[k * 4 + 1] = 128 + fz * 120; }
          this.flow[k * 4 + 2] = Math.max(this.flow[k * 4 + 2], 255 * smooth(.9, -.1, d));
        }
      });
    } else if (s.k === 'wipe') {
      this.each(ax, az, bx, bz, s.w + 5, (k, x, z) => {
        const d = segment(x, z, ax, az, bx, bz) - s.w * .5; if (this.river[k] < -d) { this.river[k] = -d; this.flow[k * 4 + 2] = Math.min(this.flow[k * 4 + 2], 255 * smooth(-.1, .9, d)); }
      });
      const cell = WORLD / MASK, reach = s.w * .5 + .7, lo = v => Math.max(0, Math.floor((v - reach + HALF) / cell)), hi = v => Math.min(MASK - 1, Math.ceil((v + reach + HALF) / cell));
      for (let j = lo(Math.min(az, bz)); j <= hi(Math.max(az, bz)); j++) for (let i = lo(Math.min(ax, bx)); i <= hi(Math.max(ax, bx)); i++) {
        const c = 255 * smooth(s.w * .5 - .28, s.w * .5 + .3, segment((i + .5) * cell - HALF, (j + .5) * cell - HALF, ax, az, bx, bz)), k = (j * MASK + i) * 4; this.mask[k] = Math.min(this.mask[k], c); this.mask[k + 1] = Math.min(this.mask[k + 1], c);
      }
      this.maskTex.needsUpdate = true;
    } else if (s.k === 'path') {
      const cell = WORLD / MASK, reach = s.w * .5 + .7, ch = s.t === 'dirt' ? 1 : 0;
      const lo = v => Math.max(0, Math.floor((v - reach + HALF) / cell)), hi = v => Math.min(MASK - 1, Math.ceil((v + reach + HALF) / cell));
      for (let j = lo(Math.min(az, bz)); j <= hi(Math.max(az, bz)); j++) for (let i = lo(Math.min(ax, bx)); i <= hi(Math.max(ax, bx)); i++) {
        const x = (i + .5) * cell - HALF, z = (j + .5) * cell - HALF;
        const c = 255 * smooth(s.w * .5 + .3, s.w * .5 - .28, segment(x, z, ax, az, bx, bz)), k = (j * MASK + i) * 4;
        if (c > this.mask[k + ch]) { this.mask[k + ch] = c; this.mask[k + 1 - ch] = Math.min(this.mask[k + 1 - ch], 255 - c); }
      }
      this.maskTex.needsUpdate = true;
    }
  }
  stroke(s) {
    const p = s.p;
    if (s.k === 'hill') { for (let i = 0; i < p.length; i += 2) this.dab(s, p[i], p[i + 1], p[i], p[i + 1]); return; }
    if (p.length === 2) this.dab(s, p[0], p[1], p[0], p[1]);
    for (let i = 0; i + 3 < p.length; i += 2) this.dab(s, p[i], p[i + 1], p[i + 2], p[i + 3]);
  }
  rebuild(strokes) { this.clear(); for (const s of strokes) this.stroke(s); this.shape(); this.maskTex.needsUpdate = this.flowTex.needsUpdate = true; }
  shape() {
    for (let k = 0; k < this.pre.length; k++) {
      const edge = this.land[k] >= FAR ? FAR : this.land[k] + this.coast[k], inside = -edge;
      let h;
      if (inside < 0) h = Math.max(-6, inside * .30 - .02 * inside * inside * .5);
      else h = .36 * smooth(0, 2.0, inside) + .92 * smooth(1.7, 3.3, inside) + this.rough[k] * smooth(2.2, 6, inside);
      const hill = this.hill[k];
      if (hill && inside > 0) h += hill * smooth(.8, 4.4, inside) * (1 + this.rough[k] * .16);
      const r = this.river[k];
      if (r < 6) {
        const bed = -.72 + .18 * this.rough[k], bank = 1.05 + Math.max(0, h) * .16;
        if (h > bed) h = mix(bed, h, smooth(-.55, bank, r + this.coast[k] * .09));
      }
      this.pre[k] = h;
    }
    this.level();
  }
  // Houses stand on level ground, however the hill around them was drawn.
  level() {
    this.target.set(this.pre);
    for (const p of this.pads) {
      p.y = p.fix ?? Math.max(.72, this.read(this.pre, p.x, p.z));
      const c = Math.cos(p.r), s = Math.sin(p.r), reach = Math.hypot(p.w, p.d) * .5 + 2.6;
      this.each(p.x, p.z, p.x, p.z, reach, (k, x, z) => {
        const dx = x - p.x, dz = z - p.z, u = Math.abs(dx * c - dz * s) - p.w * .5, v = Math.abs(dx * s + dz * c) - p.d * .5;
        const out = Math.hypot(Math.max(0, u), Math.max(0, v));
        this.target[k] = mix(p.y - .04, this.target[k], smooth(.55, 2.5, out));
      });
    }
    this.moving = true;
  }
  // House footprints and warm pools of light.
  blocks(pads) {
    for (let i = 3; i < this.mask.length; i += 4) this.mask[i] = 0;
    const cell = WORLD / MASK;
    for (const p of pads) {
      const c = Math.cos(p.r), s = Math.sin(p.r), reach = Math.hypot(p.w, p.d) * .5 + .6;
      const i0 = Math.max(0, Math.floor((p.x - reach + HALF) / cell)), i1 = Math.min(MASK - 1, Math.ceil((p.x + reach + HALF) / cell));
      const j0 = Math.max(0, Math.floor((p.z - reach + HALF) / cell)), j1 = Math.min(MASK - 1, Math.ceil((p.z + reach + HALF) / cell));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const dx = (i + .5) * cell - HALF - p.x, dz = (j + .5) * cell - HALF - p.z;
        const u = Math.abs(dx * c - dz * s) - p.w * .5, v = Math.abs(dx * s + dz * c) - p.d * .5;
        const out = p.round ? Math.hypot(dx, dz) - Math.min(p.w, p.d) * .5 : Math.max(u, v);
        const k = (j * MASK + i) * 4 + 3; this.mask[k] = Math.max(this.mask[k], 255 * smooth(.42, .02, out));
      }
    }
    this.maskTex.needsUpdate = true;
  }
  lights(list) {
    const g = this.glow, n = 256; g.fill(0);
    for (const [x, z, r, [cr, cg, cb]] of list) {
      const a = (x + HALF) / WORLD * n, b = (z + HALF) / WORLD * n, q = r / WORLD * n;
      for (let j = Math.max(0, Math.floor(b - q)); j <= Math.min(n - 1, b + q); j++) for (let i = Math.max(0, Math.floor(a - q)); i <= Math.min(n - 1, a + q); i++) {
        const d = Math.hypot(i + .5 - a, j + .5 - b) / q; if (d >= 1) continue;
        const f = (1 - d) * (1 - d) * 255, k = (j * n + i) * 4;
        g[k] = Math.min(255, g[k] + cr * f); g[k + 1] = Math.min(255, g[k + 1] + cg * f); g[k + 2] = Math.min(255, g[k + 2] + cb * f);
      }
    }
    this.glowTex.needsUpdate = true;
  }
  tick(dt) {
    if (!this.moving) return false;
    const k = 1 - Math.exp(-dt * 6.5 * (this.pace || 1)); let most = 0;
    for (let i = 0; i < this.now.length; i++) {
      const d = this.target[i] - this.now[i];
      if (d) { const a = Math.abs(d); if (a > most) most = a; this.now[i] = a < .0015 ? this.target[i] : this.now[i] + d * k; }
      this.half[i] = THREE.DataUtils.toHalfFloat(this.now[i]);
    }
    this.heightTex.needsUpdate = true; this.flowTex.needsUpdate = true; this.moving = most > .0015;
    return true;
  }
  settle() { this.now.set(this.target); this.moving = true; this.tick(1); }
  read(a, x, z) {
    const u = clamp((x + HALF) / CELL, 0, GRID - .001), v = clamp((z + HALF) / CELL, 0, GRID - .001), i = u | 0, j = v | 0, k = j * V + i;
    return mix(mix(a[k], a[k + 1], u - i), mix(a[k + V], a[k + V + 1], u - i), v - j);
  }
  height(x, z) { return Math.abs(x) >= HALF || Math.abs(z) >= HALF ? -6 : this.read(this.now, x, z); }
  goal(x, z) { return Math.abs(x) >= HALF || Math.abs(z) >= HALF ? -6 : this.read(this.target, x, z); }
  slope(x, z) { const e = .5; return Math.hypot(this.goal(x + e, z) - this.goal(x - e, z), this.goal(x, z + e) - this.goal(x, z - e)); }
  paved(x, z) {
    const i = Math.floor((x + HALF) / WORLD * MASK), j = Math.floor((z + HALF) / WORLD * MASK);
    if (i < 0 || j < 0 || i >= MASK || j >= MASK) return 0; const k = (j * MASK + i) * 4;
    return Math.max(this.mask[k], this.mask[k + 1]) / 255;
  }
  blocked(x, z) {
    const i = Math.floor((x + HALF) / WORLD * MASK), j = Math.floor((z + HALF) / WORLD * MASK);
    return i >= 0 && j >= 0 && i < MASK && j < MASK && this.mask[(j * MASK + i) * 4 + 3] > 90;
  }
  inside(x, z) { return Math.max(Math.abs(x), Math.abs(z)) < LIMIT; }
  // First point where a view ray meets the ground or the sea surface.
  hit(ray, seaLevel = true) {
    const o = ray.origin, d = ray.direction; if (d.y > -.001) return null;
    const floor = (x, z) => seaLevel ? Math.max(0, this.height(x, z)) : this.height(x, z);
    let t = Math.max(0, (o.y - 17) / -d.y), last = t; const end = (o.y + 6.5) / -d.y;
    for (; t < end + 1; t += Math.max(.28, (o.y + d.y * t) * .05)) {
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
