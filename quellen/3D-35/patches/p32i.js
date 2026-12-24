// ================= Stand 3D-32 · Teil I: OUTFITS UND GARDEROBE =================
// FIT32[held] = Outfits: k Schlüssel, n Name, lv Crew-Ruf-Stufe (0 = sofort), f andere Figur (jessC), h ausgeblendete Teile, z Farbzonen [Farbe, w], zA Farben für das Alltags-Outfit (Szenen), c Farbtupfer
// w: 0 Textur, 1 Farbe·Textur, 2+ umfärben, 4+ Tarn, 6+ Batik, 8+ Metall, 10+ Neon, 12+ Glitzer, 14+ umfärben samt Zierstreifen (Nachkomma = Bezugshelligkeit des Stoffs)
const FIT32={
  jess:[
    {k:'std',n:'LACK & LEDER',lv:0,c:['#17171d','#ff5fa8']},
    {k:'neon',n:'NEON-FLUFFIES',lv:0,f:'jessC',h:['k_suit','k_har','k_wing','k_mini','k_belt','k_shaft'],z:{1:['#ff2f9e',1],2:['#1a1a22',1],4:['#f4f4fa',1],5:['#39ff5a',1],6:['#ff4fb0',1],7:['#c8ff2a',1]},c:['#ff2f9e','#39ff5a','#f4f4fa']},
    {k:'blut',n:'BLUTLACK',lv:5,z:{1:['#c8102a',2.085],2:['#1b1b22',0],4:['#c8102a',2.085],5:['#1c1c24',14.6]},zA:{1:['#c8102a',2.42],2:['#24242c',2.48]},c:['#c8102a','#1b1b22']},
    {k:'punk',n:'PUNK-KARO',lv:9,f:'jessC',h:['k_suit','k_har','k_wing','k_fl','k_ring'],z:{1:['#1c1c22',1],2:['#1c1c22',1],3:['#d3202c',1],4:['#1c1c22',1],5:['#d3202c',1],7:['#d3202c',1]},c:['#d3202c','#1c1c22','#e8d23a']},
    {k:'latex',n:'LATEX-FLEDERMAUS',lv:14,f:'jessC',h:['k_arm','k_leg','k_top','k_zip','k_hot','k_mini','k_belt','k_glo','k_fl','k_ring'],z:{8:['#24242c',1],4:['#24242c',1],9:['#c3122c',1],5:['#c3122c',1],7:['#c3122c',1]},c:['#24242c','#c3122c']},
    {k:'tarn',n:'TARNKOMMANDO',lv:22,f:'jessC',h:['k_suit','k_har','k_wing','k_fl','k_hot'],z:{1:['#6b7a3c',4.5],3:['#6b7a3c',4.5],4:['#1d1f1a',1],5:['#e8a02a',1],7:['#e8a02a',1]},c:['#6b7a3c','#2c3020','#e8a02a']},
    {k:'disco',n:'GLITZER-DISCO',lv:28,f:'jessC',h:['k_suit','k_har','k_wing','k_mini','k_belt','k_shaft'],z:{1:['#c9d2e6',12.5],2:['#7a35d8',12.5],4:['#d8dcea',8.5],5:['#b06bff',1],6:['#b06bff',1],7:['#00e5ff',1]},c:['#dfe6f6','#7a35d8','#00e5ff']},
    {k:'engel',n:'GEFALLENER ENGEL',lv:36,f:'jessC',h:['k_arm','k_leg','k_top','k_zip','k_hot','k_mini','k_belt','k_glo','k_fl','k_ring'],z:{8:['#eceef6',1],4:['#eceef6',1],9:['#ff9a2e',8.5],5:['#ffd76a',1],7:['#ffc23a',1]},c:['#eceef6','#ffc23a']},
    {k:'chrom',n:'CHROMLACK',lv:42,z:{1:['#dfe6f4',8.085],2:['#1b1b22',0],4:['#dfe6f4',8.085],5:['#00e5ff',10.6]},zA:{1:['#dfe6f4',8.42],2:['#1b1b22',2.48]},c:['#dfe6f4','#00e5ff']},
    {k:'gold',n:'GOLDRAUSCH',lv:49,f:'jessC',h:['k_arm','k_leg','k_top','k_zip','k_hot','k_mini','k_belt','k_glo','k_fl','k_ring'],z:{8:['#ff9a2e',8.5],4:['#1b1b20',1],9:['#1b1b20',1],5:['#ffc23a',1],7:['#ffc23a',1]},c:['#ffc23a','#1b1b20']}],
  andi:[
    {k:'std',n:'BLAZER & BUXE',lv:0,c:['#17171c','#3f5f92']},
    {k:'batik',n:'BATIK-SHIRT',lv:0,z:{6:['#ff5fd0',6.25],1:['#2a3550',2.09],2:['#23252c',2.36]},c:['#ff5fd0','#39c8ff','#ffe600']},
    {k:'tarn',n:'TARN-SAKKO',lv:11,z:{1:['#6b7a3c',4.09],2:['#262820',2.36],6:['#17181c',2.25]},c:['#6b7a3c','#262820']},
    {k:'zirkus',n:'ZIRKUSDIREKTOR',lv:19,z:{1:['#b3121f',14.09],2:['#1a1a20',2.36],6:['#e9e4d8',2.25]},c:['#b3121f','#1a1a20','#e9e4d8']},
    {k:'warn',n:'WARNWESTEN-ANDI',lv:31,z:{1:['#d8ff2a',10.09],2:['#ff7a1a',2.36],6:['#17181c',2.25]},c:['#d8ff2a','#ff7a1a']},
    {k:'gold',n:'DISCO-GOLD',lv:45,z:{1:['#ffb82a',12.09],2:['#17171c',2.36],6:['#17181c',2.25],3:['#ff9a2e',8.107]},c:['#ffb82a','#17171c']}],
  dimitri:[
    {k:'std',n:'ROTER STREIFEN',lv:0,c:['#17171c','#e2670f']},
    {k:'speed',n:'GRÜNER BLITZ',lv:0,z:{1:['#12803e',2.095],2:['#17181d',2.5]},c:['#12803e','#17181d']},
    {k:'tarn',n:'STADTTARN',lv:13,z:{1:['#a4abb4',4.095],2:['#1c1d23',2.5]},c:['#a4abb4','#1c1d23']},
    {k:'schnee',n:'SCHNEESTURM',lv:21,z:{1:['#e8ecf4',2.095],2:['#dfe4ee',2.5],3:['#c8102a',2.14]},c:['#e8ecf4','#c8102a']},
    {k:'laser',n:'LASERMANN',lv:33,z:{1:['#16161e',2.095],2:['#39ff5a',10.5],5:['#39ff5a',10.075]},c:['#16161e','#39ff5a']},
    {k:'gold',n:'GOLD-DJ',lv:47,z:{1:['#ff9a2e',8.095],2:['#17171c',2.5],5:['#ff9a2e',8.075],3:['#ff9a2e',8.14]},c:['#ffc23a','#17171c']}],
  gio:[
    {k:'std',n:'WALDSCHRAT',lv:0,c:['#6f4526','#1c1d23']},
    {k:'batik',n:'BATIK-HOODIE',lv:0,z:{1:['#ffb02e',6.31],3:['#7a35d8',2.33],5:['#ffe600',10.3]},c:['#ff5f8a','#39c8ff','#ffe600']},
    {k:'tarn',n:'PILZJÄGER',lv:7,z:{1:['#66753a',4.31],3:['#66753a',4.33],2:['#23251d',2.115]},c:['#66753a','#23251d']},
    {k:'fliegen',n:'FLIEGENPILZ',lv:17,z:{1:['#c3161c',2.31],3:['#c3161c',2.33],2:['#e6dfcc',2.115],5:['#f4efe0',14.3]},c:['#c3161c','#f4efe0']},
    {k:'lila',n:'ZAUBERPILZ',lv:26,z:{1:['#5c2a9a',2.31],3:['#5c2a9a',2.33],5:['#39ff5a',10.3]},c:['#5c2a9a','#39ff5a']},
    {k:'acid',n:'ACID-GEO',lv:39,z:{1:['#c8ff2a',10.31],3:['#17171c',2.33],5:['#ff2fd8',10.3]},c:['#c8ff2a','#ff2fd8']}]};
