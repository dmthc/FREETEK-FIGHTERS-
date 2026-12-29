#!/bin/bash
# folge8.sh <out> <held> <land> <n> <zustände,mit,komma> [zusatz-js]   – Endgegner mit fester Angriffsfolge filmen
F=$(echo "$5" | sed 's/[^,]*/"&"/g')
VOR="window.FOLGE=[$F];{const _u=updBoss;updBoss=function(){const a=boss&&boss.st;_u();if(boss&&a==='idle'&&boss.st!=='idle'&&!boss.dead&&boss.st!=='p2'&&FOLGE.length)boss.st=FOLGE.shift();};}$6" exec node sturm37.js "$1" boss "$2" "$3" "$4"
