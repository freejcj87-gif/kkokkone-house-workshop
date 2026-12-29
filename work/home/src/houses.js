// Eight parametric homes. Local axes: x width, z depth, door on +z, ground floor at y = BASE.
import { Carve, PLASTER, WOOD, STONE, TILE, GLASS, PAINT, STRAW, SOFT, FLAME, lin, mix } from './carve.js';

export const BASE = .46, STOREY = 2.45, { PI, sin, cos, min, max, abs, hypot, round, floor, ceil } = Math;
export const styles = {
  kkokko: { name: '꼬꼬집', round: true, palettes: [['#ffd45e', '#e4533f'], ['#fff3dc', '#e4533f'], ['#f6a9bd', '#d9486b'], ['#a9d8ef', '#f0853f']] },
  timber: { name: '나무골집', palettes: [['#a4452f', '#5a3522'], ['#3f7378', '#573a27'], ['#c98a35', '#4c3324'], ['#6d5a8c', '#4b3430']] },
  hanok: { name: '기와집', palettes: [['#454c59', '#8a3b2a'], ['#3f5a55', '#7a4a2a'], ['#5a4348', '#9a5a32'], ['#39445f', '#a5452f']] },
  mushroom: { name: '버섯집', round: true, palettes: [['#d5452f', '#fff4e0'], ['#d98632', '#fff1d6'], ['#8f69b8', '#fbeefa'], ['#4a9c8c', '#f4fbea']] },
  seaside: { name: '바닷가집', palettes: [['#2f6fc0', '#fdf8ee'], ['#e5815c', '#fff5e6'], ['#2f9a94', '#fffaf0'], ['#d8628a', '#fff6f3']] },
  candy: { name: '과자집', palettes: [['#bf7a3f', '#ff7fa5'], ['#a4683c', '#6cc7c4'], ['#d79a58', '#ff9b4a'], ['#94583a', '#b68be0']] },
  castle: { name: '돌성', palettes: [['#b9ad9a', '#3f6fb5'], ['#c9b699', '#b8433d'], ['#a5a7ae', '#7b5aa6'], ['#c4bba8', '#3c8a68']] },
  cabin: { name: '통나무집', palettes: [['#a9713f', '#4f7a45'], ['#8a5835', '#a8432f'], ['#b98650', '#3d6a86'], ['#7d5136', '#b98a2c']] }
};

