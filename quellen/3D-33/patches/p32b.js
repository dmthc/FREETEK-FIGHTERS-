// ================= Stand 3D-32 · Teil B: NEUE GEGNER IM RIG-STURM (POLIZEIHUNDE, LÄRMSCHUTZ-BEAMTER, REITERSTAFFEL) + ZIVILFAHNDER AUF DEM TEK-GELÄNDE =================
// Polizeihunde: rennen auf den Helden los, springen und beißen; mit Crew-Hunden gibt es eine Rauferei in der Staubwolke. Hunde werden nie
// verletzt: verlieren sie (oder sind ihre Lebenspunkte weg), rennen sie jaulend davon. Lärmschutz-Beamter: läuft vor die Boxen, misst den
// Pegel und dreht die Musik runter, bis er liegt gibt es keinen Beat-Bonus. Reiterstaffel: Bulle zu Pferd, reitet Attacken und schlägt mit
// dem langen Knüppel; stirbt der Reiter, fliegt der Kopf weg, eine große Blutfontäne schießt aus dem Hals und das Pferd rennt unverletzt davon.
// Zivilfahnder (nur Story, freies Gelände): mischen sich unters Partyvolk, spionieren und fotografieren. Enttarnen = Bonus, danach vom Tek jagen.
const X32B={dogO:new Map(),dogPool:[],horseO:new Map(),horsePool:[],horses:[],fights:[],cloudPool:[],muteOn:false,musN:null,n:{pdog:0,laerm:0,reiter:0,zivi:0},k:{pdog:0,laerm:0,reiter:0,zivi:0}};
ENEMY.pdog={hp:44,w:20,h:34,spd:1.7,head:[12,-30,6],score:180};
ENEMY.laerm={hp:64,w:22,h:76,spd:.95,head:[3,-76,6.5],score:450};
ENEMY.reiter={hp:150,w:34,h:120,spd:1.2,head:[3,-114,7],score:700};
X32_TYPES.laerm=1;
const X32B_NEW={pdog:1,laerm:1,reiter:1};
{const _es=ES;ES=function(e){if(e&&X32B_NEW[e.type])return SPR.cop;return _es.apply(this,arguments);};}
// Zähler für Erfolge (Teil E hängt sich hier ein)
function x32bCount(k){X32B.k[k]=(X32B.k[k]||0)+1;}
const _x32bv=T3?new T3.Vector3():null,_x32bw=T3?new T3.Vector3():null;
// ---------- Klänge (berechnet wie die übrigen Effekte) ----------
function gNeigh32(sr,seed){const N=Math.floor(1.3*sr),x=new Float32Array(N),F=[[1100,3,1],[2300,4,.65],[3600,5,.3]];
  zVoice(x,sr,0,.17,{f0:620,f1:1180,F,br:.25,at:.01,hold:.15,dT:.05,seed});
  for(let i=0;i<11;i++){const s=Math.floor((.15+i*.085)*sr),k=i/10,hi=1160-520*k,lo=hi*.85;zVoice(x,sr,s,.1,{f0:i%2?lo:hi,f1:i%2?hi:lo,F,br:.3,at:.004,hold:.07,dT:.03,a:1-.5*k,seed:seed+i+1,jit:.04});}
  zNoise(x,sr,Math.floor(1.08*sr),.2,{f0:900,f1:300,q:1.5,type:'bp',a:.35,dT:.08,seed:seed+20});
  zSat(x,1.4);return sfxSpace(x,sr,{refl:[[.021,.25],[.043,.16],[.071,.1]],tF:1800,tA:.03,tT:.2},seed);}
function gYelp32(sr,seed){const N=Math.floor(.62*sr),x=new Float32Array(N),F=[[900,3,1],[1900,4,.7],[3100,5,.3]];
  for(let i=0;i<3;i++){const f=1350-i*140;zVoice(x,sr,Math.floor(i*.17*sr),.13,{f0:f,f1:f*.62,F,br:.35,at:.003,hold:.05,dT:.035,a:1-i*.18,seed:seed+i,jit:.05});}
  zSat(x,1.5);return sfxSpace(x,sr,{refl:[[.016,.2],[.033,.12]],tF:1500,tA:.02,tT:.1},seed);}
function gShutter32(sr,seed){const N=Math.floor(.32*sr),x=new Float32Array(N);zModes(x,sr,0,[[4200,.5,.004],[6100,.3,.003]],{seed});zNoise(x,sr,0,.02,{f0:5000,f1:3000,q:2,type:'bp',a:.6,dT:.006,seed:seed+1});
  zModes(x,sr,Math.floor(.07*sr),[[3600,.45,.004],[5400,.25,.003]],{seed:seed+2});zNoise(x,sr,Math.floor(.07*sr),.02,{f0:4200,f1:2600,q:2,type:'bp',a:.5,dT:.006,seed:seed+3});
  zTone(x,sr,Math.floor(.1*sr),.18,2400,5200,.1,.08);return sfxSpace(x,sr,{refl:[[.011,.15],[.023,.09]],tA:0},seed);}
function gBeep32(sr){const N=Math.floor(.42*sr),x=new Float32Array(N);zTone(x,sr,0,.09,2093,2093,.5,.2);zTone(x,sr,Math.floor(.14*sr),.09,2093,2093,.5,.2);zTone(x,sr,Math.floor(.28*sr),.11,2637,2637,.55,.2);return x;}
function gHoof32(sr,seed){const N=Math.floor(.42*sr),x=new Float32Array(N);for(let i=0;i<3;i++){const s=Math.floor(i*.085*sr);zTone(x,sr,s,.08,150-i*12,70,.55,.03,{sT:.006});zNoise(x,sr,s,.04,{f0:1400,f1:500,q:1.2,type:'bp',a:.35,dT:.012,seed:seed+i});}zSat(x,1.3);return x;}
Object.assign(SFXG,{neigh:gNeigh32,yelp:gYelp32,shutter:gShutter32,beep32:gBeep32,hoof:gHoof32});
Object.assign(SFXV,{neigh:.2,yelp:.19,shutter:.3,beep32:.15,hoof:.3});
SFX_KEYS.push('neigh:1','yelp:1','shutter:1','beep32','hoof:1','neigh:2','yelp:2');
SFX.neigh=pan=>{if(!thr('ng32',700))return;sfxPlay(sfxV('neigh',2),SFXV.neigh,sfxR(.05),0,pan||0);};
SFX.yelp=()=>{if(!thr('yl32',260))return;sfxPlay(sfxV('yelp',2),SFXV.yelp,sfxR(.08),0,(Math.random()-.5)*.6);};
SFX.shutter=()=>{if(!thr('sh32',160))return;sfxPlay('shutter:1',SFXV.shutter,sfxR(.05));};
SFX.beep32=()=>{if(!thr('bp32',300))return;sfxPlay('beep32',SFXV.beep32,1);};
SFX.hoof=()=>{if(!thr('hf32',240))return;sfxPlay('hoof:1',SFXV.hoof,sfxR(.1));};
// ---------- Requisiten: Schallpegelmesser, Kamera ----------
WEAP3.x32meter=F=>{F.add(0,gRBox(2.6,5,2.2,.5),'#1e1e24',{p:[-.4,-1.8,0]});F.add(0,gRBox(7,3.8,2.8,.7),'#e2c21e',{p:[2.2,1.2,0]});
  F.add(0,gBox(3,1.6,.3),'#3aff6a',{p:[2,1.6,1.5],e:1.6});F.add(0,gCyl(.45,.45,7,6),'#1a1a1e',{p:[8.8,1.3,0],r:[0,0,Math.PI/2]});F.add(0,gEll(1.8,1.8,1.8,10,8),'#9a9aa8',{p:[13,1.3,0]});};
WEAP3.x32cam=F=>{F.add(0,gRBox(6.4,4.2,3,.8),'#16161a',{p:[1.2,1.6,0]});F.add(0,gCyl(1.7,1.9,3.4,12),'#26262c',{p:[5.6,1.6,0],r:[0,0,Math.PI/2]});
  F.add(0,gCyl(1.2,1.2,.3,12),'#6aa8ff',{p:[7.4,1.6,0],r:[0,0,Math.PI/2],e:.8});F.add(0,gRBox(2,1.6,2,.4),'#d8d8e0',{p:[.2,4.4,0],e:.3});};
