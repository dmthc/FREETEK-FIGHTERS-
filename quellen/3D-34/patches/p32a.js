// ================= Stand 3D-32 · Teil A: RIG-STURM-SPLATTER – SICHTBARER SCHADEN, ABGETRENNTE GLIEDMASSEN, EXEKUTIONEN, ARM-CHAKU =================
// Nur im Rig-Sturm (3D):
//  1) Sichtbarer Schaden: Blutflecken auf Uniform und Gesicht wachsen mit dem Schaden, die Figur färbt sich blutig. Harte Nahkampf-Treffer
//     reißen angeschlagenen Bullen einen Arm ab (fliegt als 3D-Teil weg, Blut spritzt aus der Schulter). Ein Bulle ohne Arme rennt schreiend
//     herum und blutet aus. Schild-Bullen ohne Schildarm verlieren das Schild.
//  2) EXEKUTIONEN: würde der nächste Treffer einer Nahkampf-Kombo einen Bullen töten, bricht die Kombo dort ab und eine Exekution läuft
//     (Kamera von der Seite, Zeitlupe, Splatter). Welche, hängt vom Helden und von der Stelle in der Kombo ab (1. bis 5. Angriff).
//     Luft-Kombo: der Bulle zerplatzt in der Luft. Absturz: plattgemacht. Geo: Abrissbirne. Die übrigen Bullen erstarren solange.
//  3) DIMITRI, WIRBEL-KOMBO (seitlich hämmern): ARME AUSREISSEN, danach die Arme des Bullen als Nunchaku (Arm-Peitsche, Arm-Propeller,
//     Arm-Hammer). Ohne Arme in der Hand bleibt die alte Wirbel-Kombo. Endet die Kombo, wirft er die Arme weg.
//  4) Nahkampf-Tode ohne Exekution (z. B. mehrere Bullen auf einmal): Kopf, Arm, Bein oder Oberkörper fliegen ab.
const X32={run:null,pend:null,hit:null,allow:0,gibs:[],fo:[],gpool:{},ban:null,ck:0,cT:0,ce:null,sd:1,zk:0,chaku:null,n:0,cnt:{}};
const X32_TYPES={cop:1,shield:1,gren:1,brute:1};
let X32_CS=.001;// Knochen-Maßstab für abgetrennte Teile
// Knochen je Körperteil (2 Kopf, 15 Haare, 1 Rumpf, 16 Stoff, 9–11 Arm vorn, 12–14 Arm hinten, 3–5 Bein vorn, 6–8 Bein hinten)
const X32_BN={hd:[2,15],aF:[9,10,11],aB:[12,13,14],lF:[3,4,5],lB:[6,7,8],up:[1,2,9,10,11,12,13,14,15,16],tor:[1,16]};
const X32_GR={hd:5,aF:2.6,aB:2.6,lF:3.6,lB:3.6,up:8,tor:7,heart:3};
function x32On(){return!!(G3.on&&T3&&rsAct());}
function x32Busy(){return!!(X32.run&&X32.run.hero&&rsAct());}
// ---------- Bausteine (geteilt): Fleisch, Blut, Knochen ----------
let _x32g=null;
function x32G(){if(_x32g)return _x32g;_x32g={meat:toonMat({color:0x8a0010}),bl:toonMat({color:0xc8102a}),bone:toonMat({color:0xf4ecdc}),wd:toonMat({color:0x4a0008}),
  hrt:toonMat({color:0x9a0a1e}),sph:new T3.SphereGeometry(1,10,7),cyl:new T3.CylinderGeometry(1,1,1,7)};return _x32g;}
// Stumpf: Fleisch, Knochen, Blut; zeigt mit +y entlang des abgetrennten Teils
function x32StumpGrp(r){const G=x32G(),g=new T3.Group();const m=new T3.Mesh(G.sph,G.meat);m.scale.set(r,r*.5,r);g.add(m);
  const b=new T3.Mesh(G.cyl,G.bone);b.scale.set(r*.26,r*.9,r*.26);b.position.y=r*.42;g.add(b);
  const k=r>6?.55:.78,bl=new T3.Mesh(G.sph,G.bl);bl.scale.set(r*k,r*.3,r*k);bl.position.y=r*.28;g.add(bl);return g;}
// Gelenke einer Figur (Figur-Koordinaten): [Gelenk, Richtung zum abgetrennten Teil, z, Radius]
function x32Joint(o,p){const J=o.J,P=o.P,sz=P.armR[0]*.6+P.torso*.36,hz=P.thighR[0]*.82;
  switch(p){case'aF':return[J.armF.s,J.armF.e,sz,P.armR[0]*.95];case'aB':return[J.armB.s,J.armB.e,-sz,P.armR[0]*.95];
    case'lF':return[J.legF.h,J.legF.k,hz,P.thighR[0]*.9];case'lB':return[J.legB.h,J.legB.k,-hz,P.thighR[0]*.9];
    case'hd':return[J.neck,J.head,0,3.6];case'up':return[J.hip,J.neck,0,8.6];}return null;}
function x32Orient(g,p,q,z,flip){g.position.set(p.x,-p.y,z);let vx=q.x-p.x,vy=-(q.y-p.y);if(flip){vx=-vx;vy=-vy;}g.rotation.set(0,0,Math.atan2(-vx,vy));}
// ---------- Weltposition eines Gelenks (Spielkoordinaten: x, y nach unten, z Tiefe; a = Richtung des Glieds in der Bildebene) ----------
const _x32v=T3?new T3.Vector3():null,_x32w=T3?new T3.Vector3():null;
function x32JW(e,p){const o=g3E.map.get(e);
  if(!o||!o.J||!o.grp){const hh=p==='head'?e.h*.92:p==='hd'?e.h*.84:p==='up'||p==='chest'?e.h*.55:p==='kF'||p==='kB'?e.h*.25:e.h*.72;return{x:e.x,y:e.y-hh,z:e.rz||0,a:-Math.PI/2};}
  const J=o.J,P=o.P,sz=P.armR[0]*.6+P.torso*.36,hz=P.thighR[0]*.82;let q,z=0,q2=null;
  switch(p){case'head':q=J.head;break;case'hd':q=J.neck;q2=J.head;break;case'aF':q=J.armF.s;q2=J.armF.e;z=sz;break;case'aB':q=J.armB.s;q2=J.armB.e;z=-sz;break;
    case'lF':q=J.legF.h;q2=J.legF.k;z=hz;break;case'lB':q=J.legB.h;q2=J.legB.k;z=-hz;break;case'up':q=J.hip;q2=J.neck;break;
    case'chest':q=J.at(7,15);break;case'kF':q=J.legF.k;z=hz;break;case'kB':q=J.legB.k;z=-hz;break;case'hF':q=J.armF.w;z=sz;break;case'mouth':q={x:J.head.x+5,y:J.head.y+2};break;default:q=J.hip;}
  o.grp.updateMatrixWorld(true);_x32v.set(q.x,-q.y,z);o.grp.localToWorld(_x32v);let a=-Math.PI/2;
  if(q2){_x32w.set(q2.x,-q2.y,z);o.grp.localToWorld(_x32w);a=Math.atan2(-(_x32w.y-_x32v.y),_x32w.x-_x32v.x);}
  if(!isFinite(_x32v.x)||!isFinite(_x32v.y)||!isFinite(_x32v.z))return{x:isFinite(e.x)?e.x:P.x,y:GROUND-(e.h||60)*.6,z:isFinite(e.rz)?e.rz:0,a:-Math.PI/2};
  return{x:_x32v.x,y:GROUND-_x32v.y,z:_x32v.z,a:isFinite(a)?a:-Math.PI/2};}
// ---------- Schnitte, Stümpfe, Wunden auf der Bullen-Figur (nach allen anderen 3D-Bullen-Schritten) ----------
function x32Reset(o){for(let i=1;i<o.bones.length;i++)if(i!==2&&i!==15)o.bones[i].scale.setScalar(1);
  if(o.x32s)for(const k in o.x32s)o.x32s[k].visible=false;if(o.x32w)for(const w of o.x32w)w.visible=false;}
function x32Stumps(o,c){if(!o.x32s)o.x32s={};const up=!!c.up;
  for(const p of['aF','aB','lF','lB','hd','up']){let s=o.x32s[p];const on=!!c[p]&&(!up||p==='up'||p==='lF'||p==='lB');
    if(!on){if(s)s.visible=false;continue;}const j=x32Joint(o,p);if(!j)continue;
    if(!s){s=o.x32s[p]=x32StumpGrp(j[3]);o.bones[0].add(s);}s.visible=true;x32Orient(s,j[0],j[1],j[2]);}}
// Wunden: Blutflecken vorn auf Rumpf und Gesicht (Anzahl nach Schaden)
const X32_WPOS=[[9.3,15,-2.5,2.4],[9.2,9,3,2.1],[8.9,19,4.2,1.8],[9.3,6.5,-4,2],[7.4,10.5,1.8,1.5],[7.4,8,-2.2,1.3]];
function x32Wounds(o,e){const f=e.maxHp>0?clamp(1-Math.max(0,e.hp)/e.maxHp,0,1):0,n=e.dead?6:Math.min(6,Math.floor(f*7));
  if(!o.x32w){if(!n)return;const G=x32G();o.x32w=X32_WPOS.map((w,i)=>{const m=new T3.Mesh(G.sph,i%2?G.wd:G.meat);m.position.set(w[0],w[1],w[2]);m.scale.set(w[3]*.32,w[3],w[3]*1.1);m.rotation.set(0,0,(i-2)*.3);
    o.bones[i<4?1:2].add(m);return m;});}
  for(let i=0;i<o.x32w.length;i++)o.x32w[i].visible=i<n;
  const u=o.mat&&o.mat.userData.u.uTint.value;if(u&&u.w<.01&&f>.08)fig3Tint(o,Math.min(.3,f*.3),[.55,.02,.04]);}
function x32Post(e){const o=g3E.map.get(e);if(!o||o.used!==G3.frame||!o.bones)return;
  if(o.x32e!==e){x32Reset(o);o.x32e=e;}if(!e.rs)return;
  const c=e.x32c,r=X32.run&&X32.run.e===e?X32.run:null;
  if(c){for(const p in c){const L=X32_BN[p];if(L)for(const i of L)o.bones[i].scale.setScalar(X32_CS);}x32Stumps(o,c);}
  x32Wounds(o,e);
  if(r){const hs=o.hs||1;
    // Kopf zerquetscht / aufgepumpt
    if(r.sq&&!(c&&c.hd)){const k=clamp((r.t-r.sq)/3,0,1);o.bones[2].scale.set(hs*(1+.5*k),hs*(1-.72*k),hs*(1+.5*k));o.bones[15].scale.copy(o.bones[2].scale);}
    if(r.inf&&!(c&&c.hd)){const k=clamp((r.t-r.inf[0])/(r.inf[1]-r.inf[0]),0,1),s=hs*(1+.95*k*k+Math.sin(r.t*1.1)*.07*k);o.bones[2].scale.set(s,s,s);o.bones[15].scale.set(s,s,s);}
    // Heben / Kippen (um die Hüfte)
    const cp=r.cp;if(cp&&cp.rl){const g=o.grp,h=42;_x32v.set(0,h,0).applyEuler(g.rotation);const a=_x32v.clone();g.rotation.z+=cp.rl;_x32w.set(0,h,0).applyEuler(g.rotation);g.position.add(a.sub(_x32w));}}}
{const _ge=g3Enemy;g3Enemy=function(e){const r=X32.run,ex=!!(r&&r.e===e&&!e.dead);_x32pose=ex?{e,pp:x32CopPose(r)}:null;let res;try{res=_ge.apply(this,arguments);}finally{_x32pose=null;}
  try{x32Post(e);}catch(err){console.warn('X32 Figur',err);}return res;};}
let _x32pose=null;
{const _sp=g3SmoothPose;g3SmoothPose=function(o,pp,a){const q=_x32pose;if(q&&g3E.map.get(q.e)===o){_x32pose=null;return _sp.call(this,o,q.pp,.6);}return _sp.apply(this,arguments);};}
// ---------- Fliegende 3D-Teile (aus der Figur des Bullen, mit Stumpf, Blutspur, Aufprall) ----------
function x32Fig(vo){const pk=vo.pk||vo.k;const L=X32.gpool[pk];let g=L&&L.length?L.pop():null;if(!g){g=fig3New(vo.D,vo.k,{lod:1,rigid:1});}g.x32pk=pk;return g;}
function x32FigFree(g){if(g.x32s)for(const k in g.x32s)g.x32s[k].visible=false;if(g.x32sp)g.x32sp.visible=false;for(let i=1;i<g.bones.length;i++)g.bones[i].scale.setScalar(1);
  if(g.grp.parent)g.grp.parent.remove(g.grp);g.grp.position.set(0,0,0);g.grp.rotation.set(0,0,0);const L=X32.gpool[g.x32pk]||(X32.gpool[g.x32pk]=[]);if(L.length<14)L.push(g);}
