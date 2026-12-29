// Modelle ansehen: node modell37.js <out.png> "<bau-ausdruck>@@<bau-ausdruck>…" [land] · env AN="yaw,pitch,abstand,hoehe|…" B=Breite je Bild
const { chromium } = require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');
(async()=>{const T0=Date.now(),[,,out,ART,L='1']=process.argv,E=process.env,B=+(E.B||620),H=+(E.H||400),AN=(E.AN||'-.45,.14,420,60|.35,.2,420,60').split('|').map(a=>a.split(',').map(Number));
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:844,height:390}})).newPage();const logs=[];page.on('pageerror',e=>logs.push('FEHLER '+e.message.slice(0,300)));page.on('console',m=>{if(m.type()==='error'||m.type()==='warning'){const t=m.text();if(!/GPU stall|GL Driver/.test(t))logs.push(t.slice(0,300));}});
 await page.addInitScript(q=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q',q);},E.Q||'mittel');
 await page.goto('file://'+process.cwd()+'/'+(E.DATEI||'new32.html'));await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 await page.evaluate(l=>{AQ26.on=false;startTour(false);startLevelFromPick(l-1);ev=null;},+L);await page.waitForTimeout(400);
 const F=[];for(const [i,a] of ART.split('@@').entries())for(const [j,w] of AN.entries()){const r=await page.evaluate(([src,w,B,H])=>{window.requestAnimationFrame=()=>0;const v=(0,eval)('('+src+')'),o=v.grp||v;
    const R=window.__R||(window.__R=(()=>{const r=new T3.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(B,H);r.outputEncoding=G3.R.outputEncoding;r.toneMapping=G3.R.toneMapping;r.shadowMap.enabled=true;return r;})());
    const S=new T3.Scene();S.background=new T3.Color(0x2a3040);S.add(new T3.HemisphereLight(0x9fb0e0,0x3a2c30,.75));const d=new T3.DirectionalLight(0xfff0dc,.95);d.position.set(-260,420,380);d.castShadow=true;d.shadow.mapSize.set(2048,2048);d.shadow.camera.left=d.shadow.camera.bottom=-300;d.shadow.camera.right=d.shadow.camera.top=300;d.shadow.camera.far=1400;d.shadow.bias=-.0012;d.shadow.normalBias=1.2;S.add(d);const d2=new T3.DirectionalLight(0x80a0ff,.5);d2.position.set(300,200,-300);S.add(d2);
    const g=new T3.Mesh(new T3.PlaneGeometry(2000,2000),new T3.MeshLambertMaterial({color:0x4a4640}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;S.add(g);S.add(o);
    const c=new T3.PerspectiveCamera(34,B/H,2,4000),[y,p,e,h]=w;c.position.set(Math.sin(y)*Math.cos(p)*e,h+Math.sin(p)*e,Math.cos(y)*Math.cos(p)*e);c.lookAt(0,h,0);R.render(S,c);const n=R.info.render;S.remove(o);return[R.domElement.toDataURL('image/png'),n.triangles+' Dreiecke '+n.calls+' Aufrufe'];},[a,w,B,H]);
   const f=out.replace(/\.png$/,'')+'_m'+i+'_'+j+'.png';fs.writeFileSync(f,Buffer.from(r[0].split(',')[1],'base64'));F.push([f,a.slice(0,40)+' '+r[1]]);}
 await b.close();fs.writeFileSync(out+'.json',JSON.stringify(F));execFileSync('../bl/venv/bin/python',['-c',`
import json,sys,os
from PIL import Image,ImageDraw
F=json.load(open(sys.argv[1]+'.json'));sp=int(sys.argv[2]);I=[Image.open(f).convert('RGB') for f,_ in F];w,h=I[0].size;z=(len(I)+sp-1)//sp;B=Image.new('RGB',(w*sp,h*z));D=ImageDraw.Draw(B)
for i,(q,(f,n)) in enumerate(zip(I,F)): B.paste(q,(i%sp*w,i//sp*h));D.text((i%sp*w+5,i//sp*h+4),n,fill=(255,255,0))
B.save(sys.argv[1])
for f,_ in F: os.remove(f)
os.remove(sys.argv[1]+'.json')
`,out,String(AN.length)]);console.log(out,F.length,((Date.now()-T0)/1000).toFixed(0)+' s',logs.slice(0,6).join('\n')||'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,900));process.exit(1);});
