#!/usr/bin/env python3
"""Learningsnacks für das Erdlabor bauen.

Aus jeder Anwendung (z. B. hitzestadt/index.html) entstehen mehrere Snacks mit je etwa 15 Minuten.
Jeder Snack ist eine eigenständige HTML-Datei: derselbe Code, dieselben Daten und dasselbe Comic-Design
wie in der Anwendung, aber es sind nur die Phasen (oder Teile von Phasen) des Snacks sichtbar.
Dazu kommen eine Snack-Leiste (Lernziel, Dauer, Fortschritt) und ein Weiter-Knopf.

Aufruf (im Repository-Hauptordner oder irgendwo):
    python3 learningsnacks/_werkzeug/bauen.py            # alle Anwendungen
    python3 learningsnacks/_werkzeug/bauen.py hitzestadt # nur eine Anwendung

Die Planung aller Snacks steht in snacks.json (Anwendung, Phasen, Teile, Lernziel, Dauer).
"""
import json, re, sys, os, html

HIER = os.path.dirname(os.path.abspath(__file__))
WURZEL = os.path.abspath(os.path.join(HIER, '..', '..'))          # Repository-Hauptordner
if len(os.environ.get('SNACK_WURZEL', '')) > 0:
    WURZEL = os.environ['SNACK_WURZEL']
ZIEL = os.environ.get('SNACK_ZIEL') or os.path.join(WURZEL, 'learningsnacks')

CSS = r"""
/* ===== Learningsnack · Zusatz zum gemeinsamen Comic-Design ===== */
.snack-off{display:none!important}
.snackbar{display:grid;gap:10px;background:#FFFDF6}
.snackbar .sb-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.snackbar .sb-badge{font-family:var(--f-comic);font-size:1.2rem;letter-spacing:.05em;line-height:1.1;background:var(--logo);color:#fff;border:2.5px solid var(--ink);border-radius:999px;padding:2px 14px;box-shadow:2px 2px 0 var(--ink)}
.snackbar .sb-time{font-weight:800;font-size:.85rem;background:var(--narr);border:2.5px solid var(--ink);border-radius:999px;padding:2px 12px;box-shadow:2px 2px 0 var(--ink)}
.snackbar .sb-app{margin-left:auto;font-size:.8rem;color:var(--muted);font-weight:700}
.snackbar h2.sb-title{font-family:var(--f-comic);font-weight:400;letter-spacing:.04em;line-height:1;font-size:1.9rem;margin:0}
.snackbar .sb-goal{max-width:78ch}
.snackbar .sb-goal b{font-family:var(--f-comic);font-weight:400;letter-spacing:.05em;font-size:1.05rem;color:var(--logo)}
.snackbar .sb-note{font-size:.82rem;color:var(--muted);max-width:78ch}
.sb-dots{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0}
.sb-dots a,.sb-dots span{display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 6px;border:2.5px solid var(--ink);border-radius:999px;background:var(--paper);color:var(--ink);font-weight:800;font-size:.8rem;text-decoration:none;box-shadow:2px 2px 0 var(--ink)}
.sb-dots a:hover{background:var(--narr)}
.sb-dots .cur{background:var(--action)}
.snack-end{display:grid;gap:10px;background:#FFFDF6;text-align:left}
.snack-end h2{font-family:var(--f-comic);font-weight:400;letter-spacing:.04em;line-height:1;font-size:1.6rem;margin:0}
.snack-end .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.snack-end .btn{display:inline-block;text-decoration:none}
.snack-end .btn.primary{background:var(--action)}
.snack-hide-cn .cn{display:none}
.snack-first{border-top:0!important;padding-top:0!important;margin-top:0!important}
@media print{.snackbar,.snack-end{display:none!important}}
"""

