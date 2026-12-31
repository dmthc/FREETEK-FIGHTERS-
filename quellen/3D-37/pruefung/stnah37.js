// Nahaufnahmen im Rig-Sturm mit freier Kamera: node stnah37.js <out.png> "<aufbau js>" '<ansichten json>' [held] [land]
// Ansicht: {"t":Schritte davor,"w":"js-Ausdruck fürs Motiv {x,rz}","e":[x,y,z],"a":[x,y,z],"f":fov,"n":"Name","v":"js davor"} – Kamera relativ zum Motiv (Welt). Mit "k":1 dreht die Kamera mit (relativ zur Blickrichtung .yaw)
const { chromium } = require('playwright');const {execFileSync}=require('child_process'),fs=require('fs');
(async()=>{const T0=Date.now(),[,,out,js,vs,H='andi',L='3']=process.argv,E=process.env,W=+(E.W||844),HH=+(E.HH||390),br=+(E.B||640),sp=+(E.SP||3);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:W,height:HH},hasTouch:true,isMobile:true,deviceScaleFactor:+(E.DPR||1.5)})).newPage();const logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));page.on('console',m=>{if(m.type()==='error'||(m.type()==='warning'&&!/GPU stall|GL Driver|GroupMarker|willRead/.test(m.text())))logs.push(m.text().slice(0,900));if(m.type()==='log'&&/^~/.test(m.text()))console.log(m.text().slice(1));});
 await page.addInitScript(q=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q',q);let s=77;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};},E.Q||'mittel');
 await page.goto('file://'+process.cwd()+'/'+(E.DATEI||'new32.html'));await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 await page.evaluate(async([h,l,js,W,HH,br])=>{hero=h;AQ26.on=false;DJ32.off=true;startTour(false);startLevelFromPick(+l-1);ev=null;await new Promise(r=>setTimeout(r,250));window.requestAnimationFrame=()=>0;const R=G3.R,F=R.render;beatPos=function(){return T/60*(AU.bpm||170)/60;};
   window.__still=()=>{R.render=()=>{};try{render();}finally{R.render=F;}};window.__go=(n,z)=>{for(let i=0;i<n;i++){P.hp=P.maxHp;P.inv=Math.max(P.inv||0,2);step();if(z)__still();}};__go(20);
   enemies=[];P.x=rigs[0].x-20;let g=0;while(!(rsAct()&&ev.ph==='fight')&&g++<900){__go(1);if(g%80===0)__still();}
   window.__neu=(k,x,z)=>{ev.sT=0;ev.cap=99;ev.need=99;rsSpawn(ev);const o=enemies[enemies.length-1];if(k!=='cop')x32bMorph(o,k);if(x!==undefined){o.x=P.x+x;o.rz=RS.hz+z;o.out=0;}return o;};
   window.__nah=(v)=>{if(v.t)__go(v.t,1);if(v.v)(0,eval)('(()=>{'+v.v+'})()');const q=(0,eval)('('+(v.w||'({x:P.x,rz:RS.hz})')+')'),C=new T3.PerspectiveCamera(v.f||30,W/HH,2,12000),y0=q.jy||0,ya=q.yaw||0,cs=Math.cos(ya),sn=Math.sin(ya),wl=(p)=>v.k?[q.x+p[0]*cs+p[2]*sn,p[1],q.rz-p[0]*sn+p[2]*cs]:[q.x+p[0],p[1],q.rz+p[2]];
     C.position.set(...wl(v.e));C.lookAt(...wl(v.a));C.updateMatrixWorld();R.render=function(s,c){if(c!==G3.cam)return F.call(R,s,c);C.layers.mask=c.layers.mask;return F.call(R,s,C);};try{render();}finally{R.render=F;}
     const A=document.createElement('canvas');A.width=br;A.height=Math.round(br*HH/W);const x=A.getContext('2d');x.drawImage(R.domElement,0,0,A.width,A.height);x.fillStyle='#000';x.fillRect(0,0,190,16);x.fillStyle='#ff0';x.font='bold 12px sans-serif';x.fillText((v.n||'')+' '+(q.st||''),4,12);return A.toDataURL('image/jpeg',.93);};
   if(js)(0,eval)('(()=>{'+js+'})()');},[H,L,js,W,HH,br]);
 const V=JSON.parse(vs),D=out.replace(/\.png$/,'_t');fs.mkdirSync(D,{recursive:true});const Fs=[];for(let i=0;i<V.length;i++){const u=await page.evaluate(v=>__nah(v),V[i]);const f=D+'/'+i+'.jpg';fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));Fs.push(f);if(Date.now()-T0>106000){console.log('Zeit um',i);break;}}
 await b.close();execFileSync('../bl/venv/bin/python',['-c',`
import sys,os
from PIL import Image
sp=int(sys.argv[2]);F=sys.argv[3:];I=[Image.open(f).convert('RGB') for f in F];w,h=I[0].size;B=Image.new('RGB',(w*min(sp,len(I)),h*((len(I)+sp-1)//sp)))
for i,q in enumerate(I): B.paste(q,(i%sp*w,i//sp*h))
B.save(sys.argv[1])
for f in F: os.remove(f)
os.rmdir(os.path.dirname(F[0]))
`,out,String(sp),...Fs]);console.log(out,Fs.length,Math.round((Date.now()-T0)/1000)+' s',logs.length?'LOG '+logs.slice(0,6).join('\n'):'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,1500));process.exit(1);});
