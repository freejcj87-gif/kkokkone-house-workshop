// The open house: floors, walls that duck out of the way, furniture, and lamps at night.
import * as THREE from 'three';
import { Carve, built, WOOD, PLASTER, STONE, PAINT, SOFT, GLASS } from './carve.js';
import { U, clamp, mix } from './shared.js';
import { goods, make } from './goods.js';
import { papers, floors, layFloor, paperFace } from './look.js';
import { runs, side, unkey, key, has, blocks, bounds, passable, holeAt, joint, wallBoxes, T } from './plan.js';
import { spec, boxOf, lift, yawOf, baseOf, roomInfo, solids } from './layout.js';
const { PI, sin, cos, abs, min, max, hypot, round, floor } = Math;
export const HIGH = 2.7, LOW = .34, GROUND = 1.2, DECK = GROUND + .34, STEP = .04;
const cream = '#fff4e0', outer = '#f7ead0', brass = '#e0b04c', dark = '#8a5c38';
const tops = { window: [.98, 2.15], round: [1.0, 2.1], door: [0, 2.08], arch: [0, 2.08] };
export class Home {
  constructor(world) {
    this.w = world; this.root = new THREE.Group(); this.root.position.y = DECK; world.scene.add(this.root); this.segs = new Map(); this.floors = new Map(); this.items = new Map(); this.leaving = []; this.t = 0; this.see = false; this.lights = Array.from({ length: 4 }, () => { const l = new THREE.PointLight('#ffd08a', 0, 8, 1.5); this.root.add(l); return l; }); this.y = DECK; world.home = this;
  }
  add(carve) { const m = built(carve, { indoor: true }); this.root.add(m); return m; }
  drop(m) { if (!m) return; m.removeFromParent(); m.traverse(o => { o.geometry?.dispose(); if (o.material) o.material.dispose(); o.customDepthMaterial?.dispose(); }); }
  // mode: 'still' appears at once, 'live' is used while a hand is dragging, anything else builds itself.
  sync(s, mode) {
    this.s = s; const shape = Object.keys(s.cells).sort().join() + '|' + Object.keys(s.walls).sort().join() + '|' + JSON.stringify(s.holes), paint = JSON.stringify(s.cells); this.dirty = true;
    if (shape !== this.shape) { this.shape = shape; this.box = bounds(s); this.base(); this.w.pads(); }
    if (shape + paint !== this.paint) { this.paint = shape + paint; this.lay(mode); this.wall(mode); }
    this.furnish(mode); this.info = roomInfo(s); this.glow();
  }
  base() {
    const s = this.s, g = new Carve(4); for (const b of blocks(s)) { g.box(b.x, -.62, b.z, b.w + .34, .62, b.d + .34, '#b8ab99', STONE, { bevel: .04, vary: 0 }); g.box(b.x, -.10, b.z, b.w + .46, .098, b.d + .46, '#d8ccb8', STONE, { bevel: .03, vary: 0 }); }
    for (const h of s.holes) if (passable(h)) { const q = side(s, h.k, h.l, h.a); if (q === 2) continue; const m = h.a + h.n / 2, v = h.l - q * .62, [x, z] = h.k === 'h' ? [m, v] : [v, m], [w, d] = h.k === 'h' ? [h.n + .5, .8] : [.8, h.n + .5]; g.box(x, -.40, z, w, .26, d, '#cfc4b2', STONE, { bevel: .05, vary: 0 }); g.box(x, -.145, z, w * .72, .03, d * .68, '#e9785f', SOFT, { bevel: .01, vary: 0 }); }
    this.drop(this.foot); this.foot = this.add(g); this.foot.castShadow = false;
  }
  lay(mode) {
    // Each patch of twelve by twelve cells is one piece, so a change touches only the patches around it and far ones are not drawn. Boards run along z and are not cut across.
    const s = this.s, groups = {}, now = new Set(); for (const c in s.cells) { const q = unkey(c), f = s.cells[c][0]; (groups[f + '|' + floor(q[0] / 12) + (floors[f].kind === 'plank' ? '' : ',' + floor(q[1] / 12))] ||= []).push(q); } for (const n in groups) { const f = n.slice(0, n.indexOf('|')), list = groups[n].sort((a, b) => a[0] - b[0] || a[1] - b[1]), k = n + '|' + list.join(';'); now.add(k); if (this.floors.has(k)) continue; const g = new Carve(5 + f.length + list[0][0] * 7 + list[0][1] * 13 & 1023); layFloor(g, f, list); const m = this.add(g); m.castShadow = false; this.floors.set(k, m); } for (const [k, m] of [...this.floors]) if (!now.has(k)) { this.floors.delete(k); this.drop(m); } void mode;
  }
  // Stretches of wall that share the same paper on each side.
  pieces() {
    const s = this.s, out = [], paper = (x, z) => s.cells[key(x, z)]?.[1] ?? null, faces = (k, l, i) => k === 'h' ? [paper(i, l - 1), paper(i, l)] : [paper(l - 1, i), paper(l, i)]; for (const r of runs(s)) { let a = r.a, f = faces(r.k, r.l, a); for (let i = a + 1; i <= r.b; i++) { const n = i < r.b ? faces(r.k, r.l, i) : null, h = n && holeAt(s, r.k, r.l, i); if (n && (n[0] === f[0] && n[1] === f[1] && (i % 12 || r.b - r.a < 18) || h && i > h.a)) continue; out.push({ k: r.k, l: r.l, a, b: i, side: r.side, back: f[0], front: f[1], e0: a === r.a, e1: i === r.b }); a = i; f = n; } } return out;
  }
  wall(mode) {
    const s = this.s, now = new Set(), lines = new Map(); for (const [q, e] of this.segs) { const n = e.k + e.l, o = lines.get(n); if (o) o.push([q, e]); else lines.set(n, [[q, e]]); } for (const p of this.pieces()) { const holes = s.holes.filter(h => h.k === p.k && h.l === p.l && h.a >= p.a && h.a < p.b), k = JSON.stringify([p.k, p.l, p.a, p.b, p.side, p.back, p.front, p.e0, p.e1, holes.map(h => [h.t, h.a, h.n])]); now.add(k); const old = this.segs.get(k); if (old) { old.holes = holes; continue; } const twin = lines.get(p.k + p.l)?.find(([q, e]) => !now.has(q) && e.a < p.b && e.b > p.a)?.[1]; this.segs.set(k, this.raise(p, holes, twin, mode)); } for (const [k, e] of [...this.segs]) if (!now.has(k)) { this.segs.delete(k); this.drop(e.group); }
  }
  raise(p, holes, twin, mode) {
    const L = p.b - p.a, mid = (p.a + p.b) / 2, group = new THREE.Group(), flip = p.k === 'h' ? 1 : -1, U_ = i => (i - mid) * flip, ends = p.side === 2 ? .095 : T; let u0 = -L / 2, u1 = L / 2; const [ea, eb] = flip > 0 ? [p.e0, p.e1] : [p.e1, p.e0]; if (ea) u0 -= ends; if (eb) u1 += ends;
    const gaps = holes.map(h => { const [y0, y1] = tops[h.t], c = U_(h.a + h.n / 2), w = h.n - (passable(h) ? .12 : .30); return { h, c, w, y0, y1 }; }).sort((a, b) => a.c - b.c), tall = new Carve(7), low = new Carve(7), glass = new Carve(2);
    const slabs = (g, H, list) => { const piece = (a, b, y0, y1) => { if (b - a < .01 || y1 - y0 < .01) return; const w = b - a, c = (a + b) / 2; g.box(c, y0, T / 2, w, y1 - y0, T, papers[p.front]?.wall || outer, PLASTER, { bevel: 0, vary: 0 }); g.box(c, y0, -T / 2, w, y1 - y0, T, papers[p.back]?.wall || outer, PLASTER, { bevel: 0, vary: 0 }); }; let u = u0; for (const q of list) { piece(u, q.c - q.w / 2, 0, H); piece(q.c - q.w / 2, q.c + q.w / 2, 0, q.y0); piece(q.c - q.w / 2, q.c + q.w / 2, q.y1, H); u = q.c + q.w / 2; } piece(u, u1, 0, H); };
    slabs(tall, HIGH, gaps); slabs(low, LOW, gaps.filter(q => passable(q.h)).map(q => ({ ...q, y1: LOW })));
    for (const [id, ry] of [[p.front, 0], [p.back, PI]]) { const m = ry ? -1 : 1, free = (u, half, y) => !gaps.some(q => abs(u * m - q.c) < q.w / 2 + half + .04 && (y < 0 || y > q.y0 - .12 && y < q.y1 + .12)); tall.at(0, 0, 0, ry, () => { if (id) { const q0 = ry ? eb : ea, q1 = ry ? ea : eb, end = p.side === 2 ? ends + T : ends * 2; paperFace(tall, id, (ry ? -u1 : u0) + (q0 ? end : 0), (ry ? -u0 : u1) - (q1 ? end : 0), HIGH, T, free); } else { const n = max(1, round(L / 1.0)); for (let i = 0; i <= n; i++) { const u = u0 + .06 + i * (u1 - u0 - .12) / n; if (free(ry ? -u : u, .06, -1)) tall.box(ry ? -u : u, 0, T + .015, .10, HIGH, .04, '#e4c9a0', WOOD, { bevel: .01, vary: .02 }); } } }); }
    let v = u0; const cap = (g, H, a, b) => { if (b - a > .02) g.box((a + b) / 2, H, 0, b - a + .02, .09, .30, cream, WOOD, { bevel: .02, vary: 0 }); }; cap(tall, HIGH, u0, u1); for (const q of [...gaps.filter(q => passable(q.h)), { c: u1, w: 0 }]) { cap(low, LOW, v, q.c - q.w / 2); v = q.c + q.w / 2; }
    for (const q of gaps) this.opening(tall, glass, q, p); const A = this.shell(tall, group), B = this.shell(low, group); if (glass.p.length) { const m = built(glass, { indoor: true }); m.castShadow = false; m.material.transparent = true; m.material.opacity = .34; m.material.depthWrite = false; A.add(m); A.pane = m; }
    group.position.set(...(p.k === 'h' ? [mid, 0, p.l] : [p.l, 0, mid])); group.rotation.y = p.k === 'h' ? 0 : PI / 2; this.root.add(group); const e = { ...p, holes, group, tall: A, low: B, up: twin ? twin.up : 1, goal: twin ? twin.goal : 1, t: mode === 'still' || mode === 'live' ? 1 : twin ? .80 : .2 }; this.pose(e); return e;
  }
  shell(g, group) { const m = built(g, { indoor: true }); group.add(m); return m; }
  opening(g, pane, { h, c, w, y0: a, y1: b }, p) {
    const f = cream, H = b - a, into = p.side === -1 ? -1 : 1, curtain = papers[into > 0 ? p.front : p.back]?.curtain || '#f2b84a'; if (h.t === 'round') { const r = min(w, H) / 2; g.at(c, a + H / 2, 0, 0, () => { g.lathe(0, 0, 0, [[r - .05, .15], [r + .07, .15], [r + .07, -.15], [r - .05, -.15], [r - .05, .15]], f, WOOD, { seg: 28, rx: PI / 2, vary: 0 }); }); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const pts = [[x * w / 2, y * H / 2]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI / 2, [k, n] = x * y > 0 ? [cos(q), sin(q)] : [sin(q), cos(q)]; pts.push([x * k * r, y * n * r]); } if (w / 2 > r) pts.splice(1, 0); g.slab(c, a + H / 2, 0, pts, T, papers[p.front]?.wall || outer, PLASTER, { vary: 0 }); g.at(c, a + H / 2, 0, PI, () => g.slab(0, 0, 0, pts.map(([q, t]) => [-q, t]).reverse(), T, papers[p.back]?.wall || outer, PLASTER, { vary: 0 })); } g.box(c, a, 0, .045, H, .06, f, WOOD); g.box(c, a + H / 2 - .02, 0, w, .045, .06, f, WOOD); pane.at(c, a + H / 2, 0, 0, () => pane.lathe(0, 0, 0, [[r, .01], [.001, .011]], '#cfeaf5', GLASS, { seg: 28, rx: PI / 2, vary: 0 })); return; }
    if (passable(h)) { for (const s of [-1, 1]) g.box(c + s * (w / 2 + .01), 0, 0, .11, b, .30, f, WOOD, { bevel: .02 }); g.box(c, b - .02, 0, w + .22, .12, .32, f, WOOD, { bevel: .03 }); if (h.t === 'door') { const col = p.side === 2 ? '#f3dcae' : '#4a8a7c'; g.at(c - w / 2 + .05, .03, into * .12, into > 0 ? -1.75 : 1.75, () => { g.box(w / 2 - .05, 0, 0, w - .10, b - .08, .07, col, PAINT, { bevel: .02, vary: 0 }); g.box(w / 2 - .05, .22, 0, w * .56, .62, .09, col, PAINT, { bevel: .02 }); g.box(w / 2 - .05, 1.12, 0, w * .5, .52, .09, '#ffe9b0', PAINT, { bevel: .02, vary: 0 }); g.ball(w - .2, .98, 0, .05, .05, .09, brass, PAINT); }); } return; }
    for (const s of [-1, 1]) g.box(c + s * w / 2, a, 0, .08, H, .26, f, WOOD, { bevel: .015 }); g.box(c, b - .04, 0, w + .1, .09, .27, f, WOOD, { bevel: .015 }); g.box(c, a - .05, into * .06, w + .22, .08, .40, f, WOOD, { bevel: .02 }); for (let i = 1; i < max(2, h.n * 2); i++) g.box(c - w / 2 + i * w / max(2, h.n * 2), a, 0, .045, H, .06, f, WOOD); g.box(c, a + H * .55, 0, w, .045, .06, f, WOOD); pane.box(c, a, 0, w, H, .02, '#cfeaf5', GLASS, { bevel: 0, vary: 0 });
    for (const into of p.side === 2 ? [] : [p.side]) { g.rod([c - w / 2 - .20, b + .12, into * .22], [c + w / 2 + .20, b + .12, into * .22], .025, brass, PAINT); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) g.lathe(c + s * (w / 2 + .11 - i * .085), a - .18, into * .20, [[.065, 0], [.05, H * .5], [.045, H + .28]], curtain, SOFT, { seg: 7, vary: .02 }); }
  }
  // Walls between the camera and the rooms fold down to knee height, or turn to glass while openings are being cut.
  pose(e) { const k = e.up, high = k > .02; e.tall.visible = high; e.low.visible = !high; e.tall.scale.y = high ? max(LOW / HIGH, mix(LOW / HIGH, 1, k)) : 1; for (const m of [e.tall, e.low]) m.uniforms.uBuild.value = e.t; if (e.tall.pane) e.tall.pane.uniforms.uBuild.value = e.t; }
  duck(yaw, dt) {
    const cx = sin(yaw), cz = cos(yaw), k = dt ? 1 - Math.exp(-dt * 10) : 1; for (const e of this.segs.values()) {
      const d = e.k === 'h' ? cz : cx, face = e.side === 2 ? abs(d) - .56 : -e.side * d - .12, slack = e.goal ? .06 : -.06, down = face > slack; e.goal = down ? 0 : 1; const show = down && this.see ? 1 : e.goal, was = e.up; e.up = abs(show - e.up) < .015 ? show : mix(e.up, show, k); const veil = down && this.see; if (veil !== !!e.veil) { e.veil = veil; for (const m of [e.tall]) { m.material.transparent = veil; m.material.opacity = veil ? .30 : 1; m.material.depthWrite = !veil; m.castShadow = !veil; m.renderOrder = veil ? 6 : 0; m.material.needsUpdate = true; } } if (e.t < 1) e.t = min(1, e.t + (dt || 1) / .8); if (was !== e.up || e.t < 1 || !e.set) { this.pose(e); e.set = e.t >= 1; }
    }
  }
  standing(r, way, i) { for (const e of this.segs.values()) if (e.k === r.k && e.l === r.l && (i === undefined ? e.a < r.b && e.b > r.a : i >= e.a && i < e.b)) return e.goal === 1; return false; }
  behind(it) { const v = it.q % 2, l = round((v ? it.x : it.z) - [1, 1, -1, -1][it.q] * .16), i = floor(v ? it.z : it.x); for (const e of this.segs.values()) if (e.k === (v ? 'v' : 'h') && e.l === l && i >= e.a && i < e.b) return e; return null; }
  furnish(mode) {
    const s = this.s, keep = new Set(); for (const it of s.items) {
      keep.add(it.id); const k = [it.t, it.v, it.n, it.c].join('|'), old = this.items.get(it.id), y = lift(s, it) + STEP; if (old && old.key === k) { old.it = it; old.to = { x: it.x, y, z: it.z, r: yawOf(it) }; if (mode === 'still') old.at = { ...old.to }; continue; }
      const mesh = this.add(make(it.t, it.v, it.n, it.c, it.id * 3 + 5)), to = { x: it.x, y, z: it.z, r: yawOf(it) }; const e = { it, key: k, mesh, to, at: old ? { ...old.at } : { ...to }, t: mode === 'still' ? 1 : old ? .86 : .0, chosen: old?.chosen, pop: 0, seat: old?.seat }; if (old) this.drop(old.mesh); else if (mode !== 'still') e.fresh = true; mesh.uniforms.uBuild.value = e.t; mesh.position.set(e.at.x, e.at.y, e.at.z); mesh.rotation.y = e.at.r; this.items.set(it.id, e);
    } for (const [id, e] of [...this.items]) if (!keep.has(id)) { this.items.delete(id); if (mode === 'still') this.drop(e.mesh); else { this.leaving.push({ mesh: e.mesh, t: 1 }); const { x, y, z } = e.mesh.position; this.w.burst.pop(2, x, y + DECK + .5, z, 10, ['#fff4df', '#e9d9bd'], { size: .7, grow: 1.1, speed: 1.6, up: 1.2, g: 0, a: .7 }); } }
  }
  // Four lamps are shared out: real lights first, then rooms that are still dark. In a large house they go to the ones nearest to the eye.
  glow() {
    const s = this.s, list = []; for (const it of s.items) { const L = goods[it.t].light; if (L) { const r = yawOf(it); list.push([it.x + sin(r) * L.z, lift(s, it) + L.y, it.z + cos(r) * L.z, L.c, L.i, L.d]); } } const lit = list.map(l => [l[0], l[2]]); for (const q of this.info.slice().sort((a, b) => b.cells.length - a.cells.length)) if (!lit.some(([x, z]) => q.cells.some(c => c[0] === floor(x) && c[1] === floor(z)))) list.push([q.x, 2.35, q.z, '#ffdca0', 19, 10]);
    list.sort((a, b) => b[4] - a[4]); this.lamps = list; this.share(); const puffs = []; for (const it of s.items) { const f = goods[it.t].fire; if (f) { const r = yawOf(it); puffs.push([3, it.x + sin(r) * f[2], DECK + f[1] + .1, it.z + cos(r) * f[2]]); } } this.puffs = puffs;
  }
  share() {
    const list = this.lamps || [], v = this.w.view, n = this.lights.length, pick = list.length <= n ? list : list.map(q => [q, hypot(q[0] - v.x, q[2] - v.z) - (this.lights.some(l => l.lamp === q) ? 2 : 0)]).sort((a, b) => a[1] - b[1]).slice(0, n).map(q => q[0]), free = this.lights.filter(l => !pick.includes(l.lamp)), due = pick.filter(q => !this.lights.some(l => l.lamp === q));
    for (const l of this.lights) if (!list.includes(l.lamp)) l.lamp = null; for (const l of free) { const q = l.lamp = due.shift() || null; l.full = q ? q[4] : 0; if (q) { if (list.length > n) l.intensity = 0; l.position.set(q[0], q[1], q[2]); l.color.set(q[3]); l.distance = q[5]; } }
  }
  // ---- queries
  has(x, z) { return !!this.s && has(this.s, floor(x), floor(z)); }
  over(x, z, grow = 0) { if (!this.box) return false; const b = this.box; if (x < b.x0 - grow || x > b.x1 + grow || z < b.z0 - grow || z > b.z1 + grow) return false; if (this.has(x, z)) return true; if (!grow) return false; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1], [.7, .7], [-.7, .7], [.7, -.7], [-.7, -.7]]) if (this.has(x + a * grow, z + c * grow)) return true; return false; }
  floorAt(x, z) { if (this.has(x, z)) return DECK + STEP; for (const h of this.s?.holes || []) if (passable(h)) { const q = side(this.s, h.k, h.l, h.a); if (q === 2) continue; const u = h.k === 'h' ? x : z, v = (h.k === 'h' ? z : x) - h.l; if (u > h.a - .25 && u < h.a + h.n + .25 && -v * q > 0 && -v * q < 1.02) return DECK - .13; } return -9; }
  barriers() { // boxes a walker cannot enter
    if (!this.dirty && this.stops) return this.stops; this.dirty = false; const s = this.s, out = []; for (const r of runs(s)) { let a = r.a - T; const add = b => { if (b - a > .02) out.push(r.k === 'h' ? [a, b, r.l - T, r.l + T] : [r.l - T, r.l + T, a, b]); }; for (const h of s.holes.filter(h => passable(h) && h.k === r.k && h.l === r.l && h.a >= r.a && h.a < r.b).sort((p, q) => p.a - q.a)) { add(h.a + .05); a = h.a + h.n - .05; } add(r.b + T); } this.stops = [...out, ...solids(s)]; this.nearby = new Map(); return this.stops;
  }
  // Barriers within reach of a square of four by four cells.
  around(x, z) { const all = this.barriers(), i = floor(x / 4), j = floor(z / 4), k = i + ',' + j; let q = this.nearby.get(k); if (!q) this.nearby.set(k, q = all.filter(s => s[0] < i * 4 + 5.5 && s[1] > i * 4 - 1.5 && s[2] < j * 4 + 5.5 && s[3] > j * 4 - 1.5)); return q; }
  push(x, z, r = .3) { for (let n = 0; n < 2; n++) for (const [a, b, c, d] of this.around(x, z)) { const px = clamp(x, a, b), pz = clamp(z, c, d), dx = x - px, dz = z - pz, l = hypot(dx, dz); if (l >= r) continue; if (l > .0001) { x = px + dx / l * r; z = pz + dz / l * r; } else { const m = [x - a, b - x, z - c, d - z], i = m.indexOf(min(...m)); if (i === 0) x = a - r; else if (i === 1) x = b + r; else if (i === 2) z = c - r; else z = d + r; } } return [x, z]; }
  // The first thing a finger touches: furniture, an upright wall, or the floor.
  hit(ray, want = {}) {
    const o = ray.origin, d = ray.direction, s = this.s; let best = null; const take = (t, h) => { if (t > 0 && (!best || t < best.t)) best = { t, ...h }; }, at = t => [o.x + d.x * t, o.y + d.y * t - DECK, o.z + d.z * t];
    if (want.items !== false) for (const e of this.items.values()) { const it = e.it, p = goods[it.t]; if (it.id === want.skip || !e.mesh.visible) continue; const [x0, x1, z0, z1] = boxOf(it), h = p.size(it.n)[2], y0 = DECK + e.to.y, g = p.place === 'top' || p.place === 'hang' ? .06 : 0, lo = [x0 - g, y0, z0 - g], hi = [x1 + g, y0 + (p.place === 'lay' ? .06 : h), z1 + g]; let a = 0, b = 1e9; for (let i = 0; i < 3; i++) { const c = 'xyz'[i], v = d[c] || 1e-9, p0 = (lo[i] - o[c]) / v, p1 = (hi[i] - o[c]) / v; a = max(a, min(p0, p1)); b = min(b, max(p0, p1)); } if (a < b) take(a - (p.place === 'lay' ? -.02 : .01), { kind: 'item', it, e }); }
    if (want.walls !== false) for (const e of this.segs.values()) { const up = e.goal || this.see, H = up ? HIGH : LOW + .1, v = e.k === 'h' ? 'z' : 'x', u = e.k === 'h' ? 'x' : 'z'; if (abs(d[v]) < 1e-5) continue; const way = d[v] < 0 ? 1 : -1, t = (e.l + way * T - o[v]) / d[v]; if (t <= 0) continue; const p = at(t), q = u === 'x' ? p[0] : p[2]; if (p[1] < 0 || p[1] > H || q < e.a - .1 || q > e.b + .1) continue; const i = clamp(floor(q), e.a, e.b - 1), h = holeAt(s, e.k, e.l, i); if (h && passable(h) && !want.holes && p[1] < 2) continue; take(t, { kind: 'wall', e, k: e.k, l: e.l, i, u: q, y: p[1], way, hole: h, paper: way > 0 ? e.front : e.back, x: p[0], z: p[2], cell: e.k === 'h' ? [i, way > 0 ? e.l : e.l - 1] : [way > 0 ? e.l : e.l - 1, i] }); }
    if (d.y < -.001) { const t = (DECK + STEP - o.y) / d.y, p = at(t); if (want.floor !== false && this.has(p[0], p[2])) take(t, { kind: 'floor', x: p[0], z: p[2], cell: [floor(p[0]), floor(p[2])] }); } if (best) { const p = at(best.t); best.x ??= p[0]; best.z ??= p[2]; } return best;
  }
  flat(ray, y = DECK + STEP) { const d = ray.direction, o = ray.origin; if (d.y > -.01) return null; const t = (y - o.y) / d.y; return { x: o.x + d.x * t, z: o.z + d.z * t, t }; }
  bounce(id) { const e = this.items.get(id); if (e) e.pop = 1; }
  tick(dt) {
    this.t += dt; const k = 1 - Math.exp(-dt * 13), night = U.uNight.value; if (night > .1 && this.lamps?.length > this.lights.length && (this.shared = (this.shared || 0) - dt) < 0) { this.shared = .4; this.share(); } for (const e of this.items.values()) {
      const m = e.mesh, u = m.uniforms, a = e.at, b = e.to; if (e.t < 1) { const was = e.t; e.t = min(1, e.t + dt / .75); u.uBuild.value = e.t; if (e.fresh && was < .95 && e.t >= .95) { e.fresh = false; this.onPlaced?.(e); } } a.x = mix(a.x, b.x, k); a.z = mix(a.z, b.z, k); a.y = mix(a.y, b.y + (e.held ? .34 : 0), k); a.r += Math.atan2(sin(b.r - a.r), cos(b.r - a.r)) * k; e.pop = max(0, e.pop - dt * 2.4); const q = sin(e.pop * 9) * e.pop * .12; m.scale.set(1 + q, 1 - q, 1 + q); m.position.set(a.x, a.y, a.z); m.rotation.set(e.held ? sin(this.t * 5) * .02 : 0, a.r, e.held ? sin(this.t * 6.3) * .02 : 0); u.uLamp.value = clamp((night - .3) / .1); u.uChosen.value += ((e.chosen ? 1 : 0) - u.uChosen.value) * k; if (spec(e.it).place === 'hang' && !e.held) { const w = this.behind(e.it); m.visible = !w || w.up > .85 && !w.veil; } else m.visible = true;
    } this.leaving = this.leaving.filter(e => { e.t -= dt * 2.6; e.mesh.uniforms.uBuild.value = max(0, e.t); if (e.t <= 0) this.drop(e.mesh); return e.t > 0; });
    for (const l of this.lights) { const flick = 1 + .05 * sin(this.t * 9 + l.position.x) + .03 * sin(this.t * 15.7); l.intensity += (l.full * clamp((night - .12) * 1.5) * flick - l.intensity) * k; }
  }
}
export { baseOf, wallBoxes, joint };
