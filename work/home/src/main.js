// Starts the game, or the parent's page when the address ends in ?view=parent.
import { Raycaster, Vector3 } from 'three';
import { Game } from './game.js';
import { ParentReport } from 'bank';
import { Account } from './account.js';
import { newer, outdated, renew } from './edition.js';
import reportCss from 'report.css';
const key = 'kkokkone-home-v2', names = { me: 'kkokkone-account-v1', home: key, spare: 'kkokkone-home-spare-v1', known: 'kkokkone-account-known-v1', journal: 'kkokkone-study-journal-v1:', photo: 'kkokkone-home-photo-v1:' }, params = new URL(location.href).searchParams; let warned = false;
function load() { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }
if (ParentReport.active()) { const st = document.createElement('style'); st.textContent = reportCss; document.head.append(st); ParentReport.open(); }
else (async () => {
  // A house saved on another device comes in before this one is drawn.
  const account = new Account(names); account.renew = renew; await account.open(); if (account.stale || outdated() || newer(load())) return renew(); let game; const host = { account, load, save(s) { if (account.gone) return; if (outdated()) { account.gone = true; return renew(); } try { localStorage.setItem(key, JSON.stringify(s)); account.touch(); } catch { if (!warned) { warned = true; game.ui.toast('이 기기에 저장할 자리가 없어. 창을 닫으면 처음부터야.'); } } }, photo(id, one) { try { if (one) { localStorage.setItem(names.photo + id, JSON.stringify(one)); account.touch(); } return JSON.parse(localStorage.getItem(names.photo + id)); } catch { return null; } }, spend: () => true, stock: () => ({}), name: k => k, closed() {}, debug: params.has('debug'), tier: params.has('tier') ? +params.get('tier') : undefined }; game = new Game(host); account.watch(() => { if (game.saving) game.flush(); });
  addEventListener('pagehide', () => game.saving && game.flush()); game.start(document.body).then(() => { if (host.debug) debug(game); game.ui.parent?.greet(); }, e => { console.error(e); game.ui.wait.innerHTML = '<span>이 기기에서는 3D 화면을 열 수 없어요. 브라우저를 새로 고치거나 다른 기기에서 열어 주세요.</span>'; });
})();
// Handles for the test scripts, only with ?debug in the address.
import { LEARNING, checkBank, nextLesson, nextCheck, levelForAge, PIC } from './bank/index.js';
import { pics, alias } from './pics.js';
import { repair } from './state.js';
import { goods, gifts } from './goods.js';
import { papers, floors } from './look.js';
import * as plan from './plan.js';
import * as layout from './layout.js';
import * as wish from './wishes.js';
import { options } from './ui.js';
import * as books from './books.js';
function debug(g) { window.game = g; window.__parts = { goods, plan, layout, wish, options, books, Raycaster, Vector3 }; window.__pics = [...Object.keys(pics).map(k => 'pic:' + k), ...Object.values(alias)]; window.__goods = Object.entries(goods).flatMap(([t, p]) => Object.keys(p.shapes).map(v => `goods:${t}:${v}`)); window.__look = [...Object.keys(papers).map(k => 'paper:' + k), ...Object.keys(floors).map(k => 'floor:' + k)]; window.__gifts = gifts; window.__repair = repair; window.__bank = { levelForAge, LEARNING, checkBank, nextLesson, nextCheck }; window.__picNames = PIC; }
