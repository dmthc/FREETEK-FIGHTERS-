#!/bin/bash
# film.sh <szene> <n> <von1> <bis1> [<von2> <bis2> ...]: Teile gleichzeitig filmen (höchstens 4)
s=$1; n=$2; shift 2; i=0
while [ $# -ge 2 ]; do i=$((i+1)); (MAXT=${MAXT:-84} SP=${SP:-5} ZE=${ZE:-8} ./lauf.sh ${s}_$i $s $n $1 $2 2>&1 | cut -c1-420 | tail -7) & shift 2; done; wait
