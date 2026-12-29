// Laden der Artefakt-Fassung prüfen: node ld.js <fall normal|langsam|fehler|aus|haengt>
const { chromium } = require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const M=process.argv[2]||'normal',ROOT=process.cwd()+'/pub';let hits={};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);hits[u]=(hits[u]||0)+1;
  if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
  if(u.startsWith('/fig/')&&(M==='aus'||(M==='fehler'&&/\/(cm|al)\./.test(u)&&(u.includes('cm')||hits[u]<2)))){r.writeHead(500);return r.end('x');}
  const b=fs.readFileSync(f);r.writeHead(200,{'content-type':u.endsWith('.json')?'application/json':'text/html; charset=utf-8'});if(M==='haengt'&&/rm\./.test(u)){r.write(b.subarray(0,300000));return;}
  if(M!=='langsam'||!u.startsWith('/fig/'))return r.end(b);let i=0;const t=setInterval(()=>{r.write(b.subarray(i,i+20000));i+=20000;if(i>=b.length){clearInterval(t);r.end();}},100);});
srv.listen(0,async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await b.newPage({viewport:{width:844,height:390}}),logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));page.on('console',m=>{if(/error|warning/.test(m.type())&&!/GL Driver|GPU stall/.test(m.text()))logs.push(m.text().slice(0,160));});
  await page.addInitScript(q=>{localStorage.setItem('tdf3d_q',q);},process.argv[3]||'niedrig');const t0=Date.now();await page.goto('http://127.0.0.1:'+srv.address().port+'/');if(M==='langsam'){await page.waitForTimeout(2500);await page.screenshot({path:'e/ld_'+M+'1.png'});}
  await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&C32.boot,null,{timeout:100000,polling:100});console.log(M,'Startbild nach',Date.now()-t0,'ms, noch offen',await page.evaluate(()=>C32N.rest));
  if(process.argv[3]){const T=()=>page.evaluate(()=>g3World.dancers.map(d=>d.o.c32?'n':'a').join(''));console.log(' Raver im Startbild',await T());await page.waitForFunction(()=>!(C32N.rest>0),null,{timeout:60000});await page.waitForTimeout(700);console.log(' Raver danach',await T());await page.screenshot({path:'e/ld_menu.png'});}
  await page.evaluate(()=>{hero='andi';startTour(false);startLevelFromPick(0);ev=null;});await page.waitForTimeout(500);console.log(' Sperre sichtbar',await page.evaluate(()=>[!!document.getElementById('load32'),state,T]));await page.screenshot({path:'e/ld_'+M+'2.png'});
  await page.waitForFunction(()=>!(C32N.rest>0)&&!C32N.el,null,{timeout:100000,polling:100});console.log(' alles da nach',Date.now()-t0,'ms');
  await page.waitForFunction(()=>typeof VB36==='undefined'||!VB36.an,null,{timeout:60000});
  const r=await page.evaluate(()=>{window.requestAnimationFrame=()=>0;ev=null;for(let i=0;i<4;i++)spawnEnemy('cop',false);for(let i=0;i<30;i++)step();render();return{namen:c32All().map(n=>n+(C32.d[n]?'+':'-')).join(' '),cop:c32Name('cop:0:0',{}),fig:[...g3E.map.values()].filter(o=>o.c32).length+' neu / '+g3E.map.size};}).catch(e=>e.message);console.log(' ',JSON.stringify(r));await page.screenshot({path:'e/ld_'+M+'3.png'});
  console.log(' Fehler',logs,'Mehrfachabrufe',JSON.stringify(Object.entries(hits).filter(x=>x[1]>1)));await b.close();srv.close();process.exit(0);});