function footing(g, w, d, tones = ['#a99c8b', '#8f8577', '#bdb09c', '#9b8f82'], top = BASE) {
  // Irregular stones reach far enough down to close the gap on any slope.
  g.group(() => { g.box(0, -2.3, 0, w - .22, 2.3 + top - .06, d - .22, '#6d6459', STONE, { bevel: .02 }); });
  const rows = [[-1.35, .62], [-.72, .58], [-.13, top + .13]];
  for (const [y, h] of rows) for (const [len, off, ry] of [[w, d / 2, 0], [w, -d / 2, PI], [d, w / 2, PI / 2], [d, -w / 2, -PI / 2]]) {
    let x = -len / 2; while (x < len / 2 - .05) {
      let s = min(.42 + g.r() * .5, len / 2 - x); if (len / 2 - x - s < .3) s = len / 2 - x;
      g.at(ry ? (ry === PI ? 0 : off) : 0, 0, ry ? (ry === PI ? off : 0) : off, ry, () => g.box(x + s / 2, y + .012, -.05 + g.r() * .035, s - .028, h - .03, .34, tones[floor(g.r() * tones.length)], STONE, { bevel: .055, jitter: .035, vary: .1 }));
      x += s;
    }
  }
}
function steps(g, z, w = 1.5, tone = '#b3a693', n = 7) {
  for (let i = 0; i < n; i++) g.box(0, BASE - .19 * (i + 1) - .22, z + .16 + i * .30, w + min(i, 3) * .07, .40, .36, tone, STONE, { bevel: .035, jitter: .02, vary: .08 });
}
// A window facing +z in its own frame. Origin is the sill centre on the wall surface.
function windowAt(g, x, y, z, ry, w, h, o = {}) {
  const f = o.frame || '#fff6e6', q = .075;
  g.at(x, y, z, ry, () => g.group(() => {
    if (o.round) {
      const r = w / 2, ring = n => Array.from({ length: n }, (_, i) => [cos(i / n * PI * 2), sin(i / n * PI * 2)]), out = ring(18);
      g.slab(0, r, -.03, out.map(([a, b]) => [a * (r + q), b * (r + q)]), .11, f, WOOD, { holes: [out.map(([a, b]) => [a * r, b * r])] });
      g.slab(0, r, -.02, out.map(([a, b]) => [a * r, b * r]), .05, '#cfe4ea', GLASS, { vary: 0 }); g.box(0, 0, .035, .045, r * 2, .04, f, WOOD); g.box(0, r - .022, .035, r * 2, .045, .04, f, WOOD);
    } else if (o.arch) {
      const r = w / 2, a = h - r, out = [[-r, 0], [r, 0]]; for (let i = 0; i <= 8; i++) out.push([cos(i / 8 * PI) * r, a + sin(i / 8 * PI) * r]);
      const big = out.map(([u, v]) => [u * (1 + q / r), v < .01 ? -q * .6 : v + (v > a ? q * (v - a) / r : 0)]); g.slab(0, 0, -.03, big, .11, f, WOOD, { holes: [out] }); g.slab(0, 0, -.02, out, .05, '#cfe4ea', GLASS, { vary: 0 });
      g.box(0, 0, .035, .045, h, .04, f, WOOD); g.box(0, a * .55, .035, w, .045, .04, f, WOOD);
    } else {
      g.box(0, 0, 0, w, h, .05, '#cfe4ea', GLASS, { bevel: .001, vary: 0 }); g.box(-w / 2, -q / 2, .02, q, h + q, .11, f, WOOD); g.box(w / 2, -q / 2, .02, q, h + q, .11, f, WOOD); g.box(0, h - q / 2, .02, w + q, q, .12, f, WOOD); g.box(0, -q, .05, w + .20, q, .20, f, WOOD);
      g.box(0, 0, .03, .042, h, .05, f, WOOD); g.box(0, h * .56, .03, w, .042, .05, f, WOOD);
    }
    if (o.shutter) for (const s of [-1, 1]) g.at(s * (w / 2 + .05), 0, .05, s * -.24, () => { const sw = w * .46; g.box(s * sw / 2, .0, .02, sw, h, .05, o.shutter, PAINT, { bevel: .015 }); for (let i = 0; i < 3; i++) g.box(s * sw / 2, h * (.12 + i * .29), .05, sw * .72, h * .18, .03, o.shutter, PAINT, { bevel: .012, vary: .12 }); });
    if (o.flowers) { g.box(0, -.27, .19, w + .12, .19, .24, '#8a5a38', WOOD); for (let i = 0; i < 9; i++) { const c = o.flowers[i % o.flowers.length]; g.ball((g.r() - .5) * w * 1.08, -.05 + g.r() * .10, .19 + (g.r() - .5) * .18, .085, .075, .085, i % 3 ? c : '#5b8a3a', SOFT, { seg: 6, rows: 4, vary: .14 }); } }
  }));
}
function doorAt(g, x, y, z, ry, o = {}) {
  const w = o.w || .98, h = o.h || 1.92, col = o.color || '#3f7266', f = o.frame || '#6a4630';
  g.at(x, y, z, ry, () => g.group(() => {
    const r = w / 2, a = h - r * (o.flat ? 0 : .72), pts = [[-r, 0], [r, 0]];
    if (o.flat) pts.push([r, h], [-r, h]); else for (let i = 0; i <= 10; i++) pts.push([cos(i / 10 * PI) * r, a + sin(i / 10 * PI) * r * .72]);
    const big = pts.map(([u, v]) => [u * (1 + .15 / r), v < .01 ? 0 : v + .15 * (v - a * .5) / (h - a * .5)]);
    g.slab(0, 0, -.04, big, .18, f, WOOD, { holes: [pts] }); g.slab(0, 0, -.03, pts, .10, col, PAINT);
    for (let i = 1; i < 5; i++) g.box(-r + w * i / 5, .03, .075, .018, (o.flat ? h : a) - .04, .02, '#33261f', WOOD, { bevel: .001 });
    if (!o.flat) for (const u of [.32, a * .82]) g.box(0, u, .085, w * .86, .06, .03, '#4b423c', PAINT);
    if (o.glass) { g.lathe(0, h * .74, .055, [[.001, .035], [w * .17, .035], [w * .17, 0]].reverse(), '#cfe4ea', GLASS, { vary: 0, seg: 14, rx: PI / 2 }); g.lathe(0, h * .74, .055, [[w * .17, .05], [w * .215, .05], [w * .215, 0]].reverse(), f, WOOD, { vary: 0, seg: 14, rx: PI / 2 }); }
    g.ball(r * .62, h * .47, .13, .055, .055, .055, '#e7bd54', PAINT, { seg: 8, rows: 6 });
  }));
}
function lantern(g, x, y, z) {
  g.at(x, y, z, 0, () => g.group(() => { g.rod([0, .28, -.20], [0, .30, 0], .02, '#3a3633', PAINT); g.cyl(0, .16, 0, .10, .03, .09, '#3a3633', PAINT, { seg: 6 }); g.cyl(0, -.04, 0, .065, .085, .19, '#ffd98c', GLASS, { seg: 6, vary: 0 }); g.cyl(0, -.08, 0, .05, .08, .04, '#3a3633', PAINT, { seg: 6 }); }));
}
function chimney(g, x, y, z, h, tones = ['#a5745a', '#b98268', '#8f614c'], s = .62) {
  const n = max(3, round(h / .24)); for (let i = 0; i < n; i++) for (const [a, b] of i % 2 ? [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]] : [[0, -.25], [0, .25]]) g.box(x + a * s, y + i * h / n, z + b * s, i % 2 ? s * .5 - .015 : s - .015, h / n - .02, s * .5 - .015, tones[floor(g.r() * tones.length)], STONE, { bevel: .025, jitter: .015 });
  g.box(x, y + h, z, s + .16, .10, s + .16, '#6f625a', STONE); g.cyl(x, y + h + .1, z, .15, .12, .26, '#8d5136', TILE); return [x, y + h + .4, z];
}
// Rows of overlapping shingles on a rectangular slope, from eave to ridge.
function shingles(g, len, slope, col, o = {}) {
  const sw = o.sw || .36, sh = o.sh || .34, nx = max(2, round(len / sw)), ny = max(2, round(slope / sh)), a = len / nx, b = slope / ny;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx + (j % 2); i++) {
    let x = -len / 2 + (i + .5 - (j % 2) * .5) * a, w = a; if (j % 2 && (i === 0 || i === nx)) { w = a / 2; x += i ? -a / 4 : a / 4; }
    g.at(x, .035 + g.r() * .012, -(j + .5) * b, 0, () => g.box(0, 0, 0, w - .018, .055, b * 1.36, col, o.mat ?? TILE, { bevel: .018, vary: o.vary ?? .15, open: true }), .115 + (g.r() - .5) * .03, (g.r() - .5) * .03);
  }
}
function gable(g, w, d, y, pitch, over, col, trim, o = {}) {
  // Ridge follows z; the gables face front and back.
  const run = w / 2 + over, rise = run * pitch, slope = hypot(run, rise), len = d + over * 1.5, a = Math.atan2(rise, run), eave = y - over * pitch;
  for (const s of [-1, 1]) g.at(s * run, eave, 0, s * PI / 2, () => {
    g.group(() => g.box(0, -.075, -slope / 2, len - .05, .08, slope, '#6d4a34', WOOD, { bevel: .01 })); shingles(g, len, slope, col, o);
    for (const e of [-1, 1]) g.box(e * (len / 2 + .02), -.12, -slope / 2, .11, .22, slope + .06, trim, WOOD);
  }, a);
  const n = max(3, round(len / .42)); for (let i = 0; i < n; i++) g.box(0, eave + rise - .01, -len / 2 + (i + .5) * len / n, .32, .15, len / n + .05, col, o.mat ?? TILE, { bevel: .06, vary: .12 });
  return { rise, eave, top: eave + rise, a, len };
}
const gableWall = (g, w, y, z, pitch, thick, col, mat = PLASTER) => g.slab(0, y, z - thick / 2, [[-w / 2, 0], [w / 2, 0], [0, w / 2 * pitch]], thick, col, mat);
const spread = (len, gap, margin) => { const n = max(1, floor((len - margin * 2 + gap * .35) / gap)); return Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * min(gap * 1.25, (len - margin * 2) / n)); };