// Lärmschutz-Beamter: Bullen-Figur mit gelber Warnweste (eigener Bauplan 'cop:laerm')
{const _cf=copF3;copF3=function(kind,fem){if(kind!=='laerm')return _cf.apply(this,arguments);const base=_cf('cop',false);
  return F=>{const m=MAT.cop,sv=m.vestP;m.vestP=RM('#9aa80e','#e2f21e','#f6ff8a');try{base(F);}finally{m.vestP=sv;}};};}
{const _gf=g3Fig;g3Fig=function(ent,D,key,opt){if(!key&&ent&&ent.rs&&ent.type==='laerm')key='cop:laerm';return _gf.call(this,ent,D,key,opt);};}
// ---------- Einplanen: welcher Bulle eines Sturms wird zu Hund, Beamtem oder Reiter ----------
function x32bPlan(e){const L=lvl|0,need=e.need,free=[];for(let i=1;i<need-1;i++)free.push(i);const P0={},take=(a,b)=>{const c=free.filter(i=>i>=a&&i<=b);if(!c.length)return-1;const i=c[ri(0,c.length-1)];free.splice(free.indexOf(i),1);return i;};
  if(Math.random()<.5+L*.06){const i=take(1,Math.min(4,need-2));if(i>=0)P0[i]='laerm';}
  if(Math.random()<(L>=1?.5:.32)+(RS.r&&RS.r.n>=1?.15:0)){const i=take(2,need-2);if(i>=0)P0[i]='reiter';}
  if(Math.random()<.68){const n=(Math.random()<.5?2:1)+(L>=3?1:0);for(let k=0;k<n;k++){const i=take(1,need-2);if(i>=0)P0[i]='pdog';}}
  return P0;}
function x32bMorph(o,t){const D=ENEMY[t],k=o.maxHp/((ENEMY[o.type]||D).hp||1),r=RS.r,B=RS.box;o.type=t;o.w=D.w;o.h=D.h;o.hp=o.maxHp=D.hp*k;o.fem=0;o.shield=0;o.sayT=0;o.stT=0;o.cool=ri(40,80);o.spd=D.spd*rnd(.92,1.08);
  if(t==='pdog'){o.st='run';o.out=0;o.x=r.x+rnd(-.4,.4)*(B.x1-B.x0);o.rz=B.z1+rnd(14,30);o.ph=rnd(0,6);o.jy=0;SFX.bark();gzRun(o.rz,()=>popup(tr('POLIZEIHUND!'),o.x,o.y-64,'#ffd23a',8));}
  else if(t==='laerm'){o.st='walk';o.lz=null;o.mT=0;gzRun(o.rz,()=>popup(tr('LÄRMSCHUTZ!'),o.x,o.y-o.h-20,'#e2f21e',9));}
  else if(t==='reiter'){const s=Math.random()<.5?-1:1;o.out=0;o.x=P.x+s*rnd(330,400);o.rz=clamp(RS.hz-rnd(150,200),B.z1+40,RS.hz-60);o.st='walk';o.ang=s*.6;o.ph=0;o.rear=0;o.mv=0;
    SFX.neigh(s*.6);gzRun(o.rz,()=>popup(tr('REITERSTAFFEL!'),o.x,o.y-150,'#9ab8ff',10));}
  X32B.n[t]++;}
{const _sp=rsSpawn;rsSpawn=function(e){const n0=e.spawned,o=_sp.apply(this,arguments);
  try{if(o&&e.spawned>n0&&o.rs&&!o.roof&&(o.type==='cop'||o.type==='shield')){if(!e.x32bP)e.x32bP=x32bPlan(e);const t=e.x32bP[e.spawned-1];if(t)x32bMorph(o,t);}}catch(err){console.warn('X32B Einplanen',err);}
  return o;};}
// ---------- Gegner-Logik im Sturm ----------
{const _rc=rsCop;rsCop=function(o,hy){const r=typeof X32!=='undefined'?X32.run:null;
  if(o&&o.rs&&X32B_NEW[o.type]){if(r&&(r.hero||r.e===o)){if(o.flash>0)o.flash--;if(o.type==='laerm'&&r.e!==o&&!o.dead)x32Watch(o,r);return;}
    try{if(o.type==='pdog'){x32bDogAI(o);return;}if(o.type==='reiter'){x32bRiderAI(o);return;}if(o.type==='laerm'&&x32bLaermAI(o))return;}catch(err){console.warn('X32B Gegner',err);return;}}
  return _rc.apply(this,arguments);};}
// Hund: hin, knurren, springen, beißen, zurückweichen; Crew-Hund in der Nähe = Rauferei
function x32bDogAI(o){o.animT++;if(o.flash>0)o.flash--;if(o.cool>0)o.cool--;try{w28EnTick(o);}catch(_){}o.burn=0;o.gas=0;o.dogT=0;
  if(o.air){o.avy=(o.avy||0)-.42;o.ry=(o.ry||0)+o.avy;o.aRot=(o.aRot||0)+.18;o.mv=0;if(o.ry<=0){o.ry=0;o.air=0;o.avy=0;o.aRot=0;o.stun=Math.max(o.stun||0,20);gzRun(o.rz,()=>smoke(o.x,GROUND-2,3,'#3a2a44'));SFX.yelp();}o.y=GROUND-o.ry;return;}
  if(o.x32f){o.mv=0;return;}
  if(o.down>0){o.down--;o.stun=Math.max(o.stun||0,2);}
  if(o.stun>0){o.stun--;o.mv=0;o.jy=0;if(o.st==='lunge'){o.st='run';}return;}
  if(o.hurt>0){o.hurt--;rsMoveCop(o,o.kb||0,o.kbz||0);o.kb=(o.kb||0)*.82;o.kbz=(o.kbz||0)*.82;o.mv=0;o.jy=0;if(o.st==='lunge')o.st='back',o.stT=20;return;}
  let tx=P.x,tz=RS.hz,cd=null;
  if(typeof packOn==='function'&&packOn()&&PACK.dogs.length){let bd=280;for(const d of PACK.dogs){if(d.st==='x32f'||d.st==='bite'||d.st==='drag')continue;const dd=Math.hypot(d.x-o.x,d.z-o.rz);if(dd<bd){bd=dd;cd=d;}}}
  if(cd){tx=cd.x;tz=cd.z;if(Math.hypot(tx-o.x,tz-o.rz)<26){x32bFightStart(cd,o);return;}}
  const dx=tx-o.x,dz=tz-o.rz,dist=Math.hypot(dx,dz)||1,toT=Math.atan2(-dz,dx);
  if(o.st==='lunge'){o.stT--;if(o.stT>14){o.yaw=angLerp(o.yaw||0,toT,.3);o.mv=0;if(o.stT===30)gzRun(o.rz,()=>popup(tr('GRRR!'),o.x,o.y-50,'#ffd23a',7));return;}
    const k=(14-o.stT)/14;o.jy=Math.sin(clamp(k,0,1)*Math.PI)*16;rsMoveCop(o,o.ldx*6.4,o.ldz*6.4);o.mv=6.4;
    const hd=Math.hypot(P.x-o.x,RS.hz-o.rz);if(!o.bit&&hd<30&&GROUND-P.y<34&&P.dashT<=0&&P.inv<=0){o.bit=1;rsHurt(8,o.x,o.rz);SFX.bite();gzRun(RS.hz,()=>popup(tr(pick(['BISS!','HAPS!','AUA!'])),P.x,P.y-110,'#ff5a3a',8));}
    if(o.stT<=0){o.jy=0;o.st='back';o.stT=ri(26,40);o.cool=ri(50,90);}return;}
  if(o.st==='back'){o.stT--;o.yaw=angLerp(o.yaw||0,toT,.2);rsMoveCop(o,-dx/dist*2.2,-dz/dist*2.2);o.mv=2.2;if(o.stT<=0)o.st='run';return;}
  o.st='run';const sp=cd?4.2:(dist>70?3.6:2.4);if(dist>24){rsMoveCop(o,dx/dist*sp,dz/dist*sp);o.mv=sp;}else o.mv=0;o.yaw=angLerp(o.yaw||0,toT,.25);
  if(!cd&&dist<96&&dist>30&&o.cool<=0){o.st='lunge';o.stT=34;o.bit=0;o.ldx=dx/dist;o.ldz=dz/dist;SFX.growl();}
  if(T%90===(o.id||0)%90&&Math.random()<.4){SFX.bark();gzRun(o.rz,()=>popup(tr(pick(['WUFF!','WAU!','KLÄFF!'])),o.x,o.y-52,'#ffd23a',6));}}
