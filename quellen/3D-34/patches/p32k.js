// ================= Stand 3D-32 · Teil K: STARTBILD – DIE CREW STEHT GROSS VOR DEM EIGENEN RIG =================
// Vorher: Menü als lange Liste, der Held nur klein in einem Vorschau-Feld, der Start-Knopf ganz unten. Jetzt: alle vier Helden in 3D
// vor dem Soundsystem, Antippen wählt (die Figur tritt vor und zieht die Waffe), Start und Modi ohne Scrollen, Einstellungen im
// eigenen Fenster. Das 3D-Bild füllt im Menü den ganzen Bildschirm; die Kamera wird auf das freie Feld neben den Knöpfen eingemessen.
const M32={on:true,full:null,ord:['andi','jess','dimitri','gio'],figs:{},st:{},t:0,who:null,pt:[0,0],pv:[0,0],x:2010,rig:null,rk:'',fx:null,dy:0,er:0,k:1,cam:{},sc:-1};
const M32C={jess:'#ff2f7a',andi:'#28e07a',dimitri:'#00e5ff',gio:'#ffe600'};
// ---------- Aufbau der Seite ----------
{const st=document.createElement('style');st.id='st32m';st.textContent=`
#stage.m32f{position:fixed!important;inset:0;width:auto!important;height:auto!important;border-radius:0;box-shadow:none}
#menu.m32on{display:block;padding:0 0 calc(18px + env(safe-area-inset-bottom,0px));background:none}
#menu.m32on::before{display:none}
#menu.m32on .mi{margin:0;gap:14px;min-height:100%}
#menu.m32on .sel,#menu.m32on #rot{display:none}
#m32v{position:fixed;inset:0;z-index:-1;pointer-events:none;background:rgba(7,2,20,.86);opacity:0}
.m32{position:relative;display:grid;grid-template-columns:minmax(252px,33%) minmax(0,1fr);gap:0 16px;width:100%;height:100vh;height:100dvh;min-height:326px;text-align:center;
  padding:calc(12px + env(safe-area-inset-top,0px)) calc(16px + env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) calc(20px + env(safe-area-inset-left,0px))}
.m32::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(7,2,20,.9) 0,rgba(7,2,20,.66) 25%,rgba(7,2,20,0) 47%),linear-gradient(0deg,rgba(7,2,20,.82) 0,rgba(7,2,20,0) 24%)}
.m32L{position:relative;display:flex;flex-direction:column;justify-content:center;gap:clamp(6px,1.8vh,16px);min-width:0}
.m32R{position:relative;display:flex;flex-direction:column;min-width:0;gap:clamp(5px,1.1vh,10px)}
.m32 .logoW{align-self:flex-start;margin:0 0 clamp(2px,.8vh,10px)}
.m32 .logo{font-size:min(13.2vh,6.2vw,104px);text-align:left}
.m32 .b3d{font-size:min(7.4vh,3.4vw,54px);right:-1.15em}
.m32 #go{width:100%;font-size:clamp(18px,4.6vh,32px);padding:.42em .6em;line-height:1.15}
.m32 #go2{width:100%;font-size:clamp(10px,1.1vw,13px);padding:.6em 1em}
.m32 .tInfo{margin:0;font-size:clamp(9.5px,1vw,12px);line-height:1.35;color:#d6cbef;text-align:left}
.m32 .modes26{grid-template-columns:repeat(2,minmax(0,1fr));width:100%;gap:clamp(6px,1.2vh,10px)}
.m32 .m26b{padding:clamp(5px,1.1vh,11px) .5em;background:linear-gradient(180deg,rgba(28,12,54,.78),rgba(10,4,26,.82))}
.m32 .m26b b{font-size:clamp(15px,2.9vh,22px)}.m32 .m26b small{font-size:clamp(8.5px,1.35vh,11px)}
.m32b{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:clamp(6px,1.2vh,10px)}
.m32b .tb{margin:0;width:100%;min-width:0;display:flex;align-items:center;justify-content:center;font-size:clamp(10px,1.45vh,13px);padding:.7em .7em;min-height:34px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:rgba(14,6,32,.8)}
.m32b #bGd32{margin:0;padding:.7em .7em;font-size:clamp(10px,1.45vh,13px)}.m32b #mFull span{display:none}.m32b #mFull{padding:.5em .8em}
.m32z{flex:1 1 auto;min-height:0;cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent}
.m32n{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(5px,.8vw,12px)}
.m32h{--hc:#fff;font-family:var(--fd);font-weight:400;font-size:clamp(16px,3.2vh,27px);letter-spacing:.05em;line-height:1;color:#efe8ff;padding:.38em .2em .34em;border-radius:12px;border:1px solid rgba(255,255,255,.16);border-bottom:3px solid var(--hc);background:linear-gradient(180deg,rgba(30,14,58,.55),rgba(10,4,26,.82));cursor:pointer;transition:background .15s,color .15s,transform .15s;text-shadow:0 2px 6px rgba(0,0,0,.8)}
.m32h[aria-pressed="true"]{background:var(--hc);color:#08020f;text-shadow:none;box-shadow:0 0 22px -2px var(--hc);transform:translateY(-2px)}
.m32s{--hc:#fff;display:grid;grid-template-columns:minmax(0,1fr);gap:.45em;padding:.6em .9em .65em;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(180deg,rgba(22,9,44,.8),rgba(8,3,20,.88));text-align:left}
.m32s small{font-family:var(--f);font-size:clamp(9.5px,1.5vh,13px);letter-spacing:.05em;color:var(--hc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.m32s .att{margin:0;grid-template-columns:auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:0 .7em;font-size:clamp(9px,1.35vh,12px);color:#e4dbf8}
.m32s .att u{height:clamp(6px,1vh,9px)}
.m32s p{margin:0;font-family:var(--fm);font-size:clamp(10px,1.4vh,13px);line-height:1.45;color:#cfc3ea}
#menu.m32on .edw{margin-top:8px}#menu.m32on .how{font-size:clamp(10.5px,1vw,13px)}
#m32set{position:fixed;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(5,1,14,.74);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}#m32set[hidden]{display:none}
.m32c{width:min(660px,100%);max-height:100%;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:clamp(5px,1.5vh,13px);padding:clamp(10px,2.4vh,20px) 20px;border-radius:20px;background:linear-gradient(180deg,rgba(26,11,52,.97),rgba(9,3,22,.98));border:1px solid rgba(0,229,255,.5);box-shadow:0 26px 80px rgba(0,0,0,.6)}
.m32c>h2{margin:0;font-family:var(--fd);font-weight:400;font-size:clamp(20px,4.4vh,34px);letter-spacing:.05em;line-height:1;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px}
.m32c label,.m32c .m32l{font-family:var(--fm);font-size:clamp(9.5px,1.5vh,12px);letter-spacing:.06em;color:#b9aadb;text-align:left;margin:0 0 -.15em}
.m32c .langsel,.m32c .q3d,.m32c .msnd{justify-content:flex-start;margin:0;gap:.5em}.m32c .tp26m .lb{width:100%;text-align:left}
.m32c button{min-height:32px}
@media (max-height:460px){.m32 .m26b{padding:5px 4px}.m32 .m26b small{font-size:7.9px;letter-spacing:0}.m32s p{display:none}.m32c{gap:6px}.m32c button{min-height:29px}}
@media (orientation:portrait){.m32{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;gap:8px;padding-left:calc(14px + env(safe-area-inset-left,0px));padding-right:calc(14px + env(safe-area-inset-right,0px));min-height:600px}
  .m32::before{background:linear-gradient(180deg,rgba(7,2,20,.7) 0,rgba(7,2,20,0) 20%),linear-gradient(0deg,rgba(7,2,20,.93) 0,rgba(7,2,20,.8) 33%,rgba(7,2,20,0) 52%)}
  .m32L{display:contents}.m32 .logoW{order:0;align-self:auto;justify-self:center}.m32R{order:1}.m32g{order:2}.m32 .logo{font-size:min(8.6vh,17vw);text-align:center}.m32 .b3d{font-size:min(4.6vh,8.4vw);right:-.9em}
  .m32 .tInfo{text-align:center}.m32s .att{grid-template-columns:auto minmax(0,1fr) auto minmax(0,1fr);gap:.3em .7em}.m32s p{display:none}.m32h{font-size:clamp(15px,2.6vh,24px)}}
.m32g{position:relative;display:flex;flex-direction:column;gap:inherit;min-width:0}
@media (orientation:portrait){.m32g{gap:8px}}
`;document.head.appendChild(st);}
{const mi=document.querySelector('#menu .mi'),mk=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;if(p)p.appendChild(e);return e;};
if(mi&&!$('m32')){const S=mk('section','m32');S.id='m32';mi.insertBefore(S,mi.firstChild);const v=mk('div');v.id='m32v';$('menu').insertBefore(v,mi);
  const L=mk('div','m32L',S),R=mk('div','m32R',S);L.appendChild(document.querySelector('#menu .logoW'));const g=mk('div','m32g',L);
  for(const id of['go','go2','tourInfo','mSchakal','schInfo','modes26']){const e=$(id);if(e)g.appendChild(e);}
  const B=mk('div','m32b',g),gb=$('bGd32');if(gb)B.appendChild(gb);const sb=mk('button','tb',B);sb.type='button';sb.id='bSet32';sb.addEventListener('click',()=>m32Set(true));const fb=$('mFull');if(fb)B.appendChild(fb);
  const z=mk('div','m32z',R);z.id='m32z';const n=mk('div','m32n',R);n.setAttribute('role','group');
  for(const h of M32.ord){const b=mk('button','m32h',n);b.type='button';b.dataset.h=h;b.textContent=HERO[h].name;b.style.setProperty('--hc',M32C[h]);b.addEventListener('click',()=>m32Pick(h));}
  const s=mk('div','m32s',R);s.innerHTML='<small></small><i class="att" data-h="jess"></i><p></p>';
  // Einstellungen: Sprache, Schwierigkeit, Grafik, Ton, Touch-Knöpfe im eigenen Fenster
  const D=mk('div');D.id='m32set';D.hidden=true;D.setAttribute('role','dialog');D.setAttribute('aria-modal','true');$('menu').appendChild(D);const C=mk('div','m32c',D),h=mk('h2','',C);mk('span','',h);const x=mk('button','tb',h);x.type='button';x.textContent='✕';x.addEventListener('click',()=>m32Set(false));
  D.addEventListener('click',e=>{if(e.target===D)m32Set(false);});
  for(const[lab,sel]of[['SPRACHE','#langsel'],['SCHWIERIGKEIT','#diffsel'],['GRAFIK','#q3d'],['TON & GELÄNDE','#menu .msnd:not(.tp26m)'],['','#tp26m']]){const e=document.querySelector(sel);if(!e)continue;if(lab){const l=mk('div','m32l',C);l.dataset.t=lab;}C.appendChild(e);}
  // Antippen und Zeigen in der 3D-Fläche
  z.addEventListener('click',e=>{const h=m32At(e.clientX,e.clientY);if(!h)return;if(h===hero&&M32.who===h&&performance.now()-(M32.ms||0)>550)gd32Open(h);else m32Pick(h);});
  $('menu').addEventListener('pointermove',e=>{M32.pt[0]=e.clientX/innerWidth*2-1;M32.pt[1]=e.clientY/innerHeight*2-1;},{passive:true});}}
{const _gl=gd32Lab;gd32Lab=function(){const b=$('bGd32');if(b&&m32Ok())b.textContent=tr('GARDEROBE');else return _gl.apply(this,arguments);};}
function m32Ok(){return M32.on&&!!$('m32')&&G3.ok&&typeof C32!=='undefined'&&C32.on&&!M32.er;}
function m32Text(){const S=$('m32');if(!S)return;$('menu').classList.toggle('m32on',m32Ok());S.hidden=false;
  for(const b of S.querySelectorAll('.m32h'))b.setAttribute('aria-pressed',String(b.dataset.h===hero));const s=S.querySelector('.m32s');s.style.setProperty('--hc',M32C[hero]);s.querySelector('small').textContent=tr(HERO[hero].tag)+' · '+tr(HERO[hero].weapon);
  s.querySelector('p').textContent=tr(HERO[hero].desc);const a=s.querySelector('.att');if(a.dataset.h!==hero){a.dataset.h=hero;renderAtt();}$('bSet32').textContent=tr('EINSTELLUNGEN');const fb=$('mFull');if(fb)fb.setAttribute('aria-label',tr('VOLLBILD'));$('m32z').setAttribute('aria-hidden','true');
  const D=$('m32set');D.querySelector('h2 span').textContent=tr('EINSTELLUNGEN');D.querySelector('h2 .tb').setAttribute('aria-label',tr('ZURÜCK'));for(const l of D.querySelectorAll('.m32l'))l.textContent=tr(l.dataset.t);}