const FIT32S=Object.assign({jess:'std',andi:'std',dimitri:'std',gio:'std'},ls26('ff32Fit',{}));
const fit32Hero=k=>k==='jessA'?'jess':Object.prototype.hasOwnProperty.call(FIT32,k)?k:null;
function fit32Find(h,k){const L=FIT32[h];return L?L.find(f=>f.k===k)||L[0]:null;}
function fit32Open(f){return !f.lv||xp26L().lv>=f.lv;}
function fit32Cur(h){const f=fit32Find(h,FIT32S[h]);return f&&fit32Open(f)?f:FIT32[h]?FIT32[h][0]:null;}
const fit32Rdy=n=>!!(C32.img[n]&&C32.img[n].ok);
// Outfit auf eine Figur anwenden (Teile an/aus, Farbzonen)
function c32Fit(o,h,key){const c=o&&o.c32,f=fit32Find(h,key);if(!c||!f)return;const U=o.mat.userData.u.uZ.value,n=c.n;for(let i=1;i<12;i++)U[i].set(1,1,1,0);
  if(n==='jessC'){if(f.f!=='jessC')return;const hd=f.h||[];c32Dress(o,'fit:'+f.k,q=>hd.some(a=>q.startsWith(a)));}
  const z=n==='jessA'?f.zA:(n==='jessC')===(f.f==='jessC')?f.z:null;if(z)for(const i in z)c32Zone(o,+i,z[i][0],z[i][1]);}