// Rauferei Crew-Hund gegen Polizeihund (Staubwolke, Fell fliegt, der Crew-Hund gewinnt immer)
function x32bFightStart(d,e){if(e.x32f||e.dead||d.st==='x32f')return;const F={d,e,t:0,dur:ri(78,104),x:(d.x+e.x)/2,z:(d.z+e.rz)/2,c:null};X32B.fights.push(F);
  d.st='x32f';d.tgt=e;d.t=0;e.x32f=F;e.st='fight';e.jy=0;SFX.growl();SFX.bark();shakeIt(3);gzRun(F.z,()=>popup(tr('HUNDEKAMPF!'),F.x,GROUND-74,'#ffe8c0',10));styAdd(40,'hund');}
function x32bFightTick(F){const d=F.d,e=F.e;F.t++;
  if(e.dead||e.gone||!enemies.includes(e)||!PACK.dogs.includes(d)||!rsAct()){x32bFightEnd(F,0);return;}
  const a=F.t*.55;d.x=F.x+Math.cos(a)*7;d.z=F.z+Math.sin(a)*5;d.vx=d.vz=0;d.mode='bite';d.ph+=.4;d.yaw=Math.atan2(-(e.rz-d.z),(e.x-d.x)||.01);d.jy=Math.abs(Math.sin(F.t*.7))*5;
  e.x=F.x-Math.cos(a)*7;e.rz=F.z-Math.sin(a)*5;e.yaw=Math.atan2(-(d.z-e.rz),(d.x-e.x)||.01);e.jy=Math.abs(Math.cos(F.t*.7))*5;e.mv=0;
  if(F.t%16===0)gzRun(F.z,()=>popup(tr(pick(['WUFF!','GRRR!','KAI!','WAU!','*BEISS*','FELL FLIEGT!','KNURR!'])),F.x+rnd(-20,20),GROUND-60-rnd(0,20),pick(['#ffe8c0','#ffd23a','#ffffff']),7));
  if(F.t%5===0)for(let i=0;i<3;i++)parts.push({x:F.x+rnd(-10,10),y:GROUND-rnd(8,26),vx:rnd(-2.4,2.4),vy:-rnd(1,3),g:.12,life:ri(20,34),max:34,c:pick(['#4a2e16','#b98048','#8a5a32','#d8d0c4']),s:2,fade:1,_z:F.z+rnd(-4,4),_gz:1,_rs:1});
  if(F.t%24===0)SFX.bark();if(F.t%30===12)SFX.growl();if(F.t%20===8)SFX.bite();
  if(F.t>=F.dur)x32bFightEnd(F,2);}
function x32bFightEnd(F,res){if(F.done)return;F.done=1;const d=F.d,e=F.e;if(e&&e.x32f===F)e.x32f=null;if(F.c){x32bCloudFree(F.c);F.c=null;}
  if(d&&d.st==='x32f'){d.jy=0;d.tgt=e;packDone(d,1);}
  if(res===2&&e&&!e.dead&&!e.gone){gzRun(F.z,()=>popup(tr('CREW-HUND GEWINNT!'),F.x,GROUND-92,'#28e07a',9));e.st='run';gzRun(e.rz,()=>killEnemy(e,'flee',d&&d.x<e.x?1:-1));}}
// Crew-Hunde: Polizeihunde zuerst; Reiter lassen sie in Ruhe; nie einen Polizeihund zerfleischen
{const _pf=packFree;packFree=function(e){if(e&&e.rs&&(e.type==='reiter'||(e.type==='pdog'&&(e.x32f||e.dead))))return false;return _pf.apply(this,arguments);};}
{const _pp=packPick;packPick=function(d){if(packSt()){let best=null,bd=640;for(const e of enemies){if(e.type!=='pdog'||!e.rs||e.dead||e.gone||e.x32f||PACK.dogs.some(q=>q!==d&&q.tgt===e))continue;const dd=Math.hypot(e.x-d.x,e.rz-d.z);if(dd<bd){bd=dd;best=e;}}if(best)return best;}
  return _pp.apply(this,arguments);};}
{const _pt=packTear;packTear=function(d,e,last){if(e&&e.type==='pdog'){x32bFightStart(d,e);return;}return _pt.apply(this,arguments);};}
{const _pk=packTick;packTick=function(){
  if(packOn()&&packSt())for(const d of PACK.dogs){const e=d.tgt;if(!e||e.type!=='pdog'||e.dead||e.x32f)continue;
    if(d.st==='bite'||d.st==='drag'){e.stun=0;e.dogT=0;x32bFightStart(d,e);continue;}if(d.st==='run'&&Math.hypot(e.x-d.x,e.rz-d.z)<30)x32bFightStart(d,e);}
  _pk.apply(this,arguments);
  if(X32B.fights.length){for(const F of X32B.fights.slice())if(!F.done)x32bFightTick(F);X32B.fights=X32B.fights.filter(F=>!F.done);}};}
// Lärmschutz-Beamter: zur Rig-Front, Pegel messen, vor dem Helden zurückweichen (Treffer, Luft, Betäubung usw. laufen wie bei jedem Bullen)
function x32bLaermAI(o){if(o.air||o.hurt>0||o.stun>0||o.down>0||o.burn>0||o.out>0||o.dogT||o.x32pan||o.grabbed||o.st==='grab'||o.climb>0||o.disco>0)return false;
  o.animT++;if(o.flash>0)o.flash--;if(o.cool>0)o.cool--;const r=RS.r,B=RS.box;
  if(!o.lz)o.lz={x:clamp(r.x+rnd(-80,80),B.x0+20,B.x1-20),z:B.z1+rnd(26,54)};
  const dx=P.x-o.x,dz=RS.hz-o.rz,dist=Math.hypot(dx,dz)||1,toH=Math.atan2(-dz,dx);
  if(dist<84){o.st='walk';rsMoveCop(o,-dx/dist*1.9,-dz/dist*1.9);o.yaw=angLerp(o.yaw||0,toH,.25);
    if(thr('lm32'+(o.id||0),1900))gzRun(o.rz,()=>popup(tr(pick(['NICHT SCHLAGEN!','ICH BIN NUR VOM ORDNUNGSAMT!','ICH MACH NUR MEINEN JOB!','DAS GIBT EINE ANZEIGE!'])),o.x,o.y-o.h-22,'#e2f21e',7));return true;}
  const mx=o.lz.x-o.x,mz=o.lz.z-o.rz,l=Math.hypot(mx,mz);
  if(l>12&&o.st!=='meas'){o.st='walk';rsMoveCop(o,mx/l*1.25,mz/l*1.25);o.yaw=angLerp(o.yaw||0,Math.atan2(-mz,mx),.2);return true;}
  if(o.st!=='meas'){o.st='meas';o.mT=0;}
  o.mT++;const toR=Math.atan2(-(B.z0-o.rz),(r.x-o.x)||.01);o.yaw=angLerp(o.yaw||0,o.mT%240<150?toR:toH,.08);
  if(o.mT===30&&!o.x32m){o.x32m=1;gzRun(o.rz,()=>popup(tr('PEGEL ZU HOCH! RUNTERDREHEN!'),o.x,o.y-o.h-26,'#e2f21e',9));SFX.beep32();}
  if(o.mT>30&&o.mT%110===0){SFX.beep32();gzRun(o.rz,()=>popup(pick([ri(104,121)+' dB!',tr('ZU LAUT!'),tr('LEISER!'),tr('NACHTRUHE!'),tr('RUHESTÖRUNG!')]),o.x,o.y-o.h-22,'#e2f21e',7));}
  if(o.mT%300===0)o.lz=null;
  return true;}
