// Endgegner filmen, ohne Anzeige: node boss37.js <out.png> <folge,mit,komma> <held> <land> [bilder] · KD=Phase/Leben-Skript (JS je Bild, n = Schritt), AN=1 mit Anzeige, NAH=x,y,b Ausschnitt 0–1, PH2=1 gleich Phase 2 · alt: sturm37.js · Umgebung wie spiel37.js (B,SP,DT,DPR,Q,DATEI,NAH)
const { chromium } = require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');
(async()=>{const T0=Date.now(),[,,out,FO,H,L='1',N='12']=process.argv,ART='boss',E=process.env,br=+(E.B||560),sp=+(E.SP||3),dt=+(E.DT||20),W=+(E.W||844),Hh=+(E.H||390);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:W,height:Hh},hasTouch:true,isMobile:true,deviceScaleFactor:+(E.DPR||1.5)})).newPage();const logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));page.on('console',m=>{if(m.type()==='error'||(m.type()==='warning'&&!/GPU stall|GL Driver|GroupMarker|willRead/.test(m.text())))logs.push(m.text().slice(0,300));if(m.type()==='log'&&/^~/.test(m.text()))console.log(m.text().slice(1));});
 await page.addInitScript(q=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q',q);let s=77;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};},E.Q||'hoch');
 await page.goto('file://'+process.cwd()+'/'+(E.DATEI||'new32.html'));await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 const F=[],shot=async(i,n)=>{const f=out.replace(/\.png$/,'')+'_f'+String(i).padStart(2,'0')+'.png';const C=E.NAH?E.NAH.split(',').map(Number):null;await page.screenshot({path:f,timeout:60000,clip:C?{x:C[0]*W,y:C[1]*Hh,width:C[2]*W,height:C[3]?C[3]*Hh:C[2]*Hh}:undefined});F.push([f,n]);};
 if(ART==='menu'||ART==='garderobe'){await page.evaluate(h=>{hero=h;try{document.querySelector('.card[data-h="'+h+'"]').click();}catch(e){}},H);await page.waitForTimeout(700);if(ART==='garderobe'){await page.evaluate(()=>{gd32Open();});await page.waitForTimeout(1200);}for(let i=0;i<+N;i++){await page.waitForTimeout(+(E.MS||400));await shot(i,ART+' '+i);}}
 else{await page.evaluate(async([h,l,art])=>{hero=h;AQ26.on=false;DJ32.off=true;startTour(false);startLevelFromPick(+l-1);ev=null;lvEvents.length=0;GB.list=[];GB.q=[];GB.lock=null;await new Promise(r=>setTimeout(r,250));window.requestAnimationFrame=()=>0;window.__still=()=>{const R=G3.R,f=R&&R.render;if(!f)return;R.render=()=>{};try{render();}finally{R.render=f;}};
   const dn=window.dn=k=>window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})),up=window.up=k=>window.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true}));const held={};window.hold=(k,on)=>{if(!!held[k]===!!on)return;held[k]=!!on;(on?dn:up)(k);};
   window.__go=n=>{for(let i=0;i<n;i++){P.hp=Math.max(P.hp,P.maxHp*.6);step();}};__go(20);
   if(art==='sturm'){enemies=[];P.x=rigs[0].x-20;let g=0;while(!(rsAct()&&ev.ph==='fight')&&g++<900){__go(1);if(g%80===0)render();}}
   if(art==='boss'){enemies=[];P.x=LV_LEN-300;cam=P.x-230;LEAD22.on=null;lvEvents.length=0;for(let i=0;i<400&&!(boss&&boss.on);i++){__go(1);enemies=enemies.filter(e=>false);}}
   if(art==='site'){tsStart(+l-1);__go(40);site22Go(ev,true);__go(30);}
   let n=0;window.lauf=(m,art)=>{for(let q=0;q<m;q++,n++){let e=null,bd=1e9;for(const o of enemies)if(!o.dead&&!o.gone&&!o.roof){const d=Math.hypot(o.x-P.x,art==='sturm'?((o.rz||0)-RS.hz):0);if(d<bd){bd=d;e=o;}}
      if(art==='sturm'){if(e){const dx=e.x-P.x,dz=(e.rz||0)-RS.hz;hold('d',dx>30);hold('a',dx<-30);hold('s',dz>14);hold('w',dz<-14);if(n%9===0&&bd<100)dn('e');if(n%9===4)up('e');}}
      else if(art==='site'){hold('d',n%160<70);hold('s',n%160>=50&&n%160<100);hold('a',n%160>=100&&n%160<130);}
      else if(art==='boss'){hold('j',n%120<80);hold('d',n%200<40);hold('a',n%200>=100&&n%200<140);if(n%90===60){dn(' ');}if(n%90===64)up(' ');}
      __go(1);if(q<m-1)__still();}render();syncPad();return[n,ev?ev.type+':'+(ev.ph||''):'',P.mv?P.mv.k:'',boss&&boss.on?'boss '+boss.st:''].join(' ');};},[H,L,ART]);
  await page.evaluate(([f,an,ph2])=>{window.FOLGE=f?f.split(',').filter(q=>q!=='-'):[];const _u=updBoss;updBoss=function(){const a=boss&&boss.st;_u();if(boss&&a==='idle'&&boss.st!=='idle'&&!boss.dead&&boss.st!=='p2'&&FOLGE.length)boss.st=FOLGE.shift();};if(!an){for(const q of document.querySelectorAll('body *'))if(q.id!=='g3d'&&!q.contains(document.getElementById('g3d')))q.style.visibility='hidden';}if(ph2){boss.hp=boss.maxHp*.5+1;damageBoss(5,boss.x,boss.y-40,false);}},[FO==='-'?'':FO,E.AN?1:0,E.PH2?1:0]);if(E.VOR)await page.evaluate(E.VOR);
  for(let i=0;i<+N;i++){if(E.KD)await page.evaluate(([k,i])=>{(0,eval)('((i)=>{'+k+'})')(i);},[E.KD,i]);const s=await page.evaluate(([m,a])=>window.lauf(m,a),[dt,ART]);await shot(i,s);if(Date.now()-T0>112000){console.log('Zeit um',i);break;}}}
 await b.close();fs.writeFileSync(out+'.json',JSON.stringify(F));execFileSync('../bl/venv/bin/python',['-c',`
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
F=json.load(open(sys.argv[1]+'.json'));sp=int(sys.argv[2]);br=int(sys.argv[3]);I=[]
for f,_ in F:
    q=Image.open(f).convert('RGB');I.append(q.resize((br,round(q.height*br/q.width)),Image.LANCZOS))
w,h=I[0].size;z=(len(I)+sp-1)//sp;B=Image.new('RGB',(w*sp,h*z),(255,0,255));D=ImageDraw.Draw(B)
T=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
for i,(q,(f,n)) in enumerate(zip(I,F)):
    x=i%sp*w;y=i//sp*h;B.paste(q,(x,y));D.rectangle((x,y,x+9*len(n)+8,y+18),fill=(0,0,0));D.text((x+4,y+2),n,fill=(255,255,0),font=T)
B.save(sys.argv[1])
for f,_ in F: os.remove(f)
os.remove(sys.argv[1]+'.json')
`,out,String(sp),String(br)]);console.log(out,F.length,((Date.now()-T0)/1000).toFixed(0)+' s',logs.slice(0,4).join('\n')||'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,600));process.exit(1);});
