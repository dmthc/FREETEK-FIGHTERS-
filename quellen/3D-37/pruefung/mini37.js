// Level-Minispiele filmen (spielt selbst mit): node mini37.js <out.png> <hakken|horn|sniper|strom> <held> <land> [bilder] · GUT=0..1 Trefferquote, AB=Schritte vor dem ersten Bild · Umgebung wie spiel37.js (B,SP,DT,DPR,Q,DATEI,NAH) · FIN=<Finisher> für den Griff-Kampf
const { chromium } = require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');
(async()=>{const T0=Date.now(),[,,out,ART,H,L='1',N='12']=process.argv,E=process.env,br=+(E.B||560),sp=+(E.SP||3),dt=+(E.DT||20),W=+(E.W||844),Hh=+(E.H||390);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:W,height:Hh},hasTouch:true,isMobile:true,deviceScaleFactor:+(E.DPR||1.5)})).newPage();const logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));page.on('console',m=>{if(m.type()==='error'||(m.type()==='warning'&&!/GPU stall|GL Driver|GroupMarker|willRead/.test(m.text())))logs.push(m.text().slice(0,300));if(m.type()==='log'&&/^~/.test(m.text()))console.log(m.text().slice(1));});
 await page.addInitScript(q=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q',q);let s=77;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};},E.Q||'hoch');
 await page.goto('file://'+process.cwd()+'/'+(E.DATEI||'new32.html'));await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 const F=[],shot=async(i,n)=>{const f=out.replace(/\.png$/,'')+'_f'+String(i).padStart(2,'0')+'.png';await page.screenshot({path:f,timeout:60000});F.push([f,n]);};
 if(ART==='menu'||ART==='garderobe'){await page.evaluate(h=>{hero=h;try{document.querySelector('.card[data-h="'+h+'"]').click();}catch(e){}},H);await page.waitForTimeout(700);if(ART==='garderobe'){await page.evaluate(()=>{gd32Open();});await page.waitForTimeout(1200);}for(let i=0;i<+N;i++){await page.waitForTimeout(+(E.MS||400));await shot(i,ART+' '+i);}}
 else{await page.evaluate(async([h,l,art,vor0])=>{hero=h;AQ26.on=false;DJ32.off=true;startTour(false);startLevelFromPick(+l-1);ev=null;await new Promise(r=>setTimeout(r,250));window.requestAnimationFrame=()=>0;window.__still=()=>{const R=G3.R,f=R&&R.render;if(!f)return;R.render=()=>{};try{render();}finally{R.render=f;}};
   const dn=window.dn=k=>window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})),up=window.up=k=>window.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true}));const held={};window.hold=(k,on)=>{if(!!held[k]===!!on)return;held[k]=!!on;(on?dn:up)(k);};
   window.__go=n=>{for(let i=0;i<n;i++){P.hp=Math.max(P.hp,P.maxHp*.6);step();}};__go(20);

   if(vor0)(0,eval)(vor0);const gut=+(window.GUT||.92);for(const q of lvEvents)q.done=true;enemies=[];P.x=LV_LEN*.33;cam=P.x-220;__go(4);if(/^sturm/.test(art)){P.x=rigs[0].x-20;let g=0;while(!(rsAct()&&ev.ph==='fight')&&g++<900){__go(1);if(g%80===0)render();}const ty=art.slice(5)||'cop';let o=enemies.find(q=>!q.dead&&q.rs&&!q.roof&&q.type===(ty==='copw'?'cop':ty));if(!o){spawnEnemy(ty==='copw'?'cop':ty);o=enemies[enemies.length-1];o.rs=1;o.ry=0;}o.fem=ty==='copw'?1:0;o.x=P.x+34;o.rz=RS.hz;o.yaw=Math.PI;__go(2);startGrabBrawl(o,RS.ev);}else if(/^griff/.test(art)){spawnEnemy(art==='griffcopw'?'cop':art.slice(5)||'cop');const g=enemies[enemies.length-1];if(art==='griffcop')g.fem=0;if(art==='griffcopw')g.fem=1;g.x=P.x+30;g.face=-1;startGrabBrawl(g,null);}else{startEvent(art);for(let i=0;i<500&&!(ev&&ev.type===art);i++){enemies=[];__go(1);}}
   // Takt an die Spielschritte koppeln (sonst läuft die echte Uhr beim langsamen Filmen davon)
   {const T1=T,b0=beatPos();beatPos=()=>b0+((T-T1)+(hitstop>0?0:G3.sub||0))/60*AU.bpm/60;}
   const N_=window.n12={n:0};window.spieler=()=>{const e=ev;if(!e||e.phase!=='play'&&e.phase!=='fin0')return;
     if(e.type==='hakken'){const bp=beatPos();for(const q of e.notes)if(q.r===null&&!q.zz&&Math.abs(q.b-bp)<.09){q.zz=1;if(Math.random()<gut)hkJudge(q.l);}}
     else if(e.type==='horn'){for(const p of e.pops)if(!p.dead&&!p.tek&&p.t>26&&!p.zz&&N_.n%9===0){if(Math.random()<gut){const q=window.horn12Pt?horn12Pt(p):null,h=HORNS[p.h];hornDown(q?q.x:h.x+h.w/2,q?q.y:h.y+h.h/2);}if(p.hp<=1)p.zz=1;break;}}
     else if(e.type==='sniper'&&!e.end&&e.t>=(window.WART||0)){const c=e.cops.filter(c=>!c.dead)[0];if(c&&!(window.sniper12Pt&&M12.kug)){const D=ENEMY[c.kind],Z=window.sniper12Pt&&an12()?sniper12Pt(c):null,tx=Z?Z.x:c.x+D.head[0]*c.face,ty=Z?Z.y+(window.TIEF||0):SNY+D.head[1];if(!e.aim){e.aim={x:300,y:200};e._w=0;}const dx=tx-e.ret.x,dy=ty-e.ret.y;const q=Z?.17:.07;if(Z){e.ret.x+=dx*q;e.ret.y+=dy*q;}else snMove(e.aim.x+dx*q,e.aim.y+dy*q);if(Math.hypot(dx,dy)<2.2&&++e._w>26){const s=snSway();if(Math.hypot(dx-s.x,dy-s.y)<3.2)snUp();}}}
     else if(e.type==='olleslap'){if(e.phase==='fin0'){brawlFinStart(e);}else if(e.phase==='play'&&!window.PASSIV&&!e.hand&&N_.n%3===0){if(e.st==='wind')olleSlap(e.side<0?1:-1);else if(e.st==='guardL')olleSlap(1);else if(e.st==='guardR')olleSlap(-1);else if(e.st!=='guardB')olleSlap(N_.n%2?1:-1);}}
     else if(e.type==='strom'){if(!e.zap){const L=e.cops.filter(c=>!c.dead&&!c.tek);if(!e.drawing&&!e.path.length){stDown(AGG.x+2,AGG.y-20);e._z=L.slice().sort((a,b)=>a.x-b.x);e._k=0;}else if(e.drawing){const l=e.path[e.path.length-1],c=e._z[e._k];if(!c){stUp();}else{const s=stScale(c.y),tx=c.x,ty=c.y-45*s,d=Math.hypot(tx-l.x,ty-l.y)||1,v=Math.min(d,7);stMove(l.x+(tx-l.x)/d*v,l.y+(ty-l.y)/d*v);if(c.clip||d<8)e._k++;}}}}};
   window.lauf=(m,art)=>{for(let q=0;q<m;q++,N_.n++){spieler();__go(1);if(q<m-1&&(q>m-14||q%3===0))__still();}render();syncPad();return[N_.n,ev?ev.type+':'+(ev.phase||''):'',ev&&ev.fin?'t'+(ev.phase==='fintitle'?ev.fin.e+ev.finT:ev.fin.t):''].join(' ');};},[H,L,ART,E.VOR0||'']);
  // FIN=<name>: Finisher erzwingen, AB zählt ab seinem ersten Schritt
  if(E.FIN)await page.evaluate(k=>{F18.zwang=k;for(let i=0;i<400&&ev&&ev.phase!=='play';i++){__go(1);if(i%9===0)__still();}ev.mut=1;osSet(ev,'rant',60);for(let i=0;i<240&&ev.phase!=='fin';i++){spieler();__go(1);n12.n++;if(i%3===0)__still();}},E.FIN);
  if(+E.AB)await page.evaluate(m=>{for(let i=0;i<m;i++){spieler();__go(1);if(i>m-14||i%10===0)__still();n12.n++;}},+E.AB);
  if(E.VOR)await page.evaluate(E.VOR);
  for(let i=0;i<+N;i++){const s=await page.evaluate(([m,a])=>window.lauf(m,a),[dt,ART]);await shot(i,s);if(Date.now()-T0>112000){console.log('Zeit um',i);break;}}}
 await b.close();fs.writeFileSync(out+'.json',JSON.stringify(F));execFileSync('../bl/venv/bin/python',['-c',`
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
F=json.load(open(sys.argv[1]+'.json'));sp=int(sys.argv[2]);br=int(sys.argv[3]);I=[]
for f,_ in F:
    q=Image.open(f).convert('RGB');C=os.environ.get('CUT')
    if C: c=[float(v) for v in C.split(',')];q=q.crop((int(c[0]*q.width),int(c[1]*q.height),int(c[2]*q.width),int(c[3]*q.height)))
    I.append(q.resize((br,round(q.height*br/q.width)),Image.LANCZOS))
w,h=I[0].size;z=(len(I)+sp-1)//sp;B=Image.new('RGB',(w*sp,h*z),(255,0,255));D=ImageDraw.Draw(B)
T=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
for i,(q,(f,n)) in enumerate(zip(I,F)):
    x=i%sp*w;y=i//sp*h;B.paste(q,(x,y));D.rectangle((x,y,x+9*len(n)+8,y+18),fill=(0,0,0));D.text((x+4,y+2),n,fill=(255,255,0),font=T)
B.save(sys.argv[1])
for f,_ in F: os.remove(f)
os.remove(sys.argv[1]+'.json')
`,out,String(sp),String(br)]);console.log(out,F.length,((Date.now()-T0)/1000).toFixed(0)+' s',logs.slice(0,4).join('\n')||'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,600));process.exit(1);});
