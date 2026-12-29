// The floor plan. Pure data and rules, no drawing: cells, walls between them, and openings in the walls.
// A cell "x,z" covers [x,x+1] by [z,z+1]. Edge ('h',l,i) runs along x at z=l; edge ('v',l,i) runs along z at x=l.
export const LIMIT = { x0: -11, x1: 11, z0: -8, z1: 8 }, T = .10;
export const key = (x, z) => x + ',' + z, unkey = k => k.split(',').map(Number), edge = (k, l, i) => k + l + ',' + i;
const { abs, min, max, round, hypot } = Math;
export const has = (s, x, z) => s.cells[key(x, z)] !== undefined;
export const beside = (k, l, i) => k === 'h' ? [[i, l - 1], [i, l]] : [[l - 1, i], [l, i]];
export const within = (x, z) => x >= LIMIT.x0 && x < LIMIT.x1 && z >= LIMIT.z0 && z < LIMIT.z1;
// 1: indoors on the + side only. -1: indoors on the - side only. 2: a wall between two rooms. 0: nothing.
export function side(s, k, l, i) { const [a, b] = beside(k, l, i), A = has(s, ...a), B = has(s, ...b); return A !== B ? (B ? 1 : -1) : A && s.walls[edge(k, l, i)] ? 2 : 0; }
export function bounds(s) { let x0 = 99, x1 = -99, z0 = 99, z1 = -99; for (const c in s.cells) { const [x, z] = unkey(c); x0 = min(x0, x); x1 = max(x1, x + 1); z0 = min(z0, z); z1 = max(z1, z + 1); } return { x0, x1, z0, z1, x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0 }; }

// Straight stretches of wall with the same rooms on the same side.
export function runs(s) {
  const B = bounds(s), out = []; for (const [k, l0, l1, i0, i1] of [['h', B.z0, B.z1, B.x0, B.x1], ['v', B.x0, B.x1, B.z0, B.z1]]) for (let l = l0; l <= l1; l++) { let r = null; for (let i = i0; i <= i1; i++) { const q = i < i1 ? side(s, k, l, i) : 0; if (r && q !== r.side) { r.b = i; out.push(r); r = null; } if (q && !r) r = { k, l, a: i, side: q }; } }
  return out;
}
export function rooms(s) {
  const of = {}, list = []; for (const c in s.cells) { if (of[c] !== undefined) continue; const n = list.length, cells = [], todo = [unkey(c)]; of[c] = n; while (todo.length) { const [x, z] = todo.pop(); cells.push([x, z]); for (const [u, v, k, l, i] of [[x, z - 1, 'h', z, x], [x, z + 1, 'h', z + 1, x], [x - 1, z, 'v', x, z], [x + 1, z, 'v', x + 1, z]]) { const q = key(u, v); if (s.cells[q] === undefined || of[q] !== undefined || s.walls[edge(k, l, i)]) continue; of[q] = n; todo.push([u, v]); } } list.push(cells); }
  return { of, list, at: (x, z) => of[key(Math.floor(x), Math.floor(z))] };
}
export const holeAt = (s, k, l, i) => s.holes.find(h => h.k === k && h.l === l && i >= h.a && i < h.a + h.n);
// An inside wall that meets this wall at i. No opening may span it.
export const joint = (s, k, l, i) => { const o = k === 'h' ? 'v' : 'h'; return side(s, o, i, l - 1) === 2 || side(s, o, i, l) === 2; };
export const passable = h => h && (h.t === 'door' || h.t === 'arch');