// Reiter: Kreisbahn in mittlerem Abstand, Aufbäumen und Attacke (Trampeln), Knüppelschlag aus nächster Nähe
function x32bRiderAI(o){o.animT++;if(o.flash>0)o.flash--;if(o.cool>0)o.cool--;try{w28EnTick(o);}catch(_){}o.air=0;o.down=0;o.kb=0;o.kbz=0;o.dogT=0;o.ry=0;o.y=GROUND;
  if(o.burn>0){o.burn--;if(T%3===0)parts.push({x:o.x+rnd(-7,7),y:GROUND-70-rnd(0,44),vx:rnd(-.3,.3),vy:-rnd(.6,1.4),g:-.01,life:16,max:16,c:pick(['#ff7a10','#ffd000','#ff3a10']),s:ri(2,3),fade:1,_z:o.rz,_gz:1,_rs:1});
    if(o.burn%9===0)gzRun(o.rz,()=>damageEnemy(o,o.burnD||3,false,1,'burn',o.x,GROUND-92));if(o.dead)return;}
  o.rear=Math.max(0,(o.rear||0)-.04);
  if(o.stun>0){o.stun--;o.mv=0;return;}
  if(o.hurt>0)o.hurt--;
  const dx=P.x-o.x,dz=RS.hz-o.rz,dist=Math.hypot(dx,dz)||1,toH=Math.atan2(-dz,dx);
  if(o.st==='tell'){o.stT--;o.mv=0;o.yaw=angLerp(o.yaw||0,toH,.12);o.rear=Math.min(.62,o.rear+.09);
    if(o.stT===32){SFX.neigh(clamp((o.x-P.x)/300,-1,1));gzRun(o.rz,()=>popup(tr(pick(['ATTACKE!','HÜH!','PLATZ DA!'])),o.x,o.y-152,'#9ab8ff',9));}
    if(o.stT<=0){o.st='charge';o.stT=54;o.cdx=dx/dist;o.cdz=dz/dist;o.hitH=0;}return;}
  if(o.st==='charge'){o.stT--;const sp=5.6;rsMoveCop(o,o.cdx*sp,o.cdz*sp);o.mv=sp;o.yaw=Math.atan2(-o.cdz,o.cdx);if(T%4===0)gzRun(o.rz,()=>smoke(o.x-o.cdx*22,GROUND-3,1,'#4a3a2a'));if(T%14===0)SFX.hoof();
    if(!o.hitH&&dist<36&&GROUND-P.y<30&&P.inv<=0&&P.dashT<=0){o.hitH=1;rsHurt(20,o.x,o.rz);RS.kx=o.cdx*8;RS.kz=o.cdz*8;shakeIt(9);gzRun(RS.hz,()=>popup(tr(pick(['NIEDERGERITTEN!','HUFTRITT!','ÜBERRANNT!'])),P.x,P.y-120,'#ff5a3a',9));}
    if(o.stT<=0||(o.hitH&&o.stT<40)){o.st='wheel';o.stT=36;o.cool=ri(150,210);}return;}
  if(o.st==='wheel'){o.stT--;const sp=1.6;rsMoveCop(o,Math.cos(o.yaw||0)*sp,-Math.sin(o.yaw||0)*sp);o.yaw=angLerp(o.yaw||0,toH,.07);o.mv=sp;if(o.stT<=0)o.st='walk';return;}
  if(o.st==='melee'){o.stT--;o.mv=0;o.yaw=angLerp(o.yaw||0,toH,.3);if(o.stT===12&&dist<64&&GROUND-P.y<60&&P.dashT<=0)rsHurt(13,o.x,o.rz);if(o.stT<=0){o.st='walk';o.cool=Math.max(o.cool,60);}return;}
  o.st='walk';o.ang=(o.ang||0)+.004*((o.id||0)%2?1:-1);const R=200,tx=P.x+Math.sin(o.ang)*R,tz=Math.max(RS.box.z1+40,RS.hz-Math.cos(o.ang)*R),mx=tx-o.x,mz=tz-o.rz,l=Math.hypot(mx,mz);
  if(l>10){const sp=2.4;rsMoveCop(o,mx/l*sp,mz/l*sp);o.mv=sp;o.yaw=angLerp(o.yaw||0,Math.atan2(-mz,mx),.1);if(T%22===0)SFX.hoof();}else{o.mv=0;o.yaw=angLerp(o.yaw||0,toH,.1);}
  if(dist<62&&o.cool<=0){o.st='melee';o.stT=26;return;}
  if(dist<300&&o.cool<=0)o.st='tell',o.stT=40;}
// Pferde lassen sich nicht hochschleudern
{const _da=dmcAir;dmcAir=function(o){if(o&&o.type==='reiter'){o.stun=Math.max(o.stun||0,8);return;}return _da.apply(this,arguments);};}
// ---------- Treffer und Tod ----------
{const _de=damageEnemy;damageEnemy=function(e,dmg,head,dir,src,hx,hy){
  if(e&&e.type==='pdog'&&e.rs&&!e.dead){const b=bleed,m=mist;bleed=function(){};mist=function(){};try{_de.apply(this,arguments);}finally{bleed=b;mist=m;}
    if(!e.dead){for(let i=0;i<5;i++)parts.push({x:(hx||e.x)+rnd(-4,4),y:(hy||e.y-20)+rnd(-4,4),vx:rnd(-1.6,1.6),vy:-rnd(.6,2),g:.08,life:ri(18,30),max:30,c:pick(['#4a2e16','#b98048','#d8d0c4']),s:2,fade:1,_z:e.rz+rnd(-4,4),_gz:1,_rs:1});if(Math.random()<.5)SFX.yelp();}
    return;}
  return _de.apply(this,arguments);};}
{const _ke=killEnemy;killEnemy=function(e,how,dir){
  if(e&&e.rs&&e.type==='pdog'){if(e.dead)return;const sp=SFX.splat;SFX.splat=()=>{};try{_ke.call(this,e,'flee',dir);}finally{SFX.splat=sp;}
    e.how='flee';e.fleeT=0;if(e.x32f)x32bFightEnd(e.x32f,0);e.jy=0;e.air=0;SFX.yelp();x32bCount('pdog');
    gzRun(e.rz,()=>popup(tr(pick(['JAUL!','KAI KAI KAI!','WINSEL!','ABGEHAUEN!'])),e.x,e.y-58,'#ffd23a',8));styAdd(30,'hund');return;}
  if(e&&e.rs&&e.type==='reiter'){if(e.dead)return;_ke.call(this,e,'rip',dir);e.how='x32r';x32bCount('reiter');try{x32bRiderDie(e);}catch(err){console.warn('X32B Reiter',err);}return;}
  const r=_ke.apply(this,arguments);if(e&&e.rs&&e.type==='laerm'&&e.dead)x32bCount('laerm');return r;};}
// keine Münzen von Hunden
{const _ek=eur30Kill;eur30Kill=function(e){if(e&&e.type==='pdog')return;return _ek.apply(this,arguments);};}
// tote (geflohene) Hunde laufen aus dem Bild
{const _rd=rsDead;rsDead=function(o){if(o&&o.type==='pdog'){x32bDogFlee(o);return;}return _rd.apply(this,arguments);};}
function x32bDogFlee(o){o.dT++;o.fleeT=(o.fleeT||0)+1;if((o.ry||0)>0){o.avy=(o.avy||0)-.42;o.ry=Math.max(0,o.ry+o.avy);o.y=GROUND-o.ry;o.mv=0;return;}
  if(o.fleeT<14){o.mv=0;return;}
  if(o.fdx===undefined){const s=o.x<P.x?-1:1;o.fdx=s*.92;o.fdz=-.38;}
  o.x+=o.fdx*5.2;o.rz=Math.max(RS.box.z1+10,o.rz+o.fdz*5.2);o.mv=5.2;o.yaw=Math.atan2(-o.fdz,o.fdx);if(o.fleeT%40===20)SFX.yelp();
  if(Math.abs(o.x-P.x)>560||o.fleeT>220)o.gone=true;}
// Reiter stirbt: Kopf fliegt, große lange Halsfontäne, Körper fällt aus dem Sattel, Pferd rennt weg
function x32bRiderDie(e){x32CutFly(e,'hd',-.4,4.4,rnd(-.6,.6),rnd(.2,.35),0);x32Fo(e,'hd',190,11,4);
  e.x32bFall={side:Math.random()<.5?-1:1,lift:e.x32bLift||19};x32Pu(e,tr(pick(['AUS DEM SATTEL!','KOPF AB!','REITER WEG!'])),'#ff1744',10);
  SFX.head();shakeIt(8);styAdd(120,'reiter');addSuper(4);x32bHorseGo(e);}
function x32bHorseGo(e){const H=X32B.horseO.get(e);if(!H)return;X32B.horseO.delete(e);X32B.horses.push({o:H,x:e.x,z:e.rz,yaw:e.yaw||0,t:0,ph:e.ph||0,rear:.3,mv:0});SFX.neigh(clamp((e.x-P.x)/300,-1,1));}
function x32bHorsesTick(){for(const h of X32B.horses){h.t++;if(h.t<22){h.rear=Math.min(.7,h.rear+.06);h.mv=0;continue;}h.rear=Math.max(0,h.rear-.08);
    if(h.dx===undefined){const s=h.x<P.x?-1:1;h.dx=s*.95;h.dz=-.3;}const sp=Math.min(6.4,(h.t-22)*.4);h.x+=h.dx*sp;h.z=Math.max(RS.box.z1+20,h.z+h.dz*sp);h.mv=sp;h.yaw=angLerp(h.yaw,Math.atan2(-h.dz,h.dx),.15);
    if(T%12===0)SFX.hoof();if(h.t%6===0)gzRun(h.z,()=>smoke(h.x-h.dx*24,GROUND-3,1,'#4a3a2a'));if(Math.abs(h.x-P.x)>640||h.t>300)h.done=1;}
  X32B.horses=X32B.horses.filter(h=>{if(h.done){x32bHorseFree(h.o);return false;}return true;});}
