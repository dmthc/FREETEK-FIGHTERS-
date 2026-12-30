// ================= Stand 3D-37 · Teil 12: MINISPIELE IN DER ECHTEN 3D-WELT (Hakken, Basshorn, Scharfschütze, Stromkette) =================
// Vorher: flache Bilder mit alten Comicfiguren und schwarzen Rändern. Jetzt spielt alles auf dem Tek selbst: echte Figuren, echtes Rig, Menge, Licht, freie Kamera.
// Regeln, Zeiten, Punkte und Belohnungen bleiben, wie sie waren. Die Karten vor und nach dem Spiel liegen über der lebendigen Szene.
// ART12[art] = {start(e), tick(e) je Logikschritt, kam(C,e) Kamera, held(o,e) Haltung des Helden, bild(e) weitere Figuren und Teile je Bild}
const M12={e:null,art:'',X:0,hz:120,yaw:-Math.PI/2,rig:null,t:0,zeich:0,drin:0,err:{},welt:null,paar:new Map(),leute:[],pool:{m:[],w:[]},grp:null,foc:0,f1:520,jub:0,stol:0,sts:1,ki:0,kr:0,fA:'',wA:0,uhr:0};
const ART12={};
function an12(){const e=ev;return!!(e&&M12.e===e&&ART12[e.type]&&!M12.err[e.type]&&G3.on&&G3.ok&&state==='PLAY');}
function fehler12(err){const a=ev&&ev.type;if(a&&!M12.err[a]){M12.err[a]=1;console.error('Minispiel 3D',a,err);}weg12();}
// ---------- Eigene kleine Welt: Gegner, Teilchen und Standort des Spiels werden nur für Logik und Bild des Minispiels getauscht ----------
const WV12=[[()=>enemies,v=>{enemies=v;}],[()=>bullets,v=>{bullets=v;}],[()=>pickups,v=>{pickups=v;}],[()=>boss,v=>{boss=v;}],[()=>assist,v=>{assist=v;}],[()=>beams,v=>{beams=v;}],[()=>partiers,v=>{partiers=v;}],[()=>parts,v=>{parts=v;}],[()=>blood,v=>{blood=v;}],[()=>decals,v=>{decals=v;}],[()=>gibs,v=>{gibs=v;}],[()=>popups,v=>{popups=v;}],[()=>fxs,v=>{fxs=v;}],[()=>shells,v=>{shells=v;}],[()=>rings,v=>{rings=v;}],[()=>zaps,v=>{zaps=v;}],[()=>mists,v=>{mists=v;}],[()=>splats,v=>{splats=v;}],[()=>lights,v=>{lights=v;}],[()=>fx41,v=>{fx41=v;}],[()=>gasNades,v=>{gasNades=v;}],[()=>gasPuffs,v=>{gasPuffs=v;}],[()=>drones,v=>{drones=v;}],[()=>dildos,v=>{dildos=v;}],[()=>bossMarks,v=>{bossMarks=v;}],[()=>bossWaves,v=>{bossWaves=v;}],[()=>PACK.dogs,v=>{PACK.dogs=v;}],[()=>cam,v=>{cam=v;}]];
const HV12={x:0,y:0,vx:0,vy:0,face:1,onG:true,hurtT:0,flash:0,muzzle:0,recoil:0,aimLock:0,beam:null,whip:null,dashT:0,meleeT:0,mv:null,grab:null,nade:null,grabT:0,inv:0,dance:null,gasT:0,tripT:0,runPh:0},HK12_=Object.keys(HV12);
function frisch12(X){const L=WV12.map(v=>Array.isArray(v[0]())?[]:null);L[L.length-1]=X-320;return{L,P:HK12_.map(k=>k==='x'?X:k==='y'?GROUND:HV12[k])};}
function welt12(f){const M=M12,W=M.welt;if(M.drin||!W)return f();M.drin=1;const s=WV12.map(v=>v[0]()),h=HK12_.map(k=>P[k]),hz=RS.hz;WV12.forEach((v,i)=>v[1](W.L[i]));HK12_.forEach((k,i)=>{P[k]=W.P[i];});RS.hz=M.hz;
  try{return f();}finally{WV12.forEach((v,i)=>{W.L[i]=v[0]();v[1](s[i]);});HK12_.forEach((k,i)=>{W.P[i]=P[k];P[k]=h[i];});RS.hz=hz;M.drin=0;}}
function los12(){const M=M12,e=ev;if(!e||!ART12[e.type]||M.err[e.type]||!G3.on||!G3.ok)return;const px=P.x;let r=null;for(const q of rigs)if(!r||Math.abs(q.x-px)<Math.abs(r.x-px))r=q;let X=px;if(r)try{const I=rigSet(r).info;X=r.x+(I.w/2-I.ax);}catch(q){X=r.x;}
  Object.assign(M,{e,art:e.type,rig:r,X,hz:120,yaw:-Math.PI/2,t:0,jub:0,stol:0,ki:0,kr:0,fA:'',wA:0,foc:0});M.paar.clear();M.welt=frisch12(X);fpP=[];try{welt12(()=>ART12[e.type].start(e));}catch(err){fehler12(err);}}