// Wirbelsäule am abgerissenen Kopf (RÜCKGRAT RAUS)
function x32Spine(g){if(g.x32sp){g.x32sp.visible=true;return;}const G=x32G(),s=new T3.Group(),J=g.J;
  for(let i=0;i<8;i++){const v=new T3.Mesh(G.cyl,G.bone);v.scale.set(1.5-i*.06,2.1,1.5-i*.06);v.position.set(Math.sin(i*.45)*1.2-i*.25,-2.4-i*3.1,0);s.add(v);
    const d=new T3.Mesh(G.sph,i%2?G.meat:G.bl);d.scale.set(1.9,.7,1.9);d.position.set(v.position.x,v.position.y-1.6,0);s.add(d);}
  const t=new T3.Mesh(G.sph,G.meat);t.scale.set(2.2,3,2.2);t.position.set(-.5,-1.5,0);s.add(t);
  s.position.set(J.neck.x,-J.neck.y,0);g.bones[0].add(s);g.x32sp=s;}
// Teil aus dem Bullen schneiden: Figur in gleicher Pose, nur das Teil sichtbar, Mitte als Drehpunkt; opt.pose = eigene Pose (Arm-Chaku)
function x32Part(e,part,opt){const vo=g3E.map.get(e);if(!vo||!vo.J||!vo.sm||!vo.bones)return null;opt=opt||{};
  const g=x32Fig(vo);fig3Pose(g,opt.pose||vo.sm,true);const keep=X32_BN[part]||[],hs=g.hs||1;
  for(let i=1;i<g.bones.length;i++){const k=keep.indexOf(i)>=0;g.bones[i].scale.setScalar(k?(i===2||i===15?hs:1):X32_CS);}
  fig3HideItems(g);fig3Flash(g,0);const tw=vo.mat.userData.u.uTint.value;fig3Tint(g,tw.w,[tw.x,tw.y,tw.z]);
  const J=g.J,P=g.P,sz=P.armR[0]*.6+P.torso*.36,hz=P.thighR[0]*.82;let c,cz=0;
  if(part==='hd')c=J.head;else if(part==='aF'){c=opt.grip?J.armF.w:{x:(J.armF.s.x+J.armF.w.x)/2,y:(J.armF.s.y+J.armF.w.y)/2};cz=sz;}
  else if(part==='aB'){c=opt.grip?J.armB.w:{x:(J.armB.s.x+J.armB.w.x)/2,y:(J.armB.s.y+J.armB.w.y)/2};cz=-sz;}
  else if(part==='lF'){c={x:(J.legF.h.x+J.legF.a.x)/2,y:(J.legF.h.y+J.legF.a.y)/2};cz=hz;}else if(part==='lB'){c={x:(J.legB.h.x+J.legB.a.x)/2,y:(J.legB.h.y+J.legB.a.y)/2};cz=-hz;}
  else c={x:(J.hip.x+J.neck.x)/2,y:(J.hip.y+J.neck.y)/2};
  // Stumpf am Schnittende des Teils (zeigt zum Rumpf)
  if(!g.x32s)g.x32s={};const sp=part==='tor'?'up':part;const j=x32Joint(g,sp);
  if(j){let s=g.x32s[sp];if(!s){s=g.x32s[sp]=x32StumpGrp(j[3]);g.bones[0].add(s);}s.visible=true;
    if(part==='up'||part==='tor')x32Orient(s,j[0],j[1],j[2],true);else x32Orient(s,j[0],j[1],j[2],true);}
  if(part==='tor'){for(const q of['aF','aB','lF','lB','hd']){const jj=x32Joint(g,q);let s=g.x32s[q];if(!s){s=g.x32s[q]=x32StumpGrp(jj[3]);g.bones[0].add(s);}s.visible=true;x32Orient(s,jj[0],jj[1],jj[2]);}}
  if(opt.spine)x32Spine(g);
  g.grp.position.set(-c.x,c.y,-cz);g.grp.rotation.set(0,0,0);g.grp.scale.set(1,1,1);
  const outer=new T3.Group();outer.add(g.grp);vo.grp.updateMatrixWorld(true);_x32v.set(c.x,-c.y,cz);vo.grp.localToWorld(_x32v);outer.position.copy(_x32v);outer.quaternion.copy(vo.grp.quaternion);
  return{g,outer};}
const _x32ax=T3?new T3.Vector3():null;
function x32Fly(q,part,v,w,ax,life){G3.scene.add(q.outer);const G={o:q.g,outer:q.outer,vx:v[0],vy:v[1],vz:v[2],w:w||0,ax:(ax||new T3.Vector3(rnd(-1,1),rnd(-.4,.4),rnd(-1,1))).normalize(),
  r:X32_GR[part]||4,life:life||520,onG:0,part,drip:part==='up'||part==='tor'?2:1};X32.gibs.push(G);if(X32.gibs.length>18)x32GibKill(X32.gibs[0]);return G;}
function x32GibKill(G){const i=X32.gibs.indexOf(G);if(i>=0)X32.gibs.splice(i,1);if(G.outer.parent)G.outer.parent.remove(G.outer);if(G.o)x32FigFree(G.o);}
// Geschwindigkeit relativ zur Blickrichtung: f = weg vom Helden, u = hoch, s = seitlich
function x32Vel(e,f,u,s){let dx=e.x-P.x,dz=(e.rz||0)-RS.hz;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;return[dx*f-dz*s,u,dz*f+dx*s];}
function x32SideAx(e){let dx=e.x-P.x,dz=(e.rz||0)-RS.hz;const l=Math.hypot(dx,dz)||1;return new T3.Vector3(-dz/l,0,dx/l);}
function x32GibTick(G){if(G.hold)return;const p=G.outer.position;
  if(!G.onG){p.x+=G.vx;p.y+=G.vy;p.z+=G.vz;G.vy-=.3;G.vx*=.995;G.vz*=.995;if(G.w)G.outer.rotateOnWorldAxis(G.ax,G.w);
    if(T%2===0&&blood.length<880){const n=G.drip;for(let i=0;i<n;i++)blood.push({x:p.x+rnd(-2,2),y:GROUND-p.y+rnd(-2,2),vx:G.vx*.25+rnd(-.5,.5),vy:-G.vy*.25+rnd(-.4,.6),life:ri(26,44),c:pick(BLOODC),s:1,_z:p.z+rnd(-2,2),_gz:1,_rs:1});}
    if(p.y<=G.r){p.y=G.r;if(G.vy<-2.2){G.vy=-G.vy*.3;G.vx*=.55;G.vz*=.55;G.w*=.5;if(thr('x32b',90))SFX.hit();gzRun(p.z,()=>{floorSplat(p.x,ri(7,13));bleed(p.x,GROUND-3,5,1.6);});}
      else{G.onG=1;G.vx=G.vy=G.vz=0;G.w=0;}}
    if(RS.box&&p.z<RS.box.z1+4&&p.x>RS.box.x0&&p.x<RS.box.x1){p.z=RS.box.z1+4;G.vz=Math.abs(G.vz)*.4;}}
  if(--G.life<46)G.outer.visible=Math.floor(G.life/4)%2===0;if(G.life<=0)x32GibKill(G);}
// ---------- Blutfontänen aus den Stümpfen (pulsierend, Herzschlag) ----------
function x32Fo(e,p,dur,up,n){X32.fo.push({e,p,t:0,dur:dur||50,up:up||0,n:n||3});}
function x32FoTick(F){const e=F.e;if(++F.t>F.dur||e.gone){F.dead=1;return;}if(F.t%2===0&&F.t%13>=4)return;const c=e.x32c;if(F.p!=='chest'&&F.p!=='kF'&&F.p!=='kB'&&!(c&&c[F.p])){F.dead=1;return;}
  const w=x32JW(e,F.p),k=1-F.t/F.dur,beat=F.t%13<4?1.5:.6,n=Math.max(1,Math.round(F.n*(.35+.65*k)*beat));
  gzRun(w.z,()=>{if(F.up)fountain(w.x,w.y,n,Math.max(3,F.up*(.55+.45*k)*(beat>1?1.15:.9)));else bleed(w.x,w.y,n,2.2+2.6*k*(beat>1?1.3:1),w.a);});}
function x32Upd(){if(!RS.on||!rsAct()){if(X32.gibs.length||X32.fo.length||X32.run||X32.chaku)x32Clear();return;}
  for(const F of X32.fo)x32FoTick(F);X32.fo=X32.fo.filter(F=>!F.dead);
  for(const G of X32.gibs.slice())x32GibTick(G);
  if(X32.chaku)x32ChakuTick();}
{const _up=updParticles;updParticles=function(){_up.apply(this,arguments);try{x32Upd();}catch(err){console.warn('X32',err);}};}
function x32Clear(){for(const G of X32.gibs.slice())x32GibKill(G);X32.gibs=[];X32.fo=[];if(X32.run){const r=X32.run;X32.run=null;if(r.e)r.e.x32x=0;if(r.hold)x32HoldFree(r.hold);}
  if(X32.pend){X32.pend.e.x32x=0;X32.pend=null;}if(X32.chaku){for(const h of X32.chaku.h)x32HoldFree(h);X32.chaku=null;}X32.ban=null;X32.ck=0;}
{const _ss=rsSetup;rsSetup=function(){x32Clear();_ss.apply(this,arguments);};}
{const _hg=g3HideGame;g3HideGame=function(){try{x32Clear();}catch(e){}_hg.apply(this,arguments);};}
// ---------- Effekte ----------
function x32Cut(e,p){(e.x32c||(e.x32c={}))[p]=1;}
// Teil abtrennen und wegfliegen lassen (Richtung relativ zum Helden), Fontäne aus dem Stumpf
function x32CutFly(e,p,f,u,s,w,fo){const q=x32Part(e,p);x32Cut(e,p);const ww=x32JW(e,p);
  if(q)x32Fly(q,p,x32Vel(e,f,u,s),w===undefined?rnd(.12,.3):w,p==='hd'?null:x32SideAx(e));
  gzRun(ww.z,()=>{bleed(ww.x,ww.y,p==='up'?40:22,4,ww.a);chunks(ww.x,ww.y,p==='up'?16:8,4);mist(ww.x,ww.y,8,2,true);meatBits(ww.x,ww.y,p==='up'?8:4,3.6,true);});
  if(fo!==0)x32Fo(e,p,fo||(p==='hd'||p==='up'?60:34),p==='hd'?8.5:p==='up'?7:0,p==='hd'||p==='up'?2:3);SFX.slash();SFX.splat();}
// Kopf (oder Teil) platzt: Schädelsplitter, Hirn, Blut
function x32Pop(e,p,big){p=p||'hd';const w=x32JW(e,p==='hd'?'head':p);x32Cut(e,p);
  gzRun(w.z,()=>{chunks(w.x,w.y,big?36:26,5.5);bleed(w.x,w.y,big?64:46,5);mist(w.x,w.y,16,2.8,true);meatBits(w.x,w.y,big?14:10,5,true);
    for(let i=0;i<12;i++)parts.push({x:w.x,y:w.y,vx:rnd(-3.6,3.6),vy:-rnd(1.5,5.8),g:.25,life:ri(40,70),max:70,c:i%3?'#f0e6dc':'#e8a0a8',s:i%3?2:2.6,_z:w.z+rnd(-4,4),_gz:1,_rs:1});
    floorSplat(w.x,ri(16,24));goreLens(w.x,w.y,.6);});
  if(p==='hd')x32Fo(e,'hd',62,8.5,2);SFX.splat();SFX.bone();SFX.head();shakeIt(9);flashW=Math.max(flashW,3);flashC='#ff1744';hitstop=Math.max(hitstop,4);}
