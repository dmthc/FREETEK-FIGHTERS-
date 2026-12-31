// ================= Stand 3D-35 · Zwischensequenzen, Teil 2: REGIE (Bühne, Licht, Kamera, Darsteller, Untertitel) =================
// Szenen aus R35S laufen als echte Zwischensequenz: freie Kamera mit Schnitten und Fahrten, Kinobalken, Untertitel; die Figuren handeln.
// Je Zeile gibt es eine kleine Regie-Funktion: q.at(Sekunde, tun), q.shot(Sekunde, Kamera). Tippen springt zur nächsten Zeile;
// was noch offen war, wird dabei fertig ausgeführt, damit jede Zeile vom richtigen Stand aus beginnt.
// Welt: 1 Einheit ≈ 2 cm, x rechts, y oben, z zum Zuschauer. Blickwinkel einer Figur: yaw 0 = nach +x, π/2 = nach −z, −π/2 = zur Kamera (+z).
const S35={on:true,sc:null,A:{},sets:{},set:null,id:null,key:'',t:0,lt:0,ev:[],shots:[],si:-1,P:{},cam:{p:null,a:null,f:30,r:0},fade:0,seed:1,bar:0};
const R35S={},B35={},P35={};
function s35Is(e){return!!(S35.on&&G3.on&&G3.ok&&C32.on&&e&&e.type==='dlg'&&e.S&&R35S[e.id]&&typeof act3Des==='function');}
const s35Ez=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u);},s35V=(x,y,z)=>new T3.Vector3(x,y,z),s35Ang=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a;};
// ---------- Material: Lambert mit Eckenfarben und Leuchtwert ----------
let _v35m={};function v35Mat(o){o=o||{};const k=JSON.stringify(o);if(_v35m[k])return _v35m[k];const m=new T3.MeshLambertMaterial(Object.assign({vertexColors:true},o));m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float emis;varying float vE35;').replace('#include <begin_vertex>','#include <begin_vertex>\nvE35=emis;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vE35;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vE35;');};m.customProgramCacheKey=()=>'v35';return _v35m[k]=m;}
function v35Mesh(F,o){const m=new T3.Mesh(F.build(),v35Mat(o));m.castShadow=m.receiveShadow=true;return m;}
function v35Pl(w,h,mat,x,y,z,rx,ry){const m=new T3.Mesh(new T3.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);m.receiveShadow=true;return m;}
function v35Ext(pts,d,bev,holes){const sh=new T3.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));sh.closePath();for(const H of holes||[]){const q=new T3.Path();H.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();sh.holes.push(q);}
  const g=new T3.ExtrudeGeometry(sh,{depth:d-2*(bev||0),bevelEnabled:!!bev,bevelSize:bev||0,bevelThickness:bev||0,bevelSegments:3,curveSegments:4});g.translate(0,0,-d/2+(bev||0));return g;}
// ---------- Bühne ----------
function s35Init(){if(S35.sc)return;const S=S35.sc=new T3.Scene();S.fog=new T3.Fog(0x0c0a1c,700,3600);const L=S35.L={};
  L.hemi=new T3.HemisphereLight(0x7f8cd8,0x2a1c2c,.5);S.add(L.hemi);
  const k=L.key=new T3.DirectionalLight(0xffe6c8,.9);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.bias=-.0022;k.shadow.normalBias=1.5;k.shadow.radius=4;S.add(k);S.add(k.target);
  L.rim=new T3.DirectionalLight(0x8fb0ff,.5);S.add(L.rim);S.add(L.rim.target);
  L.p=[];for(let i=0;i<4;i++){const l=new T3.PointLight(0xffffff,0,400,1.6);S.add(l);L.p.push(l);}
  L.face=new T3.PointLight(0xffe8d4,0,330,1.2);S.add(L.face);
  S35.cam.p=s35V(0,80,400);S35.cam.a=s35V(0,60,0);}
// Lichtstimmung einer Kulisse: {hemi:[f1,f2,k], key:[farbe,k,[richtung]], rim:[…], p:[[farbe,k,weite,[x,y,z],flackern],…], fog:[farbe,nah,fern], face:k}
function s35Light(q){const L=S35.L,S=S35.sc;q=q||{};if(q.hemi){L.hemi.color.set(q.hemi[0]);L.hemi.groundColor.set(q.hemi[1]);L.hemi.intensity=q.hemi[2];}if(q.key){L.key.color.set(q.key[0]);L.key.intensity=q.key[1];S35.kd=s35V(...q.key[2]).normalize();}
  if(q.rim){L.rim.color.set(q.rim[0]);L.rim.intensity=q.rim[1];S35.rd=s35V(...q.rim[2]).normalize();}if(q.p)S35.pl=q.p;if(q.fog){S.fog.color.set(q.fog[0]);S.fog.near=q.fog[1];S.fog.far=q.fog[2];}if(q.face!==undefined)S35.fk=q.face;}