function weg12(){const M=M12;if(XCAM.ev&&XCAM.ev===M.e){XCAM.on=false;XCAM.ev=null;XCAM.cull=null;XCAM.tents=1;XCAM.roll=0;KCF.k=0;}if(M.e&&ART12[M.art]&&ART12[M.art].ende)try{ART12[M.art].ende();}catch(q){}M.e=null;M.welt=null;M.paar.clear();if(M.grp)M.grp.visible=false;for(const r of M.leute)r.o.grp.visible=false;}
// ein Bulle in dieser Welt (gleiche Art wie im Rig-Sturm: steht frei im Raum, stirbt als Gelenkpuppe)
let id12=9e5;
function cop12(typ,x,z,yaw,o){const D=ENEMY[typ]||ENEMY.cop,q=Object.assign({type:typ,id:++id12,x,y:GROUND,w:D.w,h:D.h,hp:D.hp,maxHp:D.hp,face:1,st:'walk',stT:0,animT:ri(0,40),flash:0,hurt:0,kb:0,kbz:0,dead:false,dT:0,range:100,spd:1,shield:typ==='shield'?2:0,cool:99,rs:1,rz:z,ry:0,yaw},o||{});if(typ==='cop'&&q.fem===undefined&&Math.random()<.32)q.fem=1;enemies.push(q);return q;}
// Treffer: fliegt als Gelenkpuppe weg (vx, hoch in Einheiten je Logikschritt), Blut in der richtigen Tiefe
function weg12Cop(q,vx,hoch,blut){if(q.dead)return;q.dead=true;q.dT=0;q.how='blown';q.kdir=vx<0?-1:1;q.kb=q.kbz=0;q.bvx=vx;q.bvy=-hoch;q.bvr=0;q.brot=0;gzRun(q.rz,()=>{const y=q.y-46;bleed(q.x,y,blut||18,3.6);mist(q.x,y,5,1.6);chunks(q.x,y+6,3,3.4);});}
function toteTick12(){for(const q of enemies){if(q.hurt>0)q.hurt--;if(q.flash>0)q.flash--;q.animT++;if(!q.dead)continue;if(q.how!=='blown'){q.rz+=q.kbz||0;q.kbz=(q.kbz||0)*.9;}const n=decals.length;updDeath(q);for(let i=n;i<decals.length;i++){decals[i]._z=q.rz+rnd(-8,8);decals[i]._rs=1;}}enemies=enemies.filter(q=>!q.gone);}
function tick12(){if(!an12())return;const M=M12,e=ev;M.t++;if(M.jub>0)M.jub--;if(M.stol>0)M.stol--;M.ki*=.90;M.kr+=((e.phase==='res'||e.end?1:0)-M.kr)*.045;try{welt12(()=>{ART12[e.type].tick(e);toteTick12();updParticles();});}catch(err){fehler12(err);}}
// ---------- Raver nah am Geschehen ----------
function raver12(L,saat){const M=M12;if(!M.grp){M.grp=new T3.Group();G3.scene.add(M.grp);}for(const r of M.leute){r.o.grp.visible=false;M.pool[r.w?'w':'m'].push(r.o);}M.leute=[];const n=G3.q==='hoch'?99:G3.q==='mittel'?7:G3.q==='niedrig'?5:3;
  L.slice(0,n).forEach((q,i)=>{const w=q.w===undefined?(i*7+saat)%5<2:q.w,v=1+((saat*131+i*389+(w?97:0))%1900),pl=M.pool[w?'w':'m'];let o=pl.pop();if(!o){o=fig3New(tekDes(w?1:0),undefined,{lod:1});M.grp.add(o.grp);}if(!o.c32){o.grp.visible=false;pl.push(o);return;}if(o.c32.n==='rm'||o.c32.n==='rw'){o.c32.lv=v;c32Rave(o,c32Crowd(o.c32.n,v));}o.k37=null;fig3Tint(o,q.d===undefined?.10:q.d,q.d>.4?[.10,.06,.20]:[.24,.18,.44]);o.mesh.castShadow=true;o.face=1;
    M.leute.push(Object.assign({o,w,v,ph:((i*37)%10)/100-.05,amp:.9+((i*53)%10)/25,stil:(i*5+saat)%TANZ37,yaw:-Math.PI/2,gr:.96+((i*29)%8)/100,p:i},q,{w}));});}
