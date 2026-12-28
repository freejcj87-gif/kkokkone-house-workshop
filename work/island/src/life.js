// Animals and neighbours. They choose their own errands; a child only says hello.
import { creature, animate, friends, neighbours } from './critters.js';
import { clamp, mix, random } from './shared.js';
import { shapes } from './fx.js';

const pace = { cat: 1.5, dog: 2.3, rabbit: 2.0, hen: .95, chick: 1.0, duck: .8, sheep: .75, pal: 1.55 }, stride = { cat: 5.2, dog: 5, rabbit: 6.4, hen: 9, chick: 13, duck: 9, sheep: 5.6, pal: 5.0 };
const turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
export class Life {
  constructor(world) { this.w = world; this.all = new Map(); this.r = random(77); this.night = 0; }
  sync(state, quiet) {
    const keep = new Set(); for (const a of state.animals) { keep.add('a' + a.id); if (!this.all.has('a' + a.id)) this.add('a' + a.id, a.t, a, creature(a.t, a.v), quiet); else this.all.get('a' + a.id).data = a; }
    for (const p of state.pals) { keep.add('p' + p.n); if (!this.all.has('p' + p.n)) { const c = this.add('p' + p.n, 'pal', p, creature(null, 0, neighbours[p.n]), quiet); c.name = neighbours[p.n][0]; c.look = neighbours[p.n][1]; } else this.all.get('p' + p.n).data = p; }
    for (const [k, c] of [...this.all]) if (!keep.has(k)) { this.all.delete(k); this.w.scene.remove(c.model.root); c.model.mesh.skeleton.dispose(); if (!quiet) this.w.burst.pop(shapes.PUFF, c.x, c.y + .4, c.z, 8, ['#fff'], { size: .8, grow: 1, g: 0, speed: 1.2, up: 1, a: .7 }); }
  }
  add(key, type, data, model, quiet) {
    const seed = (data.id ?? data.n * 7 + 3) * 1.7, c = { key, type, data, model, x: data.x, z: data.z, hx: data.x, hz: data.z, y: this.w.floor(data.x, data.z), yaw: seed % 6.28, seed, phase: 0, walk: 0, wait: 1 + this.r() * 2, goal: null, joy: 0, sit: 0, peck: 0, wave: 0, drop: quiet ? 0 : 1, name: friends[type]?.name, scale: model.scale };
    this.w.scene.add(model.root); this.all.set(key, c); return c;
  }
  home(c, x, z) { c.hx = c.x = c.data.x = x; c.hz = c.z = c.data.z = z; c.goal = null; c.wait = 1.4; }
  ok(c, x, z) { const f = this.w.field, h = f.goal(x, z), deck = this.w.deckAt(x, z) > 0; if (!f.inside(x, z)) return false; if (friends[c.type]?.swim) return (h > -3 && !this.w.houseAt(x, z, .5)); return (deck || h > .28) && !this.w.houseAt(x, z, .45) && (deck || Math.abs(h - f.goal(c.x, c.z)) < 1.3); }
  errand(c) {
    const r = this.r; if (c.type === 'pal' && this.night > .4 && r() < .55) { const fires = [...this.w.things.values()].filter(e => e.p.t === 'fire' && Math.hypot(e.p.x - c.x, e.p.z - c.z) < 20); if (fires.length) { const f = fires[r() * fires.length | 0].p, a = r() * 6.28; const x = f.x + Math.cos(a) * 2.3, z = f.z + Math.sin(a) * 2.3; if (this.ok(c, x, z)) return { x, z, sit: 9 + r() * 8, face: [f.x, f.z] }; } }
    const reach = c.type === 'pal' ? 13 : c.type === 'chick' || c.type === 'hen' ? 5 : 9; for (let i = 0; i < 9; i++) { const a = r() * 6.283, d = 1.5 + r() * reach, x = c.hx + Math.cos(a) * d, z = c.hz + Math.sin(a) * d; if (this.ok(c, x, z) && this.clear(c, x, z)) return { x, z }; } return null;
  }
  clear(c, x, z) { const n = Math.ceil(Math.hypot(x - c.x, z - c.z) / .7); for (let i = 1; i <= n; i++) { const t = i / n; if (!this.ok(c, mix(c.x, x, t), mix(c.z, z, t))) return false; } return true; }
  near(x, z, reach) { let best = null, d = reach; for (const c of this.all.values()) { const q = Math.hypot(c.x - x, c.z - z); if (q < d) { d = q; best = c; } } return best; }
  pick(ray) { let best = null, far = 1e9; const o = ray.origin, d = ray.direction; for (const c of this.all.values()) { const h = (c.type === 'pal' ? .85 : .42) * c.scale, r = (c.type === 'pal' ? .62 : .55) * c.scale, x = c.x - o.x, y = c.y + h - o.y, z = c.z - o.z, t = x * d.x + y * d.y + z * d.z, q = Math.hypot(x - d.x * t, y - d.y * t, z - d.z * t); if (q < Math.max(r, t * .011) && t > 0 && t < far) { far = t; best = c; } } return best && { c: best, far }; }
  pet(c, from) { c.joy = 2.6; c.goal = null; c.wait = 2.8; if (from) c.face = Math.atan2(from.x - c.x, from.z - c.z); const pal = c.type === 'pal'; if (pal) c.wave = 2.2; this.w.burst.pop(shapes.HEART, c.x, c.y + (pal ? 1.6 : .9) * c.scale, c.z, pal ? 4 : 7, ['#ff6f8f', '#ff9db4', '#ffc2cf'], { speed: .7, up: 1.6, g: -.3, life: 1.5, size: .34, tilt: .5, spin: .6 }); }
  tick(dt, t) {
    for (const c of this.all.values()) {
      const m = c.model; if (c.held) { c.y += (this.w.floor(c.x, c.z) + 1.7 - c.y) * (1 - Math.exp(-dt * 12)); c.walk = 0; animate(m, t, { walk: .8, phase: t * 14, seed: c.seed, joy: 0 }); m.root.position.set(c.x, c.y, c.z); m.root.rotation.set(0, c.yaw + Math.sin(t * 5) * .12, Math.sin(t * 7) * .09); continue; }
      c.joy = Math.max(0, c.joy - dt); c.wave = Math.max(0, c.wave - dt); let moving = 0; const swim = friends[c.type]?.swim && this.w.floor(c.x, c.z) < -.12;
      if (c.joy <= 0 && c.drop <= 0) {
        if (c.goal) {
          const dx = c.goal.x - c.x, dz = c.goal.z - c.z, d = Math.hypot(dx, dz); if (d < .18) { const g = c.goal; c.goal = null; c.rest = g.sit || 0; if (g.face) c.face = Math.atan2(g.face[0] - c.x, g.face[1] - c.z); c.wait = g.sit || 1.2 + this.r() * 4.5; c.pecking = ['hen', 'chick', 'sheep', 'duck', 'rabbit'].includes(c.type) && this.r() < .7; }
          else { c.yaw = turn(c.yaw, Math.atan2(dx, dz), 1 - Math.exp(-dt * 6)); const v = Math.min(pace[c.type], d * 3) * (c.haste || 1), x = c.x + Math.sin(c.yaw) * v * dt, z = c.z + Math.cos(c.yaw) * v * dt; if (this.ok(c, x, z) || !this.ok(c, c.x, c.z)) { c.x = x; c.z = z; moving = 1; c.phase += v * dt * stride[c.type] / c.scale; } else { c.goal = null; c.wait = .6 + this.r(); } }
        } else { c.wait -= dt; if (c.rest) c.rest = Math.max(0, c.rest - dt); if (c.wait <= 0) { c.goal = this.errand(c); c.wait = 1.5 + this.r() * 2; c.face = null; c.haste = 1; c.pecking = false; } }
      }
      if (!moving && c.face != null) c.yaw = turn(c.yaw, c.face, 1 - Math.exp(-dt * 7));
      const k = 1 - Math.exp(-dt * 8); c.walk = mix(c.walk, moving, k); c.sit = mix(c.sit, c.rest > .3 || (c.joy > 0 && (c.type === 'cat' || c.type === 'dog')) ? 1 : 0, k * .7); c.peck = mix(c.peck, c.pecking && !moving && Math.sin(t * 1.7 + c.seed) > .1 ? .65 + .35 * Math.sin(t * 9) : 0, k);
      const floor = swim ? .02 : this.w.floor(c.x, c.z); if (c.drop > 0) { c.drop = Math.max(0, c.drop - dt * 1.9); c.y = floor + 3.4 * c.drop * c.drop; if (c.drop === 0) { c.squash = 1; this.w.burst.ring(c.x, floor, c.z, .35, ['#fff4dc'], 8); this.onLand?.(c); } } else c.y += (floor - c.y) * (1 - Math.exp(-dt * 14)); c.squash = Math.max(0, (c.squash || 0) - dt * 2.6);
      const s = c.squash ? Math.sin(c.squash * 9) * c.squash * .22 : 0; m.root.scale.set(1 + s, 1 - s, 1 + s); m.root.position.set(c.x, c.y, c.z); m.root.rotation.set(0, c.yaw, 0); if (swim && (c.rip = (c.rip || 0) - dt) < 0) { c.rip = 1.5; this.w.sea.ripple(c.x, c.z, .55); }
      animate(m, t, { walk: c.walk, phase: c.phase, seed: c.seed, sit: c.sit, joy: c.type === 'pal' ? (c.joy > 1.6 ? 1 : 0) * clamp((c.joy - 1.6) * 4) : clamp(c.joy * 2) * (c.type === 'cat' ? .6 : 1), wave: clamp(c.wave * 3), hop: c.type === 'rabbit', peck: c.peck, swim: swim ? 1 : 0, wag: c.type === 'dog' ? (c.joy > 0 ? 15 : 7) : 0 });
    }
  }
}
