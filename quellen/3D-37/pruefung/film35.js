// Story-Film: node film35.js <file> <out.png-prefix> <szene:zeile[;t1,t2,..],…(getrennt mit Leerzeichen als ein Arg)> [w h] [kette]
// Je Zeile Bilder zu den Zeitpunkten (Schritte 1/60 s); Zeilen einer Szene laufen nacheinander weiter (wie im Spiel).
const { chromium } = require('playwright');const {execFileSync}=require('child_process');const fs=require('fs');
(async()=>{const[,,file,pre,list,vw,vh,pick]=process.argv;const W=+vw||844,H=+vh||390;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 const page=await(await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:true})).newPage().then(async p=>{await p.addInitScript(()=>{window.OHNE_VORBAU=1;window.PRUEF36=1;});return p;});const logs=[];page.on('pageerror',e=>logs.push('PAGEERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,4).join(' | ')));page.on('console',m=>{if(m.type()==='error'||(m.type()==='warning'&&!/GPU stall|GL Driver|GroupMarker/.test(m.text())))logs.push(m.type()+': '+m.text().slice(0,400));});
 await page.goto('file://'+process.cwd()+'/'+file);await page.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&(typeof C32N==='undefined'||!(C32N.rest>0)),null,{timeout:90000});
 await page.evaluate(()=>{hero='andi';startTour(false);});await page.waitForTimeout(300);await page.evaluate(()=>{window.requestAnimationFrame=()=>0;});
 for(const q of list.split(' ')){const[a,ts]=q.split(';');const[id,ln]=a.split(':');const T0=(ts||'40,110,190,290').split(',').map(Number);
  const r=await page.evaluate(([id,ln,ff])=>{try{ev=null;DLGA={};if(ff)for(const k of ff.split(','))STORY.flags[k]=1;STA.lastT=undefined;startDlg(id);for(let i=0;i<20;i++)step();S35.halt=0;const e=ev,n=Math.min(+ln||0,e.S.L.length-1);
    // Vorgeschichte im Schnelldurchlauf: Aktionen und Gänge der Zeilen davor wirken wie im Spiel
    let g=0;while(ev===e&&e.li<n&&g++<4000){step();if(g%6===0)act3Frame&&0;const l=e.S.L[e.li];if(!e.act){e.ch=9999;if(e.t>30&&typeof l==='object'){render();dlgNext();}}}
    e.camCut=1;return{li:ev.li,n:ev.S.L.length,id:ev.id};}catch(e){return{er:String(e.message)};}},[id,ln,process.env.FLAGS||'']);
  let t=0;const out=[];for(const T1 of T0){await page.evaluate(n=>{for(let i=0;i<n;i++){step();if(i>n-7||i%8===0)render();}},T1-t);t=T1;const f=pre+'_'+id+'_'+(ln||0)+'_t'+T1+'.png';await page.screenshot({path:f});out.push(f);}
  console.log(q,JSON.stringify(r));}
 console.log(logs.slice(0,8).join('\n')||'ohne Fehler');await b.close();})();