function raverBild12(f){const M=M12;if(!M.grp)return;M.grp.visible=true;for(const r of M.leute){const g=r.o.grp,q=f(r)||{};g.visible=q.weg?false:true;if(q.weg)continue;g.position.set(r.x,q.y||0,r.z);g.scale.setScalar(r.gr);g.rotation.set(0,r.yaw,0);npc37(r.o,r,Object.assign({art:'tanz',stil:r.stil,ph:r.ph,amp:r.amp,w:r.w,yaw:r.yaw},q));if(q.mund)fig3Expr(r.o,{mouth:q.mund,eyes:q.augen||0});}}
// ---------- Held ----------
function held12(){const A=ART12[ev.type],M=M12;if(!A.held)return;const o=g3Fig(P,DES[hero],hero,{face:1}),g=o.grp;o.face=1;g.visible=true;g.scale.set(1,1,1);g.rotation.order='XYZ';g.position.set(P.x,GROUND-P.y,M.hz);g.rotation.set(0,M.yaw,0);fig3Flash(o,0);fig3Tint(o,0);const u=o.mat&&o.mat.userData.u;if(u&&u.uRimB)u.uRimB.value=2.2;fig3HideItems(o);A.held(o,ev);}
{const _gp=g3Player;g3Player=function(){if(!M12.zeich)return _gp.apply(this,arguments);try{held12();const A=ART12[ev.type];if(A.bild)A.bild(ev);}catch(err){M12.pan=err;}};}
{const _h=hl26Hero;hl26Hero=function(){if(M12.zeich)return;return _h.apply(this,arguments);};}
// ---------- Bild ----------
const NAH12=T3?{e:new T3.Vector3(),a:new T3.Vector3()}:null;
function bild12(){const M=M12,e=ev,A=ART12[e.type];welt12(()=>{const C=XCAM;C.on=true;C.ev=e;C.k=1;C.ff=1;C.tents=0;C.near=6;C.roll=0;C.fov=40;C.cull=A.seite?null:{lx:M.X-398,x0:M.X-950,w:1900};M.foc=0;A.kam(C,e);const r=M.rig,c=r&&r.cap,s=r&&r.siege,ka=r&&!A.dunkel;if(ka){r.cap=true;r.siege=false;}M.zeich=1;M.pan=null;try{drawSide3D();}finally{M.zeich=0;if(ka){r.cap=c;r.siege=s;}}});if(M.pan)throw M.pan;}
// Mensch und Rig bleiben scharf, der Wald dahinter wird weich
{const _ds=ppDofState;ppDofState=function(scene,cam_){const M=M12;if(M.zeich&&M.foc>0&&PP.useDof&&scene===G3.scene){const D=PP.dof;D.focus=M.foc;D.f0=M.foc+60;D.f1=M.foc+M.f1;D.k=1;return;}return _ds.apply(this,arguments);};}
{const _v=voll37;voll37=function(){return _v()||an12();};}
// übrig gebliebene Teile verschwinden, sobald das Minispiel vorbei ist (auch bei Abbruch)
{const _r=render;render=function(){if(M12.e&&(ev!==M12.e||state!=='PLAY'))weg12();return _r.apply(this,arguments);};}
// ---------- Karten: Regeln vor dem Spiel, Ergebnis danach – die Szene bleibt sichtbar ----------
function karte12(titel,col,zeilen,dur){const t=ev.pT||0,a=Math.min(1,t/10)*clamp((dur-t)/9,0,1),x=UI11.xl+46;if(a<=0)return;ctx.save();tafel11(a,940);ctx.globalAlpha=a;const zl=(i,f)=>{const k=ss37(clamp((t-3-i*4)/11,0,1));if(k<=0)return;ctx.save();ctx.globalAlpha=a*k;ctx.translate(-30*(1-k),0);f();ctx.restore();};
  zl(0,()=>{ctx.fillStyle=col;ctx.fillRect(x,168,44,4);txt('MINISPIEL',x+58,171,11,'#d8ceee','left');});zl(1,()=>{const s=tr(titel);let z=52;ctx.font=z+'px '+FONT;while(z>20&&ctx.measureText(s).width>640){z--;ctx.font=z+'px '+FONT;}ctx.save();ctx.shadowColor=col;ctx.shadowBlur=20;txt(titel,x,226,z,'#ffffff','left');ctx.restore();});
  zeilen.forEach((s,i)=>zl(2+i,()=>{const l=i===zeilen.length-1,y=300+i*62;ctx.fillStyle=l?'#fff200':col;ctx.beginPath();ctx.arc(x+7,y,5,0,TAU);ctx.fill();umbruch12(s,x+30,y,14,l?'#fff200':'#ffffff',560);}));
  const y=300+zeilen.length*62+10;uiBar(x,y,300,7,t/dur,col);txt('GLEICH GEHT ES LOS',x,y+24,9,'#c8b8e8','left');ctx.restore();}
