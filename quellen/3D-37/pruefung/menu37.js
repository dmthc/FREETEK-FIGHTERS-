// Startbild und Garderobe filmen: node menu37.js <out.png> <held> "<ablauf>" [bilder]   ablauf: "0:pick=andi,120:zwang=faust,..." (Schritt:Befehl; js=... für freien Code)
// Umgebung: Q, DPR, B (Bildbreite je Kachel), SP, DT (Schritte je Bild), VORL (Schritte vor dem ersten Bild), NAH="x0,y0,x1,y1" (Anteil des Bildes), GAR=1 Garderobe, POSE, W, H, WER (Bildmitte auf Figur: "andi,b")
const { chromium } = require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');
(async()=>{const T0=Date.now(),[,,out,H,plan='',N='12']=process.argv,E=process.env,br=+(E.B||560),sp=+(E.SP||3),dt=+(E.DT||20),W=+(E.W||844),Hh=+(E.H||390);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:W,height:Hh},hasTouch:true,isMobile:true,deviceScaleFactor:+(E.DPR||1.5)})).newPage();const logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));page.on('console',m=>{if(m.type()==='error'||(m.type()==='warning'&&!/GPU stall|GL Driver|GroupMarker|willRead/.test(m.text())))logs.push(m.text().slice(0,400));if(m.type()==='log'&&/^~/.test(m.text()))console.log(m.text().slice(1));});
 await page.addInitScript(([q,s0])=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q',q);let s=s0;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};},[E.Q||'mittel',+(E.SAAT||77)]);
 await page.goto('file://'+process.cwd()+'/'+(E.DATEI||'new32.html'));await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 await page.evaluate(([h,gar,pose])=>{hero=h;try{m32Pick(h);}catch(e){}window.requestAnimationFrame=()=>0;beatPos=function(){return T/60*(AU.bpm||170)/60;};_acc=0;
   // feine Figuren sofort bauen
   while(FE13.q.length){const[o,q]=FE13.q.shift();o.fw13=0;fein13(o,q);}
   window.__still=()=>{const R=G3.R,f=R.render;R.render=()=>{};try{render();}finally{R.render=f;}};
   if(gar){gd32Open();if(pose)GD32.pose=pose;try{gd32Btn();}catch(e){}__still();while(FE13.q.length){const[o,q]=FE13.q.shift();o.fw13=0;fein13(o,q);}}
   else{CREW25.wer=null;CREW25.lang=true;for(const k in CREW25.A)delete CREW25.A[k];}
   window.__n=0;window.__geh=(n,ab)=>{const bis=__n+n;for(;__n<bis;){for(const[t,z]of ab)if(t===__n){const i=z.indexOf('='),k=i<0?z:z.slice(0,i),v=i<0?'':z.slice(i+1);if(k==='pick')m32Pick(v);else if(k==='zwang'){CREW25.zwang=v;CREW25.sE=0;}else if(k==='vorn'){CREW25.vi=VP25.findIndex(q=>q[0]===v)-1;CREW25.vE=0;}else if(k==='pose'){GD32.pose=v;}else if(k==='nah'){GD32.zT=+v;}else if(k==='js')(0,eval)(v);}step();__n++;if(__n%2===0&&__n<bis)__still();while(FE13.q.length){const[o,q]=FE13.q.shift();o.fw13=0;fein13(o,q);}}render();
     const o=(typeof CREW25!=='undefined'&&CREW25.W?'W ':'');return __n+' '+(typeof CREW25!=='undefined'?(GD32.on?GD32.pose:CREW25.sn+' | '+CREW25.vp+' '+o):'');};},[H,E.GAR?1:0,E.POSE||'']);
 const ab=plan.split(plan.includes('||')?'||':',').filter(Boolean).map(q=>{const i=q.indexOf(':');return[+q.slice(0,i),q.slice(i+1)];});
 if(+(E.VORL||0))await page.evaluate(([n,ab])=>__geh(n,ab),[+E.VORL,ab]);
 await page.evaluate(()=>{document.getElementById('g3d').style.visibility='visible';});
 const F=[];for(let i=0;i<+N;i++){const f=out.replace(/\.png$/,'')+'_f'+String(i).padStart(2,'0')+'.jpg';
   const[n,d]=await page.evaluate(([dt,ab,nah,wer,br])=>{const nn=__geh(dt,ab);const g=document.getElementById('g3d'),r=g.getBoundingClientRect(),s=g.width/r.width;let x=0,y=0,w=r.width,h=r.height;if(wer){const[a,bb,hh]=wer.split(','),fg=GD32.on?GD32.cur:(M32.figs[a]),V=new T3.Vector3();V.copy(fg.grp.position);V.y+=+(hh||44);V.project(G3.cam);w=+(bb||.25)*r.width;h=w*1.25;x=(V.x*.5+.5)*r.width-w/2;y=(.5-V.y*.5)*r.height-h/2;}else if(nah){const q=nah.split(',').map(Number);x=q[0]*r.width;y=q[1]*r.height;w=(q[2]-q[0])*r.width;h=(q[3]-q[1])*r.height;}
     const A=document.createElement('canvas');A.width=br;A.height=Math.round(br*h/w);const c=A.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,A.width,A.height);c.drawImage(g,x*s,y*s,w*s,h*s,0,0,A.width,A.height);return[nn,A.toDataURL('image/jpeg',.93)];},[dt,ab,E.NAH||'',E.WER||'',br]);
   fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));F.push([f,n]);if(Date.now()-T0>110000){console.log('Zeit um',i);break;}}
 const err=await page.evaluate(()=>[typeof CREW25!=='undefined'?CREW25.err:'-',typeof GAR25!=='undefined'?GAR25.err:'-',M32.er||0,K37.err]);
 await b.close();fs.writeFileSync(out+'.json',JSON.stringify(F));execFileSync('../bl/venv/bin/python',['-c',`
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
F=json.load(open(sys.argv[1]+'.json'));sp=int(sys.argv[2]);I=[Image.open(f).convert('RGB') for f,_ in F]
w,h=I[0].size;z=(len(I)+sp-1)//sp;B=Image.new('RGB',(w*sp,h*z),(255,0,255));D=ImageDraw.Draw(B)
T=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
for i,(q,(f,n)) in enumerate(zip(I,F)):
    x=i%sp*w;y=i//sp*h;B.paste(q,(x,y));D.rectangle((x,y,x+9*len(n)+8,y+18),fill=(0,0,0));D.text((x+4,y+2),n,fill=(255,255,0),font=T)
B.save(sys.argv[1])
for f,_ in F: os.remove(f)
os.remove(sys.argv[1]+'.json')
`,out,String(sp)]);console.log(out,F.length,((Date.now()-T0)/1000).toFixed(0)+' s','err',err.join('/'),logs.slice(0,4).join('\n')||'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,600));process.exit(1);});