function timber(g, w, d, f, [roof, beam], o) {
  footing(g, w + .12, d + .12); steps(g, d / 2 + .1);
  const wall = '#f3e4c4', B = (x, y, z, a, b, c, q) => g.box(x, y, z, a, b, c, beam, WOOD, { bevel: .03, vary: .12, ...q }); let y = BASE, W = w, D = d;
  for (let k = 0; k < f; k++) {
    if (k === 1) { W += .34; D += .34; }
    g.box(0, y, 0, W - .1, STOREY, D - .1, k ? wall : '#efdfc0', PLASTER, { bevel: .01, vary: .02 });
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B(x * (W / 2 - .05), y, z * (D / 2 - .05), .22, STOREY, .22);
    for (const [len, off, ry] of [[W, D / 2, 0], [W, -D / 2, PI], [D, W / 2, PI / 2], [D, -W / 2, -PI / 2]]) g.at(sin(ry) * abs(off), 0, cos(ry) * abs(off), ry, () => {
      B(0, y - .02, -.02, len + (k ? .16 : 0), .20, .20); B(0, y + STOREY - .17, -.02, len, .17, .17); const spots = spread(len, 1.75, .55), front = ry === 0 && k === 0;
      for (let i = 0; i <= spots.length; i++) { const x = i === 0 ? (-len / 2 + spots[0]) / 2 : i === spots.length ? (len / 2 + spots[i - 1]) / 2 : (spots[i] + spots[i - 1]) / 2; if (front && abs(x) < .8) continue; if (i === 0 || i === spots.length) { const room = i === 0 ? spots[0] + len / 2 - .5 : len / 2 - spots[i - 1] - .5; if (room > .42) for (const s of [-1, 1]) g.box(x, y + STOREY / 2 - .08, -.03, .13, STOREY * .78, .13, beam, WOOD, { rz: 0, bevel: .02 }); } else B(x, y, -.02, .15, STOREY, .15); }
      for (const x of spots) { if (front && abs(x) < 1.0) continue; windowAt(g, x, y + .82, .03, 0, .78, 1.02, { frame: '#fdf3df', shutter: k % 2 ? null : roof, flowers: k || g.r() > .5 ? ['#e2587a', '#f3a6bb', '#fff3e4'] : null }); B(x, y + .10, -.03, .11, .52, .11); }
    });
    y += STOREY;
  }
  doorAt(g, 0, BASE, d / 2 + .02, 0, { color: roof === '#3f7378' ? '#a4452f' : '#3f6f63', glass: true }); lantern(g, .86, BASE + 1.6, d / 2 + .26);
  g.group(() => { g.at(0, BASE + 2.12, d / 2, 0, () => { g.box(0, 0, .42, 1.72, .07, .98, '#6d4a34', WOOD); shingles(g, 1.76, .98, roof, { sw: .3, sh: .26 }); }, .40); for (const s of [-1, 1]) g.rod([s * .72, BASE + 1.5, d / 2], [s * .72, BASE + 2.0, d / 2 + .7], .05, beam); });
  const p = 1.02, over = .46; for (const s of [-1, 1]) { gableWall(g, W - .1, y, s * (D / 2 - .1), p, .16, wall); g.at(0, 0, s * D / 2, s > 0 ? 0 : PI, () => { const h = (W / 2) * p; B(0, y, -.02, .15, h * .92, .15); B(0, y + h * .36, -.02, W * .60, .14, .14); if (W > 3.6) windowAt(g, 0, y + h * .40 + .10, .06, 0, .62, .62, { round: true, frame: '#fdf3df' }); for (const e of [-1, 1]) g.rod([e * W * .32, y + .1, -.02], [e * W * .07, y + h * .36, -.02], .065, beam); }); }
  const R = gable(g, W, D, y, p, over, roof, beam); const smoke = chimney(g, W * .27, y + (W / 2 - W * .27) * p - .5, -D * .22, 1.75);
  if (D > 4.6) g.at(W * .30, y + W * .20 * p - .1, D * .10, PI / 2, () => { g.box(0, 0, -.35, 1.18, .92, 1.2, wall, PLASTER); windowAt(g, 0, .18, .27, 0, .62, .62, { frame: '#fdf3df' }); gable(g, 1.18, 1.35, .92, .85, .17, roof, beam, { sw: .28, sh: .25 }); });
  return { top: R.top, smoke, w: W, d: D };
}

