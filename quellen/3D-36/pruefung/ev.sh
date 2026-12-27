#!/bin/bash
# ev.sh <szene> [flags]: alle Geräusche einer Szene als Liste
cd /tmp/ftf/work; FLAGS=$2 MAX=${MAX:-75} timeout 116 node tonfilm.js $1 ../s36/ton/${1}${3} 0 99 > ../s36/ton/$1$3.txt 2>&1; python3 - ../s36/ton/$1$3.txt <<'PY'
import sys,re
L=open(sys.argv[1]).read().splitlines();cur=None;o=[];print('==',L[0][:260] if L else 'leer')
for l in L[1:]:
    m=re.match(r'\s+([\d.]+) (\S+) ([\d.]+) (\S+) (.*)',l)
    if not m:print('   ',l[:300]);continue
    t,k,lt,g,v=m.groups()
    if k!=cur:
        if o:print('  ',cur,' '.join(o))
        cur=k;o=[]
    if g in('stb','stk','sth','stg'):
        if o and o[-1].startswith('·'):o[-1]+='·';continue
        o.append('·'+lt+g);continue
    o.append('%s:%s'%(lt,g)+(' „'+v[:30]+'“' if g=='STIMME' else ''))
print('  ',cur,' '.join(o))
PY