JS = r"""
(function(){
"use strict";
const SN = window.SNACK;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const allowed = SN.views.map(v => v.id);
const hasViews = allowed.length > 0;
document.body.classList.add('snack-hide-cn');

/* 1 Teile von Phasen ein- und ausblenden */
function groupsOf(sec){
  const groups = []; let cur = null;
  Array.from(sec.children).forEach(k => {
    const isH = /^H[23]$/.test(k.tagName);
    if (!cur || (isH && k.tagName === 'H3')) { cur = []; groups.push(cur); }
    cur.push(k);
  });
  return groups;
}
/* 0 Seiten ohne Phasen: nur die genannten Abschnitte der Seite zeigen */
if (SN.abschnitte) {
  const wrap = $('.wrap') || $('main') || document.body;
  const ids = [];
  Array.from(wrap.children).forEach(k => {
    if (k.matches('header, nav, footer, .snackbar, .snack-end, script, style')) return;
    if (SN.abschnitte.some(sel => k.matches(sel))) { if (k.id) ids.push(k.id); } else k.classList.add('snack-off');
  });
  $$('nav a[href^="#"]').forEach(a => { if (!ids.includes((a.getAttribute('href') || '').slice(1))) a.hidden = true; });
  const nv = $('nav.chap'); if (nv && $$('a', nv).filter(a => !a.hidden).length < 2) nv.hidden = true;
}

SN.views.forEach(v => {
  const sec = $('#v-' + v.id);
  if (!sec) return;
  if (v.parts) {
    groupsOf(sec).forEach((g, i) => { if (!v.parts.includes(i)) g.forEach(k => k.classList.add('snack-off')); });
  }
  if (v.children) {
    Array.from(sec.children).forEach((k, i) => { if (!v.children.includes(i)) k.classList.add('snack-off'); });
  }
  const first = Array.from(sec.children).find(k => !k.classList.contains('snack-off'));
  if (first && first.tagName === 'H3') first.classList.add('snack-first');
});

/* 2 Navigation: nur die Phasen dieses Snacks */
const nav = $('#navList');
if (nav && hasViews) {
  $$('a', nav).forEach(a => { if (!allowed.includes(a.dataset.view)) a.hidden = true; });
  if (allowed.length < 2) nav.hidden = true;
}

/* 3 Verweise auf Phasen außerhalb des Snacks ausblenden (Kopf, Weiter-Knöpfe) */
function viewOf(a){ const h = (a.getAttribute('href') || ''); return h.startsWith('#') ? h.slice(1) : null; }
if (hasViews) $$('main a[href^="#"], .hbtns a[href^="#"]').forEach(a => {
  const v = viewOf(a);
  if (v && !allowed.includes(v) && document.getElementById('v-' + v)) {
    const box = a.closest('.next');
    (box || a).classList.add('snack-off');
  }
});
$$('.sitefoot a[href^="#"]').forEach(a => { const v = viewOf(a); if (v && !allowed.includes(v)) a.classList.add('snack-off'); });

/* 3b Zeitangaben der Gesamtanwendung im Kopf entfernen (der Snack nennt seine eigene Dauer) */
$$('.hero .tagline').forEach(t => {
  [/,\s*eine Doppelstunde, erweiterbar/, /,\s*etwa 90 Minuten/, /,\s*Doppelstunde, erweiterbar auf drei bis vier Stunden/,
   /,\s*zwei bis drei Stunden mit Unterrichtsgang/, /\s*Etwa 45 bis 90 Minuten, alle Teile einzeln nutzbar\./].forEach(re => { t.innerHTML = t.innerHTML.replace(re, ''); });
});

/* 4 Snack-Leiste unter dem Kopf */
const link = f => f;
const dots = SN.all.map((s, i) => i === SN.n - 1
  ? `<li><span class="cur" aria-current="page" title="${esc(s.title)}">${i + 1}</span></li>`
  : `<li><a href="${link(s.file)}" title="${esc(s.title)} (ca. ${s.min} Min.)" aria-label="Snack ${i + 1}: ${esc(s.title)}">${i + 1}</a></li>`).join('');
const bar = document.createElement('aside');
bar.className = 'box snackbar'; bar.setAttribute('aria-label', 'Learningsnack');
bar.innerHTML = `
  <div class="sb-top"><span class="sb-badge">Learningsnack ${SN.n} von ${SN.total}</span><span class="sb-time">⏱ ca. ${SN.min} Minuten</span><span class="sb-app">${esc(SN.appTitle)}</span></div>
  <h2 class="sb-title">${esc(SN.title)}</h2>
  <p class="sb-goal"><b>Ziel:</b> ${esc(SN.goal)}</p>
  ${SN.hinweis ? `<p class="sb-note">${esc(SN.hinweis)}</p>` : ''}
  <ol class="sb-dots" aria-label="Alle Snacks dieser Anwendung">${dots}</ol>
  <p class="sb-note">${SN.n > 1 ? 'Ihr könnt hier direkt einsteigen. Eure Eingaben aus den Snacks davor bleiben in diesem Browser gespeichert.' : 'Eure Eingaben bleiben in diesem Browser gespeichert und führen die Snacks dieser Anwendung zusammen.'}</p>`;
const hero = $('.hero') || $('header');
if (hero) hero.after(bar); else document.body.prepend(bar);

/* 5 Abschluss: weiter zum nächsten Snack */
const end = document.createElement('section');
end.className = 'box snack-end'; end.setAttribute('aria-label', 'Snack abschließen');
const nx = SN.next, pv = SN.prev;
end.innerHTML = `<h2>✓ Snack ${SN.n} geschafft?</h2>
  <p class="lead">${esc(SN.abschluss || 'Haltet fest, was ihr herausgefunden habt. Eure Eingaben sind gespeichert.')}</p>
  <div class="row">
    ${pv ? `<a class="btn" href="${link(pv.file)}">← Snack ${SN.n - 1}: ${esc(pv.title)}</a>` : ''}
    ${nx ? `<a class="btn primary" href="${link(nx.file)}">Weiter zu Snack ${SN.n + 1}: ${esc(nx.title)} →</a>` : '<span class="lead"><b>Das war der letzte Snack dieser Anwendung.</b></span>'}
    <a class="btn" href="${SN.uebersicht}">Alle Learningsnacks</a>
  </div>`;
const main = $('main'), foot = $('footer.sitefoot');
if (main && hasViews) main.after(end); else if (foot) foot.before(end); else document.body.append(end);

/* 6 Prof. Geo: eigener Tipp, falls der Snack nur einen Teil einer Phase zeigt */
function tip(){
  if (!SN.tip) return;
  const b = $('#tip'); if (b) b.innerHTML = '<b class="who">Prof. Geo</b>' + esc(SN.tip);
}
tip();

/* 7 Nur Phasen dieses Snacks zulassen */
function enforce(){
  if (!hasViews) { tip(); return; }
  const h = (location.hash || '').replace('#', '');
  if (!allowed.includes(h)) { history.replaceState(null, '', '#' + allowed[0]); window.dispatchEvent(new HashChangeEvent('hashchange')); }
  tip();
}
window.addEventListener('hashchange', enforce);
enforce();
})();
"""

