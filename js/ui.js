/* Wspólne narzędzia ekranu: elementy, język, dźwięki, zapis w przeglądarce, rysunki */
(function (K) {
'use strict';
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('ktl.' + k)); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('ktl.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
K.store = store; K.lang = store.get('lang', null) || (/^pl/i.test(navigator.language || 'pl') ? 'pl' : 'en');
const L = K.L = (pl, en) => K.lang === 'en' ? en : pl;
/** Liczba z rzeczownikiem: n(3, 'osoba osoby osób', 'person people') */
K.n = (x, pl, en) => { const p = pl.split(' '), e = en.split(' '), d = x % 10, s = x % 100; return `${x} ${K.lang === 'en' ? e[x === 1 ? 0 : 1] : p[x === 1 ? 0 : d >= 2 && d <= 4 && (s < 12 || s > 14) ? 1 : 2]}`.replace(/_/g, ' '); };

/** h('button.go#id', {onclick, k: 'klucz'}, dzieci…); „k” pozwala zachować wpisany tekst i kursor po przerysowaniu */
const h = K.h = (sel, at, ...kids) => {
  const [t, ...c] = sel.split('.'), [tag, id] = t.split('#'), e = document.createElement(tag || 'div'); if (id) e.id = id; if (c.length) e.className = c.join(' ');
  if (at != null && (typeof at !== 'object' || at instanceof Node || Array.isArray(at))) { kids.unshift(at); at = null; }
  for (const [k, v] of Object.entries(at || {})) { if (v == null || v === false && !k.startsWith('aria-')) continue; /* cappy-a11y v1: aria-pressed="false" też jest informacją */ if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'k') e.dataset.k = v; else if (k === 'html') e.innerHTML = v; else if (k === 'value') { e.value = v; e.defaultValue = v; } else if (k === 'checked') e.checked = e.defaultChecked = !!v; else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true && !k.startsWith('aria-') ? '' : v); }
  e.append(...kids.flat(9).filter(x => x != null && x !== false && x !== '')); return e;
};
/** Podmienia zawartość, ale nie gubi pisania, kursora, rozwinięć i miejsca przewinięcia. */
K.mount = (el, ...kids) => keepFocus(el, () => mount(el, ...kids), () => mainNow()); /* cappy-a11y v1: fokus klawiatury zostaje na miejscu */
const mount = (el, ...kids) => {
  const keep = {}, act = document.activeElement, f = act && el.contains(act) && act.dataset.k, sel = f && 'selectionStart' in act ? [act.selectionStart, act.selectionEnd] : null;
  el.querySelectorAll('[data-k]').forEach(e => { if (e.tagName === 'DETAILS') keep[e.dataset.k] = { open: e.open }; else if (e.tagName === 'DIALOG') keep[e.dataset.k] = { el: e }; else if ('defaultValue' in e && e.value !== e.defaultValue) keep[e.dataset.k] = { v: e.value }; else if (e.scrollTop) keep[e.dataset.k] = { top: e.scrollTop }; });
  el.replaceChildren(...kids.flat(9).filter(x => x != null && x !== false && x !== ''));
  el.querySelectorAll('[data-k]').forEach(e => { const o = keep[e.dataset.k]; if (!o) return; if ('v' in o) e.value = o.v; if ('open' in o) e.open = o.open; if (o.top) e.scrollTop = o.top; });
  if (f) { const n = [...el.querySelectorAll('[data-k]')].find(e => e.dataset.k === f); if (n) { n.focus({ preventScroll: true }); if (sel && n.setSelectionRange) try { n.setSelectionRange(...sel); } catch (e) { } } }
};
const btn = K.btn = (txt, fn, cls, at) => h('button' + (cls ? '.' + cls.replace(/ /g, '.') : ''), { type: 'button', onclick: fn, ...at }, txt);
K.seg = (label, val, opts, fn, k) => h('fieldset.seg', h('legend', label), opts.map(([v, t]) => h('label' + (v === val ? '.on' : ''), h('input', { type: 'radio', name: 's' + k, checked: v === val, onchange: () => fn(v), k: 'seg' + k + v }), t)));
let toastT; K.toast = (t, bad) => { const e = document.getElementById('toast'); e.textContent = t; announce(t, !!bad); e.className = 'on' + (bad ? ' bad' : ''); clearTimeout(toastT); toastT = setTimeout(() => { e.className = ''; }, 5000); };
K.twice = (txt, ask, fn, cls) => { let t = 0; const b = btn(txt, () => { if (t) { clearTimeout(t); t = 0; fn(); return; } b.textContent = ask; announce(ask); t = setTimeout(() => { t = 0; b.textContent = txt; }, 3500); }, cls); return b; };
K.save = (name, text, type = 'application/json') => { const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' })), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
K.open = (accept, fn) => { const i = h('input', { type: 'file', accept, onchange: async () => { const f = i.files[0]; if (!f) return; if (f.size > 12e6) return K.toast(L('Plik jest za duży (najwyżej 12 MB).', 'The file is too large (12 MB at most).'), 1); try { await fn(f); } catch (e) { K.toast(L('Nie udało się odczytać tego pliku.', 'This file could not be read.'), 1); } } }); i.click(); };
K.copy = async t => { try { await navigator.clipboard.writeText(t); K.toast(L('Skopiowano.', 'Copied.')); } catch (e) { prompt(L('Skopiuj ręcznie:', 'Copy by hand:'), t); } };
K.date = t => new Date(t).toLocaleDateString(K.lang === 'en' ? 'en-GB' : 'pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
K.printPart = node => { const p = document.getElementById('print'); p.replaceChildren(node); document.body.classList.add('printing'); const off = () => { document.body.classList.remove('printing'); p.replaceChildren(); window.removeEventListener('afterprint', off); }; window.addEventListener('afterprint', off); window.print(); };

/* dźwięki: krótkie, tylko na rzutniku, można wyłączyć */
let ac; const beep = (f, t, d, type = 'triangle', v = 0.12) => { const o = ac.createOscillator(), g = ac.createGain(), at = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, at); g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(0.001, at + d); o.connect(g).connect(ac.destination); o.start(at); o.stop(at + d); };
K.sound = what => { if (store.get('mute', false)) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); if (what === 'snap') { beep(1900, 0, 0.05, 'square', 0.1); beep(150, 0.03, 0.18, 'sawtooth', 0.16); } else if (what === 'tick') beep(880, 0, 0.06); else if (what === 'go') { beep(392, 0, 0.14); beep(587, 0.12, 0.2); } else if (what === 'win') [523, 659, 784, 1047].forEach((f, i) => beep(f, i * 0.11, 0.25)); } catch (e) { } };

