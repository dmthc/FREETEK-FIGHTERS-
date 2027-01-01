import sys
src=open('new31.html',encoding='utf-8').read()
names=[n for n in ['p32a.js','p32b.js','p32c.js','p32d.js','p32g.js','p32h.js','p32i.js','p32j.js','p32k.js','p32e.js','p32m.js','p32z.js','p33.js','p34.js','p35a.js','p35b.js','p35c.js','p35d.js','p35e.js','p35f.js','p35z.js','p36a.js','p36b.js','p36c.js','p36d.js','p36e.js','p36f.js','p36g.js','p36h.js','p36i.js','p36j.js','p36k.js','p36z.js','p37a.js','p37b.js','p37c.js','p37d.js','p37e.js','p37f.js','p37g.js','p37h.js','p37i.js','p37j.js','p37k.js','p37l.js','p37m.js','p37n.js','p37o.js','p37p.js','p37q.js','p37r.js','p37s.js','p37td.js','p37t.js','p37u.js','p37v.js','p37w.js','p37x.js','p37y.js','p37ya.js','p37yb.js','p37yc.js','p37ydd.js','p37yd.js','p37ye.js','p37z.js','p32y.js'] if __import__('os').path.exists(n)]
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
# 3D-37: Anzeige auf dem Tek-Gelände (Aufgaben schmal am rechten Rand, Hinweise als Schildchen, Karte am linken Rand), Vordach wird durchsichtig
i0=out.index("  // Aufgabenliste\n  const x0=928,y0=96,qh=34;if(!busy){");i1=out.index("  // Markierungen über den Techies\n",i0)
assert out.count("  // Aufgabenliste\n  const x0=928,y0=96,qh=34;if(!busy){")==1 and i1-i0<2600
out=out[:i0]+"  aufg37(e,busy);\n"+out[i1:]
for a_,b_ in [
 ("if(e.msgT>0&&!busy){ctx.globalAlpha=Math.min(1,e.msgT/14);txt(e.msg,640,140,12,'#fff200');ctx.globalAlpha=1;}","if(e.msgT>0&&!busy)hin37(e.msg,Math.min(1,e.msgT/14));"),
 ("mx=isTouch?28:640-mw/2,my=isTouch?70:720-mh-16;","mx=isTouch?UI11.xl+24:640-mw/2,my=isTouch?76:720-mh-16;"),
 ("ctx.globalAlpha=.82;ctx.fillStyle='rgba(10,4,18,.72)';ctx.fillRect(mx-4,my-4,mw+8,mh+8);ctx.strokeStyle='rgba(0,229,255,.55)';ctx.lineWidth=2;ctx.strokeRect(mx-4,my-4,mw+8,mh+8);","ctx.globalAlpha=.86;rrPath(ctx,mx-7,my-7,mw+14,mh+14,11);ctx.fillStyle='rgba(8,3,18,.62)';ctx.fill();ctx.strokeStyle='rgba(0,229,255,.38)';ctx.lineWidth=1.2;ctx.stroke();"),
 ("const occ=p.z>hz+4&&p.z-dep<hz+150&&Math.abs(p.x-hx)<hw+36,a=occ?.34:1;","const occ=(p.z>hz+4&&p.z-dep<hz+150&&Math.abs(p.x-hx)<hw+36)||(p.k==='van'&&dach37(p,hx,hz)),a=occ?.34:1;"),
]:
    assert out.count(a_)==(2 if a_.startswith('mx=isTouch') else 1),a_[:80]
    out=out.replace(a_,b_)
# 3D-37: Startbild-Kamera auf Augenhöhe der Crew statt auf Hüfthöhe
y_='ey=43-M32.pv[1]*5'
assert out.count(y_)==1
out=out.replace(y_,'ey=56-M32.pv[1]*5')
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
EIN=os.environ.get('EIN','ger,st_de,kmp,rf1,rf2,rf3,rf4,rf5,rf6').split(',')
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