def lese(pfad):
    with open(pfad, encoding='utf8') as f:
        return f.read()

def schreibe(pfad, text):
    os.makedirs(os.path.dirname(pfad), exist_ok=True)
    with open(pfad, 'w', encoding='utf8', newline='\n') as f:
        f.write(text)

def baue_snack(app, sn, quelle, i, alle):
    n = i + 1
    prev = alle[i-1] if i > 0 else None
    nxt = alle[i+1] if i + 1 < len(alle) else None
    cfg = {
        'app': app['id'], 'appTitle': app['titel'], 'n': n, 'total': len(alle),
        'title': sn['titel'], 'min': sn['min'], 'goal': sn['ziel'],
        'views': sn['views'], 'abschnitte': sn.get('abschnitte'), 'tip': sn.get('tip'), 'hinweis': sn.get('hinweis'), 'abschluss': sn.get('abschluss'),
        'all': [{'file': s['datei'], 'title': s['titel'], 'min': s['min']} for s in alle],
        'prev': {'file': prev['datei'], 'title': prev['titel']} if prev else None,
        'next': {'file': nxt['datei'], 'title': nxt['titel']} if nxt else None,
        'uebersicht': '../index.html#' + app['id'],
    }
    ansicht = [v['id'] for v in sn['views']]
    boot = ('<script>/* Learningsnack: Konfiguration und Startphase */\nwindow.SNACK = ' + json.dumps(cfg, ensure_ascii=False) + ';\n'
            '(function(){var v=(location.hash||"").replace("#","");var a=window.SNACK.views.map(function(x){return x.id});'
            'if(a.length&&a.indexOf(v)<0){history.replaceState(null,"","#"+a[0]);}})();</script>')
    h = quelle
    # Titel
    h, k = re.subn(r'<title>(.*?)</title>', lambda m: '<title>Snack %d von %d: %s · %s</title>' % (n, len(alle), html.escape(sn['titel'], quote=False), m.group(1)), h, count=1, flags=re.S)
    assert k == 1, 'Kein <title> in ' + app['id']
    # Pfade eine Ebene tiefer
    qdir = os.path.dirname(sn.get('quelle', app['quelle']))
    def umschreiben(m):
        u = m.group(1)
        if u.startswith('../'): return 'href="../' + u + '"'
        if re.match(r'^(#|[a-z]+:|/)', u): return m.group(0)
        return 'href="../../' + qdir + '/' + u + '"'
    h = re.sub(r'href="([^"]*)"', umschreiben, h)
    # Zusatz-CSS und Konfiguration
    assert '</head>' in h
    h = h.replace('</head>', '<style>' + CSS + '</style>\n' + boot + '\n</head>', 1)
    # Snack-Skript ganz am Ende
    j = h.rfind('</body>')
    assert j > 0
    h = h[:j] + '<script>/* Learningsnack: Snack-Leiste, Teile, Navigation */' + JS + '</script>\n' + h[j:]
    return h

