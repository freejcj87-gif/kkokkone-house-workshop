// The question bank of the house game: the first game's questions keep their places, and bank.json follows them.
import { LEARNING as FIRST, checkBank as EXTRA, lessonRoutes, levelForAge, SUBJECT, PIC, ParentReport, desk } from 'bank';
import DATA from './bank.json';
import { PICTURES, SUBJECTS } from './plan.mjs';
import { words, emoji } from '../draw.js';
export { levelForAge, SUBJECT, PIC, ParentReport, desk };
export const LEARNING = {}, checkBank = {}, routes = {}, hangul = /[가-힣]/, kinds = { p: 'picture', n: 'number', t: 'text' };
for (const k in PICTURES) PIC[k] ||= [PICTURES[k].replace(/ [^가-힣]+$/, ''), emoji(k)];
const build = (id, [skill, lv, f, word, passage, choices, k, hint, help, o = {}], skills) => ({
  id, skill: skills[skill], lv, word, passage, choices, answer: choices[k], hint, help, format: kinds[f], ...(passage && /[A-Za-z]/.test(passage) && !hangul.test(passage) ? { passageLang: 'en' } : {}), ...(o.pron ? { pron: o.pron } : {}),
  ...(o.cue ? { pic: o.cue, cue: emoji(o.cue), cueName: PIC[o.cue][0] + ' 그림' } : {}), ...(o.art ? { art: o.art, diagram: o.diagram || words(o.art), icons: [words(o.art)] } : {})
});
for (const band in FIRST) { LEARNING[band] = []; checkBank[band] = []; routes[band] = []; SUBJECTS.forEach((sub, j) => { const D = DATA[band + '-' + sub], old = FIRST[band][j], n = old.length, skill = D.old.split(' ').map(i => D.skills[i]), way = lessonRoutes[band][j], added = D.q.map((r, i) => build(`${band}-${sub}-n${String(i + 1).padStart(3, '0')}`, r, D.skills)); EXTRA[band][j].forEach((q, i) => { q.skill = skill[i]; q.lv = i < n ? 1 + Math.min(2, Math.floor(way.indexOf(i) / n * 3)) : 2; }); LEARNING[band][j] = old.concat(added); checkBank[band][j] = EXTRA[band][j].concat(added); routes[band][j] = D.route.split(' ').map(Number); }); }
// The parent's record shows one line above the choices, so a passage and its picture share it.
export const onPaper = q => q.passage && (q.art || q.pic) ? { ...q, passage: q.passage + ' · ' + (q.pic ? q.cue : q.icons[0]) } : q;
export const nextLesson = (band, j, now) => { const R = routes[band][j]; return R[(R.indexOf(now) + 1) % R.length]; };
// The follow-up after a mistake: the same skill, about as hard, not seen lately and not about to come up anyway.
export function nextCheck(band, j, p) {
  const C = checkBank[band][j], base = LEARNING[band][j][p.base], R = routes[band][j], at = R.indexOf(p.base), soon = new Set([1, 2, 3].map(i => LEARNING[band][j][R[(at + i) % R.length]])); let pool = C.map((q, i) => i).filter(i => C[i] !== base && C[i].skill === base.skill && i !== p.check); if (!pool.length) pool = C.map((q, i) => i).filter(i => C[i] !== base && C[i].format === base.format);
  const cost = i => (p.seen.indexOf(i) + 1) * 100 + (soon.has(C[i]) ? 45 : 0) + Math.abs(C[i].lv - base.lv) * 10 + (C[i].format === base.format ? 0 : 12) + Math.random() * 9; let best = pool[0], low = 1e9; for (const i of pool) { const c = cost(i); if (c < low) { low = c; best = i; } }
  p.seen = p.seen.filter(i => i !== best).concat(best).slice(-20); p.check = best; const o = C[best].choices.slice(); for (let i = o.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1));[o[i], o[k]] = [o[k], o[i]]; } p.choices = o; p.misses = []; p.assisted = false;
}