function s35Set(n){let G=S35.sets[n];if(!G){G=S35.sets[n]=new T3.Group();G.userData.L={};B35[n](G,G.userData);}if(S35.set!==G){if(S35.set)S35.sc.remove(S35.set);S35.sc.add(G);S35.set=G;}s35Light(G.userData.L);return G;}
// ---------- Requisiten ----------
function s35Prop(k){const n=k.split('#')[0];let m=S35.P[k];if(!m){m=S35.P[k]=P35[n]();m.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.castShadow=o.receiveShadow=true;}});}return m;}
function s35Hide(m){if(m&&m.parent)m.parent.remove(m);}
// ---------- Darsteller ----------
const S35C={jess:{idle:'idB',i0:1.2,ex:'closed'},andi:{idle:'idA',i0:3},dimitri:{idle:'idB',i0:4.5,mir:1},marvin:{idle:'idA',i0:9,mir:1},bassmann:{idle:'idB',i0:0},kalle:{idle:'idA',i0:6},urbex:{idle:'idB',i0:2.5}};
// Schrittmaß: langsam = kürzere und ruhigere Schritte, schnell = längere (Anteil an der Aufnahme)
const gang36=a=>{const p=a.path,c=p&&m35Load()[p.c];if(!c||!c.v||!a.o)return 1;return Math.max(.38,Math.min(1.10,Math.sqrt(Math.max(.02,a.v/(c.v*r35Dim(a.o).leg)))));};
class Akt35{constructor(h){this.h=h;this.o=null;this.x=0;this.z=0;this.y=0;this.yaw=0;this.yT=0;this.F=new Float32Array(59);this.out=new Float32Array(59);this.off=new Float32Array(59);this.U=new Float32Array(59);this.reset();}
  reset(){const c=S35C[this.h]||{idle:'idA',i0:0};this.vis=false;this.path=null;this.v=0;this.gp=Math.random();this.b={c:c.idle,t:c.i0||0,r:1,mir:c.mir};this.up=null;this.uw=0;this.H={R:null,L:null};this.lk=null;this.lw=.85;this.la=[0,0];this.lv=[0,0];this.ex={mouth:'closed'};this.mods={};this.offT=9;this.offD=.45;this.fresh=1;this.talk=0;this.nod=0;this.items=[];this.sc=1;this.tw=0;this.turnV=0;this.stp=0;this.y=0;this.sad=0;this.yOff=0;}
  fig(){if(!this.o||this.o!==S35.F[this.h]){this.o=S35.F[this.h]||(S35.F[this.h]=fig3New(act3Des(this.h),undefined,{face:1}));this.o.mesh.castShadow=true;this.o.mesh.receiveShadow=true;}return this.o;}
  at(x,z,yaw,y){this.vis=true;this.x=x;this.z=z;this.y=y||0;if(yaw!==undefined)this.yaw=this.yT=yaw;this.path=null;this.v=0;return this;}
  face(t){this.yT=typeof t==='number'?t:this.dir(t);return this;}
  dir(t){const p=s35Pt(t);return Math.atan2(-(p.z-this.z),p.x-this.x);}
  // Gang: pts = [[x,z],…], o = {c:'wlk'|'run'|'jog'|'snk', v, yaw, end}
  go(pts,o){o=o||{};this.vis=true;const c=o.c||'wlk';this.path={p:pts.map(p=>p.slice()),i:0,c,v:o.v||({wlk:66,wlkB:62,wlkC:54,run:190,jog:135,snk:40}[c]||60),yaw:o.yaw,end:o.end,back:o.back,arr:o.arr};if(o.now)this.v=this.path.v;this.cut();return this;}
  base(c,o){o=o||{};this.b={c,t:o.t0||0,r:o.r===undefined?1:o.r,seg:o.seg,x:o.x,mir:o.mir};this.cut(o.d);return this;}
  idle(o){const c=S35C[this.h]||{idle:'idA'};return this.base(c.idle,Object.assign({t0:c.i0,mir:c.mir},o||{}));}
  // Geste: Oberkörper aus einer Aufnahme über den Beinen der Grundbewegung; seg = Abschnitt in Sekunden
  ges(c,seg,o){o=o||{};if(!c){this.up=null;this.cut(.6);return this;}this.up={c,seg,t:0,r:o.r||1,k:o.k===undefined?1:o.k,mir:o.mir,loop:!!o.loop,hd:o.head===undefined?.5:o.head};this.cut(o.d||.4);return this;}
  // Haltung zusätzlich verformen: fn(F,t,a), k = Stärke, ein-/ausblenden in d Sekunden
  mod(n,fn,o){o=o||{};if(!fn){if(this.mods[n])this.mods[n].kT=0,this.mods[n].d=o.d||.4;return this;}const m=this.mods[n]||(this.mods[n]={k:0});m.fn=fn;m.kT=o.k===undefined?1:o.k;m.d=o.d||.4;m.t=0;return this;}
  // Hand: sp 'brust'|'kopf'|'huefte'|'fig'|'welt'; T Ziel (Handgelenk) als [vorn,oben,außen] bzw. Welt oder Funktion; D Finger, N Handfläche, pole Ellbogen
  hand(s,q,d){if(s==='B'){this.hand('R',q,d);this.hand('L',q,d);return this;}const c=this.H[s];if(!q){if(c){c.wT=0;c.d=d||.4;}return this;}
    const n=Object.assign({sp:'brust',g:.3},q);n.w=c?c.w:0;n.wT=q.w===undefined?1:q.w;n.d=d||.4;n.u=0;n.t=0;n.T=c&&c.T?c.T.clone():null;n.f0=c&&c.w>.05&&c.T&&c.Dv?{T:c.T.clone(),D:c.Dv.clone(),N:c.Nv.clone(),p:c.pole.clone()}:null;n.src=q;this.H[s]=n;return this;}
  look(t,w,o){this.lk=t;this.lw=w===undefined?.85:w;this.lo=o||null;return this;}
  mim(m,o){this.ex=Object.assign({mouth:m||'closed'},o||{});return this;}
  hold(s,k,p,r,sc){const m=typeof k==='string'?s35Prop(k):k,b=this.fig().bones[s==='R'?11:14];s35Hide(m);b.add(m);m.visible=true;m.position.set(p?p[0]:.6,p?p[1]:-4,p?p[2]:(s==='R'?-1:1));m.rotation.set(...(r||[0,0,0]));m.scale.setScalar(sc||1);this.items.push(m);return m;}
  wear(k,bone,p,r){const m=s35Prop(k);s35Hide(m);this.fig().bones[bone].add(m);m.visible=true;m.position.set(...p);m.rotation.set(...(r||[0,0,0]));this.items.push(m);return m;}
  drop(k){const m=typeof k==='string'?S35.P[k]:k;s35Hide(m);return this;}
  cut(d){this.off.set(this.out);this.offT=0;this.offD=d||.45;this.ofs=1;}
  // Sprung ans Ende aller Gänge (beim Weitertippen)
  fin(){const p=this.path;if(p){const e=p.p[p.p.length-1];if(p.yaw!==undefined)this.yaw=this.yT=typeof p.yaw==='number'?p.yaw:this.dir(p.yaw);else if(p.p.length)this.yaw=this.yT=Math.atan2(-(e[1]-(p.p.length>1?p.p[p.p.length-2][1]:this.z)),e[0]-(p.p.length>1?p.p[p.p.length-2][0]:this.x));this.x=e[0];this.z=e[1];this.path=null;this.v=0;if(p.end)p.end(this);if(p.yaw!==undefined&&typeof p.yaw!=='number')this.yaw=this.yT=this.dir(p.yaw);}this.yaw=this.yT;}
  tick(dt){const p=this.path;if(p){const e=p.p[p.i],dx=e[0]-this.x,dz=e[1]-this.z,d=Math.hypot(dx,dz),last=p.i===p.p.length-1;let rest=d;for(let i=p.i;i<p.p.length-1;i++)rest+=Math.hypot(p.p[i+1][0]-p.p[i][0],p.p[i+1][1]-p.p[i][1]);
      const vT=p.end===undefined&&p.thru?p.v:Math.min(p.v,Math.sqrt(2*p.v*2.2*Math.max(0,rest))+6);this.v+=Math.max(-p.v*5*dt,Math.min(p.v*3.2*dt,vT-this.v));
      const want=Math.atan2(-dz,dx)+(p.back?Math.PI:0),df=s35Ang(want-this.yaw);this.yaw+=Math.max(-7*dt,Math.min(7*dt,df*Math.min(1,dt*9)));const sl=Math.abs(df)>1.2?.25:1,st=Math.min(d,this.v*dt*sl);if(d>.01){this.x+=dx/d*st;this.z+=dz/d*st;}
      this.gp+=dt*this.v*sl*(p.back?-1:1)/gang36(this);if(d<=st+.4){if(last){this.path=null;this.v=0;this.yT=p.yaw===undefined?this.yaw:typeof p.yaw==='number'?p.yaw:this.dir(p.yaw);this.cut(.5);if(p.end)p.end(this);}else p.i++;}}
    else{const df=s35Ang(this.yT-this.yaw),mx=Math.min(3.4,Math.abs(df)*4.5+.15);const r=Math.sign(df)*mx;this.turnV+=(r-this.turnV)*Math.min(1,dt*9);if(Math.abs(df)<Math.abs(this.turnV)*dt+.002){this.yaw=this.yT;this.turnV=0;}else this.yaw+=this.turnV*dt;if(Math.abs(df)>.22)this.stp=Math.min(1,this.stp+dt*6);else this.stp=Math.max(0,this.stp-dt*4);}
    this.b.t+=dt*this.b.r;if(this.up)this.up.t+=dt*this.up.r;if(this.offT<9)this.offT+=dt;for(const s of['R','L']){const h=this.H[s];if(h){h.t+=dt;h.u=Math.min(1,h.u+dt/h.d);h.w+=Math.max(-dt/h.d,Math.min(dt/h.d,h.wT-h.w));if(h.w<=0&&h.wT===0)this.H[s]=null;}}
    for(const n in this.mods){const m=this.mods[n];m.t+=dt;m.k+=Math.max(-dt/m.d,Math.min(dt/m.d,m.kT-m.k));if(m.k<=0&&m.kT===0)delete this.mods[n];}if(this.talk>0)this.talk-=dt;}
  frame(dt){const o=this.fig(),g=o.grp,F=this.F,D=r35Dim(o),C=m35Load();if(!this.vis){g.visible=false;return;}if(g.parent!==S35.sc)S35.sc.add(g);g.visible=true;
    if(this.path){const c=C[this.path.c],per=c.d,len=c.v*D.leg*per;m35Cat(c,(((this.gp/len)%1+1)%1)*per,F);const s=gang36(this);F[15]*=s;F[18]*=s;if(s<1){const u=.45+.55*s;F[16]*=u;F[19]*=u;}}
    else{m35At(this.b.c,this.b.t,F,this.b.seg,this.b.x);if(this.b.mir)m35Mir(F);}
    if(this.up){const u=this.up,L=(u.seg?u.seg[1]-u.seg[0]:C[u.c].d);if(!u.loop&&u.t>L-.05){this.up=null;this.cut(.6);}else{m35At(u.c,u.t,this.U,u.seg,u.loop?.6:0);if(u.mir)m35Mir(this.U);const U=this.U,k=u.k;
        for(const q of[7,55,11]){const kk=q===11?k*u.hd:k*.85;let d=0;for(let i=0;i<4;i++)d+=F[q+i]*U[q+i];const s=d<0?-1:1;for(let i=0;i<4;i++)F[q+i]+=(U[q+i]*s-F[q+i])*kk;}for(let i=31;i<55;i++)F[i]+=(U[i]-F[i])*k;}}
    for(const n in this.mods){const m=this.mods[n];m.fn(F,m.t,s35Ez(m.k),this);}if(typeof atem36==='function')atem36(this,F,dt);
    if(this.fresh){this.offT=9;this.ofs=0;}/* harter Schnitt: keine Überblendung aus der alten Haltung */
    // Übergänge: Unterschied zur letzten Haltung klingt ab; versetzte Füße werden dabei angehoben (kleiner Schritt)
    if(this.offT<this.offD&&!this.fresh){if(this.ofs){this.ofs=0;for(const q of M35.Q){let d=0;for(let i=0;i<4;i++)d+=this.off[q+i]*F[q+i];if(d<0)for(let i=0;i<4;i++)this.off[q+i]*=-1;}for(let i=0;i<59;i++)this.off[i]-=F[i];}
      const u=this.offT/this.offD,k=1-s35Ez(u),kR=1-s35Ez(u/.55),kL=this.path?kR:1-s35Ez((u-.45)/.55),O=this.off,dR=Math.hypot(O[15],O[17]),dL=Math.hypot(O[18],O[20]);for(let i=0;i<59;i++){const kk=i>=15&&i<18||i===21||i===22?kR:i>=18&&i<21||i===23||i===24?kL:k;F[i]+=O[i]*kk;}
      if(!this.path){F[16]+=Math.min(.11,dR*.5)*Math.sin(Math.PI*Math.min(1,u/.55));F[19]+=Math.min(.11,dL*.5)*Math.sin(Math.PI*Math.max(0,(u-.45)/.55));}}
    if(this.stp>0&&!this.path&&!this.fuss36){const w=S35.t*9.5;F[16]+=Math.max(0,Math.sin(w))*.07*this.stp;F[19]+=Math.max(0,-Math.sin(w))*.07*this.stp;}
    this.out.set(F);/* vor der Fußtechnik merken, sonst zählt ein Haltungswechsel mitten im Schritt das Anheben doppelt */if(this.fuss36)this.fuss36(F,D,dt);this.fresh=0;m35Norm(F);
    // Blick
    let X={hands:this.H,res:(h,s,Dm)=>this.res(h,s,Dm),lw:0};if(this.lk){const p=s35Pt(this.lk,this),hy=this.y+D.ank+F[1]*D.leg+D.to+D.H*.55,dx=p.x-this.x,dy=p.y-hy,dz=p.z-this.z,c=Math.cos(this.yaw),s=Math.sin(this.yaw),fx=dx*c-dz*s,rz=dx*s+dz*c;let a=Math.atan2(rz,fx),b=Math.atan2(dy,Math.hypot(fx,rz));if(Math.abs(a)>2.4)a=Math.sign(a)*.9;
        const ca=Math.max(-1.25,Math.min(1.25,a)),cb=Math.max(-.7,Math.min(.6,b));for(let i=0;i<2;i++){const T=i?cb:ca,v=this.lv,l=this.la;const w=9;v[i]+=((T-l[i])*w*w-2*w*v[i])*Math.min(dt,.033);l[i]+=v[i]*Math.min(dt,.033);}
        const jt=Math.sin(S35.t*.9+this.h.length*2)*.03+Math.sin(S35.t*2.3+this.h.charCodeAt(0))*.012,nd=this.talk>0?(Math.sin(S35.t*5.1)*.035+Math.sin(S35.t*8.3+1)*.03):Math.sin(S35.t*1.3+this.h.length)*.012;X.look=[this.la[0]*.80+jt,this.la[1]*.8+nd+this.nod];X.lw=this.lw;X.twist=this.la[0]*.16+this.tw;X.roll=(this.lo&&this.lo.roll||0)+Math.sin(S35.t*.7+this.h.charCodeAt(1))*.03;
        const sx=Math.floor(S35.t*1.7+this.h.charCodeAt(0)*.37),rn=Math.sin(sx*12.9898+this.h.length)*43758.5453,rf=rn-Math.floor(rn);X.eyes=[Math.max(-.42,Math.min(.42,a-this.la[0]*.80))+(rf>.72?(rf-.86)*.9:0),Math.max(-.25,Math.min(.25,b-this.la[1]*.8))];}
    else{for(let i=0;i<2;i++){this.lv[i]=0;this.la[i]*=.9;}X.eyes=[0,0];X.twist=this.tw;}
    // Gesicht: beim Reden wechselnde Mundformen, dazwischen Ausdruck der Szene
    const ex=Object.assign({},this.ex);if(this.talk>0){const n=Math.floor(S35.t*9.5),r=Math.sin(n*78.233+this.h.length*3)*43758.5453,f=r-Math.floor(r),lg=ex.mouth==='laugh'||ex.mouth==='grin';ex.mouth=f<.18?'closed':f<.48?'talk':f<.72?'open':f<.86?'o':lg?'grin':'talk';ex.raise=(ex.raise||0)+(Math.sin(S35.t*2.2)>.6?.35:0);}
    fig3Expr(o,ex);fig3HideItems(o);r35Pose(o,F,X);g.position.set(this.x,this.y+this.yOff,this.z);g.rotation.set(0,this.yaw,0);g.scale.set(this.sc,this.sc,this.sc);o.face=1;fig3Flash(o,0);fig3Tint(o,0);o.mat.userData.u.uRimB.value=S35.rk===undefined?.8:S35.rk;if(o.c32&&!this.lodF)c32SetLod(o,S35.cam.near&&S35.cam.near(this)?0:1);g.updateMatrixWorld(true);}
  // Handziel auflösen → Figur-Koordinaten
  res(h,s,D){const R=_r,k=D.to/24,o=this.o;let T=h.src.T,Dv=h.src.D,Nv=h.src.N,pl=h.src.pole;if(typeof T==='function'){const r=T(h.t,this);if(r.T){Dv=r.D||Dv;Nv=r.N||Nv;pl=r.pole||pl;if(r.g!==undefined)h.g=r.g;T=r.T;}else T=r;}
    const v=h.v||(h.v={T:s35V(0,0,0),D:s35V(0,0,0),N:s35V(0,0,0),p:s35V(0,0,0)}),set=(q,a,z)=>a.isVector3?q.copy(a):q.set(a[0],a[1],z?a[2]:a[2]);
    if(typeof Dv==='function')Dv=Dv(h.t,this);if(typeof Nv==='function')Nv=Nv(h.t,this);
    set(v.T,T);set(v.D,Dv||[.3,-1,0]);set(v.N,Nv||[0,0,-1]);set(v.p,pl||[-.6,-.7,.5]);
    if(h.sp==='welt'){const c=Math.cos(this.yaw),n=Math.sin(this.yaw),w2l=q=>{const x=q.x,z=q.z;q.x=x*c-z*n;q.z=x*n+z*c;};v.T.x-=this.x;v.T.y-=this.y+this.yOff;v.T.z-=this.z;w2l(v.T);w2l(v.D);w2l(v.N);if(h.src.pw)w2l(v.p);else v.p.z*=s;}
    else{v.T.z*=s;v.D.z*=s;v.N.z*=s;v.p.z*=s;if(h.sp!=='fig')v.T.multiplyScalar(k);if(h.sp==='brust'){v.T.applyQuaternion(R.qc).add(R.H);v.D.applyQuaternion(R.qc);v.N.applyQuaternion(R.qc);v.p.applyQuaternion(R.qc);}else if(h.sp==='huefte'){v.T.applyQuaternion(R.qp).add(R.H);v.D.applyQuaternion(R.qp);v.N.applyQuaternion(R.qp);}
      else if(h.sp==='kopf'){v.T.applyQuaternion(R.qh).add(o.bones[2].position);v.D.applyQuaternion(R.qh);v.N.applyQuaternion(R.qh);}else if(h.sp==='fig'&&h.src.rel)v.T.multiplyScalar(k);}
    v.D.normalize();v.N.normalize();const f=h.f0,u=s35Ez(Math.pow(h.u,.84));if(f&&u<1){const q=Math.sin(Math.PI*u)*Math.min(6.5,f.T.distanceTo(v.T)*.17);v.T.lerpVectors(f.T,v.T,u);v.T.x+=q*.85;v.T.z+=s*q*.5;v.D.lerpVectors(f.D,v.D,u).normalize();v.N.lerpVectors(f.N,v.N,u).normalize();v.p.lerpVectors(f.p,v.p,u);}
    h.T=h.T||s35V(0,0,0);h.T.copy(v.T);h.Dv=(h.Dv||s35V(0,0,0)).copy(v.D);h.Nv=(h.Nv||s35V(0,0,0)).copy(v.N);h.D=h.Dv;h.N=h.Nv;h.pole=(h.pole&&h.pole.isVector3&&h.pole!==h.src.pole?h.pole:s35V(0,0,0)).copy(v.p);}
  // Welt-Lage von Körperpunkten
  pt(n){const o=this.fig(),v=s35V(0,0,0);if(n==='kopf'){o.bones[2].getWorldPosition(v);const D=r35Dim(o);v.y+=D.H*.55;return v;}const i={R:11,L:14,brust:1,huefte:1,fR:5,fL:8}[n];o.bones[i].getWorldPosition(v);if(n==='brust')v.y+=r35Dim(o).to*.65;return v;}}
S35.F={};
function s35A(h){return S35.A[h]||(S35.A[h]=new Akt35(h));}
// Punkt: Figur (Kopfhöhe), Koordinaten oder Funktion
function s35Pt(t,me){if(t==='cam')return S35.C?S35.C.position:S35.cam.p;if(typeof t==='function')return s35Pt(t(),me);if(typeof t==='string'){const[n,w]=t.split('.');const a=s35A(n);if(w)return a.pt(w);const o=a.fig(),D=r35Dim(o);return s35V(a.x,a.y+a.yOff+D.ank+(a.out[1]||1)*D.leg+D.to+D.H*.55,a.z);}if(Array.isArray(t))return s35V(t[0],t[1],t[2]);return t;}