// gewähltes Outfit überall: andere Figur (jessC), danach Farben; Jess trägt darin immer hohe Stiefel (Maße des Level-Outfits)
{const _cn=c32Name;c32Name=function(k,D){const h=C32.on&&k?fit32Hero(k):null;if(h&&!C32.raw){const f=fit32Cur(h);if(f&&f.f&&fit32Rdy(f.f))return f.f;}return _cn(k,D);};}
{const _n=c32New;c32New=function(n,D,k,opt){return _n.call(this,n,n==='jessC'?DES.jess:D,k,opt);};}
{const _cl=c32Look;c32Look=function(o,D,k,v){_cl(o,D,k,v);const h=fit32Hero(k);if(h){const f=fit32Cur(h);if(f)c32Fit(o,h,f.k);}};}
// Figuren aus allen Zwischenspeichern werfen, damit sie im neuen Outfit entstehen
function fit32Free(o){try{if(o.grp.parent)o.grp.parent.remove(o.grp);if(o.mesh.skeleton)o.mesh.skeleton.dispose();}catch(e){}}
function fit32Refresh(h){const K=h==='jess'?['jess','jessA']:[h],on=k=>K.includes(k);
  for(const[ent,o]of Array.from(g3E.map))if(on(o.k))g3FigFree(ent,o);
  for(const pk in g3E.pool)if(on(pk.split('|')[0])){g3E.pool[pk].forEach(fit32Free);delete g3E.pool[pk];}
  for(const k of K){if(SPR3.figs[k]){fit32Free(SPR3.figs[k]);delete SPR3.figs[k];}delete _port3[k];}
  if(GHOST.k&&on(GHOST.k)){for(const g of GHOST.list)fit32Free(g.o);GHOST.list=[];GHOST.k=null;}
  if(typeof STA!=='undefined'&&STA.figs)for(const a in STA.figs)if(STA.figs[a]&&on(STA.figs[a].k)){fit32Free(STA.figs[a]);delete STA.figs[a];}
  if(typeof X32!=='undefined'&&X32.gpool)for(const pk in X32.gpool)if(on(pk.split('|')[0]))delete X32.gpool[pk];
  try{if(state!=='MENU')drawFace();}catch(e){}}
function fit32Wear(h,k){const f=fit32Find(h,k);if(!f||!fit32Open(f))return false;const go=()=>{FIT32S[h]=f.k;ss26('ff32Fit',FIT32S);fit32Refresh(h);};
  if(f.f&&!fit32Rdy(f.f)){const I=c32Img(f.f);if(I)I.p.then(()=>{if(fit32Rdy(f.f))go();});else return false;}else go();return true;}
