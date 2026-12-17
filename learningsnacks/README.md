# Learningsnacks

Kurze Lerneinheiten von etwa 10 bis 20 Minuten, geschnitten aus den Anwendungen des Erdlabors.
Einstieg: `index.html` (Übersicht aller Snacks).

## Aufbau eines Snacks

Jeder Snack ist eine **eigenständige HTML-Datei** (`<anwendung>/NN-titel.html`). Sie enthält den vollständigen Code, die Daten und das
Comic-Design der Originalanwendung. Sichtbar sind nur die Phasen (oder Teile von Phasen) des Snacks. Dazu kommen:

- eine **Snack-Leiste** unter dem Kopf: Nummer, Dauer, Titel, Lernziel, Fortschrittspunkte zu allen Snacks der Anwendung,
- ein **Abschlusskasten** mit Weiter-Knopf zum nächsten Snack und Link zur Übersicht,
- ein eigener Tipp von Prof. Geo, wenn der Snack nur einen Teil einer Phase zeigt.

Die Funktionen der Anwendung (Wirkungsgefüge, Simulationen, Karten, Präsentationsmodus, Bericht) sind unverändert.
Phasen außerhalb des Snacks sind gesperrt; ein Sprung dorthin führt zurück zur Startphase des Snacks.

**Eingaben** werden wie in der Originalanwendung im `localStorage` gespeichert, mit demselben Schlüssel. Daher teilen sich alle Snacks einer
Anwendung (und die Originalanwendung selbst) ihren Stand, solange sie im selben Browser und unter derselben Adresse laufen (GitHub Pages).
Der Forschungsbericht am Ende führt alles zusammen.

## Dauer

Die Minuten stammen aus dem Unterrichtsablauf der Begleithefte (Doppelstunde und Erweiterung) und sind auf Phasen oder Teile von Phasen
verteilt. Sie gelten für Arbeit zu zweit oder in der Gruppe. Bei Gruppenpuzzles (Materialarchive, Forschungsfelder) steht ein Hinweis, wie man
allein verkürzt.

Für die Kaffee-Spur gibt es im Begleitheft keinen Unterrichtsablauf mit Minuten; dort sind die Zeiten **Schätzwerte**. Bei der Klimasimulation stammen sie aus den Zeitangaben des Begleithefts (Mystery 25 bis 35 Minuten, Spiel 35 bis 45 Minuten).

## Neu bauen

Die Planung aller Snacks steht in `_werkzeug/snacks.json` (je Snack: Titel, Minuten, Lernziel, Phasen und Teile, optional Tipp und Hinweis).
Die Dateien erzeugt `_werkzeug/bauen.py` (nur Python 3, keine Pakete):

```
python3 learningsnacks/_werkzeug/bauen.py              # alle Anwendungen und die Übersicht
python3 learningsnacks/_werkzeug/bauen.py hitzestadt   # nur eine Anwendung
```

Nach jeder Änderung an einer Originalanwendung die Snacks dieser Anwendung neu bauen.

Phasen-Angaben in `snacks.json`:

- `{"id": "karten"}`: die ganze Phase `v-karten`,
- `{"id": "start", "parts": [0, 2]}`: nur bestimmte Abschnitte der Phase. Abschnitte beginnen bei jeder Überschrift der Ebene 3 (Abschnitt 0 steht vor der ersten),
- `{"id": "urteil", "children": [0, 1, 2]}`: nur bestimmte direkte Kindelemente der Phase.

- `"abschnitte": ["#regal", ".tally"]` (am Snack, nicht an der Phase): für Seiten ohne Phasen-Router (Kaffee-Spur). Es bleiben nur die Teile der Seite sichtbar, die zu einem der CSS-Selektoren passen.
- `"views": []` und `"quelle": "ordner/datei.html"`: Snack ohne Phasen, aus einer anderen Datei der Anwendung (Klimasimulation).

Die Klimasimulation speichert den Spielstand des Kontrollraums nicht. Deshalb gibt es dort statt einer Aufteilung zwei in sich geschlossene Spielvarianten (Kurzspiel bis 2050, ganzes Spiel bis 2075). Das Mystery speichert sein Gefüge und ist auf zwei Snacks verteilt.

Phasen, die in zwei Snacks vorkommen (zum Beispiel Planen in Stufen), zeigen in beiden dasselbe; der Hinweistext sagt, welcher Teil dran ist.

## Hinweis zur Dateigröße

Weil jeder Snack eigenständig ist, enthält er den ganzen Code seiner Anwendung (rund 170 bis 600 KB). Das ist gewollt: Jeder Snack lässt sich einzeln
weitergeben, ablegen oder in eine Lernplattform einbinden.