function umbruch12(s,x,y,z,c,w){s=tr(s);ctx.font=z+'px '+FONT;if(ctx.measureText(s).width<=w){txt(s,x,y+1,z,c,'left');return 1;}const W_=s.split(' '),L=[];let l='';while(z>9){ctx.font=z+'px '+FONT;L.length=0;l='';for(const q of W_){const t=l?l+' '+q:q;if(ctx.measureText(t).width>w&&l){L.push(l);l=q;}else l=t;}L.push(l);if(L.length<=2)break;z--;}L.forEach((q,i)=>txt(q,x,y+(i-(L.length-1)/2)*(z+8)+1,z,c,'left'));return L.length;}
function ergebnis12(titel,col,zeilen,fx,t){const a=Math.min(1,t/12),x=UI11.xl+46;ctx.save();tafel11(a,900);ctx.globalAlpha=a;const zl=(i,f)=>{const k=ss37(clamp((t-4-i*5)/12,0,1));if(k<=0)return;ctx.save();ctx.globalAlpha=a*k;ctx.translate(-30*(1-k),0);f();ctx.restore();};let y=214,n=0;
  zl(n++,()=>{ctx.save();ctx.shadowColor=col;ctx.shadowBlur=18;zeil11(titel,x,y,42,'#ffffff',620);ctx.restore();});y+=62;for(const[s,c]of zeilen){const yy=y;zl(n++,()=>umbruch12(s,x,yy,16,c,560));y+=44;}
  if(fx&&fx.length){y+=8;const y0=y;zl(n++,()=>{txt('AUSWIRKUNGEN',x,y0,10,'#c8b8e8','left');ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(x,y0+12,540,1);});y+=38;for(const f of fx){const yy=y;zl(n++,()=>umbruch12(f[0],x,yy,13,f[1]||'#ffffff',560));y+=42;}}ctx.restore();}
const mische12=(a,b,k)=>a+(b-a)*k;
// ================= 1) HAKKEN: der Held tanzt frontal vor dem Rig, jeder Tipp ist ein Kick, Raver ringsum, Bullen laufen ins Bild =================
// Kick-Ablauf in Beinlängen: Bild, vor, hoch, außen, Fußspitze (minus = Zehen hoch), Knie nach außen
const HK12=[[0,0,0,0,0],[3,.12,.40,.05,.62],[6.5,.70,.39,.22,-.16],[10,.64,.20,.27,-.46],[13,.26,.10,.13,-.12],[16,-.05,.01,.01,.06],[19,0,0,0,0]],_t12=new Float32Array(8),_F12=new Float32Array(59);
function hakk12(K,F,e){const M=M12,p=beatPos(),df=K.df||0,dt=df/60,dn=Math.pow(.5+.5*Math.cos(TAU*p),1.5),en=.80+.30*Math.min(1,e.hype/60),sub=hitstop>0?0:G3.sub||0,Z=K.hk12||(K.hk12={o:new Float32Array(8),s:{x:0,v:0}});m35At('idA',K.p0+K.uhr,F);
  // Füße unter den Körper, Knie weich, Federn auf jeden Schlag
  F[15]+=(.03-F[15])*.9;F[17]+=(.130-F[17])*.9;F[18]+=(-.03-F[18])*.9;F[20]+=(-.130-F[20])*.9;F[1]-=.075+.055*dn;let w=0,akt=0,vor=0;const a=Math.min(1,df*.66);
  for(let l=0;l<2;l++){const t=e.leg[l].t+sub,s=l===0?1:-1,q=t<19?taf37(HK12,t,_t12):[0,0,0,0],n=l*4;for(let i=0;i<4;i++)Z.o[n+i]+=(q[i]-Z.o[n+i])*a;const f=s>0?15:18,g=s>0?18:15,y=s>0?22:24,h=t<19?Math.sin(Math.PI*clamp(t/11,0,1)):0;
    F[f]+=Z.o[n];F[f+1]+=Z.o[n+1];F[f+2]+=s*Z.o[n+2];F[y]+=Z.o[n+3];F[g+1]+=h*.065;F[1]+=h*.105;F[2]-=s*.045*h;F[0]-=.035*h;if(t<19){const b=t<14?Math.sin(Math.PI*.5*clamp(t/5,0,1)):clamp((21-t)/7,0,1);w-=s*b;akt=Math.max(akt,b);vor=Math.max(vor,h);if(t>12)F[1]-=.05*Math.sin(Math.PI*clamp((t-12)/7,0,1));}}
  // ohne Tipp: leichter Tritt auf der Stelle
  {const c=Math.cos(Math.PI*p),r=1-akt;F[16]+=.12*r*Math.pow(Math.max(0,-c),1.6);F[22]+=.35*r*Math.max(0,-c);F[19]+=.12*r*Math.pow(Math.max(0,c),1.6);F[24]+=.35*r*Math.max(0,c);}
  fed37(Z.s,akt>.05?w:.62*Math.cos(Math.PI*p),24,.58,dt);w=clamp(Z.s.x,-1.35,1.35);huefte37(F,.055*w,-.16*w);rumpf37(F,.15+.07*dn-.24*vor,.34*w*en,.075*w,.75);kopf37(F,.16*dn-.05,-.12*w,-.05*w);
  // Fäuste pumpen im Wechsel: eine am Kinn, eine an der Hüfte
  for(const s of[1,-1]){const q=clamp(.5+.5*s*w*en,-.08,1.12),b=1-q;arm37(F,s,[-.50*b+.52*q,-.80*b-.50*q,.36*b+.42*q],[.80*b+.42*q,-.16*b+.88*q,-.02*b-.30*q],[.80*b+.30*q,-.16*b+.92*q,-.1*b-.25*q],[-.1*b-.2*q,-.2*b+.1*q,-1],.96);}K.gR=K.gL=1;
  if(M.jub>0){tanz37(K,_F12,11,0,1.25);m35Mix(F,_F12,ss37((46-M.jub)/6)*ss37(M.jub/9));if(M.jub>8&&M.jub<42)K.gR=K.gL=.2;}
  else if(M.stol>0){const k=Math.sin(Math.PI*(1-M.stol/24)),r=M.sts;F[0]+=.10*k;F[1]-=.05*k;F[2]+=.06*k*r;rumpf37(F,.36*k,.22*k*r,.14*k*r,.2);arm37(F,1,[.25,.05,.95],[.35,.35-.3*r,.85],[.3,.2,.9],[0,-1,0],k*.85);arm37(F,-1,[.25,.05,.95],[.35,.35+.3*r,.85],[.3,.2,.9],[0,-1,0],k*.85);K.gR=K.gL=1-.85*k;}
  m35Norm(F);}