/* kapibara: stoi obok pułapki; mood: '' | 'caught' | 'happy' */
K.capy = mood => h('span.capy', { 'aria-hidden': 'true', html: `<svg viewBox="0 0 200 130"><path d="M22 112C8 66 42 40 88 42 104 26 134 20 160 32c22 10 32 26 29 44-3 14-18 18-34 17-4 12-10 16-18 19Z" fill="#8a5a34"/><path d="M168 62c14-2 22 6 21 15-3 13-18 17-34 16-5-14 0-28 13-31Z" fill="#6b4224"/><ellipse cx="112" cy="35" rx="9" ry="11" fill="#6b4224"/>${mood === 'happy' ? '<path d="M138 53q6-7 12 0" fill="none" stroke="#1d110a" stroke-width="4" stroke-linecap="round"/>' : `<circle cx="144" cy="51" r="${mood === 'caught' ? 6.5 : 4.5}" fill="#1d110a"/><circle cx="146" cy="49" r="1.6" fill="#fff"/>`}<circle cx="184" cy="66" r="3" fill="#1d110a"/>${mood === 'caught' ? '<ellipse cx="172" cy="84" rx="6" ry="7" fill="#1d110a"/>' : '<path d="M164 84q9 5 18-1" fill="none" stroke="#1d110a" stroke-width="3" stroke-linecap="round"/>'}<path d="M36 108h16v14H36zM60 110h15v12H60zM112 108h15v14h-15zM134 106h14v16h-14z" fill="#5a361c"/></svg>` });

/** Obrazek pytania z zaznaczonymi miejscami; pick(pt) pozwala wskazywać. */
K.ALT = new Map(); /* obrazek → opis dla czytnika ekranu */
K.pic = (src, marks = [], pick) => {
  const box = h('div.pic' + (pick ? '.pick' : ''), h('img', { src: src || '', alt: K.ALT.get(src) || L('Obrazek do pytania', 'Picture for the question'), draggable: 'false' })), dot = (p, t, c) => h('span.mark' + (c || ''), { style: `left:${p[0] * 100}%;top:${p[1] * 100}%` }, t); marks.forEach(m => box.append(dot(m.pt, m.t, m.c)));
  if (pick) { box.tabIndex = 0; box.setAttribute('role', 'application'); box.setAttribute('aria-label', (K.ALT.get(src) ? K.ALT.get(src) + ' ' : '') + L('Wskaż miejsce na obrazku. Strzałki przesuwają znacznik.', 'Point to a place in the picture. Arrow keys move the marker.')); let cur = (marks.find(m => m.me) || {}).pt || [0.5, 0.5]; const put = p => { cur = p.map(v => Math.min(1, Math.max(0, v))); box.querySelectorAll('.me').forEach(x => x.remove()); box.append(dot(cur, '✕', '.me')); pick(cur); };
    box.onclick = e => { const b = box.getBoundingClientRect(); put([(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]); }; box.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); put([cur[0] + d[0] * 0.03, cur[1] + d[1] * 0.03]); announce(L(`${Math.round(cur[0] * 100)}% od lewej, ${Math.round(cur[1] * 100)}% od góry`, `${Math.round(cur[0] * 100)}% from the left, ${Math.round(cur[1] * 100)}% from the top`)); } }; }
  return box;
};
/** Zegar: element odświeżany co ćwierć sekundy bez przerysowywania ekranu. */
K.clock = S => h('span.clock', { 'data-end': S.held ? '' : Date.now() + S.left, role: 'timer' }, S.held ? fmt(S.left) : '');
const fmt = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
let lastTick = 0, said10 = 0; setInterval(() => document.querySelectorAll('.clock').forEach(e => { if (!e.dataset.end) return; const l = Math.max(0, +e.dataset.end - Date.now()), t = fmt(l); if (e.textContent !== t) e.textContent = t; e.classList.toggle('hot', l < 10500); if (l > 0 && l < 10500 && Date.now() - said10 > 15000 && e.getClientRects().length) { said10 = Date.now(); announce(L('Zostało 10 sekund.', '10 seconds left.')); } if (e.closest('.stage') && l > 0 && l < 5000 && Math.ceil(l / 1000) !== lastTick) { lastTick = Math.ceil(l / 1000); K.sound('tick'); } }), 200);
})(window.KTL);
