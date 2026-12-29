# Die zerrissene Karte – Kapitel 1: Die Insel Krakelei

**Prototyp.** Abenteuerspiel für Klasse 5 und 6: Erkunden von oben mit Werkzeugen, dazu humorvolle Dialoge und Rätsel. Figuren, Grafiken, Namen und Texte sind eigenständig.

**Leitfrage:** Wie findet man mit Kompass, Legende und Planquadraten einen Ort, den jemand nur „ungefähr“ beschreibt?

| Abschnitt | Methode | Was die Lernenden tun |
|---|---|---|
| 1 Kompass | Himmelsrichtungen | Oststrand über Sonnenaufgang und Schatten finden; im Nebelwald den Kompass einnorden und vier Richtungen gehen (Norden ist dort nicht mehr oben) |
| 2 Legende | Signaturen | Den Norden erkunden und fünf fehlende Kartenzeichen eintragen |
| 3 Planquadrate | Gitter, Lagebeziehung | Drei Kisten finden: direkte Angabe, Weg vom Brunnen aus, Spalte und Zeile aus zwei Signaturen; jede Grabung kostet Proviant |
| Finale | Lage beschreiben | Duell „Genau gegen Ungefähr“ mit Karte und Legende |
| Transfer | Atlas | Planquadrat, Lagebeschreibung und Signaturen im eigenen Atlas |

## Aufbau der Welt

80 × 40 Kacheln, aufgeteilt in 5 × 4 Bilder. **Jedes Bild ist genau ein Planquadrat (A1 bis E4).** Die Karte zeigt bewusst keine eigene Position.

Lösungen: Nebelwald Osten, Nordwesten, Süden, Nordosten · Zeichen: Ruine A1, Sumpf A2, Höhle D1, Leuchtturm E1, Windmühle D2 · Kisten: E2, A3, D4.

## Technik

- `index.html`: das ganze Spiel in einer Datei, Schriften eingebettet, keine externen Anfragen.
- Spielstand nur im `localStorage` (`zerrissene-karte-v1`).
- Bedienung: Tippen, gedrückt halten oder Pfeiltasten; Leertaste handeln, K Karte, G Graben, T Tipp; im Nebelwald Q und E für den Ring.
- `index.html#test` stellt für Prüfungen das Objekt `ZK` bereit.

Noch nicht eingebunden: Startseite, `assets/raumbeispiele.js`, Bereich für Lehrkräfte, Begleitheft.

© 2026 Andreas Bauer. Idee und Konzept. Technische Umsetzung mit Unterstützung von Claude (Anthropic).