// enttäuscht nach einem Stolpertanz: Schultern hängen, Kopf schüttelt langsam
function traurig12(F,K){rumpf37(F,.20,0,0,.4);kopf37(F,.30,.20*Math.sin(K.uhr*3.2)*Math.min(1,K.uhr),0);for(const s of[1,-1])arm37(F,s,[.06,-.98,.16],[.22,-.96,.06],[.2,-.97,0],[0,0,-1],.8);}
const schuh12=(c,x,y,s,l,col)=>{c.save();c.translate(x,y);c.scale(l===0?-s:s,s);c.rotate(.10);c.fillStyle=col;c.beginPath();c.ellipse(0,-7,8.4,11,.10,0,TAU);c.fill();c.beginPath();c.ellipse(.6,11,6.4,6.6,0,0,TAU);c.fill();c.globalAlpha*=.42;c.fillStyle='#0a0412';for(let i=-2;i<=2;i++)c.fillRect(-6,-9+i*4,12,1.5);c.fillRect(-4.6,8,10,1.5);c.fillRect(-4.6,12,10,1.5);c.restore();};
ART12.hakken={
  start(e){const M=M12,X=M.X,z=M.hz;M.f1=640;raver12([[-34,-96],[62,-84],[-92,-112],[112,-104],[16,-126],[-150,-86],[160,-70],[-128,44,.55],[214,-54]].map(q=>({x:X+q[0],z:z+q[1],d:q[2],yaw:-Math.PI/2+clamp(-q[0]/260,-.5,.5)+(q[2]?Math.PI*.80:0)})),lvl*7+(M.rig?M.rig.id||0:0)+3);},
  tick(e){const M=M12,X=M.X,z=M.hz;if(e.face==='hurt'&&M.fA!=='hurt'){M.stol=24;M.sts=Math.random()<.5?-1:1;}M.fA=e.face;
    // Bass-Welle: Druckring, Staubkranz, alle springen
    if(e.wave&&!M.wA){M.jub=46;M.ki=1;gzRun(z,()=>{ringFx(X,GROUND-1,300,'#00e5ff',.3,28);ringFx(X,GROUND-1,190,'#ff2f7a',.3,22);});for(let i=0;i<30;i++){const a=i/30*TAU+Math.random()*.2,v=rnd(4.2,6.4);rauch8(X+Math.cos(a)*16,rnd(1,5),z+Math.sin(a)*14,{r:rnd(4,6),r1:rnd(13,20),L:ri(30,52),a:.30,vx:Math.cos(a)*v,vy:rnd(.1,.4),vz:Math.sin(a)*v*.8,br:.925,c:pick(['#6a5e5a','#5a5050','#7a6c64'])});}g3Light(X,GROUND-40,z-30,'#00e5ff',1.7,420,16,'hk12w');}
    M.wA=e.wave;for(let l=0;l<2;l++){const g=e.leg[l];if(g.t===13||g.t===3){const s=l?1:-1,n=g.t===3?2:4;for(let i=0;i<n;i++)rauch8(X+s*rnd(8,20),rnd(.5,3),z+rnd(4,18),{r:rnd(2,3.4),r1:rnd(7,11),L:ri(20,36),a:.24,vx:s*rnd(.1,1.1),vy:rnd(.1,.5),vz:rnd(.1,.9),br:.93,c:pick(['#6a5e5a','#5a5050','#8a7a70'])});}}
    // Bullen: kommen links aus der Menge, wollen die Anlage ausmachen
    for(const c of e.cops)if(!M.paar.has(c))M.paar.set(c,cop12(c.kind,X-270,z-92,0,{ohne37:1}));
    for(const[c,q]of M.paar){if(q.gone||q.dead){if(q.gone)M.paar.delete(c);continue;}
      if(!q.f12){if(c.dead){if(c.how==='walk'){q.f12=1;q.t12=0;}else{const n=rnd(8,12);weg12Cop(q,-n,rnd(6.5,9.5),24);continue;}}
        else{const u=clamp((c.x+20)/138,0,1),x=mische12(X-270,X-62,u),zz=mische12(z-92,z-26,u);if(q.a12===undefined){q.a12=0;}q.yaw=-Math.atan2(zz-q.rz||.3,x-q.x||1);q.x=x;q.rz=zz;q.a12+=((u>.55?1:0)-q.a12)*.08;}}
      if(q.f12===1){q.t12++;q.yaw+=(-.35-q.yaw)*.1;q.a12+=(1-q.a12)*.12;if(q.t12>78)q.f12=2;}
      else if(q.f12===2){q.t12++;q.x-=2.5;q.rz-=.75;q.yaw=Math.PI+.28;q.a12*=.9;if(q.x<X-330){q.gone=true;M.paar.delete(c);}}
      q.hak37=(F,K,src)=>{const k=ss37(q.a12||0);if(k<=.01)return;const w=q.f12===1?Math.sin(K.uhr*9):0;arm37(F,-1,[.80,.02,.40],[.90,.40,.05],[.15,.98,0],[1,.05,0],k);K.gH=.12;if(q.f12===1)arm37(F,1,[.30,-.50,.70],[.55,.55,-.45+.35*w],[.2,.4,-.8],[-.2,-.8,0],k);};}
  },
  kam(C,e){const M=M12,X=M.X,z=M.hz,t=M.t+(hitstop>0?0:G3.sub||0),k=ss37(t/112),r=ss37(M.kr),s=Math.sin(t*.0105),s2=Math.sin(t*.0062+1),bp=beatPulse(),q=1-k,ki=M.ki*M.ki;
    C.eye.set(X+130*q+s*26*k-46*r,mische12(104,50+s2*5,k)-6*r,z+mische12(318,178,k)-16*r+26*ki-bp*2.2);C.at.set(X+mische12(-64,30,k)-92*r*k,mische12(66,44,k)+3*r,z);C.fov=40+ki*5;C.roll=s*.010+(e.lean||0)*.004;M.foc=C.eye.distanceTo(NAH12.a.set(X,44,z));},
  held(o,e){const M=M12,res=e.phase==='res',gut=res&&(e.acc||0)>=.45,C=XCAM.eye;let q={art:'steh',stil:0,hak:(F,K)=>hakk12(K,F,e)};if(res)q=gut?{art:'tanz',stil:(SG37[hero]||SG37.andi)[Math.floor(e.pT/140)%2],amp:1.15}:{art:'steh',stil:1,hak:traurig12};
    npc37(o,P,Object.assign(q,{S:ST37[hero]||ST37.dimitri,yaw:M.yaw,ue:.30,blick:[C.x,C.y+10,C.z],bw:.62}));const f=e.face,h=f==='hurt';fig3Expr(o,res?(gut?{mouth:'laugh',eyes:.3,raise:.3}:{mouth:'frown',brow:-.6,eyes:.2}):h?{mouth:'pain',brow:-.5,eyes:.35}:f==='laugh'||M.jub>0?{mouth:'laugh',eyes:.35,raise:.4}:{mouth:'grin',brow:.15,eyes:.08});
    const L=['#ff2f7a','#00e5ff','#b040ff','#ffb020'],b=((Math.floor(beatPos())%4)+4)%4,bp=beatPulse();g3Light(P.x-86,GROUND-92,M.hz-50,L[b],1.1+bp*1.7,270,4,'m12a');g3Light(P.x+86,GROUND-92,M.hz-50,L[(b+1)%4],1.1+bp*1.7,270,4,'m12b');g3Light(P.x+46,GROUND-104,M.hz+112,'#ffe8d0',.80,300,4,'m12k');},
  bild(e){const M=M12,en=e.hype/100,res=e.phase==='res',gut=!res||(e.acc||0)>=.45;raverBild12(r=>{if(M.jub>0||res&&gut)return{art:'tanz',stil:r.p%3?2:11,amp:1.25,mund:'laugh'};if(res)return{art:'steh',stil:r.p%4,mund:'frown'};const ruh=en<.22&&r.p%2;return{stil:ruh?7:en>.62&&r.p%2===0?(r.p%4?2:0):r.stil,amp:.75+en*.55,mund:en>.5?'laugh':'grin'};});}};
{const _s=startHakken;startHakken=function(){_s.apply(this,arguments);los12();};const _u=updHakken;updHakken=function(){_u.apply(this,arguments);tick12();};const _f=hkFrames;hkFrames=function(){return an12()?[]:_f.apply(this,arguments);};
 const _d=drawHakkenScene;drawHakkenScene=function(){if(an12())try{bild12();G3.drew=true;return;}catch(err){fehler12(err);}return _d.apply(this,arguments);};
 const _h=drawHakkenHUD;drawHakkenHUD=function(){if(!an12())return _h.apply(this,arguments);hakkenHUD12(ev);};}
