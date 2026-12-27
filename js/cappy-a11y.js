/* cappy-a11y v1 – fragmenty ze wzorca WCAG dla aplikacji CappySoft (kopia lokalna) */

// cappy-a11y v1 – announce (dostosowane: gdy otwarte jest okno, komunikat trafia do środka, bo reszta strony jest wtedy wyłączona)
const A11Y_LIVE = {};
function announce(text, urgent = false) {
  const id = urgent ? 'a11y-alert' : 'a11y-polite';
  const el = A11Y_LIVE[id] = A11Y_LIVE[id] || document.getElementById(id);
  if (!el || !text) return;
  clearTimeout(el._t);
  el._t = setTimeout(() => {
    const host = document.querySelector('dialog[open]') || document.body;
    if (el.parentNode !== host) host.append(el);
    el.textContent = '';
    // krótka przerwa, żeby czytnik ogłosił ten sam tekst ponownie
    el._t = setTimeout(() => { el.textContent = text; }, 50);
  }, 0);
}

// cappy-a11y v1 – keepFocus (dodatek tej aplikacji): ekran jest budowany od nowa, więc fokus klawiatury wraca na ten sam
// przycisk (data-k, data-f) albo na to samo miejsce. Po kliknięciu myszą nic się nie zmienia.
function keepFocus(root, draw, fallback) {
  const a = document.activeElement, path = [];
  const kb = a && a !== root && root.contains(a) && a.matches(':focus-visible');
  const key = kb && ['k', 'f'].filter(x => a.dataset[x]).map(x => '[data-' + x + '="' + CSS.escape(a.dataset[x]) + '"]')[0];
  if (kb) for (let e = a; e !== root; e = e.parentNode) path.unshift([...e.parentNode.children].indexOf(e));
  draw();
  if (!kb || (document.activeElement !== root && root.contains(document.activeElement))) return;
  let e = key ? root.querySelector(key) : root;
  if (!key) for (const i of path) e = e && e.children[Math.min(i, e.children.length - 1)];
  if (!e || e.tagName !== a.tagName || e.disabled) e = fallback && fallback();
  if (e) e.focus({ preventScroll: true });
}

// cappy-a11y v1 – link „Przejdź do treści”, tytuł strony
const mainNow = () => { const m = [...document.querySelectorAll('main')].find(x => x.getClientRects().length); if (m && !m.hasAttribute('tabindex')) m.tabIndex = -1; return m; };
const pageTitle = t => { document.title = t; const s = document.querySelector('.skip-link'); if (s) s.textContent = document.documentElement.lang === 'en' ? 'Skip to content' : 'Przejdź do treści'; };
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.skip-link')) { e.preventDefault(); const m = mainNow(); if (m) m.focus(); } });
