// ================= Stand 3D-37 · Teil 27: ABSPERRUNG am Rig, STAUB statt violettem Rauch, ANDIS SCHLAG reicht bis zum Gegner =================
// ---------- Absperrung: Pfosten mit Gummifuß, durchhängendes Flatterband, zwei Blitzleuchten (kein schwebendes Blinkfeld mehr) ----------
WEAP3.pfost40=F=>{F.add(0,gCyl(5.2,6.4,3,12),'#1b1a1c',{p:[0,1.5,0]});F.add(0,gCyl(3.4,4.6,1.6,12),'#262427',{p:[0,3.8,0]});for(let i=0;i<5;i++)F.add(0,gCyl(1.45,1.45,7,10),i%2?'#d9d5cc':'#b3261c',{p:[0,8+i*7,0],g:.3});F.add(0,gEll(1.7,1.2,1.7,10,6),'#2a282b',{p:[0,39.8,0]});};
WEAP3.blitz40=F=>{F.add(0,gCyl(3.4,3.8,3,12),'#1c1b1e',{p:[0,42,0]});F.add(0,gCyl(2.7,3.1,4.2,12),'#2a5fd0',{p:[0,45.6,0],e:.35,g:.8});F.add(0,gEll(2.7,1.7,2.7,12,6),'#3a74e8',{p:[0,47.7,0],e:.35,g:.8});};
const SP40={tx:null};
function bandT40(){if(SP40.tx)return SP40.tx;const[c,x]=mkCv(128,32);x.fillStyle='#e6e2da';x.fillRect(0,0,128,32);x.fillStyle='#c02a20';for(let i=-1;i<3;i++){x.beginPath();x.moveTo(i*64,32);x.lineTo(i*64+32,32);x.lineTo(i*64+64,0);x.lineTo(i*64+32,0);x.fill();}const t=new T3.CanvasTexture(c);t.wrapS=T3.RepeatWrapping;t.anisotropy=4;return SP40.tx=t;}
function sperre40(R,I){const g=new T3.Group(),n=Math.max(1,Math.round((I.pr-I.pl)/72)),w=(I.pr-I.pl)/n,Z=34,M=12;g.userData.tape={geometry:{attributes:{position:{count:0,getX:()=>0,setY(){},getY:()=>0}}}};g.userData.bc={material:{color:{setHex(){}}}};g.userData.L=[];
  for(let i=0;i<=n;i++){const p=propInst('pfost40',WEAP3.pfost40);if(p.userData.ink)p.userData.ink.visible=false;p.castShadow=true;p.position.set(I.pl+i*w,0,Z);p.rotation.z=Math.sin(i*7.3)*.025;g.add(p);if(i===0||i===n){const b=propInst('blitz40',WEAP3.blitz40);if(b.userData.ink)b.userData.ink.visible=false;b.position.copy(p.position);g.add(b);const s=schein37('#4a86ff',46,0);s.position.set(p.position.x,46,Z+3);g.add(s);g.userData.L.push(s);}}
  const N=n*M+1,G=new T3.BufferGeometry(),A=new Float32Array(N*6),U=new Float32Array(N*4),X=[];for(let i=0;i<N;i++){U[i*4]=U[i*4+2]=i*w/M/22;U[i*4+1]=1;if(i<N-1){const a=i*2;X.push(a,a+1,a+2,a+2,a+1,a+3);}}G.setAttribute('position',new T3.BufferAttribute(A,3).setUsage(T3.DynamicDrawUsage));G.setAttribute('uv',new T3.BufferAttribute(U,2));G.setAttribute('normal',new T3.BufferAttribute(new Float32Array(N*6).map((_,i)=>i%3===2?1:0),3));G.setIndex(X);
  const t=bandT40(),b=new T3.Mesh(G,new T3.MeshLambertMaterial({map:t,emissiveMap:t,emissive:new T3.Color('#2c2a2c'),side:T3.DoubleSide}));b.frustumCulled=false;g.add(b);g.userData.b={G,A,N,M,w,x:I.pl,Z};R.tape=g;R.grp.add(g);}