// Beim Start: die Club-Figur nur laden, wenn eines ihrer Outfits getragen wird
{const _ca=c32All;c32All=function(){const f=fit32Cur('jess'),nd=f&&f.f==='jessC';return _ca().filter(n=>n!=='jessC'||nd);};}
// ---------- Garderobe: große, drehbare 3D-Ansicht im Menü ----------
const GD32={on:false,h:'jess',k:'std',rot:.35,vr:0,tilt:0,z:0,zT:0,pose:'idle',figs:{},cur:null,t:0,drag:null,x:1500,idle:0,grin:0,ptr:new Map(),pin:0};
{const st=document.createElement('style');st.id='st32gd';st.textContent=`
#menu.gd32{visibility:hidden}#gd32{position:fixed;inset:0;z-index:41;font-family:var(--f);color:var(--txt);touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}#gd32[hidden]{display:none}#gd32:active{cursor:grabbing}
.g32p{position:absolute;right:calc(10px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));bottom:calc(10px + env(safe-area-inset-bottom,0px));width:min(46%,430px);display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:18px;background:linear-gradient(180deg,rgba(24,10,46,.82),rgba(8,3,20,.88));border:1px solid rgba(255,47,122,.5);box-shadow:0 20px 60px rgba(0,0,0,.55);cursor:default;touch-action:auto}
.g32h{display:flex;align-items:center;justify-content:space-between;gap:8px}.g32h b{font-family:var(--fd);font-weight:400;font-size:clamp(20px,2.6vw,32px);letter-spacing:.05em;color:#fff;text-shadow:0 0 18px var(--pink);line-height:1}
.g32t{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.g32t button{font-family:var(--fd);font-size:clamp(12px,1.3vw,16px);letter-spacing:.03em;padding:.55em .2em;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#d8cdf0;cursor:pointer;min-height:36px}
.g32t button[aria-pressed="true"]{color:#07020f;background:var(--hc);border-color:var(--hc);box-shadow:0 0 18px var(--hc)}
.g32l{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:6px;touch-action:pan-y;padding-right:2px}
.g32o{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;text-align:left;padding:.55em .8em;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.28);color:#fff;font-family:var(--f);font-size:clamp(11px,1.15vw,14px);cursor:pointer;min-height:40px;flex:0 0 auto}
.g32o i{display:flex}.g32o i u{width:15px;height:15px;border-radius:50%;margin-left:-5px;border:1.5px solid rgba(255,255,255,.75)}.g32o i u:first-child{margin-left:0}.g32o small{font-family:var(--fm);font-size:.78em;color:var(--dim);white-space:nowrap}
.g32o[aria-pressed="true"]{border-color:var(--cyan);background:rgba(0,229,255,.14);box-shadow:0 0 16px rgba(0,229,255,.25)}.g32o.on small{color:#28e07a}.g32o.lk{color:#a99bc6}.g32o.lk small{color:#ffcf5a}
.g32g{font-family:var(--fd);font-size:clamp(15px,1.7vw,20px);letter-spacing:.06em;border:0;border-radius:999px;padding:.6em 1em;background:linear-gradient(135deg,#ffe600,#ff9a1a);color:#07020f;cursor:pointer;min-height:42px}.g32g:disabled{background:rgba(255,255,255,.12);color:#cbbfe4;cursor:default}
.g32v{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));display:flex;gap:6px;flex-wrap:wrap;max-width:50%}.g32v .tb{font-size:clamp(10px,1vw,12px);padding:.6em .95em;min-height:36px;background:rgba(10,4,24,.72)}.g32v .tb[aria-pressed="true"]{border-color:var(--cyan);color:var(--cyan)}
.g32i{position:absolute;left:calc(14px + env(safe-area-inset-left,0px));top:calc(12px + env(safe-area-inset-top,0px));font-family:var(--fm);font-size:clamp(9px,1vw,12px);color:#d8cdf0;text-shadow:0 1px 4px #000;pointer-events:none;max-width:48%}.g32i b{display:block;font-family:var(--fd);font-weight:400;font-size:clamp(20px,3.2vw,42px);line-height:1;color:#fff;letter-spacing:.03em;text-shadow:0 3px 0 rgba(0,0,0,.45),0 0 22px var(--hc)}
#gd32 .gpf{outline:3px solid #fff200;outline-offset:2px}#bGd32{display:block;margin:.55em auto 0;border-color:var(--pink);font-size:clamp(10px,1.1vw,13px);padding:.65em 1.3em}#pv{cursor:pointer}
@media (orientation:portrait){.g32p{left:10px;right:10px;width:auto;top:auto;height:50%}.g32v{bottom:calc(50% + 22px);max-width:100%}.g32i{max-width:90%}}
@media (max-height:460px){.g32p{padding:8px 10px;gap:6px}.g32o{padding:.35em .7em;min-height:34px}.g32t button{padding:.35em .2em;min-height:32px}.g32g{padding:.4em 1em;min-height:36px}}
`;document.head.appendChild(st);}
{const d=document.createElement('div');d.id='gd32';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML='<div class="g32i"><b></b><span></span></div><div class="g32v"></div><div class="g32p"><div class="g32h"><b></b><button class="tb g32x" type="button">✕</button></div><div class="g32t"></div><div class="g32l"></div><button class="g32g" type="button"></button></div>';document.body.appendChild(d);
  d.querySelector('.g32x').addEventListener('click',()=>gd32Close());d.querySelector('.g32g').addEventListener('click',()=>{const f=fit32Find(GD32.h,GD32.k);if(!fit32Open(f))return;if(fit32Wear(GD32.h,GD32.k)){GD32.grin=150;try{SFX.good();}catch(e){}setTimeout(gd32Fill,30);gd32Fill();}});
  const P0=d.querySelector('.g32p');P0.addEventListener('pointerdown',e=>e.stopPropagation());
  // Ziehen = drehen und kippen, zwei Finger oder Mausrad = Zoom
  d.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();try{d.setPointerCapture(e.pointerId);}catch(x){}GD32.ptr.set(e.pointerId,[e.clientX,e.clientY]);GD32.idle=0;GD32.pin=0;});
  d.addEventListener('pointermove',e=>{const p=GD32.ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;GD32.idle=0;
    if(GD32.ptr.size>1){const L=[...GD32.ptr.values()],q=Math.hypot(L[0][0]-L[1][0],L[0][1]-L[1][1]);if(GD32.pin)GD32.zT=Math.max(0,Math.min(1,GD32.zT+(q-GD32.pin)*.004));GD32.pin=q;gd32Btn();return;}
    GD32.rot+=dx*.011;GD32.vr=dx*.011;GD32.tilt=Math.max(-.35,Math.min(.75,GD32.tilt+dy*.004));});
  const up=e=>{GD32.ptr.delete(e.pointerId);GD32.pin=0;};d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);
  d.addEventListener('wheel',e=>{if(e.target.closest('.g32p'))return;e.preventDefault();GD32.zT=Math.max(0,Math.min(1,GD32.zT-e.deltaY*.0012));gd32Btn();},{passive:false});}
