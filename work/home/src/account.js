// One parent's account keeps the same house and study record on every device. Everything is saved on the device first, so the game never waits for it.
import { EDITION, newer } from './edition.js';
const { url: SITE, key: KEY } = __ACCOUNT__, { min, max } = Math;
const sign = t => { let h = 2166136261, g = 5381; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h = Math.imul(h ^ c, 16777619); g = Math.imul(g, 33) + c | 0; } return (h >>> 0).toString(36) + (g >>> 0).toString(36); };
// A house without one star has not been touched, so it gives way without a question (blank).
// What counts as building: the hour, the season, a hint already seen or the next wish do not make two houses different.
const core = ({ edition, wish, ...s }) => sign(JSON.stringify({ ...s, hour: 0, season: 0, sound: 0, seen: 0, level: 0, ...(Object.keys(wish?.done || {}).length ? { wish: wish.done } : {}) })), blank = s => !s?.xp, lock = (name, fn) => navigator.locks ? navigator.locks.request(name, fn) : fn();
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); return true; } catch { return false; } };
const device = () => { const a = navigator.userAgent, pad = /iPad|Tablet/i.test(a) || /Macintosh/.test(a) && navigator.maxTouchPoints > 1 || /Android/.test(a) && !/Mobile/.test(a); return pad ? '태블릿' : /iPhone|Android/i.test(a) ? '휴대폰' : '컴퓨터'; };
export class Account {
  constructor(names) { this.names = names; this.on = !!SITE; this.me = this.on ? get(names.me) : null; this.clash = null; this.gone = false; this.wait = 30000; this.listeners = []; this.study = ''; }
  get signed() { return !!this.me && !this.me.lost; }
  get state() { return !this.me ? 'guest' : this.clash ? 'clash' : this.me.lost ? 'lost' : this.behind ? 'wait' : 'ok'; }
  tell() { this.listeners.forEach(f => f(this.state)); }
  keep() { if (this.me) put(this.names.me, this.me); this.tell(); }
  house() { return get(this.names.home); }
  // ---- talking to the server
  async call(path, body, auth = true, keepalive = false, again = false) {
    const head = { apikey: KEY, 'content-type': 'application/json' }; if (auth) head.authorization = 'Bearer ' + await this.token(); const text = JSON.stringify(body), r = await fetch(SITE + path, { method: 'POST', headers: head, body: text, keepalive: keepalive && text.length < 50000, signal: AbortSignal.timeout(15000) }), raw = await r.text(); let out = null; try { out = raw ? JSON.parse(raw) : null; } catch { }
    if (r.ok) return out; if (auth && !again && r.status === 401 && !path.includes('logout')) { this.me.until = 0; this.keep(); return this.call(path, body, auth, keepalive, true); } throw Object.assign(Error(out?.error_code || out?.message || 'HTTP ' + r.status), { status: r.status, code: out?.error_code || out?.code || '' });
  }
  rpc(name, body = {}, keepalive) { return this.call('/rest/v1/rpc/' + name, body, true, keepalive); }
  session(r) { return { access: r.access_token, refresh: r.refresh_token, until: Date.now() + (r.expires_in || 3600) * 1000 }; }
  // Two tabs must not spend the same refresh key, so the newest one is read inside the lock.
  async token() {
    if (this.me.until - Date.now() > 60000) return this.me.access;
    return lock(this.names.me, async () => { const now = get(this.names.me); if (now?.id === this.me.id && now.until - Date.now() > 60000) { Object.assign(this.me, { access: now.access, refresh: now.refresh, until: now.until }); return this.me.access; } try { Object.assign(this.me, this.session(await this.call('/auth/v1/token?grant_type=refresh_token', { refresh_token: now?.refresh || this.me.refresh }, false))); this.keep(); return this.me.access; } catch (e) { if (e.status >= 400 && e.status < 404) { this.me.lost = 1; this.keep(); } throw e; } });
  }
  // ---- signing in and out
  sendCode(email) { return this.call('/auth/v1/otp', { email, create_user: true }, false); }
  // Returns 'took' when the account's house came to this device, 'kept' when this device's house went up, 'new' when there is none yet, or 'clash' when someone must choose.
  async enter(email, code) {
    const r = await this.call('/auth/v1/verify', { type: 'email', email, token: code }, false), old = this.me?.id === r.user.id ? this.me : {}; this.me = { rev: 0, mark: '', at: '', ...old, id: r.user.id, email, ...this.session(r), lost: 0 }; this.keep();
    const got = await this.rpc('open_home'); if (this.late(got)) return 'old'; const mine = this.house(), same = old.id && got && got.rev === this.me.rev; if (got && !same) { if (blank(mine) || core(mine) === core(got.data) || old.id && core(mine) === this.me.mark) { this.take(got, 'took'); await this.journal().catch(() => { }); return 'took'; } if (!blank(got.data)) { this.clash = got; this.tell(); return 'clash'; } Object.assign(this.me, { rev: got.rev, mark: '' }); }
    if (!got) this.me.rev = 0; await this.push(); await this.journal().catch(() => { }); return this.clash ? 'clash' : mine ? 'kept' : 'new';
  }
  // Only a house that is safely in the account leaves this device.
  async leave() { if (this.signed) { await this.push(); if (this.clash || this.behind) throw Error('not saved'); await this.journal(); await this.call('/auth/v1/logout?scope=local', {}).catch(() => { }); } this.gone = true; this.me = null; for (const k of [...this.records().map(k => this.slot(k)), ...Object.values(this.names).slice(0, 4)]) localStorage.removeItem(k); }
  async erase() { await this.rpc('delete_account'); this.me = null; this.clash = null; this.behind = false; for (const k of [this.names.me, this.names.known]) localStorage.removeItem(k); this.tell(); }
  // ---- the house
  take(got, note = '') { const was = localStorage.getItem(this.names.home); if (this.clash && was) put(this.names.spare, was); if (!put(this.names.home, got.data)) throw Error('no room'); Object.assign(this.me, { rev: got.rev, mark: core(got.data), saved: Date.parse(got.at) || Date.now(), note }); this.clash = null; this.behind = false; this.keep(); this.gone = note === 'took'; }
  // The account holds a house from a newer page. Nothing is taken or sent until this page is opened again.
  late(got) { if (!newer(got)) return false; this.flush?.(); this.gone = this.stale = true; this.renew?.(); return true; }
  // Before the house is drawn: a newer one from another device comes first.
  async open() { if (!this.signed) return; const late = new Promise(ok => setTimeout(ok, 3500, 'late')); this.first = await Promise.race([this.look(false).catch(() => 'off'), late]); }
  look(reload = true) { return this.queue(() => this.check(reload)); }
  async check(reload) {
    if (!this.signed || this.clash || this.gone) return; const head = await this.rpc('open_home', { p_full: false }); if (this.late(head)) return 'old'; if (!head) { this.me.rev = 0; this.keep(); return this.send(); } if (head.rev === this.me.rev) return; const got = await this.rpc('open_home'); if (!got || this.late(got) || this.drawn && !reload) return; this.flush?.(); const mine = this.house(); // read last, so nothing built meanwhile is missed
    if (blank(mine) || core(mine) === this.me.mark || core(mine) === core(got.data)) return this.move(got); if (blank(got.data)) { Object.assign(this.me, { rev: got.rev, mark: '' }); this.keep(); return this.send(); } this.clash = got; this.tell(); return 'clash';
  }
  move(got) { this.take(got, 'moved'); if (this.drawn) { this.gone = true; location.reload(); } return 'moved'; }
  // One save at a time. A reply lost on the way is recognised by its own mark, not taken for somebody else's house.
  queue(job) { return this.line = (this.line || Promise.resolve()).catch(() => { }).then(job); }
  push(keepalive) { return this.queue(() => this.send(keepalive)); }
  async send(keepalive) {
    if (!this.signed || this.clash || this.gone) return; const s = this.house(); if (!s) return; const mark = core(s); if (mark === this.me.mark) { this.behind = false; this.tell(); return; } this.behind = true; const tried = this.me.tried; this.me.tried = mark; this.keep();
    const out = await this.rpc('save_home', { p_data: s, p_rev: this.me.rev, p_device: device(), p_edition: EDITION }, keepalive); if (out.ok) { Object.assign(this.me, { rev: out.rev, mark, saved: Date.now() }); this.behind = core(this.house() || s) !== mark; this.wait = 30000; this.keep(); return; }
    if (this.late(out)) return; const got = await this.rpc('open_home'), theirs = got && core(got.data); if (!got || theirs === mark || theirs === tried) { Object.assign(this.me, { rev: got?.rev || 0, mark: theirs || '' }); this.keep(); if (theirs !== mark) return this.send(keepalive); this.behind = false; this.tell(); return; } if (blank(s)) return this.move(got); if (blank(got.data)) { Object.assign(this.me, { rev: got.rev, mark: '' }); this.keep(); return this.send(keepalive); } this.clash = got; this.tell();
  }
  // The child picks one of two houses; the other stays on this device and can be brought back.
  async choose(theirs) { const got = this.clash; if (theirs) { this.take(got, 'took'); await this.journal().catch(() => { }); return; } put(this.names.spare, got.data); Object.assign(this.me, { rev: got.rev, mark: '' }); this.clash = null; this.keep(); await this.push(); await this.journal().catch(() => { }); }
  bringBack() { const old = localStorage.getItem(this.names.spare), now = localStorage.getItem(this.names.home); if (!old) return false; this.gone = true; put(this.names.spare, now); return put(this.names.home, old); }
  // ---- the study record: one row for each answer, joined with what other devices sent
  // Photographs of wishes travel with it as p:…, but are kept apart on the device so that they take no room from the study record.
  slot(k) { return k.startsWith('p:') ? this.names.photo + k.slice(2) : this.names.journal + k; }
  records() { const out = [], { journal: p, photo: f } = this.names; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k?.startsWith(f)) out.push('p:' + k.slice(f.length)); else if (k?.startsWith(p) && k !== p + 'margin') out.push(k.slice(p.length)); } return out; }
  async journal() {
    if (!this.signed) return; const read = k => localStorage.getItem(this.slot(k)), known = new Set((localStorage.getItem(this.names.known) || '').split(',').filter(Boolean)), size = known.size; let room = 900000; for (const k of this.records()) if (!k.startsWith('p:')) room -= k.length + read(k).length;
    let at = this.me.at ? new Date(Date.parse(this.me.at) - 120000).toISOString() : '-infinity', from = ''; for (; ;) { const rows = await this.rpc('open_journal', { p_at: at, p_k: from }); for (const [k, v, t] of rows) { const text = JSON.stringify(v), old = get(this.slot(k)); if (!old || !old.done && v.done) { if (!k.startsWith('p:')) room -= text.length + k.length; if (room > 0) put(this.slot(k), text); known.add(sign(k + text)); } else if (!('done' in v) || v.done) known.add(sign(k + read(k))); at = t; from = k; } if (rows.length) this.me.at = at; if (rows.length < 500) break; }
    const mine = this.records().map(k => [k, read(k)]).filter(([k, t]) => t && t.length < 19000 && !known.has(sign(k + t))); while (mine.length) { let n = 0, size = 0; while (n < min(200, mine.length) && (size += mine[n][1].length) < 250000) n++; const part = mine.splice(0, max(1, n)); await this.rpc('save_journal', { p_rows: part.map(([k, t]) => [k, JSON.parse(t)]) }); part.forEach(([k, t]) => known.add(sign(k + t))); } if (known.size !== size) put(this.names.known, [...known].join(',')); this.keep();
  }
  // ---- while playing
  touch() { if (!this.signed || this.clash || this.gone) return; const now = Date.now(); this.since ||= now; clearTimeout(this.timer); this.timer = setTimeout(() => this.turn(), min(6000, max(200, 25000 - (now - this.since)))); if (!this.behind) { this.behind = true; this.tell(); } }
  async turn(keepalive) { clearTimeout(this.timer); this.since = 0; if (!this.signed || this.clash || this.gone) return; try { await this.push(keepalive); const h = this.house(), t = JSON.stringify([h?.study, h?.wish?.done]); if (t !== this.study) { await this.journal(); this.study = t; } } catch { if (this.signed && !this.gone) { clearTimeout(this.timer); this.timer = setTimeout(() => this.turn(), this.wait); this.wait = min(this.wait * 2, 300000); } this.tell(); } }
  watch(flush) {
    if (!this.on) return; this.drawn = true; this.flush = flush; if (this.signed) this.timer = setTimeout(() => (this.first === 'late' || this.first === 'off' ? this.look().catch(() => { }) : Promise.resolve()).then(() => this.turn()), 2500); addEventListener('online', () => this.turn()); let away = 0;
    document.addEventListener('visibilitychange', () => { if (document.hidden) { away = Date.now(); flush(); this.turn(true); } else if (away && Date.now() - away > 15000 && this.signed) this.look().catch(() => { }); });
  }
}
