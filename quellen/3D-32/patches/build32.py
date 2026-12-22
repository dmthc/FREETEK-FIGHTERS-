import sys
src=open('new31.html',encoding='utf-8').read()
names=[n for n in ['p32a.js','p32b.js','p32c.js','p32d.js','p32e.js','p32g.js','p32h.js','p32i.js','p32j.js','p32k.js','p32z.js'] if __import__('os').path.exists(n)]
parts=[open(p,encoding='utf-8').read() for p in names]
mark='// ---------- Start ----------\nfunction boot(){'
assert src.count(mark)==1
out=src.replace(mark,'\n'.join(parts)+'\n'+mark)
h_old=' * SPIEL: FREETEK FIGHTERS 3D – MCP Splatter Party · Stand 3D-31 · '
assert out.count(h_old)==1
out=out.replace(h_old,' * SPIEL: FREETEK FIGHTERS 3D – MCP Splatter Party · Stand 3D-32 · ')
e_old=' *                         (TR31_PROP). Hilfe NEU IN 3D-31 (K31_NEWS). Teil Z: Übersetzungen T31.\n'
assert out.count(e_old)==1
cm=open('cm32.txt',encoding='utf-8').read() if __import__('os').path.exists('cm32.txt') else ''
out=out.replace(e_old,e_old+cm)
t_old='<title>FREETEK FIGHTERS 3D – Stand 3D-31</title>'
assert out.count(t_old)==1
out=out.replace(t_old,'<title>FREETEK FIGHTERS 3D – Stand 3D-32</title>')
# Figuren-Daten (Teil G) als eigene Text-Blöcke vor dem Spiel-Script
import os,re,json
CF='/tmp/ftf/bl/out/';FG=[l.strip() for l in open('figs.txt') if l.strip()] if os.path.exists('figs.txt') else []
blk=''.join('<script type="application/json" id="c32-%s">%s</script>\n'%(n,open(CF+n+'.json').read()) for n in FG if os.path.exists(CF+n+'.json'))
k=[m.start() for m in re.finditer(r'<script',out)][2];out=out[:k]+blk+out[k:]
open('new32.html','w',encoding='utf-8').write(out);print('Figuren',FG,round(len(blk)/1e6,2),'MB')
print(names,len(src),'->',len(out))
