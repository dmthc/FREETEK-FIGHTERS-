// ================= Stand 3D-37 · Teil 22: STARTBILD UND GARDEROBE LEBEN =================
// Bisher standen die vier auf dem Startbild in vier festen Haltungen und wippten kaum sichtbar. Jetzt spielen sie mit derselben Technik wie in den Story-Szenen
// (echte Aufnahmen, Handhaltungen, Blicke, feste Füße mit richtigen kleinen Schritten): Sie reden und lachen miteinander, stoßen an, geben sich die Faust, tanzen
// im Takt. Wer ausgewählt wird, kommt nach vorn, zieht seine Waffe, winkt, tanzt, zeigt auf den Startknopf. Dasselbe in der Garderobe. Stumm: kein Ton, keine Stimmen.
const neuK25=()=>({A:{},F:{},t:20,dt:0,tt:null,lang:false,sp:null,txt:'',t0:0,ev:[],n:{sz:0,vorn:0},W:null,r:1+Math.floor(Math.random()*1e6),err:0});
const CREW25=Object.assign(neuK25(),{f:-1,wer:null,nar:0,sE:0,sn:'',vE:1e9,vi:0,vz:0,vp:''}),GAR25=Object.assign(neuK25(),{h:null,pose:'',o:null});
const YB25={andi:.26,jess:.10,dimitri:-.10,gio:-.26},TZ25={jess:[1,3,7],andi:[0,7,5],dimitri:[0,5,6],gio:[1,13,7]},SO25={andi:[0,5],dimitri:[6,5],gio:[13,1]};
S35C.gio={idle:'idD',i0:6};
// Ruhehaltungen, die man von vorn lesen kann (Hände in den Taschen sehen frontal aus wie fehlende Arme); gelten nur hier, nicht in den Story-Szenen
Object.assign(RUHE36,{raucht25:a=>{a.hand('R',rh36('zigi'),a.rd);a.hand('L',rh36('haengL'),a.rd);},denkt25:a=>{a.hand('R',rh36('kinn'),a.rd);a.hand('L',rh36('ellbogen'),a.rd);},khoer25:a=>{a.hand('R',rh36('khoerer'),a.rd);a.hand('L',rh36('huefte'),a.rd);}});
const RW25={jess:['huefteR','verschr','huefte','huefteL'],andi:['raucht25','verschr','denkt25'],dimitri:['verschr','huefteR','khoer25','huefte'],gio:['pulli','verschr','gurte','denkt25']},LH25={jess:['haar','brille'],andi:['nase','schweiss'],dimitri:['brille','nase'],gio:['bart','nase']},_rw25={},_lh25={};
const zuf25=(C,n)=>{C.r=(C.r*16807+11)%2147483647;const v=C.r/2147483647;return n===undefined?v:Math.min(n-1,Math.floor(v*n));};
// ---------- Uhr und Rahmen: die Story-Technik läuft hier mit eigener Uhr, eigener Bühne und ohne Ton ----------
function uhr25(C){const n=T+(typeof _acc==='number'?kl37(_acc*.06,0,1):0);let d=C.tt===null?0:(n-C.tt)/60;C.tt=n;if(d<0)d=0;C.lang=d>1.5;C.dt=Math.min(d,.1);C.t+=C.dt;}
function im25(C,f){const S=S35,v=[S.A,S.F,S.sc,S.t,S.C,S.set,S.lsp,S.rk,S.shot,S.ch,S.ci,S.ct,_s35fast,K37.drin,K37.ctx];
  S.A=C.A;S.F=C.F;S.sc=G3.scene;S.t=C.t;S.C=G3.cam;S.set=null;S.lsp=C.sp;S.rk=1.35;S.shot=null;S.ch=C.sp?[C.txt]:null;S.ci=0;S.ct=C.sp?(C.t-C.t0)%(C.txt.length*M36R+.5):0;_s35fast=true;K37.drin=true;K37.ctx=null;for(const h in RW25){_rw25[h]=RW36[h];_lh25[h]=L36.hand[h];RW36[h]=RW25[h];L36.hand[h]=LH25[h];}
  try{return f();}finally{[S.A,S.F,S.sc,S.t,S.C,S.set,S.lsp,S.rk,S.shot,S.ch,S.ci,S.ct,_s35fast,K37.drin,K37.ctx]=v;for(const h in RW25){RW36[h]=_rw25[h];L36.hand[h]=_lh25[h];}}}
