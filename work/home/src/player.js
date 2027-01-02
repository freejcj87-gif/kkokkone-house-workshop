// Walk the island as the dressed-up child from the main game, with the puppy at heel.
import * as THREE from 'three';
import { clamp, mix } from './shared.js';
import { softMaterial, creature, animate } from './critters.js';
import { shapes } from './fx.js';
import { catalog } from './flora.js';

export const TALL = 2.25; // cells of the workshop to island units
const turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k, I = new THREE.Matrix4();
// The workshop rig hands over one absolute matrix per bone, so the skeleton stays flat.
export class Figure {
  constructor(host, human, look, scale = TALL) {
    this.host = host; this.human = human; this.look = look; this.cache = new Map(); this.scale = scale; this.root = new THREE.Group(); this.root.scale.setScalar(scale);
    this.bones = Array.from({ length: 36 }, () => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; return b; }); this.skeleton = new THREE.Skeleton(this.bones, this.bones.map(() => I.clone()));
    this.mesh = new THREE.SkinnedMesh(this.shape(this.wear({})), softMaterial()); this.mesh.material.color.setScalar(1.28); this.mesh.bindMode = THREE.DetachedBindMode; this.mesh.bind(this.skeleton, I); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; this.root.add(this.mesh);
  }
  wear(p) { return p.wear || (this.human ? { ...this.look, eye: 'open', object: 'none', seat: 'no', quilt: 'no' } : { ...this.look.style, breed: this.look.breed, eye: 'open', dish: 'no', toy: 'no' }); }
  shape(wear) {
    const key = JSON.stringify(wear); if (this.cache.has(key)) return this.cache.get(key); const { data, tri, ids } = this.host.models.figure(this.human, wear); this.ids = ids; const n = data.length / 10, g = new THREE.BufferGeometry(), b = new THREE.InterleavedBuffer(data, 10), at = (o, s) => new THREE.InterleavedBufferAttribute(b, s, o), idx = new Uint8Array(n * 4), w = new Float32Array(n * 4), f = new Float32Array(n).fill(.12);
    for (let i = 0; i < n; i++) { idx[i * 4] = data[i * 10 + 9]; w[i * 4] = 1; } g.setAttribute('position', at(0, 3)); g.setAttribute('normal', at(3, 3)); g.setAttribute('color', at(6, 3)); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(idx, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(w, 4)); g.setAttribute('fuzz', new THREE.BufferAttribute(f, 1)); g.setIndex(new THREE.BufferAttribute(tri, 1)); this.cache.set(key, g); return g;
  }
  pose(o) { const { p, m } = this.host.rig.animate(this.host.models.joints, { type: this.human ? 'kid' : 'dog', x: 0, z: 0, base: 0, heading: 0, action: 'idle', blend: 1, travel: 0, walk: 0, style: this.human ? this.look : this.look.style, breed: this.look.breed, ...o }); this.mesh.geometry = this.shape(this.wear(p)); this.ids.forEach((id, i) => { if (m[id]) this.bones[i].matrixWorld.fromArray(m[id]); }); }
  dispose() { for (const g of this.cache.values()) g.dispose(); this.skeleton.dispose(); }
}
// A plush stand-in keeps the walk playable if the dressed model has not loaded.
class Plush { constructor(type, pal) { this.c = creature(type, 0, pal); this.root = this.c.root; this.t = 0; } pose(o) { animate(this.c, o.time || 0, { sit: o.sit || 0, walk: o.walk || (o.action === 'walk' ? 1 : 0), phase: (o.travel || 0) * 12 + (o.phase || 0) * 6.28, seed: 1 }); } dispose() { this.c.mesh.skeleton.dispose(); } }

