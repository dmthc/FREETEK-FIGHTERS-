#!/bin/bash
# all.sh <Texturgröße> <figuren…>: drei gleichzeitig bauen, danach Kurzbericht
S=$1;shift;cd /tmp/ftf/bl/src
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c "T=240 L=80 ./mk.sh {} $S > ../out/m_{}.txt 2>&1"
for f in "$@"; do grep -n "Error\|ACHTUNG\|line [0-9]" ../out/m_$f.txt | head -3 | cut -c1-240; tail -1 ../out/m_$f.txt | cut -c1-160; done
