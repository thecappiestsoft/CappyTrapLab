/* Lekcja: komputer prowadzącego (stan gry, pokój, rzutnik w drugim oknie, pilot) i telefon ucznia. */
(function (K) {
'use strict';
const { h, L, btn } = K, V = K.V, $ = id => document.getElementById(id), J = JSON.stringify;
const qs = new URLSearchParams(location.search), CFG = K.CFG = () => ({ app: 'kapitraplab', lang: K.lang, nicks: 'generated', ...(location.protocol === 'file:' ? { joinUrl: 'https://app.cappysoft.pl/CappyTrapLab/' } : {}), ...(/^\d+$/.test(qs.get('broker') || '') ? { brokers: ['ws://127.0.0.1:' + qs.get('broker')] } : {}), ...(qs.has('local') ? { local: true } : {}) });
const NAMES = new Set(['next', 'pause', 'time', 'skip', 'end', 'edit', 'say', 'aloud', 'why', 'hand', 'label', 'tt']);

/* ================= komputer prowadzącego ================= */
class Lesson {
  constructor(G, room, view) { this.G = G; this.room = room; this.view = view; this.sent = {}; this.off = []; this.imgs = {}; this.alts = {}; for (const q of G.qs) if (q.img) { this.imgs[q.id] = q.img; if (q.alt) { this.alts[q.id] = q.alt; K.ALT.set(q.img, q.alt); } } V.setImages(this.imgs); }
  start() {
    const r = this.room; if (r) {
      const pic = () => { for (const [k, v] of Object.entries(this.imgs)) if (!r.doc.has('img:' + k)) r.doc.set('img:' + k, v); for (const [k, v] of Object.entries(this.alts)) if (!r.doc.has('alt:' + k)) r.doc.set('alt:' + k, v); }; pic();
      this.off.push(r.on('people', () => this.people()), r.on('message', m => this.message(m)), r.on('vote round closed', () => this.votes()), r.on('status', () => this.draw())); this.people();
    }
    this.onMsg = e => { if (e.data === 'ktl-ready' && e.source && (e.origin === location.origin || e.origin === 'null' || location.protocol === 'file:')) { if (this.win !== e.source) { this.win = e.source; this.winImg = false; } this.toWindow(); } }; window.addEventListener('message', this.onMsg);
    this.leave = e => { if (this.G.ph !== 'end') { e.preventDefault(); e.returnValue = ''; } }; window.addEventListener('beforeunload', this.leave);
    this.timer = setInterval(() => this.tick(), 250); this.push(); this.draw(); return this;
  }
  stop(end) { clearInterval(this.timer); this.off.forEach(f => f()); window.removeEventListener('message', this.onMsg); window.removeEventListener('beforeunload', this.leave); try { sessionStorage.removeItem('ktl.game'); } catch (e) { } if (this.win) try { this.win.postMessage({ ktl: 'bye' }, '*'); } catch (e) { } if (end && this.room) this.room.end(); K.lesson = null; }
  save() { try { sessionStorage.setItem('ktl.game', J({ G: this.G, view: this.view, room: this.room ? this.room.code : '' })); } catch (e) { if (!this.warned) { this.warned = 1; K.toast(L('Brak miejsca na zapis. Nie odświeżaj strony do końca lekcji.', 'No room to save. Do not refresh until the lesson ends.'), 1); } } }

  people() {
    const G = this.G, seen = new Set(); for (const p of this.room.people) { if (p.pilot) { delete G.players[p.id]; continue; } seen.add(p.id); K.person(G, p.id, { nick: p.nick, team: p.team || null, on: p.online }); }
    for (const id of Object.keys(G.players)) if (!seen.has(id)) G.players[id].on = false; this.push();
  }
  message(m) {
    const G = this.G, d = m.data || {}, p = m.from; if (m.person.pilot) { if (m.type === 'cmd' && NAMES.has(d.n) && Array.isArray(d.a)) { m.reply(1); this.cmd(d.n, ...d.a); } else m.reply({ err: 'no' }); return; }
    if (!G.players[p]) this.people(); let err = '';
    if (m.type === 'trap') { if (G.ph !== 'traps') err = 'late'; else if (d.i !== K.writes(G, p)) err = 'late'; else err = K.addTrap(G, d.i, p, d).err || ''; }
    else if (m.type === 'home') { let n = 0; if (G.opts.home) for (const t of (Array.isArray(d.list) ? d.list : []).slice(0, 20)) { const i = G.qs.findIndex(q => q.id === t.id); if (i >= 0 && !G.items[i].opts && !G.items[i].traps.some(x => x.by === p) && !K.addTrap(G, i, p, t).err) n++; } m.reply({ n }); this.push(); return; }
    else if (m.type === 'why') { const t = K.str(d.text, 200); if (G.ph !== 'reflect') err = 'late'; else if (!t) err = 'empty'; else K.item(G).why[p] = { text: t, o: K.item(G).opts.some(o => o.id === d.o) ? d.o : '', on: false }; }
    else if (m.type === 'tt') err = K.TT.submit(G, p, d); else err = 'no';
    m.reply(err ? { err } : 1); this.push();
  }
  votes() { const r = this.room.round, G = this.G; if (G.ph !== 'vote' || !r || r.meta.seq !== G.seq) return; K.item(G).votes = {}; for (const [p, o] of Object.entries(r.votes || {})) K.vote(G, p, o); this.push(); }

  /** Jedyne miejsce, w którym zmienia się gra; polecenia z panelu i z pilota idą tą samą drogą. */
  cmd(n, ...a) {
    const G = this.G, it = K.item(G), i = K.cur(G);
    if (n === 'next') { const ph = K.nextPhase(G); if (ph) this.go(ph); else K.toast(G.ph === 'pick' ? L('Wybierz co najmniej jedną pułapkę.', 'Choose at least one trap.') : L('Najpierw wyjaśnienie.', 'Explanation first.'), 1); }
    else if (n === 'pause') { if (G.ph !== 'vote' || !this.room) K.pause(G); } else if (n === 'time') { const s = Math.min(300, Math.max(5, +a[0] || 0)); K.addTime(G, s); if (this.room && G.ph === 'vote') this.room.addTime(s); }
    else if (n === 'skip') this.go(G.b + 1 < G.blocks.length ? 'skip' : 'end'); else if (n === 'end') this.go('end');
    else if (n === 'edit') { const f = K.EDIT[a[0]], q = +a[1]; if (f && G.ph === 'pick' && K.block(G).includes(q)) { const r = f(G, q, ...a.slice(2)); if (a[0] === 'pick' && r !== 'max') announce(L('Wybrane: ', 'Chosen: ') + K.picked(G, q).length + L(' z 3', ' of 3')); if (r === 'max') K.toast(L('Do głosowania wchodzą najwyżej trzy pułapki.', 'At most three traps go to the vote.'), 1); } }
    else if (n === 'say') { const t = K.str(a[0], 600); if (t && G.ph === 'explain') { it.say = t; it.done = true; } } else if (n === 'aloud') it.done = true; else if (n === 'why') { if (it.why[a[0]]) it.why[a[0]].on = !it.why[a[0]].on; }
    else if (n === 'hand') { if (it.opts && it.opts.some(o => o.id === a[0])) it.hand[a[0]] = Math.min(99, Math.max(0, Math.round(+a[1]) || 0)); } else if (n === 'label') { if (G.players[a[0]]) G.labels[a[0]] = K.str(a[1], 30); }
    else if (n === 'tt' && ['open', 'show', 'drop', 'answer', 'more', 'close'].includes(a[0]) && (a[0] !== 'open' || G.ph === 'rank')) { K.TT[a[0]](G, a[1]); if (a[0] === 'answer') K.sound(G.tt.now.pick === G.tt.now.a ? 'go' : 'snap'); }
    this.push(true);
  }
  go(ph) {
    const G = this.G, r = this.room; if (G.ph === 'vote' && r) { r.closeRound(); this.votes(); }
    if (ph === 'skip') { G.ph = 'rank'; G.k = 0; ph = K.nextPhase(G); } K.go(G, ph);
    if (ph === 'vote') { K.sound('go'); if (r) { const q = G.qs[K.cur(G)]; r.openRound({ question: q.q, options: K.item(G).opts.map(o => ({ id: o.id, text: o.pt ? o.id : o.text })), seconds: G.opts.tv, meta: { seq: G.seq }, validate: p => !p.pilot && K.votes(G, p.id) || 'no' }); } } else if (r && r.round && ph !== 'reveal') r.clearRound();
    if (ph === 'reveal') K.sound(K.bestTraps(G).some(b => b.q === G.qs[K.cur(G)].q) ? 'snap' : 'go'); if (ph === 'end') { K.sound('win'); this.finish(); }
    if (this.view !== 'both') { if (this.back && ph !== 'pick') { this.view = this.back; this.back = null; } }
  }
  finish() { const G = this.G; if (G.stored) return; G.stored = true; const t = [...new Set(G.qs.map(q => (K.SUBJECTS.find(s => s[0] === q.s) || [])[K.lang === 'en' ? 2 : 1]).filter(Boolean))].slice(0, 2).join(', ') || L('Lekcja', 'Lesson'); this.map = K.buildMap(G, t); if (!this.map.questions.length) return; K.store.set('maps', [this.map, ...K.store.get('maps', [])].slice(0, 40)); K.store.set('bank', K.bankAdd(K.store.get('bank', {}), this.map)); }
  tick() {
    const G = this.G, l = K.left(G), hand = G.opts.hand; if (G.end && !G.held && !l) { const over = Date.now() - G.end; if (G.ph === 'question') return this.cmd('next'); if (G.ph === 'traps' && !hand && over > 2500) return this.cmd('next'); if (G.ph === 'vote' && !this.closed && this.room && over > 1000) { this.closed = 1; this.room.closeRound(); this.votes(); this.push(); } } if (G.ph !== 'vote') this.closed = 0;
    if (G.end && Date.now() - (this.sync || 0) > 8000) this.push(true);
  }
  /** Rozsyła tylko to, co się zmieniło. */
  push(now) { if (now) { clearTimeout(this.pt); this.pt = 0; this._push(true); } else if (!this.pt) this.pt = setTimeout(() => { this.pt = 0; this._push(); }, 120); }
  _push(force) {
    const G = this.G, S = this.S = K.publicState(G), r = this.room; if (r && !['ended', 'replaced'].includes(r.status)) {
      const sig = J({ ...S, left: 0 }); if (sig !== this.sent.S || force && S.left) { this.sent.S = sig; this.sync = Date.now(); r.setState(S); }
      for (const p of r.people) { const d = p.pilot ? this.forPilot() : K.personal(G, p.id), s = J(d); if (this.sent[p.id] !== s) { this.sent[p.id] = s; r.setData(p.id, d); } }
    }
    this.save(); this.draw(); this.toWindow();
  }
  data() { const G = this.G; return { G, S: this.S || K.publicState(G), scores: K.scores(G), imgs: this.imgs }; }
  forPilot() { const G = this.G, B = K.block(G), tt = G.tt && { in: Object.fromEntries(Object.entries(G.tt.in).map(([p, x]) => [p, { q: x.q, o: x.o }])), now: G.tt.now && { q: G.tt.now.q, o: G.tt.now.o }, seen: [] }; return { pilot: { G: { opts: G.opts, blocks: G.blocks, b: G.b, k: G.k, ph: G.ph, players: G.players, labels: G.labels, bonus: {}, tt, qs: G.qs.map((q, i) => B.includes(i) ? { ...q, img: q.img ? 1 : undefined } : 0), items: G.items.map((x, i) => B.includes(i) ? x : 0) }, S: { ...this.S, left: 0 }, scores: K.scores(G) } }; }

  /* ekran */
  stage() { const r = this.room, X = {}; if (this.G.ph === 'lobby' && r) { X.join = this.joinEl || (this.joinEl = h('div.join')); X.nicks = r.people.filter(p => p.online && !p.pilot).map(p => p.nick); } return V.stage(K.publicState(this.G), X); }
  toWindow() { if (!this.win || this.win.closed) return; const r = this.room; try { this.win.postMessage({ ktl: 'S', S: K.publicState(this.G), lang: K.lang, dark: document.documentElement.dataset.theme || '', imgs: this.winImg ? null : this.imgs, join: this.G.ph === 'lobby' && r ? { code: r.displayCode, addr: r.joinAddress, qr: r.qrSvg({}), nicks: r.people.filter(p => p.online && !p.pilot).map(p => p.nick) } : null }, '*'); this.winImg = true; } catch (e) { this.win = null; } }
  openWindow() { const w = window.open(location.href.split('#')[0].split('?')[0] + '?rzutnik', 'ktl-rzutnik', 'popup,width=1200,height=750'); if (!w) return K.toast(L('Przeglądarka zablokowała okno. Zezwól na wyskakujące okna dla tej strony.', 'The browser blocked the window. Allow pop-ups for this page.'), 1); this.win = w; this.winImg = false; this.setView('panel'); }
  setView(v) { this.view = v; this.back = null; this.save(); this.draw(); }
  draw() {
    const root = $('app'), G = this.G, r = this.room, both = this.view === 'both', stageOn = this.view === 'stage' || both, panelOn = this.view === 'panel' || both; if (!this.box) { this.box = h('main#main.lesson', { tabindex: -1 }, h('div.lbar'), h('div.stage'), h('div.panel')); root.replaceChildren(this.box); document.body.dataset.view = 'lesson'; }
    const [bar, st, pn] = this.box.children, send = (n, ...a) => this.cmd(n, ...a), pilot = r && r.people.some(p => p.pilot && p.online);
    K.mount(bar, h('strong.logo', 'CappyTrapLab'), r ? [h('span.code', L('Kod: ', 'Code: '), h('b', r.displayCode)), h('span', K.n(K.present(G).length, 'osoba osoby osób', 'person people')), r.status === 'reconnecting' ? h('span.warn', L('Łączę ponownie…', 'Reconnecting…')) : r.status === 'replaced' ? h('span.warn', L('Lekcja otwarta w innej karcie', 'Lesson open in another tab')) : null] : h('span', L('bez telefonów', 'no phones')), h('span.sp'), both ? null : [btn(L('Rzutnik', 'Projector'), () => this.setView('stage'), this.view === 'stage' ? 'on' : '', { 'aria-pressed': this.view === 'stage' }), btn(L('Panel', 'Panel'), () => this.setView('panel'), this.view === 'panel' ? 'on' : '', { 'aria-pressed': this.view === 'panel' })], btn(L('Okno na rzutnik', 'Projector window'), () => this.openWindow()), btn(K.store.get('mute', false) ? L('Dźwięk: nie', 'Sound: off') : L('Dźwięk: tak', 'Sound: on'), () => { K.store.set('mute', !K.store.get('mute', false)); this.draw(); }));
    st.hidden = !stageOn; pn.hidden = !panelOn; if (stageOn) {
      const s = this.stage(), last = this.seq !== G.seq || this.lk !== K.lang; this.lk = K.lang; st.dataset.ph = G.ph; st.classList.toggle('fresh', last); this.seq = G.seq; K.mount(st, s, both ? null : this.dock(send, pilot));
      if (this.joinEl && !this.joinUi && this.joinEl.isConnected) this.joinUi = CappyRoom.ui.host(this.joinEl, r, { lang: K.lang, end: false });
    }
    if (panelOn) K.mount(pn, V.panel(this.data(), send, { end: G.ph === 'end' ? this.end() : null, extra: this.extra(), h1: !stageOn }));
    /* cappy-a11y v1: nowy etap jest ogłaszany, a tytuł strony go nazywa */
    K.title(); if (this.told !== G.seq + '|' + G.ph) { const first = this.told === undefined, t = V.stage(K.publicState(G), {}).map(e => e && e.querySelector && e.querySelector('h1')).find(Boolean); this.told = G.seq + '|' + G.ph; if (t) announce(t.textContent); if (first) K.toMain(); }
  }
  dock(send, pilot) {
    const G = this.G, b = K.nextPhase(G) === null; if (pilot) return null; const need = { pick: L('Wybierz pułapki w panelu', 'Choose traps in the panel'), explain: b && L('Dopisz wyjaśnienie w panelu', 'Add an explanation in the panel'), end: L('Zobacz mapę błędów', 'See the misconception map') }[G.ph];
    return h('div.dock', need ? [btn(need, () => { this.back = 'stage'; this.view = 'panel'; this.draw(); }, 'go big'), G.ph === 'pick' ? h('span.hint', L('Panel pokazuje wpisy uczniów. Zasłoń rzutnik albo użyj telefonu jako pilota.', 'The panel shows pupils’ entries. Blank the projector or use your phone as a remote.')) : null] : btn({ lobby: L('Zacznij lekcję', 'Start the lesson'), vote: L('Pokaż wynik', 'Show the result') }[G.ph] || L('Dalej', 'Next'), () => send('next'), 'go big'), K.left(G) ? btn('+30 s', () => send('time', 30)) : null);
  }
  extra() {
    const r = this.room; if (!r) return this.G.ph === 'end' ? null : h('p.hint', L('Karty z literami A–D do wydruku są w pomocy na stronie głównej.', 'Printable A–D letter cards are in the help section on the home page.')); if (!this.ppl) { this.ppl = h('div'); this.pplUi = CappyRoom.ui.people(this.ppl, r, { lang: K.lang, pilot: true, teams: !!this.G.opts.teams }); this.jn2 = h('div'); this.jn2Ui = CappyRoom.ui.host(this.jn2, r, { lang: K.lang, end: false }); }
    return [h('details.people', { k: 'room' }, h('summary', L('Kod pokoju i QR', 'Room code and QR')), this.jn2), h('details.people', { k: 'conn' }, h('summary', L('Połączone urządzenia, drużyny i telefon jako pilot', 'Connected devices, teams and phone as remote')), h('p.hint', L('Dołącz swoim telefonem jak uczeń i kliknij przy nim „To mój telefon”. Dostanie ten panel, a komputer może cały czas pokazywać rzutnik.', 'Join with your own phone like a pupil and press “This is my phone” next to it. It gets this panel while the computer keeps showing the projector view.')), this.G.opts.teams ? btn(L('Wymieszaj drużyny', 'Shuffle teams'), () => r.shuffleTeams()) : null, this.ppl)];
  }
  end() { return [this.map && this.map.questions.length ? K.mapView(this.map) : h('p', L('W tej lekcji nie zebrano pułapek.', 'No traps were collected in this lesson.')), h('div.row', btn(L('Zakończ i wróć na stronę główną', 'Finish and go home'), () => { this.stop(true); K.home(); }, 'go'))]; }
}

K.startLesson = async (questions, opts, view) => {
  const G = K.newGame(questions, { ...opts, lang: K.lang }); let room = null; if (!opts.hand) { room = await CappyRoom.create(CFG()); if (opts.teams) room.setTeams(V.TEAMS().slice(0, opts.teams), 'auto'); }
  K.lesson = new Lesson(G, room, opts.hand ? 'both' : view); if (opts.hand) K.go(G, 'question'); return K.lesson.start();
};
/** Powrót po odświeżeniu karty. */
K.resumeLesson = async () => {
  let o; try { o = JSON.parse(sessionStorage.getItem('ktl.game')); } catch (e) { } if (!o || !o.G || o.G.v !== 1) return false; let room = null;
  if (o.room) { room = await CappyRoom.resumeHost(CFG()).catch(() => null); if (!room || room.code !== o.room) { sessionStorage.removeItem('ktl.game'); if (o.G.items.some(i => i.seen) && !o.G.stored) { const l = new Lesson(o.G, null, 'panel'); l.finish(); } return false; } }
  K.lesson = new Lesson(o.G, room, o.view); if (o.G.stored) K.lesson.map = K.store.get('maps', [])[0]; K.lesson.start(); return true;
};

/* ================= drugie okno: rzutnik ================= */
K.projector = () => {
  document.body.dataset.view = 'proj'; const el = h('main#main.stage', { tabindex: -1 }), root = $('app'); let last = 0; root.replaceChildren(el); K.mount(el, h('header.shead', h('h1', L('Czekam na lekcję…', 'Waiting for the lesson…'))), h('p.hint', L('To okno pokaże obraz na rzutnik, gdy główna karta poprowadzi lekcję.', 'This window will show the projector view once the main tab runs a lesson.'))); let join, key;
  window.addEventListener('message', e => {
    if (e.source !== window.opener || !e.data || !e.data.ktl) return; if (e.data.ktl === 'bye') return window.close(); const d = e.data; last = Date.now(); if (d.lang !== K.lang) { K.lang = d.lang; join = null; } document.documentElement.dataset.theme = d.dark; if (d.imgs) V.setImages(d.imgs);
    if (d.join && (!join || key !== d.join.code)) { key = d.join.code; const q = h('div.qr', { html: d.join.qr }); join = h('div.join', q, h('div', d.join.addr ? h('p', L('Wejdź na ', 'Go to '), h('b', d.join.addr)) : null, h('p', L('Kod pokoju', 'Room code')), h('p.bigcode', d.join.code))); }
    el.classList.toggle('fresh', el.dataset.seq !== String(d.S.seq)); el.dataset.seq = d.S.seq; el.dataset.ph = d.S.ph; K.mount(el, V.stage(d.S, { join: d.join && join, nicks: d.join && d.join.nicks })); document.documentElement.lang = K.lang; K.title();
  });
  const ping = () => { if (window.opener) try { window.opener.postMessage('ktl-ready', '*'); } catch (e) { } }; ping(); setInterval(() => { if (Date.now() - last > 3000) ping(); }, 1000);
};

/* ================= telefon ucznia ================= */
K.guest = room => {
  const el = h('main#main.phone', { tabindex: -1 }), root = $('app'); root.replaceChildren(el); document.body.dataset.view = 'phone'; history.replaceState(null, '', location.pathname + location.search); const A = { me: room.me }; let key = '', seq = -1, end = 0, over = false;
  const say = c => ({ correct: L('To właściwie poprawna odpowiedź albo prawie poprawna. Wymyśl błędną.', 'That is the correct answer, or nearly. Make up a wrong one.'), late: L('Czas minął.', 'Time is up.'), empty: L('Wpisz coś.', 'Write something.'), same: L('Każda odpowiedź musi być inna.', 'Each answer must be different.') })[c] || L('Nie udało się wysłać. Spróbuj jeszcze raz.', 'Sending failed. Try again.');
  const act = async (type, d) => { try { const r = await room.send(type, d); if (r && r.err) { A.msg = say(r.err); draw(); return false; } A.msg = ''; A.edit = false; draw(); if (type !== 'cmd') announce(L('Wysłane.', 'Sent.')); return true; } catch (e) { A.msg = CappyRoom.errorText(e, K.lang); draw(); return false; } };
  Object.assign(A, { onEdit: () => { A.edit = true; draw(); }, onDraft: v => { A.draft = v; }, onPoint: p => { A.pt = p; const b = el.querySelector('button.go'); if (b) b.disabled = false; }, onTrap: async t => { if (await act('trap', { i: A.data.i, ...('pt' in t ? { pt: A.pt } : t) })) A.draft = ''; }, onWhy: (text, o) => act('why', { text, o }), onTT: d => act('tt', d), onVote: async id => { A.pick = id; draw(); try { await room.vote(id); A.msg = ''; announce(L('Głos zapisany: ', 'Vote saved: ') + id); } catch (e) { A.pick = null; A.msg = CappyRoom.errorText(e, K.lang); } draw(); } });
  const images = () => { const m = {}; for (const [k, v] of room.doc.entries()) if (/^img:/.test(k) && K.okImg(v)) m[k.slice(4)] = v; for (const [k, v] of room.doc.entries()) if (/^alt:/.test(k) && typeof v === 'string' && m[k.slice(4)]) K.ALT.set(m[k.slice(4)], v.slice(0, 300)); V.setImages(m); A.imgs = m; };
  const draw = () => {
    if (over) return; A.me = room.me; A.data = room.data || {}; const S = A.state; if (A.data.pilot && room.me.pilot) { const T = A.data.pilot; el.className = 'phone pilot'; T.S.left = 0; if (S) { T.S.left = Math.max(0, end - Date.now()); T.S.held = S.held; if (S.held) T.S.left = S.left; } T.imgs = A.imgs; K.mount(el, h('div.panel', V.panel(T, (n, ...a) => act('cmd', { n, a })))); return; }
    el.className = 'phone'; if (!S) return K.mount(el, V.phone({ ...A, state: {} })); const r = room.round; A.open = !!(r && r.open); A.mine = A.pick || (r && r.mine) || A.data.vote; const view = { ...S, left: S.held ? S.left : S.left ? Math.max(0, end - Date.now()) : 0 }, k = S.seq + '|' + A.data.i; if (k !== key) { key = k; A.edit = false; A.msg = ''; A.pick = null; A.pt = null; A.draft = ''; A.mine = A.data.vote || (S.ph === 'vote' && r && r.mine) || null; window.scrollTo(0, 0); el.classList.add('fresh'); } else el.classList.remove('fresh'); K.mount(el, V.phone({ ...A, state: view })); K.title(); if (el.classList.contains('fresh')) { K.toMain(); const t = el.querySelector('.pbody h1'), a = el.querySelector('.pbody h1 ~ p'); if (t) announce(t.textContent + (a ? '. ' + a.textContent : '')); }
  };
  const onState = s => { if (!s || !s.ph) return; A.state = s; if (s.seq !== seq || s.left) end = Date.now() + (s.left || 0); seq = s.seq; draw(); };
  // tuż przed końcem czasu wyślij to, co jest wpisane, żeby nikt nie stracił pomysłu
  const auto = setInterval(() => { const S = A.state; if (!S || S.ph !== 'traps' || S.held || !S.left || Date.now() < end - 300) return; const D = A.data || {}, t = (A.draft || '').trim(); if (A.auto !== S.seq && (!D.trap && !D.pt || A.edit)) { A.auto = S.seq; if (t) act('trap', { i: D.i, text: t }); else if (A.pt) act('trap', { i: D.i, pt: A.pt }); } }, 200);
  images(); room.on('doc', () => { images(); draw(); }); room.on('state', onState); room.on('data me round', draw);
  const homeTraps = async () => { const H = K.store.get('home', {}), list = Object.keys(H).map(id => ({ id, text: H[id] })); if (!list.length || !A.state || !A.state.opts || !A.state.opts.home || A.homeSent) return; A.homeSent = true; try { const r = await room.send('home', { list: list.slice(-20) }); if (r && r.n) { A.home = r.n; draw(); } } catch (e) { A.homeSent = false; } }; room.on('state', homeTraps);
  room.on('status', s => { const n = $('net'); n.hidden = s !== 'reconnecting'; n.textContent = L('Łączę ponownie…', 'Reconnecting…'); if (!n.hidden) announce(n.textContent); }); room.on('end', () => { over = true; clearInterval(auto); $('net').hidden = true; const st = room.status; K.mount(el, h('div.pbody', K.capy('happy'), h('h1', st === 'ended' ? L('Lekcja zakończona', 'The lesson has ended') : CappyRoom.errorText(st, K.lang)), A.data && A.data.pts != null ? h('p', L('Twój wynik: ', 'Your score: '), h('b', A.data.pts)) : null, btn(L('Strona główna', 'Home page'), () => K.home(), 'big'))); });
  onState(room.state); draw(); homeTraps(); K.guestRoom = room;
};
K.Lesson = Lesson;
})(window.KTL);