function m32Set(on){const D=$('m32set');if(!D)return;D.hidden=!on;if(on)m32Text();if(typeof GPD!=='undefined'&&GPD.seen)setTimeout(()=>{const b=on?D.querySelector('.m32c button'):$('bSet32');if(b)gpFocus(b);},20);}
function m32Pick(h){if(!HERO[h])return;hero=h;document.querySelectorAll('.card').forEach(k=>k.setAttribute('aria-pressed',String(k.dataset.h===h)));const p=$('pvT');if(p)p.textContent=tr(HERO[h].desc);const q=M32.st[h];if(q)q.sel=M32.t;M32.who=h;M32.ms=performance.now();try{SFX.click?SFX.click():SFX.good();}catch(e){}m32Text();}
function m32At(cx,cy){let best=null,bd=1e9;for(const h of M32.ord){const o=M32.figs[h];if(!o)continue;const st=$('g3d').getBoundingClientRect();_c32v.set(o.grp.position.x,GROUND?44:44,o.grp.position.z).project(G3.cam);const x=st.left+(_c32v.x+1)/2*st.width,d=Math.abs(x-cx)-(h===hero?6:0);if(d<bd){bd=d;best=h;}}return bd<90*M32.k?best:null;}
{const _mt=menuTexts;menuTexts=function(){const r=_mt.apply(this,arguments);try{m32Text();}catch(e){}return r;};}
// ---------- Bühne füllt im Menü den ganzen Bildschirm ----------
{const _fit=fit;fit=function(){_fit.apply(this,arguments);const st=$('stage');st.classList.toggle('m32f',state==='MENU'&&m32Ok());if(G3.ok)g3Size();};window.addEventListener('resize',()=>fit());}
{const _rd=render;render=function(){const f=state==='MENU'&&m32Ok();if(f!==M32.full){M32.full=f;fit();if(state==='MENU')try{m32Text();}catch(e){}if(!f)m32Hide();}return _rd.apply(this,arguments);};}
{const _dp=drawPreview;drawPreview=function(){if(m32Ok())return;return _dp.apply(this,arguments);};}
// ---------- Figuren ----------
function m32Fig(h){let o=M32.figs[h];if(!o){o=fig3New(DES[h],h,{face:1});o.mesh.castShadow=true;M32.figs[h]=o;M32.st[h]=M32.st[h]||{sel:-999,x:M32X[h],z:M32Z[h],v:0,ph:Math.random()*6,pr:null};M32.st[h].pr=null;}return o;}
function m32Hide(){if(g3World.ff)g3World.ff.visible=false;for(const h in M32.figs)G3.scene.remove(M32.figs[h].grp);if(M32.rig)G3.scene.remove(M32.rig);if(M32.fx)G3.scene.remove(M32.fx.g);M32.who=null;}
{const _fr=fit32Refresh;fit32Refresh=function(h){const r=_fr.apply(this,arguments);const o=M32.figs[h];if(o){G3.scene.remove(o.grp);delete M32.figs[h];}return r;};}
// Arm in 3D: Hand an einen Punkt der Figur legen. s=1 rechts, −1 links; T = Ziel, pole = wohin der Ellbogen zeigt; F/N = Finger- und Handflächen-Richtung
const _m32={u:T3&&new T3.Vector3(),p:T3&&new T3.Vector3(),e:T3&&new T3.Vector3(),w:T3&&new T3.Vector3(),a:T3&&new T3.Vector3(),b:T3&&new T3.Vector3(),n:T3&&new T3.Vector3(),x:T3&&new T3.Vector3(),m:T3&&new T3.Matrix4(),q:T3&&new T3.Quaternion(),r:T3&&new T3.Quaternion(),y:T3&&new T3.Vector3(0,1,0)};
function m32Tw(q){return 2*Math.atan2(q.y,q.w);}
function m32Arm(o,s,T,pole,F,N,fist){const b=o.bones,i=s>0?9:12,L1=o.P.uarm,L2=o.P.farm,V=_m32,S=b[i].position;V.u.copy(T).sub(S);let D=V.u.length();V.u.multiplyScalar(1/(D||1));D=Math.max(Math.abs(L1-L2)+.3,Math.min(L1+L2-.12,D));
  const a=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-a*a));V.p.copy(pole).addScaledVector(V.u,-pole.dot(V.u)).normalize();V.e.copy(S).addScaledVector(V.u,a).addScaledVector(V.p,h);V.w.copy(S).addScaledVector(V.u,D);
  V.a.copy(V.e).sub(S).normalize();V.b.copy(V.w).sub(V.e).normalize();V.n.crossVectors(V.a,V.b);if(V.n.length()<.05)V.n.set(0,0,1);V.n.normalize();
  const bas=(q,d,n)=>{const y=V.p.copy(d).negate();V.x.crossVectors(y,n).normalize();n=V.w2.crossVectors(V.x,y);V.m.makeBasis(V.x,y,n);q.setFromRotationMatrix(V.m);};V.w2=V.w2||new T3.Vector3();
  b[i+1].position.copy(V.e);b[i+2].position.copy(V.w);bas(b[i].quaternion,V.a,V.n);bas(b[i+1].quaternion,V.b,V.n);
  // Hand: Finger −Y, Handfläche zum Körper (rechts −Z, links +Z); ohne Vorgabe in Verlängerung des Unterarms
  if(F){const y=V.e.copy(F).normalize().negate(),z=V.n.copy(N).multiplyScalar(-s);z.addScaledVector(y,-z.dot(y)).normalize();V.x.crossVectors(y,z);V.m.makeBasis(V.x,y,z);b[i+2].quaternion.setFromRotationMatrix(V.m);}else b[i+2].quaternion.copy(b[i+1].quaternion);
  // Verdreh-Knochen: Schulter dreht nur zum Teil mit, der untere Unterarm folgt der Hand
  V.q.setFromUnitVectors(V.x.set(0,-1,0),V.a);V.r.copy(V.q).invert().multiply(b[i].quaternion);let t=m32Tw(V.r);if(t>Math.PI)t-=TAU;if(t<-Math.PI)t+=TAU;b[s>0?38:39].quaternion.setFromAxisAngle(V.y,-t*.62);
  V.r.copy(b[i+1].quaternion).invert().multiply(b[i+2].quaternion);t=m32Tw(V.r);if(t>Math.PI)t-=TAU;if(t<-Math.PI)t+=TAU;b[s>0?36:37].quaternion.setFromAxisAngle(V.y,t*.6);}