// Anzeige: zwei schlanke Leuchtbahnen rechts, große Fußtasten in den Ecken, HYPE unter der Lebensleiste
function hakkenHUD12(e){const c=ctx,xl=UI11.xl,xr=UI11.xr,bp=beatPos(),pul=beatPulse(),Y=590,O=112,V=192,B=104,XL=[xr-378,xr-262],F=['#ff2f7a','#00e5ff'];
  if(e.phase==='intro'){karte12('HAKKEN-BATTLE!','#00e5ff',['GABBER HAKKEN VOR DEM SOUNDSYSTEM: LINKS, RECHTS, LINKS, RECHTS','LINKS TIPPEN (◄ / A) = LINKES BEIN · RECHTS TIPPEN (► / D) = RECHTES BEIN','TIPPEN, WENN DER SCHUH DIE LINIE TRIFFT · JEDE 8ER-KOMBO = BASS-WELLE','GUT GETANZT = WENIGER BULLEN-NACHSCHUB, LEBEN, SUPERS, BASS-BOOST'],100);return;}
  if(e.phase==='res'){if(!fatal){const r=e.res;ergebnis12(r.n,'#00e5ff',[['TREFFER '+Math.round(e.acc*100)+'% · MAX-KOMBO '+e.maxC,'#ffffff'],['LEBEN +'+(r.hp>200?'VOLL':r.hp)+' · SUPERS +'+r.sup+' · '+r.pts+' PUNKTE','#28e07a']],e.fx,e.pT-((e.res&&e.acc>=.45)?116:0));}return;}
  // Stimmung
  {const x=xl+20,y=UI11.py+16,w=236,heiss=e.hype>70,col=heiss?'#ff00e5':'#00e5ff',g=c.createLinearGradient(x-8,0,x+w+60,0);g.addColorStop(0,'rgba(8,3,18,.70)');g.addColorStop(.7,'rgba(8,3,18,.42)');g.addColorStop(1,'rgba(8,3,18,0)');c.save();c.fillStyle=g;rrPath(c,x-8,y-13,w+68,42,10);c.fill();c.restore();txt('HYPE',x,y,10,'#ffffff','left');txt(Math.round(e.hype)+' %',x+w,y,10,col,'right');uiBar(x,y+13,w,7,e.hype/100,col);}
  if(e.combo>=2){const s=1+pul*.10,x=xl+34,y=UI11.py+92;c.save();c.translate(x,y);c.scale(s,s);txt('x'+e.combo,0,0,Math.min(46,24+e.combo),e.combo>=16?'#ff5ae8':'#fff200','left');c.restore();txt('KOMBO',x+2,y+34,9,'#d8ceee','left');}
  // Bahnen
  c.save();for(let l=0;l<2;l++){const x=XL[l],an=e.lanesFx[l]/8,g=c.createLinearGradient(0,O,0,Y+44);g.addColorStop(0,'rgba(8,3,20,0)');g.addColorStop(.22,'rgba(8,3,20,.46)');g.addColorStop(1,'rgba(8,3,20,.72)');c.fillStyle=g;c.fillRect(x-B/2,O,B,Y+44-O);
    if(an>0){const h=c.createLinearGradient(0,Y,0,Y-330);h.addColorStop(0,F[l]);h.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=an*.42;c.fillStyle=h;c.fillRect(x-B/2,Y-330,B,330);c.globalAlpha=1;}
    for(const q of[x-B/2,x+B/2]){const h=c.createLinearGradient(0,O,0,Y+44);h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(.35,F[l]);h.addColorStop(1,F[l]);c.globalAlpha=.55+pul*.3;c.fillStyle=h;c.fillRect(q-1,O,2,Y+44-O);}c.globalAlpha=1;}
  // Taktstriche
  for(let b=Math.ceil(bp);b<bp+2.6;b++){const y=Y-(b-bp)*V;if(y<O+30)continue;c.globalAlpha=clamp((y-O)/220,0,1)*(((b%4)+4)%4===0?.42:.18);c.fillStyle='#ffffff';c.fillRect(XL[0]-B/2+4,y-.75,XL[1]-XL[0]+B-8,1.5);}c.globalAlpha=1;
  // Trefferlinie mit Zielfeldern
  for(let l=0;l<2;l++){const x=XL[l],an=e.lanesFx[l]/8,s=1+an*.07;c.save();c.translate(x,Y);c.scale(s,s);rrPath(c,-46,-27,92,54,15);c.fillStyle='rgba(6,2,16,.72)';c.fill();if(an>0){c.globalAlpha=an*.8;c.fillStyle=F[l];c.fill();c.globalAlpha=1;}c.lineWidth=2.6+pul*1.6;c.strokeStyle=F[l];c.shadowColor=F[l];c.shadowBlur=10+pul*14;c.stroke();c.shadowBlur=0;c.globalAlpha=.34;schuh12(c,0,0,1.0,l,'#ffffff');c.restore();}
  // Schuhe laufen auf die Linie zu
  if(e.phase==='play')for(const n of e.notes){const d=(n.b-bp)*V,x=XL[n.l],y=Y-d;if(n.r==='p'||n.r==='g'){if(n.at12===undefined)n.at12=M12.t;const q=(M12.t-n.at12)/15;if(q<1){c.globalAlpha=(1-q)*.95;c.lineWidth=5*(1-q)+1;c.strokeStyle=n.r==='p'?'#fff6a0':F[n.l];const s=1+q*.75;rrPath(c,x-46*s,Y-27*s,92*s,54*s,15*s);c.stroke();c.globalAlpha=1;}continue;}
    if(y<O-20||y>Y+130)continue;const m=n.r==='m',a=clamp((y-O)/90,0,1)*(m?clamp(1-(y-Y)/110,0,.45):1);if(a<=0)continue;c.globalAlpha=a;rrPath(c,x-42,y-23,84,46,13);const g=c.createLinearGradient(0,y-23,0,y+23);if(m){g.addColorStop(0,'#5a4a62');g.addColorStop(1,'#2c2234');}else{g.addColorStop(0,n.l?'#8af6ff':'#ff8ab8');g.addColorStop(.35,F[n.l]);g.addColorStop(1,n.l?'#0088a8':'#b0104e');}c.fillStyle=g;if(!m){c.shadowColor=F[n.l];c.shadowBlur=14;}c.fill();c.shadowBlur=0;c.lineWidth=1.5;c.strokeStyle='rgba(255,255,255,.6)';c.stroke();schuh12(c,x,y,.92,n.l,m?'#8a7a92':'#ffffff');}
  c.globalAlpha=1;c.restore();
  // Urteil über der Trefferlinie
  if(e.msgT>0&&e.msg){const gr=e.msg==='PERFEKT!'||e.msg==='GUT!'||e.msg==='DANEBEN!',a=Math.min(1,e.msgT/8);c.save();c.globalAlpha=a;if(gr){const u=1-e.msgT/20,s=1+Math.max(0,1-u*6)*.5;c.translate((XL[0]+XL[1])/2,Y+66+u*5);c.scale(s,s);txt(e.msg,0,0,18,e.msg==='PERFEKT!'?'#fff200':e.msg==='GUT!'?'#28e07a':'#ff3a5a');}else{const s=1+Math.max(0,(e.msgT-34)/10)*.5;c.translate(XL[0]-B/2-196,UI11.cy+66);c.scale(s,s);txt(e.msg,0,0,23,e.msg.startsWith('BULLE')?'#ff3a5a':'#00e5ff');}c.restore();}
  // Einzähler
  if(bp<e.b0-.1){const n=Math.ceil(e.b0-bp);if(n>=1&&n<=3){const f=1-((e.b0-bp)%1);c.save();c.globalAlpha=clamp(1.25-f,0,1);txt(String(n),(XL[0]+XL[1])/2,330,Math.round(56+f*20),'#ffffff');c.restore();}}
  // Fußtasten
  for(let l=0;l<2;l++){const x=l?xr-104:xl+104,y=606,an=e.lanesFx[l]/8,R=62;c.save();c.translate(x,y);const s=1-an*.06;c.scale(s,s);c.beginPath();c.arc(0,0,R,0,TAU);c.fillStyle='rgba(8,3,20,.50)';c.fill();c.globalAlpha=.16+an*.7;c.fillStyle=F[l];c.fill();c.globalAlpha=1;c.lineWidth=2.5;c.strokeStyle=F[l];c.stroke();schuh12(c,0,-7,1.55,l,'#ffffff');txt(l?'RECHTS':'LINKS',0,38,8,'#ffffff');if(!isTouch){txt(l?'► / D':'◄ / A',0,-R-14,10,F[l]);}c.restore();}}