function hanok(g, w, d, f, [roof, wood], o) {
  g.box(0, -2.2, 0, w + 1.0, 2.2 + BASE - .16, d + 1.0, '#a39b8e', STONE, { bevel: .05 });
  for (const [len, off, ry] of [[w + 1.1, d / 2 + .55, 0], [w + 1.1, d / 2 + .55, PI], [d + 1.1, w / 2 + .55, PI / 2], [d + 1.1, w / 2 + .55, -PI / 2]]) g.at(sin(ry) * off, 0, cos(ry) * off, ry, () => { const n = round(len / .92); for (let i = 0; i < n; i++) { g.box(-len / 2 + (i + .5) * len / n, BASE - .24, -.16, len / n - .02, .24, .46, '#cfc5b3', STONE, { bevel: .04, vary: .07 }); g.box(-len / 2 + (i + .5) * len / n, BASE - .86, -.11, len / n - .03, .60, .34, '#b1a797', STONE, { bevel: .05, vary: .09 }); } });
  steps(g, d / 2 + .52, 1.7, '#c7bdab'); const paper = '#f7ecd2'; let y = BASE, W = w, D = d, top, smoke;
  const eaves = (W, D, y, over, rise, inner) => {
    const X = W / 2 + over, Z = D / 2 + over, hx = inner ? W / 2 - .35 : max(.5, X - Z * .92), hz = inner ? D / 2 - .35 : .02;
    const lift = (u, v) => { const e = pow4(abs(u * 2 - 1)); return e * .55 * (1 - v) * (1 - v); }, sag = v => rise * (v * .62 + v * v * .38);
    for (let [L, S, l, s, ry] of [[X, Z, hx, hz, 0], [X, Z, hx, hz, PI], [Z, X, hz, hx, PI / 2], [Z, X, hz, hx, -PI / 2]]) {
      if (!inner && ry && abs(ry) < 3) { if (l < .05) l = .05; }
      const pt = (u, v, up = 0) => { const a = u * 2 - 1, x = a * mix(L, l, v), z = mix(S + .10 * pow4(abs(a)), s, v), yy = y + sag(v) + lift(u, v) + up; return [x * cos(ry) + z * sin(ry), yy, -x * sin(ry) + z * cos(ry)]; };
      g.group(() => g.sheet((u, v) => pt(u, v), 14, 6, lin(roof).map(c => c * .62), TILE, .13));
      const n = max(5, round(L * 2 / .34)); for (let i = 0; i <= n; i++) { const u = i / n; g.group(() => { for (let j = 0; j < 5; j++) g.rod(pt(u, j / 5, .045), pt(u, (j + 1) / 5, .045), .082, roof, TILE, { seg: 6, vary: .10 }); const e = pt(u, 0, .045); g.ball(e[0], e[1], e[2], .098, .098, .098, '#8b8f97', TILE, { seg: 8, rows: 5 }); }); }
      const m = max(5, round(L * 2 / .44)); for (let i = 0; i < m; i++) { const u = (i + .5) / m, A = pt(u, .02, -.20), C = pt(mix(u, .5, .10), .42, -.24); g.rod(C, A, .06, wood, WOOD, { seg: 6 }); g.ball(...A, .066, .066, .066, '#4f9a83', PAINT, { seg: 6, rows: 4 }); }
      for (const u of [0]) g.group(() => { for (let j = 0; j < 5; j++) g.rod(pt(u, j / 5, .10), pt(u, (j + 1) / 5, .10), .13, roof, TILE, { seg: 7 }); const e = pt(u, 0, .16); g.ball(e[0], e[1] + .05, e[2], .15, .17, .15, roof, TILE); });
    }
    return { hx, h: y + rise };
  };
  for (let k = 0; k < f; k++) {
    g.box(0, y, 0, W - .16, STOREY, D - .16, '#f5ebd6', PLASTER, { bevel: .01 });
    for (const [len, off, ry] of [[W, D / 2, 0], [W, D / 2, PI], [D, W / 2, PI / 2], [D, W / 2, -PI / 2]]) g.at(sin(ry) * off, 0, cos(ry) * off, ry, () => {
      const n = max(2, round(len / 1.5)), a = len / n; for (let i = 0; i < n + (abs(ry) < 1 || ry === PI ? 1 : 0); i++) g.cyl(-len / 2 + i * a, y - .02, -.03, .125, .115, STOREY + .02, wood, WOOD, { vary: .08 });
      g.box(0, y + STOREY - .30, -.02, len, .24, .20, wood, WOOD); g.box(0, y + STOREY - .06, 0, len + .1, .12, .30, '#3f8a78', PAINT); g.box(0, y, -.01, len, .14, .18, wood, WOOD);
      for (let i = 0; i < n; i++) { const x = -len / 2 + (i + .5) * a, door = k === 0 && ry === 0 && (n % 2 ? i === (n - 1) / 2 : i === n / 2 || i === n / 2 - 1), tall = door || (ry === 0 && k === 0), h = tall ? 1.86 : 1.02, v = tall ? .14 : .92, q = a - .42;
        g.group(() => { g.box(x, y + v, .0, q, h, .07, paper, GLASS, { bevel: .001, vary: 0 }); for (const s of [-1, 0, 1]) g.box(x + s * q / 2, y + v, .03, .07, h, .08, wood, WOOD); for (const s of [0, h]) g.box(x, y + v + s - .03, .03, q + .07, .07, .08, wood, WOOD); const m = round(h / .24); for (let j = 1; j < m; j++) g.box(x, y + v + j * h / m, .035, q, .022, .03, wood, WOOD, { bevel: .003 }); const c = round(q / .20); for (let j = 1; j < c; j++) g.box(x - q / 2 + j * q / c, y + v + .02, .035, .022, h - .04, .03, wood, WOOD, { bevel: .003 }); if (tall) g.box(x, y + v, .045, q, .42, .04, wood, WOOD); }); }
    });
    y += STOREY; if (k < f - 1) { eaves(W, D, y - .22, .86, .62, true); W -= .62; D -= .62; }
  }
  const R = eaves(W, D, y - .10, 1.02, min(W, D) * .42 + .62, false); top = R.h; g.group(() => { g.box(0, top - .06, 0, R.hx * 2 + .3, .30, .30, roof, TILE, { bevel: .07 }); g.box(0, top + .24, 0, R.hx * 2 + .16, .08, .36, '#8b8f97', TILE); }); for (const s of [-1, 1]) g.group(() => { g.box(s * (R.hx + .15), top - .05, 0, .24, .62, .34, roof, TILE, { bevel: .08, rz: -s * .28 }); g.ball(s * (R.hx + .30), top + .56, 0, .17, .15, .17, '#8b8f97', TILE); });
  for (const s of [-1, 1]) g.at(s * (w / 2 + .28), BASE + 1.52, d / 2 + .5, 0, () => g.group(() => { g.ball(0, 0, 0, .19, .23, .19, '#e34a36', GLASS, { vary: 0 }); g.cyl(0, .20, 0, .08, .08, .06, '#3a2c27', PAINT); g.cyl(0, -.27, 0, .08, .08, .06, '#e7bd54', PAINT); g.rod([0, .24, 0], [0, .62, 0], .012, '#3a2c27', PAINT); }));
  return { top: top + .5, smoke: null, w: w + .9, d: d + .9 };
}
const pow4 = x => x * x * x * x;

