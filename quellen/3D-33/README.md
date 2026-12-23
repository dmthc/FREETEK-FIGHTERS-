# Quellen zu Stand 3D-33

Hier liegen die Bausteine, aus denen Stand 3D-33 entstanden ist. Zum Spielen braucht man sie nicht: Das fertige Spiel ist eine einzelne
HTML-Datei (siehe Ordner `backup/`).

- `patches/` – die neuen Spielteile (`p32a.js` bis `p32z.js` für 3D-32, `p33.js` für 3D-33). `build32.py` hängt sie an Stand 3D-31 (`new31.html`) an, fügt die Figuren-Daten
  ein und schreibt zwei Fassungen: `new32.html` (alles in einer Datei) und `pub/` (Artefakt: `index.html` plus `fig/NAME.json` je Figur).
  Was in welchem Teil steckt, steht in `cm32.txt` und im Kopf des Spiel-Scripts.
- `patches/tr32/` – Übersetzungen (Deutsch, Englisch, Polnisch, Französisch, Tschechisch, Niederländisch, Italienisch), `mk32z.py` macht daraus `p32z.js`.
- `figuren/` – die Werkstatt für die neuen 3D-Figuren (Blender als Python-Modul). `mk.sh <figur> <Texturgröße>` baut eine Figur,
  `allbld.sh` alle vierzehn. Geänderte Körper brauchen vorher einen neuen Lauf der Kleidungs-Simulation (`run.sh <figur> shirt pants`).
  Die Gesichter der Crew stehen in `gesicht.py` (Form, Haut, Augen) und `gesicht_det.py` (Formwerte).

Grundlage der Körper ist das Grundmodell von MakeHuman mit seinen Formzielen (Lizenz CC0, bezogen über das Python-Paket `anny`).
Köpfe, Haare, Kleidung, Ausrüstung, Texturen und Skelett sind selbst gebaut.

Pfade: In den Skripten steht `/tmp/ftf` als Arbeitsordner, bei Bedarf anpassen.

Nie ändern: `SV32_D` und `sv32Pack` in `p32e.js`. Sonst lassen sich alte Spielstand-Codes nicht mehr laden.
