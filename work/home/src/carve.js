// A small solid modeller. Each solid belongs to a "piece", so a building can assemble itself.
import * as THREE from 'three';
import { dress, shadowOf, random, clamp, mix } from './shared.js';

export const PLASTER = 0, WOOD = 1, STONE = 2, TILE = 3, GLASS = 4, PAINT = 5, STRAW = 6, SOFT = 7, FLAME = 8;
const cache = new Map();
const lin = hex => { if (Array.isArray(hex)) return hex; let c = cache.get(hex); if (!c) { const k = new THREE.Color(hex); c = [k.r, k.g, k.b]; cache.set(hex, c); } return c; };
const v3 = new THREE.Vector3(), n3 = new THREE.Vector3(), nm = new THREE.Matrix3();

export class Carve {
  constructor(seed = 1) { this.p = []; this.n = []; this.c = []; this.m = []; this.u = []; this.q = []; this.i = []; this.r = random(seed); this.stack = [new THREE.Matrix4()]; this.held = 0; this.pieces = 0; this.shade = 0; }
  get top() { return this.stack[this.stack.length - 1]; }
  at(x, y, z, ry, fn, rx = 0, rz = 0, s = 1) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), typeof s === 'number' ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s));
    this.stack.push(this.top.clone().multiply(m)); fn(this); this.stack.pop(); return this;
  }
  group(fn) { if (!this.held) this.pieces++; this.held++; fn(this); this.held--; return this; }
  begin() { if (!this.held) this.pieces++; return this.p.length / 3; }
  tone(hex, vary = 0) { const c = lin(hex); if (!vary) return c; const k = 1 + (this.r() - .5) * vary * 2, w = (this.r() - .5) * vary * .5; return [c[0] * k * (1 + w), c[1] * k, c[2] * k * (1 - w)]; }
  vert(x, y, z, nx, ny, nz, c, mat, u = 0, v = 0) {
    v3.set(x, y, z).applyMatrix4(this.top); nm.setFromMatrix4(this.top); n3.set(nx, ny, nz).applyMatrix3(nm).normalize();
    this.p.push(v3.x, v3.y, v3.z); this.n.push(n3.x, n3.y, n3.z); this.c.push(c[0], c[1], c[2]); this.m.push(mat); this.u.push(u, v); this.q.push(this.pieces);
  }
  quad(a, b, c, d, col, mat = PAINT, uv) {
    const k = this.begin(), ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const t = typeof col === 'string' ? lin(col) : col, U_ = uv || [0, 0, Math.hypot(ux, uy, uz), Math.hypot(wx, wy, wz)];
    this.vert(...a, nx, ny, nz, t, mat, U_[0], U_[1]); this.vert(...b, nx, ny, nz, t, mat, U_[2], U_[1]); this.vert(...c, nx, ny, nz, t, mat, U_[2], U_[3]); this.vert(...d, nx, ny, nz, t, mat, U_[0], U_[3]);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  // Chamfered block centred on x and z, resting on y.
  box(x, y, z, w, h, d, col, mat = WOOD, o = {}) {
    const b = Math.min(o.bevel ?? .025, w * .3, h * .3, d * .3), t = this.tone(col, o.vary ?? .06);
    const go = () => {
      const X = w / 2, Y = h / 2, Z = d / 2, k0 = this.begin(), s = [];
      const corner = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
      const j = o.jitter ? corner.map(() => [(this.r() - .5) * o.jitter, (this.r() - .5) * o.jitter, (this.r() - .5) * o.jitter]) : null;
      corner.forEach(([a, e, f], i) => { const J = j ? j[i] : [0, 0, 0]; s.push([[a * X + J[0], e * (Y - b) + J[1], f * (Z - b) + J[2]], [a * (X - b) + J[0], e * Y + J[1], f * (Z - b) + J[2]], [a * (X - b) + J[0], e * (Y - b) + J[1], f * Z + J[2]]]); });
      const long = w >= h && w >= d ? 0 : h >= d ? 1 : 2, uv = P => long === 0 ? [P[0], P[1] + P[2]] : long === 1 ? [P[1], P[0] + P[2]] : [P[2], P[0] + P[1]];
      this.pieces++; this.held++;
      const poly = (pts, N) => { const k = this.p.length / 3; for (const P of pts) { const q = uv(P); this.vert(P[0], P[1] + Y, P[2], ...N, t, mat, q[0], q[1]); } for (let i = 1; i < pts.length - 1; i++) this.i.push(k, k + i, k + i + 1); };
      const F = [[0, [0, 4, 7, 3], [-1, 0, 0]], [0, [5, 1, 2, 6], [1, 0, 0]], [1, [0, 1, 5, 4], [0, -1, 0]], [1, [7, 6, 2, 3], [0, 1, 0]], [2, [1, 0, 3, 2], [0, 0, -1]], [2, [4, 5, 6, 7], [0, 0, 1]]];
      for (const [ax, ids, N] of F) { if (o.open && N[1] === -1) continue; poly(ids.map(i => s[i][ax]), N); }
      if (b > .004) {
        const E = [[0, 3, 0, 2], [1, 2, 0, 2], [4, 7, 0, 2], [5, 6, 0, 2], [0, 4, 0, 1], [1, 5, 0, 1], [3, 7, 0, 1], [2, 6, 0, 1], [0, 1, 1, 2], [3, 2, 1, 2], [4, 5, 1, 2], [7, 6, 1, 2]];
        for (const [i, e, a1, a2] of E) {
          const N = [0, 0, 0]; N[a1] = corner[i][a1] * .7071; N[a2] = corner[i][a2] * .7071; const pts = [s[i][a1], s[e][a1], s[e][a2], s[i][a2]];
          const A = pts[0], B = pts[1], C = pts[2], cx = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), cy = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), cz = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]);
          poly(cx * N[0] + cy * N[1] + cz * N[2] < 0 ? pts.reverse() : pts, N);
        }
        // Soft, wide bevels leave a hole at each corner big enough to see through.
        if (b > .03) corner.forEach((q, i) => poly(q[0] * q[1] * q[2] > 0 ? s[i] : [s[i][0], s[i][2], s[i][1]], q.map(v => v * .57735)));
      }
      this.held--; if (this.held) this.pieces--;
      return k0;
    };
    if (o.ry || o.rx || o.rz) this.at(x, y, z, o.ry || 0, go, o.rx || 0, o.rz || 0); else this.at(x, y, z, 0, go);
    return this;
  }
  // Surface of revolution. profile is [radius, y] from bottom to top.
  lathe(x, y, z, profile, col, mat = PAINT, o = {}) {
    const seg = o.seg || 14, t = typeof col === 'function' ? null : this.tone(col, o.vary ?? .04);
    this.at(x, y, z, o.ry || 0, () => {
      const k = this.begin(), a0 = o.from || 0, a1 = o.to || Math.PI * 2, m = profile.length;
      for (let j = 0; j < m; j++) {
        const [r, h] = profile[j], p = profile[Math.max(0, j - 1)], q = profile[Math.min(m - 1, j + 1)], dr = q[0] - p[0], dh = q[1] - p[1], l = Math.hypot(dr, dh) || 1;
        for (let i = 0; i <= seg; i++) {
          const a = a0 + (a1 - a0) * i / seg, c = Math.cos(a), s = Math.sin(a), wob = o.wobble ? 1 + o.wobble * Math.sin(a * 3 + j) : 1, tn = t || (typeof col(a, h, j) === 'string' ? lin(col(a, h, j)) : col(a, h, j));
          this.vert(c * r * wob, h, s * r * wob, c * dh / l, -dr / l, s * dh / l, tn, mat, a * Math.max(r, .2), h);
        }
      }
      const w = seg + 1; for (let j = 0; j < m - 1; j++) for (let i = 0; i < seg; i++) { const a = k + j * w + i; this.i.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
    }, o.rx || 0, o.rz || 0);
    return this;
  }
  cyl(x, y, z, r0, r1, h, col, mat = WOOD, o = {}) { const b = Math.min(.03, r0 * .3, h * .2); return this.lathe(x, y, z, [[0, 0], [r0 - b, 0], [r0, b], [r1, h - b], [Math.max(0, r1 - b), h], [0, h]], col, mat, { seg: 10, ...o }); }
  ball(x, y, z, rx, ry, rz, col, mat = SOFT, o = {}) {
    const n = o.rows || 7, pr = []; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + Math.PI * i / n; pr.push([Math.cos(a), Math.sin(a)]); }
    return this.at(x, y, z, o.ry || 0, () => this.lathe(0, 0, 0, pr, col, mat, { seg: o.seg || 10, vary: o.vary, wobble: o.wobble }), o.rx || 0, o.rz || 0, [rx, ry, rz]);
  }
  rod(a, b, r, col, mat = WOOD, o = {}) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    this.stack.push(this.top.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(...a), q, new THREE.Vector3(1, 1, 1)))); this.cyl(0, 0, 0, r, o.r1 ?? r, l, col, mat, { seg: 8, ...o }); this.stack.pop(); return this;
  }
  // Extruded outline in the x-y plane, facing +z.
  slab(x, y, z, pts, depth, col, mat = PAINT, o = {}) {
    const shape = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); for (const h of o.holes || []) shape.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(...p))));
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 6 }), P = g.attributes.position, N = g.attributes.normal, t = this.tone(col, o.vary ?? .03);
    this.at(x, y, z, o.ry || 0, () => { const k = this.begin(); for (let i = 0; i < P.count; i++) { this.vert(P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i), t, mat, P.getX(i), P.getY(i)); this.i.push(k + i); } }, o.rx || 0, o.rz || 0); g.dispose(); return this;
  }
  // Parametric sheet with thickness, both sides visible.
  sheet(fn, nu, nv, col, mat = TILE, thick = .06) {
    const k = this.begin(), t = typeof col === 'string' ? lin(col) : col, e = .002, w = nu + 1, a = new THREE.Vector3(), b = new THREE.Vector3();
    for (const side of [1, -1]) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, P = fn(u, v), A = fn(Math.min(1, u + e), v), B = fn(Math.max(0, u - e), v), C = fn(u, Math.min(1, v + e)), D = fn(u, Math.max(0, v - e));
      a.set(A[0] - B[0], A[1] - B[1], A[2] - B[2]); b.set(C[0] - D[0], C[1] - D[1], C[2] - D[2]); a.cross(b).normalize(); if (a.y < 0) a.negate();
      const y = side > 0 ? 0 : -thick; this.vert(P[0], P[1] + y, P[2], a.x * side, a.y * side, a.z * side, t, mat, u * 4, v * 4);
    }
    const flip = (() => { const P = fn(.5, .5), A = fn(.51, .5), C = fn(.5, .51); return (A[2] - P[2]) * (C[0] - P[0]) - (A[0] - P[0]) * (C[2] - P[2]) < 0; })();
    for (const [side, off] of [[1, 0], [-1, w * (nv + 1)]]) for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = k + off + j * w + i; if ((side > 0) !== flip) this.i.push(q, q + 1, q + w, q + 1, q + w + 1, q + w); else this.i.push(q, q + w, q + 1, q + 1, q + w, q + w + 1); }
    return this;
  }
  geometry(o = {}) {
    const n = this.p.length / 3, count = this.pieces + 1, lo = new Float32Array(count * 3).fill(1e9), hi = new Float32Array(count * 3).fill(-1e9); let y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < n; i++) { const q = this.q[i] * 3; for (let a = 0; a < 3; a++) { const v = this.p[i * 3 + a]; if (v < lo[q + a]) lo[q + a] = v; if (v > hi[q + a]) hi[q + a] = v; } }
    for (let q = 0; q < count; q++) if (hi[q * 3] > -1e8) { const y = (lo[q * 3 + 1] + hi[q * 3 + 1]) / 2; y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    y0 = Math.max(y0, -.2);
    const home = new Float32Array(n * 4), rnd = random(9), late = Array.from({ length: count }, () => rnd());
    for (let i = 0; i < n; i++) { const q = this.q[i], y = (lo[q * 3 + 1] + hi[q * 3 + 1]) / 2; home[i * 4] = (lo[q * 3] + hi[q * 3]) / 2; home[i * 4 + 1] = y; home[i * 4 + 2] = (lo[q * 3 + 2] + hi[q * 3 + 2]) / 2; home[i * 4 + 3] = clamp((y - y0) / (y1 - y0 || 1)) * .72 + late[q] * .28; }
    const g = new THREE.BufferGeometry(); const f = (a, s) => new THREE.BufferAttribute(new Float32Array(a), s);
    g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3)); g.setAttribute('grain', f(this.u, 2)); g.setAttribute('kind', f(this.m, 1)); g.setAttribute('home', new THREE.BufferAttribute(home, 4));
    g.setIndex(n > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.i), 1) : new THREE.BufferAttribute(new Uint16Array(this.i), 1)); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.4; return g;
  }
}

