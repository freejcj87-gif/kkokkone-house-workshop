// Small helpers for writing Korean sentences around words and numbers.
export const random = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const tail = w => { const c = String(w).replace(/[^가-힣0-9]/g, '').slice(-1); if (/\d/.test(c)) return { 0: 21, 1: 8, 2: 0, 3: 16, 4: 0, 5: 0, 6: 1, 7: 8, 8: 8, 9: 0 }[c]; const n = c.charCodeAt(0) - 44032; return n >= 0 && n < 11172 ? n % 28 : 0; };
// j('사과', '을를') -> '사과를', j(3, '이야') -> '3이야'
const forms = { 을를: ['을', '를'], 은는: ['은', '는'], 이가: ['이', '가'], 과와: ['과', '와'], 이야: ['이야', '야'], 이랑: ['이랑', '랑'], 이고: ['이고', '고'], 이니: ['이니까', '니까'], 이라고: ['이라고', '라고'] };
export const j = (w, k) => { const t = tail(w); if (k === '로') return w + (t && t !== 8 ? '으로' : '로'); return w + forms[k][t ? 0 : 1]; };
const ones = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'], tens = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'], sino = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
export const native = n => n === 100 ? '백' : tens[n / 10 | 0] + ones[n % 10];
export const of = (n, unit) => n > 20 && n % 10 === 0 || n > 99 ? n + unit : (native(n).replace(/하나$/, '한').replace(/둘$/, '두').replace(/셋$/, '세').replace(/넷$/, '네').replace(/^스물$/, '스무')) + ' ' + unit;
export const read = n => { if (n >= 10000) { const a = Math.floor(n / 10000), b = n % 10000; return (a === 1 ? '' : read(a)) + '만' + (b ? ' ' + read(b) : ''); } let s = ''; [[1000, '천'], [100, '백'], [10, '십'], [1, '']].forEach(([v, u]) => { const d = Math.floor(n / v) % 10; if (d) s += (d === 1 && v > 1 ? '' : sino[d]) + u; }); return s || '영'; };
export const count = n => Array.from({ length: n }, (_, i) => native(i + 1)).join(', ') + '!';