// Bein seitlich ausstellen (Winkel um die Längsachse), Fuß bleibt flach, Fußspitze dreht um w nach außen
function m32Leg(o,s,a,w){const b=o.bones,i=s>0?3:6,H=b[i].position,c=Math.cos(a),n=Math.sin(a);for(const j of[i+1,i+2]){const p=b[j].position,y=p.y-H.y,z=p.z-H.z;p.y=H.y+y*c-z*n;p.z=H.z+y*n+z*c;}
  _c32q.setFromAxisAngle(_m32.x.set(1,0,0),a);b[i].quaternion.premultiply(_c32q);b[i+1].quaternion.premultiply(_c32q);_c32q.setFromAxisAngle(_m32.x.set(0,1,0),w||0);b[i+2].quaternion.premultiply(_c32q);
  for(const j of[i,i+1]){_c32q.setFromAxisAngle(_m32.x.set(0,1,0),(w||0)*.55);b[j].quaternion.multiply(_c32q);}}
const m32V=(x,y,z)=>new T3.Vector3(x,y,z);
// Haltungen: Jess Hände in den Hüften, Andi verschränkte Arme, Dimitri Hand am Kopfhörer, Geo Hände in der Bauchtasche
function m32Stance(o,h,t,g){const b=o.bones,H=b[1].position,K=b[2].position,sF=b[9].position,sB=b[12].position,w=Math.sin(t*.021+M32.st[h].ph),br=Math.sin(t*.034+M32.st[h].ph)*.25;
  if(h==='jess'){m32Leg(o,1,-.13,-.30);m32Leg(o,-1,.05,.12);m32Arm(o,1,m32V(H.x+.8,H.y+5.6,H.z+6.6),m32V(-.55,-.1,1),m32V(.75,-.62,-.15),m32V(-.1,0,-1));if(g)m32Arm(o,-1,m32V(K.x+1.5,K.y+11.5+w*.6,-8.2),m32V(-.15,.1,-1),m32V(-.45,.55,.75),m32V(-.1,-.7,.7));else m32Arm(o,-1,m32V(H.x+1.5,H.y-7.5+br,H.z-10.5),m32V(-.6,-.1,-.8),m32V(.12,-1,-.02),m32V(-.1,0,1));M32.st[h].fi=.12;return;}
  if(h==='andi'){m32Leg(o,1,-.10,-.26);m32Leg(o,-1,.10,.26);const y=(sF.y+sB.y)/2-12.6+br*.6;if(g)m32Arm(o,1,m32V(K.x+9.2,K.y-2.6,3.0),m32V(.1,-1,.75),m32V(-.45,.85,-.35),m32V(-.6,-.1,-.75));else m32Arm(o,1,m32V(H.x+10.6,y+.4,-6.6),m32V(-.1,-.75,1),m32V(-.75,.35,-.8),m32V(-.8,-.1,.6));m32Arm(o,-1,m32V(H.x+9.6,y+1.4,6.0),m32V(-.1,-.8,-1),m32V(-.80,.10,.62),m32V(-.7,0,-.7));M32.st[h].fi=.30;return;}
  if(h==='dimitri'){m32Leg(o,1,-.09,-.24);m32Leg(o,-1,.10,.24);if(g)m32Arm(o,1,m32V(sF.x+3.5,sF.y+16.5+beatPulse()*2.4,sF.z+7),m32V(.5,-.2,.8),m32V(.05,1,-.12),m32V(1,0,.1));else m32Arm(o,1,m32V(K.x+6.0,K.y-6.4+br*.4,6.6),m32V(.1,-1,.62),m32V(-.25,.9,-.35),m32V(-.75,.1,-.65));m32Arm(o,-1,m32V(H.x+1.8,H.y-5.5,H.z-8.8),m32V(-.7,-.1,-.7),m32V(.2,-1,.1),m32V(0,0,1));M32.st[h].fi=g?.97:.42;return;}
  m32Leg(o,1,-.11,-.28);m32Leg(o,-1,.09,.22);if(g)m32Arm(o,1,m32V(K.x+6.4,K.y+12.0,5.4),m32V(.1,-.1,1),m32V(-.2,.45,-.85),m32V(-.85,-.4,0));else m32Arm(o,1,m32V(H.x+8.6,H.y+7.5+br*.4,4.2),m32V(-.4,-.3,1),m32V(.25,-.35,-1),m32V(-1,-.1,0));m32Arm(o,-1,m32V(H.x+8.6,H.y+7.3+br*.4,-4.2),m32V(-.4,-.3,-1),m32V(.25,-.35,1),m32V(-1,-.1,0));M32.st[h].fi=.28;}