const kam25=()=>[G3.cam.position.x+M32.pv[0]*150,G3.cam.position.y+18-M32.pv[1]*70,G3.cam.position.z];
const um25=(C,k,d,fn)=>C.ev.push({t:C.t+d,k,n:C.n[k],fn});
function ereig25(C){for(let i=0;i<C.ev.length;i++){const e=C.ev[i];if(C.t<e.t)continue;C.ev.splice(i--,1);if(e.n===C.n[e.k])e.fn();}}
// ---------- Darsteller ----------
function akt25(C,h){const a=C.A[h]=new Akt35(h);a.lodF=1;a.fig=function(){return this.o=C.F[h];};
  // Beim Tanzen gehören die Füße dem Tanz, sonst stehen sie fest
  a.fuss36=function(F,D,dt){const E=this.fd25||(this.fd25=new Float32Array(10)),frei=this.mods.tanz||this.mods.hakk||this.dreht;
    if(frei){if(this.fdT>0){this.fdT-=dt;const k=ss37(Math.max(0,this.fdT)/.35);for(let i=0;i<10;i++)F[15+i]+=E[i]*k;}this.fuT=undefined;return;}// Abstand zur letzten festen Fußstellung klingt aus
    if(!this.path)for(const i of[16,19])if(F[i]>.045&&F[i]<.10)F[i]=.045;
    for(let i=0;i<10;i++)E[i]=F[15+i];Akt35.prototype.fuss36.call(this,F,D,dt);for(let i=0;i<10;i++)E[i]=F[15+i]-E[i];this.fdT=.35;};
  a.res=function(q,s,D){const w=q.src&&q.src.w25;if(!w)return Akt35.prototype.res.call(this,q,s,D);if(q.wT===0)return;/* losgelassen: letzte Lage klingt aus */arme37(this.o,this.o.k37,q,s,D);const f=w[s],u=w.u;
    if(f&&u<1){q.T.lerpVectors(f.T,q.T,u);q.T.x+=Math.sin(Math.PI*u)*3;q.D.lerpVectors(f.D,q.D,u).normalize();q.N.lerpVectors(f.N,q.N,u).normalize();q.pole.lerpVectors(f.p,q.pole,u);q.w=q.wT=f.w+(1-f.w)*u;}else if(u<1)q.w=q.wT=Math.max(.02,u);q.Dv=q.D;q.Nv=q.N;};
  return a;}
// mitwippen: Knie, Hüfte, Kopf – jeder anders
const GR25={jess:{kn:.8,hu:1.25,no:.7,sc:.8,ph:0},andi:{kn:.9,hu:.5,no:1.35,sc:.6,ph:.02},dimitri:{kn:1.1,hu:.7,no:1.1,sc:1.2,ph:-.03},gio:{kn:1.0,hu:.9,no:.9,sc:.9,ph:.04}};
function wipp25(a,k){const g=GR25[a.h];a.gr25=k;if(!a.mods.wipp)a.mod('wipp',(F,t,q)=>{const p=takt37()+g.ph,dn=Math.pow(.5+.5*Math.cos(TAU*p),1.5),w=Math.cos(Math.PI*p),hu=Math.sin(Math.PI*p/2);a.gw25=(a.gw25||0)+((a.gr25||0)-(a.gw25||0))*.06;const A=q*a.gw25;
    F[1]-=(.006+.026*dn)*A*g.kn;F[2]+=.030*hu*A*g.hu;dreh35(F,7,.045*hu*A*g.hu,.05*w*A*g.sc,-.04*dn*A);dreh35(F,3,-.04*hu*A*g.hu,0,0);dreh35(F,11,0,0,-.16*dn*A*g.no);},{d:.6});}
const _F25=T3?new Float32Array(59):null;
const wechs25=(F,k)=>{if(k>0&&k<1){F[16]+=.07*Math.sin(Math.PI*Math.min(1,k*2));F[19]+=.07*Math.sin(Math.PI*Math.max(0,k*2-1));}};// Beim Wechsel tritt erst der eine, dann der andere Fuß um
function tanz25(a,stil,amp){if(stil===null||stil===undefined){if(a.mods.tanz&&a.mods.tanz.kT){a.mod('tanz',null,{d:.55});a.ruhig=0;}a.tz25=null;return;}
  const K=a.KT25||(a.KT25={uhr:0,p0:(a.h.charCodeAt(0)*7.3)%40,gR:.4,gL:.4});a.tz25=stil;K.amp=amp||1;if(a.up)a.ges(null);a.hand('B',null,.4);a.ruhig=1;
  a.mod('tanz',(F,t,k)=>{K.uhr=S35.t;tanz37(K,_F25,stil,0,K.amp);m35Mix(F,_F25,k);wechs25(F,k);},{d:.55});}
