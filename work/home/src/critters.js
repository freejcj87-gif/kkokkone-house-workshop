// Plush animals and neighbours. Bodies are blended distance fields turned into one skinned mesh.
import * as THREE from 'three';
import { dress, random, clamp, mix, U } from './shared.js';
const { sin, cos, PI, hypot, abs, max, min, exp } = Math;

const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const ell = (p, c, r) => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], k = hypot(x, y, z), g = hypot(x / r[0], y / r[1], z / r[2]); return k * (k - 1) / (g || 1e-6); };
const cap = (p, a, b, r, r2 = r) => { const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], t = clamp(((p[0] - a[0]) * ax + (p[1] - a[1]) * ay + (p[2] - a[2]) * az) / (ax * ax + ay * ay + az * az)); return hypot(p[0] - a[0] - ax * t, p[1] - a[1] - ay * t, p[2] - a[2] - az * t) - mix(r, r2, t); };
const L = hex => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };

// Surface nets: one vertex per crossing cell gives an even, soft surface.
function net(shapes, blend, cell, out, bone) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const s of shapes) for (let i = 0; i < 3; i++) { lo[i] = min(lo[i], s.lo[i]); hi[i] = max(hi[i], s.hi[i]); }
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / cell) + 4), o = lo.map(v => v - cell * 1.5), d = new Float32Array(n[0] * n[1] * n[2]);
  const f = p => { let v = 9; for (const s of shapes) v = smin(v, s.f(p), s.k ?? blend); return v; };
  for (let z = 0, q = 0; z < n[2]; z++) for (let y = 0; y < n[1]; y++) for (let x = 0; x < n[0]; x++) d[q++] = f([o[0] + x * cell, o[1] + y * cell, o[2] + z * cell]);
  const id = new Int32Array(d.length).fill(-1), sx = 1, sy = n[0], sz = n[0] * n[1], E = [0, sx, sy, sx + sy, sz, sx + sz, sy + sz, sx + sy + sz];
  const pairs = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], at = i => [i & 1, i >> 1 & 1, i >> 2 & 1];
  for (let z = 0; z < n[2] - 1; z++) for (let y = 0; y < n[1] - 1; y++) for (let x = 0; x < n[0] - 1; x++) {
    const q = x + y * sy + z * sz; let c = 0, P = [0, 0, 0]; for (const [a, b] of pairs) { const u = d[q + E[a]], v = d[q + E[b]]; if ((u < 0) === (v < 0)) continue; const t = u / (u - v), A = at(a), B = at(b); for (let i = 0; i < 3; i++) P[i] += mix(A[i], B[i], t); c++; } if (!c) continue;
    const w = [o[0] + (x + P[0] / c) * cell, o[1] + (y + P[1] / c) * cell, o[2] + (z + P[2] / c) * cell], e = cell * .5, N = [0, 1, 2].map(i => { const a = w.slice(), b = w.slice(); a[i] += e; b[i] -= e; return f(a) - f(b); }), l = hypot(...N) || 1;
    let best = 9, tint = shapes[0].c, sw = 0, col = [0, 0, 0]; for (const s of shapes) { const v = s.f(w), g = exp(-max(0, v) * 70 - max(0, v - best) * 0); if (v < best) best = v; const C = typeof s.c === 'function' ? s.c(w) : s.c, k = g * g * g * (s.w ?? 1); for (let i = 0; i < 3; i++) col[i] += C[i] * k; sw += k; }
    id[q] = out.p.length / 3; out.p.push(...w); out.n.push(N[0] / l, N[1] / l, N[2] / l); out.c.push(col[0] / sw, col[1] / sw, col[2] / sw); out.b.push(bone, 0, 0, 0); out.w.push(1, 0, 0, 0); out.s.push(1);
  }
  for (let z = 1; z < n[2] - 1; z++) for (let y = 1; y < n[1] - 1; y++) for (let x = 1; x < n[0] - 1; x++) { const q = x + y * sy + z * sz, a = d[q] < 0; for (const [s, u, v] of [[sx, sy, sz], [sy, sz, sx], [sz, sx, sy]]) { const b = d[q + s] < 0; if (a === b) continue; const i0 = id[q], i1 = id[q - u], i2 = id[q - u - v], i3 = id[q - v]; if (min(i0, i1, i2, i3) < 0) continue; if (a) out.i.push(i0, i1, i2, i0, i2, i3); else out.i.push(i0, i2, i1, i0, i3, i2); } }
}
const E = (c, r, col, k, w) => ({ f: p => ell(p, c, r), lo: c.map((v, i) => v - r[i]), hi: c.map((v, i) => v + r[i]), c: typeof col === 'string' ? L(col) : col, k, w });
const C = (a, b, r, col, r2 = r, k) => ({ f: p => cap(p, a, b, r, r2), lo: a.map((v, i) => min(v - r, b[i] - r2)), hi: a.map((v, i) => max(v + r, b[i] + r2)), c: typeof col === 'string' ? L(col) : col, k });
const shiny = (out, bone, c, r, col, gloss = 0) => { // small smooth ellipsoids: eyes, noses, buttons
  const seg = 10, row = 7, k = out.p.length / 3, t = typeof col === 'string' ? L(col) : col; for (let j = 0; j <= row; j++) for (let i = 0; i <= seg; i++) { const a = -PI / 2 + PI * j / row, b = i / seg * PI * 2, x = cos(a) * cos(b), y = sin(a), z = cos(a) * sin(b); out.p.push(c[0] + x * r[0], c[1] + y * r[1], c[2] + z * r[2]); out.n.push(x / r[0] * r[1], y, z / r[2] * r[1]); out.c.push(...t); out.b.push(bone, 0, 0, 0); out.w.push(1, 0, 0, 0); out.s.push(gloss); }
  const w = seg + 1; for (let j = 0; j < row; j++) for (let i = 0; i < seg; i++) { const a = k + j * w + i; out.i.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
};
const eyes = (out, bone, x, y, z, r, tilt = 0) => { for (const s of [-1, 1]) { shiny(out, bone, [s * x, y, z], [r, r * 1.22, r * .62], '#241c1f', 0); shiny(out, bone, [s * x + r * .30, y + r * .48, z + r * .50], [r * .36, r * .36, r * .22], '#ffffff', 0); shiny(out, bone, [s * x - r * .28, y - r * .46, z + r * .52], [r * .17, r * .17, r * .12], '#dfe6ff', 0); } };
const shell = () => ({ p: [], n: [], c: [], b: [], w: [], s: [], i: [] });
const stripe = (base, dark, fn) => { const a = L(base), b = L(dark); return p => { const t = fn(p); return a.map((v, i) => mix(v, b[i], t)); }; };

// ---- recipes: [bone name, parent, pivot]
const quad = (h, l, w) => [['root', -1, [0, 0, 0]], ['body', 0, [0, h, 0]], ['head', 1, [0, h * 1.18, l * .5]], ['tail', 1, [0, h * 1.05, -l * .5]], ['fl', 1, [-w, h * .82, l * .34]], ['fr', 1, [w, h * .82, l * .34]], ['bl', 1, [-w, h * .82, -l * .34]], ['br', 1, [w, h * .82, -l * .34]], ['earL', 2, [-w * .8, h * 1.7, l * .5]], ['earR', 2, [w * .8, h * 1.7, l * .5]]];
const recipes = {
  cat(o, [a, b, w]) {
    const h = .34, bones = quad(h, .52, .105), belly = L(w), coat = stripe(a, b, p => clamp(sin(p[2] * 30 + abs(p[0]) * 7) * 2.2 - 1.0) * clamp((p[1] - .33) * 9)), face = stripe(a, b, p => p[1] > .66 ? clamp(sin(p[0] * 58) * 2.2 - .9) : 0);
    net([E([0, .34, 0], [.155, .15, .275], coat), E([0, .29, .10], [.125, .125, .17], belly, .07, .8), E([0, .36, -.15], [.155, .155, .16], coat)], .09, .024, o, 1);
    net([E([0, .60, .33], [.205, .178, .178], face), E([0, .535, .455], [.095, .065, .075], belly, .06), C([0, .42, .22], [0, .55, .31], .095, a, .10)], .07, .021, o, 2);
    for (const s of [-1, 1]) net([C([s * .125, .70, .33], [s * .165, .835, .32], .062, a, .018)], .02, .016, o, s < 0 ? 8 : 9); for (const s of [-1, 1]) shiny(o, s < 0 ? 8 : 9, [s * .142, .745, .368], [.028, .05, .02], '#f3a9a4', .5);
    net([C([0, .40, -.24], [0, .52, -.36], .046, a, .042), C([0, .52, -.36], [0, .70, -.37], .042, a, .040), C([0, .70, -.37], [0, .79, -.33], .040, w, .034)], .05, .020, o, 3);
    [[-1, 1, 4], [1, 1, 5], [-1, -1, 6], [1, -1, 7]].forEach(([s, f, q]) => net([C([s * .095, .28, f * .165], [s * .098, .075, f * .175], .056, a, .047), E([s * .098, .045, f * .175 + .022], [.054, .045, .068], belly, .04)], .04, .020, o, q));
    eyes(o, 2, .082, .612, .494, .031); shiny(o, 2, [0, .562, .525], [.021, .015, .013], '#e87d80', .1); return bones;
  },
  dog(o, [a, b, w]) {
    const h = .33, bones = quad(h, .56, .11), W = L(w); net([E([0, .34, 0], [.165, .155, .30], a), E([0, .28, .13], [.14, .135, .16], W, .07)], .09, .025, o, 1); net([E([0, .62, .34], [.205, .185, .185], stripe(a, w, p => clamp(1 - abs(p[0]) * 24) * clamp((p[2] - .36) * 12))), E([0, .55, .49], [.095, .072, .11], W, .06), C([0, .42, .24], [0, .56, .32], .105, a, .11)], .07, .021, o, 2);
    for (const s of [-1, 1]) net([C([s * .13, .74, .32], [s * .175, .90, .30], .07, a, .03)], .02, .017, o, s < 0 ? 8 : 9); for (const s of [-1, 1]) shiny(o, s < 0 ? 8 : 9, [s * .150, .80, .355], [.030, .06, .02], '#ffd9c7', .5); net([C([0, .43, -.27], [0, .56, -.35], .062, a, .05), E([0, .60, -.36], [.05, .06, .05], W)], .04, .02, o, 3);
    [[-1, 1, 4], [1, 1, 5], [-1, -1, 6], [1, -1, 7]].forEach(([s, f, q]) => net([C([s * .10, .26, f * .19], [s * .10, .07, f * .20], .06, a, .05), E([s * .10, .045, f * .20 + .02], [.058, .046, .07], W, .04)], .04, .02, o, q)); eyes(o, 2, .080, .640, .502, .030); shiny(o, 2, [0, .588, .592], [.034, .026, .022], '#2b2022', 0); shiny(o, 2, [.0, .508, .565], [.028, .035, .014], '#f2828c', .2); return bones;
  },
  rabbit(o, [a, b, w]) {
    const h = .26, bones = quad(h, .36, .08); net([E([0, .25, -.03], [.155, .165, .20], a), E([0, .20, .07], [.11, .12, .12], w, .06)], .08, .022, o, 1); net([E([0, .47, .15], [.158, .148, .148], a), E([0, .42, .255], [.075, .055, .055], w, .05)], .05, .019, o, 2);
    for (const s of [-1, 1]) { net([C([s * .062, .58, .13], [s * .088, .86, .09], .048, a, .038)], .02, .016, o, s < 0 ? 8 : 9); shiny(o, s < 0 ? 8 : 9, [s * .078, .73, .145], [.022, .10, .014], '#f5b3b3', .5); } net([E([0, .27, -.24], [.07, .07, .07], w)], .02, .02, o, 3);
    [[-1, 1, 4], [1, 1, 5], [-1, -1, 6], [1, -1, 7]].forEach(([s, f, q]) => net([C([s * .08, .16, f * .10], [s * .085, .05, f * .12 + .03], f > 0 ? .042 : .062, a, .040)], .03, .018, o, q)); eyes(o, 2, .078, .492, .275, .026); shiny(o, 2, [0, .446, .312], [.016, .012, .010], '#e9858b', .1); return bones;
  },
  sheep(o, [a, b, w]) {
    const h = .42, bones = quad(h, .6, .13), puffs = [[0, .47, 0, .24]]; for (let i = 0; i < 20; i++) { const t = i * 2.4, e = 1 - 2 * (i + .5) / 20, q = Math.sqrt(1 - e * e); puffs.push([cos(t) * q * .17, .47 + e * .15, sin(t) * q * .27, .115]); } net(puffs.map(([x, y, z, r]) => E([x, y, z], [r, r, r], a)), .035, .028, o, 1); net([E([0, .60, .40], [.12, .145, .14], b), ...[[0, .73, .34], [-.08, .70, .33], [.08, .70, .33]].map(c => E(c, [.075, .065, .075], a, .02))], .04, .021, o, 2); for (const s of [-1, 1]) net([E([s * .16, .64, .36], [.075, .036, .045], b)], .02, .018, o, s < 0 ? 8 : 9); net([E([0, .48, -.32], [.06, .07, .06], a)], .02, .02, o, 3);
    [[-1, 1, 4], [1, 1, 5], [-1, -1, 6], [1, -1, 7]].forEach(([s, f, q]) => net([C([s * .12, .32, f * .17], [s * .12, .05, f * .17], .042, b, .040)], .03, .019, o, q)); eyes(o, 2, .062, .625, .520, .024); shiny(o, 2, [0, .565, .540], [.018, .012, .010], '#e9a0a0', .2); return bones;
  },
  bird(o, [a, b, w], size, kind) { // chick, hen and duck share one skeleton
    const bones = [['root', -1, [0, 0, 0]], ['body', 0, [0, .22, 0]], ['head', 1, [0, .36, .09]], ['tail', 1, [0, .26, -.18]], ['fl', 1, [-.13, .28, .02]], ['fr', 1, [.13, .28, .02]], ['bl', 0, [-.06, .13, .0]], ['br', 0, [.06, .13, .0]]];
    if (kind === 'chick') { net([E([0, .23, 0], [.175, .165, .18], a), E([0, .19, .06], [.13, .115, .13], w, .06)], .06, .021, o, 1); net([E([0, .43, .035], [.165, .152, .158], a), C([0, .56, .02], [.02, .625, -.01], .022, a, .009), C([0, .56, .03], [-.03, .61, .03], .018, a, .008)], .04, .019, o, 2); shiny(o, 2, [0, .415, .205], [.040, .026, .050], '#f28a2a', .1); shiny(o, 2, [0, .395, .190], [.030, .016, .036], '#d96f1c', .1); eyes(o, 2, .078, .455, .172, .024); for (const s of [-1, 1]) shiny(o, 2, [s * .112, .405, .142], [.030, .020, .016], '#ffab7a', .5); }
    else if (kind === 'hen') { net([E([0, .25, -.02], [.165, .165, .215], a), C([0, .28, .08], [0, .44, .12], .10, a, .078), E([0, .20, .08], [.12, .11, .12], w, .06)], .07, .021, o, 1); net([E([0, .50, .125], [.088, .090, .090], a)], .03, .018, o, 2); for (const [y, z, r] of [[.602, .165, .030], [.618, .120, .036], [.600, .075, .030]]) shiny(o, 2, [0, y, z], [.018, r, r], '#e2453a', .3); shiny(o, 2, [0, .435, .205], [.018, .032, .014], '#e2453a', .3); shiny(o, 2, [0, .490, .225], [.022, .018, .040], '#f2a032', .1); eyes(o, 2, .048, .520, .200, .015); net([C([0, .34, -.18], [0, .50, -.29], .062, b, .045), C([-.03, .32, -.17], [-.05, .44, -.29], .05, a, .035), C([.03, .32, -.17], [.05, .44, -.29], .05, a, .035)], .04, .020, o, 3); }
    else { net([E([0, .17, -.02], [.155, .125, .225], a), C([0, .17, .11], [0, .32, .14], .075, a, .060)], .06, .021, o, 1); net([E([0, .385, .150], [.088, .086, .092], b)], .03, .017, o, 2); shiny(o, 2, [0, .362, .262], [.045, .018, .062], '#f2a832', .1); eyes(o, 2, .056, .408, .215, .016); net([C([0, .20, -.20], [0, .29, -.29], .055, a, .022)], .03, .019, o, 3); }
    for (const s of [-1, 1]) { const y = kind === 'duck' ? .20 : .25; net([E([s * (kind === 'chick' ? .165 : .15), y, -.02], [.035, .085, kind === 'chick' ? .085 : .13], kind === 'duck' ? w : kind === 'hen' ? b : a)], .02, .018, o, s < 0 ? 4 : 5); shiny(o, s < 0 ? 6 : 7, [s * .062, .066, .0], [.012, .066, .012], '#f0962e', .2); shiny(o, s < 0 ? 6 : 7, [s * .062, .012, .026], [.036, .012, .046], '#f0962e', .2); } if (kind === 'duck') for (const s of [-1, 1]) for (const b_ of [1]) void b_; return bones;
  },
  pal(o, [a, b, w, cloth, cloth2], size, kind) { // upright neighbours in little clothes
    const bones = [['root', -1, [0, 0, 0]], ['body', 0, [0, .36, 0]], ['head', 1, [0, .62, 0]], ['tail', 1, [0, .30, -.15]], ['fl', 1, [-.155, .53, 0]], ['fr', 1, [.155, .53, 0]], ['bl', 0, [-.082, .24, 0]], ['br', 0, [.082, .24, 0]], ['earL', 2, [-.15, 1.02, 0]], ['earR', 2, [.15, 1.02, 0]]], K = L(cloth), K2 = L(cloth2);
    const shirt = p => { const t = p[1] > .555 ? K2 : p[1] < .275 ? K2 : (kind === 'fox' || kind === 'bear' || kind === 'otter') && sin(p[1] * 90) > .35 ? K2 : K; return t; }; net([E([0, .37, 0], [.178, .20, .152], shirt), E([0, .28, .0], [.188, .115, .16], shirt, .06), E([0, .56, 0], [.10, .06, .09], shirt, .05)], .07, .021, o, 1);
    const face = [E([0, .83, 0], [.245, .215, .208], kind === 'panda' ? w : a)]; if (kind === 'frog') face.push(E([-.115, 1.015, .06], [.082, .082, .082], a), E([.115, 1.015, .06], [.082, .082, .082], a), E([0, .775, .09], [.19, .11, .13], w, .06)); else if (kind === 'fox') face.push(C([0, .77, .14], [0, .755, .275], .098, w, .040), E([-.13, .775, .10], [.10, .085, .10], w, .06), E([.13, .775, .10], [.10, .085, .10], w, .06)); else if (kind === 'penguin') face.push(E([-.075, .83, .075], [.12, .145, .145], w, .05), E([.075, .83, .075], [.12, .145, .145], w, .05)); else if (kind === 'otter') face.push(E([0, .80, .02], [.268, .165, .195], a, .05), E([-.062, .768, .158], [.096, .070, .080], w, .04), E([.062, .768, .158], [.096, .070, .080], w, .04), E([0, .715, .105], [.135, .060, .095], w, .05)); else face.push(E([0, .765, .165], [.105, .078, .082], w, .05)); net(face, .06, .021, o, 2);
    if (kind === 'bear' || kind === 'panda') for (const s of [-1, 1]) { net([E([s * .172, 1.005, -.01], [.078, .078, .048], b)], .02, .018, o, s < 0 ? 8 : 9); shiny(o, s < 0 ? 8 : 9, [s * .172, 1.0, .034], [.046, .046, .014], w, .5); }
    if (kind === 'otter') { for (const s of [-1, 1]) net([E([s * .222, .945, -.01], [.052, .050, .036], b)], .02, .017, o, s < 0 ? 8 : 9); for (const i of [-1, 0, 1]) shiny(o, 2, [.125 + i * .030, 1.010 - Math.abs(i) * .012, .085], [.019, .044, .018], i ? '#ffb0c4' : '#fff0e6', .3); }
    if (kind === 'rabbit') for (const s of [-1, 1]) { net([C([s * .10, .99, 0], [s * .145, 1.36, -.03], .062, a, .048)], .02, .018, o, s < 0 ? 8 : 9); shiny(o, s < 0 ? 8 : 9, [s * .128, 1.18, .040], [.028, .13, .014], '#f6b7ba', .5); } if (kind === 'cat' || kind === 'fox') for (const s of [-1, 1]) { net([C([s * .150, .96, 0], [s * .205, 1.12, -.01], .085, a, .020)], .02, .018, o, s < 0 ? 8 : 9); shiny(o, s < 0 ? 8 : 9, [s * .176, 1.02, .058], [.034, .055, .018], kind === 'fox' ? '#3b2a26' : '#f6b7ba', .5); }
    if (kind === 'panda') for (const s of [-1, 1]) shiny(o, 2, [s * .098, .850, .176], [.058, .066, .030], b, .5); const ey = kind === 'frog' ? [.115, 1.025, .128, .036] : kind === 'penguin' ? [.082, .855, .205, .028] : kind === 'otter' ? [.104, .868, .186, .029] : [.095, .850, .196, .031]; eyes(o, 2, ...ey); for (const s of [-1, 1]) shiny(o, 2, [s * .158, .778, kind === 'fox' ? .150 : .158], [.036, .022, .018], '#ff9f95', .5);
    if (kind === 'penguin') { shiny(o, 2, [0, .792, .235], [.046, .024, .050], '#f49a2c', .1); } else if (kind === 'frog') { shiny(o, 2, [0, .800, .222], [.050, .008, .010], '#5a3a34', .4); } else if (kind === 'otter') { shiny(o, 2, [0, .818, .238], [.042, .027, .020], '#33262a', 0); shiny(o, 2, [0, .745, .238], [.030, .007, .008], '#5a3a34', .4); } else shiny(o, 2, [0, kind === 'fox' ? .772 : .798, kind === 'fox' ? .318 : .245], [.026, .019, .017], '#33262a', 0);
    if (kind === 'fox') net([C([0, .29, -.15], [.02, .40, -.34], .068, a, .095), C([.02, .40, -.34], [.02, .55, -.40], .085, w, .030)], .05, .022, o, 3); else if (kind === 'cat') net([C([0, .28, -.15], [0, .40, -.32], .036, a, .034), C([0, .40, -.32], [0, .58, -.32], .034, a, .030)], .03, .019, o, 3); else if (kind === 'otter') net([C([0, .27, -.12], [.03, .15, -.38], .098, a, .070), C([.03, .15, -.38], [.09, .15, -.62], .070, b, .030)], .05, .021, o, 3); else if (kind !== 'frog') net([E([0, .29, -.17], [.052, .052, .052], kind === 'panda' ? b : a)], .02, .019, o, 3);
    const skin = kind === 'panda' || kind === 'penguin' ? b : a; for (const s of [-1, 1]) { net([C([s * .150, .52, 0], [s * .215, .40, .02], .058, cloth, .054), C([s * .215, .40, .02], [s * .232, .325, .035], .048, skin, .050)], .02, .019, o, s < 0 ? 4 : 5); net([C([s * .085, .22, 0], [s * .088, .08, 0], .066, cloth2, .060), E([s * .088, .046, .030], [.066, .046, .088], skin, .02)], .02, .019, o, s < 0 ? 6 : 7); } return bones;
  }
};
export const friends = {
  cat: { name: '고양이', make: 'cat', colors: [['#f0a45a', '#c9702f', '#fff3e2'], ['#8f8c94', '#5c5a66', '#f6f4f2'], ['#f6efe4', '#e2a565', '#ffffff']], scale: 1.0, sound: 'purr', say: ['골골골…', '야옹!'] },
  dog: { name: '강아지', make: 'dog', colors: [['#e6a25c', '#b87436', '#fff6e8'], ['#6b5a52', '#3d3230', '#f4e9dc'], ['#f7ead2', '#d9bd92', '#ffffff']], scale: 1.0, sound: 'bark', say: ['멍멍!', '헤헤'] },
  rabbit: { name: '토끼', make: 'rabbit', colors: [['#fbf6f0', '#e2d6c8', '#ffffff'], ['#c69b72', '#8d6748', '#f7ead8'], ['#a7a4ac', '#77747e', '#f1eff2']], scale: 1.0, sound: 'pop', say: ['킁킁', '깡충!'] },
  hen: { name: '닭', make: 'bird', kind: 'hen', colors: [['#fbf4e6', '#e9d9bd', '#ffffff'], ['#b9683a', '#6f3a22', '#e0a570']], scale: 1.05, sound: 'cluck', say: ['꼬꼬댁!', '꼬꼬꼬'] },
  chick: { name: '병아리', make: 'bird', kind: 'chick', colors: [['#ffd862', '#f0b83a', '#ffeeb0']], scale: .82, sound: 'peep', say: ['삐약!', '삐약삐약'] },
  duck: { name: '오리', make: 'bird', kind: 'duck', swim: true, colors: [['#fdf8ec', '#fdf8ec', '#efe6d2'], ['#9a7a56', '#2f6b4f', '#c4a67c']], scale: 1.05, sound: 'quack', say: ['꽥꽥!', '첨벙'] },
  sheep: { name: '양', make: 'sheep', colors: [['#fdf8ef', '#54484a', '#fdf8ef'], ['#f7d9dd', '#6b5552', '#fff']], scale: 1.05, sound: 'baa', say: ['매애~', '폭신폭신'] }
};
export const neighbours = [
  ['보리', 'bear', ['#c08a57', '#a87343', '#f2dcc0', '#5b8fc7', '#f6efe0']], ['몽실이', 'rabbit', ['#fbf3ec', '#e8dacb', '#ffffff', '#ef8fa6', '#fff6ee']], ['호빵이', 'panda', ['#fbf8f4', '#3a363c', '#fdfbf8', '#7fbf8e', '#e9dfc8']], ['단풍이', 'fox', ['#e5823d', '#8a4526', '#fff3e4', '#4d8b7a', '#f4d58c']],
  ['까망이', 'cat', ['#5c5966', '#3d3b46', '#ece8ee', '#f2b740', '#fff3dc']], ['퐁당이', 'frog', ['#84bd58', '#5e9440', '#eef3c8', '#e97b5a', '#f9ecd2']], ['뒤뚱이', 'penguin', ['#46587c', '#35445f', '#fdfaf4', '#e6596a', '#fff4ea']], ['솜이', 'rabbit', ['#c9a27c', '#a27d5a', '#f8ecdc', '#8c79c4', '#f2e8fb']], ['꿀밤이', 'bear', ['#8a5d3f', '#6e4830', '#e5c7a2', '#e8a33c', '#fff1d4']], ['나비', 'cat', ['#f2b269', '#d98e44', '#fff6ea', '#5aa6a8', '#fdf2dd']],
  ['찰랑이', 'otter', ['#8b6f60', '#65504a', '#f8ecdc', '#e8584e', '#fff6ee']]
];
const store = new Map(); let fur;
function model(key, make, colors, kind) {
  if (store.has(key)) return store.get(key); const o = shell(), bones = recipes[make](o, colors, 1, kind), g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n);
  g.setAttribute('position', f(o.p, 3)); g.setAttribute('normal', f(o.n, 3)); g.setAttribute('color', f(o.c, 3)); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(o.b, 4)); g.setAttribute('skinWeight', f(o.w, 4)); g.setAttribute('fuzz', f(o.s, 1)); g.setIndex(o.i); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.6;
  const r = { g, bones }; store.set(key, r); return r;
}
export function softMaterial() {
  return fur ||= dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82 }), { key: 'plush', snow: 0, vertexPars: 'attribute float fuzz;varying float vFuzz;varying vec3 vRest;', vertex: 'vFuzz=fuzz;vRest=position;', fragmentPars: 'varying float vFuzz;varying vec3 vRest;uniform vec3 uSkyLow;', surface: 'diffuseColor.rgb*=1.+vFuzz*(texture2D(uNoise,vRest.xy*3.1+vRest.zz*2.3).a-.5)*.16; roughnessFactor=mix(.16,.95,vFuzz);', emissive: 'float rimF=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.6); totalEmissiveRadiance+=diffuseColor.rgb*uSkyLow*rimF*.42*vFuzz*(1.-uNight*.75); totalEmissiveRadiance+=diffuseColor.rgb*.055*uNight;' });
}
export function creature(type, variant = 0, pal) {
  const s = pal ? null : friends[type], colors = pal ? pal[2] : s.colors[variant % s.colors.length], make = pal ? 'pal' : s.make, kind = pal ? pal[1] : s.kind, { g, bones } = model(pal ? 'pal-' + pal[0] : type + variant % s.colors.length, make, colors, kind);
  const list = bones.map(([n]) => { const b = new THREE.Bone(); b.name = n; return b; }), J = {}; bones.forEach(([n, parent, at], i) => { const q = parent < 0 ? [0, 0, 0] : bones[parent][2]; list[i].position.set(at[0] - q[0], at[1] - q[1], at[2] - q[2]); if (parent >= 0) list[parent].add(list[i]); J[n] = list[i]; list[i].userData.rest = list[i].position.clone(); });
  const mesh = new THREE.SkinnedMesh(g, softMaterial()), root = new THREE.Group(); mesh.add(list[0]); mesh.bind(new THREE.Skeleton(list)); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; root.add(mesh); const scale = pal ? 1.18 : s.scale * 1.15; mesh.scale.setScalar(scale);
  return { root, mesh, J, bird: make === 'bird', upright: !!pal, scale };
}
// Drives the bones from speed and mood. Everything is a function of time, so poses never drift.
export function animate(c, t, a) {
  const { J } = c, w = a.walk, ph = a.phase, b = J.body, R = b.userData.rest, breathe = sin(t * 2.4 + a.seed) * .5 + .5, sit = a.sit || 0, joy = a.joy || 0; J.root.position.y = 0; J.root.rotation.set(0, 0, 0);
  if (c.upright) {
    b.position.y = R.y + abs(sin(ph)) * .035 * w - sit * .16 + joy * abs(sin(t * 7)) * .12; b.rotation.set(.10 * w, sin(ph) * .10 * w, sin(ph) * .05 * w); b.scale.set(1 + breathe * .012, 1 + breathe * .014, 1 + breathe * .012); J.head.rotation.set(-.06 * w + sin(t * 1.1 + a.seed) * .04 - joy * .16 + sit * .05, (a.look || 0) + sin(t * .6 + a.seed) * .18 * (1 - w), sin(t * .8 + a.seed * 2) * .05);
    J.fl.rotation.set(sin(ph) * .85 * w, 0, -.10 - joy * (2.3 + .3 * sin(t * 13))); J.fr.rotation.set(-sin(ph) * .85 * w - (a.wave || 0) * .4, 0, .10 + joy * (2.3 + .3 * sin(t * 13)) + (a.wave || 0) * (2.35 + .42 * sin(t * 9))); J.bl.rotation.x = -sin(ph) * .85 * w - sit * 1.45; J.br.rotation.x = sin(ph) * .85 * w - sit * 1.45; for (const q of [J.bl, J.br]) q.position.y = q.userData.rest.y - sit * .13; if (J.tail) J.tail.rotation.y = sin(t * 3 + a.seed) * .22; if (J.earL) { const e = sin(t * 2.1 + a.seed) * .05 + abs(sin(ph)) * .12 * w; J.earL.rotation.x = J.earR.rotation.x = -e; }
  } else if (c.bird) {
    const swim = a.swim || 0; b.position.y = R.y + abs(sin(ph)) * .02 * w * (1 - swim) + (swim ? sin(t * 1.8 + a.seed) * .012 - .07 : 0); b.rotation.set((a.peck || 0) * .55, 0, sin(ph) * .13 * w * (1 - swim)); J.head.rotation.set((a.peck || 0) * .75 + sin(ph * 2) * .12 * w, sin(t * .9 + a.seed) * .35 * (1 - w), sin(t * 1.3 + a.seed) * .08); const flap = joy * (1.1 + .7 * sin(t * 24)); J.fl.rotation.z = -.05 - flap; J.fr.rotation.z = .05 + flap; J.bl.rotation.x = sin(ph) * .75 * w; J.br.rotation.x = -sin(ph) * .75 * w; J.bl.visible = J.br.visible = true; J.root.position.y = joy * abs(sin(t * 8)) * .10; J.tail.rotation.y = sin(t * 6 + a.seed) * .16;
  } else {
    const hop = a.hop ? abs(sin(ph * .5)) : 0; b.position.y = R.y + (a.hop ? hop * .16 : abs(sin(ph)) * .016) * w - sit * .05; b.rotation.set(-sit * .42 + (a.hop ? cos(ph * .5) * .16 * w : 0), 0, 0); J.head.rotation.set(sit * .36 + (a.peck || 0) * .75 + sin(t * 1.2 + a.seed) * .05 - joy * .22, sin(t * .7 + a.seed) * .28 * (1 - w) * (1 - joy), joy * .24 * sin(t * 2.2)); const s = a.hop ? .55 : .75, g = a.hop ? [1, 1, -1, -1] : [1, -1, -1, 1];
    ['fl', 'fr', 'bl', 'br'].forEach((n, i) => { J[n].rotation.x = sin(ph * (a.hop ? .5 : 1)) * s * w * g[i] + (i > 1 ? -sit * 1.15 : sit * .42); }); J.tail.rotation.set(sin(t * 1.4 + a.seed) * .12, sin(t * (a.wag || 2.2) + a.seed) * (a.wag ? .7 : .32), 0); if (J.earL) { const e = sin(t * 5 + a.seed) > .94 ? .25 : 0; J.earL.rotation.z = -e; J.earR.rotation.z = e * .5; }
  }
}