// Lärmschutz: Musik leiser und dumpf, kein Beat-Bonus, solange ein Beamter misst
function x32bMute(on){if(on===X32B.muteOn&&AU.mus===X32B.musN)return;X32B.muteOn=on;X32B.musN=AU.mus;const a=AU.ctx;if(!a||!AU.mus)return;
  try{const t=a.currentTime;AU.mus.gain.cancelScheduledValues(t);AU.mus.gain.setTargetAtTime(AU.mOn?MUS_VOL*(on?.32:1):0,t,on?.4:.06);
    if(AU.lp&&!(P.gasT>0)){AU.lp.frequency.cancelScheduledValues(t);AU.lp.frequency.setTargetAtTime(on?1500:18000,t,on?.35:.06);}}catch(_){}}
{const _am=auApplyMute;auApplyMute=function(){_am.apply(this,arguments);if(X32B.muteOn&&AU.ctx&&AU.mus&&AU.mOn){try{const t=AU.ctx.currentTime;AU.mus.gain.cancelScheduledValues(t);AU.mus.gain.setTargetAtTime(MUS_VOL*.32,t,.05);}catch(_){}}};}
{const _ob=onBeat;onBeat=function(){if(X32B.muteOn&&rsAct())return false;return _ob.apply(this,arguments);};}
// je Logikschritt: Pferde, Lärmschutz, tote Reiter (auch beim Sieg)
{const _rcs=rsCops;rsCops=function(){const r=_rcs.apply(this,arguments);try{x32bTick();}catch(err){console.warn('X32B',err);}return r;};}
function x32bTick(){if(!rsAct())return;x32bHorsesTick();let on=false;
  for(const e of enemies){if(!e.rs)continue;if(e.type==='laerm'&&!e.dead&&e.x32m)on=true;if(e.type==='reiter'&&e.dead&&!e.x32bFall){e.x32bFall={side:Math.random()<.5?-1:1,lift:e.x32bLift||19};x32bHorseGo(e);}}
  const was=X32B.muteOn;x32bMute(on);
  if(was&&!on&&ev&&ev.ph!=='win'){showMsg(tr('BASS IST ZURÜCK!'),'#e2f21e');SFX.capture();shakeIt(6);styAdd(80,'laerm');if(typeof beatHitFx==='function')beatHitFx(P.x,P.y-60);}}
function x32bClear(){for(const F of X32B.fights)x32bFightEnd(F,0);X32B.fights=[];for(const[e,o]of Array.from(X32B.dogO)){X32B.dogO.delete(e);x32bDogFree(o);}
  for(const[e,H]of Array.from(X32B.horseO)){X32B.horseO.delete(e);x32bHorseFree(H);}for(const h of X32B.horses)x32bHorseFree(h.o);X32B.horses=[];x32bMute(false);}
{const _rf=rsFinish;rsFinish=function(){try{x32bClear();}catch(_){}return _rf.apply(this,arguments);};}
{const _ss=rsSetup;rsSetup=function(){try{x32bClear();}catch(_){}return _ss.apply(this,arguments);};}
{const _hg=g3HideGame;g3HideGame=function(){try{x32bHide();}catch(_){}return _hg.apply(this,arguments);};}
// ---------- 3D: Polizeihund (Schäferhund mit Geschirr) ----------
const X32B_DOGC=['#4a2e16','#b98048','#120c08'];
function x32bDogNew(){let o=X32B.dogPool.pop();if(o){o.grp.visible=true;G3.scene.add(o.grp);return o;}
  DOGC.push(X32B_DOGC);try{o=dog3New(DOGC.length-1);}finally{DOGC.pop();}
  const nav=toonMat({color:new T3.Color('#16204a')}),rf=toonMat({color:new T3.Color('#e2f21e')}),add=(geo,mat,p,r)=>{const me=new T3.Mesh(geo,mat);me.position.set(p[0],p[1],p[2]);if(r)me.rotation.set(r[0],r[1],r[2]);me.castShadow=true;o.body.add(me);return me;};
  add(gTorus(7.9,1.5,6,16),nav,[5,0,0],[0,Math.PI/2,0]);add(gTorus(7.5,1.3,6,16),nav,[-5,0,0],[0,Math.PI/2,0]);add(gRBox(14,2,10.4,.8),nav,[0,7.4,0]);add(gBox(10,.5,10.6),rf,[0,8.5,0]);
  o.scarf.visible=false;G3.scene.add(o.grp);return o;}
function x32bDogFree(o){o.grp.visible=false;G3.scene.remove(o.grp);if(X32B.dogPool.length<6)X32B.dogPool.push(o);}
function x32bDogs3(){const seen=new Set();
  for(const e of enemies){if(e.type!=='pdog'||!e.rs||e.gone)continue;let o=X32B.dogO.get(e);if(!o){o=x32bDogNew();X32B.dogO.set(e,o);}seen.add(e);
    const v=e.mv||0;e.ph=(e.ph||0)+Math.max(.12,v*.22);
    const mode=e.dead?((e.fleeT||0)<14?'stand':'run'):e.x32f?'bite':e.air?'jump':e.stun>0?'sit':e.hurt>0?'stand':e.st==='lunge'?(e.stT>14?'stand':'jump'):v>2.6?'run':v>.3?'walk':'stand';
    dog3Pose(o,mode,e.ph,T);
    if(!e.dead&&e.st==='lunge'&&e.stT>14){o.body.position.y-=3.5;o.head.rotation.z=-.28;o.jaw.rotation.z=-.5;}
    if(e.dead){o.tail.rotation.z=-1.1;for(const r of o.ears||[])r.rotation.z=.6;}
    if(!e.dead&&e.hurt>0)o.body.rotation.x=Math.sin(T*.9)*.25;
    dog3Place(o,e.x,GROUND-((e.jy||0)+(e.ry||0)),e.rz,1,1.08);o.grp.rotation.set(0,e.yaw||0,e.air?(e.aRot||0):0);o.grp.visible=true;}
  for(const[e,o]of Array.from(X32B.dogO))if(!seen.has(e)){X32B.dogO.delete(e);x32bDogFree(o);}}