// The stretch of outside wall a child has hold of: as wide as the room behind it.
export function grab(s, x, z, reach = 3) {
  let best = null; for (const r of runs(s)) { if (r.side === 2) continue; const u = r.k === 'h' ? x : z, v = r.k === 'h' ? z : x, off = max(r.a - u, u - r.b, 0), d = hypot(off * 1.4, v - r.l); if (d < (best?.d ?? reach)) best = { d, r, i: min(r.b - 1, max(r.a, Math.floor(u))) }; }
  if (!best) return null; const { r, i } = best, R = rooms(s), inner = j => { const [p, q] = beside(r.k, r.l, j); return R.of[key(...(r.side === 1 ? q : p))]; }, me = inner(i); let a = i, b = i + 1; while (a > r.a && inner(a - 1) === me) a--; while (b < r.b && inner(b) === me) b++; return { k: r.k, l: r.l, a, b, side: r.side, out: -r.side, room: me };
}
const cellOf = (g, i, d) => { const v = g.side === 1 ? g.l - 1 - d : g.l + d; return g.k === 'h' ? [i, v] : [v, i]; }; // d >= 0 is outside, d < 0 indoors
export function room4(s, g) { let n = 0; for (; n < 12; n++) { let ok = false; for (let i = g.a; i < g.b; i++) { const c = cellOf(g, i, n); if (!within(...c)) return n; if (has(s, ...c)) return n; ok = true; } if (!ok) return n; } return n; }
export function depthOf(s, g) { let n = 0; for (; n < 20; n++) for (let i = g.a; i < g.b; i++) if (!has(s, ...cellOf(g, i, -1 - n))) return n; return n; }

