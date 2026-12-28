// Stimmen im laufenden Browser (echte Zeit): Start, Mundbewegung, Pause, Knöpfe, Überspringen, Ende – node stimmtest.js <q> <lang>
const { chromium } = require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
// PUB=1: Artefakt-Fassung (Figuren und Stimmen als eigene Dateien) über einen kleinen Server
const ROOT=process.cwd()+'/pub',srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end();}if(process.env.TON==='aus'&&u.startsWith('/ton/')){r.writeHead(500);return r.end('x');}r.writeHead(200,{'content-type':u.endsWith('.json')?'application/json':'text/html; charset=utf-8'});r.end(fs.readFileSync(f));});
srv.listen(0,async()=>{const[,,Q,L]=process.argv;const URL_=process.env.PUB?'http://127.0.0.1:'+srv.address().port+'/':'file://'+process.cwd()+'/new32.html';const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const page=await(await b.newContext({viewport:{width:480,height:226},hasTouch:true,isMobile:true})).newPage();const logs=[];page.on('pageerror',e=>logs.push('FEHLER '+e.message.slice(0,300)));page.on('console',m=>{if(['error','warning'].includes(m.type())&&!/GPU stall|willReadFrequently/.test(m.text()))logs.push(m.type()+' '+m.text().slice(0,300));});
await page.addInitScript(q=>localStorage.setItem('tdf3d_q',q),Q||'niedrig');await page.goto(URL_);await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
const J=x=>console.log(typeof x==='string'?x:JSON.stringify(x));
J('Menüknopf: '+await page.evaluate(()=>{const m=$('mStimme');return m?m.textContent+' an='+TN36.an:'FEHLT';}));
await page.evaluate(l=>{if(l&&l!=='de')setLang(l);hero='andi';startTour(false);auResume();},L);await page.waitForTimeout(500);
await page.evaluate(()=>{ev=null;STORY.stage=0;startDlg('schule');});await page.waitForTimeout(300);await page.waitForFunction(()=>!VB36.an,null,{timeout:80000});
const st=()=>page.evaluate(()=>({key:S35.key,ci:S35.ci,ct:+S35.ct.toFixed(2),sp:S35.lsp,V:TN36.V?{h:TN36.V.h,t:+(AU.ctx.currentTime-TN36.V.t0).toFixed(2),d:+TN36.V.d.toFixed(2),txt:TN36.V.z.t.slice(0,40)}:null,wart:+(TN36.wart||0).toFixed(2),ctx:AU.ctx&&AU.ctx.state,zeit:+(AU.ctx?AU.ctx.currentTime:0).toFixed(2),talk:S35.A[S35.lsp]&&+(S35.A[S35.lsp].talk||0).toFixed(2),buf:TN36.buf.size,D:Object.keys(TN36.D).join()}));
for(let i=0;i<4;i++){await page.waitForTimeout(1200);J(await st());}
await page.waitForFunction(()=>!!TN36.V,null,{timeout:30000}).catch(()=>J('KEINE STIMME'));J('läuft:');J(await st());
// Pause
await page.evaluate(()=>pz26Open());await page.waitForTimeout(700);const p1=await st();await page.waitForTimeout(1500);const p2=await st();J('Pause 1/2:');J(p1);J(p2);J('Ton steht in der Pause: '+(p1.zeit===p2.zeit&&p1.ct===p2.ct));J('Pause-Knopf: '+await page.evaluate(()=>{const m=$('pzStimme');const r=m&&m.getBoundingClientRect();return m?m.textContent+' '+Math.round(r.width)+'x'+Math.round(r.height)+' y='+Math.round(r.top):'FEHLT';}));
await page.screenshot({path:'../s36/r6/pause.png'});
await page.evaluate(()=>pz26Close());await page.waitForTimeout(900);J('nach der Pause:');J(await st());
// Pause mitten im Satz
await page.waitForFunction(()=>TN36.V&&AU.ctx.currentTime-TN36.V.t0>1&&AU.ctx.currentTime-TN36.V.t0<2.2&&TN36.V.d>3.4,null,{timeout:20000}).catch(()=>J('kein passender Satz'));const a0=await st();await page.evaluate(()=>pz26Open());await page.waitForTimeout(1800);const a1=await st();await page.evaluate(()=>pz26Close());await page.waitForTimeout(500);const a2=await st();J('mitten im Satz: vor '+JSON.stringify(a0.V)+' · in der Pause '+JSON.stringify(a1.V)+' · danach '+JSON.stringify(a2.V));
// Stimmen aus/an über den Pause-Knopf
await page.evaluate(()=>{pz26Open();$('pzStimme').click();});await page.waitForTimeout(200);J('aus → '+await page.evaluate(()=>$('pzStimme').textContent+' / V='+!!TN36.V+' / '+localStorage.getItem('ff36Stimme')));await page.evaluate(()=>pz26Close());await page.waitForTimeout(2500);J(await st());
await page.evaluate(()=>{pz26Open();$('pzStimme').click();pz26Close();});await page.waitForTimeout(500);J('wieder an → '+await page.evaluate(()=>$('pzStimme').textContent+' / '+localStorage.getItem('ff36Stimme')));
// Überspringen: tippen → nächste Zeile, alte Stimme weg
await page.evaluate(()=>{dlgTap(320,100);});await page.waitForTimeout(1500);J('nach Tippen:');J(await st());
let ok=0;for(let i=0;i<8;i++){await page.waitForTimeout(700);const s=await st();if(s.V){ok++;J(s);}}J('Stimme wieder da: '+ok+' von 8 Proben');
await page.evaluate(()=>{const a=AU.ctx;window.PG={};for(const n of['fx','st','am','ho']){const x=a.createAnalyser();x.fftSize=8192;TN36.B[n].connect(x);PG[n]=x;}window.pg=()=>{const o={};for(const n in PG){const f=new Float32Array(8192);PG[n].getFloatTimeDomainData(f);let s=0;for(const v of f)s+=v*v;o[n]=+Math.sqrt(s/8192).toFixed(4);}return o;};});
// Effekte aus → alles still
await page.evaluate(()=>{const b=$('mSfx');b.click();});await page.waitForTimeout(600);for(let i=0;i<4;i++){await page.waitForTimeout(400);J('Effekte aus, hörbarer Pegel: '+await page.evaluate(()=>JSON.stringify(pg())));}await page.evaluate(()=>{$('mSfx').click();});await page.waitForTimeout(900);for(let i=0;i<4;i++){await page.waitForTimeout(400);J('Effekte an, hörbarer Pegel: '+await page.evaluate(()=>JSON.stringify(pg())));}
// Sequenz verlassen → Stimme und Umgebung weg
await page.evaluate(()=>{ev=null;STORY.stage=1;startMap('bunker','');});await page.waitForTimeout(2600);J('nach der Szene: '+await page.evaluate(()=>JSON.stringify({akt:TN36.akt,V:!!TN36.V,am:+TN36.B.am.gain.value.toFixed(3),trk:AU.trk,pend:AU.pend&&AU.pend.id})));
J(logs.slice(0,8).join('\n')||'ohne Fehler');await b.close();srv.close();process.exit(0);});