// ---------- 3D: Pferd der Reiterstaffel ----------
function x32bHorseNew(){const po=X32B.horsePool.pop();if(po){po.grp.visible=true;G3.scene.add(po.grp);return po;}
  const m=c=>toonMat({color:new T3.Color(c)}),coat=m('#3b2414'),dark=m('#120b07'),muz=m('#24160c'),hoof=m('#141418'),band=m('#e8e4dc'),sad=m('#1a1412'),cl=m('#16204a'),rf=m('#e2f21e'),blk=toonMat({color:0x0a0608});
  const G=new T3.Group(),o={grp:G,legs:[]},add=(par,geo,mat,p,r)=>{const me=new T3.Mesh(geo,mat);if(p)me.position.set(p[0],p[1],p[2]);if(r)me.rotation.set(r[0],r[1],r[2]);me.castShadow=true;par.add(me);return me;};
  const piv=new T3.Group();piv.position.set(-20,40,0);G.add(piv);o.piv=piv;const body=new T3.Group();body.position.set(20,6,0);piv.add(body);o.body=body;
  add(body,gEll(27,11.5,10,16,12),coat,[0,0,0]);add(body,gEll(13,12.5,10.6,12,10),coat,[18,2.5,0]);add(body,gEll(13.5,12.5,11,12,10),coat,[-19,1.5,0]);
  // Satteldecke mit Reflexstreifen, Sattel, Steigbügel
  add(body,gRBox(26,13,22.4,1.2),cl,[0,4.5,0]);add(body,gBox(26.4,1.4,22.8),rf,[0,-1.4,0]);
  add(body,gRBox(17,4,13.4,1.6),sad,[0,12.4,0]);add(body,gRBox(4,5,12,1.2),sad,[7.4,14,0]);add(body,gRBox(4,6,13,1.4),sad,[-7.6,14.4,0]);
  for(const s of[-1,1]){add(body,gBox(.6,12,.6),sad,[0,3,s*11.6]);add(body,gRBox(4,1,3,.4),hoof,[0,-3.2,s*11.8]);}
  // Hals nach vorn oben, Kopf mit der Nase nach unten, Mähne, Ohren, Zaumzeug
  const neck=new T3.Group();neck.position.set(24,8,0);neck.rotation.z=-.52;body.add(neck);o.neck=neck;
  add(neck,gCyl(6.2,8.6,28,12),coat,[0,13,0]);add(neck,gRBox(3.2,27,2.6,1),dark,[-6.2,14,0]);
  const head=new T3.Group();head.position.set(0,27,0);head.rotation.z=-.35;neck.add(head);o.head=head;
  add(head,gEll(6.4,5.6,5,12,8),coat,[1.5,0,0]);add(head,gEll(9.5,4.3,4,12,8),coat,[9,-1.4,0]);add(head,gEll(4.6,4,4.2,10,8),muz,[17.4,-1.8,0]);
  for(const s of[-1,1]){add(head,gEll(.9,.8,.8,6,4),blk,[21.4,-.8,s*1.8]);add(head,gEll(1.1,1.2,.6,8,6),blk,[3.4,2.2,s*4.6]);add(head,gCyl(.2,1.5,5.2,6),coat,[-.6,6.6,s*2.6],[s*.18,0,.25]);}
  add(head,gTorus(4.5,.45,5,12),sad,[12.5,-1.4,0],[0,Math.PI/2,0]);add(head,gRBox(2.4,5,2,.8),dark,[0,4.4,0]);
  // Schweif
  const tail=new T3.Group();tail.position.set(-31,5,0);tail.rotation.z=-.35;body.add(tail);o.tail=tail;add(tail,gCyl(2.4,1.4,10,8),dark,[0,-5,0]);add(tail,gEll(3,11,2.4,8,8),dark,[0,-16,0]);
  // Beine (vorn/hinten, links/rechts) mit Gelenk, weiße Bandagen, Hufe
  for(const[fx,fz]of[[19,-5.6],[19,5.6],[-20,-5.6],[-20,5.6]]){const front=fx>0,hip=new T3.Group();hip.position.set(fx,-6,fz);body.add(hip);add(hip,gCyl(front?3.6:4.6,2.6,17,8),coat,[0,-8.5,0]);
    const knee=new T3.Group();knee.position.y=-17;hip.add(knee);add(knee,gCyl(1.9,1.6,20,8),coat,[0,-10,0]);add(knee,gCyl(2.25,2.25,8,8),band,[0,-14,0]);add(knee,gCyl(2.3,2.8,3.4,8),hoof,[0,-21.5,0]);
    o.legs.push({hip,knee,front,side:fz>0?1:-1});}
  G3.scene.add(G);return o;}
function x32bHorseFree(o){if(!o)return;o.grp.visible=false;G3.scene.remove(o.grp);if(X32B.horsePool.length<4)X32B.horsePool.push(o);}
function x32bHorsePose(o,mv,ph,rear,t){const L=o.legs;o.piv.rotation.z=rear||0;o.body.position.y=6;o.body.rotation.z=0;o.neck.rotation.z=-.52;o.head.rotation.z=-.35;o.tail.rotation.z=-.35;
  for(const l of L){l.hip.rotation.z=0;l.knee.rotation.z=0;}
  const mode=mv>4?'gallop':mv>1.8?'trot':mv>.3?'walk':'stand';
  if(mode!=='stand'){const g=mode==='gallop',a=g?.75:mode==='trot'?.45:.3;
    for(const l of L){const q=g?(l.front?0:2.4)+(l.side>0?.5:0):mode==='trot'?((l.front?0:Math.PI)+(l.side>0?Math.PI:0)):(l.front?0:Math.PI*.5)+(l.side>0?Math.PI:0),w=Math.sin(ph+q);
      l.hip.rotation.z=w*a*(l.front?1:.9);l.knee.rotation.z=-Math.max(0,Math.cos(ph+q))*a*1.4;}
    o.body.position.y=6+(g?Math.sin(ph*2)*2.4:Math.abs(Math.sin(ph)));o.body.rotation.z=g?Math.sin(ph)*.06:0;o.neck.rotation.z=-.52+(g?Math.cos(ph)*.12:Math.sin(ph)*.04);o.tail.rotation.z=-.35-(g?.5:.1);}
  else{o.neck.rotation.z=-.52+Math.sin(t*.04)*.05;o.tail.rotation.z=-.35+Math.sin(t*.06)*.12;}
  if(rear>.02){for(const l of L)if(l.front){l.hip.rotation.z=.9+Math.sin(t*.5+(l.side>0?1:0))*.5;l.knee.rotation.z=-1.4;}o.neck.rotation.z=-.2;o.head.rotation.z=-.1;}}
// Reiter-Pose (sitzt im Sattel, Knüppel in der vorderen Hand)
function x32bRiderPose(e){const p={lean:.06,ht:0,hy:0,lf:{t:1.35,k:1.5,f:.3},lb:{t:1.25,k:1.45,f:.3},af:{u:.95,e:1.25},ab:{u:.85,e:1.3}};
  if(e.st==='tell'){p.af={u:2.9,e:.35};p.lean=-.12;}else if(e.st==='charge'){p.af={u:2.5,e:.2};p.lean=.32;}
  else if(e.st==='melee'){const k=e.stT>14?0:1;p.af=k?{u:.7,e:.1}:{u:3,e:.6};p.lean=k?.3:-.1;}
  if(e.hurt>0){p.lean=-.3;p.ht=-.3;}if((e.mv||0)>3)p.hy=Math.sin((e.ph||0)*2)*1.5;return p;}
const X32B_MEAS={lean:.02,lf:{t:.16,k:.12},lb:{t:-.14,k:.1},af:{u:1.7,e:.15},ab:{u:.45,e:1.3}};
let _x32bpose=null;
{const _sp=g3SmoothPose;g3SmoothPose=function(o,pp,a){const q=_x32bpose;if(q&&g3E.map.get(q.e)===o){_x32bpose=null;return _sp.call(this,o,q.pp,q.a);}return _sp.apply(this,arguments);};}
{const _ge=g3Enemy;g3Enemy=function(e){if(!e||!e.rs||!X32B_NEW[e.type])return _ge.apply(this,arguments);if(e.type==='pdog')return;
  const ex=typeof X32!=='undefined'&&X32.run&&X32.run.e===e;
  if(e.type==='reiter'&&!e.dead)_x32bpose={e,pp:x32bRiderPose(e),a:.35};else if(e.type==='laerm'&&!e.dead&&!ex&&e.st==='meas'&&!(e.hurt>0)&&!e.air)_x32bpose={e,pp:X32B_MEAS,a:.25};
  let res;try{res=_ge.apply(this,arguments);}finally{_x32bpose=null;}
  try{const o=g3E.map.get(e);if(!o||o.used!==G3.frame)return res;if(o.items&&o.items.gn)o.items.gn.visible=false;
    if(e.type==='laerm'){if(!e.dead&&!ex)fig3Item(o,'mt','x32meter','hdF',o.fF-Math.PI/2);}
    else if(e.type==='reiter')x32bRider3(e,o);}catch(err){console.warn('X32B Figur',err);}
  return res;};}
function x32bRider3(e,o){if(e.dead){const f=e.x32bFall;if(!f)return;const k=clamp((e.dT||0)/18,0,1),c=Math.cos(e.yaw||0),s=-Math.sin(e.yaw||0),off=f.side*16*k;
    o.grp.position.y+=f.lift*(1-k*k);o.grp.position.x+=-s*off;o.grp.position.z+=c*off;return;}
  if(!e.dead&&o.items)fig3Item(o,'bt','baton','hdF',o.fF-Math.PI/2);
  let H=X32B.horseO.get(e);if(!H){H=x32bHorseNew();X32B.horseO.set(e,H);}H.used=G3.frame;H.grp.visible=!(X32.ck>.35&&X32.run&&!e.dead&&x32InView(e.x,e.rz,46));
  e.ph=(e.ph||0)+(e.mv||0)*.1;x32bHorsePose(H,e.mv||0,e.ph,e.rear||0,T);H.grp.position.set(e.x,0,e.rz);H.grp.rotation.set(0,e.yaw||0,0);H.grp.updateMatrixWorld(true);
  const seat=H.body.localToWorld(_x32bv.set(-1,19.5,0)),J=o.J;o.grp.rotation.set(0,e.yaw||0,e.rear||0);
  _x32bw.set(J?J.hip.x:0,J?-J.hip.y:46,0).applyEuler(o.grp.rotation);o.grp.position.set(seat.x-_x32bw.x,seat.y-_x32bw.y,seat.z-_x32bw.z);e.x32bLift=o.grp.position.y;
  fig3Flash(o,e.flash>0?.9:e.st==='tell'&&Math.floor(T/4)%2?.45:0,e.flash>0?[1,1,1]:[1,.12,.2]);}
