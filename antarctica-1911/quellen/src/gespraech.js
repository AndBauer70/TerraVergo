/* ===== Gespräche: Ein Mann steht vor dir und redet, du antwortest in Sprechblasen ===== */
Object.assign(KOPF, { Nilsen: { h: '#6A4326', bart: 'spitz', g: '#234E78' }, Lindstrøm: { h: '#B98A55', bart: 'schnauz', g: '#A04A3A', rund: 1 } });
const ROLLE = { Nilsen: 'Kapitän der Fram', Lindstrøm: 'Koch', Prestrud: 'Navigator', Hanssen: 'Hundeführer', Johansen: 'Eiskenner', Bjaaland: 'Schreiner und Skiläufer', Hassel: 'Hundepfleger', Wisting: 'Sanitäter' };
let R = null;                                                          // das laufende Gespräch
/* Halbfigur, Kopfmitte liegt bei (0,0), 100 Einheiten sind etwa anderthalb Köpfe */
function malSprecher(x, n, a, b, s, T, o) {
  const k = KOPF[n], d = farbmix(k.h, '#160F1E', .35), pelz = o.kleid === 'pelz', at = Math.sin(T * 1.5) * .8, z = o.redet ? Math.abs(Math.sin(T * 9) * Math.sin(T * 3.7 + 1)) : 0, nick = o.redet ? Math.sin(T * 2.3) * .018 : 0, br = k.rund ? 1.14 : 1, geste = o.redet ? Math.sin(T * 1.9) * 5 : 0;
  x.save(); x.translate(a, b); x.scale(s, s); x.translate(-50, -46);
  const [r1, r2, r3] = pelz ? ['#A06C42', '#6E4638', '#EFE0C0'] : { Nilsen: ['#2B4468', '#1A2B49', '#F4B53F'], Lindstrøm: ['#C9574A', '#8C3838', '#F6EFD9'], Prestrud: ['#33507A', '#20345A', '#F4B53F'] }[n] || [farbmix(k.g, '#2A2430', .25), farbmix(k.g, '#1A1626', .6), '#F0DFC0'];
  x.save(); x.translate(50, 0); x.scale(br, 1); x.translate(-50, at);
  form(x, 'M-14 230C-22 150 -12 96 22 80Q50 70 78 80C112 96 122 150 114 230Z', r1); form(x, 'M54 74Q70 76 78 80C112 96 122 150 114 230H60C70 180 66 120 54 74Z', r2);
  if (pelz) { form(x, 'M-9 128C-20 160 -20 190 -16 230H4C0 190 0 160 4 130Z', '#8A5A38'); form(x, 'M109 128C120 160 120 190 116 230H96C100 190 100 160 96 130Z', '#573630'); for (let i = 0; i < 26; i++) strich(x, [2 + (i * 37 % 98), 100 + (i * 23 % 110), (i * 37 % 98), 107 + (i * 23 % 110)], i % 3 ? '#7E5236' : '#C08F5E', 1.6); }
  else if (n === 'Lindstrøm') { form(x, 'M22 112Q50 122 78 112L88 230H12Z', '#F6EFD9'); form(x, 'M54 119Q70 118 78 112L88 230H60Z', '#D8CDB8'); strich(x, [22, 112, 30, 80], '#F6EFD9', 5); strich(x, [78, 112, 70, 80], '#D8CDB8', 5); }
  else if (n === 'Nilsen' || n === 'Prestrud') { form(x, 'M36 76L50 122L64 76Z', '#F6EFD9'); form(x, 'M46 84H54L57 118L50 126L43 118Z', '#1A2B45'); form(x, 'M34 74L24 92L48 134L50 124ZM66 74L76 92L52 134L50 124Z', r2); for (let i = 0; i < 3; i++) { kreis(x, 36, 146 + i * 22, 3.4, r3); kreis(x, 64, 146 + i * 22, 3.4, r3); } }
  else { form(x, 'M33 70Q50 80 67 70L70 88Q50 98 30 88Z', r3); for (let i = 0; i < 4; i++) { x.strokeStyle = farbmix(r1, r3, .32); x.lineWidth = 2.4; x.beginPath(); for (let u = -6; u <= 106; u += 7) x.lineTo(u, 112 + i * 9 + (Math.round((u + 6) / 7) % 2 ? 4 : 0)); if (i < 3) x.stroke(); } }
  /* der redende Arm */ x.save(); x.translate(0, geste); form(x, 'M98 118C116 128 128 150 118 172C108 188 90 184 76 176L82 160C92 164 99 162 100 154Z', r2); if (pelz) form(x, 'M74 156Q82 152 86 160L80 180Q70 178 70 172Z', '#EFE0C0'); form(x, pelz ? 'M50 160Q62 150 76 156L74 178Q60 182 50 174Q44 168 50 160Z' : 'M56 158Q66 153 79 159L76 177Q64 179 55 172L47 170Q46 166 53 165Z', pelz ? '#5E3A2A' : '#EDBE93'); x.restore(); x.restore();
  x.translate(50, 70); x.rotate(nick); x.translate(-50, -70 + at);
  if (pelz) { form(x, 'M12 60C6 20 26 -2 50 -2S94 20 88 60C84 84 66 92 50 92S16 84 12 60Z', '#7B4F35'); for (let i = 0; i < 19; i++) { const w = i / 19 * PI2; kreis(x, 50 + Math.cos(w) * 28, 47 + Math.sin(w) * 34, 8.5, i % 2 ? '#EFE0C0' : '#DCC49A'); } } else { form(x, 'M40 66H60V84Q50 92 40 84Z', '#C98B6C'); oval(x, 28.5, 49, 4, 6.500, '#EDBE93'); oval(x, 71.5, 49, 4, 6.500, '#B97868'); }
  x.save(); x.translate(50, 0); x.scale(k.rund ? 1.1 : 1, 1); x.translate(-50, 0);
  form(x, 'M50 18C66 18 72 30 71 46C70 62 62 76 50 77C38 76 30 62 29 46C28 30 34 18 50 18Z', '#EDBE93'); form(x, 'M52 18C66 19 72 30 71 46C70 62 62 76 51 77C58 66 55 56 58 50C54 44 57 30 52 18Z', '#B97868');
  form(x, 'M29 42C26 22 38 12 50 12S74 22 71 42C68 31 59 27 50 27S33 31 29 42Z', k.h); const brau = o.redet ? Math.sin(T * 1.3) * 1.2 : 0; x.save(); x.translate(0, -brau); form(x, 'M34 41L45 39V41.500L35 43.500ZM66 41L55 39V41.500L65 43.500Z', d); x.restore();
  if ((T + k.h.charCodeAt(2)) % 3.7 < .13) { strich(x, [36, 48, 44, 48], '#7A4A3A', 1.5); strich(x, [56, 48, 64, 48], '#5E3A3A', 1.5); } else { oval(x, 40, 47.5, 4.6, 3, '#FBF6E6'); oval(x, 60, 47.5, 4.6, 3, '#E6D3C6'); kreis(x, 41.2, 47.6, 2.3, '#1A2B45'); kreis(x, 61.2, 47.6, 2.3, '#1A2B45'); strich(x, [35, 45.6, 40, 44.2, 45, 45.6], '#7A4A3A', 1.2); strich(x, [55, 45.6, 60, 44.2, 65, 45.6], '#5E3A3A', 1.2); }
  form(x, 'M49 44L45.500 57Q50 60 54 57L52 44Z', '#D79A78'); if (k.rund) { oval(x, 37, 57, 5, 3.4, '#E39A80'); oval(x, 64, 57, 4, 3, '#A8604F'); }
  if (k.bart === 'voll') { form(x, 'M29 50C32 58 38 59 43 60Q50 57 57 60C62 59 68 58 71 50C72 72 62 85 50 86C38 85 28 72 29 50Z', k.h); form(x, 'M57 60C62 59 68 58 71 50C72 72 62 85 51 86C58 76 58 66 57 60Z', d); } if (k.bart === 'kurz') form(x, 'M33 60C38 62 40 60 50 60S62 62 67 60C65 72 58 78 50 78S35 72 33 60Z', k.h);
  if (k.bart === 'schnauz' || k.bart === 'spitz') form(x, 'M36 65C38 59 45 58 50 60.500C55 58 62 59 64 65C58 64 54 65 50 63.500C46 65 42 64 36 65Z', k.h); if (k.bart === 'spitz') form(x, 'M42 71H58L50 88Z', k.h); oval(x, 50, 68 + z, 5 + z * .8, .9 + z * 3, '#7A2B2A'); x.restore();
  if (!pelz && n === 'Nilsen') { form(x, 'M24 30Q20 8 50 6T76 30Q50 22 24 30Z', '#1F3557'); form(x, 'M27 31Q50 22 73 31L71 38Q50 28 29 38Z', '#131F38'); form(x, 'M30 37Q50 28 70 37Q50 35 30 37Z', '#0D1526'); kreis(x, 50, 19, 4.4, '#F4B53F'); }
  if (!pelz && n === 'Lindstrøm') { form(x, 'M28 24Q12 10 26 0Q34 -14 50 -9Q66 -14 74 0Q88 10 72 24Z', '#FBF6E6'); form(x, 'M54 -9Q66 -14 74 0Q88 10 72 24H56Z', '#D8CDB8'); form(x, 'M28 20Q50 14 72 20V29Q50 23 28 29Z', '#F6EFD9'); }
  x.restore();
}
function malRedner(x, T) {
  const f = R && $('#tafel .figur'); if (!f) return; const q = f.getBoundingClientRect(), k = MASS.k, w = q.width / k, h = q.height / k; if (!w || !h) return; const eng = innerWidth <= 820, s = eng ? h / 128 : Math.min(w / (R.o.bild ? 128 : 158), h / 236), a = q.left / k + w / 2, b = q.top / k + (eng ? h * .46 : h - s * 132);
  x.save(); if (eng) { x.beginPath(); x.rect(0, 0, MASS.W, q.bottom / k + 14); x.clip(); } malSprecher(x, R.wer, a, b, s, T, { kleid: R.kleid, redet: performance.now() < R.bis }); x.restore();
}
const an = (a, t, u = '', k = '', x = '') => kn(a, `„${t}“`, u, k, x);
/* Eine Antwort, die etwas entscheidet. Folge: 'Vorteil|Nachteil' oder ein neutraler Satz */
const folge = (s) => { const [p, m] = s.split('|'); return m === undefined ? p : `${p ? `<i class="plus">${p}</i>` : ''}${m ? `<i class="minus">${m}</i>` : ''}`; };
const ent = (a, t, f = '', x = '') => an(a, t, f && folge(f), 'ja', x);
let FEST = '';                                                         // eben entschieden: der nächste Redner wiederholt es
/* wer sagt was, und was kannst du antworten; frage: worüber du jetzt entscheidest; fragen: Rückfragen [[deine Frage, seine Antwort], …] */
function rede(wer, zeit, worte, antworten, o = {}) {
  R = { wer, zeit, worte, antworten, o, kleid: o.kleid || (wer === 'Lindstrøm' ? 'see' : '') || (S.tag < 0 || o.kleid === '' ? 'see' : 'pelz'), offen: (o.fragen || []).map((f, i) => i), bis: 0 }; const f = FEST; FEST = ''; zeigRede(worte, f);
}
function zeigRede(worte, fest) {
  const o = R.o, f = (o.fragen || []).map(([q], i) => R.offen.includes(i) ? an('frag:' + i, q, '', 'frage') : '').join(''), t = $('#tafel'); t.className = `gespraech ${o.bild ? 'mitbild' : ''}`;
  t.innerHTML = `<div class="figur ${o.ohne ? 'ohne' : ''}"></div><div class="rede"><div class="blase"><p class="wer"><b>${R.wer}</b> ${ROLLE[R.wer]}${R.zeit ? `<span>${R.zeit}</span>` : ''}</p>${fest ? `<p class="fest">Entschieden: ${fest}</p>` : ''}<div class="worte">${worte}</div>${o.frage ? `<p class="wahlfrage">${o.frage}</p>` : ''}</div><div class="du" aria-label="Deine Antwort">${o.vorher || ''}${R.antworten}${f ? `${o.frage ? '<p class="nachfrage">Erst nachfragen, das entscheidet noch nichts:</p>' : ''}${f}` : ''}</div></div>`;
  R.bis = performance.now() + (o.stumm ? 0 : Math.min(9000, 500 + t.querySelector('.worte').textContent.length * 42)); if (!o.still) t.focus({ preventScroll: true });
  const r = t.querySelector('.rede'), m = () => r.classList.toggle('mehr', r.scrollHeight - r.clientHeight - r.scrollTop > 24); r.addEventListener('scroll', m, { passive: true }); m();
}
