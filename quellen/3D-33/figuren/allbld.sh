#!/bin/bash
# allbld.sh – alle Figuren neu bauen, 3 gleichzeitig
cd /tmp/ftf/bl/src
printf '%s\n' cm rm rw cw br jessC pm pw al dimitri jessA jess gio andi | xargs -P 3 -I{} bash -c 'T=280 L=8 ./mk.sh {} 1024 > ../out/m_{}.txt 2>&1; echo "{} $(tail -1 ../out/m_{}.txt)"'
echo ALLE_FERTIG