function x32Blood(e,p,n,pow){const w=x32JW(e,p);gzRun(w.z,()=>{bleed(w.x,w.y,n||14,pow||3,w.a);chunks(w.x,w.y,Math.round((n||14)/3),3.4);mist(w.x,w.y,5,1.6);});}
function x32Teeth(e,n){const w=x32JW(e,'mouth'),dir=Math.sign(e.x-P.x)||1;gzRun(w.z,()=>{for(let i=0;i<(n||3);i++)parts.push({x:w.x,y:w.y,vx:dir*rnd(.6,2.6),vy:-rnd(1.5,3.8),g:.25,life:ri(36,56),max:56,c:'#f6f1e6',s:1.7,_z:w.z+rnd(-3,3),_gz:1,_rs:1});bleed(w.x,w.y,8,2.4,dir>0?0:Math.PI);});}
function x32Cam(ms,z,k){dmcSlow(ms,k||.25);X32.zk=Math.max(X32.zk,z||1);camPunch(1.4);CAM3.roll=(Math.random()<.5?-1:1)*.05;shakeIt(8);}
function x32Pu(e,t,c,sz){const w=x32JW(e,'head');gzRun(w.z,()=>popup(t,w.x,w.y-6,c||'#ff1744',sz||9));}
// ---------- Sichtbarer Schaden bei Nahkampf-Treffern ----------
function x32Armless(e){if(e.x32pan||e.dead)return;e.x32pan=1;e.st='walk';e.cool=999;x32Pu(e,pick(['MEINE ARME!','WO SIND MEINE ARME?!','AAAAH!']),'#ffffff',8);}
function x32OnHit(e,k,dir,r){if(!x32On()||!e.rs||e.dead||e.x32x||!X32_TYPES[e.type])return;const m=MV16[k];if(!m)return;
  if(Math.random()<.45)x32Teeth(e,ri(1,3));
  const c=e.x32c||{},heavy=(m.dmg||0)>=18||m.fin||m.ring;
  if(heavy&&r===1&&e.hp<e.maxHp*.55&&!(e.type==='shield'&&e.shield>0)&&Math.random()<.32){const L=['aF','aB'].filter(p=>!c[p]);if(L.length){const p=pick(L);
    x32CutFly(e,p,rnd(2.2,3.6),rnd(3.5,6),rnd(-2,2));x32Pu(e,pick(['ARM AB!','ABGERISSEN!','HAND WEG!']),'#ff1744',8);styAdd(40,'m_x32a');
    if(p==='aF'&&e.type==='shield'&&e.shield>0){e.shield=0;x32Pu(e,'SCHILD WEG!','#00e5ff',7);}
    if(e.x32c.aF&&e.x32c.aB)x32Armless(e);}}}
{const _ma=mvApply;mvApply=function(e,k,dir,rs){const r=_ma.apply(this,arguments);if(rs&&e&&r){try{x32OnHit(e,k,dir,r);if(k==='kRip'&&r===1)x32RipArms(e,false);else if(/^kNc/.test(k))x32ChakuHitFx(e,r);}catch(err){console.warn('X32',err);}}return r;};}
// Bullen ohne Arme: rennen schreiend weg und bluten aus; ohne Schussarm wird nicht mehr geschossen
function x32Panic(o){o.animT++;if(o.flash>0)o.flash--;o.x32pan++;o.st='walk';
  const dx=o.x-P.x,dz=o.rz-RS.hz,l=Math.hypot(dx,dz)||1,w=Math.sin(o.animT*.12+(o.id||0))*1.1,mx=(dx/l)*1.6-(dz/l)*w,mz=(dz/l)*1.2+(dx/l)*w;
  rsMoveCop(o,mx,mz);o.yaw=Math.atan2(-mz,mx);
  if(o.x32pan%26===0){for(const p of['aF','aB'])if(o.x32c&&o.x32c[p]&&X32.fo.filter(F=>F.e===o&&F.p===p).length===0)x32Fo(o,p,22,0,3);}
  if(o.x32pan%75===30&&Math.random()<.7)x32Pu(o,pick(['MEINE ARME!','AAAAH!','MAMA!','SANI!','ICH BLUTE!']),'#ffffff',7);
  if(o.x32pan%30===0){o.hp-=o.maxHp*.1;o.flash=3;if(o.hp<=0){o.hp=0;gzRun(o.rz,()=>{killEnemy(o,'fall',1);popup('AUSGEBLUTET!',o.x,o.y-o.h-14,'#ff1744',8);});styAdd(30,'m_x32b');}}}
// Solange der Held jemanden hinrichtet, greift keiner an: der Treffer-Blitz klingt ab, fliegende Bullen fallen herunter,
// und wer zu dicht danebensteht, weicht erschrocken zurück (so bleibt die Hinrichtung frei sichtbar)
function x32Watch(o,r){if(o.flash>0)o.flash--;if(o.roof||o.climb>0||o.gone)return;
  if(o.air||(o.ry||0)>0){o.avy=(o.avy||0)-.4;o.ry=(o.ry||0)+o.avy;o.aRot=(o.aRot||0)+(o.aSpin||0);if(o.ry<=0){o.ry=0;o.air=0;o.avy=0;o.aSpin=0;o.aRot=dmcNormA(o.aRot);o.stun=Math.max(o.stun||0,30);gzRun(o.rz,()=>smoke(o.x,GROUND-2,3,'#3a2a44'));}o.y=GROUND-o.ry;return;}
  if(o.aRot){o.aRot=dmcNormA(o.aRot)*.75;if(Math.abs(o.aRot)<.02)o.aRot=0;}
  if(o.down>0||o.daze>0||o.burn>0||o.out>0||o.grabbed||o.st==='grab')return;
  const mx=(P.x+r.e.x)/2,mz=(RS.hz+r.e.rz)/2,dx=o.x-mx,dz=o.rz-mz,d=Math.hypot(dx,dz)||1;o.yaw=angLerp(o.yaw||0,Math.atan2(dz,-dx),.16);
  if(o.st==='aim'||o.st==='recoil'||o.st==='melee')o.st='walk';if(o.st==='walk'){o.cool=Math.max(o.cool||0,20);if(d<125){o.animT++;rsMoveCop(o,dx/d*1.3,dz/d*1.3);}}}
{const _rc=rsCop;rsCop=function(o,hy){const r=X32.run;
  if(!o.dead){if(o.x32x||(X32.pend&&X32.pend.e===o)){if(o.flash>0)o.flash--;return;}if(r&&r.hero){x32Watch(o,r);return;}
    if(o.x32pan>0&&!o.roof&&!o.air&&!(o.hurt>0)&&!(o.stun>0)&&!(o.burn>0)&&!(o.down>0)&&!o.grabbed){x32Panic(o);return;}
    if(o.x32c&&o.x32c.aF&&(o.st==='aim'||o.st==='recoil'||o.st==='throw')){o.st='walk';o.cool=Math.max(o.cool||0,60);}}
  return _rc.apply(this,arguments);};}
// Nahkampf-Tode ohne Exekution: Kopf, Arm, Bein oder Oberkörper fliegen ab
function x32DeathGore(e,how,dir){if(!X32_TYPES[e.type]||e.gone||e.roof||how==='gib'||how==='pop'||how==='crush'||how==='burn'||how==='vehicle'||how==='gas')return;
  const r=Math.random(),hd=how==='head'||how==='rip'||(e.x32c&&e.x32c.hd);
  if(!hd&&r<.4){x32CutFly(e,'hd',rnd(2,3.5),rnd(5.5,7.5),rnd(-1.5,1.5),rnd(.2,.4));x32Pu(e,pick(['KOPF AB!','RUMMS, KOPF WEG!','ENTHAUPTET!']),'#ff1744',8);}
  else if(r<.65){const L=['aF','aB'].filter(p=>!(e.x32c&&e.x32c[p]));if(L.length)x32CutFly(e,pick(L),rnd(2,3.4),rnd(4,6),rnd(-2,2));}
  else if(r<.8&&!(e.x32c&&e.x32c.up)){x32CutFly(e,'up',rnd(1.6,2.6),rnd(4,5.5),rnd(-1,1),rnd(.08,.16));x32Pu(e,pick(['HALBIERT!','ZWEI HÄLFTEN!']),'#ff00e5',8);}
  else if(r<.9){const L=['lF','lB'].filter(p=>!(e.x32c&&e.x32c[p]));if(L.length)x32CutFly(e,pick(L),rnd(1.5,3),rnd(3,5),rnd(-2,2));}}
// Luft-Kombo und Absturz: der Bulle zerplatzt in alle Teile
function x32Burst(e,mode){const air=mode==='air';if(!g3E.map.get(e))return;
  for(const p of['hd','aF','aB','lF','lB','tor']){const q=x32Part(e,p);if(!q)continue;const a=rnd(0,TAU),sp=air?rnd(2.5,5):rnd(2.5,4.5);
    x32Fly(q,p,[Math.cos(a)*sp,air?rnd(2,7):rnd(3,6.5),Math.sin(a)*sp],rnd(.15,.4));}
  const w=x32JW(e,'up');e.gone=true;
  gzRun(w.z,()=>{chunks(w.x,w.y,40,6.5);bleed(w.x,w.y,90,6);fountain(w.x,w.y,30,8);mist(w.x,w.y,18,3,true);meatBits(w.x,w.y,16,6,true);floorSplat(w.x,ri(18,28));goreLens(w.x,w.y,.6);
    popup(air?pick(['IN DER LUFT ZERRISSEN!','LUFT-SPLATTER!','KONFETTI!']):pick(['PLATTGEMACHT!','ZERMATSCHT!','PFANNKUCHEN!']),w.x,w.y-40,'#ff1744',9);});
  SFX.splat();SFX.bone();shakeIt(10);dmcSlow(260,.3);X32.zk=Math.max(X32.zk,.6);styAdd(70,'m_x32');addSuper(4);}
// ---------- Teile in der Hand des Helden (Kopf mit Wirbelsäule, Herz, Arme als Nunchaku) ----------
// h = {grp (am Handknochen), inner (Gruppe mit Teil), g (Figur oder null), b (Knochen 11/14), ang (Winkel in der Figur), kind}
function x32Hold(obj,g,b,ang,kind){const ho=g3E.map.get(P);const grp=new T3.Group();grp.add(obj);const h={grp,inner:obj,g,b,ang:ang||0,kind,spin:0};
  if(ho&&ho.bones)ho.bones[b].add(grp);return h;}
function x32HoldPose(h,ho){if(!ho||!ho.bones)return;const bn=ho.bones[h.b];if(h.grp.parent!==bn)bn.add(h.grp);h.grp.position.set(0,h.kind==='arm'?-1.5:-4,0);
  h.grp.rotation.set(0,0,h.kind==='arm'?h.spin:h.ang-bn.rotation.z);}
function x32HoldFree(h){if(h.grp.parent)h.grp.parent.remove(h.grp);if(h.g)x32FigFree(h.g);}
// loslassen: Teil fliegt mit v weiter (Weltlage bleibt)
function x32Release(h,v,w,part){if(!h.grp.parent){x32HoldFree(h);return;}h.grp.updateMatrixWorld(true);const outer=new T3.Group();const wp=new T3.Vector3(),wq=new T3.Quaternion();
  h.inner.getWorldPosition(wp);h.inner.getWorldQuaternion(wq);h.grp.remove(h.inner);if(h.grp.parent)h.grp.parent.remove(h.grp);
  // innere Lage (Drehpunkt) beibehalten: das Teil hängt in einer Hülle, die an seine Weltlage gesetzt wird
  const holder=new T3.Group();holder.add(h.inner);h.inner.position.set(0,0,0);h.inner.quaternion.identity();outer.add(holder);outer.position.copy(wp);outer.quaternion.copy(wq);
  G3.scene.add(outer);const G={o:h.g,outer,vx:v[0],vy:v[1],vz:v[2],w:w||.25,ax:new T3.Vector3(rnd(-1,1),rnd(-.5,.5),rnd(-1,1)).normalize(),r:X32_GR[part]||4,life:520,onG:0,part,drip:1};
  X32.gibs.push(G);if(X32.gibs.length>18)x32GibKill(X32.gibs[0]);return G;}
// Teil des Bullen in die Hand nehmen (Kopf: Drehpunkt Kopfmitte; Arm: Drehpunkt Handgelenk, Arm zeigt von der Hand weg)
function x32Grab(e,part,b,opt){opt=opt||{};const q=x32Part(e,part,opt);if(!q)return null;const inner=q.outer.children[0];q.outer.remove(inner);
  let obj=inner;if(part==='aF'||part==='aB'){const piv=new T3.Group();piv.add(inner);piv.rotation.z=Math.PI;obj=piv;}
  else{const piv=new T3.Group();piv.add(inner);piv.position.y=opt.up||5;obj=piv;}
  return x32Hold(obj,q.g,b,opt.ang||0,part==='aF'||part==='aB'?'arm':'part');}
function x32Heart(){const G=x32G(),g=new T3.Group();const a=new T3.Mesh(G.sph,G.hrt);a.scale.set(3.2,3.8,2.8);g.add(a);const b=new T3.Mesh(G.sph,G.hrt);b.scale.set(2.2,2.6,2.2);b.position.set(1.8,1.6,0);g.add(b);
  const ao=new T3.Mesh(G.cyl,G.meat);ao.scale.set(1,3.2,1);ao.position.set(-.6,4,0);ao.rotation.z=.3;g.add(ao);const v=new T3.Mesh(G.sph,G.bl);v.scale.set(2.6,1.2,2.2);v.position.set(0,2.4,0);g.add(v);
  const piv=new T3.Group();piv.add(g);piv.position.y=4;return piv;}
{const _gp=g3Player;g3Player=function(){_gp.apply(this,arguments);try{if(!rsAct())return;const ho=g3E.map.get(P);if(!ho)return;const r=X32.run;
  if(r&&r.hold){x32HoldPose(r.hold,ho);if(r.hold.beat){const s=1+.12*Math.max(0,Math.sin(r.t*.5));r.hold.inner.scale.setScalar(s*(r.hold.sq||1));}}
  if(X32.chaku)for(const h of X32.chaku.h)x32HoldPose(h,ho);}catch(e){}};}
