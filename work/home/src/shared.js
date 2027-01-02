// Shared uniforms, tileable noise and the material wrapper used by every island mesh.
import * as THREE from 'three';

// One world is WORLD units wide. REACH is as far from the middle as a hand may draw or build.
export const WORLD = 240, HALF = WORLD / 2, GRID = 640, MASK = 1280, GLOW = 512, REACH = HALF - 12;

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export function random(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y);
  let u = x - i, v = y - j;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}
export const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1 + 7, y * 2.1 + 3) * .29 + noise(x * 4.3 + 1, y * 4.3 + 9) * .16;

// R fbm, G second fbm, B distance to cell edge, A fine grain. Everything repeats at the border.
function makeNoise() {
  const n = 256, data = new Uint8Array(n * n * 4);
  const table = new Float32Array(4096); const r = random(91);
  for (let i = 0; i < 4096; i++) table[i] = r();
  const lat = (x, y, p, s) => table[(((x % p + p) % p) + ((y % p + p) % p) * 61 + s * 977) & 4095];
  const tile = (x, y, p, s) => {
    const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j;
    u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    return mix(mix(lat(i, j, p, s), lat(i + 1, j, p, s), u), mix(lat(i, j + 1, p, s), lat(i + 1, j + 1, p, s), u), v);
  };
  const octave = (x, y, s) => tile(x * 4, y * 4, 4, s) * .46 + tile(x * 8, y * 8, 8, s + 1) * .27 + tile(x * 16, y * 16, 16, s + 2) * .17 + tile(x * 32, y * 32, 32, s + 3) * .10;
  const cells = 9;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n, v = y / n, k = (y * n + x) * 4;
    const wx = u * cells + (octave(u, v, 20) - .5) * 1.1, wy = v * cells + (octave(u, v, 30) - .5) * 1.1;
    let a = 9, b = 9; const cx = Math.floor(wx), cy = Math.floor(wy);
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const gx = cx + i, gy = cy + j;
      const d = Math.hypot(gx + lat(gx, gy, cells, 5) - wx, gy + lat(gx, gy, cells, 6) - wy);
      if (d < a) { b = a; a = d; } else if (d < b) b = d;
    }
    data[k] = clamp((octave(u, v, 1) - .5) * 1.75 + .5) * 255;
    data[k + 1] = clamp((octave(u, v, 11) - .5) * 1.75 + .5) * 255;
    data[k + 2] = clamp((b - a) * 1.25) * 255;
    data[k + 3] = (tile(u * 64, v * 64, 64, 3) * .5 + tile(u * 128, v * 128, 128, 4) * .5) * 255;
  }
  return texture(data, n);
}
function texture(data, n) {
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
// Rounded stones for the paths: RGB colour variation, A relief.
function makeStones() {
  const n = 512, data = new Uint8Array(n * n * 4), cells = 9, r = random(17);
  const pts = Array.from({ length: cells * cells }, () => [r() * .72 + .14, r() * .72 + .14, r(), r()]);
  const at = (x, y) => pts[((x % cells + cells) % cells) + ((y % cells + cells) % cells) * cells];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n * cells, v = y / n * cells, cx = Math.floor(u), cy = Math.floor(v), k = (y * n + x) * 4;
    let a = 9, b = 9, id;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const p = at(cx + i, cy + j), dx = cx + i + p[0] - u, dy = cy + j + p[1] - v;
      const d = Math.sqrt(dx * dx * 1.05 + dy * dy);
      if (d < a) { b = a; a = d; id = p; } else if (d < b) b = d;
    }
    const e = smooth(.04, .30, b - a), dome = e * (1 - .34 * a * a);
    const tone = .60 + .28 * id[2] + (hash(x * .37, y * .41) - .5) * .045;
    data[k] = clamp(tone * (1 + .07 * (id[3] - .5)) * mix(.42, 1, e)) * 255;
    data[k + 1] = clamp(tone * .965 * mix(.40, 1, e)) * 255;
    data[k + 2] = clamp(tone * (.90 - .08 * (id[3] - .5)) * mix(.37, 1, e)) * 255;
    data[k + 3] = dome * 255;
  }
  return texture(data, n);
}