// Miene wechselt mit der Zeit (n = Zähler, der sie beendet)
function miene25(C,k,a,d,L){const M=L||[['laugh',{eyes:.2}],['grin',{raise:.2}],['open',{raise:.35}],['grin',{eyes:.25}],['laugh',{eyes:.3,raise:.2}],['closed',{raise:.1}],['grin',{}]];let t=0,i=zuf25(C,M.length);while(t<d){const m=M[i++%M.length];um25(C,k,t,()=>a.mim(m[0],m[1]));t+=.7+zuf25(C)*1.1;}}
// alles Besondere beenden, zurück in die Ruhe
function frei25(C,a,d){a.talk=0;if(C.sp===a.h)C.sp=null;if(a.up)a.ges(null);for(const s of['R','L']){const q=a.H[s];if(q&&q.wT>0&&!q.src.ruhe)a.hand(s,null,d||.4);}for(const m of['lache','hal','ja','waffe'])if(a.mods[m])a.mod(m,null,{d:.35});tanz25(a,null);a.ding=null;a.ruhig=0;a.mim('closed');}
const zuw25=(a,b,k)=>{const w=s35Ang(a.dir([b.x,0,b.z])+Math.PI/2);a.face(-Math.PI/2+w*k);};
const TX25=['Boah, hört euch mal diesen Bass an, der drückt ja richtig in den Magen, das ist genau mein Ding heute Nacht!','Und dann geht das Licht aus, alle schreien, und auf einmal kommt der Kick wieder rein, Wahnsinn!','Pass auf, wir bauen die Boxen ein Stück weiter nach hinten, dann haben wir vorne mehr Platz zum Tanzen.'];
function sprich25(C,h,d){C.sp=h;C.txt=TX25[zuf25(C,TX25.length)];C.t0=C.t;C.A[h].talk=d;}
// ---------- Handhaltungen ----------
const HINT25={sp:'huefte',T:[-6.2,5.0,6.2],D:[-.35,-.35,-.85],N:[.75,0,-.55],pole:[-1,.05,.75],h:'griff'};// hinter den Rücken greifen
const HALT25={sp:'brust',T:t=>[12.6,10.6+Math.sin(t*1.4)*.35,5.0],D:[.42,.12,-.90],N:[-.55,-.05,-.45],pole:[-.35,-1,.55],h:'griff'};
const TRINK25={sp:'kopf',T:t=>[10.4-Math.min(1,t/.3)*1.4,-6.4+Math.min(1,t/.3)*1.0,2.6],D:[.10,.42,-.88],N:[-.62,.18,-.55],pole:[.15,-.75,1],h:'griff'};
function klatsch25(a){const q=(o)=>({sp:'brust',T:t=>{const c=Math.pow(Math.abs(Math.sin(Math.PI*(takt37()+GR25[a.h].ph*2))),.75);return[13.0,14.2+o+c*1.2,.9+6.0*c];},D:[.60,.72,-.14],N:[0,0,-1],pole:[-.25,-1,.85],h:'flach'});a.hand('R',q(.5),.35);a.hand('L',q(-.5),.35);}
// zwei Figuren treffen sich mit der rechten Hand in der Mitte: art 'faust' | 'fuenf' | 'prost'
function mitte25(a,b,y,art){const m=[(a.x+b.x)/2,(a.z+b.z)/2+5],l=Math.hypot(b.x-a.x,b.z-a.z)||1,ux=(b.x-a.x)/l,uz=(b.z-a.z)/l,nx=uz,nz=-ux;// n = nach links von a
  if(art==='fuenf')return{sp:'welt',T:t=>{const g=t<.42?9*(1-Math.pow(t/.42,2)):t<.52?0:3.5*s35Ez((t-.52)/.35);return s35V(m[0]-ux*(1.6+g),y+(t<.42?-3*(1-t/.42):0),m[1]-uz*(1.6+g));},D:[ux*.25,1,uz*.25],N:[ux,0,uz],pole:[0,-1,.35],h:'stopp'};
  if(art==='prost')return{sp:'welt',T:t=>{const g=t<.40?5*(1-s35Ez(t/.40)):t<.50?0:2.4*s35Ez((t-.5)/.3);return s35V(m[0]-ux*(6.3+g),y-(t<.4?2.5*(1-t/.4):0),m[1]-uz*(6.3+g));},D:[ux,.12,uz],N:[nx,0,nz],pole:[0,-1,.5],h:'griff'};
  return{sp:'welt',T:t=>{const g=t<.36?7*(1-Math.pow(t/.36,2)):t<.47?0:t<.62?1.6*s35Ez((t-.47)/.15):1.6+9*s35Ez((t-.62)/.5),o=t>.62?5*s35Ez((t-.62)/.5):0;return s35V(m[0]-ux*(4.6+g),y+o,m[1]-uz*(4.6+g));},D:[ux,.05,uz],N:[0,-1,0],pole:[0,-1,.4],h:t=>t<.62?'faust':'spreiz'};}