const assemble = {
  vertexPars: 'attribute vec4 home;attribute float kind;attribute vec2 grain;uniform float uBuild,uBurst;varying float vKind;varying vec2 vGrain;varying vec3 vLocal;',
  vertex: `vKind=kind;vGrain=grain;vLocal=position;
    if(uBuild<.999){ float s=clamp((uBuild*1.34-home.w)/.34,0.,1.); float b=1.+2.2*pow(s-1.,3.)+1.2*pow(s-1.,2.); vec3 off=position-home.xyz; float w=1.-s; float r1=hash21(home.xz*3.1+home.y),r2=hash21(home.zx*1.7+home.y*2.);
      float a=w*w*(r1-.5)*5.; off.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*off.xz;
      vec3 fly=vec3(home.x*.42+(r1-.5)*2.4,1.7+r2*2.2+home.y*.12,home.z*.42+(r2-.5)*2.4)*w*w*mix(1.,1.5,uBurst); transformed=home.xyz+off*(s<=0.?0.:b)+fly; }`
};
const paint = {
  fragmentPars: 'uniform float uLamp,uChosen;varying float vKind;varying vec2 vGrain;varying vec3 vLocal;float glassy=0.,flamey=0.;',
  surface: `
    float k=floor(vKind+.5); vec3 lp=vLocal; vec3 an=abs(wn);
    vec2 wall=an.y>.7?lp.xz:vec2(lp.x+lp.z,lp.y);
    vec4 a1=texture2D(uNoise,wall*.13),a2=texture2D(uNoise,wall*.61);
    if(k<.5){ diffuseColor.rgb*=.87+.17*a1.r+.10*a2.g; float worn=smoothstep(.66,.80,a1.g+a2.r*.2); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.78,.68),worn*.55); }
    else if(k<1.5){ float g=texture2D(uNoise,vec2(vGrain.x*.10,vGrain.y*1.6)).r,g2=texture2D(uNoise,vec2(vGrain.x*.28,vGrain.y*4.5)).g; diffuseColor.rgb*=.74+.34*g+.18*g2; roughnessFactor=.78; }
    else if(k<2.5){ diffuseColor.rgb*=.76+.30*a2.r+.16*texture2D(uNoise,wall*2.3).a; float moss=smoothstep(.58,.76,a1.g)*smoothstep(1.6,-.2,lp.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.31,.12),moss*.42*(1.-uSnow)); roughnessFactor=.92; }
    else if(k<3.5){ diffuseColor.rgb*=.84+.24*a2.g; roughnessFactor=.62; }
    else if(k<4.5){ glassy=1.; float fr=pow(1.-max(0.,dot(normalize(cameraPosition-vWP),wn)),2.); diffuseColor.rgb=mix(diffuseColor.rgb*.55,uSkyLow_*.75,.22+.5*fr)*(1.-uLamp*.7); roughnessFactor=.18; }
    else if(k<5.5){ diffuseColor.rgb*=.93+.10*a2.r; roughnessFactor=.55; }
    else if(k<6.5){ float s=texture2D(uNoise,vec2(wall.x*2.6,wall.y*.35)).g; diffuseColor.rgb*=.66+.62*s; roughnessFactor=1.; }
    else if(k<7.5){ diffuseColor.rgb*=.94+.10*a2.g; roughnessFactor=.85; }
    else { flamey=1.; }
    float foot=smoothstep(-.1,1.0,lp.y); diffuseColor.rgb*=mix(.80,1.,foot);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.10+vec3(.045,.036,.010),uChosen);`,
  emissive: `
    totalEmissiveRadiance+=glassy*vec3(1.75,.98,.36)*uLamp*(.80+.30*texture2D(uNoise,vLocal.xy*.7+.3).r)*(.95+.05*sin(uTime*3.+vLocal.x*4.));
    totalEmissiveRadiance+=flamey*diffuseColor.rgb*mix(.35,2.6,uNight);`
};
// Indoors nothing gathers snow; a see-through copy is used for the wall nearest the camera.
export function builderMaterial(o = {}) {
  const uniforms = { uBuild: { value: 1 }, uBurst: { value: 0 }, uLamp: { value: 0 }, uChosen: { value: 0 } };
  const spec = { ...assemble, ...paint, uniforms, ...(o.indoor ? { snow: 0 } : {}), key: o.indoor ? 'indoor' : 'built', fragmentPars: paint.fragmentPars + 'uniform vec3 uSkyLow;\n#define uSkyLow_ uSkyLow\n' };
  const mat = dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: THREE.FrontSide }), spec);
  const depth = shadowOf({ ...assemble, uniforms, key: 'built' }, { side: THREE.DoubleSide });
  return { mat, depth, uniforms };
}
export function built(carve, o = {}) {
  const { mat, depth, uniforms } = builderMaterial(o), m = new THREE.Mesh(carve.geometry(o), mat); m.customDepthMaterial = depth; m.castShadow = m.receiveShadow = true; m.uniforms = uniforms; return m;
}
export { lin, clamp, mix };