function mushroom(g, w, d, f, [cap, stem], o) {
  const R = min(w, d) * .5, H = f * STOREY, r = R * .74, y = BASE; for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; g.ball(cos(a) * r * 1.06, .04 + g.r() * .12, sin(a) * r * 1.06, .30 + g.r() * .14, .26 + g.r() * .12, .30, '#a79b8b', STONE, { seg: 7, rows: 5, wobble: .08, vary: .13 }); }
  g.lathe(0, -2.2, 0, [[r * .98, 0], [r * 1.02, 2.2]], '#8a7f72', STONE, { seg: 20 }); const rad = v => r * (1.05 - .24 * sin(v * PI * .85) + .06 * v), prof = []; const n = 6 * f; for (let i = 0; i <= n; i++) prof.push([rad(i / n), y - .2 + (H + .5) * i / n]);
  for (let i = 0; i < n; i++) g.lathe(0, 0, 0, [prof[i], prof[i + 1]], stem, PLASTER, { seg: 26, vary: .015 });
  const C = R * 1.30, top = y + H, hcap = R * 1.02; g.lathe(0, top, 0, [[r * .9, .1], [C * .72, -.10], [C * .97, -.18]].reverse(), '#e9d3b2', STRAW, { seg: 30 });
  g.group(() => { for (let i = 0; i < 26; i++) { const a = i / 26 * PI * 2; g.rod([cos(a) * r * .9, top - .02, sin(a) * r * .9], [cos(a) * C * .92, top - .22, sin(a) * C * .92], .028, '#d9bf98', WOOD, { seg: 5 }); } });
  const pc = []; for (let i = 0; i <= 9; i++) { const a = i / 9 * PI * .5; pc.push([C * cos(a) ** .82, top - .22 + hcap * sin(a) ** 1.05]); } pc[9][0] = .001; pc.unshift([C * .95, top - .30]);
  for (let i = 0; i < pc.length - 1; i++) for (let s = 0; s < 3; s++) g.lathe(0, 0, 0, [pc[i], pc[i + 1]], cap, PAINT, { seg: 12, from: s * PI * 2 / 3, to: (s + 1) * PI * 2 / 3, vary: .012 });
  for (let i = 0; i < 17; i++) { const a = i * 2.39996, e = .16 + .74 * ((i * .618) % 1), th = e * PI * .5, q = C * cos(th) ** .82, h = top - .22 + hcap * sin(th) ** 1.05, s = (.15 + .17 * g.r()) * (R / 2.4); g.at(cos(a) * q, h, sin(a) * q, -a + PI / 2, () => g.ball(0, 0, 0, s * 1.1, s * .24, s, '#fff8ea', PAINT, { seg: 12, vary: .01 }), PI / 2 - th * .94); }
  const at = (a, v, fn) => { const q = rad(v); fn(sin(a) * q, y + v * H, cos(a) * q, a); }; at(0, 0, (x, h, z) => doorAt(g, x, h, z - .02, 0, { color: '#4a7c4e', w: .96, h: 1.78, glass: true })); steps(g, r + .1, 1.35); lantern(g, .8, BASE + 1.55, r + .1);
  for (let k = 0; k < f; k++) for (const a of k ? [0, 1.25, 2.5, 3.78, 5.03] : [1.15, 2.2, 4.1, 5.13]) at(a, (k + .40) / f, (x, h, z) => windowAt(g, x * 1.005, h, z * 1.005, a, .70, .7, { round: true, frame: '#8a5a38' }));
  const s = g.at(C * .44, top + hcap * .56, -C * .28, 0, () => { g.cyl(0, 0, 0, .17, .15, .95, '#8a6a50', PAINT); g.cyl(0, .92, 0, .26, .05, .24, cap, PAINT, { seg: 12 }); }, 0, -.16); for (const [x, z, k] of [[r + .75, .9, .75], [r + 1.05, .35, .5], [-r - .7, 1.0, .62]]) g.at(x, .02, z, 0, () => g.group(() => { g.cyl(0, -.5, 0, .11 * k * 1.4, .09 * k * 1.4, .5 + .55 * k, stem, PLASTER); g.lathe(0, .5 * k, 0, [[.001, -.02], [.33 * k * 1.3, -.02], [.36 * k * 1.3, .05], [.24 * k * 1.3, .24 * k], [.001, .33 * k]], cap, PAINT, { seg: 14 }); }));
  return { top: top + hcap, smoke: [C * .44 + .16, top + hcap * .56 + 1.25, -C * .28], w: r * 2 + .4, d: r * 2 + .4, round: true };
}

function kkokko(g, w, d, f, [body, comb], o) {
  // A sitting hen: the shell is the house, the wings are eaves, the comb is the roof.
  const R = min(w, d) * .5, H = f * STOREY + R * .78, y = BASE, a0 = R * .93; g.lathe(0, -2.2, 0, [[R * .86, 0], [R * .90, 2.3]], '#8a7f72', STONE, { seg: 22 });
  g.group(() => { for (let i = 0; i < 120; i++) { const a = g.r() * PI * 2, q = R * (.92 + g.r() * .16), h = -.10 + g.r() * .62, l = .5 + g.r() * .5; g.rod([cos(a) * q, h, sin(a) * q], [cos(a + l / q) * q * (1 + (g.r() - .5) * .12), h + (g.r() - .5) * .28, sin(a + l / q) * q * (1 + (g.r() - .5) * .12)], .032 + g.r() * .02, ['#c79a55', '#dcb572', '#a87b40', '#e6c98c'][i & 3], STRAW, { seg: 5 }); } });
  const rad = v => a0 * pow(max(0, sin(PI * pow(mix(.21, 1, v), .80))), .60) * (1 - .10 * v), n = 11, hy = v => y - .1 + (H + .1) * v; const light = lin(body).map((c, i) => min(1, c * 1.02 + .05));
  for (let i = 0; i < n; i++) for (let s = 0; s < 4; s++) { const A = [max(.001, rad(i / n)), hy(i / n)], B = [max(.001, rad((i + .5) / n)), hy((i + .5) / n)], C = [max(.001, rad((i + 1) / n)), hy((i + 1) / n)]; g.lathe(0, 0, 0, [A, B, C], body, SOFT, { seg: 9, from: s * PI / 2, to: (s + 1) * PI / 2, vary: .01 }); }
  const on = (a, v, fn) => { const q = rad(v); fn(sin(a) * q, hy(v), cos(a) * q, a); };
  // Belly feathers in scalloped rows.
  for (let j = 0; j < 2 + f; j++) { const v = .13 + j * .105 / f * 1.3, m = 22; for (let i = 0; i < m; i++) { const a = (i + (j % 2) * .5) / m * PI * 2; if (abs(Math.atan2(sin(a), cos(a))) < .52) continue; on(a, v, (x, h, z) => g.at(x, h, z, a, () => g.ball(0, 0, 0, a0 * .168, a0 * .165, .035, light, SOFT, { seg: 10, rows: 6, vary: 0 }), -.14)); } }
  on(0, 0, (x, h, z) => doorAt(g, 0, BASE, z + a0 * .13, 0, { color: comb, w: 1.0, h: 1.72, glass: true, frame: '#fff4dc' })); g.group(() => { g.box(0, BASE, a0 * .88, 1.3, 1.9, .62, body, SOFT, { bevel: .16 }); }); steps(g, a0 + .22, 1.4); lantern(g, .84, BASE + 1.5, a0 + .28);
  // Beak awning, two round eye windows, cheeks.
  const fv = f > 1 ? .70 : .60; on(0, fv, (x, h, z) => { g.at(0, h - .30, z - .06, 0, () => { g.ball(0, .10, .24, .40, .15, .50, '#f08a2c', PAINT, { seg: 14 }); g.ball(0, -.07, .16, .32, .11, .36, '#d86f20', PAINT, { seg: 14 }); }); });
  for (const s of [-1, 1]) { on(s * .54, fv + .04, (x, h, z, a) => { windowAt(g, x * 1.01, h - .34, z * 1.01, a, .68, .68, { round: true, frame: '#fff8e8' }); }); on(s * .82, fv - .085, (x, h, z, a) => g.at(x, h, z, a, () => g.ball(0, 0, 0, .23, .17, .05, '#ff9d86', SOFT, { seg: 12 }))); }
  for (let k = 0; k < f; k++) for (const a of k === f - 1 ? [2.35, 3.93] : [1.2, 2.35, 3.93, 5.08]) on(a, (k + .52) * STOREY / H * .9, (x, h, z) => windowAt(g, x * 1.01, h - .1, z * 1.01, a, .62, .62, { round: true, frame: '#fff8e8' }));
  for (const s of [-1, 1]) g.group(() => { for (let i = 0; i < 4; i++) on(s * (1.40 + i * .23), .40 - i * .035, (x, h, z, a) => g.at(x * 1.04, h, z * 1.04, a, () => g.ball(0, 0, 0, a0 * .27, a0 * (.36 - i * .035), .13, light.map(c => c * (1 - i * .05)), SOFT, { seg: 12, vary: 0 }), .12, s * .30)); });
  g.group(() => { for (let i = 0; i < 5; i++) on(PI + (i - 2) * .26, .46 + .10 * (2 - abs(i - 2)), (x, h, z, a) => g.at(x * 1.07, h, z * 1.07, a, () => g.ball(0, .28, .10, a0 * .15, a0 * .38, .11, light, SOFT, { seg: 10, vary: .02 }), .55)); });
  for (const [z, h, s] of [[.42, .10, .32], [.06, .28, .42], [-.34, .12, .33]]) g.ball(0, y + H * .985 + h * R * .4, z * R * .46, .16 * R * .5, s * R * .56, s * R * .46, comb, SOFT, { seg: 14, vary: .01 });
  return { top: y + H + R * .4, smoke: null, w: a0 * 2 + .3, d: a0 * 2 + .3, round: true };
}
const { pow } = Math;