// ---------- Waffe ziehen, zielen, tragen, wegstecken ----------
const IN25={jess:1,dimitri:1},zw25=(h,k)=>IN25[h]?.62-.34*k:h==='gio'?.62-.34*k:1.10-.62*k;/* Zwille ragt weit vor: näher an der Kamera vorbei, sonst am Bildrand */// Winkel neben der Kamera
function zieh25(C,a,E,s){C.W={h:a.h,t0:C.t,E,s,u:0,ph:0};a.ruhig=1;if(a.up)a.ges(null);a.hand('R',HINT25,.26);if(a.h==='jess')a.hand('L',HINT25,.26);else a.hand('L',null,.26);}
function waffe25(C,a,o){const w=C.W,K=zu37(o,a),t=w.t=C.t-w.t0,W=K.W=W37[a.h],lg=W.c==='l'||W.c==='h'||W.c==='s';K.lk=0;K.zs=-1;if(t<.27)return;
  if(w.ph===0){w.ph=1;for(const[k,s]of[['R',1],['L',-1]]){const q=a.H[k];w[s]=q&&q.T&&q.Dv&&q.w>.05?{T:q.T.clone(),D:q.Dv.clone(),N:q.Nv.clone(),p:q.pole.clone(),w:q.w}:null;}
    const X=a.wh25||(a.wh25={R:H37(),L:H37()});for(const k of['R','L']){X[k].src={w25:w};X[k].d=.3;}
    a.mod('waffe',(F,tt,k)=>{const z=ss37(K.az)*k,az=Math.atan2(K.ziel.z,K.ziel.x),el=Math.asin(kl37(K.ziel.y,-1,1)),off=W.c==='l'?.50:W.c==='z'?.75:.06;F[15]-=.10*k;F[17]+=.06*k;F[18]+=.12*k;F[20]-=.06*k;F[1]-=.03*k;rumpf37(F,(-el*.30+.05)*z,kl37(-(az+off),-.85,.85)*z*.75,0,.2);},{d:.25});}
  const aus=t>w.E-.45,za=w.E*.56;w.u=ss37((t-.27)/.36);const zy=t%7.4,zi=w.dauer?1-ss37((zy-4.8)/.45)+(t>5?ss37((zy-6.8)/.4):0):1-ss37((t-za)/.45),gh=aus?1-ss37((t-w.E+.45)/.18):w.u;
  // Ziel: erst zur Seite, dann Richtung Zuschauer schwenken
  const sw=ss37((t-.75)/1.0),fi=w.s*(w.dauer?.02+.24*Math.sin(t*.55):zw25(a.h,sw)+.05*Math.sin(t*2.3)*sw),el=w.dauer?.10*Math.sin(t*.43+1):IN25[a.h]?1.02-.98*sw+.03*Math.sin(t*1.9)*sw:.10-.06*sw+.03*Math.sin(t*1.9);
  if(w.dauer){K.ziel=(K.ziel||s35V(1,0,0)).set(Math.cos(el)*Math.cos(fi),Math.sin(el),Math.cos(el)*Math.sin(fi));}
  else{const dx=Math.sin(fi)*Math.cos(el),dz=Math.cos(fi)*Math.cos(el),c=Math.cos(a.yaw),s=Math.sin(a.yaw);K.ziel=(K.ziel||s35V(1,0,0)).set(dx*c-dz*s,Math.sin(el),dx*s+dz*c);if(t<za)a.face(-Math.PI/2+fi*(lg?.55:.35));}
  K.gh=gh;K.az=lg?zi*(w.u<1?w.u:1):Math.max(w.u<1?1:0,zi);if(!lg&&aus)K.az=0;K.zug=W.c==='z'?(w.dauer?.5+.5*Math.sin(t*.8):ss37((t-.75)/.7)*(1-kl37((t-za+.25)/.07,0,1))):undefined;
  if(!aus){const X=a.wh25;for(const k of['R','L']){const q=X[k];q.w=q.wT=.01;q.t=t;q.u=1;a.H[k]=q;}}
  else if(w.ph===1){w.ph=2;a.hand('R',HINT25,.3);if(a.h==='jess')a.hand('L',HINT25,.3);else a.hand('L',null,.35);a.mod('waffe',null,{d:.4});}
  if(t>=w.E){a.hand('B',null,.4);a.ruhig=0;C.W=null;K.gh=K.az=0;}}
function zeigW25(C,a,o){const w=C.W;if(!w)return;const K=o.k37,t=w.t;if(!K||t<.20||t>w.E-.08)return;K.on=true;K.f=G3.frame;if(t<.27){K.gh=0;K.az=0;K.gq.identity();}g3HeroItems(o,a.h,{arms:true},{th:0});}
// ---------- Eine Figur zeichnen ----------
function bild25(C,a,o){const w=C.W&&C.W.h===a.h?C.W:null,g0=GRF37.an,c=o.c32;if(w)waffe25(C,a,o);const akt=w&&C.W;GRF37.an=akt?1:0;c.frei36=a.tz25!==null&&a.tz25!==undefined&&a.KT25?Math.max(.02,(a.KT25.gR+a.KT25.gL)/2):undefined;
  try{a.frame(C.dt);}finally{GRF37.an=g0;c.frei36=undefined;}
  if(akt)zeigW25(C,a,o);else if(a.ding){const d=a.ding;const tr=d.t0===undefined?0:ss37((C.t-d.t0-.10)/.45)*(1-(d.t1===undefined?0:ss37((C.t-d.t1)/.35)));fig3Item(o,'d:'+d.k,d.k,'hdF',tr*1.05);}
  // Rauch der Kippen
  if((a.h==='andi'||a.h==='dimitri')&&C.dt>0){a.rkT=(a.rkT||0)-C.dt;if(a.rkT<=0){a.rkT=.15;const m=mund36P(a);_s35fast=false;try{p36(0,{p:[m[0]+m[3]*4.4,m[1]-1.0,m[2]+m[4]*4.4],v:[zf36(2)-2,10+Math.random()*5,zf36(2)],s:[.8,6+Math.random()*4],d:1.9+Math.random()*.9,a:.20,c:'#c4c8dc',z:.35,fl:4,dr:zf36(.8)});}finally{_s35fast=true;}}}}
// ---------- Startbild: Plätze, Auswahl, Ablauf ----------
const platz25=(h,s)=>[M32.x+M32X[h]*(s?.93:1)*(M32.nar||1),s?40:M32Z[h]],blick25=(h,s)=>-Math.PI/2+YB25[h]*(s?.55:1);
function grund25(C,h){const a=C.A[h];frei25(C,a);if(!a.path)a.face(blick25(h,h===C.wer));a.look(kam25,.75);wipp25(a,h===C.wer?.9:.75);}
function vor25(C,h,erst){const a=C.A[h];C.n.vorn++;C.W=null;C.vE=1e9;frei25(C,a,.25);a.ruhig=1;a.look(kam25);a.mim('grin',{raise:.3});wipp25(a,.9);
  const los=()=>a.go([platz25(h,true)],{c:ST37[h].l[0],v:78,yaw:blick25(h,true),end:()=>{a.ruhig=0;C.vi=erst?1:-1;C.vE=C.t+(erst?.35:.02);}});if(erst)um25(C,'vorn',.8,los);else los();}
