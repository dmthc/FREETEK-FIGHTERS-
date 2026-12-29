// Maße der Figuren und Waffen: node masse37.js
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const page=await(await b.newContext({viewport:{width:844,height:390}})).newPage();page.on('pageerror',e=>console.log('ERR',e.message));
 await page.addInitScript(()=>{window.OHNE_VORBAU=1;window.PRUEF36=1;localStorage.setItem('tdf3d_q','niedrig');});
 await page.goto('file://'+process.cwd()+'/new32.html');await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:90000});
 console.log(await page.evaluate(()=>{const R=[];for(const h of['jess','andi','dimitri','gio','cop','copw','shield','brute','gren']){const D=DES[h];if(!D){R.push(h+' –');continue;}const k=HEROES.includes(h)?h:undefined,o=fig3New(D,k,{});const d=r35Dim(o);R.push(h+' '+o.k+' '+JSON.stringify(Object.fromEntries(Object.entries(d).map(([a,b])=>[a,+b.toFixed(2)])))+' heel '+(o.P.heel||0)+' footL '+o.P.footL);}
  const W=[];for(const k in WEAP3){try{const m=weapInst(k);const B=new T3.Box3();m.updateMatrixWorld(true);B.setFromObject(m);const f=v=>[v.x,v.y,v.z].map(q=>+q.toFixed(1)).join(',');W.push(k+'  '+f(B.min)+' … '+f(B.max));}catch(e){W.push(k+' '+e.message);}}
  return R.join('\n')+'\n\n'+W.join('\n');}));
 await b.close();})();