// ---------- Dimitri: Arme ausreißen und als Nunchaku benutzen ----------
const X32_CHK_POSE={lean:0,lf:{t:.2,k:.2},lb:{t:-.2,k:.2},af:{u:.02,e:0},ab:{u:.02,e:0}};
function x32RipArms(e,inExec){if(!x32On()||hero!=='dimitri'||!X32_TYPES[e.type]||e.dead&&!inExec)return false;const c=e.x32c||{};const L=['aF','aB'].filter(p=>!c[p]);if(!L.length)return false;
  if(X32.chaku){for(const h of X32.chaku.h)x32Release(h,x32Vel(e,-2,4,rnd(-2,2)),.3,'aF');X32.chaku=null;}
  const H=[];for(const p of L){const h=x32Grab(e,p,p==='aF'?11:14,{pose:X32_CHK_POSE,grip:1});x32Cut(e,p);x32Fo(e,p,inExec?70:46,0,4);if(h)H.push(h);}
  const w=x32JW(e,'up');gzRun(w.z,()=>{bleed(w.x,w.y-10,50,4.5);chunks(w.x,w.y-10,18,4.5);mist(w.x,w.y-10,10,2.2,true);meatBits(w.x,w.y-10,8,4,true);});
  if(H.length)X32.chaku={h:H,t:T,n:0};SFX.slash();SFX.splat();SFX.bone();shakeIt(8);hitstop=Math.max(hitstop,6);
  if(!inExec){x32Pu(e,pick(['ARME AB!','AUSGERISSEN!','DIE NEHM ICH!']),'#00e5ff',9);styAdd(80,'m_kRip');addSuper(4);if(!e.x32c.aF||!e.x32c.aB)return true;x32Armless(e);}
  return true;}
function x32ChakuHitFx(e,r){const w=x32JW(e,'head');gzRun(w.z,()=>{bleed(w.x,w.y+10,18,3.6);if(Math.random()<.5)popup(pick(['CHAKU!','KLATSCH!','WATSCHN!','ARM-PEITSCHE!']),w.x,w.y-24,'#00e5ff',8);});
  SFX.whack('soft');SFX.splat();if(X32.chaku)X32.chaku.t=T;}
function x32ChakuTick(){const C=X32.chaku;if(hero!=='dimitri'){x32ChakuDrop();return;}const mv=P.mv,act=mv&&/^kNc|^kRip|^kXc/.test(mv.k);
  for(let i=0;i<C.h.length;i++){const h=C.h[i];h.spin=act?Math.sin(mv.t*.55+i*1.7)*1.25+(mv.k==='kNc2'?mv.t*.5:0):Math.sin(T*.09+i)*.3;}
  if(act)C.t=T;else if(T-C.t>110||K27.br&&K27.br!=='S'&&mv)x32ChakuDrop();}
function x32ChakuDrop(){const C=X32.chaku;if(!C)return;X32.chaku=null;let i=0;for(const h of C.h){const a=RS.yaw+(i++?.5:-.5);x32Release(h,[Math.cos(a)*3.2,4.5,-Math.sin(a)*3.2],.32,'aF');}}
{const S=MV_STAND,PI=Math.PI;
 // Arme packen und ausreißen
 const GRP={lean:.35,ht:.05,hx:3,lf:{t:.75,k:.65},lb:{t:-.5,k:.25},af:{u:1.5,e:.25},ab:{u:1.45,e:.3}};
 const RIP={lean:-.35,ht:-.25,hx:-2,lf:{t:.4,k:.35},lb:{t:-.45,k:.4},af:{u:.2,e:.9},ab:{u:.1,e:1.0},yaw:.2};
 const CH=(y,u1,u2)=>({lean:.15,ht:0,lf:{t:.6,k:.6},lb:{t:-.45,k:.3},af:{u:u1,e:.2},ab:{u:u2,e:.25},yaw:y});
Object.assign(MV16,{
  kRip:{h:'dimitri',rs:1,dur:34,hit:11,win:24,next:null,dmg:12,r0:-2,r1:56,max:1,kb:.4,hurt:34,stop:6,shake:8,sw:1,lunge:[2,9,1.8],
    K:[[0,S],[6,{lean:.2,ht:.05,hx:1,lf:{t:.55,k:.6},lb:{t:-.4,k:.3},af:{u:1.9,e:.9},ab:{u:1.8,e:1.0}},'o'],[11,GRP,'i'],[18,RIP,'i'],[24,RIP,'s'],[34,S,'s']]},
  kNc1:{h:'dimitri',rs:1,dur:28,hit:9,win:18,next:null,multi:[15],dmg:22,r0:-4,r1:78,max:3,kb:1.4,kbF:4,hurt:22,stop:4,shake:6,sw:2,lunge:[2,8,1.6],ghost:[6,16,2],
    K:[[0,S],[5,CH(.5,3.0,-.6),'o'],[9,CH(-.3,1.2,1.9),'i'],[13,CH(.3,2.8,.4),'o'],[16,CH(-.4,.9,2.6),'i'],[28,S,'s']]},
  kNc2:{h:'dimitri',rs:1,dur:36,hit:8,win:28,next:null,multi:[14,20,26],dmg:16,r0:-12,r1:92,max:5,kb:1.2,kbF:6,hurt:22,stop:2,shake:4,sw:2,both:1,ghost:[6,28,3],
    K:[[0,S],[4,CH(-.4,1.6,-1.6),'o'],[12,CH(-.4+PI,1.6,-1.6),'i'],[20,CH(-.4+2*PI,1.6,-1.6),'s'],[28,CH(-.4+3*PI,1.6,-1.6),'s'],[36,Object.assign({},S,{yaw:4*PI}),'s']]},
  kNc3:{h:'dimitri',rs:1,dur:32,hit:13,win:24,next:null,dmg:34,r0:-4,r1:82,max:4,kb:6,hurt:26,stop:7,shake:10,sw:3,both:1,fin:1,ring:1,ghost:[6,14,2],
    K:[[0,S],[7,{lean:-.35,ht:-.2,lf:{t:.4,k:.45},lb:{t:-.4,k:.35},af:{u:3.3,e:.2},ab:{u:3.2,e:.25}},'o'],[13,{lean:.7,ht:.35,hx:3,lf:{t:.9,k:1.0},lb:{t:-.5,k:.3},af:{u:.9,e:.1},ab:{u:.8,e:.15}},'i'],
       [20,{lean:.6,ht:.3,hx:3,lf:{t:.85,k:.95},lb:{t:-.48,k:.3},af:{u:.7,e:.2},ab:{u:.65,e:.2}},'o'],[32,S,'s']]}});}
Object.assign(MVN,{kRip:'ARME AUSREISSEN!',kNc1:'ARM-PEITSCHE!',kNc2:'ARM-PROPELLER!',kNc3:'ARM-HAMMER!',x32:'EXEKUTION!',x32a:'ARM AB!',x32b:'AUSGEBLUTET!'});
K27_C.dimitri.S=['kRip','kNc1','kNc2','kNc3'];
{const _kn=k27Next;k27Next=function(d,cont){const r=_kn.apply(this,arguments);
  if(r&&hero==='dimitri'&&r.b==='S'){if(/^kNc/.test(r.k)&&!X32.chaku)r.k=['kHc','kSw','kHc'][Math.max(0,r.i-1)%3];else if(r.k==='kRip'&&X32.chaku)r.k='kNc2';}return r;};}
// ---------- Exekutionen: Ablauf ----------
// Posen des Bullen (Blick zum Helden = +x). d = Abstand zum Helden, sp = Drehung, ry = Höhe, rl = Kippen (um die Hüfte)
const CP={hurt:{lean:-.3,ht:-.3,lf:{t:.25,k:.45},lb:{t:-.32,k:.32},af:{u:2.2,e:.7},ab:{u:2.6,e:.5}},
  st:{lean:.08,ht:.3,lf:{t:.2,k:.3},lb:{t:-.2,k:.25},af:{u:.45,e:.5},ab:{u:.3,e:.45}},
  rock:{lean:-.35,ht:-.6,lf:{t:.3,k:.4},lb:{t:-.25,k:.35},af:{u:.9,e:.6},ab:{u:.7,e:.5}},
  arch:{lean:-.5,ht:-.75,lf:{t:.18,k:.45},lb:{t:-.4,k:.35},af:{u:1.7,e:.4},ab:{u:2.1,e:.3}},
  bend:{lean:.85,ht:.25,lf:{t:.5,k:.6},lb:{t:-.1,k:.45},af:{u:.9,e:.3},ab:{u:.6,e:.4}},
  crunch:{lean:.3,ht:.6,lf:{t:.65,k:1.25},lb:{t:-.05,k:1.1},af:{u:.8,e:.5},ab:{u:.6,e:.4}},
  kneel:{lean:.1,ht:.15,lf:{t:.12,k:1.65,f:.5},lb:{t:-.04,k:1.6,f:.5},af:{u:.35,e:.4},ab:{u:.2,e:.35}},
  kneelUp:{lean:-.15,ht:-.45,lf:{t:.12,k:1.65,f:.5},lb:{t:-.04,k:1.6,f:.5},af:{u:1.3,e:.9},ab:{u:1.1,e:.9}},
  kneelL:{lean:.4,ht:.5,lf:{t:.12,k:1.65,f:.5},lb:{t:-.04,k:1.6,f:.5},af:{u:.1,e:.1},ab:{u:.05,e:.1}},
  flail1:{lean:-.12,lf:{t:.35,k:.45},lb:{t:-.3,k:.35},af:{u:2.6,e:.6},ab:{u:1.0,e:.9}},
  flail2:{lean:.05,lf:{t:.15,k:.3},lb:{t:-.4,k:.5},af:{u:.9,e:.9},ab:{u:2.7,e:.5}},
  wob:{lean:-.25,ht:.2,lf:{t:.45,k:.85},lb:{t:-.05,k:.7},af:{u:1.2,e:.4},ab:{u:-.4,e:.3}},
  knee:{lean:.25,ht:-.3,lf:{t:.25,k:-.95,f:.2},lb:{t:-.25,k:.45},af:{u:1.6,e:.6},ab:{u:1.9,e:.5}},
  legs:{lean:0,lf:{t:.22,k:.3},lb:{t:-.22,k:.25},af:{u:.3,e:.3},ab:{u:.2,e:.3}}};
const X32_EX={andi:{},jess:{},dimitri:{},gio:{}};
function x32Def(h,slot,k,o){o.k=k;o.slot=slot;o.h0=h;X32_EX[h][slot]=o;
  // fehlende Werte der Bullen-Posen auffüllen (sonst mischt lerpPose gegen 0)
  let d=o.d,sp=0,ry=0,rl=0;for(const q of o.c){const p=q[1]=Object.assign({},q[1]);if(p.d===undefined)p.d=d;else d=p.d;if(p.sp===undefined)p.sp=sp;else sp=p.sp;if(p.ry===undefined)p.ry=ry;else ry=p.ry;if(p.rl===undefined)p.rl=rl;else rl=p.rl;}
  if(k)MV16[k]={h,rs:1,dur:o.T,hit:0,win:9999,next:null,noHit:1,dmg:0,sw:0,x32:1,gun:o.gun||undefined,K:o.h};}
function x32CopPose(r){const K=r.ex.c,t=r.t+(r.hero&&hitstop<=0?(G3.sub||0):0);let p;if(t<=K[0][0])p=K[0][1];else{p=K[K.length-1][1];
  for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(t<=b[0]){const u=(t-a[0])/Math.max(1e-6,b[0]-a[0]);p=lerpPose(a[1],b[1],mvEase(u,b[2]||'s'));break;}}}
  r.cp=p;return p;}
// Der Todesschlag wird auch dann zur Exekution, wenn der Held gerade nur im kurzen Hüpfer eines Boden-Angriffs steckt (Dimitris Tritte, Jess' Hammer)
// oder der Bulle vom Schlag davor noch leicht in der Luft hängt: beide kommen in den ersten Bildern weich auf den Boden (hy0, ry0, rot0).
const X32_RY=70;
function x32Low(){if(P.onG)return true;const mv=X32.hit||P.mv;return!!(mv&&mv.m&&mv.m.hop&&!mv.m.air&&!mv.m.plunge&&GROUND-P.y<76);}
function x32Can(e){return!!(x32On()&&ev&&ev.ph==='fight'&&e&&e.rs&&!e.dead&&!e.gone&&!e.roof&&X32_TYPES[e.type]&&!((e.ry||0)>X32_RY)&&!X32.run&&!X32.pend&&!X32.allow&&P.hp>0&&x32Low()&&!(typeof M24!=='undefined'&&M24.keep===e)&&!e.x32x);}
// Kombo-Stelle -> Exekution (je Held: Haupt-, Sturm-, Wirbel-Kombo, Hochschlag; passend zum Schlag an dieser Stelle)
const X32_MAP={andi:{N:['rg','zr','kn','hf','pg'],F:['zr','rg','kn'],S:['hf','pg'],B:['rg']},
  jess:{N:['hz','gu','ma','gk','ab'],F:['ma','hz','ab'],S:['gu','gk'],B:['ma']},
  dimitri:{N:['kk','el','fk','lz','ts'],F:['el','fk','ts'],S:['chaku','chaku','chaku','chaku'],B:['el']}};