function zurueck25(C,h){const a=C.A[h];frei25(C,a,.25);a.look(kam25,.8);wipp25(a,.75);a.go([platz25(h,false)],{c:'wlk',back:1,v:58,yaw:blick25(h,false)});}
// vorn: was die ausgewählte Figur nacheinander tut (Sekunden)
const VP25=[['waffe',4.7],['ruhe',3.4],['winke',2.0],['tanz',7.4],['ruhe',4.4],['start',2.9],['ruhe',5.2],['tanz',7.4],['daumen',2.0],['ruhe',6.0]];
function vorn25(C){const h=C.wer,a=C.A[h];C.vi=(C.vi+1)%VP25.length;let[n,d]=VP25[C.vi];C.vp=n;C.n.vorn++;C.W=null;frei25(C,a);a.face(blick25(h,true));a.look(kam25);
  if(n==='waffe'){zieh25(C,a,d,M32X[h]<0?-1:1);a.mim('grin',{raise:.2});a.look(()=>{const K=a.o&&a.o.k37,w=C.W;if(!w||!K||!K.ziel||w.t<.3||w.t>1.7)return kam25();const f=w.s*zw25(h,ss37((w.t-.75)/1.0));return[a.x+Math.sin(f)*220,IN25[h]?74+150*(1-ss37((w.t-.75)/1.0)):74,a.z+Math.cos(f)*220];});}
  else if(n==='tanz'){tanz25(a,TZ25[h][C.vz++%3],1);miene25(C,'vorn',a,d-.8);a.look(kam25,.62);}
  else if(n==='winke'){a.mim('grin',{raise:.4});a.hand('R',h35('winke'),.35);um25(C,'vorn',d-.45,()=>a.hand('R',null,.45));}
  else if(n==='daumen'){a.mim('grin',{raise:.4});a.hand('R',h35('daumen'),.3);um25(C,'vorn',d-.4,()=>a.hand('R',null,.4));}
  else if(n==='start'&&innerWidth>=innerHeight){const z=[a.x-170,64,a.z+80];a.mim('grin',{raise:.4});a.look(z);a.hand('R',zeig35(z,{r:.86}),.35);um25(C,'vorn',1.2,()=>a.look(kam25));um25(C,'vorn',2.3,()=>a.hand('R',null,.45));}
  C.vE=C.t+d;}
