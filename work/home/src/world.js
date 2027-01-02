// The living island: turns the saved description into meshes and keeps them in step.
import * as THREE from 'three';
import { U, prepare, clamp, mix, smooth, random } from './shared.js';
import { Field } from './field.js';
import { ground, sky, sea, grass, wildflowers, flurry, horizon, Weather } from './scenery.js';
import { Lens } from './post.js';
import { built } from './carve.js';
import { buildHouse, BASE, STOREY } from './houses.js';
import { Flora, catalog } from './flora.js';
import { props, buildProp, buildSpin, buildFence, crossings, buildBridge } from './props.js';
import { Steady, Burst } from './fx.js';
import { Clouds } from './clouds.js';
import { blocks as footprint, yardOf } from './plan.js';

export const TIERS = [
  { grass: 110, flowers: 40, shadow: 1024, ratio: 1, flurry: 260 },
  { grass: 190, flowers: 74, shadow: 2048, ratio: 1.25, flurry: 700 },
  { grass: 250, flowers: 96, shadow: 2048, ratio: 1.75, flurry: 1200 }
];
// The two arms of light that go round a lighthouse at night.
function beam() {
  const P = [], C = [], n = 18, L = 17; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, p = (a, r, z, o) => { P.push(Math.cos(a) * r, Math.sin(a) * r, z * s); C.push(1, .86, .52, o); }; p(a, .16, .2, .55); p(b, .16, .2, .55); p(a, 1.7, L, 0); p(b, .16, .2, .55); p(b, 1.7, L, 0); p(a, 1.7, L, 0); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false })); m.visible = false; m.frustumCulled = false; return m;
}
function plate() {
  const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { uSize: { value: new THREE.Vector2(1, 1) }, uRound: { value: 0 }, uTint: { value: new THREE.Color('#fff') }, uTime: U.uTime }, vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform vec2 uSize;uniform float uRound,uTime;uniform vec3 uTint;void main(){vec2 p=v*uSize,h=uSize*.5;float d=uRound>.5?length(p/h)*min(h.x,h.y)-min(h.x,h.y):length(max(abs(p)-h+.7,0.))-.7;d=-d;if(d<0.)discard;float e=smoothstep(.0,.05,d)*smoothstep(.24,.17,d);float along=uRound>.5?atan(p.y,p.x)*min(h.x,h.y):abs(p.x)>abs(p.y)*h.x/h.y?p.y:p.x;float dash=smoothstep(.30,.38,abs(fract(along*.9+uTime*.35)-.5)*1.2);gl_FragColor=vec4(uTint,max(e*(1.-dash*.9),min(h.x,h.y)>1.7?0.:.13));}` })); m.renderOrder = 7; m.visible = false; m.frustumCulled = false; return m;
}
const lampOf = id => (id * .618) % 1;
export class World {
  constructor(renderer, tier = 1) {
    prepare(); this.renderer = renderer; this.tier = tier; const q = TIERS[tier]; this.scene = new THREE.Scene(); this.field = new Field(); this.camera = new THREE.PerspectiveCamera(30, 1, 1, 1900);
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
    this.sky = sky(); this.ground = ground(); this.shaped = 0; this.field.onShape = r => { this.ground.reshape(this.field, r); this.shaped++; }; this.sea = sea(); this.grass = grass(q.grass); this.flowers = wildflowers(q.flowers); this.far = horizon(); this.flurry = flurry(q.flurry); this.weather = new Weather(this.scene); this.weather.sun.shadow.mapSize.set(q.shadow, q.shadow);
    this.scene.add(this.sky, this.far, this.ground, this.sea, this.grass, this.flowers, this.flurry); this.flora = new Flora(this.scene); this.steady = new Steady(this.scene); this.burst = new Burst(this.scene); this.lens = new Lens(renderer, tier);
    this.houses = new Map(); this.things = new Map(); this.spans = new Map(); this.rails = new Map(); this.time = 0; this.leaving = []; this.busy = 0; this.lift = (x, z) => this.field.goal(x, z);
    this.view = { x: 0, z: 0, y: 0, yaw: .7, pitch: .78, dist: 60 }; this.want = { ...this.view }; this.look = { focus: 60, range: 34, tilt: .9, fade: 1 }; this.dim = 1; this.fov = 30; this.plate = plate(); this.scene.add(this.plate); this.clouds = new Clouds(this.scene, tier); this.home = null; this.none = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.none.needsUpdate = true;
  }
  size(w, h) {
    const ratio = Math.min(devicePixelRatio || 1, TIERS[this.tier].ratio) * (this.scale || 1); this.renderer.setPixelRatio(1); const a = Math.max(2, Math.round(w * ratio)), b = Math.max(2, Math.round(h * ratio)); this.renderer.setSize(a, b, false); this.lens.size(a, b); this.w = w; this.h = h; this.ph = b;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  // ---- state to scene
  terrain() { const list = this.state.strokes, strokes = JSON.stringify(list); if (strokes === this.drawn) return; this.drawn = strokes; this.field.rebuild(list); }
  // A stroke drawn by hand is on the map already, so only the list is taken over.
  accept(strokes) { this.drawn = JSON.stringify(strokes); this.field.adopt(strokes); this.field.loose = null; }
  sync(state, quiet) {
    this.state = state; this.terrain();
    const keep = new Set(); for (const h of state.houses) { keep.add(h.id); const old = this.houses.get(h.id), key = `${h.style}|${h.w}|${h.d}|${h.f}|${h.hue}`; if (!old || old.key !== key) this.house(h, quiet ? 'still' : old ? 'change' : 'new'); else old.h = h; } for (const id of [...this.houses.keys()]) if (!keep.has(id)) this.drop(this.houses, id, quiet);
    const kept = new Set(); for (const p of state.props) { kept.add(p.id); if (!this.things.has(p.id)) this.thing(p, quiet); else this.things.get(p.id).p = p; } for (const id of [...this.things.keys()]) if (!kept.has(id)) this.drop(this.things, id, quiet);
    this.settle(quiet);
  }
  // Everything that depends on the final shape of the ground.
  settle(quiet) {
    this.pads(); this.spanAll(quiet); this.railAll(quiet); this.plant(); this.lights(); if (quiet) { this.field.settle(); for (const e of [...this.houses.values(), ...this.things.values()]) this.stand(e, 1); }
  }
  pads() { const list = [...this.houses.values()].map(e => ({ x: e.h.x, z: e.h.z, r: e.h.r, w: e.info.w, d: e.info.d, round: e.info.round, id: e.h.id })); if (this.home?.s) for (const b of footprint(this.home.s)) list.push({ x: b.x, z: b.z, r: 0, w: b.w + .3, d: b.d + .3, fix: 1.2 }); this.field.pads = list; this.field.level(); this.field.blocks(list); for (const p of list) if (p.id) this.houses.get(p.id).pad = p; this.keepShadow = 0; }
  plant() { this.flora.rebuild(this.state.plants, this.lift); }
  ghost(h, bad) {
    const g = this.shadow, key = h && `${h.style}|${h.w}|${h.d}|${h.f}|${h.hue}`; if (g && g.key !== key) { this.discard(g.mesh); this.shadow = null; } if (!h) { this.mark(null); return; }
    const e = this.shadow ||= (() => { const { carve, info } = buildHouse(h), mesh = built(carve); this.scene.add(mesh); return { key, mesh, info }; })(); e.mesh.position.set(h.x, Math.max(.72, this.field.goal(h.x, h.z)), h.z); e.mesh.rotation.y = h.r; e.mesh.uniforms.uBuild.value = .50 + .03 * Math.sin(this.time * 5); this.mark({ x: h.x, z: h.z, r: h.r, w: e.info.w + .5, d: e.info.d + .5, round: e.info.round, y: e.mesh.position.y }, bad);
  }
  mark(o, bad) { const p = this.plate; p.visible = !!o; if (!o) return; const y = o.y ?? Math.max(.1, this.field.height(o.x, o.z)); p.position.set(o.x, y + .12, o.z); p.rotation.y = o.r || 0; p.scale.set(o.w, 1, o.d); p.material.uniforms.uSize.value.set(o.w, o.d); p.material.uniforms.uRound.value = o.round ? 1 : 0; p.material.uniforms.uTint.value.set(bad ? '#ff6b57' : o.tint || '#fff6d8'); }
  house(h, mode) {
    const old = this.houses.get(h.id), { carve, info } = buildHouse(h), mesh = built(carve); let t = mode === 'still' ? 1 : mode === 'change' ? .46 : this.shadow ? .48 : 0; mesh.uniforms.uBuild.value = t; mesh.uniforms.uBurst.value = mode === 'new' ? 1 : 0;
    const e = { h, key: `${h.style}|${h.w}|${h.d}|${h.f}|${h.hue}`, mesh, info, t, y: old ? old.y : this.field.goal(h.x, h.z), kind: 'house', pad: old?.pad, chosen: old?.chosen }; mesh.position.set(h.x, e.y, h.z); mesh.rotation.y = h.r; if (old) this.discard(old.mesh); this.scene.add(mesh); this.houses.set(h.id, e); return e;
  }
  thing(p, quiet) {
    const spec = props[p.t], mesh = built(buildProp(p.t, p.id)), e = { p, mesh, spec, t: quiet ? 1 : 0, y: this.field.goal(p.x, p.z), kind: 'prop' }; mesh.uniforms.uBuild.value = e.t; if (spec.turn) { e.spin = built(buildSpin(p.t)); e.spin.position.set(...spec.turn); mesh.add(e.spin); if (spec.beam) e.spin.add(e.beam = beam()); } mesh.position.set(p.x, e.y, p.z); mesh.rotation.y = p.r; this.scene.add(mesh); this.things.set(p.id, e); return e;
  }
  discard(m) { this.scene.remove(m); m.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); if (o.customDepthMaterial) o.customDepthMaterial.dispose(); }); }
  drop(map, id, quiet) { const e = map.get(id); map.delete(id); if (quiet) return this.discard(e.mesh); this.leaving.push({ mesh: e.mesh, t: 1 }); const { x, y, z } = e.mesh.position; this.burst.pop(2, x, y + .8, z, 14, ['#fff4df', '#e9d9bd'], { size: 1, grow: 1.2, speed: 2.6, up: 1.4, g: 0, a: .75 }); }
  spanAll(quiet) {
    const now = new Map(); for (const s of this.state.strokes) if (s.k === 'path') for (const c of crossings(s, this.field)) { const a = c.pts[0], b = c.pts[c.pts.length - 1], key = [a, b].flat().map(v => Math.round(v * 2)).join() + '|' + c.w + c.t + c.pts.length + '|' + [a, b].map(v => Math.round(this.field.goal(...v) * 5)); now.set(key, c); }
    for (const [k, e] of [...this.spans]) if (!now.has(k)) { this.spans.delete(k); if (quiet) this.discard(e.mesh); else this.leaving.push({ mesh: e.mesh, t: 1 }); }
    for (const [k, c] of now) if (!this.spans.has(k)) { const b = buildBridge(c, this.field), mesh = built(b.carve); mesh.uniforms.uBuild.value = quiet ? 1 : 0; this.scene.add(mesh); let x = 0, z = 0; for (const d of b.deck) { x += d.x; z += d.z; } x /= b.deck.length; z /= b.deck.length; const r = Math.max(...b.deck.map(d => Math.hypot(d.x - x, d.z - z))) + 2; this.spans.set(k, { mesh, deck: b.deck, w: b.w, pier: b.pier, t: quiet ? 1 : 0, x, z, r }); if (!quiet) this.onSpan?.(b.pier, x, z); }
  }
  railAll(quiet) {
    const seen = new Set(), road = (x, z) => this.field.paved(x, z) > .3; for (const f of this.state.fences) { const key = JSON.stringify(f.p) + f.p.filter((_, i) => i % 6 === 0).map((x, i) => Math.round(this.field.goal(x, f.p[i * 6 + 1]) * 8)).join() + f.p.map((x, i) => i % 2 ? '' : +road(x, f.p[i + 1])).join(''); seen.add(key); if (this.rails.has(key)) continue; const mesh = built(buildFence(f.p, this.lift, road)); mesh.uniforms.uBuild.value = quiet ? 1 : 0; this.scene.add(mesh); this.rails.set(key, { mesh, t: quiet ? 1 : 0, f }); }
    for (const [k, e] of [...this.rails]) if (!seen.has(k)) { this.rails.delete(k); if (quiet) this.discard(e.mesh); else this.leaving.push({ mesh: e.mesh, t: 1 }); }
  }
  lights() {
    const list = [], puffs = [...(this.home?.puffs || [])]; if (this.home?.s) for (const o of this.home.s.holes) { const x = o.k === 'h' ? o.a + o.n / 2 : o.l, z = o.k === 'h' ? o.l : o.a + o.n / 2; list.push([x, z, 4.2, [.8, .5, .24]]); } for (const { h, info } of this.houses.values()) { const s = Math.sin(h.r), c = Math.cos(h.r), d = info.d / 2 + 1.1, R = Math.max(info.w, info.d); list.push([h.x + s * d, h.z + c * d, 5.4, [1, .66, .32]], [h.x, h.z, R * .5 + 4.6, [.62, .38, .18]]); if (info.smoke) { const [a, b, e] = info.smoke; puffs.push([0, h.x + a * c + e * s, (this.houses.get(h.id).pad?.y ?? 1) + b, h.z - a * s + e * c]); } }
    for (const { p, spec } of this.things.values()) { const y = this.field.goal(p.x, p.z); if (spec.light) list.push([p.x, p.z, spec.light[0], spec.light[1]]); if (spec.fire) puffs.push([1, p.x, y, p.z], [3, p.x, y, p.z]); if (spec.smoke) puffs.push([0, p.x, y + .5, p.z]); if (spec.water) puffs.push([2, p.x, y + 1.62, p.z]); } this.field.lights(list); this.steady.set(puffs);
  }
  stand(e, k) { const y = e.pad ? e.pad.y : this.field.goal(e.mesh.position.x, e.mesh.position.z); e.y = mix(e.y, y, k); }
  // ---- queries
  deckAt(x, z) { let best = -9; for (const s of this.spans.values()) { if (Math.hypot(x - s.x, z - s.z) > s.r) continue; let near = 9, y = 0; for (const d of s.deck) { const q = Math.hypot(x - d.x, z - d.z); if (q < near) { near = q; y = d.y; } } if (near < s.w + .1 && y > best) best = y; } return best; }
  floor(x, z) { return Math.max(this.field.height(x, z), this.deckAt(x, z), this.home ? this.home.floorAt(x, z) : -9); }
  dry(x, z) { return this.field.goal(x, z) > .30 || this.deckAt(x, z) > 0; }
  houseAt(x, z, grow = 0) { if (this.home?.over(x, z, grow)) return this.stub ||= { kind: 'home', h: { id: 0 }, info: { top: 2.7 }, y: 1.54 }; for (const e of this.houses.values()) { const { h, info } = e, c = Math.cos(h.r), s = Math.sin(h.r), dx = x - h.x, dz = z - h.z, u = Math.abs(dx * c - dz * s), v = Math.abs(dx * s + dz * c); if (info.round ? Math.hypot(u, v) < info.w / 2 + grow : u < info.w / 2 + grow && v < info.d / 2 + grow) return e; } return null; }
  pick(ray) { let best = null, far = 1e9; const v = new THREE.Vector3(), box = new THREE.Box3(), local = new THREE.Ray(), inv = new THREE.Matrix4(); for (const e of [...this.houses.values(), ...this.things.values()]) { e.mesh.updateMatrixWorld(); inv.copy(e.mesh.matrixWorld).invert(); local.copy(ray).applyMatrix4(inv); if (e.kind === 'house') box.min.set(-e.info.w / 2, 0, -e.info.d / 2), box.max.set(e.info.w / 2, e.info.top, e.info.d / 2); else { const r = Math.max(.6, e.spec.r + .3); box.min.set(-r, 0, -r); box.max.set(r, e.spec.tall || (e.spec.turn ? 5 : 2.8), r); } if (local.intersectBox(box, v)) { v.applyMatrix4(e.mesh.matrixWorld); const d = v.distanceTo(ray.origin); if (d < far) { far = d; best = e; } } } return best && { e: best, far }; }
  screen(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.camera); return { x: (v.x * .5 + .5) * this.w, y: (.5 - v.y * .5) * this.h, ok: v.z < 1 && v.z > -1 }; }
  ray(px, py) { const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(px / this.w * 2 - 1, 1 - py / this.h * 2), this.camera); return r.ray; }
  // ---- every frame
  tick(dt) {
    this.time += dt; this.home?.tick(dt); if (this.clouds.on && this.state) this.clouds.fit(yardOf(this.state), dt); U.uTime.value = this.time; const night = U.uNight.value; this.field.tick(dt); this.far.tick(this.time); const k = 1 - Math.exp(-dt * 6.5);
    for (const e of this.houses.values()) {
      this.stand(e, k); const m = e.mesh, u = m.uniforms; if (e.t < 1) { const was = e.t; e.t = Math.min(1, e.t + dt / (e.info.top * .10 + .95)); u.uBuild.value = e.t; if (was < .96 && e.t >= .96) { u.uBurst.value = 0; this.burst.ring(e.h.x, e.y + .2, e.h.z, Math.max(e.info.w, e.info.d) * .5, ['#fff2da', '#e8d6b4']); this.onBuilt?.(e); } }
      m.position.set(e.h.x, e.y, e.h.z); m.rotation.y = e.h.r; const at = .22 + lampOf(e.h.id) * .5, lamp = clamp((night - at) / .10) ; u.uLamp.value = lamp > 0 && lamp < 1 ? lamp * (.75 + .25 * Math.sin(this.time * 40)) : lamp; u.uChosen.value += ((e.chosen ? 1 : 0) - u.uChosen.value) * k;
    }
    for (const e of this.things.values()) { this.stand(e, k); const m = e.mesh, u = m.uniforms; if (e.t < 1) { e.t = Math.min(1, e.t + dt / .9); u.uBuild.value = e.t; } m.position.set(e.p.x, e.y, e.p.z); m.rotation.y = e.p.r; u.uLamp.value = clamp((night - .3) / .1); u.uChosen.value += ((e.chosen ? 1 : 0) - u.uChosen.value) * k; if (e.beam) { e.spin.rotation.y += dt * .55; e.spin.uniforms.uBuild.value = e.t; e.beam.visible = u.uLamp.value > .02; e.beam.material.opacity = u.uLamp.value * .5 * e.t; } else if (e.spin) { e.spin.rotation.z -= dt * (.55 + .25 * Math.sin(this.time * .3)); e.spin.uniforms.uBuild.value = e.t; } }
    for (const m of [this.spans, this.rails]) for (const e of m.values()) if (e.t < 1) { e.t = Math.min(1, e.t + dt / 1.1); e.mesh.uniforms.uBuild.value = e.t; }
    this.leaving = this.leaving.filter(e => { e.t -= dt * 2.4; e.mesh.uniforms.uBuild.value = Math.max(0, e.t); if (e.t <= 0) this.discard(e.mesh); return e.t > 0; }); this.burst.tick(dt);
  }
  aim(dt) {
    const v = this.view, w = this.want, k = dt ? 1 - Math.exp(-dt * 9) : 1; for (const n of ['x', 'z', 'yaw', 'pitch', 'dist']) v[n] = mix(v[n], w[n], k); v.y = mix(v.y, Math.max(0, this.field.height(v.x, v.z)) * .6, dt ? 1 - Math.exp(-dt * 3) : 1); this.place();
  }
  place() {
    const v = this.view, c = this.camera, h = Math.cos(v.pitch) * v.dist; c.position.set(v.x + Math.sin(v.yaw) * h, v.y + Math.sin(v.pitch) * v.dist, v.z + Math.cos(v.yaw) * h); c.position.y = Math.max(c.position.y, this.field.height(c.position.x, c.position.z) + 1.2); c.lookAt(v.x, v.y + .6, v.z); c.updateMatrixWorld(); this.look.focus = v.dist; this.look.range = 7 + v.dist * .42; this.look.tilt = .9;
  }
  draw(dt, radius) {
    const f = this.view, r = this.renderer, cam = this.camera; r.info.reset(); this.weather.tick(dt, f, radius ?? clamp(f.dist * .62, 16, 150)); this.flora.tick(this.weather.blend); cam.updateMatrixWorld(); this.ground.focus(cam);
    // From high above, blades of grass are finer than a dot of the screen, so they sink into the ground and are left out.
    const thin = radius ? 1 : 1 - smooth(125, 180, f.dist);
    for (const g of [this.grass, this.flowers]) { const u = g.uniforms, n = Math.sqrt(g.geometry.instanceCount), step = g === this.grass ? clamp(f.dist * 1.35 / n, .16, .57) : clamp(f.dist * 1.35 / n, .42, 1.35), s = Math.pow(2, Math.round(Math.log2(step) * 2) / 2); g.visible = thin > .03; u.uStep.value = s; u.uTall.value = thin * (g === this.grass ? (radius ? .60 : 1) * mix(.75, 1.25, clamp((s - .16) / .24)) : mix(.9, 1.35, clamp((s - .42) / .5))); const reach = (radius ? 6 : 0); u.uFocus.value.set(f.x - Math.sin(f.yaw) * reach, f.z - Math.cos(f.yaw) * reach); }
    { const b = this.home?.box, f = this.flurry.uniforms.uHome.value; if (b) f.set(b.x, b.z, b.w / 2 + .5, b.d / 2 + .5); } const F = this.flurry.uniforms, b = this.weather.blend, night = U.uNight.value; F.uCenter.value.set(f.x, Math.max(0, f.y) - 1, f.z); const kinds = [[b[0], 0, .16 * (1 - night * .5)], [b[1] * night, 1, .30], [b[2], 2, .34], [b[3], 3, 1]].sort((a, c) => c[0] - a[0])[0]; F.uKind.value = kinds[1]; F.uAmount.value = kinds[0] > .5 ? kinds[2] * (kinds[0] - .5) * 2 : 0; const box = clamp(f.dist * .9, 26, 84); F.uBox.value.set(box, 18, box);
    const scale = this.ph / (2 * Math.tan(cam.fov * Math.PI / 360)); F.uScale.value = this.steady.u.uScale.value = this.burst.u.uScale.value = scale;
    // A calm world redraws its shadows every fourth frame. They cost a slow device as much as the picture itself.
    r.shadowMap.autoUpdate = !this.calm; if (this.calm) r.shadowMap.needsUpdate = (this.beat = (this.beat || 0) + 1) % 4 === 1;
    this.sky.position.copy(cam.position); this.lens.render(this.scene, cam, { ...this.look, time: this.time, night, dim: this.dim });
  }
  drawRoom(room) {
    const keep = [U.uSnow.value, U.uNight.value, U.uGlow.value], r = this.renderer; r.info.reset(); r.shadowMap.autoUpdate = true; U.uSnow.value = 0; U.uNight.value = .45; U.uGlow.value = this.none; U.uTime.value = this.time; room.fx.u.uScale.value = this.ph / (2 * Math.tan(this.camera.fov * Math.PI / 360)); this.camera.updateMatrixWorld(); this.lens.render(room.scene, this.camera, { ...this.look, time: this.time, night: .5, dim: this.dim }); [U.uSnow.value, U.uNight.value, U.uGlow.value] = keep;
  }
  lensTo(fov, dt) { this.fov = mix(this.fov, fov, dt ? 1 - Math.exp(-dt * 5) : 1); if (Math.abs(this.camera.fov - this.fov) > .01) { this.camera.fov = this.fov; this.camera.updateProjectionMatrix(); } }
  dispose() { this.scene.traverse(o => { o.geometry?.dispose(); if (o.material) for (const m of [o.material].flat()) m.dispose(); }); this.lens.dispose(); this.renderer.dispose(); }
}
export { BASE, STOREY, catalog, props };