// Staubwolke der Rauferei
function x32bCloudNew(){let c=X32B.cloudPool.pop();if(c){c.grp.visible=true;G3.scene.add(c.grp);return c;}
  const G=new T3.Group(),geo=new T3.SphereGeometry(1,10,8),M=['#e8e0d0','#d0c4b0','#f4efe6'].map(h=>{const m=toonMat({color:new T3.Color(h),transparent:true,opacity:.55});m.depthWrite=false;return m;}),b=[];
  for(let i=0;i<8;i++){const me=new T3.Mesh(geo,M[i%3]);me.renderOrder=3;G.add(me);b.push({m:me,a:i/8*TAU,r:rnd(11,16),h:rnd(4,20),s:rnd(4.5,7.5),ph:rnd(0,6)});}G3.scene.add(G);return{grp:G,b};}
function x32bCloudFree(c){c.grp.visible=false;G3.scene.remove(c.grp);if(X32B.cloudPool.length<3)X32B.cloudPool.push(c);}
function x32bClouds3(){for(const F of X32B.fights){if(F.done)continue;if(!F.c)F.c=x32bCloudNew();const c=F.c;c.grp.position.set(F.x,0,F.z);
    for(const q of c.b){const a=q.a+F.t*.21,j=Math.sin(F.t*.9+q.ph);q.m.position.set(Math.cos(a)*q.r,q.h+j*2,Math.sin(a)*q.r*.8);q.m.scale.setScalar(q.s*(1+.18*Math.sin(F.t*.7+q.ph)));}}}
function x32bHorses3(){for(const[e,H]of Array.from(X32B.horseO)){if(!enemies.includes(e)||e.gone){X32B.horseO.delete(e);x32bHorseFree(H);continue;}if(H.used!==G3.frame)H.grp.visible=false;}
  for(const h of X32B.horses){h.ph+=h.mv*.1;x32bHorsePose(h.o,h.mv,h.ph,h.rear,T);h.o.grp.position.set(h.x,0,h.z);h.o.grp.rotation.set(0,h.yaw,0);h.o.grp.visible=true;}}
function x32bHide(){for(const[,o]of X32B.dogO)o.grp.visible=false;for(const[,H]of X32B.horseO)H.grp.visible=false;for(const h of X32B.horses)h.o.grp.visible=false;for(const F of X32B.fights)if(F.c)F.c.grp.visible=false;}
{const _fs=g3FigSweep;g3FigSweep=function(){try{if(G3.on&&state==='PLAY'&&rsAct()){x32bDogs3();x32bHorses3();x32bClouds3();}else if(X32B.dogO.size||X32B.horseO.size||X32B.horses.length||X32B.fights.length){if(!RS.on)x32bClear();else x32bHide();}}catch(err){console.warn('X32B 3D',err);}
  return _fs.apply(this,arguments);};}
// ---------- Anzeige: Lärmschutz aktiv ----------
function x32bHUD(){if(!X32B.muteOn)return;const s=tr('LÄRMSCHUTZ: PEGEL GEDROSSELT · KEIN BEAT-BONUS'),y=isTouch?178:160;ctx.save();ctx.globalAlpha=.7+.3*Math.sin(T*.25);ctx.font='9px '+FONT;
  const w=ctx.measureText(s).width+44;uiPanel(640-w/2,y-18,w,34,'#e2f21e');txt(s,640,y,9,'#e2f21e');ctx.restore();
  for(const e of enemies){if(e.type!=='laerm'||e.dead||!e.rs)continue;const p=kcProj(e.x,(e.ry||0)+e.h+30,e.rz);if(!p.ok)continue;const b=Math.sin(T*.2)*3;
    ctx.save();ctx.fillStyle='#e2f21e';ctx.beginPath();ctx.moveTo(p.x-8,p.y-14+b);ctx.lineTo(p.x+8,p.y-14+b);ctx.lineTo(p.x,p.y-2+b);ctx.closePath();ctx.fill();ctx.restore();txt('dB',p.x,p.y-24+b,8,'#e2f21e');}}
{const _r=render;render=function(){const fr=!(typeof PZ26!=='undefined'&&PZ26.on&&PZ26.drawn>=2);_r.apply(this,arguments);if(!fr)return;try{if(state==='PLAY'&&rsAct())x32bHUD();}catch(e){}};}
// ================= ZIVILFAHNDER AUF DEM TEK-GELÄNDE (nur Story, freies Gelände) =================
TS_LOOK.zv32={top:RM('#3a3a2a','#6a6a52','#9a9a7e'),pants:RM('#1a2a44','#2e4a72','#5a7aa8'),hair:RM('#2a1a10','#4a3220','#7a5a3a'),skin:RM('#9a6448','#dfa480','#ffd0ae'),style:'short',shoe:RM('#2a2a2a','#4a4a4a','#7a7a7a')};
const ZV32_N='TYP MIT KAMERA';
const ZV32_L=['Ich bin hier nur … äh … privat. Total privat.','Schöne Anlage! Wie viel Watt? Und wer hat die aufgebaut? Namen reichen.','Wo kriegt man hier eigentlich … na, Sie wissen schon? Rein interessehalber.',
  'Ich fotografiere nur die Natur. Bäume. Und Autokennzeichen.','Ich bin auch Raver! Ich höre total gern … Techno. Das ist doch Techno, oder?','Hab meinen Ausweis … ähm, meinen Flyer im Auto vergessen.'];
