// The shelves of the study. Every twelve questions of a subject make one book, and the questions that went wrong wait inside it.
import { el } from './ui.js';
import { routes, levelForAge, SUBJECT } from './bank/index.js';
const { min, max, floor } = Math;
export const PAGES = 12;
export const way = (b, j) => routes[b][j]; const idOf = (b, j) => b + '-' + j;
export const count = (b, j) => max(1, floor(way(b, j).length / PAGES)); // the last book also holds what is left over
export const range = (b, j, k) => [k * PAGES, k === count(b, j) - 1 ? way(b, j).length : (k + 1) * PAGES];
export const bookAt = (b, j, i) => min(count(b, j) - 1, floor(i / PAGES));
// A child from before the shelves starts with the books up to the question reached.
export function pagesRead(s, b, j) { const n = s.read?.[idOf(b, j)]; return Number.isInteger(n) ? min(way(b, j).length, n) : max(0, way(b, j).indexOf(s.at?.[idOf(b, j)])); }
export function missedIn(s, b, j, k) { const [a, e] = range(b, j, k), R = way(b, j); return (s.miss?.[idOf(b, j)] || []).filter(q => { const i = R.indexOf(q); return i >= a && i < e; }); }
// One more page. Gives the number of the book when this was its last one, otherwise -1.
export function turnPage(s, b, j, base) { const i = way(b, j).indexOf(base), was = pagesRead(s, b, j), now = max(was, i + 1), k = bookAt(b, j, i), end = range(b, j, k)[1]; (s.read ||= {})[idOf(b, j)] = now; return was < end && now >= end ? k : -1; }
export function openMisses(s) { if (s.miss) return; s.miss = {}; for (const id in s.back || {}) { const q = s.back[id].q.map(x => x[0]); if (q.length) s.miss[id] = [...new Set(q)]; } }
export function noteMiss(s, id, base) { const L = s.miss[id] ||= []; if (!L.includes(base)) L.push(base); if (L.length > 400) L.shift(); }
export function clearMiss(s, id, base) { if (s.miss[id]) s.miss[id] = s.miss[id].filter(q => q !== base); }
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const books = svg('<rect x="3.500" y="4" width="5" height="16" rx="1.200" fill="#ff9d7a"/><rect x="8.500" y="6.500" width="5" height="13.500" rx="1.200" fill="#8fd08a"/><path d="M14.300 7.600l4.100-1.100 3 12.400-4.200 1z" fill="#8cc4f0"/>'), tick = svg('<path d="M5 12.500l5 5L19.500 7" stroke-width="3.600"/>'), again = svg('<path d="M19 12a7 7 0 11-2.300-5.200M19 3.500v4h-4" stroke-width="2.800"/>');
const inks = ['#ef7f6d', '#f2a65a', '#e9c446', '#8cc06d', '#5fb7b0', '#6fa5de', '#a58bd8', '#e58bb0'];
export class Shelf {
  constructor(study) { this.S = study; openMisses(study.s); }
  get s() { return this.S.s; }
  // The small button above the questions: which book this is, and how far it has been read.
  chip() {
    const S = this.S, b = S.band, j = S.j, n = pagesRead(this.s, b, j), all = way(b, j).length, k = bookAt(b, j, min(n, all - 1)), [a, e] = range(b, j, k), full = n >= all, text = full ? '다 읽었어!' : `${k + 1}권 ${n - a}/${e - a}`, c = el('button', 'isl-books', `${books}<span>${text}</span><u><s style="width:${full ? 100 : (n - a) / (e - a) * 100}%"></s></u>`, () => { if (S.busy) return; S.sound('select'); this.open(b); }); c.setAttribute('aria-label', `공부 책장, ${SUBJECT[j]} ${full ? '다 읽었어' : `${k + 1}권, ${e - a}쪽 가운데 ${n - a}쪽`}`); c.title = '공부 책장'; return c;
  }
  bands() { const now = levelForAge(this.s.age || 6); return [6, 7, 8, 9, 10].filter(a => { const b = levelForAge(a); return b === now || [0, 1, 2].some(j => pagesRead(this.s, b, j) > 0); }); }
  open(b, fresh) {
    const S = this.S, s = this.s; S.review = null; S.busy = false; globalThis.speechSynthesis?.cancel(); const c = S.card('shelf'), total = [0, 1, 2].reduce((n, j) => n + this.done(b, j), 0), ages = this.bands(), head = el('div', 'isl-tabbar'); head.append(el('h2', '', `공부 책장 <small>${total}권</small>`)); if (ages.length > 1) { const t = el('div', 'isl-tabs'); t.setAttribute('role', 'group'); t.setAttribute('aria-label', '나이'); for (const a of ages) { const k = el('button', '', a >= 10 ? '10살+' : a + '살', () => { S.sound('select'); this.open(levelForAge(a)); }); k.setAttribute('aria-pressed', levelForAge(a) === b); t.append(k); } head.append(t); } c.append(head);
    for (const j of [0, 1, 2]) {
      const n = pagesRead(s, b, j), row = el('section', 'isl-row'), line = el('div', 'line'); row.append(el('b', '', `${SUBJECT[j]}<em>${this.done(b, j)}/${count(b, j)}</em>`)); for (let k = 0; k < count(b, j); k++) { const [a, e] = range(b, j, k), part = min(1, max(0, (n - a) / (e - a))), wrong = missedIn(s, b, j, k).length, now = n >= a && n < e, B = el('button', 'isl-book' + (part === 1 ? ' full' : now ? ' now' : ' none') + (fresh && fresh[0] === j && fresh[1] === k ? ' fresh' : ''), `<i style="height:${part * 100}%"></i><span>${k + 1}</span>`, () => { S.sound('select'); this.book(b, j, k); }); B.style.setProperty('--ink', inks[(k + j * 3) % inks.length]); B.disabled = !part && !now && !wrong; if (wrong) B.append(el('u', '', String(wrong))); B.setAttribute('aria-label', `${SUBJECT[j]} ${k + 1}권, ` + (part === 1 ? '다 읽었어' : now ? `${e - a}쪽 가운데 ${n - a}쪽` : '아직 안 읽었어') + (wrong ? `, 헷갈린 문제 ${wrong}개` : '')); line.append(B); }
      row.append(line); c.append(row);
    }
    const foot = el('div', 'isl-foot'); foot.append(el('button', 'isl-act go wide', '문제 풀기', () => { S.sound('select'); S.ask(); })); c.append(foot); foot.lastChild.focus({ preventScroll: true }); if (fresh) { S.sound('join'); c.querySelector('.fresh')?.scrollIntoView({ block: 'nearest' }); }
  }
  done(b, j) { const n = pagesRead(this.s, b, j); let k = 0; while (k < count(b, j) && range(b, j, k)[1] <= n) k++; return k; }
  // One open book: its pages, and the ones worth another look.
  book(b, j, k) {
    const S = this.S, s = this.s, [a, e] = range(b, j, k), n = pagesRead(s, b, j), R = way(b, j), wrong = missedIn(s, b, j, k), c = S.card('book'), pages = el('div', 'isl-pages'); S.review = null; c.append(el('h2', '', `${SUBJECT[j]} ${k + 1}권`), el('p', 'sub', n >= e ? '다 읽은 책이야' : `${e - a}쪽 가운데 ${max(0, n - a)}쪽 읽었어`)); for (let i = a; i < e; i++) { const miss = wrong.includes(R[i]), p = el(miss ? 'button' : 'i', miss ? 'miss' : i < n ? 'on' : '', miss ? again : i < n ? tick : String(i - a + 1), miss ? () => this.start(b, j, k, R[i]) : null); if (miss) p.setAttribute('aria-label', `${i - a + 1}쪽, 헷갈린 문제 다시 풀기`); pages.append(p); } c.append(pages);
    const foot = el('div', 'isl-foot'); foot.append(el('button', 'isl-act', books + '책장', () => { S.sound('select'); this.open(b); })); if (wrong.length) foot.append(el('button', 'isl-act go wide', `헷갈린 문제 ${wrong.length}개 다시 풀기`, () => this.start(b, j, k))); else { c.insertBefore(el('p', 'isl-note', n >= e ? '헷갈린 문제가 하나도 없어!' : '헷갈린 문제는 여기에 모여'), pages.nextSibling); foot.append(el('button', 'isl-act go wide', '문제 풀기', () => { S.sound('select'); S.ask(); })); } c.append(foot); foot.lastChild.focus({ preventScroll: true });
  }
  start(b, j, k, first) { const list = missedIn(this.s, b, j, k); if (first != null) list.sort((x, y) => (y === first) - (x === first)); this.S.review = { b, j, k, list, p: null }; this.S.sound('select'); this.S.ask(); }
  // While a book is gone over again its name stands where the subjects are.
  bar() { const V = this.S.review, t = el('b', 'isl-title', `${books}<span>${SUBJECT[V.j]} ${V.k + 1}권</span><em>${V.list.length}개 남았어</em>`), q = el('button', 'years', '그만하기', () => { if (this.S.busy) return; this.S.sound('select'); this.book(V.b, V.j, V.k); }); return [t, q]; }
}