// Übergänge: jeder Knochen läuft seiner neuen Lage weich nach
function m32Soft(o,q,k){if(!o.c32)return;const n=42;let P=q.pr;if(!P||P.o!==o){P=q.pr={o,p:[],q:[]};for(let i=0;i<n;i++){P.p.push(o.bones[i].position.clone());P.q.push(o.bones[i].quaternion.clone());}return;}
  for(let i=1;i<n;i++){const b=o.bones[i];P.p[i].lerp(b.position,k);P.q[i].slerp(b.quaternion,k);b.position.copy(P.p[i]);b.quaternion.copy(P.q[i]);}}
const M32X={andi:-61,jess:-21,dimitri:19,gio:59},M32Z={andi:-5,jess:3,dimitri:0,gio:-6};
function m32Hero(h,cx){const o=m32Fig(h),q=M32.st[h],s=h===hero,t=M32.t,age=t-q.sel,zt=(s?40:M32Z[h]),dz=zt-q.z;if(o.grp.parent!==G3.scene)G3.scene.add(o.grp);o.grp.visible=true;
  // vortreten / zurücktreten
  if(q.g>0)q.g--;else if(t%260===(h.charCodeAt(0)*37)%260&&Math.random()<.55)q.g=ri(110,180);
  const sp=Math.max(-1.05,Math.min(1.05,dz*.09));q.z+=sp;q.v+=(sp-q.v)*.3;q.x+=(M32X[h]*(s?.93:1)*(M32.nar||1)-q.x)*.08;const mv=Math.min(1,Math.abs(q.v)/.42),bt=beatPulse(),arm=s&&age>34&&age<190;
  let pp={lean:-.015+.012*Math.sin(t*.02+q.ph),ht:-.02+bt*.07*(h==='jess'?.6:1),lf:{t:.10,k:.05,f:0},lb:{t:-.07,k:.03,f:0},af:{u:.05,e:.2},ab:{u:-.02,e:.2}};
  if(mv>.05){const cy=q.wk=(q.wk||0)+q.v*.115,i=Math.floor(cy),w=lerpPose(POSE.walk(((i%8)+8)%8,8),POSE.walk((((i+1)%8)+8)%8,8),cy-i);pp=lerpPose(pp,w,mv);}
  const aim=arm?{th:Math.sin((t-q.sel)*.035)*.10+.02}:null;o.fist=arm||mv>.6?undefined:q.fi;fig3HideItems(o);fig3Pose(o,pp,true,aim);if(arm)g3HeroItems(o,h,{arms:true},aim);else if(mv<.6&&o.c32)m32Stance(o,h,t,q.g>0);
  if((arm||mv>=.6)&&o.c32)for(const i of[36,37,38,39])o.bones[i].quaternion.identity();
  m32Soft(o,q,arm?.30:.16);
  // Kopf und Augen: Blick zur Kamera, folgt leicht dem Zeiger
  q.tn=(q.tn||0)+((arm?(M32X[h]<0?.82:-.82):0)-(q.tn||0))*.12;const yb=(h==='andi'?.26:h==='jess'?.10:h==='dimitri'?-.10:-.26)*(s?.55:1)+q.tn,lx=Math.max(-.55,Math.min(.55,M32.pv[0]*.35-(q.x+M32.x-cx)*.0016)),hd=o.bones[2];_c32q.setFromAxisAngle(_m32.x.set(0,1,0),-yb*.78+lx*.55);hd.quaternion.premultiply(_c32q);if(o.c32){const b=c32Blick(o,G3.cam.position,.34,.62);o.c32.look=[b[0]+lx*.18,b[1]-M32.pv[1]*.05];}
  fig3Expr(o,{mouth:s&&age<150&&age>10?'grin':'closed',eyes:h==='jess'?.08:0,raise:s&&age<60?.4:0});
  o.grp.position.set(M32.x+q.x,0,q.z);o.grp.scale.set(1,1,1);o.grp.rotation.set(0,-Math.PI/2+yb,0);fig3Flash(o,0);fig3Tint(o,0);if(o.c32){c32SetLod(o,G3.q==='niedrig'?1:0);const u=o.mat.userData.u;u.uRimB.value+=((s?2.1:1.35)-u.uRimB.value)*.1;if(u.uRcH){_m32c.set(M32C[h]);u.uRcH.value.set(_m32c.r,_m32c.g,_m32c.b,s?.55:0);}}}
