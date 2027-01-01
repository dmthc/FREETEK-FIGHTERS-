# Quellen zu Stand 3D-37

Hier liegen die Bausteine, aus denen Stand 3D-37 entsteht. Zum Spielen braucht man sie nicht: Das fertige Spiel ist eine einzelne
HTML-Datei (siehe Ordner `backup/`).

- `patches/` – die neuen Spielteile (`p32a.js` bis `p32z.js` für 3D-32, `p33.js` für die Sonnenbrillen, `p34.js` für die Porträts im Startbild). `build32.py` hängt sie an Stand 3D-31 (`new31.html`) an, fügt die Figuren-Daten
  ein und schreibt zwei Fassungen: `new32.html` (alles in einer Datei, mit Geräuschen und deutschen Stimmen) und `pub/` (Artefakt: `index.html`
  plus `fig/NAME.json` je Figur und `ton/…json` mit Geräuschen und Stimmen in sieben Sprachen).
  Was in welchem Teil steckt, steht in `cm32.txt` und im Kopf des Spiel-Scripts.
- `patches/tr32/` – Übersetzungen (Deutsch, Englisch, Polnisch, Französisch, Tschechisch, Niederländisch, Italienisch), `mk32z.py` macht daraus `p32z.js`.
- `figuren/` – die Werkstatt für die neuen 3D-Figuren (Blender als Python-Modul). `mk.sh <figur> <Texturgröße>` baut eine Figur,
  `allbld.sh` alle vierzehn, `bau.sh <Texturgröße> <figuren…>` mehrere gleichzeitig (die sieben Crew-Figuren sind mit 1536 gebaut, der Rest mit 1024). Geänderte Körper brauchen vorher einen neuen Lauf der Kleidungs-Simulation (`run.sh <figur> shirt pants`).
  Die Gesichter der Crew: `kopfform.npz` (Kopfform je Person als Versatz zum Grundkopf), `gesicht_neu.py` (Falten, Brauen, Bart, Haut),
  `maler.py` (Mal-Werkzeuge), `haar.py` und `frisur.py` (Strähnen und Frisuren), `kopfuv.py`/`kopfuv.npz` (mehr Bildpunkte fürs Gesicht).
  `gesicht.py` und `gesicht_det.py` enthalten ältere Werte, davon nutzt nur noch `c_jess.py` einen Hautton.
  Alles ist gemalt oder berechnet. Fotos, Ausschnitte daraus oder Messpunkte liegen nicht in diesem Repo.

Grundlage der Körper ist das Grundmodell von MakeHuman mit seinen Formzielen (Lizenz CC0, bezogen über das Python-Paket `anny`).
Köpfe, Haare, Kleidung, Ausrüstung, Texturen und Skelett sind selbst gebaut.

Pfade: In den Skripten steht `/tmp/ftf` als Arbeitsordner, bei Bedarf anpassen.

Nie ändern: `SV32_D` und `sv32Pack` in `p32e.js`. Sonst lassen sich alte Spielstand-Codes nicht mehr laden.

## Zwischensequenzen (neu in Stand 3D-35)

- `patches/p35a.js` bis `p35f.js`: Bewegungsdaten, Körper-Rig, Bühne und Darsteller, Ablauf, Schauplätze, Regie je Textzeile
- `bewegung/`: Skripte, mit denen die Bewegungsausschnitte ausgewählt und verkleinert wurden
- Grundlage der Bewegungen: CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), gefördert durch NSF EIA-0196217

## Zwischensequenzen, zweiter Ausbau (Stand 3D-36)

- `patches/p36a.js` bis `p36h.js`: Handformen, Gesichter und Mund, Leben im Körper und Schrittmotor, Ton, Bühnenbild, neue Regie je Textzeile
- `patches/p36i.js` bis `p36k.js`: schwingende Haare und Kleidung, Vorbau der Kulissen vor der Szene, Reaktionen der Mitspieler; `p36z.js`: Hilfe-Text
- `stimmen/`: Werkstatt für Stimmen und Geräusche, `ton/ger.json` (Geräusche) und `ton/st_<sprache>.json` (gesprochene Sätze)
- `pruefung/`: Prüfwerkzeuge (Trockenlauf, Standbilder, Bewegungsprüfer, Tonprüfer, Filme)
- Stimmen: mit dem Sprachmodell Supertonic 3 von Supertone am Rechner erzeugt (Code MIT, Modell OpenRAIL-M). Die Stimmen sind frei
  zusammengestellt und ahmen keine echte Person nach.
- Geräusche: CC0, von Kenney, OpenGameArt und Freesound (Freesound-Teil über das Paket `game-sound-effects`, Code MIT)

## Spiel und Figuren neu in Bewegung (Stand 3D-37)

- `patches/p37a.js` bis `p37d.js`: Bewegungsdaten und Bewegungen der Helden, Bullen, Raver und Gäste (gleiche Grundlage wie oben: mocap.cs.cmu.edu)
- `patches/p37e.js` bis `p37g.js`: Spielwelt, volle Handybreite und Kamera, Tek-Gelände
- `patches/p37h.js` bis `p37j.js`: Endgegner und Fahrzeuge als 3D-Modelle, Feuer, Rauch, Funken, Geschosse
- `patches/p37k.js`, `p37x.js`, `p37yc.js`: Anzeige, Karten, Feinschliff
- `patches/p37l.js`, `p37o.js`, `p37q.js` bis `p37s.js`: Minispiele und Griff-Kampf in der echten 3D-Welt; `p37ye.js`: Ankunft auf dem Tek
- `patches/p37t.js`, `p37td.js` und `tiere/`: Hunde und Pferde, selbst modelliert
- `patches/p37v.js`: Startbild und Garderobe; `p37w.js`: Ton im Kampf (`ton/kmp.json`, `ton/rf1.json` bis `rf6.json`); `p37yb.js`: Vollbild beim ersten Tippen
- `patches/p37z.js`: Hilfe-Text und Übersetzungen
- Rufe und Schreie im Kampf: künstlich erzeugt wie die Stimmen, sie ahmen keine echte Person nach. Geräusche: CC0 wie oben
