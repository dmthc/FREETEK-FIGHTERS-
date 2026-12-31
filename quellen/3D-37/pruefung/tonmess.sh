#!/bin/bash
# tonmess.sh <name> <held> <land> "<ablauf>" <sekunden>   (VOR/TAKT aus der Umgebung): neu, Musik, alt einzeln rechnen und vergleichen
cd /tmp/ftf/work;A=../s37/ton/$1
(NUR=neu timeout 115 node kampfton38.js ${A}_neu "$2" "$3" "$4" "$5" > ${A}_neu.txt 2>&1 & NUR=mus timeout 115 node kampfton38.js ${A}_mus "$2" "$3" "$4" "$5" > ${A}_mus.txt 2>&1 & NUR=alt timeout 115 node kampfton38.js ${A}_alt "$2" "$3" "$4" "$5" > ${A}_alt.txt 2>&1 & wait)
grep -h "Dauer\|Fehler\|ABBRUCH\|err" ${A}_neu.txt ${A}_mus.txt ${A}_alt.txt | cut -c1-420
cd ../tts; venv/bin/python -I werk/einsatz.py ../s37/ton/$1_neu ../s37/ton/$1_mus.wav ../s37/ton/$1_alt.wav 2>&1 | grep -v Warn