INDEX_CSS = r"""
/* ===== Übersicht der Learningsnacks ===== */
:root{--logo:#0E9384}
.ovgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:18px;align-items:start}
.ovcard{display:grid;gap:8px;scroll-margin-top:12px}
.ovcard h2{font-family:var(--f-comic);font-weight:400;letter-spacing:.04em;line-height:1;font-size:1.6rem;margin:0}
.ovcard .meta{display:flex;flex-wrap:wrap;gap:6px}
.ovcard .chip{font-weight:800;font-size:.78rem;border:2.5px solid var(--ink);border-radius:999px;padding:1px 10px;background:var(--narr);box-shadow:2px 2px 0 var(--ink)}
.ovcard ol{margin:0;padding:0;list-style:none;display:grid;gap:6px}
.ovcard li a{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;text-decoration:none;color:var(--ink);border:2.5px solid var(--ink);border-radius:12px;padding:5px 10px 5px 5px;background:#fff;box-shadow:2px 2px 0 var(--ink);font-weight:600;font-size:.9rem}
.ovcard li a:hover{background:var(--narr)}
.ovcard li .n{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--logo);color:#fff;border:2px solid var(--ink);font-family:var(--f-comic);font-size:1rem}
.ovcard li .t{font-weight:800;font-size:.8rem;color:var(--muted);white-space:nowrap}
.ovhead{display:grid;gap:8px}
.ovhead h1{font-family:var(--f-comic);font-weight:400;letter-spacing:.03em;line-height:.95;font-size:clamp(2.2rem,5vw,3.4rem);color:var(--logo);-webkit-text-stroke:2px var(--ink);text-shadow:4px 4px 0 var(--ink);margin:0}
.ovstufe{font-family:var(--f-comic);font-weight:400;letter-spacing:.05em;font-size:1.5rem;margin:6px 0 0}
"""

