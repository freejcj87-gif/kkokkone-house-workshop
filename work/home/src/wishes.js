// What the neighbours wish for: 18 of them, three wishes each, one at a time. Every wish is written so that the game and the tests read the same thing.
import { goods, colorsOf, gifts, giftKey } from './goods.js';
import { baseOf, roomInfo } from './layout.js';
import { rooms } from './plan.js';
const { max, min, floor, hypot } = Math;
// [button, what the friend says, how to do it, thanks, need]. Words in the need:
// t goods, n how many, size at least this large, v shape, c colour, on standing on, room kind of room, paper the room's wallpaper, with in one room with
// room, rooms, wide, hole, paper, floor: the house itself. On the island: plant, prop, animal, house, river, path, fence; more counts only what is added after the wish was heard.
const book = {
  p0: [
    ['액자 3개', '벽이 조금 심심해. 액자를 3개 걸어 줄래?', '소품에서 액자를 고르고 벽을 눌러 봐', '와, 벽이 정말 예뻐졌어!', { t: 'frame', n: 3 }],
    ['4자리 소파', '다 같이 앉고 싶어! 4자리 소파가 있으면 좋겠어.', '가구에서 소파를 고르고 바닥을 길게 끌어 봐', '모두 앉아도 넉넉해!', { t: 'sofa', size: 4 }],
    ['10칸 긴 방', '신나게 달리고 싶어. 한쪽이 10칸인 긴 방을 만들어 줘!', '노란 화살표를 밖으로 끌면 방이 길어져', '우아, 끝까지 달려 볼래!', { wide: 10 }]],
  p1: [
    ['침실', '잠이 솔솔 와. 침대가 있는 침실을 만들어 줄래?', '침실을 고르고 노란 화살표를 밖으로 끌어 봐', '포근해서 잠이 잘 오겠어!', { room: 'bed' }],
    ['침실에 옷장', '옷이 뒹굴뒹굴해. 침실에 옷장을 놓아 줄래?', '가구에서 옷장을 골라 침실에 놓아 봐', '이제 옷을 찾기 쉬워!', { t: 'wardrobe', room: 'bed' }],
    ['침대 3개', '친구들이 자고 간대! 침대를 3개로 늘려 줘.', '가구에서 침대를 골라 바닥에 놓아 봐', '오늘은 다 같이 자는 날!', { t: 'bed', n: 3 }]],
  acat: [
    ['창문 5개', '야옹! 햇볕이 제일 좋아. 창문을 5개로 늘려 줄래?', '창문을 고르고 벽을 톡 눌러 봐', '야옹, 온 집이 따뜻해!', { hole: 'window', n: 5 }],
    ['러그 3장', '야옹! 발이 시려워. 러그를 3장 깔아 줘.', '가구에서 러그를 고르고 바닥을 끌어 봐', '골골골… 폭신폭신해.', { t: 'rug', n: 3 }],
    ['벽난로', '야옹, 추운 날에는 벽난로가 있으면 좋겠어.', '가구에서 벽난로를 골라 벽 앞에 놓아 봐', '골골골… 여기가 내 자리야.', { t: 'hearth' }]],
  p2: [
    ['부엌', '배가 꼬르륵! 요리할 부엌을 만들어 줄래?', '부엌을 고르고 노란 화살표를 밖으로 끌어 봐', '오늘은 내가 요리사야!', { room: 'cook' }],
    ['식탁 위 케이크', '오늘은 잔칫날! 식탁 위에 케이크를 올려 줘.', '소품에서 케이크를 고르고 식탁 위를 눌러 봐', '냠냠, 정말 달콤해!', { t: 'cake', on: 'table' }],
    ['8명 식탁', '모두 모여 밥 먹자! 8명이 앉는 식탁이 필요해.', '가구에서 식탁을 고르고 바닥을 길게 끌어 봐', '다 같이 먹으니 더 맛있어!', { t: 'table', size: 4 }]],
  adog: [
    ['방 5개', '멍멍! 숨바꼭질하자. 방이 5개면 숨기 좋아!', '방 안에서 선을 쭉 그으면 방이 나뉘어', '멍멍! 나 찾아봐라!', { rooms: 5 }],
    ['장난감 2개', '멍멍! 같이 놀자. 장난감을 2개 놓아 줄래?', '소품에서 장난감을 골라 바닥에 놓아 봐', '멍멍! 하루 종일 놀 거야!', { t: 'blocks', n: 2 }],
    ['소파 2개', '멍! 나도 내 소파가 갖고 싶어. 소파를 2개로 늘려 줘.', '가구에서 소파를 골라 바닥에 놓아 봐', '멍! 여기는 내 자리야.', { t: 'sofa', n: 2 }]],
  p3: [
    ['책방', '책 읽는 게 좋아. 책방을 만들어 줄래?', '책방을 고르고 노란 화살표를 밖으로 끌어 봐', '조용하고 아늑해서 좋아!', { room: 'read' }],
    ['4칸 책장', '책이 자꾸 늘어나! 4칸짜리 큰 책장이 필요해.', '가구에서 책장을 고르고 벽을 따라 길게 끌어 봐', '책이 모두 들어가겠다!', { t: 'shelf', size: 4 }],
    ['책방에 스탠드 2개', '밤에도 책을 읽고 싶어. 책방에 스탠드를 2개 놓아 줘.', '소품에서 스탠드를 골라 책방에 놓아 봐', '밤에도 글자가 잘 보여!', { t: 'lamp', n: 2, room: 'read' }]],
  arabbit: [
    ['풀밭 카펫 방', '킁킁, 풀밭이 좋아! 바닥이 풀밭 카펫인 방을 만들어 줘.', '풀밭 카펫을 고르고 방을 톡 눌러 봐', '깡충깡충! 집 안에 풀밭이다!', { floor: 'meadow' }],
    ['화분 4개', '킁킁! 초록 잎이 좋아. 화분을 4개로 늘려 줄래?', '소품에서 화분을 골라 바닥에 놓아 봐', '킁킁, 싱그러운 냄새!', { t: 'pot', n: 4 }],
    ['초록색 러그', '초록색 러그가 있으면 풀밭 같을 거야!', '러그를 놓고 초록색 동그라미를 눌러 봐', '깡충! 여기서 뒹굴래.', { t: 'rug', c: 2 }]],
  p4: [
    ['둥근 창 2개', '달님이 보고 싶어. 둥근 창을 2개 내 줄래?', '둥근 창을 고르고 벽을 톡 눌러 봐', '창문이 달님처럼 동글동글해!', { hole: 'round', n: 2 }],
    ['벽시계', '지금 몇 시지? 벽시계를 걸어 줘.', '소품에서 벽시계를 고르고 벽을 눌러 봐', '똑딱똑딱, 간식 시간이다!', { t: 'clock' }],
    ['4칸 창문', '별을 한꺼번에 보고 싶어! 4칸짜리 큰 창문을 내 줘.', '창문을 고르고 벽을 옆으로 길게 끌어 봐', '별이 다 보이겠다!', { hole: 'window', size: 4 }]],
  achick: [
    ['노란 꽃병', '삐약! 나처럼 노란 꽃병을 놓아 줄래?', '꽃병을 놓고 노란색 동그라미를 눌러 봐', '삐약삐약! 나랑 똑같아!', { t: 'vase', c: 2 }],
    ['곰 인형 3개', '삐약! 혼자 자면 무서워. 곰 인형을 3개 놓아 줘.', '소품에서 곰 인형을 골라 바닥에 놓아 봐', '삐약! 이제 안 무서워.', { t: 'teddy', n: 3 }],
    ['놀이방', '삐약삐약! 마음껏 놀 수 있는 놀이방을 만들어 줘.', '놀이방을 고르고 노란 화살표를 밖으로 끌어 봐', '삐약! 신난다!', { room: 'play' }]],
  p5: [
    ['욕실', '첨벙첨벙 씻고 싶어! 욕실을 만들어 줄래?', '욕실을 고르고 노란 화살표를 밖으로 끌어 봐', '뽀글뽀글 거품 목욕이다!', { room: 'bath' }],
    ['강 하나 더', '나는 물이 좋아. 우리 섬에 강을 하나 더 그려 줘!', '강을 고르고 땅에 길게 선을 그어 봐', '첨벙! 시원하다!', { isle: 1, river: 6, n: 1, more: 1 }],
    ['3칸 세면대', '손 씻는 줄이 너무 길어. 세면대를 3칸으로 길게 놓아 줘.', '가구에서 세면대를 고르고 벽을 따라 길게 끌어 봐', '다 같이 뽀득뽀득!', { t: 'sink', size: 3 }]],
  aduck: [
    ['분수 하나 더', '꽥꽥! 물놀이하게 우리 섬에 분수를 하나 더 놓아 줘.', '꾸미기에서 분수를 골라 땅을 눌러 봐', '꽥꽥! 물이 솟아오른다!', { isle: 1, prop: 'fountain', n: 1, more: 1 }],
    ['오리 2마리 더', '꽥! 친구가 더 있으면 좋겠어. 오리를 2마리 더 불러 줘.', '동물에서 오리를 골라 땅을 눌러 봐', '꽥꽥! 같이 놀자!', { isle: 1, animal: 'duck', n: 2, more: 1 }],
    ['수국 6송이 더', '꽥! 파란 꽃이 좋아. 수국을 6송이 더 심어 줄래?', '나무·꽃에서 수국을 고르고 땅을 문질러 봐', '꽥! 꽃밭이 됐어!', { isle: 1, plant: 'hydrangea', n: 6, more: 1 }]],
  p6: [
    ['눈사람 2개', '나는 눈이 좋아! 우리 섬에 눈사람을 2개 세워 줘.', '꾸미기에서 눈사람을 골라 땅을 눌러 봐', '안녕, 눈사람 친구들!', { isle: 1, prop: 'snowman', n: 2 }],
    ['전나무 5그루 더', '뾰족한 전나무 숲이 그리워. 전나무를 5그루 더 심어 줘.', '나무·꽃에서 전나무를 고르고 땅을 문질러 봐', '우리 고향 숲 같아!', { isle: 1, plant: 'pine', n: 5, more: 1 }],
    ['파란 이층 침대', '높은 데서 자고 싶어! 파란색 이층 침대를 놓아 줄래?', '침대를 놓고 이층 침대와 파란색을 골라 봐', '꼭대기는 내 자리!', { t: 'bed', v: 'bunk', c: 0 }]],
  asheep: [
    ['긴 울타리', '매애~ 우리 섬에 길고 긴 울타리를 쳐 줄래?', '길에서 울타리를 고르고 땅에 길게 선을 그어 봐', '매애~ 여기가 우리 목장이야!', { isle: 1, fence: 8 }],
    ['양 3마리 더', '매애~ 친구들이 보고 싶어. 양을 3마리 더 불러 줘.', '동물에서 양을 골라 땅을 눌러 봐', '매애~ 다 같이 모였다!', { isle: 1, animal: 'sheep', n: 3, more: 1 }],
    ['폭신 카펫 방', '매애~ 내 털처럼 폭신한 카펫을 방에 깔아 줘.', '폭신 카펫을 고르고 방을 톡 눌러 봐', '매애~ 폭신폭신!', { floor: 'carpet' }]],
  p7: [
    ['튤립 10송이 더', '꽃밭을 걷고 싶어. 튤립을 10송이 더 심어 줄래?', '나무·꽃에서 튤립을 고르고 땅을 문질러 봐', '꽃향기가 솔솔 나!', { isle: 1, plant: 'tulip', n: 10, more: 1 }],
    ['버섯집', '동화 속 버섯집에 가 보고 싶어! 섬에 하나 지어 줘.', '집에서 버섯집을 고르고 땅을 넓게 끌어 봐', '동화 속에 들어온 것 같아!', { isle: 1, house: 'mushroom' }],
    ['분홍 방에 분홍 침대', '온통 분홍색이면 좋겠어! 분홍 줄무늬 벽지 방에 분홍 침대를 놓아 줘.', '분홍 벽지를 바른 방에 침대를 놓고 분홍색을 골라 봐', '꿈도 분홍색일 거야!', { t: 'bed', c: 1, paper: 'pink' }]],
  ahen: [
    ['해바라기 5송이 더', '꼬꼬! 해님 닮은 해바라기를 5송이 더 심어 줘.', '나무·꽃에서 해바라기를 고르고 땅을 문질러 봐', '꼬꼬댁! 해님이 가득해!', { isle: 1, plant: 'sunflower', n: 5, more: 1 }],
    ['병아리 4마리 더', '꼬꼬! 우리 아기들을 불러 줘. 병아리 4마리 더!', '동물에서 병아리를 골라 땅을 눌러 봐', '꼬꼬꼬, 우리 아기들!', { isle: 1, animal: 'chick', n: 4, more: 1 }],
    ['사과나무 3그루 더', '꼬꼬! 사과를 따고 싶어. 사과나무를 3그루 더 심어 줘.', '나무·꽃에서 사과나무를 고르고 땅을 문질러 봐', '꼬꼬! 아삭아삭 맛있겠다!', { isle: 1, plant: 'apple', n: 3, more: 1 }]],
  p8: [
    ['3층집', '높은 집에서 바다를 보고 싶어! 섬에 3층집을 지어 줘.', '섬의 집을 누르고 노란 화살표를 위로 끌어 봐', '야호! 바다가 다 보여!', { isle: 1, house: '', floors: 3 }],
    ['긴 돌길', '산책을 하고 싶어. 길고 긴 돌길을 새로 놓아 줄래?', '돌길을 고르고 땅에 길게 선을 그어 봐', '또각또각, 걷기 좋은 길이야!', { isle: 1, path: 'stone', long: 12, n: 1, more: 1 }],
    ['모닥불 옆 벤치 2개', '모닥불 옆에서 이야기하자! 모닥불 가까이에 벤치를 2개 놓아 줘.', '꾸미기에서 벤치를 골라 모닥불 옆을 눌러 봐', '불이 따뜻해서 좋아!', { isle: 1, prop: 'bench', n: 2, near: 'fire' }]],
  p9: [
    ['가로등 4개 더', '밤에도 섬을 구경하고 싶어. 가로등을 4개 더 세워 줘.', '꾸미기에서 가로등을 골라 땅을 눌러 봐', '밤길이 반짝반짝해!', { isle: 1, prop: 'lamp', n: 4, more: 1 }],
    ['방 8개', '성처럼 큰 집이 좋아! 방이 8개인 집을 만들어 줘.', '방을 더 넓히거나 벽을 세워 나눠 봐', '와, 길을 잃어버리겠어!', { rooms: 8 }],
    ['피아노 옆 큰 소파', '음악회를 열자! 피아노가 있는 방에 4자리 소파를 놓아 줘.', '피아노와 4자리 소파를 한 방에 놓아 봐', '딩동댕! 음악회 시작!', { t: 'sofa', size: 4, with: 'piano' }]],
  p10: [
    ['욕조 2개', '참방참방! 나는 물놀이가 제일 좋아. 욕조를 2개로 늘려 줄래?', '가구에서 욕조를 골라 바닥에 놓아 봐', '첨벙! 하나는 네 자리야!', { t: 'tub', n: 2 }],
    ['모래 바닥 방', '조개를 줍고 싶어. 바닥이 모래인 방을 만들어 줘!', '모래 바닥을 고르고 방을 톡 눌러 봐', '찾았다! 여기 예쁜 조개가 있어!', { floor: 'sand' }],
    ['등대', '캄캄한 밤바다를 비춰 줄 등대가 있으면 좋겠어. 우리 섬에 세워 줘!', '꾸미기에서 등대를 골라 땅을 눌러 봐', '우아, 바다 끝까지 환해!', { isle: 1, prop: 'lighthouse' }]]
};
export const wishes = Object.entries(book).flatMap(([who, list]) => list.map(([name, say, tip, thanks, need], i) => ({ id: who + '-' + (i + 1), who, step: i + 1, name, say, tip, thanks, need })));
export const wishOf = Object.fromEntries(wishes.map(w => [w.id, w]));
// A new wish for about every nine answers, so the last one comes near the end of a year's questions.
export const allowed = solved => 3 + floor(solved / 9), answersFor = n => max(0, (n - 2) * 9);
const long = p => { let d = 0; for (let i = 2; i < p.length; i += 2) d += hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); return d; };
export const span = r => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const [x, z] of r.cells) { a = min(a, x); b = max(b, x); c = min(c, z); d = max(d, z); } return max(b - a, d - c) + 1; };
// A wish for something out of the study's gift box waits until the box is opened.
export const given = (s, { need: N }) => { const k = N.t ? N.v && ['goods', N.t, N.v].join(':') : N.floor ? 'floor:' + N.floor : N.paper ? 'paper:' + N.paper : N.prop && 'prop:' + N.prop, i = k ? gifts.findIndex(g => giftKey(g) === k) : -1; return i < s.study.gifts; };
// How far a wish has come: what there is, how many of it, how many are needed.
export function measure(s, need, from = 0, info = roomInfo(s)) {
  const want = need.n || 1, out = (hits, have = hits.length, goal = want) => ({ hits, raw: have, have: max(0, min(goal, have - (need.more ? from : 0))), want: goal }), N = need;
  if (N.t) {
    const R = rooms(s), at = o => R.at(o.x, o.z), sort = s.items.filter(i => i.t === N.t && (!N.size || i.n >= N.size) && (!N.v || i.v === N.v) && (N.c == null || colorsOf(i.t, i.v)[i.c] === goods[N.t].colors[N.c]) && (!N.on || baseOf(s, i)?.o.t === N.on) && (!N.room || info[at(i)]?.kind === N.room) && (!N.paper || s.cells[floor(i.x) + ',' + floor(i.z)]?.[1] === N.paper) && (!N.with || s.items.some(o => o.t === N.with && at(o) === at(i))));
    return out(sort.sort((a, b) => a.id - b.id));
  }
  if (N.room) return out(info.filter(r => r.kind === N.room)); if (N.rooms) return out(info, info.length, N.rooms);
  if (N.wide) { const best = info.slice().sort((a, b) => span(a) - span(b)); return out(best, best.length ? span(best.at(-1)) : 0, N.wide); }
  if (N.hole) return out(s.holes.filter(h => h.t === N.hole && h.n >= (N.size || 1)).sort((a, b) => a.id - b.id));
  if (N.paper || N.floor) return out(info.filter(r => r.cells.every(([x, z]) => { const c = s.cells[x + ',' + z]; return N.paper ? c[1] === N.paper : c[0] === N.floor; })));
  if (N.plant) return out(s.plants.filter(p => p.t === N.plant)); if (N.animal) return out(s.animals.filter(p => p.t === N.animal));
  if (N.prop) return out(s.props.filter(p => p.t === N.prop && (!N.near || s.props.some(q => q.t === N.near && hypot(q.x - p.x, q.z - p.z) < 6))));
  if (N.house != null) return out(s.houses.filter(h => (!N.house || h.style === N.house) && h.f >= (N.floors || 1)));
  if (N.river) return out(s.strokes.filter(q => q.k === 'river' && long(q.p) >= N.river)); if (N.path) return out(s.strokes.filter(q => q.k === 'path' && q.t === N.path && long(q.p) >= N.long));
  if (N.fence) { const best = s.fences.slice().sort((a, b) => long(a.p) - long(b.p)); return out(best, best.length ? floor(long(best.at(-1).p)) : 0, N.fence); } return out([]);
}
// What is saved: the wish being asked, how many there were when it was heard, the days wishes came true, and the ones put off.
export function wishState(raw) {
  const q = raw && typeof raw === 'object' ? raw : {}, done = {}; for (const k in q.done && typeof q.done === 'object' ? q.done : {}) if (wishOf[k]) done[k] = Number.isInteger(q.done[k]) ? q.done[k] : 0;
  return { now: wishOf[q.now] && !done[q.now] ? q.now : null, from: Number.isInteger(q.from) && q.from > 0 ? q.from : 0, done, skip: Array.isArray(q.skip) ? [...new Set(q.skip.filter(k => wishOf[k] && !done[k]))] : [] };
}
// The next wish: friends who live here, in their own order, things not built yet first. A friend who came late in the story asks for a first thing right away. open says who may ask now.
const late = new Set(['p10']);
export function choose(s, info = roomInfo(s)) {
  const W = s.wish, list = wishes.filter(w => !W.done[w.id] && s.family.includes(w.who) && (w.step === 1 || W.done[w.who + '-' + (w.step - 1)]) && (!w.need.isle || s.open) && given(s, w)), put = w => W.skip.indexOf(w.id) + 1, ready = w => { const m = measure(s, w.need, w.need.more ? 1e9 : 0, info); return m.have >= m.want ? 1 : 0; };
  return list.map((w, i) => [put(w), ready(w), w.step - (w.step === 1 && late.has(w.who)), i, w]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3])[0]?.[4] || null;
}
// The next thing to do for a wish, as a tool and a choice in its tray.
export function firstStep(s, need, info = roomInfo(s)) {
  const N = need, has = t => s.items.some(i => i.t === t), shop = t => [goods[t].shelf, t]; if (N.t) { if (N.room && !info.some(r => r.kind === N.room)) return ['room', N.room]; if (N.on && !has(N.on)) return shop(N.on); if (N.with && !has(N.with)) return shop(N.with); if (N.paper && !Object.values(s.cells).some(c => c[1] === N.paper)) return ['paper', N.paper]; return shop(N.t); }
  if (N.room) return ['room', N.room]; if (N.rooms) return N.rooms > 5 ? ['room', 'grow'] : ['wall']; if (N.wide) return ['room', 'grow']; if (N.hole) return ['window', N.hole]; if (N.paper) return ['paper', N.paper]; if (N.floor) return ['floor', N.floor];
  if (N.plant) return ['plant', N.plant]; if (N.prop) return ['prop', N.near && !s.props.some(p => p.t === N.near) ? N.near : N.prop]; if (N.animal) return ['animal', N.animal]; if (N.house != null) return ['house', N.house || 'timber']; if (N.river) return ['river']; return ['path', N.fence ? 'fence' : N.path];
}
// Which picture stands for a wish.
export const wishPic = N => N.t ? 'goods:' + [N.t, ...(N.v || N.c != null || N.size ? [N.v || Object.keys(goods[N.t].shapes)[0], N.size || goods[N.t].n[2], N.c || 0] : [])].join(':') : N.room ? 'goods:' + { bed: 'bed', cook: 'kitchen', bath: 'tub', play: 'blocks', read: 'shelf', live: 'sofa' }[N.room] : N.rooms ? 'mini:hwall' : N.wide ? 'mini:hroom' : N.hole ? 'mini:' + { window: 'hwindow', round: 'hwindow2', arch: 'harch', door: 'hwall' }[N.hole] : N.paper ? 'paper:' + N.paper : N.floor ? 'floor:' + N.floor : N.plant ? 'plant:' + N.plant : N.prop ? 'prop:' + N.prop : N.animal ? 'animal:' + N.animal : N.house != null ? 'house:' + (N.house || 'timber') : N.river ? 'mini:river' : N.fence ? 'mini:fence' : 'mini:stone';
// What the trays hold, and where in a shape's colours a wished colour is.
export const colorAt = (t, v, c) => colorsOf(t, v).indexOf(goods[t].colors[c]);
