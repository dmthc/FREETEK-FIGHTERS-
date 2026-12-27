#!/bin/bash
# alle Szenen auf Sprünge und Gleiten prüfen (drei Browser gleichzeitig)
cd /tmp/ftf/work
(V=1 timeout 118 node bewegung.js schule,plan > ../s36/bw_1.txt 2>&1) &
(V=1 timeout 118 node bewegung.js urbex,einbruch > ../s36/bw_2.txt 2>&1) &
(V=1 timeout 118 node bewegung.js kalle,keller,zaun > ../s36/bw_3.txt 2>&1) &
wait
(V=1 timeout 118 node bewegung.js versteck,holz > ../s36/bw_4.txt 2>&1) &
(V=1 timeout 118 node bewegung.js s35flucht > ../s36/bw_5.txt 2>&1) &
(V=1 timeout 118 node bewegung.js s35flucht alarm > ../s36/bw_6.txt 2>&1) &
wait
