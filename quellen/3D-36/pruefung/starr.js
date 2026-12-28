// Wer steht im Bild zu lange still? node starr.js <szenen> [flags] [dauer=1.4]
// Je sichtbarer Figur: Spannweite von Kopf, Brust, Händen (relativ zur Hüfte bzw. Welt) in gleitendem Fenster
const { chromium } = require('playwright');(async()=>{const[sz,ff,dz]=process.argv.slice(2);const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await(await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true})).newPage();await p.addInitScript(()=>{window.OHNE_VORBAU=1;window.PRUEF36=1;});p.on('pageerror',e=>console.log('PAGEERROR '+e.message));
await p.goto('file://'+process.cwd()+'/new32.html');await p.waitForFunction(()=>typeof state!=='undefined'&&state==='MENU'&&!(C32N.rest>0),null,{timeout:60000});await p.evaluate(()=>{hero='andi';startTour(false);});await p.waitForTimeout(300);
for(const id of sz.split(',')){const r=await p.evaluate(([id,ff,W])=>{window.requestAnimationFrame=()=>0;g3Render=()=>{};ev=null;DLGA={};for(const q of['alarm','motor'])delete STORY.flags[q];if(ff)for(const q of ff.split(','))STORY.flags[q]=1;STA.lastT=undefined;startDlg(id==='s35flucht'?'c_flucht':id);const e=ev,B={},O=[],P=['kopf','brust','R','L'];let lk='';
 const zu=(h,b)=>{if(b.len)O.push([b.k,h,b.a,b.b,b.m]);b.len=0;};
 for(let n=0;n<9000&&ev===e;n++){const l=ev.S.L[ev.li];if(l&&l.c&&S35.lt>4.5)break;step();if(ev!==e)break;render();const C=S35.C;if(!C)continue;C.updateMatrixWorld();C.matrixWorldInverse.copy(C.matrixWorld).invert();
  if(S35.key!==lk){for(const h in B)zu(h,B[h]);for(const h in B)delete B[h];lk=S35.key;}
  for(const h in S35.A){const a=S35.A[h];if(!a||!a.o||a.vis===false||a.versteckt)continue;const g=a.o.g||a.o.G||a.o.root;if(g&&!g.visible)continue;const k=a.pt('kopf'),s=k.clone().project(C);const im=s.z<1&&Math.abs(s.x)<1&&Math.abs(s.y)<.8;const q=B[h]=B[h]||{L:[],len:0};if(!im||a.zu36){zu(h,q);q.L.length=0;continue;}
   const d=C.position.distanceTo(k),f=Math.tan(C.fov*Math.PI/360);const hf=2*d*f; // Bildhöhe in Einheiten
   q.L.push([S35.lt].concat(...P.map(n=>{const v=n==='kopf'?k:a.pt(n);return[v.x,v.y,v.z];}),a.yaw,hf));while(q.L.length&&q.L[0][0]<S35.lt-W)q.L.shift();if(q.L[q.L.length-1][0]-q.L[0][0]<W-.05)continue;
   let m=0;for(let i=1;i<13;i+=3){let r=0;for(let c=0;c<3;c++){let lo=1e9,hi=-1e9;for(const x of q.L){lo=Math.min(lo,x[i+c]);hi=Math.max(hi,x[i+c]);}r+=(hi-lo)*(hi-lo);}m=Math.max(m,Math.sqrt(r));}
   if(m<+(window.__gr||1.5)){if(!q.len){q.a=S35.lt-W;q.m=m;q.k=S35.key;}q.b=S35.lt;q.len=q.b-q.a;q.m=Math.min(q.m,m);}else zu(h,q);}}
 for(const h in B)zu(h,B[h]);return O;},[id,ff||'',+(dz||1.4)]);
 console.log('== '+id+'  '+r.length);for(const x of r)console.log(x[0].padEnd(12),x[1].padEnd(9),x[2].toFixed(1)+'–'+x[3].toFixed(1),'('+(x[3]-x[2]).toFixed(1)+' s) Weg '+x[4].toFixed(2));}
await b.close();})();
