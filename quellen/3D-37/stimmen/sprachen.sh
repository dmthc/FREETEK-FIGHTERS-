#!/bin/bash
# sprachen.sh <lang…>: Aufnahmen, Auswahl, Packen für weitere Sprachen (niedrige Priorität, 3 Teile)
cd /tmp/ftf/tts
for l in "$@"; do
  for k in 0 1 2; do nice -n 12 venv/bin/python -W ignore -I werk/gen.py $l $k 3 4 > roh/gen_${l}_$k.log 2>&1 & done; wait
  for k in 0 1 2; do HF_HUB_OFFLINE=1 TH=1 nice -n 12 venv/bin/python -W ignore -I werk/wahl.py $l $k 3 > fertig/log_${l}_$k.txt 2>&1 & done; wait
  venv/bin/python -W ignore -I werk/packe.py $l 40 >> fertig/packen.txt 2>&1
done
echo ALLES FERTIG >> fertig/packen.txt
