// Wallpapers and floors. Each room keeps two words, one for its walls and one for its floor.
import { WOOD, PLASTER, STONE, TILE, SOFT, PAINT, FLAME } from './carve.js';
import { disc, starShape } from './goods.js';
const { round, max, min, sin, cos, PI } = Math;
export const papers = {
  mint: { name: '초록 줄무늬', wall: '#cfe0c4', two: '#dfecd5', dado: '#f3ead6', curtain: '#f2b84a', pattern: 'stripe' },
  pink: { name: '분홍 줄무늬', wall: '#ffd3da', two: '#ffe5e9', dado: '#fff5ec', curtain: '#9db8e6', pattern: 'stripe' },
  sky: { name: '구름 하늘', wall: '#bfe0f3', two: '#ffffff', dado: '#f7f3e6', curtain: '#ffd98a', pattern: 'cloud' },
  butter: { name: '노란 물방울', wall: '#ffe7a6', two: '#fffaf0', dado: '#fff6e2', curtain: '#8fc9a4', pattern: 'dot' },
  lilac: { name: '보라 꽃무늬', wall: '#ddd0f3', two: '#fff4ff', dado: '#faf3ff', curtain: '#f29ab8', pattern: 'flower' },
  aqua: { name: '물빛 타일', wall: '#d8f1ee', two: '#9fd8d0', dado: '#9fd8d0', curtain: '#ffffff', pattern: 'tile' },
  brick: { name: '벽돌', wall: '#d98f73', two: '#e6a488', dado: '#a9704c', curtain: '#fff1d6', pattern: 'brick' },
  log: { name: '통나무', wall: '#cb9a63', two: '#b98350', dado: '#a9713f', curtain: '#e9785f', pattern: 'plank' },
  star: { name: '별빛 벽지', wall: '#5a6db4', two: '#ffe08a', dado: '#7c8fd0', curtain: '#ffd98a', pattern: 'star', gift: true },
  wave: { name: '물결 벽지', wall: '#a9dcf0', two: '#e6f7fd', dado: '#5fb6dc', curtain: '#fff3d0', pattern: 'wave', gift: true }
};
export const floors = {
  oak: { name: '따뜻한 마루', c: '#c99058', kind: 'plank' }, pale: { name: '밝은 마루', c: '#e2bd8e', kind: 'plank' }, cocoa: { name: '코코아 마루', c: '#8f6040', kind: 'plank' },
  check: { name: '민트 타일', c: '#fff6e6', d: '#9fd0c8', kind: 'tile' }, candy: { name: '딸기 타일', c: '#fff6f2', d: '#ffb6c6', kind: 'tile' }, stone: { name: '돌바닥', c: '#cfc6b8', d: '#bdb3a4', kind: 'stone' },
  carpet: { name: '폭신 카펫', c: '#9ec2e8', d: '#c3daf2', kind: 'carpet' }, meadow: { name: '풀밭 카펫', c: '#a8cf83', d: '#fff3b8', kind: 'carpet' }, cloud: { name: '구름 바닥', c: '#ffffff', d: '#d9e8fb', kind: 'cloud', gift: true }, sand: { name: '모래 바닥', c: '#f3dcab', d: '#fbeccb', kind: 'sand', gift: true }
};
// Floor for a list of cells that share one covering. The walking surface is always at .04.
export function layFloor(g, id, cells) {
  const f = floors[id], on = new Set(cells.map(c => c.join())), has = (x, z) => on.has(x + ',' + z);
  if (f.kind === 'plank') { for (const [x, z] of cells) { if (has(x, z - 1)) continue; let e = z; while (has(x, e)) e++; for (let i = 0; i < 3; i++) { let q = z - g.r() * 1.2; while (q < e) { const l = 1.2 + g.r() * 1.1, a = max(q, z), b = min(q + l, e); if (b > a + .02) g.box(x + (i + .5) / 3, 0, (a + b) / 2, 1 / 3 - .012, .04, b - a - .012, f.c, WOOD, { bevel: .008, vary: .10 }); q += l; } } } return; }
  for (const [x, z] of cells) {
    if (f.kind === 'tile') for (let i = 0; i < 4; i++) { const u = i & 1, v = i >> 1; g.box(x + .25 + u * .5, 0, z + .25 + v * .5, .488, .04, .488, (u + v) % 2 ? f.c : f.d, TILE, { bevel: .01, vary: .02 }); }
    else if (f.kind === 'stone') { const s = (x * 7 + z * 3 & 1) * .16 + .42; for (const [a, b, c, d] of [[0, 0, s, s], [s, 0, 1, 1 - s], [0, s, s, 1], [s, 1 - s, 1, 1]]) g.box(x + (a + c) / 2, 0, z + (b + d) / 2, c - a - .025, .04, d - b - .025, (a + b) % 2 ? f.d : f.c, STONE, { bevel: .012, vary: .08 }); }
    else if (f.kind === 'carpet') { g.box(x + .5, 0, z + .5, 1.002, .04, 1.002, f.c, SOFT, { bevel: 0, vary: 0 }); for (const [u, v] of [[.25, .25], [.75, .75]]) g.lathe(x + u, .036, z + v, [[.07, 0], [.06, .010], [.001, .011]], f.d, SOFT, { seg: 10, vary: 0 }); }
    else if (f.kind === 'sand') {
      g.box(x + .5, 0, z + .5, 1.002, .034, 1.002, f.c, SOFT, { bevel: 0, vary: .012 }); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) g.at(x + .25 + j * .5, .034, z + .25 + i * .5 + sin((x + j * .5) * 2.1 + i * 2 + z) * .07, cos((x + j * .5) * 2.1 + i * 2 + z) * -.28, () => disc(g, 0, 0, 0, .235, .042, f.d, .003, 10)); const k = (x * 73 + z * 151 & 1023) % 11, u = x + .32 + g.r() * .36, v = z + .32 + g.r() * .36;
      if (k === 3) g.at(u, .036, v, 0, () => g.slab(0, 0, 0, starShape(.10, .045), .014, '#ff9a6b', SOFT, { vary: 0 }), -PI / 2, g.r() * 6); else if (k === 7) g.at(u, .036, v, g.r() * 6, () => { for (let i = 0; i < 5; i++) g.ball(sin((i - 2) * .5) * .045, .004, cos((i - 2) * .5) * .045, .018, .012, .05, i % 2 ? '#fff3ea' : '#ffb0c4', SOFT, { seg: 6, rows: 4, ry: (i - 2) * .5, vary: 0 }); });
    }
    else { g.box(x + .5, 0, z + .5, 1.002, .034, 1.002, f.d, SOFT, { bevel: 0, vary: 0 }); for (let i = 0; i < 4; i++) g.ball(x + .25 + (i & 1) * .5 + (g.r() - .5) * .2, .012, z + .25 + (i >> 1) * .5 + (g.r() - .5) * .2, .27 + g.r() * .08, .036, .25 + g.r() * .08, i % 3 ? f.c : '#eef5ff', SOFT, { seg: 14, rows: 6, vary: 0 }); }
  }
}
// One face of a wall, drawn in the x-y plane looking towards +z. free(u, half, y) says whether a spot is clear of openings.
export function paperFace(g, id, u0, u1, H, T, free) {
  const p = papers[id], len = u1 - u0, d = T + .004, y0 = .92, y1 = H - .12, seed = Math.abs(Math.round(u0 * 13 + u1 * 7)) % 5;
  const grid = (sx, sy, f) => { const n = max(1, round(len / sx)); for (let i = 0; i < n; i++) for (let j = 0, y = y0 + sy * .45; y < y1 - .08; j++, y += sy) { const u = u0 + (i + (j % 2 ? .75 : .25)) * len / n; if (u > u0 + .1 && u < u1 - .1 && free(u, .16, y)) f(u, y, i * 3 + j + seed); } };
  if (p.pattern === 'stripe') { const n = max(1, round(len / .42)); for (let i = 0; i < n; i++) { const q = u0 + (i + .5) * len / n; if (free(q, .10, -1)) g.box(q, .82, d, .16, H - .9, .008, p.two, PLASTER, { bevel: 0, vary: 0 }); } }
  else if (p.pattern === 'dot') grid(.52, .34, (u, y) => g.ball(u, y, d, .055, .055, .008, p.two, PLASTER, { seg: 12, rows: 4, vary: 0 }));
  else if (p.pattern === 'cloud') grid(1.35, .62, (u, y, k) => { if (k % 5 === 4) return; for (const [a, b, r] of [[-.13, 0, .10], [.02, .05, .14], [.17, 0, .09]]) g.ball(u + a, y + b, d, r, r * .8, .010, p.two, PLASTER, { seg: 14, rows: 4, vary: 0 }); });
  else if (p.pattern === 'flower') grid(.70, .44, (u, y, k) => { for (let i = 0; i < 5; i++) g.ball(u + cos(i * 1.257) * .05, y + sin(i * 1.257) * .05, d, .034, .034, .008, k % 2 ? p.two : '#f4b6d2', PLASTER, { seg: 8, rows: 4, vary: 0 }); g.ball(u, y, d + .004, .026, .026, .01, '#ffd257', PLASTER, { seg: 8, rows: 4, vary: 0 }); });
  else if (p.pattern === 'star') grid(.78, .46, (u, y, k) => g.at(u, y, T, 0, () => g.slab(0, 0, 0, starShape(k % 3 ? .055 : .095), .012, p.two, FLAME, { vary: 0 }), 0, k));
  // Rows of waves, one behind another, with a small fish now and then.
  else if (p.pattern === 'wave') grid(.56, .27, (u, y, k) => { const fish = k % 13 === 5, R = .25; if (!free(u, R, y)) return; g.at(u, y - .05, d, 0, () => { for (const [a, b] of fish ? [] : [[R, R - .035], [R - .085, R - .12], [R - .165, R - .19]]) g.lathe(0, 0, 0, [[a, 0], [b, 0]], p.two, PLASTER, { rx: PI / 2, seg: 10, from: PI, to: PI * 2, vary: 0 }); if (fish) { const c = k % 2 ? '#ff9a5c' : '#ffd257'; g.ball(0, .10, 0, .10, .062, .010, c, PLASTER, { seg: 12, rows: 4, vary: 0 }); g.slab(-.07, .10, 0, [[0, 0], [-.09, .055], [-.09, -.055]], .006, c, PLASTER, { vary: 0 }); g.ball(.05, .118, .009, .012, .012, .004, '#2d2a2e', PLASTER, { seg: 6, rows: 4, vary: 0 }); } }); });
  else if (p.pattern === 'tile') { const n = max(1, round(len / .36)); for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) { const u = u0 + (i + .5) * len / n, y = y0 + j * .34; if (y + .32 < y1 + .1 && free(u, len / n / 2, y + .16)) g.box(u, y, T + .006, len / n - .02, .32, .014, (i + j) % 7 === 3 ? p.two : '#eefaf8', TILE, { bevel: .005, vary: .01 }); } }
  else if (p.pattern === 'brick') { const n = max(1, round(len / .46)); for (let j = 0; j < 11; j++) for (let i = 0; i <= n; i++) { const a = max(u0, u0 + (i - (j % 2) * .5) * len / n), b = min(u1, u0 + (i + 1 - (j % 2) * .5) * len / n), y = y0 + j * .155; if (b - a < .08 || y + .14 > H - .02 || !free((a + b) / 2, (b - a) / 2, y + .07)) continue; g.box((a + b) / 2, y, T + .006, b - a - .02, .138, .02, g.r() < .3 ? p.two : p.wall, STONE, { bevel: .006, vary: .08 }); } }
  else if (p.pattern === 'plank') for (let j = 0; j < 8; j++) { const y = y0 + j * .225; if (y + .2 > H) break; let a = u0; while (a < u1 - .05) { const b = min(u1, a + 1.1 + g.r() * .8); const m = (a + b) / 2; if (free(m, (b - a) / 2, y + .1)) g.box(m, y, T + .008, b - a - .01, .212, .024, j % 2 ? p.wall : p.two, WOOD, { bevel: .01, vary: .07 }); a = b; } }
  // Panelling, rail and skirting.
  const m = max(1, round(len / .34)); for (let i = 0; i < m; i++) { const q = u0 + (i + .5) * len / m; if (free(q, .1, .4)) g.box(q, 0, T + .015, len / m - .012, .80, .03, p.dado, WOOD, { bevel: .008, vary: .03 }); }
  const n = max(1, round(len / .5)); for (let i = 0; i < n; i++) { const q = u0 + (i + .5) * len / n; if (free(q, .1, .8)) g.box(q, .80, T + .03, len / n + .002, .07, .07, p.pattern === 'plank' || p.pattern === 'brick' ? '#8a5c38' : '#fff4e0', WOOD, { bevel: 0, vary: 0 }); } void PAINT;
}