const color = h => new THREE.Color(h);
export const U = {
  uTime: { value: 0 }, uSnow: { value: 0 }, uNight: { value: 0 }, uWind: { value: 1 },
  uHeight: { value: null }, uMask: { value: null }, uGlow: { value: null }, uFlow: { value: null },
  uNoise: { value: null }, uStones: { value: null }, uSea: { value: 0 },
  uGrassA: { value: color('#5f8f3a') }, uGrassB: { value: color('#8fb54c') }, uGrassC: { value: color('#3f7434') },
  uSun: { value: new THREE.Vector3(.5, .8, .3) }, uSunColor: { value: color('#fff0d4') },
  uSkyTop: { value: color('#5b9ee0') }, uSkyLow: { value: color('#dcebf0') }, uFogColor: { value: color('#c8dfe8') },
  uCloud: { value: color('#ffffff') }, uBloomSeason: { value: 1 }, uFog: { value: .0042 }
};
export function prepare() {
  if (!U.uNoise.value) { U.uNoise.value = makeNoise(); U.uStones.value = makeStones(); }
}

export const glsl = `
uniform float uTime,uSnow,uNight,uWind,uSea,uBloomSeason;
uniform sampler2D uHeight,uMask,uGlow,uNoise,uStones,uFlow;
uniform vec3 uGrassA,uGrassB,uGrassC;
const float WORLD=${WORLD.toFixed(1)};
const float GRIDN=${GRID.toFixed(1)};
vec2 hUv(vec2 p){return ((p/WORLD+.5)*GRIDN+.5)/(GRIDN+1.);}
float hAt(vec2 p){return texture2D(uHeight,hUv(p)).r;}
vec3 hNormal(vec2 p){float e=WORLD/GRIDN;return normalize(vec3(hAt(p-vec2(e,0.))-hAt(p+vec2(e,0.)),2.*e,hAt(p-vec2(0.,e))-hAt(p+vec2(0.,e))));}
float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// One rule decides where the meadow grows, for the ground shader and for every blade.
float meadow(vec2 p,float h,float ny,vec4 m){
  vec4 n=textureLod(uNoise,p*.043,0.);
  float edge=(n.r-.5)*.62+(textureLod(uNoise,p*.19,0.).g-.5)*.34;
  float g=smoothstep(.60,.86,h+edge*.62)*smoothstep(.66,.84,ny+edge*.12);
  return g*(1.-smoothstep(.12,.52,max(m.r,m.g)+edge*.34));
}
vec3 meadowColor(vec2 p){
  float a=texture2D(uNoise,p*.021).r,b=texture2D(uNoise,p*.067+.3).g;
  vec3 c=mix(uGrassA,uGrassB,smoothstep(.34,.72,a));
  return mix(c,uGrassC,smoothstep(.50,.80,b)*.72);
}
`;

// Wrap a standard material so that wind, snow and warm night light agree across the whole island.
export function dress(mat, o = {}) {
  const extra = o.uniforms || {};
  mat.userData.extra = extra;
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, extra);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + glsl + (o.vertexPars || ''))
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + (o.normal || ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vertex || ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 q=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          q=instanceMatrix*q;
        #endif
        vWP=(modelMatrix*q).xyz; }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + glsl + (o.fragmentPars || ''))
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (o.color || ''))
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 wn=inverseTransformDirection(normal,viewMatrix);
        ${o.surface || ''}
        ${o.snow === 0 ? '' : `
        float snowAmount=uSnow*smoothstep(${(o.snowFrom ?? .38).toFixed(2)},${(o.snowTo ?? .66).toFixed(2)},wn.y+(texture2D(uNoise,vWP.xz*.21+vWP.y*.1).r-.5)*.42);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.98),snowAmount*${(o.snow ?? 1).toFixed(2)});
        roughnessFactor=mix(roughnessFactor,.82,snowAmount);`}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        ${o.glow === 0 ? '' : `{
        vec2 gu=vWP.xz/WORLD+.5;
        vec3 warm=texture2D(uGlow,gu).rgb;
        float lift=max(0.,vWP.y-max(hAt(vWP.xz),0.));
        totalEmissiveRadiance+=diffuseColor.rgb*warm*warm*uNight*2.9*exp(-lift*.34)*(.62+.38*wn.y);
        }`}
        ${o.emissive || ''}`);
    if (o.patch) o.patch(sh);
  };
  mat.customProgramCacheKey = () => 'island-' + (o.key || 'plain');
  return mat;
}
// Shadow pass counterpart: only the displacement matters.
export function shadowOf(o = {}, params = {}) {
  const mat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, ...params });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, o.uniforms || {});
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\n' + glsl + (o.vertexPars || ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vertex || ''));
    if (o.shadowFragment) sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + (o.shadowPars || ''))
      .replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\n' + o.shadowFragment);
  };
  mat.customProgramCacheKey = () => 'island-depth-' + (o.key || 'plain');
  return mat;
}
