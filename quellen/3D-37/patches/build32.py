import sys
src=open('new31.html',encoding='utf-8').read()
names=[n for n in ['p32a.js','p32b.js','p32c.js','p32d.js','p32g.js','p32h.js','p32i.js','p32j.js','p32k.js','p32e.js','p32m.js','p32z.js','p33.js','p34.js','p35a.js','p35b.js','p35c.js','p35d.js','p35e.js','p35f.js','p35z.js','p36a.js','p36b.js','p36c.js','p36d.js','p36e.js','p36f.js','p36g.js','p36h.js','p36i.js','p36j.js','p36k.js','p36z.js','p37a.js','p37b.js','p37c.js','p37d.js','p37e.js','p37f.js','p37g.js','p37h.js','p37i.js','p37j.js','p37k.js','p37l.js','p37m.js','p37n.js','p37o.js','p37p.js','p37q.js','p37r.js','p37s.js','p37z.js','p32y.js'] if __import__('os').path.exists(n)]
parts=[open(p,encoding='utf-8').read() for p in names]
mark='// ---------- Start ----------\nfunction boot(){'
assert src.count(mark)==1
out=src.replace(mark,'\n'.join(parts)+'\n'+mark)
h_old=' * SPIEL: FREETEK FIGHTERS 3D – MCP Splatter Party · Stand 3D-31 · '
assert out.count(h_old)==1
out=out.replace(h_old,' * SPIEL: FREETEK FIGHTERS 3D – MCP Splatter Party · Stand 3D-37 · ')
e_old=' *                         (TR31_PROP). Hilfe NEU IN 3D-31 (K31_NEWS). Teil Z: Übersetzungen T31.\n'
assert out.count(e_old)==1
cm=open('cm32.txt',encoding='utf-8').read() if __import__('os').path.exists('cm32.txt') else ''
out=out.replace(e_old,e_old+cm)
m_old='// Am eigenen Soundsystem (3. Rig): PL Hardcore · FR Frenchcore · DE Terror · CZ Uptempo · NL Gabber · IT Speedcore. Menü/Story/Karte: MCP-Track.'
assert out.count(m_old)==1
out=out.replace(m_old,'// Am eigenen Soundsystem (3. Rig) seit 3D-32: PL Early Terror 220 · FR Early Terror 230 · DE Terror 250 · CZ Acid-Terror 260 · NL Speedcore 280 · IT Speedcore 320 BPM (Teil D). Menü/Story/Karte: MCP-Track.')
w1='split=dofOn||aoOn;'
assert out.count(w1)==1
out=out.replace(w1,'split=dofOn||aoOn||!!(PP.s35&&PP.useDep);')
w2='    cam.layers.mask=2;R.setRenderTarget(rt);R.render(scene,cam);R.autoClear=true;cam.layers.mask=3;}'
assert out.count(w2)==1
out=out.replace(w2,'    if(PP.s35&&PP.useDep)tiefe36(rt,pe,hw,hh);\n'+w2)
# 3D-37: Laster-Rig bekommt ein richtiges Fahrerhaus
k_a="const cg=new T3.ExtrudeGeometry(s,{depth:58,bevelEnabled:true,bevelSize:1.2,bevelThickness:1.2,bevelSegments:2});cg.translate(0,0,-59);F.add(0,cg,bodyCol);"
assert out.count(k_a)==1
out=out.replace(k_a,"if(typeof kabine11==='function')kabine11(F,X,Y,G0,bodyCol);else{"+k_a)
k_b="F.add(0,gBox(4,3,2),'#fff6c0',{p:[X(6),Y(G0-38),.6],e:2});"
assert out.count(k_b)==1
out=out.replace(k_b,k_b+'}')
k_c="for(const wx of[24,bx+40,bx+bw-30]){F.add("
assert out.count(k_c)==1
out=out.replace(k_c,"for(const wx of typeof kabine11==='function'?[]:[24,bx+40,bx+bw-30]){F.add(")
k_d="white:'#d8dce4',grey:'#44444c'"
assert out.count(k_d)==1
out=out.replace(k_d,"white:'#8f949c',grey:'#44444c'")
t_old='<title>FREETEK FIGHTERS 3D – Stand 3D-31</title>'
assert out.count(t_old)==1
out=out.replace(t_old,'<title>FREETEK FIGHTERS 3D – Stand 3D-37</title>')
s_old='Mit Story-Tour, Arcade-Endlosmodus'
assert out.count(s_old)==1
out=out.replace(s_old,'Mit Story-Tour samt gesprochenen 3D-Zwischensequenzen, Arcade-Endlosmodus')
# Figuren-Daten (Teil G) als eigene Text-Blöcke vor dem Spiel-Script
import os,re,json
CF='/tmp/ftf/bl/out/';FG=[l.strip() for l in open('figs.txt') if l.strip()] if os.path.exists('figs.txt') else []
blk=''.join('<script type="application/json" id="c32-%s">%s</script>\n'%(n,open(CF+n+'.json').read()) for n in FG if os.path.exists(CF+n+'.json'))
k=[m.start() for m in re.finditer(r'<script',out)][2];out=out[:k]+blk+out[k:]
open('new32.html','w',encoding='utf-8').write(out);print('Figuren',FG,round(len(blk)/1e6,2),'MB')
print(names,len(src),'->',len(out))

# Ton-Dateien (Geräusche, Stimmen je Sprache): in der Ein-Datei-Fassung als Textblöcke, im Artefakt als eigene Dateien ton/NAME.json
TD='/tmp/ftf/tts/ton/';TN=[f[:-5] for f in sorted(os.listdir(TD)) if f.endswith('.json')] if os.path.isdir(TD) else []
EIN=os.environ.get('EIN','ger,st_de').split(',')
i_=out.index('<script type="application/json" id="c32-');tb=''.join('<script type="application/json" id="ton-%s">%s</script>\n'%(n,open(TD+n+'.json',encoding='utf-8').read()) for n in TN if n in EIN);out=out[:i_]+tb+out[i_:]
open('new32.html','w',encoding='utf-8').write(out);print('Ton',TN,'in der Ein-Datei-Fassung',EIN,round(len(tb)/1e6,2),'MB')
# Fassung für das Artefakt: index.html ohne Figur-Daten, Figuren als eigene Dateien fig/NAME.json
import shutil
os.makedirs('pub/fig',exist_ok=True)
for f in os.listdir('pub/fig'):
    if f[:-5] not in FG:os.remove('pub/fig/'+f)
tg=''
for n in FG:
    shutil.copyfile(CF+n+'.json','pub/fig/'+n+'.json');tg+='<script type="application/json" id="c32-%s" data-src="fig/%s.json" data-size="%d"></script>\n'%(n,n,os.path.getsize('pub/fig/'+n+'.json'))
assert out.count(blk)==1
os.makedirs('pub/ton',exist_ok=True)
for f in os.listdir('pub/ton'):
    if f[:-5] not in TN:os.remove('pub/ton/'+f)
tt=''
for n in TN:shutil.copyfile(TD+n+'.json','pub/ton/'+n+'.json');tt+='<script type="application/json" id="ton-%s" data-src="ton/%s.json" data-size="%d"></script>\n'%(n,n,os.path.getsize(TD+n+'.json'))
pu=out.replace(blk,tg);pu=pu.replace(tb,tt) if tb else pu;assert not tb or out.count(tb)==1
open('pub/index.html','w',encoding='utf-8').write(pu);print('Artefakt-Fassung',os.path.getsize('pub/index.html'),'+',sum(os.path.getsize('pub/fig/'+f) for f in os.listdir('pub/fig')))
