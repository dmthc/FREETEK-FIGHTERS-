#!/bin/bash
# Werte im laufenden Spiel protokollieren: frag38.sh <held> <land> <start 0..1> <bis bild> <alle n bilder> "<js-ausdruck → string>" ["vor-js"]
B=300 SP=1 DT=1 DPR=1 START=$3 BISN=$4 BIS="(n12.n%$5===0&&console.log('~'+n12.n+' '+(()=>{try{return $6}catch(e){return 'FEHLER '+e.message}})()),n12.n>=$4)" VOR="$7" DATEI=${DATEI:-film38.html} timeout 100 node echt38.js /tmp/ftf/s37/r18/_frag_$$.png lauf $1 $2 1 2>&1 | grep -v "^vorgespult" | cut -c1-900
rm -f /tmp/ftf/s37/r18/_frag_$$.png