function x32Slot(mv){if(!mv||!mv.m)return null;const m=mv.m;if(mv.br==='A'||m.air&&!P.onG)return'air';if(mv.br==='P'||m.plunge)return'plunge';
  if(hero==='dimitri'&&(mv.k==='kRip'||/^kNc/.test(mv.k)))return'chaku';const M=X32_MAP[hero];if(!M)return null;
  const L=M[mv.br]||M.N;return L[clamp(mv.bi|0,0,L.length-1)];}
function x32Pend(e,slot){X32.pend={e,slot};e.x32x=1;e.hp=Math.max(1,e.hp);}
function x32Start(e,slot){const isH=hero!=='gio',EX=X32_EX[isH?hero:'gio'];if(!EX)return false;const ex=EX[slot]||Object.values(EX)[0];if(!ex||e.dead||e.gone)return false;
  const r={e,ex,slot,t:0,T:ex.T,ei:0,hero:isH,cam:isH,x0:e.x,z0:e.rz,cp:null,hold:null,head:null,killed:0,dd:(e.w-22)*.8,ry0:Math.min(90,Math.max(0,e.ry||0)),rot0:e.aRot?dmcNormA(e.aRot):0};
  Object.assign(e,{st:'walk',stT:0,hurt:0,kb:0,kbz:0,air:0,ry:0,avy:0,aRot:0,aSpin:0,down:0,downT:0,stun:0,daze:0,disco:0,cough:0,fry:0,burn:0,dogT:0,climb:0,out:0,mvFlip:null,flash:0,x32pan:0});
  e.y=GROUND;e.x32x=1;e.hp=Math.max(1,e.hp);X32.run=r;
  if(isH){mvStart(ex.k);if(!P.mv||P.mv.k!==ex.k){X32.run=null;e.x32x=0;return false;}RS.yaw=Math.atan2(-(e.rz-RS.hz),e.x-P.x);P.dashT=0;P.vx=0;RS.vx=RS.vz=RS.kx=RS.kz=0;if(!P.onG)P.vy=Math.max(P.vy,6);}
  else{r.yaw=Math.atan2(-(RS.hz-e.rz),P.x-e.x);}
  K27.show=null;X32.ban={n:ex.n,T,c:ex.col||'#ffffff'};SFX.heavy();
  return true;}
// Tod durch Exekution: zählt wie "abgerissen" (Bonuspunkte), danach normale Sterbe-Animation (Schnitte bleiben, keine 2D-Fontäne)
function x32Kill(r,how){const e=r.e;if(r.killed||e.dead)return;r.killed=1;e.x32x=0;X32.allow=1;if(typeof M24!=='undefined'&&M24.keep===e)M24.keep=null;
  try{e.hp=0;gzRun(e.rz,()=>killEnemy(e,'rip',Math.sign(e.x-P.x)||1));}finally{X32.allow=0;}if(e.dead)e.how='x32';
  e.kb=(Math.sign(e.x-P.x)||1)*.6;styAdd(160,'m_x32');addSuper(8);score+=600;X32.n++;X32.cnt[hero]=(X32.cnt[hero]||0)+1;try{x32Count(r);}catch(err){}}
function x32Count(r){}
function x32End(r){if(X32.run!==r)return;X32.run=null;const e=r.e;if(!r.killed&&!e.dead)x32Kill(r,'fall');e.x32x=0;
  if(r.hold){x32Release(r.hold,x32Vel(e,2.5,4,0),.3,'hd');r.hold=null;}
  if(r.hero&&P.mv&&P.mv.k===r.ex.k)P.mv=null;if(r.hero)P.meleeCD=Math.max(P.meleeCD,6);
  Object.assign(K27,{br:null,i:-1,n:0,bT:-999,show:null});}
// je Logikbild (nach dem Helden): ausstehende Exekution starten, laufende fortschreiben (Ereignisse nach Bild)
function x32Frame(){if(X32.pend){const p=X32.pend;X32.pend=null;p.e.x32x=0;
    if(!x32Start(p.e,p.slot)&&!p.e.dead){X32.allow=1;try{gzRun(p.e.rz,()=>{p.e.hp=0;killEnemy(p.e,'fall',1);});}finally{X32.allow=0;}}}
  const r=X32.run;if(!r)return;
  if(!rsAct()||ev.ph==='win'||ev.ph==='in'||P.hp<=0||state!=='PLAY'){x32End(r);return;}
  if(r.hero){if(!P.mv||P.mv.k!==r.ex.k){x32End(r);return;}r.t=P.mv.t;}else{r.t++;if(r.t>=r.T){x32End(r);return;}}
  const EV=r.ex.ev;while(r.ei<EV.length&&EV[r.ei][0]<=r.t){const q=EV[r.ei++];try{q[1](r);}catch(err){console.warn('X32 Exekution',r.ex.n,err);}}}
{const _rh=rsHero;rsHero=function(){_rh.apply(this,arguments);try{x32Frame();}catch(err){console.warn('X32',err);const r=X32.run;if(r){X32.run=null;r.e.x32x=0;}}};}
// Opfer vor den Helden stellen (nach der Bullen-Logik)
function x32Place(r){const e=r.e;if(e.dead||r.killed)return;const cp=r.cp||x32CopPose(r);
  if(r.hero){const d=(cp.d||30)+r.dd,tx=P.x+Math.cos(RS.yaw)*d,tz=RS.hz-Math.sin(RS.yaw)*d,k=r.t<7?.32:1;e.x+=(tx-e.x)*k;e.rz+=(tz-e.rz)*k;e.yaw=RS.yaw+Math.PI+(cp.sp||0);}
  else{e.yaw=r.yaw+(cp.sp||0);}
  if(RS.box&&e.rz<RS.box.z1+6&&e.x>RS.box.x0&&e.x<RS.box.x1)e.rz=RS.box.z1+6;
  const fl=r.t<9?Math.pow(1-r.t/9,1.5):0;e.ry=Math.max(0,cp.ry||0)+r.ry0*fl;e.aRot=r.rot0*fl;e.y=GROUND-e.ry;e.air=0;e.kb=0;e.kbz=0;e.hurt=0;e.st='walk';}
{const _rc=rsCops;rsCops=function(){const a=_rc.apply(this,arguments);const r=X32.run;if(r&&!r.killed)try{x32Place(r);}catch(err){}return a;};}
// Schutz: das Opfer stirbt nur durch die Exekution, der Held ist währenddessen unverwundbar und gesperrt
{const _de=damageEnemy;damageEnemy=function(e){if(e&&e.x32x&&!X32.allow)return;return _de.apply(this,arguments);};}
{const _hp=hurtPlayer;hurtPlayer=function(){if(x32Busy())return;return _hp.apply(this,arguments);};}
{const f=rsJump;rsJump=function(){if(x32Busy())return;return f.apply(this,arguments);};}
{const f=rsDash;rsDash=function(){if(x32Busy())return;return f.apply(this,arguments);};}
{const f=rsMelee;rsMelee=function(){if(x32Busy())return;return f.apply(this,arguments);};}
{const f=rsFire;rsFire=function(){if(x32Busy())return;return f.apply(this,arguments);};}
{const f=dmcTaunt;dmcTaunt=function(){if(x32Busy())return;return f.apply(this,arguments);};}
{const f=triggerSuper;triggerSuper=function(){if(x32Busy())return;return f.apply(this,arguments);};}
// Auslöser: tödlicher Treffer eines Nahkampf-Angriffs (Kombo), Andis tödliche Kopfnuss, Schüsse aus Kombo-Angriffen, Geos Affenfaust
{const _h=rsMvHit;rsMvHit=function(mv){const p=X32.hit;X32.hit=mv;try{return _h.apply(this,arguments);}finally{X32.hit=p;}};}
{const _bk=mvButtKill;mvButtKill=function(e,dir,rs){const mv=X32.hit;if(rs&&mv&&!X32.allow&&x32Can(e)){const sl=x32Slot(mv);if(X32_EX[hero]&&X32_EX[hero][sl]){x32Pend(e,sl);return;}}return _bk.apply(this,arguments);};}
{const _ks=k27Shot;k27Shot=function(mv,t){const g=mv&&mv.m&&mv.m.gun;
  if(g&&x32On()&&mvHeroOK()&&mv.br&&!mv.rush){let o=null;if(g.k==='pi'){const L=k27Around(260);o=L.length?L[K27.piN%L.length]:null;}else o=k27Front(g.k==='lz'?420:190);
    if(o&&x32Can(o)&&Math.hypot(o.x-P.x,o.rz-RS.hz)<150){const dmg=(g.k==='sg'?55:(g.dmg||(g.k==='lz'?12:14)))*dmgMul()*1.1,sl=x32Slot(mv);if(o.hp<=dmg&&X32_EX[hero]&&X32_EX[hero][sl]){if(!mv.hit){mv.hit=true;mv.hitT=T;}x32Pend(o,sl);return;}}}
  return _ks.apply(this,arguments);};}
{const _ke=killEnemy;killEnemy=function(e,how,dir){
  if(!e||e.dead||X32.allow)return _ke.apply(this,arguments);
  if(e.x32x){e.hp=Math.max(1,e.hp);return;}
  if(x32On()&&e.rs&&!e.roof&&X32_TYPES[e.type]){const mv=X32.hit;
    if(mv&&mvHeroOK()&&P.mv===mv){const sl=x32Slot(mv);
      if(sl==='air'||sl==='plunge'){const r=_ke.call(this,e,'fall',dir);try{x32Burst(e,sl);}catch(err){}return r;}
      if(x32Can(e)&&X32_EX[hero]&&X32_EX[hero][sl]){x32Pend(e,sl);return;}}
    else if(!mv&&hero==='gio'&&DMC.src==='melee'&&DMC.srcT===T&&x32Can(e)){x32Pend(e,'geo');return;}}
  const melee=x32On()&&e.rs&&(!!X32.hit||((DMC.src==='melee'||DMC.src==='mv')&&DMC.srcT===T));
  const r=_ke.apply(this,arguments);if(melee&&e.dead&&!e.gone)try{x32DeathGore(e,how,dir);}catch(err){}return r;};}
// ---------- Exekutions-Kamera (von der Seite, Held und Opfer im Bild) ----------
const _x32E=T3?new T3.Vector3():null,_x32A=T3?new T3.Vector3():null;
{const _cf=rsCamFrame;rsCamFrame=function(){_cf.apply(this,arguments);try{x32CamPost();}catch(e){}};}
function x32CamPost(){const r=X32.run,want=r&&r.cam&&state==='PLAY'?1:0,now=performance.now(),dt=X32.cT?Math.min(4,(now-X32.cT)/16.667):1;X32.cT=now;
  X32.ck+=(want-X32.ck)*(1-Math.pow(want?.84:.9,dt));if(X32.ck<.003){X32.ck=0;X32.zk=0;return;}
  const e=r?r.e:X32.ce;if(!e||!XCAM.eye)return;if(r)X32.ce=e;
  const fx=P.x+(e.x-P.x)*.5,fz=RS.hz+(e.rz-RS.hz)*.5,fy=Math.max(0,GROUND-P.y)+52;
  let dx=e.x-P.x,dz=e.rz-RS.hz;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;let nx=-dz,nz=dx;
  // Seite der Kamera: möglichst vorn (zur freien Fläche hin), nie im Rig; nur wenn Held und Bulle zum Rig hin stehen, zählt die Vorzugsseite der Hinrichtung
  if(r&&!r.side){r.side=Math.abs(nz)>.3?(nz>0?1:-1):(r.ex.cs||1);X32.sd=r.side;}const sd=r?r.side:X32.sd;nx*=sd;nz*=sd;
  const D=(r&&r.ex.cd)||168;_x32E.set(fx+nx*D,fy+30,fz+nz*D+20);_x32A.set(fx,fy-2,fz);
  const B=RS.box;if(B&&_x32E.z<B.z1+40&&_x32E.x>B.x0-60&&_x32E.x<B.x1+60)_x32E.z=B.z1+40;
  // weicher Schwenk um die beiden herum (nicht geradeaus durch sie hindurch)
  const k=X32.ck*X32.ck*(3-2*X32.ck),E=XCAM.eye,A=XCAM.at,ax=E.x-A.x,az=E.z-A.z,ah=E.y-A.y,bx=_x32E.x-_x32A.x,bz=_x32E.z-_x32A.z,bh=_x32E.y-_x32A.y,a0=Math.atan2(az,ax);
  let da=Math.atan2(bz,bx)-a0;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;const rr=Math.hypot(ax,az)*(1-k)+Math.hypot(bx,bz)*k,an=a0+da*k;
  A.lerp(_x32A,k);E.set(A.x+Math.cos(an)*rr,A.y+ah*(1-k)+bh*k,A.z+Math.sin(an)*rr);X32.cx=E.x;X32.cz=E.z;X32.fx=fx;X32.fz=fz;
  XCAM.fov+=((44-X32.zk*6)-XCAM.fov)*k;XCAM.roll*=1-k*.5;X32.zk*=Math.pow(.95,dt);}