// Pull a wall outwards. With a theme the new cells become a room of their own.
export function extend(s, g, n, theme) {
  const fresh = []; for (let d = 0; d < n; d++) for (let i = g.a; i < g.b; i++) { const c = cellOf(g, i, d); if (!within(...c) || has(s, ...c)) continue; const near = s.cells[key(...cellOf(g, i, -1))] || ['oak', 'mint']; s.cells[key(...c)] = theme ? [theme.floor, theme.paper] : near.slice(); fresh.push(key(...c)); }
  if (!fresh.length) return fresh; const moved = s.holes.filter(h => h.k === g.k && h.l === g.l && h.a >= g.a && h.a + h.n <= g.b); for (const h of moved) h.l += g.out * n;
  if (theme) { const mine = new Set(fresh); for (const c of fresh) { const [x, z] = unkey(c); for (const [u, v, e] of [[x, z - 1, edge('h', z, x)], [x, z + 1, edge('h', z + 1, x)], [x - 1, z, edge('v', x, z)], [x + 1, z, edge('v', x + 1, z)]]) if (has(s, u, v) && !mine.has(key(u, v))) s.walls[e] = 1; } s.holes.push({ id: s.seq++, t: 'arch', k: g.k, l: g.l, a: Math.floor((g.a + g.b - 1) / 2), n: 1 }); if (!moved.length && g.b - g.a > 1) { const w = min(2, g.b - g.a); s.holes.push({ id: s.seq++, t: 'window', k: g.k, l: g.l + g.out * n, a: Math.floor((g.a + g.b - w) / 2), n: w }); } }
  prune(s); return fresh;
}
export function shrink(s, g, n) {
  n = min(n, depthOf(s, g) - 2); if (n < 1) return 0; const R = rooms(s); for (let d = 0; d < n; d++) for (let i = g.a; i < g.b; i++) if (R.of[key(...cellOf(g, i, -1 - d))] !== g.room) return shrink(s, g, d);
  for (const h of s.holes) if (h.k === g.k && h.l === g.l && h.a >= g.a && h.a + h.n <= g.b) h.l -= g.out * n; for (let d = 0; d < n; d++) for (let i = g.a; i < g.b; i++) delete s.cells[key(...cellOf(g, i, -1 - d))]; prune(s); return n;
}
// Draw a wall. A line that nearly touches the next wall is carried through to it.
export function divide(s, k, l, a, b) {
  if (a > b) [a, b] = [b, a]; const free = i => { const [p, q] = beside(k, l, i); return has(s, ...p) && has(s, ...q); }, stop = i => { const o = k === 'h' ? 'v' : 'h'; return side(s, o, i, l - 1) || side(s, o, i, l); }; for (const way of [-1, 1]) for (let n = 0, i = way < 0 ? a : b; n < 3 && !stop(i) && free(way < 0 ? i - 1 : i); n++, i += way) { let e = i + way; if (stop(e) || !free(way < 0 ? e - 1 : e)) { if (way < 0) a = e; else b = e; break; } }
  const before = rooms(s).list.length, added = []; for (let i = a; i < b; i++) if (free(i) && !s.walls[edge(k, l, i)]) { s.walls[edge(k, l, i)] = 1; added.push(i); } const split = rooms(s).list.length > before;
  if (split) { const mid = added.slice().sort((p, q) => abs(p - (a + b - 1) / 2) - abs(q - (a + b - 1) / 2))[0]; s.holes.push({ id: s.seq++, t: 'arch', k, l, a: mid, n: 1 }); } prune(s); return { added, split, a, b };
}
// Rub out the piece of inside wall between two corners.
export function unwall(s, k, l, i) {
  if (side(s, k, l, i) !== 2) return []; const o = k === 'h' ? 'v' : 'h', corner = j => side(s, o, j, l - 1) || side(s, o, j, l), gone = []; let a = i, b = i + 1; while (!corner(a) && side(s, k, l, a - 1) === 2) a--; while (!corner(b) && side(s, k, l, b) === 2) b++; for (let j = a; j < b; j++) { delete s.walls[edge(k, l, j)]; gone.push(j); } prune(s); return gone;
}
export function openHole(s, t, k, l, a, n, skip) {
  const free = (p, m) => { const q = side(s, k, l, p); if (!q) return false; for (let i = p; i < p + m; i++) if (side(s, k, l, i) !== q || i > p && joint(s, k, l, i) || holeAt(s, k, l, i) && holeAt(s, k, l, i).id !== skip) return false; return true; }; for (let m = n; m > 0; m--) for (const d of [0, -1, 1, -2, 2]) if (free(a + d, m)) { const h = { id: skip ?? s.seq++, t, k, l, a: a + d, n: m }; s.holes = s.holes.filter(q => q.id !== skip); s.holes.push(h); return h; } return null;
}
// Nothing may be left hanging in the air, and every home keeps a front door.
export function prune(s) {
  for (const w in s.walls) { const k = w[0], [l, i] = unkey(w.slice(1)); if (side(s, k, l, i) !== 2) delete s.walls[w]; } const used = new Set(); for (const h of s.holes) for (let i = h.a + 1; i < h.a + h.n; i++) if (joint(s, h.k, h.l, i)) { const left = i - h.a, right = h.a + h.n - i; if (right > left) h.a = i; h.n = max(left, right); i = h.a; }
  s.holes = s.holes.filter(h => { const q = side(s, h.k, h.l, h.a); if (!q) return false; for (let i = h.a; i < h.a + h.n; i++) { const e = edge(h.k, h.l, i); if (side(s, h.k, h.l, i) !== q || used.has(e)) return false; } for (let i = h.a; i < h.a + h.n; i++) used.add(edge(h.k, h.l, i)); return true; });
  if (!s.holes.some(h => h.t === 'door' && side(s, h.k, h.l, h.a) !== 2)) { const r = runs(s).filter(r => r.side !== 2).sort((p, q) => (q.k === 'h' && q.side === -1 ? 50 : 0) + q.l * (q.k === 'h' ? 1 : 0) + (q.b - q.a) * .1 - ((p.k === 'h' && p.side === -1 ? 50 : 0) + p.l * (p.k === 'h' ? 1 : 0) + (p.b - p.a) * .1))[0]; if (r) { const a = Math.floor((r.a + r.b - 1) / 2); s.holes = s.holes.filter(h => !(h.k === r.k && h.l === r.l && a >= h.a && a < h.a + h.n)); s.holes.push({ id: s.seq++, t: 'door', k: r.k, l: r.l, a, n: 1 }); } }
}
// Outside footprint as a few rectangles, for flattening the lawn.
export function blocks(s) { const left = new Set(Object.keys(s.cells)), out = []; while (left.size) { const [x, z] = [...left].map(unkey).sort((a, b) => a[1] - b[1] || a[0] - b[0])[0]; let w = 1, d = 1; while (left.has(key(x + w, z))) w++; const row = q => { for (let i = 0; i < w; i++) if (!left.has(key(x + i, q))) return false; return true; }; while (row(z + d)) d++; for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) left.delete(key(x + i, z + j)); out.push({ x: x + w / 2, z: z + d / 2, w, d }); } return out; }

