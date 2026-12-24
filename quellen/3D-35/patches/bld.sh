#!/bin/bash
# Build + Studio: bstu.sh <prefix> <shots.json>
cd /tmp/ftf/work; python3 build32.py | tail -2; python3 - <<'PY'
import re
s=open('new32.html').read();L=re.findall(r'<script([^>]*)>(.*?)</script>',s,re.S);open('chk32.js','w').write([b for a,b in L if 'function boot(){' in b][0])
PY
node --check chk32.js && echo gebaut || { echo "BAU KAPUTT"; exit 1; }
