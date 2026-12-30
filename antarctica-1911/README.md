# Antarctica 1911

Eigenständige zweite Fassung von Antarctica im Stil eines farbigen Plakats um 1910. Die erste Fassung im Ordner `antarctica/` ist unverändert.

- **Starten:** `index.html` im Browser öffnen. Alles steckt in dieser einen Datei, es wird nichts aus dem Internet geladen.
- **Spielstand:** nur im Browser (`localStorage`, Schlüssel `antarctica-1911`).
- **Ändern:** Quelltexte in `quellen/src/`, danach `python3 quellen/bau.py`. Das schreibt `index.html` neu.
- **Annahmen, Belege und Klangnachweise:** im Spiel unter „?“.

| Datei | Inhalt |
|---|---|
| `regeln.js` | Vorrat, Depots, Etappen, alle Spielwerte |
| `fahrt.js` | Schlittenfahrt: Huckel, Spalten, Wind, Kompass |
| `eis.js` | Fram im Packeis |
| `lager.js` | Framheim, Robbenjagd, Fischfang |
| `szenen.js` | Vortrag, Zelt, Pol, Sextant, Porträts |
| `klang.js` | Wind, Hunde, Kufen, Musik |
| `planung.js` | Fünf Planungsgespräche, Laderaum, Folgen der Planung |
| `bilder.js` | Arbeitszimmer und gezeichnete Pläne |
| `pult.js`, `pult.css` | Schreibtisch aus der ersten Fassung: Karte, Feder, Notizbuch |
| `notizbuch.js` | Schritt am Schreibtisch, Notizen zum Nachlesen |
| `gespraech.js` | Gesprächsszene: sprechende Figur, Fragen, Antworten |
| `schritte.js` | Alle Stationen der Reise als Gespräche |
| `sextant.js` | Breitengrad mit dem Sextanten: Schätzung, Messung, Rechenzettel, Skizze |
| `ablauf.js` | Titel, Vortrag, Fahrten, Eingabe, Karte, Hilfe |

Hunde, Wind und Kufen: Aufnahmen von freesound.org (CC0) über ESC-50. Schriften: SIL Open Font License, siehe `LICENSE-SCHRIFTEN.txt`.
