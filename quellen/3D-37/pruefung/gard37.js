// ganze Garderobe/Startseite mit Bedienfeld fotografieren: node gard37.js <out.png> <held,held…> [B] [H] [gar|menu]
const { chromium } = require('playwright');const {execFileSync}=require('child_process');
(async()=>{const [,,out,L='jess,gio',W='844',H='390',art='gar']=process.argv,b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:+W,height:+H},hasTouch:true,isMobile:true,deviceScaleFactor:1.5})).newPage();const logs=[];page.on('pageerror',e=>logs.push(e.message));page.on('console',m=>{if(m.type()==='error')logs.push(m.text().slice(0,300));});
 await page.addInitScript(()=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q','mittel');});await page.goto('file://'+process.cwd()+'/new32.html');await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 const F=[];for(const h of L.split(',')){const r=await page.evaluate(([h,art])=>{window.requestAnimationFrame=()=>0;m32Pick(h);if(GD32.on)gd32Close();if(art==='gar')gd32Open(h);while(FE13.q.length){const[o,q]=FE13.q.shift();o.fw13=0;fein13(o,q);}const f=G3.R.render;G3.R.render=()=>{};for(let i=0;i<120;i++){step();if(i%3===0)render();}G3.R.render=f;while(FE13.q.length){const[o,q]=FE13.q.shift();o.fw13=0;fein13(o,q);}
    // Zeichenpuffer für das Foto festhalten: Bild als Hintergrund-Kopie einsetzen
    render();const g=document.getElementById('g3d'),im=g.toDataURL('image/jpeg',.93);let I=document.getElementById('__k');if(!I){I=new Image();I.id='__k';g.parentNode.insertBefore(I,g.nextSibling);}const cs=getComputedStyle(g),r=g.getBoundingClientRect(),q=g.parentNode.getBoundingClientRect();I.style.cssText='position:absolute;left:'+(r.left-q.left)+'px;top:'+(r.top-q.top)+'px;width:'+r.width+'px;height:'+r.height+'px;z-index:'+(cs.zIndex==='auto'?0:cs.zIndex)+';pointer-events:none';I.src=im;
    const p=document.querySelector('#gd32 .g32p').getBoundingClientRect(),v=document.querySelector('#gd32 .g32v').getBoundingClientRect();const o=GD32.on?GD32.cur:M32.figs[h],V=new T3.Vector3();V.copy(o.grp.position).project(G3.cam);const y0=r.top+(.5-V.y/2)*r.height;V.copy(o.grp.position);V.y+=86;V.project(G3.cam);return h+' Tafel links '+Math.round(p.left)+' Knopfreihe oben '+Math.round(v.top)+' unten '+Math.round(v.bottom)+' · Fuß y '+Math.round(y0)+' Kopf y '+Math.round(r.top+(.5-V.y/2)*r.height);},[h,art]);await page.waitForTimeout(150);const f=out.replace('.png','_'+h+'.png');await page.screenshot({path:f});F.push(f);console.log(r);}
 await b.close();execFileSync('../bl/venv/bin/python',['-c',`
import sys,os
from PIL import Image
I=[Image.open(f).convert('RGB') for f in sys.argv[2:]];n=len(I);s=1 if n<3 else 2;w,h=I[0].size;B=Image.new('RGB',(w*s,h*((n+s-1)//s)))
for i,q in enumerate(I): B.paste(q,(i%s*w,i//s*h))
B.save(sys.argv[1])
for f in sys.argv[2:]: os.remove(f)
`,out,...F]);console.log(logs.slice(0,3).join('\n')||'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message.slice(0,500));process.exit(1);});