function seaside(g, w, d, f, [roof, wall], o) {
  footing(g, w + .1, d + .1, ['#d7ccba', '#c8bba6', '#e4dac8', '#bdb09b']); steps(g, d / 2 + .1, 1.6, '#e9e0d0'); let y = BASE, W = w, D = d, ox = 0;
  for (let k = 0; k < f; k++) {
    const last = k === f - 1; g.box(ox, y, 0, W, STOREY, D, wall, PLASTER, { bevel: .11, vary: .01 });
    for (const [len, off, ry] of [[W, D / 2, 0], [W, D / 2, PI], [D, W / 2, PI / 2], [D, W / 2, -PI / 2]]) g.at(ox + sin(ry) * off, 0, cos(ry) * off, ry, () => { for (const x of spread(len, 1.8, .6)) { if (k === 0 && ry === 0 && abs(x) < 1.0) continue; windowAt(g, x, y + .80, .01, 0, .66, 1.12, { arch: true, frame: roof, shutter: k ? null : roof, flowers: g.r() > .45 ? ['#e0437f', '#f27ba6'] : null }); } });
    y += STOREY; const n = 9; for (const [len, off, ry] of [[W, D / 2, 0], [W, D / 2, PI], [D, W / 2, PI / 2], [D, W / 2, -PI / 2]]) g.at(ox + sin(ry) * (off - .09), y - .04, cos(ry) * (off - .09), ry, () => g.box(0, 0, 0, len, .46, .19, wall, PLASTER, { bevel: .08, vary: .01 }));
    if (!last) { const s = .74; ox -= W * (1 - s) / 2 * .9; W *= s; D *= .82; }
  }
  const R = min(W, D) * .36; g.cyl(ox, y, 0, R * 1.05, R * 1.02, .52, wall, PLASTER, { seg: 24 }); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; windowAt(g, ox + sin(a) * R * 1.03, y + .12, cos(a) * R * 1.03, a, .2, .3, { arch: true, frame: roof }); }
  const pr = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * PI / 2; pr.push([max(.001, cos(a) * R), sin(a) * R * .98]); } for (let i = 0; i < 8; i++) g.lathe(ox, y + .5, 0, [pr[i], pr[i + 1]], roof, PAINT, { seg: 28, vary: .015 }); g.cyl(ox, y + .5 + R * .96, 0, .07, .05, .22, '#e7bd54', PAINT); g.ball(ox, y + .5 + R * .96 + .30, 0, .10, .10, .10, '#e7bd54', PAINT);
  doorAt(g, 0, BASE, d / 2 + .01, 0, { color: roof, frame: '#efe6d6', h: 2.0 }); lantern(g, .84, BASE + 1.62, d / 2 + .24);
  for (let i = 0; i < 46; i++) { const t = g.r(), s = 1 - t * .5; g.ball(-w / 2 + .16 + (g.r() - .25) * .85 * s, BASE + .25 + t * 2.5, d / 2 + .10 + g.r() * .14, .16 * s + .05, .13 * s + .05, .11, i % 4 ? ['#dc3d7d', '#ee6b9d', '#f493b6'][i % 3] : '#4f8a3c', SOFT, { seg: 6, rows: 4, vary: .12 }); }
  for (const [x, z] of [[1.12, .5], [-1.12, .5]]) g.at(x, 0, d / 2 + z, 0, () => g.group(() => { g.lathe(0, BASE - .82, 0, [[.001, 0], [.16, 0], [.25, .24], [.19, .44], [.22, .5]], '#d07c4e', TILE, { seg: 14 }); for (let i = 0; i < 9; i++) g.ball((g.r() - .5) * .36, BASE - .2 + g.r() * .30, (g.r() - .5) * .36, .12, .12, .12, i % 3 ? '#5f9a49' : '#f0d469', SOFT, { seg: 6, rows: 4, vary: .13 }); }));
  return { top: y + .7 + R, smoke: null, w, d };
}

