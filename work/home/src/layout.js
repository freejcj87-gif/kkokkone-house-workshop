// Where each piece of furniture may stand, and what stands on what.
import { goods } from './goods.js';
import { box, fits, settle, nearby, toWall, runs, rooms, unkey, T, LIMIT } from './plan.js';
const { abs, min, max, hypot, round, PI, sin, cos } = Math;
export const spec = it => goods[it.t], boxOf = it => box(it, goods[it.t].size(it.n)), yawOf = it => it.q * PI / 2;
export const local = (it, u, v) => { const c = cos(it.q * PI / 2), s = sin(it.q * PI / 2); return [it.x + u * c + v * s, it.z - u * s + v * c]; };
const decks = { table: n => [0, 0, .7 + n * .55, .98], kitchen: n => [-.43, 0, n * .82, .6], desk: n => [0, -.28, .7 + n * .3, .58], piano: () => [0, -.42, 1.5, .42], hearth: () => [0, -.16, 1.9, .6] };
export function deckOf(it) { const d = decks[it.t]; if (!d) return null; const [u, v, w, e] = d(it.n), [x, z] = local(it, u, v), [a, b] = it.q % 2 ? [e, w] : [w, e]; return { y: goods[it.t].top, x0: x - a / 2, x1: x + a / 2, z0: z - b / 2, z1: z + b / 2 }; }
export function baseOf(s, it, x = it.x, z = it.z) { if (goods[it.t].place !== 'top') return null; for (const o of s.items) { if (!decks[o.t] || o === it || o.id === it.id || abs(o.x - x) > 4 || abs(o.z - z) > 4) continue; const d = deckOf(o); if (x > d.x0 && x < d.x1 && z > d.z0 && z < d.z1) return { o, y: d.y, d }; } return null; }
export const riders = (s, it) => decks[it.t] ? s.items.filter(o => baseOf(s, o)?.o.id === it.id) : [];
export const lift = (s, it) => { const p = goods[it.t]; return p.place === 'hang' ? p.y : baseOf(s, it)?.y ?? 0; };
export const solids = (s, skip = new Set()) => s.items.filter(o => !skip.has(o.id) && !['lay', 'hang'].includes(goods[o.t].place) && !baseOf(s, o)).map(boxOf);
// Pictures and clocks look for a clear stretch of wall.
export function hang(s, it, ok = () => true, reach = 9) {
  const [w, d] = goods[it.t].size(it.n), taken = s.items.filter(o => o.id !== it.id && goods[o.t].place === 'hang').map(o => [boxOf(o), goods[o.t]]); let best = null;
  for (const r of runs(s)) for (const way of [1, -1]) {
    if (r.side !== 2 && r.side !== way || !ok(r, way)) continue; const h = r.k === 'h', u = h ? it.x : it.z, v = h ? it.z : it.x, at = r.l + way * (T + d / 2 + .012), a = r.a + T + w / 2 + .02, b = r.b - T - w / 2 - .02; if (b < a || abs(at - v) * .8 > (best ? min(reach, best.cost) : reach)) continue; const holes = s.holes.filter(o => o.k === r.k && o.l === r.l).map(o => [o.a - .14, o.a + o.n + .14]);
    for (let n = 0; n <= 60; n++) for (const g of n ? [-1, 1] : [1]) { const p = min(b, max(a, round(u * 10) / 10 + g * n * .1)), cost = hypot(p - u, (at - v) * .8); if (cost > reach || best && cost >= best.cost || holes.some(q => p + w / 2 > q[0] && p - w / 2 < q[1])) continue; const o = { ...it, q: h ? (way > 0 ? 0 : 2) : (way > 0 ? 1 : 3), x: h ? p : at, z: h ? at : p }, m = boxOf(o); if (taken.some(([t]) => m[0] < t[1] + .06 && m[1] > t[0] - .06 && m[2] < t[3] + .06 && m[3] > t[2] - .06)) continue; best = { cost, x: o.x, z: o.z, q: o.q }; }
  } return best;
}
// Find a home for one piece near where the hand let go. Returns the spot, or null when nothing fits.
export function place(s, it, o) { const at = spotFor(s, it, o); return at && { x: at.x, z: at.z, q: at.q }; }
function spotFor(s, it, o = {}) {
  const p = goods[it.t], skip = new Set([it.id, ...riders(s, it).map(r => r.id)]); if (p.place === 'hang') return hang(s, it, o.wall); if (p.place === 'top') { const b = baseOf(s, it); if (b) { const m = .14, x = min(b.d.x1 - m, max(b.d.x0 + m, it.x)), z = min(b.d.z1 - m, max(b.d.z0 + m, it.z)); return { x, z, q: it.q }; } }
  const others = solids(s, skip); if (p.place === 'free' && o.fresh && !['table', 'tent', 'tub'].includes(it.t)) { const w = toWall(s, it, p, others, 1.4); if (w) return w; } return settle(s, it, p, others);
}
export function shrinkToFit(s, it, o) { const n0 = it.n, lo = goods[it.t].n[0]; for (; ; it.n--) { const at = place(s, it, o); if (at) return at; if (it.n <= lo) { it.n = n0; return null; } } }
export function moveTo(s, it, at) { const on = riders(s, it), dq = at.q - it.q, c = cos(dq * PI / 2), n = sin(dq * PI / 2); for (const r of on) { const x = r.x - it.x, z = r.z - it.z; r.x = at.x + x * c + z * n; r.z = at.z - x * n + z * c; r.q = (r.q + dq + 4) % 4; } it.x = at.x; it.z = at.z; it.q = at.q; }
// After walls move, everything is checked again and nudged back indoors. Returns what had to be put away.
export function tidy(s, o) {
  const gone = [], order = s.items.slice().sort((a, b) => { const k = i => { const p = goods[i.t], [w, d] = p.size(i.n); return p.place === 'top' ? -1 : p.place === 'hang' ? -2 : w * d; }; return k(b) - k(a); }), done = [], keep = { ...s, items: done };
  const carried = new Map(s.items.map(i => [i.id, riders(s, i).map(r => [r, r.x - i.x, r.z - i.z])])), cache = {}, set = []; const add = it => { done.push(it); if (!['lay', 'hang'].includes(goods[it.t].place) && !baseOf(keep, it)) set.push(boxOf(it)); }; for (const it of order) {
    const p = goods[it.t], good = p.place === 'hang' ? !!(hang(keep, it, () => true, .12)) : baseOf(keep, it) || fits(keep, it, p, p.place === 'lay' ? [] : set, cache); if (good) { add(it); continue; } const n = it.n, at = shrinkToFit(keep, it, o); if (!at) { it.n = n; gone.push(it); continue; } const [ox, oz, oq] = [it.x, it.z, it.q]; Object.assign(it, { x: at.x, z: at.z, q: at.q }); if (p.place !== 'hang') for (const [r, dx, dz] of carried.get(it.id)) { const t = (at.q - oq) * PI / 2; r.x = it.x + dx * cos(t) + dz * sin(t); r.z = it.z - dx * sin(t) + dz * cos(t); } void ox; void oz; add(it);
  } if (gone.length) { const out = new Set(gone.map(g => g.id)); s.items = s.items.filter(i => !out.has(i.id)); } return gone;
}
// The furniture names the room.
export const roomKinds = { live: '거실', bed: '침실', cook: '부엌', bath: '욕실', play: '놀이방', read: '책방' };
export function roomInfo(s) { const R = rooms(s), use = R.list.map(() => ({})); for (const it of s.items) { const p = goods[it.t], n = p.room && use[R.at(it.x, it.z)]; if (n) { const [w, d] = p.size(it.n); n[p.room] = (n[p.room] || 0) + w * d; } } return R.list.map((cells, i) => { const n = use[i], top = Object.entries(n).sort((a, b) => b[1] - a[1])[0]; let x = 0, z = 0; for (const c of cells) { x += c[0] + .5; z += c[1] + .5; } x /= cells.length; z /= cells.length; const near = cells.reduce((b, c) => hypot(c[0] + .5 - x, c[1] + .5 - z) < hypot(b[0] + .5 - x, b[1] + .5 - z) ? c : b); return { i, cells, kind: top?.[0], name: top ? roomKinds[top[0]] : '빈방', x: near[0] + .5, z: near[1] + .5 }; }); }
export { nearby, unkey, abs, LIMIT };
