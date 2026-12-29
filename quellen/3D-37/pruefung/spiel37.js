// Spiel-Film: echte Tasten, Handy-Bild 844x390. node spiel37.js <out.png> <held> <land 1-6> "<ablauf>" [Bilder je Spalte] · Umgebung: Q Qualität, B Bildbreite je Kachel, SP Spalten, DT Schritte je Bild, NAH=1 Ausschnitt um den Helden, ORT x-Versatz, LEER=1 keine Gegner, DATEI
// ablauf: "0:+d,30:-d,40:e,60:+j,..." Schritt:Taste (+ drücken, - loslassen, ohne Zeichen = kurz tippen)
const { chromium } = require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');
(async()=>{const T0=Date.now(),[,,out,H,L,plan,N='24']=process.argv,E=process.env,br=+(E.B||420),sp=+(E.SP||4),dt=+(E.DT||6),W=+(E.W||844),Hh=+(E.H||390);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:W,height:Hh},hasTouch:true,isMobile:true,deviceScaleFactor:+(E.DPR||1.5)})).newPage();const logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));page.on('console',m=>{if(m.type()==='error'||(m.type()==='warning'&&!/GPU stall|GL Driver|GroupMarker|willRead/.test(m.text())))logs.push(m.text().slice(0,300));if(m.type()==='log'&&/^~/.test(m.text()))console.log(m.text().slice(1));});
 await page.addInitScript(q=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q',q);let s=77;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};},E.Q||'hoch');
 await page.goto('file://'+process.cwd()+'/'+(E.DATEI||'new32.html'));await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 await page.evaluate(async([h,l,leer,ort,vor])=>{hero=h;AQ26.on=false;DJ32.off=true;startTour(false);startLevelFromPick(+l-1);ev=null;await new Promise(r=>setTimeout(r,250));window.requestAnimationFrame=()=>0;window.__still=()=>{const R=G3.R,f=R&&R.render;if(!f)return;R.render=()=>{};try{render();}finally{R.render=f;}};
   window.dn=k=>window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));window.up=k=>window.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true}));window.__leer=leer;beatPos=function(){return T/60*(AU.bpm||170)/60;};
   window.__go=n=>{for(let i=0;i<n;i++){P.hp=P.maxHp;if(__leer){enemies=enemies.filter(e=>e.dead);P.inv=0;}step();}};if(ort)P.x+=ort;__go(20);if(vor)(0,eval)('(()=>{'+vor+'})()');},[H,L,E.LEER?1:0,+(E.ORT||0),E.VOR||'']);
 const ab=plan.split(',').filter(Boolean).map(q=>{const m=q.match(/^(\d+):([+-]?)(.+)$/);return[+m[1],m[2],m[3]==='leer'?' ':m[3]];});
 await page.evaluate(([ab,br])=>{window.__ab=ab;window.__n=0;const A=document.createElement('canvas');window.__shot=(nah)=>{const k0=innerWidth/br;const g=document.getElementById('g3d'),c2=document.getElementById('c'),r=g.getBoundingClientRect();
    if(!nah){A.width=br;A.height=Math.round(br*innerHeight/innerWidth);const c=A.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,A.width,A.height);const k=A.width/innerWidth;for(const q of[g,c2]){const r=Element.prototype.getBoundingClientRect.call(q);c.drawImage(q,r.left*k,r.top*k,r.width*k,r.height*k);}}
    else{A.width=br;A.height=Math.round(br*1.15);const c=A.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,A.width,A.height);const s=g.width/r.width;const V=window.__mitte();const bw=nah*r.width,bh=bw*1.15,x=V[0]*r.width-bw/2,y=V[1]*r.height-bh*.56;c.drawImage(g,x*s,y*s,bw*s,bh*s,0,0,A.width,A.height);}
    return A.toDataURL('image/jpeg',.92);};
   window.__mitte=()=>{const o=g3E.map.get(window.__wer||P);if(!o)return[.5,.6];const V=new T3.Vector3();G3.cam.updateMatrixWorld();V.copy(o.grp.position);V.y+=40;V.project(G3.cam);return[V.x*.5+.5,.5-V.y*.5];};
   window.__zu=n=>{for(;__n<n;__n++){for(const[t,z,k]of __ab)if(t===__n){if(z==='+')dn(k);else if(z==='-')up(k);else{dn(k);setTimeout(()=>0,0);window.__los=(window.__los||[]);__los.push([__n+4,k]);}}if(window.__los)for(const q of __los)if(q[0]===__n)up(q[1]);__go(1);if(__n<n-1)__still();}render();};},[ab,br]);
 if(E.PROJ)await page.evaluate(E.PROJ);
 const F=[];for(let i=0;i<+N;i++){const r=await page.evaluate(([n,nah])=>{__zu(n);return[__shot(nah),__n,P.mv?P.mv.k:'',ev?ev.type:'',Math.round(P.x)];},[(i+1)*dt,+(E.NAH||0)]);const f=out.replace(/\.png$/,'')+'_f'+String(i).padStart(2,'0')+'.jpg';fs.writeFileSync(f,Buffer.from(r[0].split(',')[1],'base64'));F.push([f,r[1]+' '+r[2]+(r[3]?' '+r[3]:'')]);if(Date.now()-T0>112000){console.log('Zeit um bei Bild',i);break;}}
 await b.close();fs.writeFileSync(out+'.json',JSON.stringify(F));execFileSync('../bl/venv/bin/python',['-c',`
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
F=json.load(open(sys.argv[1]+'.json'));sp=int(sys.argv[2]);I=[Image.open(f).convert('RGB') for f,_ in F];w,h=I[0].size;z=(len(I)+sp-1)//sp;B=Image.new('RGB',(w*sp,h*z),(255,0,255));D=ImageDraw.Draw(B)
T=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
for i,(q,(f,n)) in enumerate(zip(I,F)):
    x=i%sp*w;y=i//sp*h;B.paste(q,(x,y));D.rectangle((x,y,x+9*len(n)+8,y+18),fill=(0,0,0));D.text((x+4,y+2),n,fill=(255,255,0),font=T)
B.save(sys.argv[1])
for f,_ in F: os.remove(f)
os.remove(sys.argv[1]+'.json')
`,out,String(sp)]);console.log(out,F.length,((Date.now()-T0)/1000).toFixed(0)+' s',logs.slice(0,4).join('\n')||'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,600));process.exit(1);});