// hinten: kleine gemeinsame Szenen der anderen drei
const BECH25={jess:'becher37',andi:'flasche37',dimitri:'flasche37',gio:'becher37'};
const zuschau25=(C,L,p,d)=>{for(const h of L)if(!p.includes(h)){const c=C.A[h],q=C.A[p[zuf25(C,2)]];um25(C,'sz',.5+zuf25(C)*.5,()=>{zuw25(c,q,.34);c.look(q.h);c.mim('grin');});um25(C,'sz',d*.55,()=>{c.mim('laugh',{eyes:.2});c.mod('ja',P35M.nick(1),{d:.2});});um25(C,'sz',d*.55+1.2,()=>{c.mod('ja',null,{d:.3});c.mim('grin');});um25(C,'sz',d-.3,()=>{c.look(kam25,.75);c.face(blick25(h,false));c.mim('closed');});}};
const SZ25={
  reden(C,L,p){const[x,y]=zuf25(C)<.5?p:[p[1],p[0]],A=C.A[x],B=C.A[y],d=5+zuf25(C)*2.4;zuw25(A,B,.64);zuw25(B,A,.56);A.look(y);B.look(x);sprich25(C,x,d);A.mim('closed',{raise:.25});B.mim('closed',{raise:.2});wipp25(A,.3);wipp25(B,.4);
    um25(C,'sz',d*.3,()=>B.mod('ja',P35M.nick(1.0),{d:.2}));um25(C,'sz',d*.3+1.2,()=>B.mod('ja',null,{d:.3}));um25(C,'sz',d-1.1,()=>{B.mim('laugh',{eyes:.3});B.mod('lache',P35M.lache(.9),{d:.25});});um25(C,'sz',d+.15,()=>A.mim('grin',{eyes:.15}));um25(C,'sz',d+.8,()=>{B.mod('lache',null,{d:.4});B.mim('grin');});
    if(zuf25(C)<.6){const e=2.6+zuf25(C)*1.4;um25(C,'sz',d+1,()=>sprich25(C,y,e));um25(C,'sz',d+e+.6,()=>{A.mim('laugh');A.mod('ja',P35M.nick(1.0),{d:.2});});zuschau25(C,L,p,d+e);return d+e+2.4;}zuschau25(C,L,p,d+.6);return d+1.8;},
  faust(C,L,p){const A=C.A[p[0]],B=C.A[p[1]],f=zuf25(C)<.5;for(const[a,b]of[[A,B],[B,A]]){a.ruhig=1;zuw25(a,b,.76);a.look(b.h);a.mim('grin',{raise:.2});wipp25(a,.3);a.hand('L',null,.3);um25(C,'sz',.75,()=>a.hand('R',mitte25(a,b,f?71:57,f?'fuenf':'faust'),.24));um25(C,'sz',f?1.65:2.0,()=>{a.hand('R',null,.4);a.mim('laugh',{eyes:.2});});um25(C,'sz',2.7,()=>{a.ruhig=0;a.mim('grin');zuw25(a,b,.45);});}zuschau25(C,L,p,3.4);return 4.2;},
  prost(C,L,p){const A=C.A[p[0]],B=C.A[p[1]];for(const[a,b]of[[A,B],[B,A]]){a.ruhig=1;zuw25(a,b,.70);a.look(b.h);a.mim('grin');wipp25(a,.3);a.hand('L',null,.3);a.hand('R',HINT25,.35);um25(C,'sz',.42,()=>{a.ding={k:BECH25[a.h]};a.hand('R',HALT25,.42);});
      um25(C,'sz',1.35,()=>a.hand('R',mitte25(a,b,57,'prost'),.32));um25(C,'sz',2.35,()=>{a.hand('R',TRINK25,.42);a.ding.t0=C.t;a.look([a.x+(b.x-a.x)*.7,118,a.z+60]);a.mod('hal',P35M.beuge(-.10),{d:.4});a.mim('closed',{eyes:.2});});
      um25(C,'sz',4.0,()=>{a.ding.t1=C.t;a.mod('hal',null,{d:.4});a.hand('R',HALT25,.45);a.look(b.h);a.mim('grin');});um25(C,'sz',6.2,()=>a.hand('R',HINT25,.4));um25(C,'sz',6.62,()=>{a.ding=null;a.hand('R',null,.45);a.ruhig=0;});}
    um25(C,'sz',4.6,()=>sprich25(C,p[0],1.6));zuschau25(C,L,p,6);return 7.6;},
  tanz(C,L){const Q=L.filter(h=>h!=='jess'),x=Q[zuf25(C,Q.length)],A=C.A[x],d=7.6;A.look(kam25,.55);miene25(C,'sz',A,d-.6);tanz25(A,SO25[x][zuf25(C,2)],1);for(const h of L)if(h!==x){const B=C.A[h];zuw25(B,A,.42);B.look(x);B.mim('grin');B.ruhig=1;um25(C,'sz',.5+zuf25(C)*.7,()=>{miene25(C,'sz',B,d-2.4,[['laugh',{eyes:.2}],['grin',{raise:.2}],['grin',{eyes:.2}]]);klatsch25(B);});um25(C,'sz',d-1.3-zuf25(C)*.6,()=>{B.hand('B',null,.45);B.mim('grin');B.ruhig=0;});}
    um25(C,'sz',d,()=>{tanz25(A,null);A.mim('grin');});return d+1.4;},
  takt(C,L){for(const h of L){const a=C.A[h];wipp25(a,1.25);if(zuf25(C)<.45)um25(C,'sz',zuf25(C)*.8,()=>{tanz25(a,TZ25[h][1+zuf25(C,2)],.9);miene25(C,'sz',a,5);});}um25(C,'sz',6.2,()=>{for(const h of L)tanz25(C.A[h],null);});return 7.2;},
  schau(C,L){const v=C.wer,V=C.A[v],x=L[zuf25(C,L.length)],A=C.A[x];for(const h of L){const B=C.A[h];zuw25(B,V,.42);B.look(v);B.mim('grin');}sprich25(C,x,2.4);A.hand(V.x>A.x?'L':'R',zeig35(()=>[V.x,96,V.z+4],{r:.58,h:'offen'}),.35);/* mit Abstand: nicht nach der Person greifen */um25(C,'sz',1.5,()=>{A.hand('L',null,.35);A.hand('R',h35('daumen'),.3);});um25(C,'sz',3.1,()=>A.hand('B',null,.4));
    if(C.vp==='ruhe'&&!V.path){um25(C,'sz',.7,()=>{if(C.vp==='ruhe'){V.look(x);V.mim('grin');}});um25(C,'sz',2.3,()=>{if(C.vp==='ruhe')V.look(kam25);});}return 4.6;}};
function szene25(C){C.n.sz++;const L=M32.ord.filter(h=>h!==C.wer&&!C.A[h].path);for(const h of L)grund25(C,h);const Q=[];for(let i=0;i<3;i++){const a=M32.ord[i],b=M32.ord[i+1];if(L.includes(a)&&L.includes(b))Q.push([a,b]);}
  const N=[];if(Q.length)N.push('reden','reden','faust','prost');if(L.length>1)N.push('tanz','takt','schau');if(!N.length){C.sE=C.t+.6;return;}let n=C.zwang;C.zwang=null;if(!n)do{n=N[zuf25(C,N.length)];}while(n===C.sn);C.sn=n;C.sE=C.t+SZ25[n](C,L,Q.length?Q[zuf25(C,Q.length)]:null);}