const _m32c=T3?new T3.Color():null;
// ---------- Licht: Kegel und Ring in der Farbe des gewählten Helden ----------
function m32Fx(){if(M32.fx)return M32.fx;const g=new T3.Group(),U={uC:{value:new T3.Color(0xff2f7a)},uA:{value:0},uT:{value:0}};
  const cg=new T3.CylinderGeometry(7,31,170,40,1,true);cg.translate(0,85,0);
  const cm=new T3.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,vertexShader:'varying float vY;varying vec3 vN,vV;void main(){vY=uv.y;vec4 p=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader:'varying float vY;varying vec3 vN,vV;uniform vec3 uC;uniform float uA,uT;void main(){float e=pow(abs(dot(normalize(vN),normalize(vV))),2.2);float h=smoothstep(0.0,.35,vY)*mix(.35,1.0,vY);gl_FragColor=vec4(uC*(e*h*uA*.30),1.0);}'});
  const c=new T3.Mesh(cg,cm);c.frustumCulled=false;c.renderOrder=40;g.add(c);
  const rm=new T3.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,vertexShader:'varying vec2 vU;void main(){vU=uv*2.0-1.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'varying vec2 vU;uniform vec3 uC;uniform float uA,uT;void main(){float r=length(vU);float a=smoothstep(.035,.0,abs(r-.62-uT*.05))*.9+smoothstep(.02,.0,abs(r-.74-uT*.08))*.35+smoothstep(.75,.0,r)*.30;gl_FragColor=vec4(uC*a*uA*(1.0-smoothstep(.86,1.0,r)),1.0);}'});
  const r=new T3.Mesh(new T3.PlaneGeometry(74,74),rm);r.rotation.x=-Math.PI/2;r.position.y=.5;r.renderOrder=39;g.add(r);return M32.fx={g,U,c,r};}