// Bullen, die während der Hinrichtung zwischen Kamera und Opfer stehen, kurz ausblenden
function x32InView(x,z,w){const vx=X32.fx-X32.cx,vz=X32.fz-X32.cz,L=vx*vx+vz*vz||1,t=((x-X32.cx)*vx+(z-X32.cz)*vz)/L;return t>-.12&&t<.92&&Math.abs((x-X32.cx)*vz-(z-X32.cz)*vx)/Math.sqrt(L)<22+36*Math.max(0,t)+(w||0);}
{const _ge=g3Enemy;g3Enemy=function(e){const v=_ge.apply(this,arguments);if(X32.ck>.35&&X32.run&&e.rs&&!e.dead&&e!==X32.run.e){const o=g3E.map.get(e);if(o&&o.grp&&o.used===G3.frame&&x32InView(e.x,e.rz,e.type==='reiter'?46:0))o.grp.visible=false;}return v;};}
// ---------- Anzeige: EXEKUTION! + Name ----------
function x32HUD(){const b=X32.ban;if(!b)return;const age=T-b.T;if(age>130){X32.ban=null;return;}
  const a=Math.max(0,Math.min(1,age/5,(130-age)/22)),sc=1+Math.max(0,1-age/9)*.7,y=isTouch?122:104,j=age<14?(Math.random()-.5)*3:0;
  ctx.save();ctx.globalAlpha=a;ctx.translate(640+j,y);ctx.scale(sc,sc);txt('EXEKUTION!',0,0,21,'#ff1744');ctx.restore();
  ctx.save();ctx.globalAlpha=a*Math.min(1,Math.max(0,(age-4)/8));txt(b.n,640,y+30,11,b.c);ctx.restore();}
{const _r=render;render=function(){const fr=!(typeof PZ26!=='undefined'&&PZ26.on&&PZ26.drawn>=2);_r.apply(this,arguments);if(!fr)return;try{if(state==='PLAY'&&rsAct())x32HUD();}catch(e){}};}
// Beute-Anzeige wartet, bis die Hinrichtung vorbei ist (was schon groß im Bild steht, fliegt sofort in den Beutel)
{const _lf=ls27Frame;ls27Frame=function(){const r=X32.run;if(!r||!r.cam)return _lf.apply(this,arguments);
  for(const o of LS27.act)if(LS27.clk-o.t0<o.hold)o.hold=Math.max(LS27_RISE,LS27.clk-o.t0);
  const q=LS27.q,sh=LS27.shown;LS27.q=[];try{return _lf.apply(this,arguments);}finally{LS27.q=q.concat(LS27.q);if(q.length&&LS27.shown>sh)LS27.shown=sh;}};}