function zv32Make(x,z,at){return{x,z,tx:x,tz:z,vx:0,vz:0,yaw:-Math.PI/2,st:'wander',wait:ri(40,120),t:0,ph:0,v:0,pT:0,pCD:ri(200,420),on:at<=0,at,shot:0,kick:0,gone:0,hopT:0,hopY:0,life:ri(140,190)*60};}
function zv32Setup(e){if(!tr30Ok(e))return;e.zv32=[];const n=(Math.random()<.75?1:0)+(Math.random()<.3?1:0);
  for(let i=0;i<n;i++){const r=rigs[i%Math.max(1,Math.min(2,rigs.length))]||rigs[0],p=tsfSpot(clamp((r?r.x:P.x+600)+rnd(-260,260),TSF.X0+120,TSF.X1-120),rnd(70,220),14,10);e.zv32.push(zv32Make(p[0],p[1],ri(10,25)*60+i*ri(40,70)*60));}}
{const _ts=tsStart;tsStart=function(){const r=_ts.apply(this,arguments);try{if(ev&&ev.type==='teksite')zv32Setup(ev);}catch(err){console.error('3D-32 Zivis',err);}return r;};}
function zv32Tick(e){if(!tr30Ok(e)||!e.zv32)return;const busy=e.phase!=='roam';
  for(const z of e.zv32){if(z.gone)continue;if(!z.on){if(--z.at<=0)z.on=true;continue;}z.t++;if(z.pCD>0)z.pCD--;if(z.hopT>0){z.hopT--;z.hopY=Math.sin((1-z.hopT/16)*Math.PI)*14;}else z.hopY=0;
    const dx=P.x-z.x,dz=TSF.hz-z.z,d=Math.hypot(dx,dz);let tx=z.tx,tz=z.tz,sp=0;
    if(z.st==='flee'){const ex=z.x<(TSF.X0+TSF.X1)/2?TSF.X0-60:TSF.X1+60;tx=ex;tz=z.z;sp=z.hopT>0?4.4:2.7;
      if(d<34&&z.kick<3&&!busy&&P.y>GROUND-40&&thr('zvk32',500)){z.kick++;z.hopT=16;SFX.hit();shakeIt(3);eur30Got(100,...zv32Scr(z));xp26Add(10);
        gzRun(z.z,()=>popup(tr(pick(['ARSCHTRITT!','UND TSCHÜSS!','LAUF, ZIVI, LAUF!','HAU AB!'])),z.x,GROUND-120,'#28e07a',9));}
      if(z.x<TSF.X0-40||z.x>TSF.X1+40){z.gone=1;gzRun(z.z,()=>popup(tr('WEG IST ER!'),clamp(z.x,TSF.X0,TSF.X1),GROUND-110,'#28e07a',8));continue;}}
    else if(z.st==='talk'){if(!busy||!e.talk||!e.talk._zv32){z.st='wander';z.wait=ri(40,90);}z.vx*=.6;z.vz*=.6;z.yaw=angLerp(z.yaw,Math.atan2(-dz,dx||.01),.2);}
    else if(z.st==='photo'){z.pT--;const tgt=z.pTg==='hero'?[dx,dz]:[(z.rx||z.x)-z.x,40-z.z];z.yaw=angLerp(z.yaw,Math.atan2(-tgt[1],tgt[0]||.01),.2);
      if(z.pT===26||z.pT===12)zv32Flash(e,z,d);if(z.pT<=0){z.st='wander';z.wait=ri(60,160);}}
    else if(z.st==='leave'){tx=z.x<(TSF.X0+TSF.X1)/2?TSF.X0-60:TSF.X1+60;tz=z.z;sp=1.4;if(z.x<TSF.X0-40||z.x>TSF.X1+40){z.gone=1;continue;}}
    else{// unauffällig herumschlendern, ab und zu fotografieren (Anlagen, Tänzer, den Helden)
      if(--z.life<=0){z.st='leave';continue;}
      if(z.wait>0)z.wait--;else if(Math.hypot(z.x-z.tx,z.z-z.tz)<10||(z.wt=(z.wt||0)+1)>480){z.wt=0;z.wait=ri(60,200);const r=pick(rigs.filter(q=>q&&q.x<TSF.X1))||{x:P.x},near=Math.random()<.35;
        const p=tsfSpot(clamp(near?P.x+rnd(-260,260):r.x+rnd(-320,320),TSF.X0+80,TSF.X1-80),rnd(TSF.Z0+60,Math.min(TSF.Z1-30,260)),14,6);z.tx=p[0];z.tz=p[1];z.rx=r.x;}
      tx=z.tx;tz=z.tz;sp=z.wait>0?0:1.05;
      if(z.pCD<=0&&!busy&&z.wait>0){z.st='photo';z.pT=40;z.pTg=d<300&&Math.random()<.6?'hero':'rig';z.pCD=ri(260,520);}}
    const ex=tx-z.x,ez=tz-z.z,l=Math.hypot(ex,ez);if(sp>0&&l>4){const s=z.st==='flee'||z.st==='leave'?[ex/l,ez/l]:tr30Steer(z,ex/l,ez/l);z.vx+=(s[0]*sp-z.vx)*.15;z.vz+=(s[1]*sp-z.vz)*.15;}else{z.vx*=.7;z.vz*=.7;}
    if(z.st==='flee'||z.st==='leave'){z.x+=z.vx;z.z=clamp(z.z+z.vz,TSF.Z0,TSF.Z1);}else{const q=tsfCollide(z.x+z.vx,z.z+z.vz,11);z.x=q[0];z.z=q[1];}
    const v=Math.hypot(z.vx,z.vz);if(v>.25)z.yaw=angLerp(z.yaw,Math.atan2(-z.vz,z.vx),.18);z.ph+=v*.2;z.v=v;}}
{const _u=updTekSite;updTekSite=function(){const r=_u.apply(this,arguments);try{zv32Tick(ev);}catch(err){console.error('3D-32 Zivi-Takt',err);}return r;};}
function zv32Scr(z){const p=tsScr(z.x,90,z.z);return[p.x,p.y];}
function zv32Flash(e,z,d){const f=tsfFwd(z.yaw);SFX.shutter();try{g3Light(z.x+f[0]*8,GROUND-74,z.z+f[1]*8,'#ffffff',3.2,240,5);}catch(_){}
  parts.push({x:z.x+f[0]*8,y:GROUND-74,vx:0,vy:0,g:0,life:6,max:6,c:'#ffffff',s:10,gl:1,fade:1,_z:z.z+f[1]*8});
  gzRun(z.z,()=>popup(tr('KLICK!'),z.x,GROUND-112,'#ffffff',7));
  if(z.pTg==='hero'&&d<300&&!z.shot){z.shot=1;flashW=Math.max(flashW,2);flashC='#ffffff';e.msg='KLICK! DER TYP MIT DER KAMERA WIRKT VERDÄCHTIG …';e.msgT=220;}}
function zv32Unmask(e,z){z.st='flee';z.unm=1;z.t=0;z.kick=0;z.hopT=16;x32bCount('zivi');const bonus=ri(6,12)*100;eur30Got(bonus,...zv32Scr(z));xp26Add(60);SFX.capture();shakeIt(4);
  gzRun(z.z,()=>popup(tr('ZIVI ENTTARNT!'),z.x,GROUND-128,'#28e07a',11));
  for(const n of(e.npcs||[])){if(!n.dancer||Math.hypot((n.x||0)-z.x,(n.z||0)-z.z)>320)continue;if(Math.random()<.5)gzRun(n.z,()=>popup(tr(pick(['BULLEN RAUS!','ZIVI! ZIVI!','HAU AB!','BUUUH!'])),n.x,GROUND-110,'#ff5aa8',7));}
  e.msg='ZIVI ENTTARNT! JAG IHN – TRITT IHN VOM GELÄNDE!';e.msgT=220;}
// ansprechen (E / B / Nahkampf) – Aufforderung wie bei jedem anderen Gast, damit er nicht auffällt
{const _tt=tsTargets;tsTargets=function(e){const L=_tt.apply(this,arguments);if(tr30Ok(e)&&e.zv32)for(const z of e.zv32)if(z.on&&!z.gone&&!z.unm&&z.st!=='leave')L.push({o:z,x:z.x,k:'zv32'});return L;};}
{const _ti=tsInteract;tsInteract=function(){const e=ev;if(e&&e.type==='teksite'&&e.phase==='roam'&&e.near&&e.near.k==='zv32'){const z=e.near.o;try{TSF.yaw=Math.atan2(-(z.z-TSF.hz),(z.x-P.x)||.01);z.st='talk';
      tsTalk(e,{lines:[[ZV32_N,pick(ZV32_L)]],choices:[{t:'ENTTARNEN!',f:()=>zv32Unmask(e,z)},{t:'WEITERGEHEN',f:()=>{z.st='wander';z.wait=ri(30,80);}}]});if(e.talk)e.talk._zv32=z;}catch(err){console.error('3D-32 Zivi',err);}return;}
  return _ti.apply(this,arguments);};}
{const _dh=drawTekSiteHUD;drawTekSiteHUD=function(){const e=ev,mine=!!(e&&e.near&&e.near.k==='zv32'),nr=mine?e.near:null;if(mine)e.near=null;let r;try{r=_dh.apply(this,arguments);}finally{if(mine)e.near=nr;}
  try{if(mine&&e.phase==='roam'){const z=nr.o,p0=tsScr(z.x,0,z.z+6),p={ok:p0.ok,x:p0.x,y:p0.y+44};if(p.ok){const kh=GPD.seen?'B':isTouch?tr('NAHKAMPF'):'E',s=kh+' · '+tr('QUATSCHEN');
      ctx.font='9px '+FONT;const w=Math.max(200,ctx.measureText(s).width+40);uiPanel(p.x-w/2,p.y-22,w,40,'#28e07a');txt(s,p.x,p.y-2,9,'#ffffff');}}}catch(_){}return r;};}
function zv323D(){const e=ev;if(!tr30Ok(e)||!e.zv32||!TS3.grp)return;const cur=e.phase==='talk'&&e.talk?e.talk.lines[e.talk.i]:null,spk=cur?cur[0]:null;
  for(const z of e.zv32){if(z.gone||!z.on||Math.abs(z.x-P.x)>1100)continue;const o=g3Fig(z,tsDes('zv32'));let pp;
    if(z.st==='photo')pp={lean:.02,lf:{t:.2,k:.15},lb:{t:-.18,k:.12},af:{u:2.05,e:2.15},ab:{u:1.95,e:2.3}};
    else if(z.st==='talk'&&spk===ZV32_N)pp=POSE.talk(Math.floor(T/12)%2);
    else if(z.v>.4){const W=z.st==='flee'?POSE.run:POSE.walk,f=z.ph*(z.st==='flee'?1.6:1.3);pp=lerpPose(W(Math.floor(f)%8,8),W((Math.floor(f)+1)%8,8),f-Math.floor(f));}
    else{const f=T/7+z.t;pp=lerpPose(POSE.idle(Math.floor(f)%8,8),POSE.idle((Math.floor(f)+1)%8,8),f-Math.floor(f));}
    fig3Pose(o,g3SmoothPose(o,pp,.3),true);fig3Place(o,z.x,groundAt(z.x)-(z.hopY||0),z.z,1,1);fig3Flash(o,0);o.grp.scale.set(1,1,1);o.grp.rotation.set(0,z.yaw,0);
    fig3HideItems(o);if(!z.unm)fig3Item(o,'cam','x32cam','hdF',o.fF-Math.PI/2);}}
{const _tu=ts3Upd;ts3Upd=function(){const r=_tu.apply(this,arguments);try{zv323D();}catch(err){console.error('3D-32 Zivi-3D',err);}return r;};}
