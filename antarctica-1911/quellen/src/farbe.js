/* ===== Druckfarben und Malwerkzeug: flächige Plakatkunst um 1910 ===== */
const F = { nacht: '#13233D', tinte: '#1A2B45', petrol: '#1C5563', eis: '#9CCBCD', schnee: '#F2F4EA', safran: '#F4B53F', rot: '#C4342C', rosa: '#E59C9A', holz: '#7B4A2B', holz2: '#A66B3A', fell: '#C99A63' };
const PI2 = Math.PI * 2, klemm = (v, a, b) => Math.max(a, Math.min(b, v)), misch = (a, b, t) => a + (b - a) * t;
const streu = (a, b = 0, c = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; h = Math.imul(h, 2246822507); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), farbmix = (a, b, t) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(misch(v, q[i], klemm(t, 0, 1))).toString(16).padStart(2, '0')).join(''); };
/* himmel: Druckbänder von oben nach unten; hell/grund/schatten: Schnee; dunst: Ferne; fels: Berge; fels2: Schattenseite */
const LICHT = {
  klar: { himmel: ['#2C7DA4', '#549FB7', '#8CC3C8', '#C4DFD3', '#F2E7BE'], hell: '#FBFAEE', grund: '#DDEBE8', schatten: '#9CC3D2', tief: '#5E97B2', dunst: '#E9EBD6', fels: '#F3EFDC', fels2: '#5F8DA6', sonne: '#FFF1B0' },
  abend: { himmel: ['#2F3D6C', '#64568A', '#A9688C', '#E38E84', '#F8C67A'], hell: '#FDE3C0', grund: '#E3C7CC', schatten: '#A48AB0', tief: '#6B639A', dunst: '#F2BE92', fels: '#F7CFA6', fels2: '#6A5D90', sonne: '#FFE9A6' },
  nebel: { himmel: ['#AFC3CB', '#BFD0D3', '#CEDBD9', '#DAE3DE', '#E2E8E1'], hell: '#EFF2EB', grund: '#E1E8E3', schatten: '#C2D1D4', tief: '#9DB5BE', dunst: '#E2E8E1', fels: '#E6EBE4', fels2: '#C3D0D2', sonne: '#F6F3DA' },
  sturm: { himmel: ['#425A72', '#5B7589', '#7C94A0', '#9FB2B7', '#BBC8C8'], hell: '#E3EAE8', grund: '#C5D3D6', schatten: '#93ABB8', tief: '#5C7C93', dunst: '#BBC8C8', fels: '#C9D3D2', fels2: '#6F8899', sonne: '#DDE3D6' },
  nacht: { himmel: ['#0C1730', '#122541', '#1B3A56', '#2A5A69', '#4A8586'], hell: '#A9CDD3', grund: '#6E9DB2', schatten: '#3F6D8B', tief: '#1E3F60', dunst: '#5A8F97', fels: '#7FA9B8', fels2: '#1E3B58', sonne: '#F3EFC8' },
  plateau: { himmel: ['#114A86', '#2470A8', '#5CA3C6', '#A9D5DA', '#EEF0DA'], hell: '#FFFDF2', grund: '#E3EEF0', schatten: '#A3C8DC', tief: '#5D96BC', dunst: '#EEF0E0', fels: '#FBF5E2', fels2: '#5B8CB0', sonne: '#FFF6C4' },
  gold: { himmel: ['#2A6B8E', '#6BA5A9', '#C2CBA2', '#F4D07B', '#F6B257'], hell: '#FFF3CE', grund: '#EFDFBF', schatten: '#A7B5BE', tief: '#6E8FA6', dunst: '#F8D691', fels: '#FCE2AC', fels2: '#7F93A2', sonne: '#FFF7D2' }
};
let KORN = null;
function korn(x, W, H) {                    // Steinkorn der Lithographie
  if (!KORN) { const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'), d = q.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const r = streu(i, 7), s = streu(i, 9); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = r < .5 ? 20 : 255; d.data[i * 4 + 3] = s < .42 ? 26 * s / .42 : 0; } q.putImageData(d, 0, 0); KORN = c; }
  x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = x.createPattern(KORN, 'repeat'); x.fillRect(0, 0, x.canvas.width, x.canvas.height); x.restore();
}
const viel = (x, p, f) => { x.beginPath(); for (let i = 0; i < p.length; i += 2) i ? x.lineTo(p[i], p[i + 1]) : x.moveTo(p[0], p[1]); x.closePath(); if (f) { x.fillStyle = f; x.fill(); } };
const strich = (x, p, f, w) => { x.beginPath(); for (let i = 0; i < p.length; i += 2) i ? x.lineTo(p[i], p[i + 1]) : x.moveTo(p[0], p[1]); x.strokeStyle = f; x.lineWidth = w; x.stroke(); };
const kreis = (x, a, b, r, f) => { x.beginPath(); x.arc(a, b, Math.max(0, r), 0, PI2); x.fillStyle = f; x.fill(); };
const oval = (x, a, b, r, s, f, w = 0) => { x.beginPath(); x.ellipse(a, b, Math.max(0, r), Math.max(0, s), w, 0, PI2); x.fillStyle = f; x.fill(); };
const P2 = new Map(), form = (x, d, f, w, s) => { let p = P2.get(d); if (!p) P2.set(d, p = new Path2D(d)); if (f) { x.fillStyle = f; x.fill(p); } if (w) { x.strokeStyle = s || F.tinte; x.lineWidth = w; x.stroke(p); } };

/* Himmel aus flachen Farbbändern mit geschwungenen Rändern */
function himmel(x, W, hor, L, T = 0, vs = 0) {
  const h = L.himmel; x.fillStyle = h[0]; x.fillRect(0, -200, W, hor + 260);
  const y = [0, .3, .53, .73, .88];
  for (let i = 1; i < 5; i++) { const b = hor * y[i]; x.beginPath(); x.moveTo(0, hor + 60); for (let u = 0; u <= W + 24; u += 24) { const q = u + vs * .35; x.lineTo(u, b + Math.sin(q * .0052 + i * 2.1 + T * .02) * 15 * (1 - i * .13) + Math.sin(q * .013 + i + T * .03) * 6); } x.lineTo(W + 24, hor + 60); x.fillStyle = h[i]; x.fill(); }
}
function wolken(x, W, hor, L, T, vs, n = 4) {
  for (let i = 0; i < n; i++) { const s = .7 + streu(i, 3) * .9, b = 260 * s, q = ((streu(i, 5) * 1900 + T * (2 + i) + vs) % (W + 2 * b) + W + 2 * b) % (W + 2 * b) - b, y = hor * (.16 + streu(i, 8) * .5);
    x.fillStyle = farbmix(L.himmel[4], L.hell, .5); x.globalAlpha = .85; x.beginPath(); x.moveTo(q - b * .5, y); x.bezierCurveTo(q - b * .3, y - 26 * s, q - b * .16, y - 10 * s, q - b * .06, y - 24 * s); x.bezierCurveTo(q + b * .1, y - 46 * s, q + b * .2, y - 8 * s, q + b * .3, y - 14 * s); x.bezierCurveTo(q + b * .42, y - 18 * s, q + b * .5, y - 2, q + b * .56, y); x.closePath(); x.fill(); x.globalAlpha = 1; }
}
function sonne(x, a, b, r, L, halo) {
  if (halo) { x.strokeStyle = L.sonne; for (const [q, w, al] of [[r * 5.2, 5, .5], [r * 5.5, 2.5, .8]]) { x.globalAlpha = al * halo; x.lineWidth = w; x.beginPath(); x.arc(a, b, q, 0, PI2); x.stroke(); } x.globalAlpha = halo; for (const s of [-1, 1]) { oval(x, a + s * r * 5.3, b, r * .3, r * .72, '#FFFBE4'); oval(x, a + s * r * 5.05, b, r * .13, r * .62, '#E9856B'); viel(x, [a + s * r * 5.6, b - r * .3, a + s * r * 8, b, a + s * r * 5.6, b + r * .3], 'rgba(255,250,220,.7)'); } x.globalAlpha = 1; }
  x.globalAlpha = .28; kreis(x, a, b, r * 1.9, L.sonne); x.globalAlpha = .4; kreis(x, a, b, r * 1.42, L.sonne); x.globalAlpha = 1; kreis(x, a, b, r, L.sonne);
}
function polarlicht(x, W, hor, T, k = 1) {
  for (let j = 0; j < 3; j++) { const c = ['143,227,180', '92,196,190', '224,236,150'][j], n = 90; for (let i = 0; i < n; i++) { const u = i / n, a = u * W * 1.1 - W * .05, y = hor * (.36 + j * .13) + Math.sin(u * 5 + T * .22 + j * 2.2) * hor * .13 + Math.sin(u * 14 - T * .35 + j) * 9, l = hor * (.26 + .13 * Math.sin(u * 9 + T * .6 + j * 2) + .07 * streu(i, j, 71)), g = x.createLinearGradient(0, y, 0, y - l), al = k * (.2 + .3 * Math.max(0, Math.sin(u * 7 + T * .3 + j * 1.7))) * (.6 + .4 * streu(i, j, 72)); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(.1, `rgba(${c},${al.toFixed(3)})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(a, y - l, W * 1.1 / n + 1, l); } }
}
const sterne = (x, W, hor, T, n = 90) => { for (let i = 0; i < n; i++) { x.globalAlpha = .35 + .5 * Math.abs(Math.sin(T * .8 + i)); kreis(x, streu(i, 21) * W, streu(i, 22) * hor * .8, .7 + streu(i, 23) * 1.1, '#FFF7D8'); } x.globalAlpha = 1; };

/* Gebirge: jede Spitze hat eine Licht- und eine Schattenseite */
function gebirge(x, von, bis, hor, hoch, L, saat, dicht = 1) {
  if (hoch < 2) return; const n = Math.max(3, Math.round((bis - von) / (hoch * 1.05) * dicht));
  for (const lage of [0, 1]) { const f1 = lage ? L.fels : farbmix(L.fels, L.dunst, .5), f2 = lage ? L.fels2 : farbmix(L.fels2, L.dunst, .55); for (let i = 0; i <= n; i++) { const b = (bis - von) / n, a = von + (i + (lage ? 0 : .5)) * b + (streu(i, saat, lage) - .5) * b * .5, rand = Math.sin(klemm(i / n, .04, .96) * Math.PI), h = hoch * (.45 + .6 * streu(i, saat + 1, lage)) * (.35 + .65 * rand) * (lage ? .86 : 1.05), w = b * (.75 + .35 * streu(i, saat + 2)), k = (streu(i, saat + 3) - .5) * w * .3;
    viel(x, [a - w, hor + 3, a - w * .52, hor - h * .5, a - w * .36, hor - h * .55, a + k, hor - h, a + w * .4, hor - h * .5, a + w * .58, hor - h * .42, a + w, hor + 3], f1);
    viel(x, [a + k, hor - h, a + w * .4, hor - h * .5, a + w * .58, hor - h * .42, a + w, hor + 3, a + w * .3, hor + 3, a + w * .22, hor - h * .3, a + k + w * .02, hor - h * .52, a + k - w * .08, hor - h * .72], f2);
    viel(x, [a - w * .5, hor - h * .48, a - w * .36, hor - h * .55, a - w * .3, hor - h * .3, a - w * .42, hor - h * .08, a - w * .5, hor + 2, a - w * .62, hor + 2, a - w * .44, hor - h * .26], f2); } }
}

/* Schlittenhund von hinten; Einheit Meter, Nullpunkt: Boden zwischen den Pfoten */
const FELLE = [['#3E4354', '#8D93A3'], ['#8A5A36', '#D9B07C'], ['#D8CDB6', '#FBF6E6'], ['#5A4637', '#A78462'], ['#23293A', '#C9CEDA'], ['#A87C4F', '#EAD3A8']];
function hund(x, px, py, s, takt, art, neig = 0, matt = 0) {
  const [d, h] = FELLE[art % 6], q = Math.sin(takt), p = Math.sin(takt + 2.2); x.save(); x.translate(px, py - Math.abs(q) * .07 * s); x.scale(s, s); x.rotate(neig); x.lineCap = 'round';
  oval(x, 0, Math.abs(q) * .07, .3, .06, 'rgba(40,70,110,.28)');
  strich(x, [-.1, -.3, -.12 + p * .05, -.05 - Math.max(0, p) * .1], d, .075); strich(x, [.1, -.3, .12 - p * .05, -.05 - Math.max(0, -p) * .1], d, .075);
  oval(x, 0, -.62 - .02 * p, .14, .15, d); viel(x, [-.13, -.66, -.12, -.86, -.03, -.74], d); viel(x, [.13, -.66, .12, -.86, .03, -.74], d);
  oval(x, 0, -.42, .2, .23, d); oval(x, -.05, -.36, .13, .18, h);
  strich(x, [-.11, -.26, -.14 + q * .07, -.02 - Math.max(0, q) * .13], h, .095); strich(x, [.11, -.26, .14 - q * .07, -.02 - Math.max(0, -q) * .13], h, .095);
  strich(x, [-.19, -.5, 0, -.58, .19, -.5], F.rot, .035);
  x.beginPath(); if (matt) { x.moveTo(0, -.46); x.quadraticCurveTo(.05 + q * .03, -.3, .02, -.14); } else { x.moveTo(0, -.48); x.bezierCurveTo(-.03, -.78, .2 + q * .05, -.86, .15 + q * .05, -.62); } x.strokeStyle = h; x.lineWidth = .1; x.stroke(); x.restore();
}
/* Mann im Pelzanorak, von hinten auf Skiern */
function laeufer(x, px, py, s, takt, farbe = '#8A5A36', neig = 0) {
  const q = Math.sin(takt), sh = farbmix(farbe, F.nacht, .42); x.save(); x.translate(px, py); x.scale(s, s); x.rotate(neig); x.lineCap = 'round'; x.lineJoin = 'round';
  oval(x, .1, .02, .5, .07, 'rgba(40,70,110,.25)'); strich(x, [-.16, .06, -.12, -.35], F.holz, .07); strich(x, [.16, .06, .13, -.35], F.holz, .07);
  strich(x, [-.13, -.75, -.15, -.38, -.15, -.04 - Math.max(0, q) * .05], '#2F3850', .19); strich(x, [.13, -.75, .15, -.38, .15, -.04 - Math.max(0, -q) * .05], '#232B40', .19);
  viel(x, [-.27, -1.32, -.33, -.68, 0, -.6, .33, -.68, .27, -1.32, 0, -1.45], farbe); viel(x, [.04, -1.43, .1, -.62, .33, -.68, .27, -1.32], sh); strich(x, [-.32, -.67, 0, -.6, .32, -.67], '#EAD9B8', .07);
  strich(x, [-.27, -1.25, -.43, -.98 - q * .06, -.4, -.78 - q * .12], farbe, .15); strich(x, [.27, -1.25, .43, -.98 + q * .06, .4, -.78 + q * .12], sh, .15);
  strich(x, [-.4, -.8 - q * .12, -.56, .02 - q * .06], '#C99A63', .035); strich(x, [.4, -.8 + q * .12, .56, .02 + q * .06], '#C99A63', .035);
  oval(x, 0, -1.54, .21, .23, '#EAD9B8'); oval(x, 0, -1.55, .165, .19, farbe); x.beginPath(); x.ellipse(0, -1.55, .165, .19, 0, -1.2, 1.4); x.fillStyle = sh; x.fill(); x.restore();
}
/* beladener Schlitten von hinten */
function schlitten(x, px, py, s, roll, kisten, T, L) {
  x.save(); x.translate(px, py); oval(x, 0, .04 * s, .85 * s, .1 * s, 'rgba(40,70,110,.3)'); x.rotate(roll); x.scale(s, s); x.lineCap = 'butt'; x.lineJoin = 'round';
  for (const k of [-1, 1]) { viel(x, [k * .5, 0, k * .58, 0, k * .5, -.5, k * .44, -.5], F.holz2); strich(x, [k * .5, -.02, k * .5, -.24], '#5A351E', .06); } strich(x, [-.62, -.22, .62, -.22], '#5A351E', .07);
  const n = klemm(kisten, 0, 9), h = .3; const kiste = (a, b, w, i) => { const t = farbmix(i % 2 ? '#B97B43' : '#C98F54', '#FFFFFF', 0); viel(x, [a, b, a + w, b, a + w * .94, b - .12, a + w * .06, b - .12], farbmix(t, '#FFF3CE', .45)); viel(x, [a, b, a + w, b, a + w, b + h, a, b + h], t); viel(x, [a + w * .72, b, a + w, b, a + w, b + h, a + w * .62, b + h], farbmix(t, '#3C2338', .35)); strich(x, [a, b + h * .5, a + w, b + h * .5], '#5A351E', .02); };
  let i = 0; const reihen = [[-.62, .3, 4], [-.46, .3, 3], [-.31, .31, 2], [-.17, .34, 1]]; for (let r = 0; r < 4 && i < n; r++) for (let k = 0; k < reihen[r][2] && i < n; k++) { kiste(reihen[r][0] + k * (reihen[r][1] + .01), -.55 - r * h, reihen[r][1], i); i++; }
  const top = -.25 - (n > 7 ? 3 : n > 4 ? 2 : n > 0 ? 1 : 0) * h; strich(x, [-.6, -.26, -.3, top - .1, .3, top - .1, .6, -.26], '#E9D6AE', .03); strich(x, [-.2, -.26, .08, top - .1, .3, -.26], '#E9D6AE', .022);
  strich(x, [.64, -.2, .62, top - .85], '#5A351E', .035); const w = (u) => Math.sin(T * 9 - u * 5) * .035; x.save(); x.translate(.62, top - .83); const z = (a, b, c, d, f) => { x.beginPath(); x.moveTo(a, b + w(a)); x.lineTo(c, b + w(c)); x.lineTo(c, d + w(c)); x.lineTo(a, d + w(a)); x.fillStyle = f; x.fill(); }; z(0, 0, .21, .3, F.rot); z(.21, 0, .42, .3, F.rot); z(.12, 0, .22, .3, '#FFF'); z(0, .1, .42, .2, '#FFF'); z(.145, 0, .195, .3, '#1D3C78'); z(0, .127, .42, .173, '#1D3C78'); x.restore(); x.restore();
}
function norwegen(x, a, b, s, T, w = 1) { x.save(); x.translate(a, b); x.scale(s, s); strich(x, [0, 0, 0, -2.4], '#5A351E', .07); for (const [p, q, r, t, f] of [[0, -2.4, 1.1, .8, F.rot], [.3, -2.4, .2, .8, '#fff'], [0, -2.1, 1.1, .2, '#fff'], [.35, -2.4, .1, .8, '#1D3C78'], [0, -2.05, 1.1, .1, '#1D3C78']]) for (let i = 0; i < 6; i++) { const u = p + r * i / 6, v = p + r * (i + 1) / 6, g = (c) => Math.sin(T * 6 * w - c * 5) * .07 * c * w; x.beginPath(); x.moveTo(u, q + g(u)); x.lineTo(v + .01, q + g(v)); x.lineTo(v + .01, q + t + g(v)); x.lineTo(u, q + t + g(u)); x.fillStyle = f; x.fill(); } x.restore(); }

/* Die Fram von der Seite, Nullpunkt auf der Wasserlinie, etwa 260 Einheiten lang */
function framSeite(x, px, py, s, T, segel = 1, rauch = 0) {
  x.save(); x.translate(px, py); x.scale(s, s); x.lineJoin = 'round'; x.lineCap = 'round';
  if (rauch) for (let i = 0; i < 8; i++) { const a = (T * .22 + i / 8) % 1; x.globalAlpha = .5 * (1 - a); kreis(x, -30 - a * 90, -62 - a * 40, 5 + a * 16, '#566277'); } x.globalAlpha = 1;
  strich(x, [100, -30, 158, -56], F.holz, 5); for (const [m, h] of [[-62, 142], [0, 170], [58, 158]]) { strich(x, [m, -20, m, -h], '#5A351E', 4.5); strich(x, [m - 22, -22, m, -h * .8, m + 22, -22], F.tinte, .8); } strich(x, [-104, -26, -62, -140, 0, -168, 58, -156, 156, -56], F.tinte, .8);
  if (segel) { const b = 6 + 2 * Math.sin(T * 1.6), A = '#FBF1D4', Q = '#E2A86A', qs = (p, f) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 4) x.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]); x.closePath(); x.fillStyle = f; x.fill(); };
    qs([-58, -130, -80, -128, -100, -116, -94 - b, -76, -108, -36, -80, -32, -58, -34, -52, -80, -58, -130], A); qs([-58, -130, -52, -80, -58, -34, -66, -33, -74, -33, -66, -80, -58, -130], Q);
    qs([4, -148, -20, -142, -42, -134, -34 - b, -88, -48, -42, -20, -38, 4, -40, 10, -90, 4, -148], A); qs([4, -148, 10, -90, 4, -40, -6, -39, -14, -39, -6, -90, 4, -148], Q);
    qs([76, -138, 92 + b, -92, 72, -58, 116, -56, 154, -58, 116, -98, 76, -138], A); for (const [a, c, w] of [[-150, -122, 20], [-119, -84, 27], [-81, -42, 31]]) { qs([58 - w, a, 58, a - 2, 58 + w, a, 62 + w + b, (a + c) / 2, 60 + w, c, 58, c - 5, 56 - w, c, 58 - w + b, (a + c) / 2, 58 - w, a], A); qs([58 + w * .3, a - 1, 58 + w, a, 58 + w, a, 62 + w + b, (a + c) / 2, 60 + w, c, 58 + w * .6, c - 3, 58 + w * .3, c - 3, 58 + w * .5 + b, (a + c) / 2, 58 + w * .3, a - 1], Q); } }
  viel(x, [-9, -146, 7, -146, 5, -130, -7, -130], F.holz2); form(x, 'M-116 -30C-120 -4 -106 18 -84 26H76C98 18 114 -6 122 -40C74 -20 -60 -18 -116 -30Z', '#2B2433'); form(x, 'M-117 -12C-60 -2 60 -3 114 -18L111 -9C60 5 -60 6 -115 -3Z', '#F6E7BF'); form(x, 'M-110 4C-60 14 50 14 104 2C96 14 86 22 76 26H-84C-98 22 -106 14 -110 4Z', '#8E2F2A'); viel(x, [-20, -24, -20, -42, 10, -42, 10, -24], F.holz2);
  x.font = '700 8px Libre,sans-serif'; x.fillStyle = '#F6E7BF'; x.textAlign = 'center'; x.fillText('FRAM', 90, -20); norwegen(x, -108, -30, 26, T); x.restore();
}
