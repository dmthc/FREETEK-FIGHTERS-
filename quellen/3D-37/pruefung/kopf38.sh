#!/bin/bash
# Kopfwurf erzwingen und filmen: kopf38.sh <out.png> <held> <land> <cop|brute|shield|gren> [bilder] [DT] – ZIEL=heli setzt einen Hubschrauber als erstes Ziel
V='el26Chance=()=>0;enemies=[];const mk=(t,x)=>{spawnEnemy(t);const e=enemies[enemies.length-1];e.x=P.x+x;e.y=GROUND;e.cool=400;return e;};const a=mk("'$4'",30);'"${ZIEL:+const h=mk(\"heli\",190);h.y=70;}"'mk("cop",150);mk("shield",210);mk("cop",262);mk("brute",330);const _b=window.spieler;window.spieler=()=>{};bild(false);bild(false);startGrab(a);'
B=${B:-960} SP=${SP:-2} DPR=${DPR:-1.5} START=${START:-.12} DATEI=${DATEI:-film38.html} DT=${6:-12} BISN=${BISN:-90} BIS="${BIS:-KC.on&&KC.sty==='head'}"  VOR="$V" timeout 118 node echt38.js "$1" lauf "$2" "$3" "${5:-12}"
