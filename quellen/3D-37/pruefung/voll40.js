// prüft: erstes Tippen -> Vollbild, Knopf -> raus und bleibt draußen, Startknopf wirkt trotzdem
const { chromium } = require('playwright');const fs=require('fs');
(async()=>{let f=process.argv[2];if(process.argv[3]){let s=fs.readFileSync(f,'utf8');const a="['bFull','mFull'].forEach(id=>";if(s.split(a).length!==2)throw Error('Stelle nicht eindeutig '+s.split(a).length);s=s.replace(a,()=>fs.readFileSync('p37yb.js','utf8')+a);f='/tmp/ftf/work/hot36.html';fs.writeFileSync(f,s);}
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await(await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true})).newPage();const L=[];p.on('pageerror',e=>L.push(e.message));
await p.addInitScript(()=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q','niedrig');});await p.goto('file://'+f);await p.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:80000});
const z=async n=>console.log(n,await p.evaluate(()=>[!!fsEl(),state,JSON.stringify(VB40)].join(' ')));await z('geladen');await p.touchscreen.tap(420,60);await p.waitForTimeout(1500);await z('1. Tippen');
await p.evaluate(()=>document.exitFullscreen());await p.waitForTimeout(800);await z('verlassen');await p.touchscreen.tap(420,60);await p.waitForTimeout(800);await z('danach getippt');
await p.evaluate(()=>{VB40.aus=0;});await p.keyboard.press('a');await p.waitForTimeout(800);await z('Taste');
await b.close();console.log(L.join('\n')||'ohne Fehler');})().catch(e=>{console.log('ABBRUCH',e.message);process.exit(1);});
