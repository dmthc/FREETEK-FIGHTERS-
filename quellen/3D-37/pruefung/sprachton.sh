#!/bin/bash
# Alle Szenen in allen Sprachen ohne Bild durchspielen: abgeschnittene oder fehlende Stimmen suchen. Läuft im Hintergrund.
cd /tmp/ftf/work; export PUB=1 NUR=st MAX=95
j(){ L=$1 FLAGS=$3 timeout 150 node tonfilm.js $2 ../s36/ton/sp/$1_$2$4 > ../s36/ton/sp/$1_$2$4.txt 2>&1; rm -f "../s36/ton/sp/$1_$2$4.wav"; }; export -f j
{ for l in fr it pl en cs nl de; do for s in schule urbex plan kalle einbruch keller zaun versteck holz; do echo $l $s '""' '""'; done; echo $l s35flucht '""' '""'; echo $l s35flucht alarm _a; done; } | xargs -P 2 -L 1 bash -c 'j "$0" "$1" "$2" "$3"'
echo FERTIG
