// What gets saved: a short description of the island, never its meshes.
import { styles } from './houses.js';
import { catalog, props } from './world.js';
import { friends, neighbours } from './critters.js';
export const BASE_COST = { wood: 2, clay: 1, stone: 1 }, FLOOR_COST = { wood: 1, clay: 1 }, MAX = { houses: 16, plants: 420, props: 60, fences: 24, animals: 24, points: 9000 };
export const costOf = h => { const c = h.mine || h.gift ? {} : { ...BASE_COST }; for (const k in FLOOR_COST) c[k] = (c[k] || 0) + FLOOR_COST[k] * (h.f - 1); return c; };
export const total = s => { const t = {}; for (const h of s.houses) { const c = costOf(h); for (const k in c) t[k] = (t[k] || 0) + c[k]; } return t; };
export function fresh() {
  let id = 1; const n = o => ({ id: id++, ...o }), s = { v: 1, hour: 9.5, season: 0, gift: 3, sound: true, seen: {}, pals: [], fences: [], redo: 0 };
  s.strokes = [{ k: 'land', w: 7.5, p: [-6, -2, 0, 0, 6, -1] }, { k: 'land', w: 5, p: [-3, 6, 3, 6] }, { k: 'path', w: 1.8, p: [-1.4, 1.6, -.6, 4, .4, 6.6, .8, 9.5, 1, 12.5, 1.1, 17.5] }];
  s.houses = [n({ style: 'kkokko', x: -2, z: -3, r: .12, w: 5.5, d: 5.5, f: 1, hue: 0, mine: true })];
  s.plants = [['cherry', -8.6, -3.4], ['cherry', 4.6, -5.4], ['apple', 7.6, .6], ['bush', 1.9, -.6], ['bush', -5.6, -.4], ['tulip', 1.3, 1.9], ['tulip', -3.4, 1.5], ['tulip', 2.2, 2.6], ['sunflower', -5.3, -5.2], ['hydrangea', -6.7, 2.3], ['rock', -9.8, 1.6]].map(([t, x, z], i) => n({ t, x, z, s: +(.9 + (i * .37 % 1) * .25).toFixed(2), r: i * 1.3 % 6.28 }));
  s.props = [n({ t: 'mailbox', x: 1.0, z: 1.0, r: .3 }), n({ t: 'fire', x: -4.4, z: 6.0, r: .4 }), n({ t: 'lamp', x: 2.2, z: 7.8, r: 0 })];
  s.animals = [n({ t: 'hen', v: 0, x: 3.6, z: 3.2 }), n({ t: 'chick', v: 0, x: 4.4, z: 3.9 }), n({ t: 'chick', v: 0, x: 3.1, z: 4.2 }), n({ t: 'cat', v: 0, x: -2.4, z: 4.0 })]; s.seq = id; delete s.redo; return s;
}
const num = (v, a, b, d) => Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d, spot = o => o && Number.isFinite(o.x) && Number.isFinite(o.z) && Math.abs(o.x) < 48 && Math.abs(o.z) < 48;
export function repair(raw) {
  if (!raw || raw.v !== 1 || !Array.isArray(raw.houses) || !Array.isArray(raw.strokes)) return fresh(); const base = fresh(), s = { ...base, ...raw }, list = k => Array.isArray(raw[k]) ? raw[k] : [];
  s.strokes = list('strokes').filter(q => ['land', 'hill', 'river', 'path', 'wipe'].includes(q?.k) && Array.isArray(q.p) && q.p.length > 1 && q.p.length % 2 === 0 && q.p.every(Number.isFinite) && q.w > 0 && q.w < 30);
  s.houses = list('houses').filter(h => spot(h) && styles[h.style]).slice(0, MAX.houses).map(h => ({ ...h, w: num(h.w, 4, 9, 5), d: num(h.d, 4, 8, 5), f: Math.round(num(h.f, 1, 3, 1)), hue: Math.round(num(h.hue, 0, 3, 0)), r: num(h.r, -99, 99, 0) }));
  s.plants = list('plants').filter(p => spot(p) && catalog[p.t]).slice(0, MAX.plants); s.props = list('props').filter(p => spot(p) && props[p.t]).slice(0, MAX.props); s.animals = list('animals').filter(p => spot(p) && friends[p.t]).slice(0, MAX.animals); s.pals = list('pals').filter(p => spot(p) && neighbours[p.n]); s.fences = list('fences').filter(f => Array.isArray(f?.p) && f.p.length > 3 && f.p.every(Number.isFinite)).slice(0, MAX.fences);
  s.hour = num(raw.hour, 0, 24, 9.5); s.season = Math.round(num(raw.season, 0, 3, 0)); s.gift = Math.round(num(raw.gift, 0, 3, 0)); s.sound = raw.sound !== false; s.seen = raw.seen && typeof raw.seen === 'object' ? raw.seen : {}; const ids = [...s.houses, ...s.plants, ...s.props, ...s.animals, ...s.fences]; s.seq = Math.max(num(raw.seq, 1, 1e9, 1), ...ids.map(o => (o.id || 0) + 1), 1); const seen = new Set(); for (const o of ids) { if (!Number.isInteger(o.id) || seen.has(o.id)) o.id = s.seq++; seen.add(o.id); } return s;
}
