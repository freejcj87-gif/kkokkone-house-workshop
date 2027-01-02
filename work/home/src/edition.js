// Which furniture, papers and neighbours this page knows. Raise EDITION in the same change that adds anything an older page would throw away on reading.
// A page that meets a house from a newer one saves nothing and asks to be opened again, so nothing in that house is lost.
export const EDITION = 2; // 2: the sea gifts, the lighthouse and the otter
const KEY = 'kkokkone-home-edition-v1';
export const newer = s => (s?.edition || 0) > EDITION;
// The newest page this browser has opened. Another tab left open from before must not write over its house.
export function outdated() { try { const n = +localStorage.getItem(KEY) || 0; if (n < EDITION) localStorage.setItem(KEY, EDITION); return n > EDITION; } catch { return false; } }
export function renew() {
  if (document.querySelector('.isl-renew')) return; const box = document.createElement('div'); box.className = 'isl-renew'; box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-label', '새 판이 나왔어');
  box.innerHTML = `<style>.isl-renew{position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:16px;background:linear-gradient(#bfe6eef2,#7fcdd0f2);font-family:"Malgun Gothic","Apple SD Gothic Neo",sans-serif;color:#43352a;text-align:center;word-break:keep-all}.isl-renew section{width:min(92vw,400px);box-sizing:border-box;padding:26px 24px 24px;border-radius:30px;background:#fffaf0;box-shadow:0 14px 40px rgba(40,50,60,.3);display:grid;gap:12px;justify-items:center}.isl-renew h2{margin:0;font-size:26px}.isl-renew p{margin:0;font-size:18px;font-weight:700;line-height:1.5}.isl-renew small{font-size:14px;line-height:1.5;color:#7a6754}.isl-renew button{display:inline-flex;align-items:center;gap:10px;min-height:64px;padding:0 30px;border:0;border-radius:32px;background:#4f9a4b;color:#fff;font:850 21px/1 inherit;font-family:inherit;cursor:pointer}</style><section><h2>새 판이 나왔어!</h2><p>새로 고치면 이어서 놀 수 있어.<br>꾸민 집은 그대로 있어.</p><button type="button"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.500 12a7.500 7.500 0 11-2.300-5.400M19.800 3.200v4.300h-4.300"/></svg>새로 고치기</button><small>눌러도 이 화면이 또 나오면, 창을 모두 닫고 잠시 뒤에 다시 열어 주세요.</small></section>`;
  const b = box.querySelector('button'); b.onclick = () => location.reload(); document.body.append(box); b.focus();
}