const GD32V=[['v0','GANZ'],['v1','GESICHT'],['idle','LÄSSIG'],['dance','TANZEN'],['hakk','HAKKEN'],['arms','WAFFE']],GD32C={jess:'#ff2f7a',andi:'#28e07a',dimitri:'#00e5ff',gio:'#ffe600'};
function gd32Btn(){const v=document.querySelector('#gd32 .g32v');if(!v)return;v.querySelectorAll('button').forEach(b=>{const k=b.dataset.k;b.setAttribute('aria-pressed',String(k==='v0'?GD32.zT<.5:k==='v1'?GD32.zT>=.5:GD32.pose===k));});}
function gd32Fill(){const d=$('gd32');if(!d||!GD32.on)return;const h=GD32.h,f=fit32Find(h,GD32.k),cur=fit32Cur(h),X=xp26L();d.style.setProperty('--hc',GD32C[h]);
  d.querySelector('.g32h b').textContent=tr('GARDEROBE');d.querySelector('.g32x').setAttribute('aria-label',tr('ZURÜCK'));d.querySelector('.g32i b').textContent=HERO[h].name;d.querySelector('.g32i span').textContent=tr(f.n)+' · '+tr('ZIEHEN = DREHEN');
  const t=d.querySelector('.g32t');t.innerHTML='';for(const k of['jess','andi','dimitri','gio']){const b=document.createElement('button');b.type='button';b.textContent=HERO[k].name;b.style.setProperty('--hc',GD32C[k]);b.setAttribute('aria-pressed',String(k===h));b.addEventListener('click',()=>{GD32.h=k;GD32.k=fit32Cur(k).k;GD32.t=0;gd32Fill();});t.appendChild(b);}
  const l=d.querySelector('.g32l'),y=l.dataset.h===h?l.scrollTop:0;l.dataset.h=h;l.innerHTML='';for(const q of FIT32[h]){const b=document.createElement('button'),op=fit32Open(q);b.type='button';b.className='g32o'+(q===cur?' on':'')+(op?'':' lk');b.setAttribute('aria-pressed',String(q===f));
    b.innerHTML='<i>'+q.c.map(c=>'<u style="background:'+c+'"></u>').join('')+'</i><span></span><small></small>';b.children[1].textContent=tr(q.n);b.children[2].textContent=q===cur?'✔ '+tr('GETRAGEN'):op?tr('FREI'):tr('STUFE')+' '+q.lv;
    b.addEventListener('click',()=>{GD32.k=q.k;GD32.grin=110;if(q.f)c32Img(q.f);gd32Fill();});l.appendChild(b);}l.scrollTop=y;
  const g=d.querySelector('.g32g'),op=fit32Open(f);g.disabled=!op||f===cur;g.textContent=f===cur?tr('WIRD GETRAGEN'):op?tr('ANZIEHEN'):tr('AB CREW-RUF STUFE {}').replace('{}',f.lv)+' ('+tr('DU')+': '+X.lv+')';
  const v=d.querySelector('.g32v');if(!v.children.length||v.dataset.l!==(typeof LANG!=='undefined'?LANG:'')){v.dataset.l=typeof LANG!=='undefined'?LANG:'';v.innerHTML='';for(const[k,n]of GD32V){const b=document.createElement('button');b.type='button';b.className='tb';b.dataset.k=k;b.textContent=tr(n);b.addEventListener('click',()=>{if(k==='v0')GD32.zT=0;else if(k==='v1')GD32.zT=1;else GD32.pose=k;GD32.idle=0;gd32Btn();});v.appendChild(b);}}gd32Btn();}