// Trefferzähler macht dem Schriftzug Platz (am Handy steht er ohnehin tiefer)
{const f=m24HUD;m24HUD=function(){if(!isTouch&&rsAct()&&X32.ban&&T-X32.ban.T<130)return;return f.apply(this,arguments);};}
{const f=dmcRing;dmcRing=function(){if(X32.run||X32.ck>.05)return;return f.apply(this,arguments);};}
// ---------- Exekutionen: Daten je Held und Kombo-Stelle ----------
{const S=MV_STAND,PI=Math.PI,H=(k,t,o)=>Object.assign(JSON.parse(JSON.stringify(mvPose(k,t))),o||{}),Y=(p,y)=>Object.assign({},p,{yaw:y}),C=(p,o)=>Object.assign({},CP[p],o||{});
 const pu=(t,c,sz)=>r=>x32Pu(r.e,t,c,sz),sfx=(...a)=>()=>{for(const s of a)try{SFX[s]();}catch(e){}},kill=h=>r=>x32Kill(r,h),cam=(ms,z)=>()=>x32Cam(ms,z);
 const hit=(p,n,teeth)=>r=>{x32Blood(r.e,p,n||14,3.2);if(teeth)x32Teeth(r.e,teeth);hitstop=Math.max(hitstop,4);shakeIt(6);camPunch(.9);SFX.whack('soft');SFX.hit();};
 const pop=(p,big)=>r=>x32Pop(r.e,p||'hd',big);
 const fly=(p,f,u,s,w,fo)=>r=>{x32CutFly(r.e,p,f,u,s,w,fo);};
 // ===== ANDI =====
 {const GRAB={lean:.1,lf:{t:.45,k:.45},lb:{t:-.35,k:.25},af:{u:1.62,e:.5},ab:{u:1.52,e:.6}},BK=(l,h)=>({lean:l,ht:h,lf:{t:.4,k:.38},lb:{t:-.34,k:.26},af:{u:1.68,e:.3},ab:{u:1.58,e:.4}}),
    BT=(l,h,x)=>({lean:l,ht:h,hx:x,lf:{t:.78,k:.75},lb:{t:-.52,k:.12},af:{u:1.5,e:.85},ab:{u:1.4,e:.95}});
  x32Def('andi','kn','bXkn',{n:'KOPFNUSS-HAGEL',T:72,d:33,col:'#28e07a',
    h:[[0,S],[6,GRAB,'o'],[11,BK(-.32,-.55),'o'],[14,BT(.6,.7,3),'i'],[19,BK(-.34,-.55),'o'],[22,BT(.62,.72,3),'i'],[29,BK(-.55,-.8),'o'],[34,BT(.82,.9,4),'i'],[46,BT(.7,.75,3),'s'],[72,S,'s']],
    c:[[0,C('hurt',{d:36})],[8,C('st',{d:33})],[14,C('rock')],[17,C('st')],[22,C('rock')],[25,C('st')],[34,C('arch')],[42,C('flail1')],[50,C('flail2')],[58,C('wob')],[72,C('wob')]],
    ev:[[14,hit('head',16,2)],[15,pu('KOPFNUSS!','#28e07a',8)],[22,hit('head',20,3)],[23,pu('NOCH EINE!','#28e07a',8)],[34,pop('hd',1)],[34,cam(420,1.2)],[35,pu('SCHÄDEL GEKNACKT!','#ff1744',10)],[62,kill('rip')]]});
  const GH={lean:.22,lf:{t:.55,k:.5},lb:{t:-.4,k:.25},af:{u:2.05,e:.35},ab:{u:1.95,e:.45}},PL={lean:-.48,ht:-.3,hx:-2,lf:{t:.25,k:.3},lb:{t:-.55,k:.45},af:{u:3.1,e:.15},ab:{u:3.0,e:.2}},
    HO={lean:-.3,ht:-.35,lf:{t:.3,k:.3},lb:{t:-.45,k:.35},af:{u:2.95,e:.1},ab:{u:2.6,e:.6}},TH={lean:.45,ht:.1,hx:2,lf:{t:.75,k:.6},lb:{t:-.5,k:.2},af:{u:1.35,e:.1},ab:{u:.7,e:.5}};
  x32Def('andi','rg','bXrg',{n:'RÜCKGRAT RAUS',T:80,d:33,col:'#28e07a',
    h:[[0,S],[8,GH,'o'],[18,Object.assign({},GH,{lean:.28,hx:2}),'s'],[24,{lean:-.1,lf:{t:.35,k:.3},lb:{t:-.45,k:.4},af:{u:2.4,e:.5},ab:{u:2.3,e:.6}},'o'],[29,PL,'i'],[48,HO,'s'],[58,{lean:-.45,ht:-.3,lf:{t:.3,k:.3},lb:{t:-.5,k:.4},af:{u:3.5,e:.3},ab:{u:2.6,e:.6}},'o'],[63,TH,'i'],[80,S,'s']],
    c:[[0,C('hurt',{d:36})],[8,C('st',{d:33})],[18,C('arch')],[25,C('arch',{lean:-.65,ht:-.9})],[29,C('st',{lean:.3})],[35,C('kneelL')],[54,C('kneelL')],[80,C('kneelL',{lean:.6})]],
    ev:[[10,r=>{x32Blood(r.e,'hd',10,2);SFX.bone();}],[22,hit('hd',12)],
        [29,r=>{const h=x32Grab(r.e,'hd',11,{spine:1,up:6,ang:0});x32Cut(r.e,'hd');r.hold=h;x32Fo(r.e,'hd',70,9,4);x32Blood(r.e,'hd',40,5);x32Cam(460,1.3);SFX.slash();SFX.splat();SFX.bone();}],
        [31,pu('RÜCKGRAT RAUS!','#ff1744',10)],[63,r=>{if(r.hold){x32Release(r.hold,x32Vel(r.e,3.2,5.5,rnd(-1.2,1.2)),.28,'hd');r.hold=null;}SFX.swing(2);}],[68,kill('rip')]]});
  const GS={lean:.3,lf:{t:.5,k:.45},lb:{t:-.4,k:.25},af:{u:1.75,e:.5},ab:{u:1.65,e:.6}},BR={lean:.05,lf:{t:1.4,k:1.55,f:.2},lb:{t:-.25,k:.3},af:{u:1.8,e:.35},ab:{u:1.7,e:.45}},
    PU={lean:-.5,ht:-.2,lf:{t:1.45,k:.1,f:-.2},lb:{t:-.3,k:.35},af:{u:2.6,e:.2},ab:{u:2.5,e:.3}},TO={lean:-.62,ht:-.45,lf:{t:.4,k:.4},lb:{t:-.45,k:.45},af:{u:3.6,e:.2},ab:{u:3.5,e:.2}};
  x32Def('andi','zr','bXzr',{n:'ZERREISSPROBE',T:74,d:34,col:'#28e07a',
    h:[[0,S],[8,GS,'o'],[16,BR,'o'],[24,PU,'i'],[30,TO,'o'],[46,{lean:-.15,lf:{t:.4,k:.35},lb:{t:-.35,k:.3},af:{u:2.1,e:.6},ab:{u:2,e:.7}},'s'],[74,S,'s']],
    c:[[0,C('hurt',{d:37})],[8,C('st',{d:34})],[16,C('bend',{lean:.5})],[24,C('arch')],[26,C('legs')],[44,C('legs',{lf:{t:.35,k:.7},lb:{t:-.1,k:.6}})],[56,C('kneel')],[74,C('kneel')]],
    ev:[[16,r=>{x32Blood(r.e,'chest',14,2.6);SFX.heavy();}],
        [24,r=>{x32CutFly(r.e,'up',-3.4,6.8,rnd(-.8,.8),.2,74);x32Cam(500,1.3);}],[26,pu('ZERRISSEN!','#ff1744',10)],[58,kill('fall')]]});
  x32Def('andi','pg','bXpg',{n:'PUMPGUN-ZAHNARZT',T:62,d:42,col:'#28e07a',gun:{k:'sg'},
    h:[[0,S],[6,H('bPg',4),'o'],[11,{lean:.32,ht:.1,hx:3,lf:{t:.85,k:.6},lb:{t:-.6,k:.15},af:{u:1.78,e:.08},ab:{u:1.62,e:.42},yaw:-.1,ga:.3},'i'],
       [20,{lean:.28,ht:.08,hx:3,lf:{t:.82,k:.6},lb:{t:-.58,k:.16},af:{u:1.8,e:.06},ab:{u:1.64,e:.4},yaw:-.1,ga:.32},'s'],
       [23,{lean:-.25,ht:-.15,lf:{t:.55,k:.5},lb:{t:-.45,k:.35},af:{u:2.15,e:.15},ab:{u:1.95,e:.45},ga:.6},'i'],[36,{lean:-.1,lf:{t:.45,k:.4},lb:{t:-.4,k:.3},af:{u:1.7,e:.2},ab:{u:1.5,e:.5},ga:.3},'s'],[62,S,'s']],
    c:[[0,C('hurt',{d:44})],[8,C('st',{d:42})],[11,C('arch',{lean:-.35,ht:-.85})],[22,C('arch',{lean:-.38,ht:-.9})],[24,C('flail1',{lean:-.3})],[32,C('flail2')],[40,C('flail1')],[50,C('wob')],[62,C('wob')]],
    ev:[[11,r=>{SFX.clank();x32Teeth(r.e,4);}],
        [22,r=>{const w=x32JW(r.e,'head');gzRun(w.z,()=>{spark(w.x,w.y,24,['#fff2a0','#ffb040','#ffffff'],4.2,.04);smoke(w.x,w.y,6,'#8a8490');g3Light(w.x,w.y,w.z,'#ffc060',3,340,5,'muz');});
           SFX.ashot();SFX.heavy();x32Pop(r.e,'hd',1);x32Cam(480,1.4);}],[24,pu('AUFMACHEN, BITTE!','#ff1744',10)],[54,kill('rip')]]});
  x32Def('andi','hf','bXhf',{n:'KOPF IN DEN RUMPF',T:60,d:38,col:'#28e07a',
    h:[[0,S],[10,H('bHf',6),'o'],[15,H('bHf',11),'i'],[28,H('bHf',16),'s'],[60,S,'s']],
    c:[[0,C('hurt',{d:40})],[12,C('st',{d:38})],[15,C('crunch')],[22,C('kneel')],[44,C('kneelL')],[60,C('kneelL')]],
    ev:[[15,r=>{r.sq=15;x32Blood(r.e,'head',30,4.5);SFX.bone();SFX.heavy();x32Cam(380,1.2);hitstop=Math.max(hitstop,5);}],
        [18,r=>{x32Pop(r.e,'hd');r.sq=0;}],[19,pu('KOPF IN DEN RUMPF!','#ff1744',10)],[48,kill('rip')]]});}
 // ===== JESS =====
 {const ST={lean:.42,ht:.1,hx:4,lf:{t:.92,k:.55},lb:{t:-.72,k:.12},af:{u:1.86,e:.02},ab:{u:-.5,e:.3},dg:.1,yaw:-.2},ST2=Object.assign({},ST,{hx:5.6,lean:.48});
  x32Def('jess','ma','dXma',{n:'MAUL GESTOPFT',T:68,d:38,col:'#ff4aa8',
    h:[[0,S],[6,H('dP',3),'o'],[10,ST,'i'],[14,ST2,'s'],[18,ST,'s'],[22,ST2,'s'],[26,ST,'s'],[30,ST2,'s'],[34,ST,'s'],[42,{lean:.1,lf:{t:.6,k:.4},lb:{t:-.45,k:.2},af:{u:1.3,e:.5},ab:{u:.4,e:.6},dg:-.6},'o'],[68,S,'s']],
    c:[[0,C('hurt',{d:40})],[8,C('st',{d:38})],[10,C('arch',{lean:-.3,ht:-.7})],[24,C('arch',{lean:-.35,ht:-.75,af:{u:2.4,e:.3},ab:{u:2.6,e:.3}})],[36,C('arch',{lean:-.4,ht:-.8,af:{u:2.9,e:.2},ab:{u:3.0,e:.2}})],
       [39,C('flail1')],[48,C('flail2')],[58,C('wob')],[68,C('wob')]],
    ev:[[10,r=>{r.inf=[12,37];SFX.slap();SFX.boing();x32Teeth(r.e,3);}],[14,pu('BIS ZUM ANSCHLAG!','#ff4aa8',8)],[20,sfx('balloon')],
        [38,r=>{r.inf=0;const w=x32JW(r.e,'head');gzRun(w.z,()=>spark(w.x,w.y,26,['#ff9ad8','#ffffff','#9ae0ff','#fff200'],5));x32Pop(r.e,'hd',1);SFX.pop();x32Cam(440,1.2);}],
        [39,pu('PLOPP!','#ff9ad8',11)],[60,kill('rip')]]});
  const PI_={lean:.5,ht:.1,hx:4,lf:{t:.95,k:.6},lb:{t:-.62,k:.15},af:{u:.5,e:1.3},ab:{u:1.42,e:.05},dg:-.8};
  x32Def('jess','hz','dXhz',{n:'HERZ RAUS',T:80,d:31,col:'#ff4aa8',cs:-1,
    h:[[0,S],[5,{lean:.15,lf:{t:.5,k:.5},lb:{t:-.4,k:.3},af:{u:.8,e:1.2},ab:{u:.4,e:1.9},dg:-.6},'o'],[9,PI_,'i'],[16,Object.assign({},PI_,{ab:{u:1.38,e:.1}}),'s'],
       [23,{lean:-.25,ht:-.2,lf:{t:.4,k:.35},lb:{t:-.5,k:.4},af:{u:.6,e:1.1},ab:{u:2.85,e:.25},dg:-.6},'i'],[46,{lean:-.18,ht:-.25,lf:{t:.4,k:.35},lb:{t:-.45,k:.35},af:{u:.7,e:1.1},ab:{u:2.75,e:.4},dg:-.5},'s'],
       [52,{lean:-.2,lf:{t:.4,k:.35},lb:{t:-.45,k:.35},af:{u:.7,e:1.1},ab:{u:2.9,e:.6},dg:-.5},'s'],[58,{lean:.35,hx:2,lf:{t:.7,k:.5},lb:{t:-.5,k:.2},af:{u:.6,e:1.1},ab:{u:1.25,e:.1},dg:-.5},'i'],[80,S,'s']],
    c:[[0,C('hurt',{d:33})],[7,C('st',{d:31})],[9,C('bend',{lean:.45,ht:.1})],[16,C('bend',{lean:.5})],[23,C('arch',{lean:-.3})],[30,C('kneel')],[54,C('kneelL')],[80,C('kneelL',{lean:.6})]],
    ev:[[9,r=>{x32Blood(r.e,'chest',20,3);SFX.blow();SFX.heavy();hitstop=Math.max(hitstop,5);shakeIt(7);}],
        [23,r=>{const h=x32Hold(x32Heart(),null,14,0,'part');h.beat=1;r.hold=h;x32Blood(r.e,'chest',50,5);x32Fo(r.e,'chest',46,0,4);x32Cam(460,1.3);SFX.splat();SFX.slash();}],
        [25,pu('HERZ RAUS!','#ff1744',10)],[50,r=>{if(r.hold){r.hold.sq=.6;r.hold.beat=0;r.hold.inner.scale.setScalar(.65);const ho=g3E.map.get(P);if(ho){ho.bones[14].getWorldPosition(_x32v);gzRun(_x32v.z,()=>{bleed(_x32v.x,GROUND-_x32v.y,30,4);chunks(_x32v.x,GROUND-_x32v.y,10,3);});}SFX.splat();}}],
        [52,pu('GEQUETSCHT!','#ff4aa8',8)],[58,r=>{if(r.hold){x32Release(r.hold,x32Vel(r.e,3.6,4.2,rnd(-1,1)),.3,'heart');r.hold=null;}}],[64,kill('fall')]]});
  const AIM=(y,u,v,ga,gb,o)=>Object.assign({lean:.05,lf:{t:.5,k:.4},lb:{t:-.45,k:.35},af:{u,e:.05},ab:{u:v,e:.1},yaw:y,ga,gb},o||{});
  const shot=(p,mode)=>r=>{SFX.pistol();const w=x32JW(r.e,p==='kn'?'kF':p==='hd'?'head':p);gzRun(w.z,()=>spark(w.x,w.y,8,['#ffd0ec','#ff4aa8','#ffffff'],2.6));
    if(mode==='cut')x32CutFly(r.e,p,rnd(2.4,3.4),rnd(3.5,5.5),p==='aF'?2:-2);else if(mode==='kn'){x32Blood(r.e,'kF',18,3);x32Blood(r.e,'kB',18,3);SFX.bone();}else if(mode==='pop'){x32Pop(r.e,'hd',1);x32Cam(460,1.3);}};
  x32Def('jess','gk','dXgk',{n:'GUN-KATA-HINRICHTUNG',T:84,d:44,col:'#ff4aa8',gun:{k:'pi'},
    h:[[0,S],[6,AIM(0,1.62,1.5,0,0),'o'],[12,AIM(0,1.8,1.5,.15,0),'i'],[18,AIM(PI,1.6,1.62,0,0),'o'],[24,AIM(2*PI,1.5,1.82,0,.15),'i'],[30,AIM(2*PI,1.1,1.0,-.25,-.25,{lean:.3}),'o'],[32,AIM(2*PI,1.2,1.05,-.2,-.2,{lean:.3}),'i'],
       [36,AIM(2*PI,1.15,1.0,-.25,-.25,{lean:.3}),'i'],[46,AIM(3*PI,1.6,1.55,0,0),'o'],[52,AIM(4*PI,1.62,1.58,.05,.05),'s'],[54,AIM(4*PI,1.85,1.72,.2,.2,{lean:-.1}),'i'],
       [66,{lean:-.05,lf:{t:.4,k:.35},lb:{t:-.4,k:.3},af:{u:2.9,e:.4},ab:{u:.8,e:.6},yaw:4*PI,ga:1.4,gb:0},'s'],[84,Y(S,4*PI),'s']],
    c:[[0,C('hurt',{d:46})],[8,C('st',{d:44})],[12,C('st',{sp:.45,lean:-.2})],[18,C('st',{sp:.1})],[24,C('st',{sp:-.45,lean:-.2})],[30,C('st',{sp:0})],[33,C('kneelUp')],[46,C('kneelUp',{ht:-.5})],
       [54,C('kneel',{lean:-.2})],[66,C('kneelL')],[84,C('kneelL')]],
    ev:[[12,shot('aF','cut')],[24,shot('aB','cut')],[32,shot('kn','kn')],[33,pu('KNIESCHUSS!','#ff4aa8',8)],[36,sfx('pistol')],[54,shot('hd','pop')],[55,pu('PENG. AUS.','#ff1744',10)],[74,kill('rip')]]});
  x32Def('jess','ab','dXab',{n:'ABSATZ-KICK',T:76,d:40,col:'#ff4aa8',
    h:[[0,S],[6,{lean:-.15,lf:{t:.95,k:1.5},lb:{t:-.25,k:.3},af:{u:1.4,e:1.2},ab:{u:1.2,e:1.3}},'o'],[10,{lean:-.3,lf:{t:1.0,k:.1,f:-.3},lb:{t:-.25,k:.25},af:{u:1.7,e:1.0},ab:{u:.4,e:.8}},'i'],
       [18,S,'s'],[27,{lean:-.4,ht:.1,lf:{t:2.85,k:.05,f:-.3},lb:{t:-.2,k:.25},af:{u:1.9,e:.6},ab:{u:.6,e:.7}},'o'],[34,{lean:.25,ht:.2,hx:2,lf:{t:1.2,k:.1,f:.5},lb:{t:-.3,k:.3},af:{u:1.2,e:.8},ab:{u:.4,e:.8}},'i'],
       [44,{lean:.2,lf:{t:1.0,k:.15,f:.5},lb:{t:-.3,k:.3},af:{u:1.1,e:.8},ab:{u:.4,e:.8}},'s'],[76,S,'s']],
    c:[[0,C('hurt',{d:42})],[8,C('st',{d:40})],[10,C('knee')],[16,C('kneel',{d:36})],[30,C('kneelUp')],[34,C('kneel',{lean:.3})],[52,C('kneelL')],[76,C('kneelL')]],
    ev:[[10,r=>{x32Blood(r.e,'kF',22,3);SFX.bone();SFX.heavy();hitstop=Math.max(hitstop,5);shakeIt(7);}],[11,pu('KNACK!','#ff4aa8',9)],
        [34,r=>{r.sq=34;x32Blood(r.e,'head',24,4);SFX.bone();x32Cam(420,1.3);}],[36,r=>{x32Pop(r.e,'hd',1);r.sq=0;const w=x32JW(r.e,'up');gzRun(w.z,()=>floorSplat(w.x,ri(20,30)));}],
        [37,pu('STILETTO-STEMPEL!','#ff1744',10)],[64,kill('rip')]]});
  x32Def('jess','gu','dXgu',{n:'DILDO-GUILLOTINE',T:70,d:42,col:'#ff4aa8',
    h:[[0,S],[6,H('d2',4),'o'],[12,H('d2',8),'i'],[16,H('d2',12),'s'],[26,H('d2',17),'o'],[70,Y(S,2*PI),'s']],
    c:[[0,C('hurt',{d:44})],[10,C('st',{d:42})],[13,C('st',{sp:-.2})],[20,C('flail1')],[28,C('flail2')],[36,C('flail1')],[46,C('wob')],[58,C('wob',{lean:-.4})],[70,C('wob',{lean:-.45})]],
    ev:[[13,r=>{x32CutFly(r.e,'hd',2.2,8.5,-3.6,.38,70);x32Cam(480,1.3);SFX.bone();}],[15,pu('KOPF AB!','#ff1744',11)],[60,kill('rip')]]});}
 // ===== DIMITRI =====
 {x32Def('dimitri','kk','kXkk',{n:'KNIE-KNACKER',T:72,d:42,col:'#00e5ff',
    h:[[0,S],[5,H('k1',3),'o'],[9,{lean:-.3,ht:.1,lf:{t:.95,k:.05,f:-.25},lb:{t:-.2,k:.25},af:{u:1.6,e:2.2},ab:{u:.6,e:1.1}},'i'],[16,H('k1',11),'o'],[24,S,'s'],
       [30,H('k2',4),'o'],[36,H('k2',10),'i'],[44,H('k2',14),'o'],[72,S,'s']],
    c:[[0,C('hurt',{d:44})],[7,C('st',{d:42})],[9,C('knee')],[15,C('kneel',{d:38})],[30,C('kneelUp')],[36,C('kneelUp',{sp:-.3})],[50,C('kneel')],[72,C('kneelL')]],
    ev:[[9,r=>{x32Blood(r.e,'kF',22,3);SFX.bone();SFX.heavy();hitstop=Math.max(hitstop,5);shakeIt(7);}],[10,pu('KNACK!','#00e5ff',9)],
        [36,r=>{x32CutFly(r.e,'hd',3.4,7.5,-1.4,.42,64);x32Cam(460,1.3);SFX.bone();}],[38,pu('KOPF-KICK!','#ff1744',10)],[62,kill('rip')]]});
  const K3=(t,y)=>H('k3',t,{yaw:y});
  x32Def('dimitri','ts','kXts',{n:'TORNADO-SÄGE',T:80,d:42,col:'#00e5ff',
    h:[[0,S],[6,K3(4,-.8),'o'],[12,K3(10,2.5),'i'],[18,K3(16,2*PI),'s'],[24,K3(10,2*PI+2.5),'i'],[30,K3(16,4*PI),'s'],
       [36,{lean:-.3,ht:.2,lf:{t:1.15,k:.06,f:-.3},lb:{t:.4,k:1.55},af:{u:2.5,e:.6},ab:{u:.4,e:.5},yaw:6*PI},'i'],[42,K3(16,8*PI),'i'],[54,K3(27,8*PI),'o'],[80,Y(S,8*PI),'s']],
    c:[[0,C('hurt',{d:44})],[10,C('st',{d:42})],[18,C('st',{sp:.4,lean:-.15})],[24,C('st',{sp:.1})],[30,C('st',{sp:-.4,lean:-.15})],[36,C('legs',{lf:{t:.6,k:.3},lb:{t:-.1,k:.6},lean:-.3,sp:-.2})],
       [42,C('legs',{lean:-.45,lb:{t:-.05,k:.9}})],[56,C('kneel')],[80,C('kneelL')]],
    ev:[[18,fly('aF',2.6,4.6,2.4,.3,40)],[19,pu('ARM!','#00e5ff',8)],[30,fly('aB',2.6,4.6,-2.4,.3,40)],[31,pu('NOCH EIN ARM!','#00e5ff',8)],[36,fly('lF',2,3.6,1.6,.25,40)],[37,pu('BEIN!','#00e5ff',8)],
        [42,r=>{x32CutFly(r.e,'hd',2.6,7.5,2,.4,62);x32Cam(500,1.4);}],[43,pu('UND KOPF!','#ff1744',11)],[64,kill('fall')]]});
  const LZ=y=>({lean:-.2,ht:.05,lf:{t:.5,k:.4},lb:{t:-.4,k:.3},af:{u:1.58,e:.02},ab:{u:.6,e:1.0},yaw:y,ga:0});
  const beam=r=>{const w=x32JW(r.e,'up'),ho=g3E.map.get(P);let mx=P.x,mh=60,mz=RS.hz;if(ho&&ho.bones){ho.bones[11].getWorldPosition(_x32v);mx=_x32v.x;mh=_x32v.y;mz=_x32v.z;}
    const n=14;gzRun(w.z,()=>{for(let i=0;i<=n;i++){const k=i/n;parts.push({x:mx+(w.x-mx)*k,y:GROUND-(mh+(GROUND-w.y-mh)*k),vx:0,vy:0,g:0,life:5,max:5,c:i%2?'#ff40d0':'#ffffff',s:2.4,gl:1,_z:mz+(w.z-mz)*k,_rs:1});}
      spark(w.x,w.y,8,['#ff40d0','#ffffff'],2.2);});g3Light(w.x,w.y,w.z,'#ff40d0',2.2,260,3,'muz');if(r.t%4===0)SFX.laser();};
  x32Def('dimitri','lz','kXlz',{n:'LASER-SCHNITT',T:66,d:48,col:'#00e5ff',gun:{k:'lz'},
    h:[[0,S],[6,H('kLz',4),'o'],[10,H('kLz',8),'i'],[16,LZ(-.35),'o'],[30,LZ(.35),'s'],[40,LZ(.1),'s'],[66,S,'s']],
    c:[[0,C('hurt',{d:50})],[8,C('st',{d:48})],[10,C('bend',{lean:.55})],[18,C('st')],[29,C('legs')],[46,C('legs',{lf:{t:.4,k:.8},lb:{t:-.1,k:.7}})],[56,C('kneel')],[66,C('kneel')]],
    ev:[[10,r=>{x32Blood(r.e,'chest',14,2.6);SFX.whack('soft');SFX.heavy();}],[18,beam],[20,beam],[22,beam],[24,beam],[26,beam],[28,beam],
        [29,r=>{x32CutFly(r.e,'up',.6,2.2,-1.4,.07,70);x32Cam(520,1.3);SFX.laser();}],[30,pu('LASER-SCHNITT!','#ff40d0',10)],[58,kill('fall')]]});
  x32Def('dimitri','fk','kXfk',{n:'FLUG-KNIE',T:58,d:30,col:'#00e5ff',
    h:[[0,S],[6,{lean:.3,lf:{t:.55,k:.5},lb:{t:-.4,k:.3},af:{u:1.95,e:.6},ab:{u:1.85,e:.7}},'o'],[12,{lean:.42,lf:{t:.6,k:.55},lb:{t:-.4,k:.3},af:{u:1.25,e:.9},ab:{u:1.15,e:1.0}},'o'],
       [16,{lean:.25,ht:.1,lf:{t:1.85,k:2.35},lb:{t:-.3,k:.35},af:{u:1.0,e:1.1},ab:{u:.9,e:1.2}},'i'],[24,{lean:.2,lf:{t:1.7,k:2.2},lb:{t:-.3,k:.35},af:{u:1.1,e:1.0},ab:{u:1.0,e:1.1}},'s'],[34,S,'s'],[58,S,'s']],
    c:[[0,C('hurt',{d:32})],[6,C('st',{d:30})],[12,C('bend',{lean:1.0,ht:.4})],[16,C('bend',{lean:.95})],[22,C('arch')],[32,C('flail1')],[44,C('wob')],[58,C('wob')]],
    ev:[[16,r=>{x32Pop(r.e,'hd',1);x32Cam(440,1.3);SFX.heavy();}],[17,pu('KNIE INS GESICHT!','#ff1744',10)],[50,kill('rip')]]});
  x32Def('dimitri','el','kXel',{n:'KOPF-ELFMETER',T:92,d:42,col:'#00e5ff',
    h:[[0,S],[6,H('k2',4),'o'],[12,H('k2',10),'i'],[18,H('k2',14),'o'],[26,S,'s'],[36,{lean:.05,lf:{t:-.45,k:1.3},lb:{t:-.1,k:.35},af:{u:1.5,e:1.2},ab:{u:1.9,e:1.0}},'o'],
       [44,{lean:-.35,ht:.1,lf:{t:1.65,k:.05,f:-.4},lb:{t:-.15,k:.3},af:{u:1.9,e:1.6},ab:{u:.6,e:1.0}},'i'],[54,{lean:-.25,lf:{t:1.3,k:.6},lb:{t:-.15,k:.3},af:{u:1.7,e:1.4},ab:{u:.7,e:1.0}},'o'],[92,S,'s']],
    c:[[0,C('hurt',{d:44})],[10,C('st',{d:42})],[12,C('st',{sp:-.3})],[20,C('flail1')],[30,C('flail2')],[40,C('wob')],[54,C('wob',{lean:-.4})],[92,C('wob',{lean:-.5})]],
    ev:[[12,r=>{const q=x32Part(r.e,'hd');x32Cut(r.e,'hd');if(q){r.head=x32Fly(q,'hd',x32Vel(r.e,-.8,4.2,0),.25);}x32Fo(r.e,'hd',70,8.5,3);x32Blood(r.e,'hd',30,4);SFX.bone();SFX.slash();shakeIt(7);}],
        [13,pu('KOPF HOCH!','#00e5ff',9)],
        [30,r=>{r.hk=1;}],
        [44,r=>{const G=r.head;r.hk=0;if(G&&X32.gibs.indexOf(G)>=0){const v=x32Vel(r.e,9.5,4.2,rnd(-1,1));G.vx=v[0];G.vy=v[1];G.vz=v[2];G.w=.5;G.onG=0;
             const p=G.outer.position;gzRun(p.z,()=>{bleed(p.x,GROUND-p.y,26,4);ringFx(p.x,GROUND-2,40,'#00e5ff',.3,14);popup('TOR!!!',p.x,GROUND-p.y-30,'#fff200',12);});}
           SFX.whack();SFX.heavy();x32Cam(500,1.4);}],[66,kill('rip')]]});
  // ARM-CHAKU-EXEKUTION: Arme ausreißen (falls noch dran und nicht schon in der Hand), dann mit ihnen den Kopf abschlagen
  x32Def('dimitri','chaku','kXc',{n:'ARM-CHAKU',T:76,d:32,col:'#00e5ff',
    h:[[0,S],[6,{lean:.2,lf:{t:.55,k:.6},lb:{t:-.4,k:.3},af:{u:1.9,e:.9},ab:{u:1.8,e:1.0}},'o'],[11,{lean:.35,ht:.05,hx:3,lf:{t:.75,k:.65},lb:{t:-.5,k:.25},af:{u:1.5,e:.25},ab:{u:1.45,e:.3}},'i'],
       [18,{lean:-.35,ht:-.25,hx:-2,lf:{t:.4,k:.35},lb:{t:-.45,k:.4},af:{u:.2,e:.9},ab:{u:.1,e:1.0},yaw:.2},'i'],[28,{lean:.1,lf:{t:.6,k:.6},lb:{t:-.45,k:.3},af:{u:3.1,e:.2},ab:{u:-.5,e:.25},yaw:-.4},'o'],
       [34,{lean:.15,lf:{t:.6,k:.6},lb:{t:-.45,k:.3},af:{u:1.2,e:.2},ab:{u:1.9,e:.25},yaw:-.4+Math.PI},'i'],[40,{lean:.15,lf:{t:.6,k:.6},lb:{t:-.45,k:.3},af:{u:1.6,e:.2},ab:{u:-1.6,e:.25},yaw:-.4+2*Math.PI},'i'],
       [46,{lean:-.35,ht:-.2,lf:{t:.4,k:.45},lb:{t:-.4,k:.35},af:{u:3.3,e:.2},ab:{u:3.2,e:.25},yaw:2*Math.PI},'o'],[51,{lean:.7,ht:.35,hx:3,lf:{t:.9,k:1.0},lb:{t:-.5,k:.3},af:{u:.95,e:.1},ab:{u:.85,e:.15},yaw:2*Math.PI},'i'],
       [76,Y(S,2*Math.PI),'s']],
    c:[[0,C('hurt',{d:34})],[8,C('st',{d:32})],[11,C('bend',{lean:.35})],[18,C('arch',{lean:-.2})],[22,C('st')],[34,C('st',{sp:.4,lean:-.2})],[40,C('st',{sp:-.3,lean:-.25})],[51,C('kneel')],[60,C('kneelL')],[76,C('kneelL')]],
    ev:[[18,r=>{if(!X32.chaku)x32RipArms(r.e,true);else x32Blood(r.e,'chest',16,3);}],[19,pu('ARME AUSGERISSEN!','#00e5ff',9)],
        [34,r=>{x32Blood(r.e,'head',20,3.5);x32Teeth(r.e,3);SFX.whack();SFX.splat();hitstop=Math.max(hitstop,3);}],[40,r=>{x32Blood(r.e,'head',20,3.5);SFX.whack();SFX.splat();hitstop=Math.max(hitstop,3);}],
        [51,r=>{x32CutFly(r.e,'hd',2.8,7.8,rnd(-1.5,1.5),.4,66);x32Cam(500,1.4);SFX.bone();}],[52,pu('CHAKU-HINRICHTUNG!','#ff1744',10)],[66,kill('rip')]]});}
 // ===== GEO: nur der Bulle (Geo bleibt frei) =====
 x32Def('gio','geo',null,{n:'ABRISSBIRNE',T:46,d:0,col:'#ffb020',
    c:[[0,C('arch')],[4,C('flail1')],[14,C('flail2')],[24,C('flail1')],[34,C('wob')],[46,C('wob',{lean:-.4})]],
    ev:[[1,r=>{x32Pop(r.e,'hd',1);dmcSlow(300,.3);X32.zk=Math.max(X32.zk,.6);}],[2,pu('ABRISSBIRNE!','#ffb020',10)],[40,kill('rip')]]});}
// Kopf-Elfmeter: der fallende Kopf wird vor Dimitris Fuß gelenkt
{const _gt=x32GibTick;x32GibTick=function(G){const r=X32.run;if(r&&r.hk&&r.head===G&&!G.onG){const f=x32Vel(r.e,1,0,0),p=G.outer.position,tx=P.x+f[0]*30,tz=RS.hz+f[2]*30;
  p.x+=(tx-p.x)*.12;p.z+=(tz-p.z)*.12;if(G.vy<-2.5)G.vy=-2.5;if(p.y<40){p.y=40;G.vy=0;}G.vx*=.8;G.vz*=.8;}_gt(G);};}