function takt25(C){uhr25(C);const nar=M32.nar||1,O=M32.ord;let neu=C.lang||C.nar!==nar;C.nar=nar;for(const h of O){C.F[h]=m32Fig(h);if(!C.A[h]){akt25(C,h);neu=true;}}
  im25(C,()=>{if(neu){C.n.sz++;C.n.vorn++;C.ev.length=0;C.W=null;C.sp=null;C.wer=null;for(const h of O){const a=C.A[h],p=platz25(h,false);a.reset();a.tz25=null;a.ding=null;a.gw25=0;a.at(p[0],p[1],blick25(h,false));a.fresh=1;a.look(kam25,.75);wipp25(a,.75);ruhe36(a,undefined,.01);}C.sE=C.t+2.2;}
    if(C.wer!==hero&&C.A[hero]){const v=C.wer;C.wer=hero;if(v){C.n.sz++;for(const h of O)if(h!==hero&&h!==v)grund25(C,h);C.sE=C.t+1.5;zurueck25(C,v);}vor25(C,hero,!v);}
    ereig25(C);if(C.t>=C.sE)szene25(C);if(C.t>=C.vE)vorn25(C);if(C.sp&&!(C.A[C.sp].talk>0))C.sp=null;for(const h of O)C.A[h].tick(C.dt);});
  p36Tick(C.dt);if(typeof U36Z!=='undefined')U36Z.uZk.value=0;}