function weht40(g,x){const q=g.userData.b,A=q.A;for(let i=0;i<q.N;i++){const u=(i%q.M)/q.M,s=4*u*(1-u),o=i*6,f=T*.07+i*.55+x*.01,z=q.Z+2+s*Math.sin(f)*2.2,y=36-s*5+s*Math.sin(f*1.3)*.9,k=s*Math.sin(f*.8)*1.1;A[o]=A[o+3]=q.x+i*q.w/q.M;A[o+1]=y+2.5;A[o+2]=z+k;A[o+4]=y-2.5;A[o+5]=z-k;}q.G.attributes.position.needsUpdate=true;
  g.userData.L.forEach((s,i)=>{const p=(T+i*24)%48;s.material.opacity=p<4||p>8&&p<12?.95:.10;});}
{const _g=g3Rig;g3Rig=function(r){if(!r.cap&&r.x>=G3.view.x0-360&&r.x<=G3.view.x0+G3.view.w+360)try{const{R,set}=g3RigObj(r);if(!R.tape)sperre40(R,set.info);const q=_g.apply(this,arguments);if(R.tape.userData.b)weht40(R.tape,r.x);return q;}catch(e){if(!SP40.f){SP40.f=1;console.warn('Absperrung',e);}}return _g.apply(this,arguments);};}
// ---------- Alte violette Bodenwölkchen werden Staub ----------
const VI40=new Set(['#3a2a44','#4a3a54','#3a3440','#4a3a2a']);
{const _s=smoke;smoke=function(x,y,n,col){if(VI40.has(col)&&V8.an&&G3.on&&state==='PLAY'&&y>GROUND-12){staub8(x,GZ===null?0:GZ,Math.min(n,5));return;}return _s.apply(this,arguments);};}
// ---------- Andi: Ausfallschritt bis an den Gegner, Blick auf ihn ----------
function ziel41(){const rs=rsAct();let b=1e9;for(const e of enemies){if(e.dead||e.gone||e.type==='heli'||rs&&(!e.rs||e.roof))continue;const dx=e.x-P.x,d=rs?Math.hypot(dx,e.rz-RS.hz):dx*P.face;if(d>8&&d<78&&Math.abs(e.y-P.y)<50&&d<b)b=d;}return b;}
for(const k of['b1','b2']){const m=MV37[k];if(!m)continue;const f0=m.f;m.f=function(F,t,mv,K){if(f0)f0(F,t,mv,K);if(hero!=='andi')return;const h=(mv.m.hit||7)+1;if(mv.z41===undefined||t<h&&mv.z41>1e8)mv.z41=ziel41();const d=mv.z41,w=t<h?ss37((t-1)/(h-1)):1-ss37((t-h-3)/9);if(w<=0)return;const s=d>1e8?.10:kl37((d-33)/36.8,0,.40)*w,v=F[15]>F[18]?15:18;F[0]+=s*.82;F[1]-=s*.16;F[v]+=s*1.02;F[v+1]+=s*.35*(t<h?4*w*(1-w):0);rumpf37(F,.14*w,0,0,0);kopf37(F,-.30*w,0,0);};}
// ---------- Ruhe im Gefecht: Beute-Anzeige kleiner und kürzer, solange gekämpft wird; kleine Zurufe räumen das Feld für große Ansagen ----------
const KP42={k:0,f:-9};
function kampf42(){if(KP42.f!==G3.frame){KP42.f=G3.frame;let n=0;if(G3.on&&state==='PLAY'){if(rsAct())n=ev.ph==='fight'?9:0;else for(const e of enemies)if(!e.dead&&!e.gone&&Math.abs(e.x-P.x)<230)n++;}KP42.k+=((n>=3?1:0)-KP42.k)*.12;}return KP42.k;}
{const _h=ls27HoldMs;ls27HoldMs=function(o){const v=_h.apply(this,arguments);return kampf42()>.5?Math.min(v,o.r>=3?1250:780):v;};}
{const _i=ls27Icon;ls27Icon=function(c,o,x,y,s){return _i.call(this,c,o,x,y,s*(1-.32*kampf42()));};}
{const _y=ls27Rays;ls27Rays=function(c,x,y,o,al){return _y.call(this,c,x,y,o,al*(1-.55*kampf42()));};}
{const _d=drawPopups;drawPopups=function(){try{const gr=(typeof X32!=='undefined'&&X32.ban?1:0)+(KS.show?1:0)+(LS27.act.length?1:0),B=rsAct()?Math.max(2,4-gr):4;for(let i=0;i<popups.length-B;i++)if(popups[i].life>12)popups[i].life=12;}catch(e){}return _d.apply(this,arguments);};}
// ---------- Reiterlose Pferde laufen auch während einer Exekution weg und stehen nie vor der nahen Kamera ----------
{let n=0;const _k=x32bHorsesTick;x32bHorsesTick=function(){n++;return _k.apply(this,arguments);};const _s=step;step=function(){const n0=n,r=_s.apply(this,arguments);if(n===n0&&X32.run&&rsAct()&&hitstop<=0&&(X32B.horses.length||X32B.horseO.size)){for(const e of Array.from(X32B.horseO.keys()))if(e.dead&&!e.x32bFall){e.x32bFall={side:Math.random()<.5?-1:1,lift:e.x32bLift||19};x32bHorseGo(e);}for(const h of X32B.horses)if(h.t<22)h.t=22;x32bHorsesTick();}return r;};}
{const _h=x32bHorses3;x32bHorses3=function(){const r=_h.apply(this,arguments);if(X32.ck>.35&&X32.run)for(const h of X32B.horses)if(h.o&&h.o.grp&&x32InView(h.x,h.z,46))h.o.grp.visible=false;return r;};}
// ---------- Startkarte: Held steht im Bild statt im Dunkeln; Sieg im Rig-Sturm: eine Meldung statt zweien ----------
{const _l=setupLevel;setupLevel=function(){const r=_l.apply(this,arguments);if(G3.on&&G3.ok&&P.x===90)P.x=300;return r;};}
{const _m=showMsg;showMsg=function(t){if(t==='RIG BEFREIT!'&&rsAct()&&G3.on&&G3.ok)return;return _m.apply(this,arguments);};}
{const _w=rsWin;rsWin=function(){const r=_w.apply(this,arguments);if(ev&&ev.ph==='win'&&X32.ban&&ev.t<2)X32.ban.T=Math.min(X32.ban.T,T-108);return r;};}
// Nach dem Sieg läuft der Held vor das Rig und jubelt dort (die Position nach dem Sturm war schon immer neben dem Rig)
{const _h=rsHero;rsHero=function(){if(!(rsAct()&&ev.ph==='win'&&G3.on&&G3.ok)||X32.run||P.mv||!P.onG){RS.jub=0;return _h.apply(this,arguments);}
  const B=RS.box,tx=RS.r.x+92,tz=Math.min(RS_C.zmax-8,B.z1+58),dx=tx-P.x,dz=tz-RS.hz,d=Math.hypot(dx,dz);
  if(d>7&&!(RS.jub>0)){const v=Math.min(5.2,1.2+d*.06);RS.vx+=(dx/d*v-RS.vx)*.16;RS.vz+=(dz/d*v-RS.vz)*.16;P.x+=RS.vx;RS.hz+=RS.vz;RS.yaw=angLerp(RS.yaw,Math.atan2(-RS.vz,RS.vx),.2);}
  else{RS.jub=(RS.jub||0)+1;RS.vx*=.7;RS.vz*=.7;RS.yaw=angLerp(RS.yaw,-Math.PI/2+.25,.12);}
  P.vx=Math.hypot(RS.vx,RS.vz);P.face=1;};}