def baue_index(spec):
    erste = lese(os.path.join(WURZEL, spec['apps'][0]['quelle']))
    blocks = re.findall(r'<style>(.*?)</style>', erste, re.S)
    reihenfolge = ['Klasse 5', 'Klasse 7', 'Klasse 7 bis 10', 'Klasse 8 bis 10', 'Klasse 10', 'Oberstufe']
    stufen = []
    for a in spec['apps']:
        if a['stufe'] not in stufen: stufen.append(a['stufe'])
    stufen.sort(key=lambda x: reihenfolge.index(x) if x in reihenfolge else 99)
    gesamt = sum(sn['min'] for a in spec['apps'] for sn in a['snacks'])
    anzahl = sum(len(a['snacks']) for a in spec['apps'])
    teile = []
    for st in stufen:
        karten = []
        for a in spec['apps']:
            if a['stufe'] != st: continue
            zeit = sum(sn['min'] for sn in a['snacks'])
            li = ''.join('<li><a href="%s/%s"><span class="n">%d</span><span>%s</span><span class="t">%d Min.</span></a></li>' % (a['id'], sn['datei'], i + 1, html.escape(sn['titel']), sn['min']) for i, sn in enumerate(a['snacks']))
            karten.append('<section class="box ovcard" id="%s"><h2>%s</h2><div class="meta"><span class="chip">%s</span><span class="chip">%d Snacks</span><span class="chip">zusammen etwa %d Min.</span></div><ol>%s</ol></section>' % (a['id'], html.escape(a['titel']), html.escape(a['stufe']), len(a['snacks']), zeit, li))
        teile.append('<h2 class="ovstufe">%s</h2><div class="ovgrid">%s</div>' % (html.escape(st), ''.join(karten)))
    intro = ('Die Anwendungen des Erdlabors in kleinen Einheiten: %d Snacks mit je etwa 10 bis 20 Minuten aus %d Anwendungen (zusammen rund %d Stunden). '
             'Jeder Snack hat ein Lernziel und läuft für sich allein. Wer mehrere Snacks einer Anwendung nacheinander macht, behält seine Eingaben, denn sie bleiben im Browser gespeichert.') % (anzahl, len(spec['apps']), round(gesamt / 60.0))
    return ('<!DOCTYPE html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        '<title>Learningsnacks · Prof. Geos Erdlabor</title>'
        '<meta name="description" content="Kurze Lerneinheiten von etwa 15 Minuten aus den Anwendungen des Erdlabors.">'
        '<style>' + blocks[0] + '</style><style>' + blocks[1] + '</style><style>' + INDEX_CSS + '</style></head><body>'
        '<div class="wrap"><header class="box ovhead"><h1>Learningsnacks</h1>'
        '<p class="lead">' + intro + '</p>'
        '<div class="hbtns"><a class="btn" href="../index.html">Zum Earth-Lab</a></div></header>'
        '<main>' + ''.join(teile) + '</main>'
        '<footer class="sitefoot">Terra Vergo · Learningsnacks · Idee und Konzept: Andreas Bauer · <a href="../klimasimulation/impressum.html">Impressum</a> · <a href="../index.html">Erdlabor</a></footer></div></body></html>')

def main():
    spec = json.loads(lese(os.path.join(HIER, 'snacks.json')))
    nur = sys.argv[1:]
    erzeugt = []
    for app in spec['apps']:
        for i, sn in enumerate(app['snacks']):
            sn['datei'] = '%02d-%s.html' % (i + 1, sn['id'])
    for app in spec['apps']:
        if nur and app['id'] not in nur:
            continue
        cache = {}
        for i, s in enumerate(app['snacks']):
            s['datei'] = '%02d-%s.html' % (i + 1, s['id'])
        for i, s in enumerate(app['snacks']):
            qp = s.get('quelle', app['quelle'])
            if qp not in cache: cache[qp] = lese(os.path.join(WURZEL, qp))
            h = baue_snack(app, s, cache[qp], i, app['snacks'])
            ziel = os.path.join(ZIEL, app['id'], s['datei'])
            schreibe(ziel, h)
            erzeugt.append(ziel)
    if not nur:
        schreibe(os.path.join(ZIEL, 'index.html'), baue_index(spec))
    print(len(erzeugt), 'Snacks erzeugt in', ZIEL)

if __name__ == '__main__':
    main()
