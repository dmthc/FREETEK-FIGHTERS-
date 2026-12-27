#!/bin/bash
# alles.sh [auswahl-regex]: alle Szenenteile filmen, höchstens 4 gleichzeitig; Übersichten ../s36/<name>_blatt1.png
cd /tmp/ftf/work
N=${N:-30}
cat > /tmp/ftf/work/jobs.txt <<J
schule_1 schule 0 1 -
schule_2 schule 2 3 -
schule_3 schule 4 5 -
urbex_1 urbex 0 1 -
urbex_2 urbex 2 4 -
urbex_3 urbex 5 7 -
urbex_4 urbex 8 99 -
plan_1 plan 0 1 -
plan_2 plan 2 99 -
kalle_1 kalle 0 1 -
kalle_2 kalle 2 99 -
einbruch_1 einbruch 0 99 -
keller_1 keller 0 2 -
keller_2 keller 3 99 -
zaun_1 zaun 0 99 alarm
versteck_1 versteck 0 1 alarm
versteck_2 versteck 2 99 alarm
holz_1 holz 0 1 -
holz_2 holz 2 99 -
flucht_1 s35flucht 0 99 -
flucht_2 s35flucht 0 99 alarm,saege
J
grep -E "${1:-.}" jobs.txt | xargs -P ${P:-4} -L 1 bash -c 'f=$4; [ "$f" = "-" ] && f=""; FLAGS=$f MAXT=${MAXT:-88} SP=5 ZE=9 ./lauf.sh $0 $1 '$N' $2 $3 2>&1 | cut -c1-300 | tail -4'
echo FERTIG