function gd32Open(h){if(state!=='MENU'||!G3.ok)return;GD32.on=true;GD32.h=h||hero;GD32.k=fit32Cur(GD32.h).k;GD32.t=0;GD32.z=GD32.zT=0;GD32.rot=.35;GD32.tilt=0;GD32.pose='idle';GD32.ptr.clear();$('menu').classList.add('gd32');$('gd32').hidden=false;c32Img('jessC');gd32Fill();
  if(typeof GPD!=='undefined'&&GPD.seen)setTimeout(()=>{const b=document.querySelector('#gd32 .g32o[aria-pressed="true"]');if(b)gpFocus(b);},30);}
function gd32Close(){if(!GD32.on)return;GD32.on=false;for(const k in GD32.figs)G3.scene.remove(GD32.figs[k].grp);GD32.cur=null;$('gd32').hidden=true;$('menu').classList.remove('gd32');gd32Lab();const b=$('bGd32');if(b&&typeof GPD!=='undefined'&&GPD.seen)gpFocus(b);}
// Figur der Garderobe (je Körper eine, Outfit wird umgezogen)
function gd32Fig(){const h=GD32.h,f=fit32Find(h,GD32.k),n=f.f&&fit32Rdy(f.f)?f.f:h;let o=GD32.figs[n];if(!o){C32.raw=1;try{o=n==='jessC'?c32New(n,DES.jess,'jess',{face:1}):fig3New(DES[h],h,{face:1});}finally{C32.raw=0;}o.mesh.castShadow=true;GD32.figs[n]=o;o._f32='';}
  if(o._f32!==f.k&&(!f.f||n===f.f)){o._f32=f.k;c32Fit(o,h,f.k);}return o;}
