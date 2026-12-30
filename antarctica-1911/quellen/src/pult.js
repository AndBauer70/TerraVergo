/* ===== Amundsens Schreibtisch aus der ersten Fassung: Karte, Feder und Notizbuch, unverändert übernommen ===== */
const PULT = (() => {
const B = { T: '#2A2F38', st: (w = 2.5) => `stroke="#2A2F38" stroke-width="${(w * .44).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"` };
let lauf = 0;
/* ---------- Amundsens Schreibtisch: leere Karte, Feder und Notizbuch ---------- */
/* ko: Breite Süd, Länge (Ost positiv); p: Platz der Nummer auf der Karte; s: wie sicher */
const FUNDE = {
  viktoria: { n: 'Viktorialand', ko: [75, 163], p: [84, 148], j: '1841 bis 1909', w: 'James Clark Ross entdeckte die Küste. Robert Falcon Scott und Ernest Shackleton haben sie vermessen.', s: 3 },
  barriere: { n: 'Große Eisbarriere', ko: [78.5, 180], p: [6, 146], j: '1841', w: 'Ross fuhr an dieser Eiswand entlang. Sie ist die Vorderkante eines Schelfeises, keine Felsküste.', s: 3 },
  edward: { n: 'König-Edward-VII.-Land', ko: [77.5, -155], p: [-74, 142], j: '1902', w: 'Scott sah das Land vom Schiff aus. Betreten hat es noch niemand.', s: 2 },
  graham: { n: 'Grahamland', ko: [65, -62], p: [-172, -108], j: 'Seit etwa 1820', w: 'Robbenfänger, dann Otto Nordenskjöld und Jean-Baptiste Charcot erkundeten die Halbinsel. Charcot kam erst im Juni 1910 von dort zurück.', s: 3 },
  coats: { n: 'Coatsland', ko: [74, -22], p: [-82, -176], j: '1904', w: 'William Speirs Bruce sah von der „Scotia“ aus Land hinter einer Eiswand.', s: 2 },
  enderby: { n: 'Enderby- und Kempland', ko: [66, 52], p: [168, -122], j: '1831 und 1833', w: 'Zwei britische Robbenjäger, John Biscoe und Peter Kemp, sahen hier Land. Seitdem war niemand mehr dort.', s: 2 },
  wilhelm: { n: 'Kaiser-Wilhelm-II.-Land', ko: [67, 90], p: [202, 0], j: '1902', w: 'Erich von Drygalski war mit der „Gauß“ fast ein Jahr im Eis eingeschlossen und erreichte auf Schlitten einen erloschenen Vulkan, den Gaußberg.', s: 3 },
  wilkes: { n: 'Wilkesland', ko: [66, 120], p: [176, 100], j: '1840', w: 'Charles Wilkes meldete an vielen Stellen Land. Spätere Schiffe fuhren über einige davon hinweg. Deshalb zeichnest du gestrichelt.', s: 1 },
  adelie: { n: 'Adélieland', ko: [66.5, 140], p: [142, 212], j: '1840', w: 'Jules Dumont d’Urville entdeckte ein kurzes Stück Küste.', s: 2 }
};
const KUESTEN = Object.keys(FUNDE), SICHER = ['', 'umstritten', 'vom Schiff aus gesichtet', 'betreten oder vermessen'];
const BLAETTER = ['plan', 'netz', ...KUESTEN, 'frage'];
const aufKarte = ([b, l]) => [(90 - b) * 10 * Math.sin(l * Math.PI / 180), -(90 - b) * 10 * Math.cos(l * Math.PI / 180)];
const grad = (v) => { const h = Math.round(v * 2) / 2, g = Math.floor(h); return g + (h > g ? '½' : '') + '°'; };
const ortText = ([b, l]) => `${grad(b)} S, ${Math.abs(l) >= 179.75 ? '180°' : grad(Math.abs(l)) + (Math.abs(l) < .25 ? '' : l > 0 ? ' O' : ' W')}`;
const blatt = () => klemm(S.karte.blatt || 0, 0, BLAETTER.length - 1), drin = (k) => (S.karte.da || []).includes(k);
let zeichnet = 0;                 // Nummer der laufenden Zeichnung, 0 = die Feder ruht

const strichmuster = (l, da) => { if (!da) return `${l.toFixed(1)} 9999`; let p = '', r = l; while (r > 0) { p += `${Math.min(7, r).toFixed(1)} `; r -= 7; if (r > 0) { p += `${Math.min(5, r).toFixed(1)} `; r -= 5; } else p += '5 '; } return (p || '0 ') + '0 9999'; };
function kuesteSvg(k) { const da = k === 'wilkes' || k === 'barriere'; return `<g id="k-${k}" class="kz ${k}">${K1910[k].split(/(?=M)/).map((d) => `<path d="${d}" class="wasser"/><path d="${d}" class="kueste" ${da ? 'stroke-dasharray="7 5"' : ''}/>`).join('')}</g>`; }
function markeSvg(k) { const f = FUNDE[k], i = KUESTEN.indexOf(k); return `<g class="fund" id="m-${k}" data-a="blatt:${i + 2}" role="button" tabindex="0" aria-label="Position ${i + 1}, ${f.n}: im Notizbuch nachlesen" transform="translate(${f.p[0]} ${f.p[1]})"><circle r="16" class="pk"/><text y="6" text-anchor="middle">${i + 1}</text></g>`; }

/* Umgeknickte Papierecke zum Blättern; links gespiegelt für zurück */
const ecke = (id, w, name) => `<button class="ecke ${id}" id="${id}" type="button" data-a="blaettern:${w}" aria-label="${name}" title="${name}" hidden><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M80 0V66Q80 80 66 80H0Z" fill="#E9E0C4"/><path d="M80 14L14 80M80 38L38 80M80 60L60 80" stroke="#C9D3D8" stroke-width="1.500"/><path d="M80 0L0 80C12 62 17 40 13 13C40 17 62 12 80 0Z" fill="#2A2F38" opacity=".22" transform="translate(4 5)"/><path d="M80 0L0 80C12 62 17 40 13 13C40 17 62 12 80 0Z" fill="#FFFDF4" ${B.st(2.6)}/><path d="M80 0L0 80C20 66 42 44 80 0Z" fill="#CFC6A8" opacity=".75"/></svg></button>`;

function holzSvg() {
  const holz = ['#8A5A3A', '#83543A', '#905F3E', '#875838', '#7E5035', '#8C5B3C'].map((c, i) => `<rect y="${i * 150}" width="1600" height="150" fill="${c}"/><path d="M0 ${i * 150}H1600" ${B.st(2.5)}/><path d="M${40 + i * 90} ${i * 150 + 46}q160 -14 330 2t380 -4 400 6M${220 - i * 30} ${i * 150 + 104}q200 14 420 0t400 6 500 -4" fill="none" stroke="#6B4129" stroke-width="2.5" opacity=".7"/>`).join('');
  return `<svg class="holz" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="lampe" cx=".3" cy=".1" r=".95"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".5"/><stop offset=".55" stop-color="#FFD98A" stop-opacity=".08"/><stop offset="1" stop-color="#2A2F38" stop-opacity=".45"/></radialGradient></defs>${holz}<rect width="1600" height="900" fill="url(#lampe)"/></svg>`;
}

const suedBlatt = (fest) => {
  const t = (x, y, s, z = '') => `<text x="${x}" y="${y}" ${z}>${s}</text>`, r2 = (g) => (90 - g) * 10;
  const papier = (c1, c2, rot) => `<g transform="rotate(${rot})"><path d="M-322 -322H322V322H-322Z" fill="#2A2F38" opacity=".35" transform="translate(9 11)"/><path d="M-322 -322L-120 -319L60 -323L322 -321L320 -80L323 120L321 322L90 320L-100 323L-321 321L-323 60Z" fill="${c1}" ${B.st(3)}/><path d="M-107 -321V322M107 -322V321M-322 0H322" stroke="${c2}" stroke-width="3" opacity=".6"/></g>`;
  const kreise = [80, 70, 60].map((g) => `<circle r="${r2(g)}" fill="none" stroke="#9A7F56" stroke-width="1.1"/>`).join('') + `<circle r="${r2(66.5)}" fill="none" stroke="#9A7F56" stroke-width="1.6" stroke-dasharray="7 4"/>`;
  const strahlen = Array.from({ length: 12 }, (_, i) => `<path d="M0 ${i % 3 ? -24 : 0}V-300" transform="rotate(${i * 30})" stroke="#9A7F56" stroke-width="${i % 3 ? .9 : 1.5}"/>`).join('');
  const gradzahl = [80, 70, 60].map((g) => t(0, -r2(g) + (g === 60 ? 16 : 5), g + '°', 'text-anchor="middle" class="gr"')).join('');
  const laengen = Array.from({ length: 12 }, (_, i) => { const l = i * 30, w = l * Math.PI / 180, q = i % 3 ? 313 : 311; return t((q * Math.sin(w)).toFixed(0), (-q * Math.cos(w) + 5).toFixed(0), l === 0 ? '0°' : l === 180 ? '180°' : l < 180 ? `${l}° O` : `${360 - l}° W`, `text-anchor="${i === 3 ? 'end' : i === 9 ? 'start' : 'middle'}" class="lg" ${i === 3 ? 'dx="8" dy="-9"' : i === 9 ? 'dx="-8" dy="-9"' : ''}`); }).join('');
  const sued = `${papier('#F1E4C3', '#DCC99B', .5)}<circle r="300" fill="#F6ECD2"/><g id="gitter">${strahlen}${kreise}</g>
    <g clip-path="url(#rand)"><path id="heute" class="${S.karte.heute && !fest ? 'da' : ''}" d="${LAND}"/><g id="kuesten">${KUESTEN.filter(drin).map(kuesteSvg).join('')}</g><g id="wege"></g></g>${gradzahl}${laengen}
    <g class="kt">${t(-20, -44, 'UNERFORSCHT', 'text-anchor="middle" class="gross"')}<path d="M0 -8V8M-8 0H8" stroke="#A8352B" stroke-width="3.500"/>${t(-12, -10, 'Südpol', 'text-anchor="end" class="pol"')}${t(-314, -296, 'Südpolargebiet', 'class="titel2"')}</g>
    ${fest ? '' : '<rect id="flaeche" x="-300" y="-300" width="600" height="600" fill="transparent"/>'}<g id="kreuz"></g><g id="marken">${KUESTEN.filter(drin).map(markeSvg).join('')}</g><g class="kt" id="gesucht"></g>`;
  return { sued, papier, t, strahlen, kreise, gradzahl };
};
function tischbild() {
  const { sued, papier, t, strahlen, kreise, gradzahl } = suedBlatt(); zeichnet = 0;
  const nord = `<g id="nord" class="${S.karte.weg ? 'weg' : ''}" ${S.karte.weg ? 'aria-hidden="true"' : 'data-a="nordweg" role="button" tabindex="0" aria-label="Karte der Arktis beiseiteschieben"'}>${papier('#E9EFEA', '#C5D3CF', -2)}<g transform="rotate(-2)"><g clip-path="url(#rand)"><circle r="300" fill="#D3E4E6"/><path d="${ARKTIS}" fill="#EFE3C6" stroke="#5B3A29" stroke-width="1.500"/>${strahlen}${kreise}</g>${gradzahl}<circle r="300" fill="none" ${B.st(2)}/><path d="M0 -8V8M-8 0H8" stroke="#A8352B" stroke-width="3.500"/><g class="kt">${t(12, -10, 'Nordpol', 'class="pol"')}${t(12, 20, 'Cook 1908? Peary 1909?', 'class="rt"')}${t(-314, -296, 'Nordpolargebiet', 'class="titel2"')}</g></g></g>`;
  const stift = `<g id="liegestift" transform="translate(230 308)" pointer-events="none">${STIFT}</g>`;
  $('#tafel').innerHTML = `<div class="altpult"><div class="spiel voll pult"><div id="szene"><div class="desk" id="tisch">${holzSvg()}
    <svg class="deko kompassdeko" viewBox="-84 -84 172 176" aria-hidden="true"><circle r="78" fill="#2A2F38" opacity=".3" cx="6" cy="8"/><circle r="76" fill="#B08E60" ${B.st(4)}/><circle r="62" fill="#FFFDF6" ${B.st(2.5)}/>${Array.from({ length: 16 }, (_, i) => `<path d="M0 -58V${i % 4 ? -50 : -44}" transform="rotate(${i * 22.5})" ${B.st(i % 4 ? 1.6 : 3)}/>`).join('')}<g class="nadel"><path d="M0 -42L8 0L0 42L-8 0Z" fill="#CFE0EA" ${B.st(2)}/><path d="M0 -42L8 0H-8Z" fill="#A8352B" ${B.st(2)}/></g><circle r="4" fill="${B.T}"/></svg>
    <svg class="deko tasse" viewBox="-52 -52 104 104" aria-hidden="true"><circle r="42" cx="5" cy="6" fill="#2A2F38" opacity=".3"/><circle r="40" fill="#F6F7F4" ${B.st(3)}/><circle r="28" fill="#4A2D1C" ${B.st(2.5)}/><path class="dampf" d="M-8 -4q-8 -14 0 -26M8 -4q8 -14 0 -28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></svg>
    <div class="blattkarte"><svg id="karte" class="tisch" viewBox="-330 -330 660 660" role="group" aria-label="Karte des Südpolargebiets mit Gradnetz, der Südpol liegt in der Mitte"><defs><clipPath id="rand"><circle r="299"/></clipPath></defs>${sued}${nord}${stift}</svg></div>
    <section class="notizbuch" id="notizbuch" aria-label="Amundsens Notizbuch"><div class="ringe" aria-hidden="true">${'<i></i>'.repeat(9)}</div><div class="register" id="register"></div><div class="papier"><div id="stapel" aria-hidden="true"></div><div class="seiten" id="seiten"></div>${ecke('bz', -1, 'Zurückblättern')}${ecke('bw', 1, 'Umblättern')}</div></section><svg id="handblatt" aria-hidden="true"><g id="hand">${HAND}</g></svg></div></div></div></div>`;
  buchSeite(0); schlaegt = 0; zug = maus = null; tischmass(); ruhehand();
}
function tischmass() { const c = $('#karte'); if (c) { c.classList.toggle('eng', c.clientWidth < 520); } }

/* ---------- Notizbuch ---------- */
function seitenText(k) {
  const fertig = KUESTEN.every(drin), rest = KUESTEN.filter((x) => !drin(x)).length;
  if (k === 'plan') return `<p class="datum">Sommer 1910</p><h2>Der Plan, den alle kennen</h2><div class="ausriss"><b>Nordpol erreicht?</b><span>Erst meldet Frederick Cook, dann Robert Peary, er sei dort gewesen. Beide Berichte werden angezweifelt.</span></div><p>Alle glauben, dass ich mit der Fram in die Arktis fahre. Das sollen sie auch.</p><p>Unter der Arktiskarte liegt die Karte, die ich wirklich brauche. Außer wenigen Vertrauten weiß es niemand.</p>${S.karte.weg ? '' : `<button class="btn los" type="button" data-a="nordweg">Arktiskarte wegschieben</button>`}`;
  if (k === 'netz') return `<p class="datum">Nur für mich</p><h2>Die Antarktis, wie man sie kennt</h2><p>Meine Karte ist noch leer. In diesem Buch stehen neun Küsten, die bis heute jemand gesehen hat. Ich trage sie selbst ein.</p><ul class="liste"><li><b>Kreise</b> sind Breitenkreise. Der Pol ist 90° S, nach außen werden die Zahlen kleiner.</li><li><b>Strahlen</b> sind Längenkreise. 0° ist oben, rechts liegt Ost, links West.</li></ul><p><b>Beispiel:</b> 70° S, 30° O. Folge dem Strahl 30° O bis zum Kreis 70°.</p><button class="btn los" type="button" data-a="blaettern:1">Erste Position</button>${rest ? '<button class="btn" type="button" data-a="restzeichnen">Alle neun einzeichnen lassen</button>' : ''}`;
  if (k === 'frage') {
    if (!fertig) return `<p class="datum">Zum Schluss</p><h2>So viel ist bekannt</h2><p>Auf der Karte ${rest === 1 ? 'fehlt noch eine Küste' : `fehlen noch ${rest} Küsten`}. Soll ich den Rest für dich eintragen?</p><button class="btn los" type="button" data-a="restzeichnen">Alle übrigen einzeichnen</button><button class="btn" type="button" data-a="zu:planung">Mit dieser Karte weiter</button>`;
    return `<p class="datum">Zum Schluss</p><h2>So viel ist bekannt</h2><p>Rund ein Viertel der Küste. Der Rest ist weiß. Das heißt nicht „hier ist nichts“, sondern „hier war niemand“.</p><p>Ob alles zu einem einzigen Kontinent gehört, weiß 1910 keiner.</p><button class="btn" type="button" data-a="heute" aria-pressed="${!!S.karte.heute}">${S.karte.heute ? 'Zurück ins Jahr 1910' : 'Einen Blick in die Zukunft wagen'}</button><button class="btn los" type="button" data-a="zu:planung">Prestrud hereinbitten</button>`;
  }
  const f = FUNDE[k], i = KUESTEN.indexOf(k) + 1, da = drin(k);
  return `<p class="datum">Position ${i} von 9</p><h2>${f.n}</h2><p class="ort"><span>${i}</span>${ortText(f.ko)}</p>${da ? `<p class="erledigt">Eingezeichnet</p><button class="btn los" type="button" data-a="naechste">${fertig ? 'Zur letzten Seite' : 'Nächste Position'}</button>` : S.karte.fehl && S.karte.fehl.k === k ? `<div class="notiz schlecht" role="status"><p>${S.karte.fehl.t}</p></div>` : '<p class="tipp">Tippe auf der Karte auf diese Stelle, dann zeichnest du die Küste ein.</p>'}${da ? '' : `<button class="btn" type="button" data-a="selbst">${S.karte.fehl && S.karte.fehl.k === k && S.karte.fehl.n > 1 ? 'Stelle zeigen und einzeichnen' : 'Amundsen einzeichnen lassen'}</button>`}<p><b>${f.j}.</b> ${f.w}</p><p><b>Wie sicher?</b> ${SICHER[f.s][0].toUpperCase() + SICHER[f.s].slice(1)}.</p>`;
}
function buchSeite(r) {            // r: 1 = weiterblättern, −1 = zurück, 0 = nur neu beschreiben
  const el = $('#seiten'); if (!el) return; const k = BLAETTER[blatt()], alt = $('.seite.jetzt', el), html = `<div class="innen2">${seitenText(k)}</div>`;
  document.querySelectorAll('.seite.flug', el).forEach((e) => e.remove());
  if (!r || !alt || ruhig.matches) el.innerHTML = `<article class="seite jetzt">${html}</article>`;
  else {
    const flug = document.createElement('article'), neuS = document.createElement('article'); neuS.className = 'seite jetzt'; neuS.innerHTML = html;
    if (r > 0) { flug.className = 'seite flug vor'; flug.innerHTML = alt.innerHTML; alt.replaceWith(neuS); el.append(flug); flug.addEventListener('animationend', () => flug.remove()); }
    else { alt.classList.remove('jetzt'); neuS.classList.add('rueck'); el.append(neuS); neuS.addEventListener('animationend', () => { neuS.classList.remove('rueck'); alt.remove(); }); }
    flug.inert = true; flug.setAttribute('aria-hidden', 'true'); schlageUm(r);
  }
  const rest = BLAETTER.length - 1 - blatt(); $('#stapel').innerHTML = '<i></i>'.repeat(Math.min(4, rest));   // Kanten der Blätter darunter
  for (const [id, da] of [['bz', blatt() > 0], ['bw', rest > 0]]) { const e = $('#' + id); e.hidden = !da; e.classList.toggle('lockt', id === 'bw' && blatt() < 2); if (da && r && !ruhig.matches) e.animate([{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 480, fill: 'backwards' }); }
  $('#register').innerHTML = KUESTEN.map((x, i) => `<button type="button" class="${drin(x) ? 'da' : ''} ${x === k ? 'an' : ''}" data-a="blatt:${i + 2}" aria-label="Seite zu Position ${i + 1}, ${FUNDE[x].n}${drin(x) ? ', eingezeichnet' : ''}">${i + 1}</button>`).join('');
  document.querySelectorAll('#marken .fund').forEach((e) => e.classList.toggle('an', e.id === 'm-' + k));
  const f = FUNDE[k], g = $('#gesucht'); if (g) g.innerHTML = f && !drin(k) ? `<text x="-314" y="312" class="such">${KUESTEN.indexOf(k) + 1}: ${ortText(f.ko)}</text>` : '';
  if (f && !drin(k) && $('#tafel').scrollTop) $('#tafel').scrollTo({ top: 0, behavior: ruhig.matches ? 'auto' : 'smooth' }); $('#karte').classList.toggle('sucht', !!(f && !drin(k) && S.karte.weg)); wege();
}
function blaettere(n) { const a = blatt(); n = klemm(n, 0, BLAETTER.length - 1); if (n === a) return; if (n > 0 && !S.karte.weg) schiebeNord(); S.karte.blatt = n; delete S.karte.fehl; $('#kreuz').innerHTML = ''; buchSeite(n > a ? 1 : -1); sichern(); const h = $('.seite.jetzt h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
function schiebeNord() { S.karte.weg = 1; const n = $('#nord'); if (n) { n.classList.add('weg'); for (const a of ['data-a', 'role', 'tabindex', 'aria-label']) n.removeAttribute(a); n.setAttribute('aria-hidden', 'true'); } }
function wege() { const g = $('#wege'); if (g && drin('viktoria') && drin('barriere') && !g.innerHTML) { g.innerHTML = '<path d="M29 119L23 74L10 64L5 16" class="route"/>'; $('#gesucht').insertAdjacentHTML('beforebegin', '<g class="kt"><text x="14" y="30" class="rt">Shackleton 1909</text><text x="14" y="44" class="rt">88° 23′ S</text></g>'); } }

/* ---------- Die Hand: zeichnet mit dem Stift, blättert mit dem Zeigefinger ---------- */
const STIFT = `<path d="M0 0L9 -15L74 -88L88 -76L20 -7Z" fill="#22304A" ${B.st(2.5)}/><path d="M0 0L9 -15L20 -7Z" fill="#E8C35A" ${B.st(2)}/>`;
const HAND = `<g class="hstift">${STIFT}<path d="M34 -40C24 -34 22 -22 32 -18C40 -4 62 6 84 2L108 26L136 -8L112 -34C104 -52 84 -60 70 -54C56 -56 42 -52 34 -40Z" fill="#DDBB98" ${B.st(3)}/><path d="M34 -40C44 -44 54 -42 60 -34M32 -18C42 -22 52 -20 60 -12M58 -34C66 -30 68 -20 60 -12" fill="none" ${B.st(2.2)}/><path d="M112 38L150 -8L200 34C197 54 181 72 160 80Z" fill="#22304A" ${B.st(3)}/><path d="M192 28C188 46 174 62 153 73" fill="none" ${B.st(2)}/><path d="M98 20L130 -18L149 -3L115 38Z" fill="#fff" ${B.st(3)}/><circle cx="150" cy="24" r="4.500" fill="#E8C35A" ${B.st(2)}/></g>
  <g class="hfinger" transform="rotate(-36)"><path d="M-10 144H56L62 192C44 201 4 201 -15 192Z" fill="#22304A" ${B.st(3)}/><path d="M-13 183C4 191 44 191 60 183" fill="none" ${B.st(2)}/><path d="M-10 11C-10 -4 10 -4 10 11L12 57C16 50 28 50 31 58C36 53 46 55 48 64C54 61 62 66 61 75L58 106C56 118 50 124 47 132H0C-4 120 -20 108 -26 92C-32 78 -24 70 -16 76L-10 82Z" fill="#DDBB98" ${B.st(3)}/><path d="M12 57V80C18 90 27 90 30 83C34 92 43 92 46 85C50 91 57 90 60 82M31 58C33 66 32 76 30 83M48 64C49 72 48 79 46 85M-10 82C-3 87 1 94 2 103" fill="none" ${B.st(2.2)}/><path d="M-5 32Q0 35 5 32M-5 37Q0 40 5 37" fill="none" ${B.st(1.6)}/><path d="M-5.500 9C-5.500 1 5.500 1 5.500 9V14Q0 17 -5.500 14Z" fill="#FBE6D0" ${B.st(1.6)}/><path d="M-5 128H51L54 148H-8Z" fill="#fff" ${B.st(3)}/><circle cx="46" cy="162" r="4.500" fill="#E8C35A" ${B.st(2)}/></g>`;
let schlaegt = 0, maus = null, zug = null;     // schlaegt = Blatt wird gerade umgeschlagen, maus = letzte Mausbewegung, zug = Blatt hängt am Finger
const handmass = () => klemm($('#karte').getBoundingClientRect().width / 660, .62, 1);
const handort = (x, y) => `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${handmass().toFixed(3)})`;
function handAn(x, y, was, gleitet) {          // x, y = Bildschirmpunkt der Spitze
  const h = $('#hand'), d = $('#tisch'); if (!h || !d) return; const r = d.getBoundingClientRect(); h.classList.toggle('gleitet', !!gleitet); h.classList.toggle('stift', was === 'stift'); $('#liegestift').style.visibility = was === 'stift' ? 'hidden' : ''; h.style.transform = handort(x - r.left - d.clientLeft, y - r.top - d.clientTop);
}
const hand = (x, y, gleitet) => { const c = $('#karte'); if (!c) return; const p = new DOMPoint(x, y).matrixTransform(c.getScreenCTM()); handAn(p.x, p.y, 'stift', gleitet); };
function ruhehand() { const p = $('#seiten'); if (!p) return; $('#tisch').classList.remove('handda'); const r = p.getBoundingClientRect(); handAn(r.right - 9, r.bottom - 8, 'finger', true); }
function folge(e) {                            // die Hand folgt der Maus
  if (!S || S.schritt !== 'karte' || zeichnet || schlaegt || !$('#tisch')) return; const t = e && e.target.isConnected ? e.target : null, c = $('#karte');
  if (!t || !t.closest('#tisch') || t.closest('input')) return ruhehand();
  $('#tisch').classList.add('handda'); handAn(e.clientX, e.clientY, !zug && t.closest('#karte') && c.classList.contains('sucht') ? 'stift' : 'finger');
}
const DREH = 94, umlauf = (r, x, p) => { const w = DREH * p * Math.PI / 180, R = r.height - 14, f = 1500 / (1500 - R * Math.sin(w)), m = r.left + r.width / 2; return [m + (x - m) * f, r.top + r.height / 2 + (R * Math.cos(w) - r.height / 2) * f]; };   // Weg der Blattkante beim Umschlagen
function schlageUm(r) {                        // der Zeigefinger führt das Blatt, r wie bei buchSeite
  if (ruhig.matches || zug || zeichnet) return; const h = $('#hand'), s = $('#seiten').getBoundingClientRect(), d = $('#tisch').getBoundingClientRect(), D = $('#tisch'), nr = ++schlaegt, x = r > 0 ? s.right - 24 : s.left + 34; handAn(0, 0, 'finger');
  const K = Array.from({ length: 11 }, (_, i) => { const [a, b] = umlauf(s, x, i / 10); return { transform: handort(a - d.left - D.clientLeft, b - d.top - D.clientTop) }; }); if (r < 0) K.reverse(); h.style.transform = K[10].transform;
  const fertig = () => { if (nr !== schlaegt) return; schlaegt = 0; if ($('#hand') === h) folge(maus); }; h.getAnimations().forEach((a) => a.cancel()); h.animate(K, { duration: 620, easing: r > 0 ? 'ease-in' : 'ease-out' }).onfinish = fertig; setTimeout(fertig, 900);
}
/* Blatt an der Ecke hochziehen: es folgt dem Finger, losgelassen fällt es um oder zurück */
function ziehe(e) {
  const s = $('#seiten').getBoundingClientRect(); if (!zug.los) { if (zug.y - e.clientY < 8) return; if (ruhig.matches) { zug = null; return; } zug.los = 1; blaettere(blatt() + 1); zug.f = $('.seite.flug'); if (!zug.f) { zug = null; return; } zug.f.style.animation = 'none'; }
  zug.p = Math.acos(klemm((e.clientY - s.top) / (s.height - 14), -.05, 1)) / (DREH * Math.PI / 180); zug.f.style.transform = `rotateX(${(DREH * Math.min(1, zug.p)).toFixed(1)}deg)`; if (e.pointerType !== 'mouse') handAn(e.clientX, e.clientY, 'finger');
}
function lasseLos() {
  const z = zug; zug = null; if (!z || !z.los) return; const um = z.p > .3, f = z.f; f.animate([{ transform: f.style.transform }, { transform: `rotateX(${um ? DREH : 0}deg)` }], { duration: 120 + 300 * (um ? 1 - Math.min(1, z.p) : z.p), easing: 'ease-in' }).onfinish = () => { f.remove(); if (!um && $('#seiten')) { S.karte.blatt = Math.max(0, blatt() - 1); buchSeite(0); sichern(); } };
  f.style.transform = `rotateX(${um ? DREH : 0}deg)`; if (!maus) ruhehand();
}
const stelle = (e) => { const c = $('#karte'), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(c.getScreenCTM().inverse()); return [p.x, p.y]; };
function zeichne(k, schnell, danach) {      // Amundsens Hand zieht die Küste nach
  const nr = ++lauf; zeichnet = nr; $('#kreuz').innerHTML = ''; $('#karte').classList.remove('sucht');
  $('#kuesten').insertAdjacentHTML('beforeend', kuesteSvg(k)); const G = $('#k-' + k), T = [...G.querySelectorAll('.kueste')].map((p) => ({ p, w: p.previousElementSibling, l: p.getTotalLength(), da: p.hasAttribute('stroke-dasharray') })), sum = T.reduce((a, t) => a + t.l, 0), dauer = klemm(sum * 9, 900, 2800) * (schnell ? .35 : 1);
  const setze = (weg) => { let r = weg, spitze = null; for (const t of T) { const l = klemm(r, 0, t.l); t.p.style.visibility = t.w.style.visibility = l > 0 ? '' : 'hidden'; if (l < t.l) { t.p.setAttribute('stroke-dasharray', strichmuster(l, t.da)); t.w.setAttribute('stroke-dasharray', `${l} 9999`); } else { if (t.da) t.p.setAttribute('stroke-dasharray', '7 5'); else t.p.removeAttribute('stroke-dasharray'); t.w.removeAttribute('stroke-dasharray'); } if (r > 0 && r <= t.l + .01) spitze = t.p.getPointAtLength(l); r -= t.l; } return spitze; };
  const ende = () => { setze(sum + 1); S.karte.da = [...(S.karte.da || []), k]; delete S.karte.fehl; zeichnet = 0; $('#marken').insertAdjacentHTML('beforeend', markeSvg(k)); $('#m-' + k).classList.add('neu'); wege(); sichern(); if (!schnell) folge(maus); danach(); };
  if (ruhig.matches) return ende();
  let t0 = 0, kratz = 0; const los = (t) => { if (nr !== lauf || !G.isConnected) return; t0 = t0 || t; const a = Math.min(1, (t - t0) / dauer), s = setze(a * sum); if (s) hand(s.x, s.y); if (t - kratz > 130) { kratz = t; Klang.feder(); } if (a < 1) requestAnimationFrame(los); else ende(); }; const a0 = setze(0) || T[0].p.getPointAtLength(0), weit = !maus || !maus.target.closest || !maus.target.closest('#karte'); hand(a0.x, a0.y, weit); setTimeout(() => requestAnimationFrame(los), weit ? schnell ? 130 : 380 : 0);
}
function einzeichnen(k) { if (!drin(k) && !zeichnet) zeichne(k, false, () => { buchSeite(0); const b = $('#seiten .btn.los'); if (b) b.focus({ preventScroll: true }); }); }
function restZeichnen() { const k = KUESTEN.find((x) => !drin(x)); if (k) zeichne(k, true, restZeichnen); else { if (blatt() === BLAETTER.length - 1) buchSeite(0); else blaettere(BLAETTER.length - 1); folge(maus); } }
function tippe(x, y) {
  const k = BLAETTER[blatt()], f = FUNDE[k]; if (!f || drin(k) || zeichnet || !S.karte.weg) return; const z = aufKarte(f.ko), r = Math.hypot(x, y), b = 90 - r / 10, l = Math.atan2(x, -y) * 180 / Math.PI;
  if (Math.hypot(x - z[0], y - z[1]) <= 34) return einzeichnen(k);
  const dl = ((f.ko[1] - l + 540) % 360) - 180, quer = Math.abs(dl) * Math.PI / 180 * (90 - f.ko[0]) * 10, n = (S.karte.fehl && S.karte.fehl.k === k ? S.karte.fehl.n : 0) + 1, T = [];
  if (Math.abs(f.ko[1]) < 175 && Math.abs(l) < 175 && Math.sign(f.ko[1]) !== Math.sign(l) && quer > 34) T.push(f.ko[1] > 0 ? '„O“ heißt Ost, also rechts von der Mittellinie.' : '„W“ heißt West, also links von der Mittellinie.'); else if (quer > 26) T.push(`Folge der Breite weiter ${dl > 0 ? 'im' : 'gegen den'} Uhrzeigersinn.`);
  if (Math.abs(b - f.ko[0]) > 2) T.push(b < f.ko[0] ? 'Geh näher an den Pol heran.' : 'Geh weiter vom Pol weg.');
  S.karte.fehl = { k, n, t: `<b>Das ist ${ortText([klemm(b, 48, 90), l])}.</b> ${T.join(' ') || 'Du bist schon sehr nah dran.'}` };
  $('#kreuz').innerHTML = `<path d="M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16" stroke="#A8352B" stroke-width="4" stroke-linecap="round"/>`; buchSeite(0); sichern();
}
document.addEventListener('pointermove', (e) => { if (zug) ziehe(e); if (e.pointerType === 'mouse') { maus = e; folge(e); } });
document.documentElement.addEventListener('pointerleave', () => { maus = null; folge(null); });
document.addEventListener('click', (e) => { if (e.target.id === 'flaeche') tippe(...stelle(e)); });
{ let x0 = null, y0 = 0, gezogen = 0;
  document.addEventListener('pointerdown', (e) => { gezogen = 0; const t = e.target.closest ? e.target : document.body; zug = t.closest('#bw') && !schlaegt ? { y: e.clientY } : null; x0 = e.pointerType !== 'mouse' && t.closest('#seiten') ? e.clientX : null; y0 = e.clientY; });
  document.addEventListener('pointerup', (e) => { if (zug && zug.los) gezogen = 1; lasseLos(); if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 50 && Math.abs(d) > Math.abs(e.clientY - y0) * 1.5) blaettere(blatt() + (d < 0 ? 1 : -1)); });
  document.addEventListener('pointercancel', () => { x0 = null; lasseLos(); });
  document.addEventListener('click', (e) => { if (gezogen) { gezogen = 0; e.stopPropagation(); e.preventDefault(); } }, true); }
addEventListener('resize', () => { tischmass(); ruhehand(); });
Object.assign(A, {
  nordweg() { schiebeNord(); if (blatt() === 0) blaettere(1); else buchSeite(0); }, blaettern(w) { blaettere(blatt() + +w); }, blatt(w) { blaettere(+w); }, naechste() { const k = KUESTEN.find((x) => !drin(x)); blaettere(k ? KUESTEN.indexOf(k) + 2 : BLAETTER.length - 1); },
  selbst() { einzeichnen(BLAETTER[blatt()]); }, restzeichnen() { if (!zeichnet) restZeichnen(); }, heute() { S.karte.heute = !S.karte.heute; $('#heute').classList.toggle('da', S.karte.heute); buchSeite(0); sichern(); }
});
/* Dieselbe Karte zum Nachsehen im Buch */
const festeKarte = () => `<div class="altpult nachsehen"><svg class="tisch" viewBox="-330 -330 660 660" role="img" aria-label="Deine Karte des Südpolargebiets, ${KUESTEN.filter(drin).length} von 9 Küsten eingezeichnet"><defs><clipPath id="rand"><circle r="299"/></clipPath></defs>${suedBlatt(1).sued.replace(/ data-a="blatt:\d+" role="button" tabindex="0"/g, '')}</svg></div>`;
return { bild() { lauf++; tischbild(); }, festeKarte, FUNDE, KUESTEN, SICHER, ortText, drin, blatt, BLAETTER, aufKarte, ruht: () => !zeichnet && !schlaegt };
})();