function candy(g, w, d, f, [cookie, icing], o) {
  g.group(() => g.box(0, -2.2, 0, w + .2, 2.2 + BASE - .1, d + .2, '#7a4a30', STONE, { bevel: .05 })); for (const [len, off, ry] of [[w + .5, d / 2 + .12, 0], [w + .5, d / 2 + .12, PI], [d + .5, w / 2 + .12, PI / 2], [d + .5, w / 2 + .12, -PI / 2]]) g.at(sin(ry) * off, 0, cos(ry) * off, ry, () => { const n = round(len / .55); for (let i = 0; i < n; i++) g.box(-len / 2 + (i + .5) * len / n, BASE - .62, 0, len / n - .04, .60, .34, ['#5a3322', '#6b3e28', '#4d2b1e'][i % 3], TILE, { bevel: .07 }); });
  steps(g, d / 2 + .2, 1.5, '#f6d9b0'); let y = BASE; const H = STOREY * f, white = '#fffaf2', sweets = [icing, '#ffd257', '#7fd1ae', '#ff8f6b', '#a99bf0'];
  for (let k = 0; k < f; k++) {
    g.box(0, y, 0, w, STOREY, d, cookie, SOFT, { bevel: .10, vary: .02 });
    for (const [len, off, ry] of [[w, d / 2, 0], [w, d / 2, PI], [d, w / 2, PI / 2], [d, w / 2, -PI / 2]]) g.at(sin(ry) * off, 0, cos(ry) * off, ry, () => { for (const x of spread(len, 1.8, .6)) { if (k === 0 && ry === 0 && abs(x) < 1.0) continue; windowAt(g, x, y + .86, .02, 0, .74, .74, { round: true, frame: white }); g.group(() => { for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.ball(x + cos(a) * .53, y + 1.23 + sin(a) * .53, .05, .085, .085, .07, i % 2 ? white : icing, PAINT, { seg: 7, rows: 5 }); } }); }
      const n = round(len / .42); for (let i = 0; i < n; i++) g.ball(-len / 2 + (i + .5) * len / n, y + STOREY - .06, .05, .23, .19, .13, white, PAINT, { seg: 8, rows: 6, vary: .01 }); });
    y += STOREY;
  }
  for (const [a, b] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const n = f * 7; for (let i = 0; i < n; i++) g.at(a * (w / 2 + .01), BASE + i * H / n, b * (d / 2 + .01), i * .7, () => g.cyl(0, 0, 0, .19, .19, H / n + .02, i % 2 ? white : icing, PAINT, { seg: 12, vary: .01 }), .10); g.ball(a * w / 2, BASE + H + .10, b * d / 2, .27, .27, .27, sweets[(a + b * 2 + 5) % 5 | 0], PAINT, { seg: 12 }); }
  doorAt(g, 0, BASE, d / 2 + .02, 0, { color: '#6b3b26', frame: white, glass: true }); for (const s of [-1, 1]) g.at(s * 1.05, 0, d / 2 + .62, 0, () => g.group(() => { g.cyl(0, -.6, 0, .045, .045, 1.9, white, PAINT); g.at(0, 1.5, 0, 0, () => { g.lathe(0, -.07, 0, [[.001, 0], [.36, 0], [.40, .07], [.36, .14], [.001, .14]], s > 0 ? icing : '#7fd1ae', PAINT, { seg: 20 }); for (let i = 0; i < 16; i++) { const r = .04 + i * .019, a = i * .72; g.ball(cos(a) * r, .08, sin(a) * r, .055, .03, .055, white, PAINT, { seg: 6, rows: 4 }); } }, PI / 2); }));
  const p = .92, over = .42; for (const s of [-1, 1]) { gableWall(g, w - .05, y, s * (d / 2 - .1), p, .2, cookie, SOFT); g.at(0, y + .45, s * (d / 2 + .02), s > 0 ? 0 : PI, () => { g.slab(0, 0, 0, Array.from({ length: 24 }, (_, i) => { const t = i / 24 * PI * 2; return [.30 * pow(sin(t), 3), .07 + .26 * cos(t) - .10 * cos(2 * t) - .04 * cos(3 * t) + .17]; }), .09, icing, PAINT); }); }
  const R = gable(g, w, d, y, p, over, white, icing, { sw: .5, sh: .42, mat: PAINT, vary: .03 }); const run = w / 2 + over; for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, t = .12 + g.r() * .74, z = (g.r() - .5) * (d + .3); g.at(s * run * (1 - t), R.eave + R.rise * t + .10, z, 0, () => g.group(() => { const c = sweets[i % 5]; if (i % 3) g.lathe(0, 0, 0, [[.17, 0], [.17, .05], [.13, .20], [.001, .25]], c, PAINT, { seg: 10 }); else g.ball(0, .05, 0, .15, .07, .15, c, PAINT, { seg: 10 }); }), 0, -s * R.a); }
  for (const e of [-1, 1]) for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const t = (i + .3) / 9; g.ball(s * run * (1 - t), R.eave + R.rise * t + .03, e * (R.len / 2 + .05), .16, .16, .12, i % 2 ? white : icing, PAINT, { seg: 8, rows: 6 }); }
  const smoke = [w * .26, R.top + .5, -d * .2]; g.at(w * .26, y + w * .24 * p - .4, -d * .2, 0, () => { for (let i = 0; i < 5; i++) g.cyl(0, i * .36, 0, .25, .25, .36, i % 2 ? white : icing, PAINT, { seg: 14 }); g.ball(0, 1.86, 0, .32, .16, .32, white, PAINT); });
  return { top: R.top, smoke, w: w + .3, d: d + .3 };
}

function castle(g, w, d, f, [stone, flag], o) {
  const c = lin(stone), tones = [stone, '#a89c89', '#cbbfab', '#9a9083']; footing(g, w + .3, d + .3, tones); steps(g, d / 2 + .2, 1.7, '#c5b9a5'); const H = f * STOREY, top = BASE + H;
  g.box(0, BASE - .1, 0, w - .06, H + .1, d - .06, stone, STONE, { bevel: .02, vary: .01 }); const course = (len, fn) => { const rows = round(H / .46); for (let j = 0; j < rows; j++) { let x = -len / 2 + (j % 2 ? 0 : .28); while (x < len / 2 - .15) { const s = min(.55 + g.r() * .42, len / 2 - x); if (g.r() > .30) fn(x + s / 2, BASE + j * H / rows, s - .03, H / rows - .03); x += s; } } };
  for (const [len, off, ry] of [[w, d / 2, 0], [w, d / 2, PI], [d, w / 2, PI / 2], [d, w / 2, -PI / 2]]) g.at(sin(ry) * off, 0, cos(ry) * off, ry, () => {
    course(len, (x, y, s, h) => { if (ry === 0 && abs(x) < .95 && y < BASE + 2.2) return; g.box(x, y, -.03, s, h, .14, tones[floor(g.r() * 4)], STONE, { bevel: .035, jitter: .015, vary: .06 }); });
    for (let k = 0; k < f; k++) for (const x of spread(len, 1.95, .8)) { if (k === 0 && ry === 0 && abs(x) < 1.1) continue; windowAt(g, x, BASE + k * STOREY + .82, .05, 0, .54, 1.12, { arch: true, frame: '#ded3bf' }); }
    g.box(0, top, .06, len + .3, .20, .32, '#cbbfab', STONE); const n = max(3, round(len / .78)); for (let i = 0; i < n; i++) g.box(-len / 2 + (i + .5) * len / n, top + .18, .06, len / n * .58, .52, .30, tones[i % 4], STONE, { bevel: .05 });
  });
  g.box(0, top - .02, 0, w, .10, d, '#8d8272', STONE); const r = max(.62, min(w, d) * .17), corners = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
  corners.forEach(([a, b], i) => { const x = a * w / 2, z = b * d / 2, h = H + 1.0 + (i % 3 === 0 ? 1.0 : 0), rows = round(h / .46); g.cyl(x, -2.2, z, r * 1.12, r * 1.08, 2.2 + BASE, '#8f8577', STONE, { seg: 16 }); for (let j = 0; j < rows; j++) for (let s = 0; s < 4; s++) g.lathe(x, BASE + j * h / rows, z, [[r * .97, 0], [r, .03], [r, h / rows - .03], [r * .97, h / rows]], tones[floor(g.r() * 4)], STONE, { seg: 4, from: (s + (j % 2) * .5) * PI / 2, to: (s + 1 + (j % 2) * .5) * PI / 2 - .03, vary: .05 });
    g.lathe(x, BASE + h, z, [[r * 1.0, -.12], [r * 1.24, 0], [r * 1.24, .18], [r * .9, .2]], '#cbbfab', STONE, { seg: 18 }); const R = r * 1.34, K = r * 2.5, m = 6; for (let j = 0; j < m; j++) g.lathe(x, BASE + h + .14, z, [[R * (1 - j / m) + .05, K * j / m], [max(.001, R * (1 - (j + 1) / m)), K * (j + 1) / m + .02]], flag, TILE, { seg: 18, vary: .06 });
    windowAt(g, x + sin(a * .8 + (b < 0 ? PI : 0)) * r, BASE + h - 1.15, z + b * cos(.8) * r, Math.atan2(a * sin(.8), b * cos(.8)), .34, .68, { arch: true, frame: '#ded3bf' }); const tip = BASE + h + .14 + K; g.group(() => { g.cyl(x, tip - .1, z, .03, .025, .95, '#6a5a4a', WOOD); g.slab(x + .03, tip + .42, z - .01, [[0, 0], [.72, .17], [0, .38]], .025, i % 2 ? '#ffd257' : flag, SOFT); }); });
  doorAt(g, 0, BASE, d / 2 + .10, 0, { color: '#7a4e30', frame: '#ded3bf', w: 1.24, h: 2.12 }); for (const s of [-1, 1]) { lantern(g, s * 1.02, BASE + 1.65, d / 2 + .36); g.slab(s * 1.02 - .24, BASE + H * .55 + .62, d / 2 + .11, [[0, 0], [.24, -.18], [.48, 0], [.48, 1.0], [0, 1.0]], .035, flag, SOFT); }
  return { top: BASE + H + 2 + r * 2.5, smoke: null, w: w + r * 1.4, d: d + r * 1.4 };
}

