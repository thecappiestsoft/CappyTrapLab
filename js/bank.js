/* Bank gotowych pytań: wczytywanie. Zapis w plikach bank-*.js, pola PL | EN rozdzielone „ | ”:
   @id poziom [pl]      poziom: sp = klasy 6–8, lo = szkoła ponadpodstawowa; „pl” = pytanie tylko po polsku
   ? pytanie   = poprawna odpowiedź („==”: liczy się dokładny zapis)   ! wyjaśnienie   - pułapka PL | EN | dlaczego kusi i co jest nie tak PL | EN */
(function (root) {
  'use strict';
  const K = root.KTL = root.KTL || {}; K.BANK = K.BANK || [];
  K.SUBJECTS = [['fiz', 'Fizyka', 'Physics'], ['che', 'Chemia', 'Chemistry'], ['bio', 'Biologia', 'Biology'], ['zdr', 'Zdrowie i pierwsza pomoc', 'Health and first aid'], ['geo', 'Geografia', 'Geography'], ['ast', 'Astronomia', 'Astronomy'], ['mat', 'Matematyka', 'Mathematics'], ['his', 'Historia', 'History'], ['pol', 'Język polski', 'Polish language'], ['ang', 'Język angielski', 'English'], ['wos', 'WOS i ekonomia', 'Civics and economics'], ['inf', 'Informatyka', 'Computer science'], ['med', 'Media i manipulacja', 'Media literacy'], ['obr', 'Pytania na obrazku', 'Picture questions']];
  K.addBank = (s, text) => {
    let x = null; for (const line of text.split('\n')) {
      const m = /^(==|[@?=!-])\s*(.+)$/.exec(line.trim()); if (!m) continue; const f = m[2].split(' | ').map(v => v.trim());
      if (m[1] === '@') { const [id, l, only] = f[0].split(' '); x = { id: s + '-' + id, s, l, pl: { t: [] } }; if (only) x.only = only; else x.en = { t: [] }; K.BANK.push(x); continue; }
      if (m[1] === '-') { if (x.only) x.pl.t.push([f[0], f[1]]); else { x.pl.t.push([f[0], f[2]]); x.en.t.push([f[1], f[3]]); } continue; }
      if (m[1] === '==') x.x = 1; const k = { '?': 'q', '=': 'a', '==': 'a', '!': 'e' }[m[1]]; x.pl[k] = f[0]; if (x.en) x.en[k] = f[1];
    }
  };
  /** Pytanie z banku w wybranym języku, gotowe do gry. */
  K.bankQuestion = (x, lang) => { const v = x[lang] || x.pl; return { id: x.id, s: x.s, l: x.l, q: v.q, a: v.a, e: v.e, t: v.t, ...(x.x ? { x: 1 } : {}), ...(x.img ? { ...(() => { const img = typeof x.img === 'function' ? x.img(lang) : x.img, alt = x.alt && x.alt[lang === 'en' ? 1 : 0]; if (alt && K.ALT) K.ALT.set(img, alt); return { img, pt: x.pt, ...(alt ? { alt } : {}) }; })() } : {}) }; };
  if (typeof module !== 'undefined') module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
