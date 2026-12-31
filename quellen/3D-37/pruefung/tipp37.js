// Echte Berührung prüfen: sichtbarer Ort eines Anzeigepunkts (Farbmarke im Bildschirmfoto) gegen die Umrechnung der Finger, dazu echte Tipper auf die Tasten
// node tipp37.js <breite> <höhe>
const { chromium } = require('playwright');const {execFileSync}=require('child_process');
(async()=>{const T0=Date.now(),[,,W='844',Hh='390']=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:+W,height:+Hh},hasTouch:true,isMobile:true,deviceScaleFactor:1})).newPage();const logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message));
 await page.addInitScript(()=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q','test');});
 await page.goto('file://'+process.cwd()+'/new32.html');await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 await page.evaluate(async()=>{hero='dimitri';AQ26.on=false;DJ32.off=true;startTour(false);startLevelFromPick(0);ev=null;await new Promise(r=>setTimeout(r,250));window.requestAnimationFrame=()=>0;window.go=n=>{for(let i=0;i<n;i++){P.hp=P.maxHp;step();render();}syncPad();};go(20);for(const q of lvEvents)q.done=true;enemies=[];P.x=LV_LEN*.33;cam=P.x-220;go(4);
   window.marke=(L)=>{render();const c=ctx;c.save();c.setTransform(...hudT);c.shadowBlur=0;c.globalAlpha=1;for(const[x,y]of L){c.fillStyle='#00ff01';c.fillRect(x-5,y-5,10,10);}c.restore();};
   window.tapps=[];window.addEventListener('pointerdown',e=>{const p=toBuf(e);tapps.push([p.x*2,p.y*2]);},true);});
 // gültige Umrechnung der Anzeige herausfinden: Matrix des HUD-Zeichners während des Zeichnens merken
 await page.evaluate(()=>{const t=txt;let hud=null;txt=function(){if(!hud){const m=ctx.getTransform();hud=[m.a,m.b,m.c,m.d,m.e,m.f];}return t.apply(this,arguments);};window.hudT=null;window.hol=()=>{hud=null;render();window.hudT=hud;return hud;};});
 const pruef=async n=>{const t=await page.evaluate(()=>hol());const xs=await page.evaluate(()=>[UI11.xl,UI11.xr]);const P=[[xs[0]+112,592],[xs[1]-112,592],[640,360],[xs[0]+60,60],[xs[1]-60,60]];await page.evaluate(L=>marke(L),P);await page.screenshot({path:'/tmp/ftf/work/_tipp_'+W+'.png'});
  const O=JSON.parse(execFileSync('../bl/venv/bin/python',['-c',`
import sys,json
from PIL import Image
import numpy as np
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int);m=(a[...,0]<70)&(a[...,1]>200)&(a[...,2]<70);ys,xs=np.nonzero(m);P=list(zip(xs.tolist(),ys.tolist()));G=[]
for x,y in P:
    for g in G:
        if abs(g[0]/g[2]-x)<9 and abs(g[1]/g[2]-y)<9: g[0]+=x;g[1]+=y;g[2]+=1;break
    else: G.append([x,y,1])
print(json.dumps([[g[0]/g[2]+.5,g[1]/g[2]+.5,g[2]] for g in G if g[2]>3]))
`,'/tmp/ftf/work/_tipp_'+W+'.png']).toString());
  const R=[];for(const[x,y]of O){const p=await page.evaluate(([x,y])=>{const q=toBuf({clientX:x,clientY:y});return[q.x*2,q.y*2];},[x,y]);let best=null,bd=1e9;for(const q of P){const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<bd){bd=d;best=q;}}R.push('('+x.toFixed(0)+','+y.toFixed(0)+')→'+p.map(v=>v.toFixed(0))+' soll '+best.map(v=>v.toFixed(0))+' Abweichung '+bd.toFixed(1));}
  console.log(n,O.length+'/5 Marken · Matrix',t.map(v=>+v.toFixed(3)).join(' '));for(const r of R)console.log('   ',r);return O;};
 await pruef('ohne Ereignis');
 await page.evaluate(()=>{spawnEnemy('cop');const g=enemies[enemies.length-1];g.x=P.x+30;g.face=-1;startGrabBrawl(g,null);for(let i=0;i<200&&ev.phase!=='play';i++)go(1);osSet(ev,'rant',400);go(2);});
 const O=await pruef('Griff-Kampf');O.sort((a,b)=>a[0]-b[0]);const U=O.filter(q=>q[1]>+Hh*.6);
 for(const[i,s]of[[0,'links'],[U.length-1,'rechts']]){const r=await page.evaluate(()=>{ev.hand=null;ev.st='rant';ev.stT=300;return 1;});await page.touchscreen.tap(U[i][0],U[i][1]);await page.waitForTimeout(60);const h=await page.evaluate(()=>{const r=ev.hand?ev.hand.side:'keine';go(1);return r;});console.log('Tipp auf Taste',s,'→ Hand',h);await page.evaluate(()=>go(30));}
 console.log(((Date.now()-T0)/1000).toFixed(0)+' s',logs.slice(0,4).join('\n')||'ohne Fehler');await b.close();})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,500));process.exit(1);});
