#!/bin/bash
# bau.sh <Größe> <figuren…>: ganze Figuren parallel bauen (3 gleichzeitig), Protokoll out/m_<figur>.txt
cd /tmp/ftf/bl/src;S=$1;shift
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'T=600 L=14 ./mk.sh {} '$S' > ../out/m_{}.txt 2>&1; echo "{} $(tail -1 ../out/m_{}.txt | cut -c1-200)" >> ../out/bau.log'
echo FERTIG >> ../out/bau.log
