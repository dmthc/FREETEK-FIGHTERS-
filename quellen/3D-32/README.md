# Quellen zu Stand 3D-32 (in Arbeit)

Hier liegen die Bausteine, aus denen Stand 3D-32 entsteht. Zum Spielen braucht man sie nicht – das fertige Spiel ist eine einzelne HTML-Datei
(siehe Ordner `backup/`).

- `patches/` – die neuen Spielteile (`p32a.js` … ). `build32.py` hängt sie an Stand 3D-31 an und fügt die Figuren-Daten ein.
- `figuren/` – die Werkstatt für die neuen 3D-Figuren (Blender als Python-Modul). `mk.sh <figur> <Texturgröße>` baut eine Figur.

Grundlage der Körper ist das Grundmodell von MakeHuman mit seinen Formzielen (Lizenz CC0, bezogen über das Python-Paket `anny`).
Köpfe, Haare, Kleidung, Ausrüstung, Texturen und Skelett sind selbst gebaut.

Pfade: In den Skripten steht `/tmp/ftf` als Arbeitsordner, bei Bedarf anpassen.