// ---- where furniture may stand. q counts quarter turns; at q=0 the front looks towards +z.
export const box = (it, [w, d]) => { const [a, b] = it.q % 2 ? [d, w] : [w, d]; return [it.x - a / 2, it.x + a / 2, it.z - b / 2, it.z + b / 2]; };
const hits = (p, q, e = .02) => p[0] < q[1] - e && p[1] > q[0] + e && p[2] < q[3] - e && p[3] > q[2] + e;
export function wallBoxes(s) { const out = []; for (const r of runs(s)) out.push(r.k === 'h' ? [r.a - T, r.b + T, r.l - T, r.l + T] : [r.l - T, r.l + T, r.a - T, r.b + T]); return out; }
export function doorBoxes(s) { return s.holes.filter(passable).map(h => h.k === 'h' ? [h.a, h.a + h.n, h.l - .62, h.l + .62] : [h.l - .62, h.l + .62, h.a, h.a + h.n]); }
export function fits(s, it, spec, others, cache = {}) {
  const b = box(it, spec.size(it.n)); for (let x = Math.floor(b[0] + .03); x < b[1] - .03; x++) for (let z = Math.floor(b[2] + .03); z < b[3] - .03; z++) if (!has(s, x, z)) return false; for (const w of cache.walls ||= wallBoxes(s)) if (hits(b, w)) return false; if (spec.place === 'lay') return true; for (const w of cache.doors ||= doorBoxes(s)) if (hits(b, w)) return false; for (const o of others) if (hits(b, o)) return false; return true;
}
const snap = v => round(v * 4) / 4;
// Backs go against walls. Returns the nearest free place along any wall, or null.
export function toWall(s, it, spec, others, reach = 2.2) {
  const [w, d] = spec.size(it.n), cache = {}; let best = null; for (const r of runs(s)) for (const way of [1, -1]) { if (r.side !== 2 && r.side !== way) continue; const h = r.k === 'h', u = h ? it.x : it.z, v = h ? it.z : it.x, q = h ? (way > 0 ? 0 : 2) : (way > 0 ? 1 : 3), at = r.l + way * (T + d / 2 + .01), a = r.a + T + w / 2, b = r.b - T - w / 2; if (b < a - .001) continue; for (let n = 0; n <= 24; n++) for (const g of n ? [-1, 1] : [1]) { const p = min(b, max(a, snap(u) + g * n * .25)), cost = hypot(p - u, (at - v) * .9); if (cost > reach || best && cost >= best.cost) continue; const o = { ...it, q, x: h ? p : at, z: h ? at : p }; if (fits(s, o, spec, others, cache)) best = { cost, x: o.x, z: o.z, q }; } } return best;
}
export function nearby(s, it, spec, others, reach = 5) {
  const cache = {}, o = { ...it, x: snap(it.x), z: snap(it.z) }, x = o.x, z = o.z; if (fits(s, o, spec, others, cache)) return { x, z, q: o.q }; for (let r = .25; r <= reach; r += .25) { const n = max(8, round(r * 14)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; o.x = snap(x + Math.cos(a) * r); o.z = snap(z + Math.sin(a) * r); if (fits(s, o, spec, others, cache)) return { x: o.x, z: o.z, q: o.q }; } } return null;
}
// Settle one piece: against a wall if it belongs there or is almost touching, else the nearest gap.
export function settle(s, it, spec, others) {
  if (spec.place === 'wall') return toWall(s, it, spec, others, 2.4) || toWall(s, it, spec, others, 9) || nearby(s, it, spec, others); if (spec.place !== 'lay') { const w = toWall(s, it, spec, others, .5); if (w && w.q === it.q) return w; } return nearby(s, it, spec, others);
}