function gd32Pose(o){const t=G3.t*60,p=GD32.pose,cy=(P,n,s)=>{const i=Math.floor(s),f=s-i;return lerpPose(P(((i%n)+n)%n,n),P((((i+1)%n)+n)%n,n),f);};
  if(p==='dance')return cy(POSE.dance,6,t/9);if(p==='hakk')return cy(POSE.hakk,8,t/4.2);const q=cy(POSE.idle,8,t/8);const w=Math.sin(t*.022);return p==='arms'?q:Object.assign({},q,{lean:(q.lean||0)*.5+.01*w,af:{u:.03+.03*w,e:.15+.03*w},ab:{u:-.05-.03*w,e:.13},lf:{t:.13,k:.12,f:0},lb:{t:-.10,k:.05,f:0}});}
function gd32Draw(){const G=GD32,c=G3.cam,h=G.h;G.t++;G.idle++;if(!G.ptr.size){G.rot+=G.vr;G.vr*=.93;if(G.idle>200)G.rot+=(.35+Math.sin((G.idle-200)*.012)*.75-G.rot)*.012;}G.z+=(G.zT-G.z)*.10;const z=G.z*G.z*(3-2*G.z);
  g3SetView(G.x-420,-60,840,472);g3UpdWorld();g3LightsTick();let ff=null;try{ff=kcFrontFill();}catch(e){}if(ff)ff.visible=true;
  const o=gd32Fig();if(G.cur!==o){if(G.cur)G3.scene.remove(G.cur.grp);G.cur=o;o.sm=null;G3.scene.add(o.grp);G.sq=null;}
  const aim=G.pose==='arms'?{th:Math.sin(G3.t*.7)*.18}:null,near=G.zT>.5,cool=G.pose==='idle'&&typeof m32Stance==='function'&&!(near&&h==='dimitri');if(!G.sq)G.sq={ph:1,pr:null,fi:undefined,g:0};M32.st[h]=M32.st[h]||G.sq;
  if(G.sq.g>0)G.sq.g--;else if(G.t%340===300)G.sq.g=170;o.fist=cool?M32.st[h].fi:undefined;fig3HideItems(o);fig3Pose(o,g3SmoothPose(o,gd32Pose(o),.3),true,aim);if(cool&&o.c32)m32Stance(o,h,G.t,G.sq.g>0&&!near);else if(o.c32)for(const i of[36,37,38,39])o.bones[i].quaternion.identity();if(typeof m32Soft==='function')m32Soft(o,G.sq,aim||G.pose==='hakk'?.5:.22);
  fig3Place(o,G.x,GROUND,G3HZ,1,1);o.grp.rotation.y=-Math.PI/2+G.rot;if(aim)g3HeroItems(o,h,{arms:true},aim);
  // Kopf und Augen bleiben beim Drehen möglichst lange bei der Kamera
  {let r=Math.atan2(Math.sin(G.rot),Math.cos(G.rot));const f=Math.abs(r)<1.35?1:Math.max(0,1-(Math.abs(r)-1.35)/.5),hy=Math.max(-.75,Math.min(.75,-r*.72))*f*(G.pose==='dance'||G.pose==='hakk'?.4:1);G.hd=(G.hd||0)+(hy-(G.hd||0))*.12;_c32q.setFromAxisAngle(_c32v.set(0,1,0),G.hd);o.bones[2].quaternion.premultiply(_c32q);if(o.c32){const b=c32Blick(o,c.position,.34,.62);o.c32.look=[b[0]*f,b[1]*f];}}
  if(G.grin>0)G.grin--;fig3Expr(o,{mouth:G.grin>0?'grin':'closed',eyes:h==='jess'?.1:0,raise:G.grin>90?.5:0});o.mat.userData.u.uRimB.value=1.9;
  // Kamera: Ganzkörper bis Gesicht im freien Bereich neben (quer) oder über (hoch) der Leiste; Brennpunkt verschoben
  const st=$('g3d').getBoundingClientRect(),hb=o.bones[2].getWorldPosition(_c32v).y+6.6*(o.hs||1);G.hy=G.hy===undefined||G.t<3?hb:G.hy+(hb-G.hy)*.2;
  const pn=document.querySelector('#gd32 .g32p').getBoundingClientRect(),bt=document.querySelector('#gd32 .g32v').getBoundingClientRect(),land=innerWidth>=innerHeight,zx=land?Math.max(0,pn.left)/2:innerWidth/2,zt=land?innerHeight*.045:26,zb=bt.top-6,zh=Math.max(120,zb-zt);
  const kj=h==='jess',uh=(land?90:92)+((land?16.5:17.5)*(kj?1.32:1)-90)*z,k=zh/uh,ty=((land?90:92)/2-3)*(1-z)+(G.hy+(h==='dimitri'?.2:kj?-3.4:-.7))*z,d=400-315*z,tn=st.height/(2*k*d),el=G.tilt*(1-.35*z),asp=st.width/Math.max(1,st.height),V=c.position;
  V.set(G.x,Math.max(6,ty+Math.sin(el)*d+(1-z)*4),G3HZ+Math.cos(el)*d);c.lookAt(G.x,ty,G3HZ);c.updateMatrixWorld();
  const n=8,hh=n*tn,hw=hh*asp,sx=(zx-st.left)/st.width*2-1,sy=1-((zt+zb)/2-st.top)/st.height*2;c.projectionMatrix.makePerspective(-hw-hw*sx,hw-hw*sx,hh-hh*sy,-hh-hh*sy,n,c.far);c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  const f=G3.fx;f.hue=0;f.warp=0;f.red=0;f.chrom=0;f.flash=0;f.sat=1.12;f.bloom=.85+beatPulse()*.2;f.vign=.55;g3Render();}
{const _dm=drawMenu3D;drawMenu3D=function(){if(!GD32.on){return _dm.apply(this,arguments);}if(!G3.ok)return;G3.frame++;G3.t+=1/60;g3BuildWorld();if(!G3._menuHid){g3HideGame();G3._menuHid=1;}try{gd32Draw();}catch(e){if(!GD32.er){GD32.er=1;console.error('Garderobe',e);}}};}
{const _dp=drawPreview;drawPreview=function(){if(GD32.on)return;return _dp.apply(this,arguments);};}
// Knopf unter der Menü-Vorschau; auch ein Tipp auf die Vorschau öffnet die Garderobe
function gd32Lab(){const b=$('bGd32');if(b){const f=fit32Cur(hero);b.textContent=tr('GARDEROBE')+' · '+tr(f?f.n:'');}}
{const pv=$('pv');if(pv&&!$('bGd32')){const b=document.createElement('button');b.id='bGd32';b.type='button';b.className='tb';pv.parentNode.insertBefore(b,pv.nextSibling);b.addEventListener('click',()=>gd32Open(hero));pv.addEventListener('click',()=>gd32Open(hero));document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>setTimeout(gd32Lab,0)));}}
{const _ms=m26MenuSync;m26MenuSync=function(){const r=_ms.apply(this,arguments);try{gd32Lab();}catch(e){}return r;};}
window.addEventListener('keydown',e=>{if(!GD32.on)return;const k=e.key;if(k==='Escape'||k==='Esc'){e.preventDefault();e.stopImmediatePropagation();gd32Close();return;}if(k==='ArrowLeft'||k==='ArrowRight'){GD32.rot+=k==='ArrowLeft'?-.25:.25;GD32.idle=0;}e.stopImmediatePropagation();},true);
{const _mo=gpMenuOpen;gpMenuOpen=function(){return GD32.on||_mo.apply(this,arguments);};}
{const _me=gpMenuEls;gpMenuEls=function(){if(!GD32.on)return _me.apply(this,arguments);const L=[];document.querySelectorAll('#gd32 button').forEach(el=>{if(el.hidden||el.disabled)return;const r=el.getBoundingClientRect();if(r.width>2&&r.height>2)L.push(el);});return L;};}
{const _mb=gpMenuBtn;gpMenuBtn=function(i){if(!GD32.on)return _mb.apply(this,arguments);if(i===1)gd32Close();else if(i===9){const g=document.querySelector('#gd32 .g32g');if(g&&!g.disabled)g.click();}else if(i===0){const L=gpMenuEls(),cur=document.activeElement;if(L.includes(cur))cur.click();else if(L[0])gpFocus(L[0]);}};}