function m32Rig(){let cfg;try{cfg=Object.assign(rig3Cfg(),{bins:RIG_FULL,miss:null});}catch(e){return null;}const k=rig3Key(cfg);if(M32.rk!==k){if(M32.rig){G3.scene.remove(M32.rig);M32.rig.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)o.geometry.dispose();});}M32.rig=rig3Build(cfg);M32.rk=k;M32.rw=new T3.Box3().setFromObject(M32.rig);}return M32.rig;}
// ---------- Bild ----------
function m32Draw(){const T0=++M32.t,st=$('g3d').getBoundingClientRect(),z=$('m32z').getBoundingClientRect(),mn=$('menu'),bp=beatPulse(),X=M32.x;if(!M32.who)M32.who=hero;
  for(let i=0;i<2;i++)M32.pv[i]+=(M32.pt[i]-M32.pv[i])*.05;
  g3SetView(X-420,-60,840,472);g3UpdWorld();g3LightsTick();
  let ff=null;try{ff=kcFrontFill();}catch(e){}if(ff){ff.visible=true;if(ff.userData.tents)ff.userData.tents.visible=false;}
  // Kamera: Gruppe passt in das freie Feld; Brennpunkt verschoben, Horizont in Hüfthöhe
  const land=innerWidth>=innerHeight,gw=land?172:132,k=Math.max(.6,Math.min(z.width/gw,z.height/99)),d=400,tn=st.height/(2*k*d),ey=43-M32.pv[1]*5,ex=M32.pv[0]*22+Math.sin(T0*.006)*9;M32.k=k;
  const c=G3.cam,mid=z.left+z.width/2-st.left,ft=z.bottom-st.top-2*k,s=mid/st.width*2-1,yb=1-ft/st.height*2,asp=st.width/st.height,n=8,hh=n*tn,hw=hh*asp;
  // Punkt (X,0,20) soll auf (mid,ft) liegen
  const dd=d,px=(X-(X+ex))/(dd*tn*asp),py=(0-ey)/(dd*tn),sx=s-px,sy=yb-py;c.position.set(X+ex,ey,20+dd);c.rotation.set(0,0,0);c.updateMatrixWorld();c.projectionMatrix.makePerspective(-hw-hw*sx,hw-hw*sx,hh-hh*sy,-hh-hh*sy,n,c.far);c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  const R=m32Rig();if(R){if(R.parent!==G3.scene)G3.scene.add(R);R.visible=true;const B=M32.rw,sc=1.0;R.scale.setScalar(sc);R.position.set(X-(B.min.x+B.max.x)/2*sc,-2,-92);rig3State(R,bp>.45?'pump':'lit',bp);}
  for(const h of M32.ord)m32Hero(h,X+ex);
  // Licht: Bühne im Takt, warmes Führungslicht auf die Crew
  M32.nar=land?1:.76;const L=[0xff2f7a,0x00e5ff,0xb040ff,0xffb020],b4=Math.floor(beatPos()/2);g3Light(X-88,GROUND-92,-44,L[((b4%4)+4)%4],1.0+bp*1.3,280,4,'m32a');g3Light(X+88,GROUND-92,-44,L[(((b4+1)%4)+4)%4],1.0+bp*1.3,280,4,'m32b');
  const q=M32.st[hero];g3Light(X+(q?q.x:0)-26,GROUND-104,132,0xfff0dc,.55,300,4,'m32k');
  const F=m32Fx();if(F.g.parent!==G3.scene)G3.scene.add(F.g);F.g.position.set(X+(q?q.x:0),0,(q?q.z:0));F.U.uC.value.set(M32C[hero]);F.U.uA.value+=((.75+bp*.35)-F.U.uA.value)*.12;F.U.uT.value=bp;
  const sc=Math.min(1,mn.scrollTop/Math.max(1,innerHeight*.7));if(sc!==M32.sc){M32.sc=sc;$('m32v').style.opacity=(sc*.9).toFixed(3);}
  const f=G3.fx;f.hue=0;f.warp=0;f.red=0;f.chrom=0;f.flash=0;f.sat=1.14;f.bloom=.80+bp*.26;f.vign=.38;g3Render();}
{const _dm=drawMenu3D;drawMenu3D=function(){if((typeof GD32!=='undefined'&&GD32.on)||!m32Ok()){m32Hide();return _dm.apply(this,arguments);}G3.frame++;G3.t+=1/60;g3BuildWorld();if(!G3._menuHid){g3HideGame();G3._menuHid=1;}
  try{m32Draw();}catch(e){M32.er=1;console.error('Startbild',e);m32Hide();fit();m32Text();}};}