function cabin(g, w, d, f, [log, roof], o) {
  footing(g, w + .1, d + .1); steps(g, d / 2 + 1.05, 1.6, '#b98d5c', 6); const H = f * STOREY, n = round(H / .30), h = H / n, tones = [log, '#96633a', '#b67e4a', '#86552f'];
  g.group(() => g.box(0, BASE, 0, w - .24, H, d - .24, '#5e3d27', WOOD)); for (let i = 0; i < n; i++) { const y = BASE + (i + .5) * h, a = .27; for (const s of [-1, 1]) { g.rod([-w / 2 - a, y, s * (d / 2 - .06)], [w / 2 + a, y, s * (d / 2 - .06)], h * .54, tones[floor(g.r() * 4)], WOOD, { seg: 9 }); if (i < n - 1) g.rod([s * (w / 2 - .06), y + h / 2, -d / 2 - a], [s * (w / 2 - .06), y + h / 2, d / 2 + a], h * .54, tones[floor(g.r() * 4)], WOOD, { seg: 9 }); for (const e of [-1, 1]) g.group(() => { g.cyl(0, 0, 0, .001, .001, .001, log); }); } }
  for (const [len, off, ry] of [[w, d / 2, 0], [w, d / 2, PI], [d, w / 2, PI / 2], [d, w / 2, -PI / 2]]) g.at(sin(ry) * off, 0, cos(ry) * off, ry, () => { for (let k = 0; k < f; k++) for (const x of spread(len, 1.85, .7)) { if (k === 0 && ry === 0 && abs(x) < 1.05) continue; windowAt(g, x, BASE + k * STOREY + .82, .12, 0, .86, .92, { frame: '#f3dfba', shutter: roof, flowers: g.r() > .4 ? ['#f4c542', '#e8793a', '#fff1d8'] : null }); } });
  doorAt(g, 0, BASE, d / 2 + .11, 0, { color: roof, flat: true, h: 1.95, glass: true }); lantern(g, .84, BASE + 1.6, d / 2 + .34);
  for (let i = 0; i < round(w / .24); i++) g.box(-w / 2 + (i + .5) * w / round(w / .24), BASE - .12, d / 2 + .62, w / round(w / .24) - .015, .09, 1.05, '#b98d5c', WOOD, { vary: .12 }); for (const s of [-1, 1]) { g.cyl(s * (w / 2 - .1), -1.6, d / 2 + 1.05, .10, .10, 1.6 + BASE + 2.15, '#8a5c38', WOOD); for (const e of [.42, .78]) g.rod([s * (w / 2 - .1), BASE + e, d / 2 + 1.05], [s * .85, BASE + e, d / 2 + 1.05], .045, '#a9713f', WOOD); g.cyl(s * .85, BASE - .05, d / 2 + 1.05, .065, .065, .98, '#8a5c38', WOOD); }
  g.at(0, BASE + 2.12, d / 2 + 1.35, 0, () => { g.box(0, -.06, -.70, w + .2, .07, 1.5, '#6d4a34', WOOD); shingles(g, w + .3, 1.52, roof, { sw: .42, sh: .34, mat: WOOD }); }, .26);
  const y = BASE + H, p = .86, over = .55; for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const q = i / 8, len = (w - .2) * (1 - q); if (len > .3) g.rod([-len / 2, y + w / 2 * p * q + .1, s * (d / 2 - .08)], [len / 2, y + w / 2 * p * q + .1, s * (d / 2 - .08)], w / 2 * p / 8 * .56, tones[i % 4], WOOD, { seg: 8 }); }
  windowAt(g, 0, y + w * .11, d / 2 + .10, 0, .66, .66, { round: true, frame: '#f3dfba' }); const R = gable(g, w, d, y, p, over, roof, '#6d4a34', { sw: .44, sh: .38, mat: WOOD, vary: .13 }); const smoke = chimney(g, -w * .30, y + w * .20 * p - .5, -d * .15, 1.9, ['#9b9185', '#877d72', '#b1a698'], .72);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6 - j; i++) g.at(w / 2 + .46, BASE - .30 + j * .22, -d * .28 + (i + j * .5) * .24, PI / 2, () => g.rod([0, 0, -.32], [0, 0, .32], .115, ['#a87a4c', '#8e6038', '#bb8d5b'][(i + j) % 3], WOOD, { seg: 9 })); 
  return { top: R.top, smoke, w: w + .3, d: d + .3 };
}
const makers = { timber, hanok, mushroom, kkokko, seaside, candy, castle, cabin };
export function buildHouse(h) {
  const g = new Carve(h.id * 97 + 13), s = styles[h.style], info = makers[h.style](g, h.w, h.d, h.f, s.palettes[h.hue % 4], h); return { carve: g, info };
}