function held25(h){const C=CREW25;if(C.f!==G3.frame){C.f=G3.frame;takt25(C);}const a=C.A[h],o=C.F[h],s=h===hero,q=M32.st[h];im25(C,()=>bild25(C,a,o));q.x=a.x-M32.x;q.z=a.z;
  c32SetLod(o,G3.q==='niedrig'?1:0);const u=o.mat.userData.u;a.rb25=(a.rb25||1.35)+((s?2.1:1.35)-(a.rb25||1.35))*.1;u.uRimB.value=a.rb25;if(u.uRcH){_m32c.set(M32C[h]);u.uRcH.value.set(_m32c.r,_m32c.g,_m32c.b,s?.55:0);}}
{const _m=m32Hero;m32Hero=function(h){if(CREW25.err)return _m.apply(this,arguments);try{held25(h);}catch(e){CREW25.err=1;console.error('Startbild-Crew 3D-37',e);return _m.apply(this,arguments);}};}
// Lichtkegel nur hinter der Figur: davor hat er Gesicht und Kleidung ausgewaschen
{const _f=m32Fx;m32Fx=function(){const n=!M32.fx,q=_f.apply(this,arguments);if(n){const m=q.c.material;m.side=T3.BackSide;m.fragmentShader=m.fragmentShader.replace('uA*.30','uA*.44');m.needsUpdate=true;}return q;};}
{const _h=m32Hide;m32Hide=function(){if(P36.m&&P36.m.parent===G3.scene){G3.scene.remove(P36.m);P36.L.length=0;}return _h.apply(this,arguments);};}
// ---------- Garderobe: LÄSSIG lebt, TANZEN und HAKKEN im Takt, WAFFE im Anschlag ----------
function hakk25(a){const K=a.KH25||(a.KH25={uhr:0,df:0,p0:3,gR:1,gL:1,e:{hype:55,leg:[{t:99},{t:99}]},b:null});return(F,t,k)=>{const n=S35.t*60,df=K.n===undefined?0:Math.min(8,Math.max(0,n-K.n));K.n=n;K.uhr=S35.t;K.df=df;const b=Math.floor(takt37()*1+.12);if(b!==K.b){K.b=b;K.e.leg[b&1].t=0;}for(const l of K.e.leg)l.t+=df;const j=M12.jub,s=M12.stol;M12.jub=M12.stol=0;try{hakk12(K,_F25,K.e);}finally{M12.jub=j;M12.stol=s;}m35Mix(F,_F25,k);wechs25(F,k);};}
function garde25(){const G=GD32,C=GAR25,c=G3.cam,h=G.h;uhr25(C);G.t++;G.idle++;const r0=G.pose==='arms'?.82:.35;if(!G.ptr.size){G.rot+=G.vr;G.vr*=.93;if(C.dr>0){C.dr--;G.rot+=(r0-Math.atan2(Math.sin(G.rot),Math.cos(G.rot)))*.07;}else if(G.idle>200)G.rot+=(r0+Math.sin((G.idle-200)*.012)*(G.pose==='arms'?.45:.75)-G.rot)*.012;}else C.dr=0;G.z+=(G.zT-G.z)*.10;const z=G.z*G.z*(3-2*G.z);
  g3SetView(G.x-420,-60,840,472);g3UpdWorld();g3LightsTick();let ff=null;try{ff=kcFrontFill();}catch(e){}if(ff)ff.visible=true;
  const o=gd32Fig();if(G.cur!==o){if(G.cur)G3.scene.remove(G.cur.grp);G.cur=o;G3.scene.add(o.grp);}C.F[h]=o;const near=G.zT>.5;let a=C.A[h];
  im25(C,()=>{const neu=!a||C.h!==h||C.lang;if(!a)a=akt25(C,h);for(const k in C.A)C.A[k].vis=k===h;if(neu){C.h=h;C.n.sz++;C.ev.length=0;C.W=null;C.pose='';a.reset();a.tz25=null;a.ding=null;a.gw25=0;a.at(G.x,G3HZ,-Math.PI/2+G.rot);a.fresh=1;a.dreht=1;wipp25(a,.6);ruhe36(a,undefined,.01);}
    a.x=G.x;a.z=G3HZ;a.y=0;a.yaw=a.yT=-Math.PI/2+G.rot;const p=G.pose+(near?'n':'');
    if(C.pose!==p){const v=C.pose;C.pose=p;C.n.sz++;if(v&&!near&&v!==G.pose+'n')C.dr=50;C.stil=0;C.nG=C.t+3.5;frei25(C,a,.35);if(a.mods.hakk)a.mod('hakk',null,{d:.5});if(C.W){C.W=null;a.hand('B',null,.35);}a.ruhig=near||G.pose!=='idle'?1:0;wipp25(a,near?.35:.7);
      if(G.pose==='dance')C.nT=-1;else if(G.pose==='hakk'){a.hand('B',null,.3);a.mod('hakk',hakk25(a),{d:.45});a.tz25=0;a.KT25=a.KT25||{gR:1,gL:1};a.KT25.gR=a.KT25.gL=1;}else if(G.pose==='arms'){zieh25(C,a,1e9,1);C.W.dauer=1;}else if(near)a.hand('B',null,.4);}
    if(G.pose==='dance'){a.ruhig=1;const n=Math.floor(takt37()/16);if(n!==C.nT){C.nT=n;tanz25(a,TZ25[h][(C.stil++)%3],1);a.cut(.4);}}
    // lässig: ab und zu eine Geste zum Zuschauer
    if(G.pose==='idle'&&!near&&C.t>C.nG){C.nG=C.t+7+zuf25(C)*5;const n=zuf25(C,3);a.ruhig=1;a.hand('R',h35(n===0?'winke':n===1?'daumen':'faust'),.35);G.grin=Math.max(G.grin,100);um25(C,'sz',1.7,()=>{a.hand('R',null,.45);a.ruhig=0;});}
    ereig25(C);
    // Kopf und Augen bleiben beim Drehen möglichst lange bei der Kamera
    const r=Math.atan2(Math.sin(G.rot),Math.cos(G.rot)),f=Math.abs(r)<1.35?1:Math.max(0,1-(Math.abs(r)-1.35)/.5);if(!a.lk||a.lk.g25!==1){const l=()=>[c.position.x,c.position.y,c.position.z];l.g25=1;a.look(l);}a.lw=.85*f*(G.pose==='dance'||G.pose==='hakk'?.72:1);
    if(G.grin>0)G.grin--;a.mim(G.grin>0||G.pose==='dance'?'grin':'closed',{eyes:h==='jess'?.08:0,raise:G.grin>90?.5:0});a.tick(C.dt);bild25(C,a,o);});
  p36Tick(C.dt);if(typeof U36Z!=='undefined')U36Z.uZk.value=0;c32SetLod(o,0);o.mat.userData.u.uRimB.value=1.9;
  // Kamera: Ganzkörper bis Gesicht im freien Bereich neben (quer) oder über (hoch) der Leiste; Brennpunkt verschoben
  const st=$('g3d').getBoundingClientRect(),hb=o.bones[2].getWorldPosition(_c32v).y+6.6*(o.hs||1);G.hy=G.hy===undefined||G.t<3?hb:G.hy+(hb-G.hy)*.2;
  const pn=document.querySelector('#gd32 .g32p').getBoundingClientRect(),bt=document.querySelector('#gd32 .g32v').getBoundingClientRect(),land=innerWidth>=innerHeight,zx=land?Math.max(0,pn.left)/2:innerWidth/2,zt=land?innerHeight*.045:26,zb=bt.top-6,zh=Math.max(120,zb-zt);
  const kj=h==='jess',uh=(land?92:94)+((land?16.5:17.5)*(kj?1.32:1)-92)*z,k=zh/uh,ty=((land?92:94)/2-3)*(1-z)+(G.hy+(h==='dimitri'?.2:kj?-3.4:-.7))*z,d=400-315*z,tn=st.height/(2*k*d),el=G.tilt*(1-.35*z),asp=st.width/Math.max(1,st.height),V=c.position;
  V.set(G.x,Math.max(6,ty+Math.sin(el)*d+(1-z)*16),G3HZ+Math.cos(el)*d);c.lookAt(G.x,ty,G3HZ);c.updateMatrixWorld();
  const n=8,hh=n*tn,hw=hh*asp,sx=(zx-st.left)/st.width*2-1,sy=1-((zt+zb)/2-st.top)/st.height*2;c.projectionMatrix.makePerspective(-hw-hw*sx,hw-hw*sx,hh-hh*sy,-hh-hh*sy,n,c.far);c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  const x=G3.fx;x.hue=0;x.warp=0;x.red=0;x.chrom=0;x.flash=0;x.sat=1.12;x.bloom=.85+beatPulse()*.2;x.vign=.55;g3Render();}
{const _g=gd32Draw;gd32Draw=function(){if(GAR25.err)return _g.apply(this,arguments);try{garde25();}catch(e){GAR25.err=1;console.error('Garderobe 3D-37',e);return _g.apply(this,arguments);}};}
{const _c=gd32Close;gd32Close=function(){const r=_c.apply(this,arguments);if(P36.m&&P36.m.parent===G3.scene){G3.scene.remove(P36.m);P36.L.length=0;}return r;};}
