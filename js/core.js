/* CappyTrapLab: logika gry bez ekranu i sieci. Działa w przeglądarce (window.KTL) i w Node (testy).
   Pytanie: { id, s: przedmiot, l: poziom, q, a: poprawna, e: wyjaśnienie, t: [[pułapka, dlaczego kusi], …], img?, pt?: [x, y] (poprawne miejsce na obrazku) } */
(function (root) {
  'use strict';
  const KTL = root.KTL = root.KTL || {};

  /* ---------- tekst: porównywanie i grupowanie ---------- */
  const STOP = new Set(('a aby albo ale az bo by byl byla bylo byly bywa co czy dla do ich i ile im ja jak jako jest ja je jego jej juz kiedy ktora ktore ktory lub ma maja mial miala na nad o od oraz po pod poniewaz przez przy sa sie sobie ta tak tam te tego tej ten to tu tylko tym w we wtedy wiec z za ze zeby ' +
    'an and are as at be because been by for from has have in is it its of on or so than that the their them then there they this to was were when which with').split(' '));
  const NEG = new Set('nie bez nigdy zaden zadna zadne not no never none without cannot isnt dont doesnt'.split(' '));
  const NUM = { zero: '0', jeden: '1', jedna: '1', jedno: '1', dwa: '2', dwie: '2', trzy: '3', cztery: '4', piec: '5', szesc: '6', siedem: '7', osiem: '8', dziewiec: '9', dziesiec: '10', sto: '100', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', hundred: '100' };
  const fold = s => String(s == null ? '' : s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[−–‐‑]/g, '-').replace(/(\d)[\s\u00a0](?=\d{3}(\D|$))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/['’]/g, '');
  const words = s => fold(s).match(/\d+(?:\.\d+)?|[\p{L}]+|[<>=+\-−*/^%²³√π]/gu) || [];
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[b.length];
  }
  const sameWord = (a, b) => {
    if (a === b) return true; if (/\d/.test(a + b)) return false;
    const n = Math.min(a.length, b.length), m = Math.max(a.length, b.length); if (n < 4) return false;
    let k = 0; while (k < n && a[k] === b[k]) k++;
    if (k >= 4 && k >= m * 0.6) return true;                 // odmiana: słońce, słońca
    return n >= 5 && a[0] === b[0] && lev(a, b, m >= 9 ? 2 : 1) <= (m >= 9 ? 2 : 1); // literówka
  };
  function sig(s) {
    const w = words(s).map(x => NUM[x] || x), nums = w.filter(x => /^\d/.test(x)), neg = w.filter(x => NEG.has(x)).length % 2, ops = w.filter(x => /^[<>=+\-−*/^%²³√π]$/.test(x)).join('');
    let k = w.filter(x => !/^\d/.test(x) && !NEG.has(x) && !STOP.has(x) && /\p{L}/u.test(x)); if (!k.length) k = w.filter(x => !/^\d/.test(x) && /\p{L}/u.test(x));
    return { nums: nums.sort().join(' '), neg, ops, k: [...new Set(k)], all: w.join(' ') };
  }
  /** Podobieństwo dwóch odpowiedzi, 0–1. Inna liczba, znak albo „nie” oznacza inny pomysł. */
  function similar(a, b) {
    const x = sig(a), y = sig(b); if (x.all === y.all) return 1;
    if (x.nums !== y.nums || x.neg !== y.neg) return 0;
    if (x.ops !== y.ops && (x.nums || !x.k.length)) return 0;
    if (!x.k.length || !y.k.length) return x.k.length === y.k.length && x.nums ? 1 : 0;
    const left = y.k.slice(); let hit = 0;
    for (const w of x.k) { const i = left.findIndex(v => sameWord(w, v)); if (i >= 0) { left.splice(i, 1); hit++; } }
    return 2 * hit / (x.k.length + y.k.length);
  }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const NEAR = 0.1;                                            // punkty na obrazku bliżej niż 10% szerokości to ten sam pomysł
  /** Przy pytaniach o ortografię i gramatykę (x: 1) każda różnica w zapisie to inny pomysł. */
  const exact = (a, b) => { const f = s => String(s).toLowerCase().replace(/[−–‐‑]/g, '-').replace(/[^\p{L}\p{N}<>=+\-*/^%]+/gu, ' ').trim(); return f(a) === f(b) ? 1 : 0; };
  const alike = (a, b, x) => a.pt && b.pt ? Math.max(0, 1 - dist(a.pt, b.pt) / NEAR / 2) : a.pt || b.pt ? 0 : x ? exact(a.text, b.text) : similar(a.text, b.text);
  const JOIN_AT = 0.6, CLOSE_AT = 0.85;

  // Tylko podpowiedź dla nauczyciela: nic nie jest usuwane samo.
  const RUDE = /(^|[^\p{L}])(kurw|kurew|chuj|huj(?!a?w)|jeb|pierdol|pierdal|spierd|wypierd|cip[aąeęyk]|pizd|dup[aąeęy]|dupk|suk[aąeęi](?!en)|szmat|debil|idiot|kretyn|cwel|pedal(?!ow)|ciot[aąeęy]|gowno|gown|sra[cćlł]|sraj|fuck|shit|bitch|cunt|dick|asshole|nigg|fag|whore|slut|retard)/u;
  const suspicious = s => RUDE.test(fold(s)) || /@|https?:|www\.|(\d[\s-]?){9,}/i.test(String(s));

  /* ---------- pytania z tekstu ---------- */
  /** Zapis: „? pytanie”, „= poprawna” („==”, gdy liczy się dokładny zapis), „! wyjaśnienie”, „- pułapka | dlaczego kusi”. Pusta linia nie jest potrzebna. */
  function parseQuestions(txt) {
    const out = [], errors = []; let q = null;
    String(txt || '').replace(/^\ufeff/, '').split(/\r?\n/).forEach((line, i) => {
      const m = /^\s*(==|[?=!\-–•])\s*(.+?)\s*$/.exec(line); if (!line.trim() || /^\s*#/.test(line)) return;
      if (!m) { errors.push({ line: i + 1, text: line.trim().slice(0, 60) }); return; }
      const v = m[2].slice(0, 400);
      if (m[1] === '?') { q = { q: v, a: '', e: '', t: [] }; out.push(q); } else if (!q) errors.push({ line: i + 1, text: v.slice(0, 60) });
      else if (m[1] === '=' || m[1] === '==') { q.a = v; if (m[1] === '==') q.x = 1; } else if (m[1] === '!') q.e = q.e ? q.e + ' ' + v : v; else { const [t, ...w] = v.split('|'); if (t.trim()) q.t.push([t.trim(), w.join('|').trim()]); }
    });
    out.forEach(x => { if (!x.a) errors.push({ line: 0, text: x.q.slice(0, 60) }); });
    return { questions: out.filter(x => x.a).map(x => ({ id: qid(x.q), s: 'own', l: '', ...x })), errors };
  }
  const writeQuestions = qs => qs.filter(q => !q.pt).map(q => ['? ' + q.q, (q.x ? '== ' : '= ') + q.a, ...(q.e ? ['! ' + q.e] : []), ...(q.t || []).map(t => '- ' + t[0] + (t[1] ? ' | ' + t[1] : ''))].join('\n')).join('\n\n') + '\n';
  function qid(s) { let h = 2166136261; for (const c of fold(s).replace(/[^\p{L}\d]+/gu, ' ').trim()) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return 'u' + (h >>> 0).toString(36); }
  const str = (v, n) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n) : '';
  const okPt = p => Array.isArray(p) && p.length === 2 && p.every(n => typeof n === 'number' && n >= 0 && n <= 1);
  const okImg = s => typeof s === 'string' && s.length < 700000 && /^data:image\/(png|jpeg|webp|gif|svg\+xml)[;,]/.test(s);
  /** Pytanie z pliku lub linku: tylko znane pola, przycięte. */
  function cleanQuestion(x) {
    if (!x || typeof x !== 'object') return null; const q = { id: str(x.id, 40), s: str(x.s, 20) || 'own', l: str(x.l, 12), q: str(x.q, 400), a: str(x.a, 300), e: str(x.e, 800), t: [] };
    for (const t of Array.isArray(x.t) ? x.t.slice(0, 12) : []) { const v = Array.isArray(t) ? [str(t[0], 200), str(t[1], 300)] : [str(t, 200), '']; if (Array.isArray(t) && okPt(t[2])) v.push(t[2]); if (v[0]) q.t.push(v); }
    if (x.x) q.x = 1; if (okImg(x.img)) { q.img = x.img; const o = str(x.alt, 300); if (o) { q.alt = o; const k = globalThis.KTL; if (k && k.ALT) k.ALT.set(q.img, o); } } if (okPt(x.pt) && q.img) q.pt = x.pt;
    if (!q.q || !q.a) return null; if (!q.id) q.id = qid(q.q); return q;
  }

  /* ---------- gra ---------- */
  const LET = 'ABCD', DEF = { know: 'hidden', tq: 30, tt: 120, tv: 60, reflect: true, teams: 0, rank: true };
  const shuffle = (L, rnd = Math.random) => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };

  function newGame(questions, opts = {}) {
    const o = { ...DEF, ...opts }, qs = questions.slice(0, 20); if (o.hand) o.know = o.know === 'halves' ? 'hidden' : o.know;
    const blocks = []; for (let i = 0; i < qs.length;) { const n = o.know === 'halves' && !o.home && i + 1 < qs.length ? 2 : 1; blocks.push(Array.from({ length: n }, (_, j) => i + j)); i += n; }
    return { v: 1, id: Date.now().toString(36), at: Date.now(), opts: o, qs, blocks, b: 0, k: 0, ph: 'lobby', seq: 0, end: 0, held: 0, items: qs.map(() => ({ traps: [], groups: {}, opts: null, votes: {}, hand: {}, why: {}, done: false })), players: {}, labels: {}, bonus: {}, tt: null, n: 0 };
  }
  const cur = G => G.blocks[G.b][G.k], item = (G, i = cur(G)) => G.items[i], block = G => G.blocks[G.b];
  const present = G => Object.keys(G.players).filter(p => G.players[p].on);

  function person(G, id, d = {}) {
    let p = G.players[id]; if (!p) { const n = [0, 0]; Object.values(G.players).forEach(x => n[x.half]++); p = G.players[id] = { nick: '', team: null, half: n[0] <= n[1] ? 0 : 1, on: true }; }
    return Object.assign(p, d);
  }
  /** Do którego pytania z bloku ta osoba pisze pułapkę i przy którym głosuje. */
  const writes = (G, id) => { const B = block(G); return B.length > 1 ? B[G.players[id] ? G.players[id].half : 0] : B[0]; };
  /** Praca domowa: przy pytaniu, do którego ktoś pisał pułapkę (i zna odpowiedź), głosują pozostali. */
  const votes = (G, id, i = cur(G)) => G.opts.home ? !G.items[i].traps.some(t => t.by === id) : block(G).length < 2 || writes(G, id) !== i;

  function addTrap(G, i, by, t, src) {
    const it = G.items[i], q = G.qs[i], v = { text: str(t.text, 140) }; if (q.pt) { if (!okPt(t.pt)) return { err: 'empty' }; v.pt = t.pt.map(n => Math.round(n * 1000) / 1000); } else if (v.text.length < 1) return { err: 'empty' };
    if (by && (q.pt ? dist(v.pt, q.pt) < NEAR : alike({ text: v.text }, { text: q.a }, q.x) >= CLOSE_AT)) return { err: 'correct' };
    let o = by && it.traps.find(x => x.by === by);
    if (o) { if (it.groups[o.g] && it.groups[o.g].st === 'no') { const keep = it.traps.filter(x => x.g === o.g).length > 1; if (!keep) delete it.groups[o.g]; } else dropEmpty(it, o); Object.assign(o, v, { pt: v.pt }); }
    else { o = { id: 't' + (++G.n), by: by || null, src: by ? '' : src || 'teacher', ...v }; if (t.why) o.why = str(t.why, 300); it.traps.push(o); }
    o.g = findGroup(it, o, q.x) || newGroup(G, it); o.bad = suspicious(o.text) || undefined; return { ok: true, trap: o };
  }
  function findGroup(it, o, x) { let best = 0, g = null; for (const id of Object.keys(it.groups)) { const L = it.traps.filter(x => x.g === id && x !== o); if (!L.length) continue; const s = L.reduce((a, y) => a + alike(y, o, x), 0) / L.length; if (s >= (o.pt ? 0.5 : JOIN_AT) && s > best) { best = s; g = id; } } return g; }
  function newGroup(G, it) { const id = 'g' + (++G.n); it.groups[id] = { st: 'new' }; return id; }
  function dropEmpty(it, o) { const g = o.g; o.g = null; if (g && !it.traps.some(x => x.g === g)) delete it.groups[g]; }
  /** Grupy do listy nauczyciela: największe na górze, podejrzane na dole. */
  function groups(G, i) {
    const it = G.items[i]; return Object.keys(it.groups).map(id => {
      const L = it.traps.filter(x => x.g === id), g = it.groups[id], c = {}; L.forEach(x => { c[x.text] = (c[x.text] || 0) + 1; }); const main = L.slice().sort((a, b) => c[b.text] - c[a.text])[0] || {};
      const pt = L.length && L[0].pt ? [0, 1].map(k => L.reduce((s, x) => s + x.pt[k], 0) / L.length) : undefined;
      return { id, st: g.st, why: g.why || '', text: g.text || main.text || '', pt, n: L.filter(x => x.by).length, traps: L, bad: L.some(x => x.bad), src: L.find(x => !x.by) ? L.find(x => !x.by).src : '', tip: (L.find(x => x.why) || {}).why || '' };
    }).sort((a, b) => (a.bad - b.bad) || b.n - a.n);
  }
  const picked = (G, i) => groups(G, i).filter(g => g.st === 'pick');
  const MAXPICK = 3;

  const EDIT = {
    pick(G, i, g) { const o = G.items[i].groups[g]; if (!o) return; if (o.st === 'pick') o.st = 'new'; else if (picked(G, i).length < MAXPICK) o.st = 'pick'; else return 'max'; o.why = ''; },
    reject(G, i, g, why) { const o = G.items[i].groups[g]; if (!o) return; if (o.st === 'no' && o.why === why) { o.st = 'new'; o.why = ''; } else { o.st = 'no'; o.why = ['right', 'off', 'rude'].includes(why) ? why : 'off'; } },
    merge(G, i, from, to) { const it = G.items[i]; if (from === to || !it.groups[from] || !it.groups[to]) return; it.traps.forEach(x => { if (x.g === from) x.g = to; }); if (it.groups[from].st === 'pick') it.groups[to].st = 'pick'; delete it.groups[from]; },
    split(G, i, trap) { const it = G.items[i], o = it.traps.find(x => x.id === trap); if (!o || it.traps.filter(x => x.g === o.g).length < 2) return; o.g = newGroup(G, it); },
    text(G, i, g, v) { const o = G.items[i].groups[g]; v = str(v, 140); if (o && v) o.text = v; },
    add(G, i, text, why, pt, src) { const r = addTrap(G, i, null, { text, why, pt }, src || 'teacher'); if (r.err) return r.err; if (G.items[i].groups[r.trap.g].st !== 'pick' && picked(G, i).length < MAXPICK) G.items[i].groups[r.trap.g].st = 'pick'; },
    /** Proponuje do trzech najczęstszych pomysłów, a brakujące miejsca wypełnia gotowymi. Nauczyciel i tak zatwierdza. */
    suggest(G, i) {
      for (const g of groups(G, i)) if (g.st === 'new' && !g.bad && g.n && picked(G, i).length < MAXPICK) G.items[i].groups[g.id].st = 'pick';
      for (const t of G.qs[i].t || []) { if (picked(G, i).length >= MAXPICK) break; if (groups(G, i).some(g => alike({ text: g.text, pt: g.pt }, { text: t[0], pt: t[2] }, G.qs[i].x) >= JOIN_AT)) continue; EDIT.add(G, i, t[0], t[1], t[2], 'bank'); }
    },
  };

  function makeOptions(G, i, rnd) {
    const q = G.qs[i], L = shuffle([{ g: null, text: q.a, pt: q.pt }, ...picked(G, i).map(g => ({ g: g.id, text: g.text, pt: g.pt }))], rnd);
    G.items[i].opts = L.map((o, n) => ({ id: LET[n], g: o.g, text: o.text, pt: o.pt })); return G.items[i].opts;
  }
  const ready = G => block(G).every(i => picked(G, i).length >= 1);

  /** Kolejność etapów. Zwraca nazwę następnego albo null, gdy coś trzeba najpierw zrobić. */
  function nextPhase(G) {
    const it = item(G);
    switch (G.ph) {
      case 'lobby': return first(G); case 'question': return 'traps'; case 'traps': return 'pick';
      case 'pick': return ready(G) ? 'vote' : null; case 'vote': return 'reveal'; case 'reveal': return 'explain';
      case 'explain': return it.done ? (G.opts.reflect && !G.opts.hand ? 'reflect' : after(G)) : null;
      case 'reflect': return after(G); case 'rank': return more(G); default: return null;
    }
  }
  const after = G => G.k + 1 < block(G).length ? 'vote' : G.opts.hand && G.k + 1 >= block(G).length ? more(G) : 'rank';
  const first = G => G.opts.home ? 'pick' : 'question', more = G => G.b + 1 < G.blocks.length ? first(G) : 'end';
  const LIMIT = { question: 'tq', traps: 'tt', vote: 'tv' };
  function go(G, ph, now = Date.now(), rnd) {
    if (!ph) return false;
    if (ph === first(G) && G.ph !== 'lobby') { if (G.b + 1 >= G.blocks.length) return go(G, 'end', now); G.b++; G.k = 0; }
    if (ph === 'vote') { if (G.ph !== 'pick') G.k++; makeOptions(G, cur(G), rnd); }
    if (ph === 'reveal') item(G).seen = true; if (ph === 'explain' && (item(G).say || G.qs[cur(G)].e)) item(G).done = true;
    G.ph = ph; G.seq++; G.held = 0; const s = LIMIT[ph] ? G.opts[LIMIT[ph]] : 0; G.end = s ? now + s * 1000 : 0; return true;
  }
  const left = (G, now = Date.now()) => G.held || (G.end ? Math.max(0, G.end - now) : 0);
  function pause(G, now = Date.now()) { if (G.held) { G.end = now + G.held; G.held = 0; } else if (G.end > now) { G.held = G.end - now; } }
  function addTime(G, s, now = Date.now()) { if (G.held) G.held += s * 1000; else if (G.end) G.end = Math.max(now, G.end) + s * 1000; }

  function vote(G, id, opt) { const it = item(G); if (!it.opts || !it.opts.some(o => o.id === opt) || !votes(G, id)) return false; it.votes[id] = opt; return true; }
  function tally(G, i = cur(G)) { const it = G.items[i], t = {}; (it.opts || []).forEach(o => { t[o.id] = G.opts.hand ? it.hand[o.id] || 0 : Object.values(it.votes).filter(v => v === o.id).length; }); return t; }

  /** Kogo złapała grupa: bez własnych głosów autora, a przy drużynach bez głosów własnej drużyny. */
  function caught(G, i, g, author) {
    const it = G.items[i], o = (it.opts || []).find(x => x.g === g); if (!o) return 0; const me = G.players[author];
    return Object.keys(it.votes).filter(p => it.votes[p] === o.id && p !== author && !(G.opts.teams && me && me.team && G.players[p] && G.players[p].team === me.team)).length;
  }
  /** Punkty liczone zawsze od nowa z zapisu gry: 2 za dobrą odpowiedź, 1 za złapaną osobę, 1 za pułapkę wybraną do rundy. */
  function scores(G) {
    const S = {}; for (const p of Object.keys(G.players)) S[p] = { id: p, pts: 0, right: 0, fooled: 0, picks: 0, bonus: G.bonus[p] || 0 };
    G.items.forEach((it, i) => {
      if (!it.opts || !it.seen) return; const ok = it.opts.find(o => !o.g).id;
      for (const p of Object.keys(it.votes)) if (S[p] && it.votes[p] === ok) S[p].right++;
      const seen = new Set(); for (const t of it.traps) { if (!t.by || !S[t.by] || seen.has(t.by) || !it.opts.some(o => o.g === t.g)) continue; seen.add(t.by); S[t.by].picks++; S[t.by].fooled += caught(G, i, t.g, t.by); }
    });
    const L = Object.values(S); L.forEach(s => { s.pts = 2 * s.right + s.fooled + s.picks + s.bonus; }); L.sort((a, b) => b.pts - a.pts || b.fooled - a.fooled);
    L.forEach((s, i) => { s.place = i && L[i - 1].pts === s.pts ? L[i - 1].place : i + 1; }); return L;
  }
  function teamScores(G) { const T = {}; for (const s of scores(G)) { const t = G.players[s.id].team; if (!t) continue; (T[t] = T[t] || { id: t, sum: 0, n: 0 }); T[t].sum += s.pts; T[t].n++; } return Object.values(T).map(t => ({ ...t, avg: Math.round(t.sum / t.n * 10) / 10 })).sort((a, b) => b.avg - a.avg); }

  /* ---------- pułapka na nauczyciela ---------- */
  const TT = {
    open(G) { G.tt = { back: G.ph, in: {}, now: null, seen: [] }; G.ph = 'tt'; G.seq++; G.end = 0; G.held = 0; },
    submit(G, by, d) { if (!G.tt || G.ph !== 'tt') return 'late'; const q = str(d && d.q, 200), a = str(d && d.a, 140), t = (Array.isArray(d && d.t) ? d.t : []).map(x => str(x, 140)).filter(Boolean).slice(0, 3); if (!q || !a || !t.length) return 'empty'; if ([...t, a].some((x, i, L) => L.findIndex(y => fold(y) === fold(x)) !== i)) return 'same'; if (G.tt.seen.includes(by)) return 'late'; G.tt.in[by] = { q, a, o: shuffle([a, ...t]) }; return ''; },
    show(G, by) { const x = G.tt && G.tt.in[by]; if (!x) return; G.tt.now = { by, q: x.q, o: x.o, a: x.o.indexOf(x.a), pick: null }; G.ph = 'ttask'; G.seq++; },
    drop(G, by) { if (G.tt) { delete G.tt.in[by]; G.tt.seen.push(by); } },
    /** Nauczyciel się nabrał: autor +2, wszyscy obecni +1. */
    answer(G, n) { const x = G.tt && G.tt.now; if (!x || x.pick !== null || !(n >= 0 && n < x.o.length)) return; x.pick = n; G.tt.seen.push(x.by); delete G.tt.in[x.by]; if (n !== x.a) { for (const p of present(G)) G.bonus[p] = (G.bonus[p] || 0) + 1; if (G.players[x.by]) G.bonus[x.by] = (G.bonus[x.by] || 0) + (G.players[x.by].on ? 1 : 2); } G.ph = 'ttshow'; G.seq++; },
    more(G) { if (G.tt) { G.tt.now = null; G.ph = 'tt'; G.seq++; } },
    close(G) { if (G.tt) { G.ph = G.tt.back; G.tt = null; G.seq++; } },
  };

  /* ---------- co kto widzi ---------- */
  const has = (G, ...p) => p.includes(G.ph);
  /** Stan dla rzutnika i telefonów. Nie ma tu nic, czego nauczyciel nie zatwierdził, ani poprawnej odpowiedzi przed ujawnieniem. */
  function publicState(G, now) {
    const S = { ph: G.ph, seq: G.seq, left: left(G, now), held: !!G.held, n: G.b + 1, of: G.blocks.length, opts: { know: G.opts.know, hand: !!G.opts.hand, home: !!G.opts.home, teams: G.opts.teams, tt: G.opts.tt, lang: G.opts.lang } };
    if (has(G, 'lobby')) return S;
    if (has(G, 'tt', 'ttask', 'ttshow')) { const x = G.tt.now; S.tt = { in: Object.keys(G.tt.in).length }; if (x) { S.tt.q = x.q; S.tt.o = x.o; if (G.ph === 'ttshow') { S.tt.a = x.a; S.tt.pick = x.pick; S.tt.nick = nick(G, x.by); } } return S; }
    const B = block(G), one = G.qs[cur(G)], it = item(G);
    if (has(G, 'question', 'traps', 'pick')) { S.sent = B.reduce((s, i) => s + new Set(G.items[i].traps.filter(t => t.by).map(t => t.by)).size, 0); S.all = present(G).length; if (B.length > 1) { S.two = true; return S; } S.q = { i: B[0], q: one.q, img: one.img ? one.id : undefined, pt: !!one.pt }; if (G.opts.know === 'shown') { S.q.a = one.a; S.q.apt = one.pt; } return S; }
    if (has(G, 'vote', 'reveal', 'explain', 'reflect')) {
      S.q = { i: cur(G), q: one.q, img: one.img ? one.id : undefined, pt: !!one.pt }; S.k = G.k; S.two = B.length > 1; S.o = it.opts.map(o => ({ id: o.id, text: o.pt && has(G, 'vote') ? '' : o.text, pt: o.pt })); S.can = G.opts.hand ? 0 : present(G).filter(p => votes(G, p)).length; S.cast = Object.keys(it.votes).length;
      if (!has(G, 'vote')) { S.t = tally(G); S.ok = it.opts.find(o => !o.g).id; if (!has(G, 'reveal')) { S.e = it.say || one.e; S.tips = {}; it.opts.forEach(o => { if (o.g) { const g = groups(G, cur(G)).find(x => x.id === o.g), b = tipFor(one, o); if ((g && g.tip) || b) S.tips[o.id] = (g && g.tip) || b; } }); } if (has(G, 'reflect')) { S.whys = Object.keys(it.why).filter(p => it.why[p].on).map(p => ({ t: it.why[p].text, o: it.why[p].o })); S.wn = Object.keys(it.why).length; } }
      return S;
    }
    if (has(G, 'rank', 'end')) { const L = G.opts.rank ? scores(G).filter(s => G.players[s.id]) : []; S.top = L.slice(0, G.ph === 'end' ? 10 : 5).map(s => ({ nick: nick(G, s.id), pts: s.pts, place: s.place, team: G.players[s.id].team })); S.count = L.length; if (G.opts.teams) S.teams = teamScores(G); S.best = bestTraps(G).slice(0, G.ph === 'end' ? 3 : 1); }
    return S;
  }
  const nick = (G, id) => (G.players[id] || {}).nick || '?';
  function tipFor(q, o) { const t = (q.t || []).find(t => t[1] && alike({ text: t[0], pt: t[2] }, { text: o.text, pt: o.pt }, q.x) >= JOIN_AT); return t ? t[1] : ''; }
  function bestTraps(G) { const L = []; G.items.forEach((it, i) => { if (!it.seen || !it.opts) return; const t = tally(G, i); it.opts.forEach(o => { if (o.g && t[o.id]) L.push({ text: o.text, q: G.qs[i].q, n: t[o.id], pt: !!o.pt, letter: o.id }); }); }); return L.sort((a, b) => b.n - a.n); }
  /** Dane jednej osoby: własna pułapka, jej los, punkty. */
  function personal(G, id) {
    const p = G.players[id]; if (!p) return {}; const D = { half: p.half }, sc = scores(G).find(s => s.id === id); if (sc) { D.pts = sc.pts; D.place = sc.place; D.right = sc.right; D.fooled = sc.fooled; }
    if (has(G, 'tt', 'ttask', 'ttshow')) { D.tt = G.tt.in[id] ? 1 : 0; D.used = G.tt.seen.includes(id); return D; }
    if (has(G, 'lobby', 'rank', 'end')) return D;
    const i = writes(G, id), q = G.qs[i], mine = G.items[i].traps.find(t => t.by === id); D.i = i; if (mine) { D.trap = mine.text; D.pt = mine.pt; }
    if (has(G, 'question', 'traps', 'pick') && block(G).length > 1) { D.q = q.q; D.a = q.a; D.img = q.img ? q.id : undefined; D.isPt = !!q.pt; D.apt = q.pt; }
    if (mine && has(G, 'pick', 'vote')) { const g = G.items[i].groups[mine.g] || {}; if (g.st === 'no') D.no = g.why; }
    if (has(G, 'vote', 'reveal', 'explain', 'reflect')) { const c = cur(G), it = item(G); D.can = votes(G, id); D.vote = it.votes[id]; if (!has(G, 'vote') && i === c && mine) { const on = it.opts.some(o => o.g === mine.g); D.on = on; D.got = on ? caught(G, c, mine.g, id) : 0; } if (it.why[id]) D.why = it.why[id].text; }
    return D;
  }

  /* ---------- mapa błędów ---------- */
  /** Bez pseudonimów i podpisów, więc można ją zachować i pokazać. */
  function buildMap(G, title) {
    const qs = []; G.items.forEach((it, i) => {
      if (!it.traps.length && !it.opts) return; const q = G.qs[i], t = tally(G, i), vn = Object.values(t).reduce((a, b) => a + b, 0);
      qs.push({ id: q.id, s: q.s, q: q.q, a: q.a, x: q.x, e: it.say || q.e || '', votes: it.seen ? vn : 0, right: it.seen && it.opts ? t[it.opts.find(o => !o.g).id] : 0, ideas: groups(G, i).filter(g => g.why !== 'rude' && (g.n || g.st === 'pick')).map(g => { const o = it.seen && it.opts && it.opts.find(x => x.g === g.id), all = [...new Set(g.traps.filter(x => !x.bad).map(x => x.text))]; return { text: g.text, n: g.n, fooled: o ? t[o.id] : 0, used: !!o, right: g.why === 'right' || undefined, src: g.src || undefined, other: all.filter(x => x !== g.text).slice(0, 12), tip: g.tip || tipFor(q, g) || undefined, pt: g.pt }; }).sort((a, b) => b.fooled - a.fooled || b.n - a.n) });
    });
    return { app: 'KapiTrapLab', kind: 'map', v: 1, title: str(title, 80), at: G.at, people: Object.keys(G.players).length, questions: qs };
  }
  function cleanMap(x) { if (!x || x.app !== 'KapiTrapLab' || x.kind !== 'map' || !Array.isArray(x.questions)) return null; const num = n => Number.isFinite(+n) ? Math.max(0, Math.round(+n)) : 0;
    return { app: 'KapiTrapLab', kind: 'map', v: 1, title: str(x.title, 80), at: num(x.at), people: num(x.people), questions: x.questions.slice(0, 200).map(q => ({ id: str(q.id, 40), s: str(q.s, 20), q: str(q.q, 400), a: str(q.a, 300), x: q.x ? 1 : undefined, e: str(q.e, 800), votes: num(q.votes), right: num(q.right), ideas: (Array.isArray(q.ideas) ? q.ideas : []).slice(0, 60).map(d => ({ text: str(d.text, 200), n: num(d.n), fooled: num(d.fooled), used: !!d.used, right: d.right ? true : undefined, src: str(d.src, 10) || undefined, tip: str(d.tip, 300) || undefined, other: (Array.isArray(d.other) ? d.other : []).slice(0, 12).map(o => str(o, 200)), pt: okPt(d.pt) ? d.pt : undefined })) })).filter(q => q.q) }; }
  /** Zestawia dwie mapy: te same pytania i te same pomysły obok siebie, w procentach. */
  function compareMaps(A, B) {
    const pct = (n, d) => d ? Math.round(100 * n / d) : null, out = [];
    for (const a of A.questions) { const b = B.questions.find(x => x.id === a.id || fold(x.q) === fold(a.q)); if (!b) continue; const L = [], used = new Set();
      for (const x of a.ideas) { const y = b.ideas.find(z => !used.has(z) && alike(x, z, a.x) >= JOIN_AT); if (y) used.add(y); L.push({ text: x.text, a: x.n, b: y ? y.n : 0, fa: x.used ? pct(x.fooled, a.votes) : null, fb: y && y.used ? pct(y.fooled, b.votes) : null }); }
      for (const y of b.ideas) if (!used.has(y)) L.push({ text: y.text, a: 0, b: y.n, fa: null, fb: y.used ? pct(y.fooled, b.votes) : null }); out.push({ q: a.q, a: a.a, ra: pct(a.right, a.votes), rb: pct(b.right, b.votes), ideas: L }); }
    return out;
  }

  /* ---------- bank klasy i eksport ---------- */
  /** Dokłada wypróbowane pułapki z mapy do banku: { idPytania: { q, a, e, t: [[tekst, dlaczego, złapane, głosy, pt]] } } */
  function bankAdd(bank, map) {
    for (const q of map.questions) { const B = bank[q.id] = bank[q.id] || { q: q.q, a: q.a, x: q.x, e: q.e, s: q.s, t: [] };
      for (const d of q.ideas) { if (d.right || !d.used || d.src === 'bank' || d.pt) continue; const o = B.t.find(x => alike({ text: x[0] }, { text: d.text }, q.x) >= JOIN_AT); if (o) { o[2] += d.fooled; o[3] += q.votes; } else B.t.push([d.text, d.tip || '', d.fooled, q.votes]); }
      B.t.sort((a, b) => b[2] - a[2]); if (!B.t.length) delete bank[q.id]; }
    return bank;
  }
  /** Pytanie testowe z najskuteczniejszych pułapek mapy lub banku. Zwraca null, gdy brakuje trzech. */
  function testItem(q, extra) { const L = []; const put = (t, w) => { if (t && L.length < 3 && alike({ text: t }, { text: q.a }, q.x) < CLOSE_AT && !L.some(x => alike({ text: x[0] }, { text: t }, q.x) >= JOIN_AT)) L.push([t, w || '']); }; (q.ideas || []).filter(d => !d.right && !d.pt).forEach(d => put(d.text, d.tip)); (q.t || []).filter(t => !t[4]).forEach(t => put(t[0], t[1])); ((extra && !extra.pt && extra.t) || []).forEach(t => put(t[0], t[1])); return L.length === 3 ? { q: q.q, a: q.a, e: q.e || '', t: L } : null; }
  const toBizTest = L => JSON.stringify({ app: 'BizTest', questions: L.map(x => ({ id: 'KTL_' + qid(x.q), topic: 'custom', level: 'podstawowy', type: 'single_choice', points: 1, prompt: { pl: x.q, en: x.q }, options: [{ text: { pl: x.a, en: x.a }, correct: true }, ...x.t.map(t => ({ text: { pl: t[0], en: t[0] }, correct: false }))], explanation: { pl: x.e, en: x.e } })) }, null, 2);
  const toQuizExam = L => JSON.stringify({ app: 'KapiTrapLab', kind: 'questions', v: 1, questions: L.map(x => ({ q: x.q, a: [x.a, ...x.t.map(t => t[0])], w: [x.e, ...x.t.map(t => t[1])] })) }, null, 2);
  const cell = s => { s = String(s == null ? '' : s); if (/^[=+\-@\t]/.test(s)) s = "'" + s; return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  function toCsv(M, head) { return '\ufeff' + [head, ...M.questions.flatMap(q => q.ideas.map(d => [q.q, q.a, d.text, d.n, d.used ? d.fooled : '', q.votes || '', d.other.join(' / ')]))].map(r => r.map(cell).join(';')).join('\r\n') + '\r\n'; }

  Object.assign(KTL, { fold, similar, alike, suspicious, parseQuestions, writeQuestions, cleanQuestion, qid, str, okImg, okPt, dist, shuffle, NEAR, MAXPICK, newGame, person, present, writes, votes, addTrap, groups, picked, EDIT, makeOptions, ready, nextPhase, go, left, pause, addTime, vote, tally, scores, teamScores, caught, TT, publicState, personal, bestTraps, buildMap, cleanMap, compareMaps, bankAdd, testItem, toBizTest, toQuizExam, toCsv, cur, item, block });
  if (typeof module !== 'undefined') module.exports = KTL;
})(typeof window !== 'undefined' ? window : globalThis);
