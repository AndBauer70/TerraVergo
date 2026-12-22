# Volle Netze

Rollenspiel für Erdkunde Jahrgang 7 bis 10 (KC Niedersachsen Gymnasium: KT 5 „Zukunftsraum Weltmeere“; LehrplanPLUS Bayern: Geo 7 LB 6; Bildungsplan Hamburg: 3.2 „Geosphären“, Studienstufe V 5). Teil von **Terra Vergo**.

**Auftrag an die Klasse:** Macht eure Crew zum erfolgreichsten Fischereibetrieb im Hafen!
**Leitfrage (erst in der Auswertung):** Warum fischen Crews ein Meer leer, obwohl das keine von ihnen will?

Eine Crew spielt allein gegen ein bis fünf Computer-Crews, oder zwei Tablets spielen gegeneinander (jedes Tablet ist eine Crew, Computer-Crews können mitfischen). Die Crews kaufen Boote, verteilen sie auf Hochsee, Küste und Hafen und ziehen Jahr für Jahr Bilanz. Der Fischbestand bleibt bis zur Auswertung verborgen. Die Einführung verrät bewusst nichts über Überfischung oder Nachhaltigkeit.

| Phase | Inhalt |
|---|---|
| 0 Start | Auftrag, Ziel Vermögen, Regeln in vier Comic-Bildern, Strategie notieren |
| 1 Spielart | „Allein“ gegen 1 bis 5 Computer-Crews oder „Zu zweit“ mit zwei Tablets (0 bis 4 Computer-Crews), Crew-Name, 6 bis 15 Fangjahre |
| 2 Auf See | Spielbrett mit verborgenem Bestand, Hafentafel (Fang je Boot), eigene Crew-Karte mit + und −, Werft, Übersicht der anderen Crews (Boote, Kasse), Fangbericht mit Schlagzeilen; Spielleitung mit Bestandsanzeige, Fangquote, Jahr zurücknehmen, Spielende |
| 3 Auswertung | Bestand und Flotte im Diagramm, Fang je Boot, Rangliste und Gesamtvermögen, Begriff Allmende, Wirkungsgefüge mit verstärkendem Kreislauf |
| 4 Nachdenken | fünf Aufgaben mit Operatoren (AFB I–III), Transfer auf das Klima, Grenzen des Modells |
| Ergebnis | Bericht zum Kopieren und Drucken |

**Computer-Crews:** Sie entscheiden nach offengelegten Regeln. Boote gehen dorthin, wo ein Boot im letzten Jahr am meisten Gewinn brachte (anteilig nach Gewinn, verlustreiche Fanggebiete werden gemieden). „Mutige“ Crews kaufen bis zu zwei Boote im Jahr, solange ein Boot mehr als 60 Taler Gewinn bringt; „vorsichtige“ kaufen ein Boot nur bei mehr als 150 Taler Gewinn je Boot und 1.000 Talern in der Kasse; „Nachahmer“ kaufen, solange ihre Flotte nicht größer ist als der Durchschnitt. Bei Schulden verkaufen sie Hafenboote. So wachsen die Flotten wie in einer typischen Klasse, und der Bestand bricht bei 10 Fangjahren meist zwischen dem 6. und 9. Jahr ein.

**Zu zweit mit zwei Tablets:** Tablet 1 wählt „Zu zweit“ und eröffnet das Spiel; es rechnet und speichert den Spielstand. Tablet 2 tippt auf der Startseite auf „Einem Spiel beitreten“ (`#crew`). Gekoppelt wird einmal mit zwei QR-Codes (Code von Tablet 1 scannen, Antwort-Code zurückscannen; ersatzweise als Text). Danach verbinden sich die Tablets direkt über WebRTC im selben WLAN: kein Server, kein STUN- oder Relay-Dienst, keine externen Anfragen. Ausgefahren wird automatisch, sobald beide Crews „Fertig“ getippt haben. Übertragen werden nur Spielzahlen und Crew-Namen; die Kamera liest nur QR-Codes. Voraussetzungen: beide Tablets im selben WLAN ohne „Client-Isolation“, Kamerazugriff (nur über https, also GitHub Pages). Bricht die Verbindung ab, zeigt Tablet 1 einen neuen QR-Code; alternativ übernimmt eine Computer-Crew.

**Modell:** eigene Modellannahmen (logistisches Wachstum, Fang je Boot sinkt erst unter 40 % des Höchstbestands, kaum Nachwuchs unter 15 %, Bauzeit ein Jahr, Wetter ±15 %). Alle Werte sind in der Anwendung unter „Spielleitung“ und im Begleitheft offengelegt; es sind keine Messwerte.

**Material für Lehrkräfte** (nur über den Bereich für Lehrkräfte verlinkt, nicht in der Anwendung): Begleitheft, verschlüsselt unter `lehrkraefte/volle-netze/`, Original in `_lehrkraefte-originale/volle-netze/`.

## Spielidee und Urheberrecht

Eigenständiges Spiel. Übernommen ist nur die allgemeine Spielidee einer Fischerei-Simulation, wie sie durch *Fish Banks, Ltd.* (Dennis L. Meadows, University of New Hampshire) und *Fishbanks: A Renewable Resource Management Simulation* (Meadows, Sterman und King, MIT Sloan) bekannt wurde. Name, Texte, Grafiken, Regeln im Einzelnen, Code und Modellwerte sind eigene Entwicklungen; keine Verbindung zu den genannten Urhebern, zur University of New Hampshire, zum MIT oder zu Forio. Alle Grafiken sind eigene SVG-Zeichnungen.

## Quellen

Meadows, Fiddaman & Shannon (1986/1993): Fish Banks, Ltd.; Meadows, Sterman & King: Fishbanks (MIT Sloan Teaching Resources Library); Hardin (1968): The tragedy of the commons; Ostrom (1990): Governing the commons. Im Begleitheft zusätzlich FAO (2026): The State of World Fisheries and Aquaculture 2026.

Schriften Bangers und Lexend eingebettet (SIL Open Font License, siehe `LICENSE-SCHRIFTEN.txt`). Eingebettete Bibliotheken: jsQR 1.4.0 (Apache License 2.0) und QR Code Generator for JavaScript 2.0.4 (MIT), siehe `LICENSE-BIBLIOTHEKEN.txt`. Keine externen Ressourcen, keine Cookies; Spielstand und Eingaben nur im `localStorage` des Browsers (Schlüssel `volle-netze-v1`).

Dateien: `index.html`, `README.md`, `LICENSE-SCHRIFTEN.txt`, `LICENSE-BIBLIOTHEKEN.txt`. © 2026 Andreas Bauer, technische Umsetzung mit Unterstützung von Claude (Anthropic).
