// Checks hand-written questions. Usage: node work/home/src/bank/check.mjs ko8 [en10 ...]
import { readFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { LIMIT, PLAN, PICTURES } from './plan.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), old = new Function(readFileSync(path.join(here, '../../../storyboard/learning.js'), 'utf8') + ';return LEARNING')();
const flat = t => String(t || '').replace(/[\s.,!?“”‘’'"~]/g, ''), say = (n, rows) => { console.log(n + (rows.length ? `: ${rows.length}건` : ': 없음')); for (const r of rows.slice(0, 40)) console.log('  ' + r); };
let failed = false;
for (const name of process.argv.slice(2)) {
  const band = +name.slice(2), en = name.startsWith('en'), [W, P, C, H, X, N] = LIMIT[band], plan = PLAN[name], bad = [], warn = [], rows = (await import(pathToFileURL(path.join(here, name + '.mjs')).href + '?' + Date.now())).default, seen = new Map(), texts = new Map(), answers = new Map(), titles = new Map(), count = {}, levels = [0, 0, 0, 0]; let longest = 0, words = 0;
  for (const q of old[band][en ? 1 : 0]) { seen.set(flat(q.word + q.passage + q.answer), '옛 문항'); if (q.passage) texts.set(flat(q.passage), 1); }
  rows.forEach((r, i) => {
    const no = i + 1, e = t => bad.push(`${no}번 ${t}: ${r?.[2]} | ${r?.[3]}`); if (!Array.isArray(r) || r.length < 7 || r.length > 8) return e('칸 수가 7개나 8개가 아님');
    const [skill, lv, word, passage, choices, hint, help, extra = {}] = r, pic = !!extra.picture; if (!plan[skill]) e('없는 갈래 ' + skill); count[skill] = (count[skill] || 0) + 1; if (![1, 2, 3].includes(lv)) e('단계는 1, 2, 3'); else levels[lv]++;
    for (const k of Object.keys(extra)) if (!['picture', 'cue', 'pron', 'ko'].includes(k)) e('모르는 덧붙임 ' + k); if (extra.cue && !PICTURES[extra.cue]) e('없는 그림 ' + extra.cue); if (pic && en && !extra.pron) e('읽는 소리(pron)가 없음');
    if (!Array.isArray(choices) || choices.length !== N) return e(`보기는 ${N}개`); if (new Set(choices.map(flat)).size !== N) e('같은 보기가 있음'); if (pic) for (const c of choices) if (!PICTURES[c]) e('없는 그림 ' + c);
    for (const [t, n, m] of [['물음', word, W], ['글', passage, P], ['힌트', hint, H], ['풀이', help, X], ...(pic ? [] : choices.map(c => ['보기', c, C]))]) { if (typeof n !== 'string') e(t + '가 글자가 아님'); else { if (n.length > m) e(`${t}가 ${n.length}자(최대 ${m}자)`); if (/[—–―]|  |^\s|\s$/.test(n)) e(t + '에 긴 줄표나 빈칸 두 개'); if (/\p{Extended_Pictographic}/u.test(n)) e(t + '에 그림 글자'); } }
    if (!word || !hint || !help) e('빈칸'); const a = String(choices[0]), A = flat(a); if (!pic && A.length > 1 && flat(hint).toLowerCase().includes(A.toLowerCase())) e('힌트에 정답이 그대로 있음'); if (pic && en && flat(hint).includes(flat(PICTURES[a].split(' ')[0])) && flat(PICTURES[a].split(' ')[0]).length > 1) e('힌트에 정답이 그대로 있음');
    const id = flat(word + passage + a); if (seen.has(id)) e('겹침 ' + seen.get(id)); seen.set(id, no + '번'); if (passage && flat(passage).length > 5) { const k = flat(passage), n = (texts.get(k) || 0) + 1; texts.set(k, n); if (n > 2) e('같은 글을 세 번 이상 씀'); } answers.set(A, (answers.get(A) || 0) + 1); titles.set(word, (titles.get(word) || 0) + 1);
    if (!pic) { words++; if (choices.slice(1).every(c => c.length < a.length)) longest++; } if (en && passage && /[가-힣]/.test(passage) && !/[A-Za-z]/.test(passage)) warn.push(no + '번 영어 문항인데 글에 영어가 없음');
  });
  for (const [k, [n]] of Object.entries(plan)) if ((count[k] || 0) < n) bad.push(`갈래 '${k}' ${count[k] || 0}개, ${n}개가 필요함`); const total = Object.values(plan).reduce((t, [n]) => t + n, 0), share = longest / Math.max(1, words), cap = N === 3 ? .42 : .34;
  if (share > cap) bad.push(`정답이 혼자 가장 긴 문항이 ${(share * 100).toFixed(0)}%(최대 ${cap * 100}%). 틀린 보기의 길이를 맞춰 줘`); for (const [k, n] of titles) if (n > 9) bad.push(`같은 물음 ${n}번: ${k}`); for (const [k, n] of answers) if (n > 5 && k.length > 1) warn.push(`같은 정답 ${n}번: ${k}`); for (const [l, lo] of [[1, .3], [2, .3], [3, .12]]) if (levels[l] < rows.length * lo) bad.push(`단계 ${l}이 ${levels[l]}개로 적음`);
  console.log(`\n== ${name}: ${rows.length}개(목표 ${total}개), 단계 ${levels.slice(1).join('/')}, 정답이 가장 긴 비율 ${(share * 100).toFixed(0)}%`); say('고칠 것', bad); say('살펴볼 것', warn); failed ||= bad.length > 0;
}
process.exitCode = failed ? 1 : 0;