// Schärfe: Crew scharf, Wald weich
{const _ds=ppDofState;ppDofState=function(scene,cam){if(PP.useDof&&M32.full&&state==='MENU'&&scene===G3.scene&&!(typeof GD32!=='undefined'&&GD32.on)){const D=PP.dof;D.focus=cam.position.z;D.f0=D.focus+58;D.f1=D.focus+470;D.k=1;return;}return _ds.apply(this,arguments);};}
// ---------- Controller und Tasten ----------
{const _me=gpMenuEls;gpMenuEls=function(){const D=$('m32set');if(D&&!D.hidden&&!(typeof GD32!=='undefined'&&GD32.on)){const L=[];D.querySelectorAll('button').forEach(e=>{if(e.disabled||e.closest('[hidden]'))return;const r=e.getBoundingClientRect();if(r.width>2&&r.height>2)L.push(e);});return L;}return _me.apply(this,arguments);};}
{const _mb=gpMenuBtn;gpMenuBtn=function(i){const D=$('m32set');if(i===1&&D&&!D.hidden){m32Set(false);return;}return _mb.apply(this,arguments);};}
window.addEventListener('keydown',e=>{const D=$('m32set');if(D&&!D.hidden&&(e.key==='Escape'||e.key==='Esc')){e.preventDefault();e.stopImmediatePropagation();m32Set(false);}},true);
{const _sm=showMenu;showMenu=function(){const r=_sm.apply(this,arguments);M32.who=null;for(const h in M32.st)M32.st[h].sel=-999;m32Set(false);try{$('menu').scrollTop=0;m32Text();}catch(e){}return r;};}
// ---------- Nasser Boden: Glanz der Gegenlichter in Pfützen begrenzen (im Rig-Sturm schaut die Kamera genau in die Spiegelung, das ergab grelle Flächen) ----------
{const f=ground22;GR22.spec={value:9};ground22=function(){const m=f.apply(this,arguments),ob=m.onBeforeCompile;m.onBeforeCompile=function(sh){ob.call(this,sh);sh.uniforms.uGSpec=GR22.spec;
  sh.fragmentShader=sh.fragmentShader.replace('varying vec3 vGW;uniform vec4 uGL[6];','varying vec3 vGW;uniform float uGSpec;uniform vec4 uGL[6];').replace('outgoingLight+=min(env,vec3(2.2))*F;','outgoingLight+=min(env,vec3(2.2))*F;outgoingLight-=max(vec3(0.0),reflectedLight.directSpecular-vec3(uGSpec));');};return m;};}
{const f=g3UpdWorld;g3UpdWorld=function(){const r=f.apply(this,arguments);GR22.spec.value=state==='PLAY'&&rsAct()?.22:9;return r;};}
