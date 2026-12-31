// Tiere filmen: node tier37.js <out.png> "<aufbau js>" "<je Schritt js>" '<ansichten json>' [land]
// Aufbau legt window.ZZ=[{o,x,z,yaw,…}] an; je Schritt läuft das zweite Stück js (i = Schritt). Ansicht: {"t":Schritt,"e":[x,y,z],"a":[x,y,z],"f":fov,"n":"Name","r":Nummer des Tiers} – relativ zum Tier r (Welt)
// Umgebung: Q, DPR, B Bildbreite, SP Spalten, W/HH Fenster, LEER=1 ohne Spielwelt-Figuren
const { chromium } = require('playwright');const {execFileSync}=require('child_process'),fs=require('fs');
(async()=>{const T0=Date.now(),[,,out,js,sj,vs,L='3',H='andi']=process.argv,E=process.env,W=+(E.W||844),HH=+(E.HH||390),br=+(E.B||640),sp=+(E.SP||3);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:W,height:HH},hasTouch:true,isMobile:true,deviceScaleFactor:+(E.DPR||1.5)})).newPage();const logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));page.on('console',m=>{if(m.type()==='error'||(m.type()==='warning'&&!/GPU stall|GL Driver|GroupMarker|willRead/.test(m.text())))logs.push(m.text().slice(0,900));if(m.type()==='log'&&/^~/.test(m.text()))console.log(m.text().slice(1));});
 await page.addInitScript(q=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q',q);let s=77;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};},E.Q||'mittel');
 await page.goto('file://'+process.cwd()+'/'+(E.DATEI||'new32.html'));await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 await page.evaluate(async([h,l,js,sj,W,HH,br])=>{hero=h;AQ26.on=false;DJ32.off=true;startTour(false);startLevelFromPick(+l-1);ev=null;await new Promise(r=>setTimeout(r,250));window.requestAnimationFrame=()=>0;const R=G3.R,F=R.render;beatPos=function(){return T/60*(AU.bpm||170)/60;};
   window.__still=()=>{R.render=()=>{};try{render();}finally{R.render=F;}};for(let i=0;i<20;i++){P.hp=P.maxHp;enemies=[];step();}window.ZZ=[];window.__i=0;
   if(js)(0,eval)('(()=>{'+js+'})()');const f=new Function('i',sj||'');window.__vor=n=>{while(__i<n){enemies=window.__E||[];if(ev&&!window.__EV)ev=null;P.hp=P.maxHp;step();f(__i);for(const q of ZZ){q.x+=(q.vx||0);q.z+=(q.vz||0);if(q.setz)q.setz(__i);else{const w=q.w?q.w(__i,q):{};tier20(q.o,q.x,q.y||0,q.z,q.yaw,w);}}__i++;}};
   window.__nah=(v)=>{__vor(v.t||0);const q=ZZ[v.r||0],r=[q.x,0,q.z],C=new T3.PerspectiveCamera(v.f||30,W/HH,v.nr||2,12000);C.position.set(r[0]+v.e[0],r[1]+v.e[1],r[2]+v.e[2]);C.lookAt(r[0]+v.a[0],r[1]+v.a[1],r[2]+v.a[2]);C.updateMatrixWorld();if(v.v)(0,eval)('(()=>{'+v.v+'})()');for(let k=0;k<(v.k||1);k++){R.render=function(s,c){if(c!==G3.cam)return F.call(R,s,c);C.layers.mask=c.layers.mask;return F.call(R,s,C);};try{render();}finally{R.render=F;}}
     const A=document.createElement('canvas');A.width=br;A.height=Math.round(br*HH/W);const x=A.getContext('2d');x.drawImage(R.domElement,0,0,A.width,A.height);x.fillStyle='#000';x.fillRect(0,0,150,16);x.fillStyle='#ff0';x.font='bold 12px sans-serif';x.fillText((v.n||'')+' t'+__i,4,12);return A.toDataURL('image/jpeg',.93);};
   },[H,L,js,sj,W,HH,br]);
 const V=JSON.parse(vs),D=out.replace(/\.png$/,'_t');fs.mkdirSync(D,{recursive:true});const Fs=[];for(let i=0;i<V.length;i++){const u=await page.evaluate(v=>__nah(v),V[i]);const f=D+'/'+i+'.jpg';fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));Fs.push(f);}
 await b.close();execFileSync('../bl/venv/bin/python',['-c',`
import sys,os
from PIL import Image
sp=int(sys.argv[2]);F=sys.argv[3:];I=[Image.open(f).convert('RGB') for f in F];w,h=I[0].size;B=Image.new('RGB',(w*min(sp,len(I)),h*((len(I)+sp-1)//sp)))
for i,q in enumerate(I): B.paste(q,(i%sp*w,i//sp*h))
B.save(sys.argv[1])
for f in F: os.remove(f)
os.rmdir(os.path.dirname(F[0]))
`,out,String(sp),...Fs]);console.log(out,V.length,Math.round((Date.now()-T0)/1000)+' s',logs.length?'LOG '+logs.slice(0,6).join('\n'):'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,1500));process.exit(1);});