export class Player {
  constructor(world, host) {
    this.w = world; this.host = host; const ready = host?.models?.ready && host.models.figure; this.me = ready ? new Figure(host, true, host.look()) : new Plush(null, ['나', 'bear', ['#d9a066', '#b87e48', '#f7e3c8', '#f2c230', '#fff6e2']]); const dog = host.dog?.(); this.dog = dog ? ready ? new Figure(host, false, { breed: dog.breed, style: dog.style || {} }, TALL * 1.0) : new Plush('dog') : null; this.dogName = dog?.name;
    this.p = { x: 0, y: 0, z: 0, vx: 0, vz: 0, vy: 0, yaw: 0, ground: true, travel: 0, walk: 0 }; this.d = { x: 0, y: 0, z: 0, yaw: 0, travel: 0, walk: 0, wait: 0 }; this.cam = { yaw: 0, pitch: .30, dist: 8.5, now: 8.5, x: 0, y: 0, z: 0 }; this.on = false; this.keys = new Set(); this.stick = { x: 0, y: 0 }; this.cheer = 0; this.room = null; this.seat = null;
  }
  show(scene, x, z, yaw) { for (const f of [this.me, this.dog]) if (f) scene.add(f.root); Object.assign(this.p, { x, z, y: this.floor(x, z), yaw, vx: 0, vy: 0, vz: 0, ground: true, walk: 0 }); const bx = x + Math.cos(yaw) * 1.25, bz = z - Math.sin(yaw) * 1.25; Object.assign(this.d, { x: bx, z: bz, y: this.floor(bx, bz), yaw }); this.cam.yaw = yaw + (this.room ? Math.PI : -.34); this.free = 0; this.cam.x = x; this.cam.z = z; this.cam.y = this.p.y; this.cam.now = this.cam.dist; this.on = true; this.seat = null; }
  hide() { for (const f of [this.me, this.dog]) f?.root.removeFromParent(); this.on = false; }
  floor(x, z) { return this.room ? this.room.floor(x, z) : this.w.floor(x, z); }
  // Push out of walls, trunks and furniture; refuse deep water.
  settle(x, z, r = .34) {
    if (this.room) return this.room.push(x, z, r); const w = this.w;
    for (const { h, info } of w.houses.values()) { const c = Math.cos(h.r), s = Math.sin(h.r), dx = x - h.x, dz = z - h.z; let u = dx * c - dz * s, v = dx * s + dz * c; if (info.round) { const d = Math.hypot(u, v), R = info.w / 2 + r - .1; if (d < R && d > .01) { u *= R / d; v *= R / d; } else continue; } else { const a = info.w / 2 + r, b = info.d / 2 + r; if (Math.abs(u) >= a || Math.abs(v) >= b) continue; if (a - Math.abs(u) < b - Math.abs(v)) u = Math.sign(u) * a; else v = Math.sign(v) * b; } x = h.x + u * c + v * s; z = h.z - u * s + v * c; }
    if (w.home) [x, z] = w.home.push(x, z, r * .8); const out = (cx, cz, R) => { const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz); if (d < R && d > .001) { x = cx + dx / d * R; z = cz + dz / d * R; } }; for (const { p, spec } of w.things.values()) if (spec.r) out(p.x, p.z, spec.r + r); for (const p of w.state.plants) { const k = catalog[p.t]; if (k.r) out(p.x, p.z, k.r * (p.s || 1) * .8 + r); } return [x, z];
  }
  can(x, z, y) { if (this.room) return true; const f = this.w.floor(x, z); return this.w.field.inside(x, z) && f > -.42 && (f - y < .85 || f - this.w.floor(this.p.x, this.p.z) < .5); }
  input() { const k = this.keys, h = c => k.has(c) ? 1 : 0; let x = h('KeyD') + h('ArrowRight') - h('KeyA') - h('ArrowLeft') + this.stick.x, y = h('KeyW') + h('ArrowUp') - h('KeyS') - h('ArrowDown') + this.stick.y; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } return [x, y, Math.min(1, l)]; }
  jump() { if (this.seat) { this.seat = null; return; } if (this.p.ground) { this.p.vy = 6.4; this.p.ground = false; this.host.sound?.('jump'); } }
  tick(dt, t) {
    const p = this.p, c = this.cam, [ix, iy, power] = this.input(), k = 1 - Math.exp(-dt * 10), fast = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || (this.stick.x || this.stick.y) && power > .92, speed = (this.room ? 3.2 : fast ? 7.0 : 4.5) * power; if (power > .1) this.seat = null;
    if (this.seat) { p.x = mix(p.x, this.seat.x, k); p.z = mix(p.z, this.seat.z, k); p.yaw = turn(p.yaw, this.seat.yaw, k); p.vx = p.vz = 0; } else {
      const sx = Math.sin(c.yaw), sz = Math.cos(c.yaw), dx = -sx * iy + sz * ix, dz = -sz * iy - sx * ix; p.vx = mix(p.vx, power > .05 ? dx / (Math.hypot(dx, dz) || 1) * speed : 0, k); p.vz = mix(p.vz, power > .05 ? dz / (Math.hypot(dx, dz) || 1) * speed : 0, k); let nx = p.x + p.vx * dt, nz = p.z + p.vz * dt; [nx, nz] = this.settle(nx, nz);
      if (!this.can(nx, nz, p.y)) { if (this.can(nx, p.z, p.y)) nz = p.z; else if (this.can(p.x, nz, p.y)) nx = p.x; else { nx = p.x; nz = p.z; } if (power > .5 && (this.stop = (this.stop || 0) + dt) > .5) { this.stop = -4; if (this.w.floor(p.x + p.vx * .25, p.z + p.vz * .25) < -.3) this.host.hint?.('물이 깊어. 길을 이어 그리면 다리가 생겨!'); } } else this.stop = Math.min(0, (this.stop || 0) + dt);
      const moved = Math.hypot(nx - p.x, nz - p.z); p.x = nx; p.z = nz; p.travel += moved; if (power > .05) p.yaw = turn(p.yaw, Math.atan2(p.vx, p.vz), 1 - Math.exp(-dt * 12)); p.walk = mix(p.walk, clamp(moved / dt / 3.2) * (p.ground ? 1 : .3), k);
    }
    const g = this.floor(p.x, p.z); if (!p.ground) { p.vy -= 17 * dt; p.y += p.vy * dt; if (p.y <= g && p.vy < 0) { p.y = g; p.ground = true; this.land = 1; this.host.sound?.('step'); if (!this.room) { if (g < 0) this.w.sea.ripple(p.x, p.z, 1); else this.w.burst.ring(p.x, g, p.z, .3, ['#fff4dc'], 7); } } } else if (g < p.y - .7) { p.ground = false; p.vy = 0; } else p.y = mix(p.y, g, 1 - Math.exp(-dt * 16)); this.land = Math.max(0, (this.land || 0) - dt * 4);
    if (p.ground && p.walk > .4 && p.travel - (this.foot || 0) > 1.0) { this.foot = p.travel; this.host.sound?.(g < -.02 && !this.room ? 'splash' : 'step'); if (g < -.02 && !this.room) { this.w.sea.ripple(p.x, p.z, .8); this.w.burst.pop(shapes.DROP, p.x, .1, p.z, 5, ['#e6fbff'], { size: .16, speed: 1.2, up: 2.2, g: 9, life: .5 }); } }
    const sq = this.land * .10 - (p.ground ? 0 : clamp(Math.abs(p.vy) * .008)); this.me.root.scale.set(TALL * (1 + sq), TALL * (1 - sq), TALL * (1 + sq)); if (this.me instanceof Plush) this.me.root.scale.setScalar(1); this.me.root.position.set(p.x, p.y + (this.seat ? this.seat.y : 0), p.z); this.me.root.rotation.y = p.yaw; this.cheer = Math.max(0, this.cheer - dt); this.me.pose({ time: t, walk: this.seat ? 0 : p.walk, travel: p.travel / TALL, action: this.cheer > 0 ? 'play' : 'idle', sit: this.seat && !['warm', 'look', 'sleep'].includes(this.seat.act) ? 1 : 0 }); this.heel(dt, t); this.follow(dt, power);
  }
  heel(dt, t) {
    if (!this.dog) return; const p = this.p, d = this.d, side = d.side ||= 1, tx = p.x + Math.cos(p.yaw) * 1.25 * side - Math.sin(p.yaw) * .15, tz = p.z - Math.sin(p.yaw) * 1.25 * side - Math.cos(p.yaw) * .15, dx = tx - d.x, dz = tz - d.z, l = Math.hypot(dx, dz), want = .25; let v = 0; if (l > 14 || this.room && l > 5) { d.x = tx; d.z = tz; } else if (l > want + (d.run ? 0 : 1.1)) { d.run = true; v = clamp((l - want) * 2.6, 0, 7.6); } else d.run = false;
    if (v) { if (l > 2.4 && !d.run2) d.side = Math.cos(p.yaw) * (d.x - p.x) - Math.sin(p.yaw) * (d.z - p.z) > 0 ? 1 : -1; d.run2 = l > 2.4; d.yaw = turn(d.yaw, Math.atan2(dx, dz), 1 - Math.exp(-dt * 9)); let x = d.x + dx / l * v * dt, z = d.z + dz / l * v * dt; [x, z] = this.settle(x, z, .28); if (this.room || this.w.floor(x, z) > -.5) { d.x = x; d.z = z; } d.travel += v * dt; }
    const g = this.floor(d.x, d.z); d.y = mix(d.y, g, 1 - Math.exp(-dt * 14)); d.love = Math.max(0, (d.love || 0) - dt); this.dog.root.position.set(d.x, d.y, d.z); this.dog.root.rotation.y = d.yaw; this.dog.pose({ time: t, action: v > .2 ? 'walk' : d.love > 0 ? 'pet' : 'idle', phase: v > .2 ? d.travel / TALL / .375 : (3 - d.love) / .72, travel: d.travel, left: 1 });
  }
  // Indoors the camera stays outside the open front, like a doll's house.
  peek(dt) {
    const c = this.cam, p = this.p, m = this.room, cam = this.w.camera, tall = this.w.h > this.w.w, k = 1 - Math.exp(-dt * 5), base = Math.atan2(Math.sin(c.yaw), Math.cos(c.yaw)); c.yaw = clamp(base, -.85, .85); c.pitch = clamp(c.pitch, .22, .95); const pull = tall ? .8 : .42; c.x = mix(c.x, p.x * pull, k); c.z = mix(c.z, p.z * pull * .7 - .2, k); c.y = mix(c.y, p.y, k); const far = c.dist * (tall ? 1.35 : 1.12), h = Math.cos(c.pitch) * far, look = 1.15; c.now = mix(c.now, far, k); cam.position.set(c.x + Math.sin(c.yaw) * h, look + Math.sin(c.pitch) * far, c.z + Math.cos(c.yaw) * h); cam.lookAt(c.x, look, c.z); m.open(cam.position); const L = this.w.look; L.focus = far; L.range = 22; L.tilt = .1; this.me.root.visible = true; if (this.dog) this.dog.root.visible = true;
  }
  follow(dt, power) {
    if (this.room) { this.peek(dt); return; } const c = this.cam, p = this.p; if (power > .2 && !this.dragging && (this.free = (this.free || 0) - dt) <= 0) { const back = p.yaw + Math.PI, off = Math.atan2(Math.sin(back - c.yaw), Math.cos(back - c.yaw)); if (Math.abs(off) < 2.6) c.yaw += off * (1 - Math.exp(-dt * .85)); }
    const k = 1 - Math.exp(-dt * 9); c.x = mix(c.x, p.x, k); c.z = mix(c.z, p.z, k); c.y = mix(c.y, p.y, 1 - Math.exp(-dt * 6)); const h = Math.cos(c.pitch), dx = Math.sin(c.yaw) * h, dy = Math.sin(c.pitch), dz = Math.cos(c.yaw) * h, look = c.y + 1.25; let far = c.dist; for (let d = 1.4; d < c.dist; d += .4) { const x = c.x + dx * d, y = look + dy * d, z = c.z + dz * d, e = this.w.houseAt(x, z, .3); if (y < this.w.floor(x, z) + .4 || e && e.kind !== 'home' && y < e.y + e.info.top * .8) { far = Math.max(1.6, d - .4); break; } } c.now = mix(c.now, far, 1 - Math.exp(-dt * (far < c.now ? 14 : 3)));
    const cam = this.w.camera; cam.position.set(c.x + dx * c.now, look + dy * c.now, c.z + dz * c.now); cam.lookAt(c.x, look, c.z); const v = this.w.view; v.x = c.x; v.z = c.z; v.y = p.y; v.yaw = c.yaw; v.dist = 30; const L = this.w.look; L.focus = c.now; L.range = 13; L.tilt = .35; const gap = q => (q.x - cam.position.x) ** 2 + (q.y + .5 - cam.position.y) ** 2 + (q.z - cam.position.z) ** 2; this.me.root.visible = c.now > 1.7; if (this.dog) this.dog.root.visible = gap(this.d) > 4.4;
  }
}
