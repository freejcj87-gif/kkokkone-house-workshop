// Paper confetti, rings, ribbons and fireworks drawn in front of everything.
const { PI, sin, cos, random: R, min, max, hypot } = Math, paper = ['#ff6f91', '#ffc93c', '#5cc8f2', '#7ed07a', '#b18cf0', '#ff9a4d', '#fff3c4'], rainbow = ['#ff6b6b', '#ff9f43', '#ffd93d', '#6bcb77', '#4d96ff', '#9b72e8'];
export class Party {
  constructor(root) { this.c = document.createElement('canvas'); this.c.className = 'isl-party'; this.c.setAttribute('aria-hidden', 'true'); this.x = this.c.getContext('2d'); this.root = root; this.list = []; this.on = false; root.append(this.c); }
  fit() { const r = this.root.getBoundingClientRect(), d = min(devicePixelRatio || 1, 2); this.w = r.width; this.h = r.height; const a = Math.round(r.width * d), b = Math.round(r.height * d); if (this.c.width !== a || this.c.height !== b) { this.c.width = a; this.c.height = b; } this.d = d; }
  add(o) { this.list.push({ t: 0, life: 1, x: 0, y: 0, vx: 0, vy: 0, g: 0, drag: 0, a: R() * 6.28, spin: 0, ...o }); if (!this.on) { this.on = true; this.fit(); this.last = performance.now(); requestAnimationFrame(t => this.tick(t)); } }
  // Thrown upward from one point, then fluttering down.
  burst(x, y, n, o = {}) { for (let i = 0; i < n; i++) { const a = o.dir === undefined ? R() * PI * 2 : o.dir + (R() - .5) * (o.fan ?? 1.4), v = (o.speed ?? 620) * (.35 + R() * .75); this.add({ k: R() < (o.stars ?? .28) ? 'star' : R() < .22 ? 'curl' : 'bit', x, y, vx: cos(a) * v, vy: sin(a) * v - (o.up ?? 180), g: 760, drag: 2.3, life: 1.5 + R() * 1.1, s: 7 + R() * 8, c: (o.colors || paper)[R() * (o.colors || paper).length | 0], spin: (R() - .5) * 14, flip: R() * 6, vf: 5 + R() * 9 }); } }
  ring(x, y, c = '#fff', r = 150, delay = 0, w = 12) { this.add({ k: 'ring', x, y, r, c, t: -delay, life: .62, w }); }
  spark(x, y, n, c, v = 420) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + R() * .2; this.add({ k: 'spark', x, y, vx: cos(a) * v * (.75 + R() * .4), vy: sin(a) * v * (.75 + R() * .4), g: 240, drag: 2.6, life: .75 + R() * .45, c, s: 3.5 }); } }
  firework(x, y, c, delay = 0) { this.add({ k: 'shell', x, y: this.h ? this.h + 20 : 900, to: y, c, t: -delay, life: .62 }); }
  bow(x, y, r) { this.add({ k: 'bow', x, y, r, life: 2.1 }); }
  rain(n) { this.fit(); for (let i = 0; i < n; i++) this.add({ k: R() < .3 ? 'star' : R() < .2 ? 'curl' : 'bit', x: R() * this.w, y: -20 - R() * this.h * .5, vx: (R() - .5) * 60, vy: 120 + R() * 160, g: 60, drag: .25, life: 3.6 + R() * 1.4, s: 8 + R() * 8, c: paper[R() * paper.length | 0], spin: (R() - .5) * 8, flip: R() * 6, vf: 4 + R() * 7 }); }
  star(s) { const x = this.x; x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 - PI / 2, r = i % 2 ? s * .48 : s; x.lineTo(cos(a) * r, sin(a) * r); } x.closePath(); }
  tick(t) {
    const dt = min(.05, max(.001, (t - this.last) / 1000)), x = this.x; this.last = t; x.setTransform(this.d, 0, 0, this.d, 0, 0); x.clearRect(0, 0, this.w, this.h); const next = [];
    for (const p of this.list) {
      p.t += dt; if (p.t < 0) { next.push(p); continue; } const q = p.t / p.life; if (q >= 1) { if (p.k === 'shell') { this.pop?.(); for (const o of [[26, p.c, 460], [16, '#fff6cf', 260]]) for (let i = 0; i < o[0]; i++) { const a = i / o[0] * PI * 2; next.push({ k: 'spark', t: 0, life: .8 + R() * .4, x: p.x, y: p.to, vx: cos(a) * o[2] * (.85 + R() * .25), vy: sin(a) * o[2] * (.85 + R() * .25), g: 260, drag: 2.7, c: o[1], s: 4 }); } } continue; }
      const f = Math.exp(-p.drag * dt); p.vx *= f; p.vy = p.vy * f + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.spin * dt; if (p.y > this.h + 60 && p.vy > 0) continue; next.push(p); x.save(); x.globalAlpha = min(1, (1 - q) * 4) * min(1, p.t * 30 + .3);
      if (p.k === 'ring') { const e = 1 - (1 - q) ** 3; x.globalAlpha = 1 - q; x.strokeStyle = p.c; x.lineWidth = p.w * (1 - q) + 1; x.beginPath(); x.arc(p.x, p.y, 20 + p.r * e, 0, PI * 2); x.stroke(); }
      else if (p.k === 'bow') { const e = min(1, p.t / .55), s = 1 - (1 - e) ** 3; x.globalAlpha = min(1, (1 - q) * 3) * .9; x.lineCap = 'round'; const w = p.r * .055; rainbow.forEach((c, i) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(p.x, p.y, p.r - i * w, PI, PI + PI * s); x.stroke(); }); }
      else if (p.k === 'spark') { x.strokeStyle = p.c; x.lineWidth = p.s; x.lineCap = 'round'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * .045, p.y - p.vy * .045); x.stroke(); }
      else if (p.k === 'shell') { const y = p.y + (p.to - p.y) * (1 - (1 - q) ** 2); x.strokeStyle = '#fff3c4'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(p.x, y); x.lineTo(p.x, y + 34 * (1 - q)); x.stroke(); }
      else { x.translate(p.x, p.y); x.rotate(p.a); p.flip += p.vf * dt; if (p.k === 'star') { this.star(p.s * 1.15); x.fillStyle = p.c; x.fill(); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.7)'; x.stroke(); } else if (p.k === 'curl') { x.strokeStyle = p.c; x.lineWidth = 4.5; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i <= 10; i++) x.lineTo((i - 5) * p.s * .28, sin(i * 1.1 + p.flip) * p.s * .45); x.stroke(); } else { x.scale(1, .25 + .75 * Math.abs(cos(p.flip))); x.fillStyle = p.c; x.fillRect(-p.s * .6, -p.s * .42, p.s * 1.2, p.s * .84); if (cos(p.flip) < 0) { x.fillStyle = 'rgba(255,255,255,.28)'; x.fillRect(-p.s * .6, -p.s * .42, p.s * 1.2, p.s * .84); } } }
      x.restore();
    } this.list = next; if (next.length) requestAnimationFrame(q => this.tick(q)); else { this.on = false; x.clearRect(0, 0, this.w, this.h); }
  }
}
void hypot;
