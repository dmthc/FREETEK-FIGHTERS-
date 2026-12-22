# baut p32z.js: Übersetzungen T32 aus tr32/a.txt, b.txt, c.txt (Trenner ¦) und Hilfetext aus tr32/news.json
import json,re
L=['en','pl','fr','cs','nl','it'];T={l:{} for l in L};n=0;seen={}
old=open('new31.html',encoding='utf-8').read()
nb='\u00a0' if re.search('PARFAIT\u00a0!',old) else '\u202f' if re.search('PARFAIT\u202f!',old) else ' '
for f in 'abc':
    for z in open('tr32/%s.txt'%f,encoding='utf-8'):
        p=[x.strip() for x in z.rstrip('\n').split('¦')]
        if len(p)!=7: raise SystemExit('Zeile falsch: '+z)
        if p[0] in seen: print('doppelt',p[0])
        seen[p[0]]=1
        for l,v in zip(L,p[1:]):
            if l=='fr' and nb!=' ': v=re.sub(' ([!?:])',nb+r'\1',v)
            T[l][p[0]]=v
        n+=1
N=json.load(open('tr32/news.json',encoding='utf-8'));neu={'en':'NEW IN 3D-32','pl':'NOWOŚCI W 3D-32','fr':'NOUVEAU DANS 3D-32','cs':'NOVINKY V 3D-32','nl':'NIEUW IN 3D-32','it':'NOVITÀ IN 3D-32'}
for l in L:
    m=re.search('"NEU IN 3D-31":"([^"]*)"',old[old.index('const T31='):][old[old.index('const T31='):].index('"%s":{'%l):])
    if m: neu[l]=m.group(1).replace('3D-31','3D-32')
    T[l]['NEU IN 3D-32']=neu[l];v=N[l]
    if l=='fr' and nb!=' ': v=re.sub(' ([!?:])',nb+r'\1',v)
    T[l][N['de']]=v
for l in L:
    for k,v in T[l].items():
        if k.count('{}')!=v.count('{}'): raise SystemExit('Platzhalter '+l+' '+k)
js="// ================= Stand 3D-32 · Teil Z: HILFE UND ÜBERSETZUNGEN =================\n"
js+="const K32_NEWS="+json.dumps(N['de'],ensure_ascii=False)+";\n"
js+="{const _ht=howTexts;let _h32=false;howTexts=function(){if(!_h32&&typeof HOW!=='undefined'){_h32=true;_ht.apply(this,arguments);HOW.unshift(['NEU IN 3D-32',K32_NEWS]);}return _ht.apply(this,arguments);};}\n"
js+="{const T32="+json.dumps(T,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+";\n for(const l in T32)if(I18N[l])Object.assign(I18N[l],T32[l]);_trC={};_trT=null;}\n"
js+="// Beschriftung der Style-Anzeige in der gewählten Sprache\n{const lab=()=>{const el=document.querySelector('#style26 .lb');if(el)el.textContent=tr('STYLE');};const _sl=setLang;setLang=function(){const r=_sl.apply(this,arguments);lab();return r;};lab();}\n"
open('p32z.js','w',encoding='utf-8').write(js);print(n,'Texte, Leerzeichen vor ! im Französischen:',repr(nb),neu,len(js))
