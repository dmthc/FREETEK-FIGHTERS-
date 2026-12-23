// ================= Stand 3D-32 · Teil C: HÄNDLER-AUFTRÄGE, RIG-DJ, FENSTER AUF DEM HANDY, TIPPEN ZUM HINLAUFEN =================
// 1) HÄNDLER-AUFTRÄGE (nur Story): jeder Händler wünscht sich etwas („Bring mir 3× HASCH“). Annehmen im Gespräch oder im Kauf-Fenster, die
//    Sachen kommen aus dem eigenen Vorrat (Hexenküche, Schrott, Beutel). Belohnung: Münzen (rund das Anderthalbfache des Werts) oder seltene
//    Ware. Jeder erledigte Auftrag macht dich mehr zum Stammkunden: 5 % Rabatt je Auftrag, höchstens 20 %. Wer einen offenen Auftrag hat,
//    taucht auf dem nächsten Gelände sicher auf.
// 2) RIG-DJ: vor dem Rig-Sturm steht der Held an den Plattentellern, 8 Schläge im Takt der laufenden Musik treffen. Gute Treffer laden die
//    Supers, ab 5 Treffern legt das Partyvolk nach dem Sturm ein Extra-Geschenk drauf, ab 6 perfekten zwei. Überspringen geht immer.
// 3) FENSTER AUF DEM HANDY: Händler, Hexenküche, Schrott-Schrauber und Vorglühen passen im Querformat ohne (viel) Scrollen ins Bild.
// 4) TIPPEN ZUM HINLAUFEN: Boden, Leute, Stände oder die Übersichtskarte antippen – der Held sucht sich den Weg um Bäume und Stände herum.
const ST32=Object.assign({dj:0,djFull:0,djP:0,tq:0},ls26('ff32St',{})||{});
function st32Save(){try{ss26('ff32St',ST32);}catch(_){}}
// ---------- 1) Aufträge ----------
const TQ32={o:{},rep:{},last:''};
try{const q=ls26('ff32Tq',null);if(q&&typeof q==='object'){if(q.o&&typeof q.o==='object')TQ32.o=q.o;if(q.rep&&typeof q.rep==='object')TQ32.rep=q.rep;}}catch(_){}
function tq32Save(){try{const o={};for(const k in TQ32.o)if(TQ32.o[k]&&TQ32.o[k].acc)o[k]=TQ32.o[k];ss26('ff32Tq',{o,rep:TQ32.rep});}catch(_){}}
const TQ32_W={helga:[['lsd',2,3],['mdma',2,4],['2cb',1,2],['honig',2,3],['kakao',2,3]],toni:[['keta',2,3],['lsd',2,3],['pilze',2,4],['gras',2,4],['2cb',1,2]],
  sven:[['disco',1,2],['loescher',1,2],['wagen',1,1],['buerste',1,2],['pfeffer',2,3]],sanne:[['gras',2,3],['hasch',2,3],['pilze',2,3],['spacecake',1,1],['hashcookie',1,1]],
  chem:[['koks',2,3],['speed',2,4],['mdma',2,4],['hasch',2,3],['lsd',2,3]]};
const TQ32_R={helga:['meskalin','pilzschoko'],toni:['poppers','mmc'],sven:['sub','trimmer'],sanne:['sup','med'],chem:['opium','2cb','dmt']};
// Bitte, Dank, Nachfrage
const TQ32_T={helga:['Bring mir {}× {}, Sternenkind. Der Mond steht günstig.','Du bist ein Schatz! Das hier hab ich nur für dich aufgehoben.'],
  toni:['Mir fehlt {}× {}. Besorg mir das, dann machen wir Geschäfte.','Sauber, auf dich ist Verlass. Hier, wie abgemacht.'],
  sven:['Ich brauch {}× {}. Frag nicht, wofür.','Passt. Und du hast mich nie gesehen.'],
  sanne:['Meine Stammkunden fragen nach {}× {}. Kriegst du das hin?','Stark! Dafür gibt’s was Gutes.'],
  chem:['Für meine Versuchsreihe fehlt mir {}× {}.','Bemerkenswerte Qualität. Ihr Honorar, bitte sehr.']};
const TQ32_P={};for(const k in TR30_G)TQ32_P[k]=TR30_G[k].p;Object.assign(TQ32_P,{disco:700,loescher:700,wagen:900,buerste:600});
function tq32Kind(k){const G=TR30_G[k];return G?G.t:'scr';}
function tq32Name(k){if(TR30_G[k])return tr30Name(k);const S=WS28_S.find(i=>i.k===k);return S?S.n:k;}
function tq32Col(k){if(TR30_G[k])return tr30Col(k);const S=WS28_S.find(i=>i.k===k);return S?S.c:'#ffffff';}
function tq32Ic(g,k){if(TR30_G[k])tr30Ic(g,k);else ws28Icon(g,k);}
function tq32Have(k){const t=tq32Kind(k);return t==='lab'?c28With('story',()=>C28.lab[k]|0):t==='scr'?c28With('story',()=>C28.scr[k]|0):VG31.bag[k]|0;}
function tq32Add(k,n){const t=tq32Kind(k);if(t==='lab'||t==='scr')c28With('story',()=>{const s=t==='lab'?C28.lab:C28.scr;s[k]=Math.max(0,(s[k]|0)+n);c28Save();c28Badge();});
  else if(t==='it'){if(n>0){SP30.pend[k]=1;sp30Save();}}else{VG31.bag[k]=Math.max(0,(VG31.bag[k]|0)+n);if(!VG31.bag[k])delete VG31.bag[k];vg31Save();}}
function tq32New(key){const L=(TQ32_W[key]||[]).filter(w=>w[0]!==TQ32.last);if(!L.length)return null;const W=pick(L),n=ri(W[1],W[2]),V=TQ32_P[W[0]]*n*1.5,rw={};TQ32.last=W[0];
  const R=(TQ32_R[key]||[]).filter(k=>tq32Kind(k)!=='it'||!SP30.pend[k]);
  if(R.length&&Math.random()<.5){const k=pick(R);rw.k=k;rw.n=tq32Kind(k)==='it'?1:clamp(Math.round(V/TQ32_P[k]),1,3);const rest=V-TQ32_P[k]*rw.n;if(rest>=150)rw.c=Math.round(rest/50)*50;}
  else rw.c=Math.max(100,Math.round(V/50)*50);
  return{k:W[0],n,rw,acc:0};}
function tq32Get(t){if(!t||t._tqDone)return null;return TQ32.o[t.T.k]||null;}
function tq32Ready(o){return!!o&&tq32Have(o.k)>=o.n;}
function tq32RwTxt(rw){const L=[];if(rw.k)L.push(rw.n+'× '+tr(tq32Name(rw.k)));if(rw.c)L.push(eur30Fmt(rw.c));return L.join(' + ');}
function tq32Rep(k){return TQ32.rep[k]|0;}
function tq32Dis(k){return Math.min(4,tq32Rep(k))*.05;}
// neuer Händler auf dem Gelände: nicht angenommener Wunsch wird neu gewürfelt
{const _mk=tr30Make;tr30Make=function(e,T0){const t=_mk.apply(this,arguments);try{const o=TQ32.o[T0.k];if(!o||!o.acc){const q=tq32New(T0.k);if(q)TQ32.o[T0.k]=q;}}catch(err){console.error('3D-32 Auftrag',err);}return t;};}
{const _s=tr30Setup;tr30Setup=function(e){const r=_s.apply(this,arguments);try{if(tr30Ok(e)&&e.tr30){const on=e.tr30.map(t=>t.T.k).concat((e.tr30q||[]).map(q=>q.T.k));
    const L=Object.keys(TQ32.o).filter(k=>TQ32.o[k].acc&&!on.includes(k)).sort((a,b)=>(tq32Ready(TQ32.o[b])?1:0)-(tq32Ready(TQ32.o[a])?1:0));
    const T0=L.length?TR30_T.find(t=>t.k===L[0]):null;if(T0){e.tr30q=e.tr30q||[];e.tr30q.push({T:T0,at:ri(12,25)*60});}}}catch(err){console.error('3D-32 Auftrag',err);}return r;};}
function tq32Accept(t){const o=tq32Get(t);if(!o||o.acc)return;o.acc=1;tq32Save();try{SFX.good();}catch(_){}}
function tq32Drop(t){const o=tq32Get(t);if(!o)return;delete TQ32.o[t.T.k];t._tqDone=2;tq32Save();}
function tq32Give(t){const o=tq32Get(t);if(!o||!tq32Ready(o))return null;tq32Add(o.k,-o.n);const rw=o.rw;if(rw.k)tq32Add(rw.k,rw.n);if(rw.c){EUR30.c+=rw.c;EUR30.shown=EUR30.c;eur30Save();}
  const d0=tq32Dis(t.T.k);TQ32.rep[t.T.k]=tq32Rep(t.T.k)+1;delete TQ32.o[t.T.k];t._tqDone=1;tq32Save();ST32.tq++;st32Save();score+=500;try{xp26Add(60);}catch(_){}
  const d1=tq32Dis(t.T.k);try{SFX.capture();toast26(tr('AUFTRAG ERLEDIGT'),tr('DAFÜR')+': '+tq32RwTxt(rw)+(d1>d0?' · '+tr('RABATT')+' '+Math.round(d1*100)+' %':''),t.T.c);updHUD();}catch(_){}return rw;}
// Stammkunden-Rabatt: Preise nur beim Prüfen, Kaufen und Anzeigen dieses Händlers senken
let _tq32P=0;function tq32Pr(t,fn){const d=t&&t.T?tq32Dis(t.T.k):0;if(!d||_tq32P)return fn();_tq32P=1;const sv={};try{for(const k of t.T.g){const G=TR30_G[k];if(!G)continue;sv[k]=G.p;G.p=Math.max(10,Math.round(G.p*(1-d)/10)*10);}return fn();}
  finally{for(const k in sv)TR30_G[k].p=sv[k];_tq32P=0;}}
{const f=tr30Can;tr30Can=function(t){const a=arguments,s=this;return tq32Pr(t,()=>f.apply(s,a));};}
{const f=tr30Buy;tr30Buy=function(){const a=arguments,s=this;return tq32Pr(TR30.open,()=>f.apply(s,a));};}
{const f=tr30Fill;tr30Fill=function(){const a=arguments,s=this,r=tq32Pr(TR30.open,()=>f.apply(s,a));try{tq32Card();}catch(err){console.error('3D-32 Auftrag',err);}return r;};}
// Karte im Kauf-Fenster
function tq32Card(){const d=$('tr30'),t=TR30.open;if(!d||!t)return;const g=d.querySelector('.tr30g');let C=d.querySelector('.tq32');if(!C){C=document.createElement('div');C.className='tq32';g.parentNode.insertBefore(C,g);}C.textContent='';
  const mk=(tg,c,s,p)=>{const e=document.createElement(tg);if(c)e.className=c;if(s!==undefined)e.textContent=s;(p||C).appendChild(e);return e;},o=tq32Get(t),rep=tq32Rep(t.T.k),dis=Math.round(tq32Dis(t.T.k)*100);C.classList.toggle('rdy',!!(o&&o.acc&&tq32Ready(o)));C.classList.toggle('acc',!!(o&&o.acc));
  if(o){const h=tq32Have(o.k),c=c28Cv(26,q=>tq32Ic(q,o.k));C.appendChild(c);const m=mk('div','tq32m'),b=mk('b','',undefined,m);b.textContent=tr('AUFTRAG')+' · ';const w=mk('span','',o.n+'× '+tr(tq32Name(o.k)),b);w.style.color=tq32Col(o.k);const i=mk('i',h>=o.n?'ok':'',' '+tr('DU HAST')+' '+h+'/'+o.n,b);i.style.fontStyle='normal';
    mk('span','tq32t','»'+tr(TQ32_T[t.T.k][0]).replace('{}',o.n).replace('{}',tr(tq32Name(o.k)))+'«',m);const r=mk('span','tq32w',undefined,m);r.appendChild(document.createTextNode(tr('DAFÜR')+': '));if(o.rw.k)r.appendChild(c28Cv(10,q=>tq32Ic(q,o.rw.k)));r.appendChild(document.createTextNode(' '+tq32RwTxt(o.rw)));
    const B=mk('div','tq32b');const bt=(f,s,on,fn)=>{const b=mk('button','tb',s,B);b.type='button';b.dataset.f=f;b.disabled=!on;b.addEventListener('click',fn);return b;};
    if(!o.acc)bt('q:acc',tr('ANNEHMEN'),true,()=>{tq32Accept(t);TR30.msg=tr('AUFTRAG ANGENOMMEN');TR30.msgC='#fff200';tr30Re();}).classList.add('hot');
    else{const k=bt('q:give',tr(h>=o.n?'ABGEBEN':'NOCH NICHT GENUG'),h>=o.n,()=>{const rw=tq32Give(t);if(rw){TR30.msg=tr(TQ32_T[t.T.k][1]);TR30.msgC='#28e07a';tr30Re();}});if(h>=o.n)k.classList.add('hot');bt('q:no',tr('DOCH NICHT'),true,()=>{tq32Drop(t);TR30.msg=tr('AUFTRAG ABGESAGT');TR30.msgC='#c8b8e8';tr30Re();});}}
  else{const m=mk('div','tq32m');mk('b','',tr(t._tqDone===1?'AUFTRAG ERLEDIGT':'GERADE KEIN AUFTRAG'),m);mk('span','tq32t',tr('BEIM NÄCHSTEN TREFFEN GIBT ES EINEN NEUEN'),m);}
  const s=mk('p','tq32r');s.textContent=tr('STAMMKUNDE')+' ';const st=mk('span','','●'.repeat(Math.min(4,rep))+'○'.repeat(Math.max(0,4-rep)),s);st.style.letterSpacing='.15em';s.appendChild(document.createTextNode(' '+(dis?tr('RABATT')+' '+dis+' %':tr('5 % RABATT JE AUFTRAG, HÖCHSTENS 20 %'))));}
// Gespräch: Auftrag anbieten, nachfragen, abgeben
function tq32Say(s,o){return tr(s).replace('{}',o.n).replace('{}',tr(tq32Name(o.k)));}
function tq32Talk(e){const k=e&&e.talk,t=k&&k._tr30;if(!t||k._tq||!k.choices)return;k._tq=1;const o=tq32Get(t);if(!o)return;
  if(o.acc&&tq32Ready(o)){k.lines.push([t.n,tq32Say('Oh, du hast {}× {} dabei! Her damit!',o)]);k.choices.unshift({t:'ABGEBEN',f:()=>{const ok=tq32Give(t);t.st='talk';tsTalk(e,{lines:[[t.n,ok?TQ32_T[t.T.k][1]:'Hm, da fehlt noch was.']],choices:[{t:'ZEIG HER',f:()=>tr30Open(t)},{t:'BIS DANN',f:()=>{t.st='wander';t.cool=600;}}]});if(e.talk){e.talk._tr30=t;e.talk._tq=1;}}});}
  else if(o.acc)k.lines.push([t.n,tq32Say('Und? Mir fehlt immer noch {}× {}.',o)]);
  else{k.lines.push([t.n,tq32Say(TQ32_T[t.T.k][0],o)]);k.choices.splice(1,0,{t:'AUFTRAG ANNEHMEN',f:()=>{tq32Accept(t);t.st='wander';t.cool=600;t.wait=ri(30,80);gzRun(t.z,()=>popup(tr('BIS SPÄTER!'),t.x,GROUND-130,t.T.c,8));e.msg=tr('AUFTRAG ANGENOMMEN')+' · '+o.n+'× '+tr(tq32Name(o.k));e.msgT=170;}});}}
{const _p=tr30Pitch;tr30Pitch=function(e){const r=_p.apply(this,arguments);try{tq32Talk(e);}catch(err){console.error('3D-32 Auftrag',err);}return r;};}
{const _i=tsInteract;tsInteract=function(){const r=_i.apply(this,arguments);try{if(ev&&ev.type==='teksite'&&ev.phase==='talk')tq32Talk(ev);}catch(err){console.error('3D-32 Auftrag',err);}return r;};}
// Zeichen über dem Händler und Merkzettel rechts
{const _h=tr30HUD;tr30HUD=function(e){const r=_h.apply(this,arguments);if(!tr30Ok(e)||!e.tr30||e.phase==='intro'||e.phase==='out'||e.phase==='talk'||e.phase==='mini')return r;
  for(const t of e.tr30){if(t.gone)continue;const o=tq32Get(t);if(!o)continue;const q=tsScr(t.x,122,t.z);if(!q.ok||q.x<-100||q.x>1380)continue;if(t._tqT===undefined||T-t._tqT>20){t._tqT=T;t._tqR=o.acc&&tq32Ready(o);}
    const b=Math.sin(T*.11+t.t)*3;txt(t._tqR?'✓':o.acc?'…':'!',q.x+24,q.y-24+b,t._tqR?20:19,t._tqR?'#28e07a':'#fff200');}
  if(e.phase==='roam')tq32List(e);return r;};}
function tq32List(e){const K=Object.keys(TQ32.o).filter(k=>TQ32.o[k].acc);if(!K.length)return;if(TQ32._t===undefined||T-TQ32._t>20){TQ32._t=T;TQ32._h={};for(const k of K)TQ32._h[k]=tq32Have(TQ32.o[k].k);}
  const L=K.slice(0,3),x=928,y=96+70+e.qs.length*34+66,h=34+L.length*28;uiPanel(x,y,340,h,'#ffd23a');txt('HÄNDLER-AUFTRÄGE',x+170,y+18,9,'#ffd23a');
  L.forEach((k,i)=>{const o=TQ32.o[k],T0=TR30_T.find(t=>t.k===k),hv=Math.min(o.n,(TQ32._h&&TQ32._h[k])|0),ok=hv>=o.n,yy=y+44+i*28;ctx.save();ctx.beginPath();ctx.rect(x+12,yy-14,318,28);ctx.clip();txt(T0.n,x+18,yy,8,T0.c,'left');txt(hv+'/'+o.n+' '+tr(tq32Name(o.k)),x+322,yy,8,ok?'#28e07a':'#ffffff','right');ctx.restore();});}
{const st=document.createElement('style');st.textContent=
  '.tq32{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 12px;align-items:center;text-align:left;padding:8px 12px;border-radius:14px;border:2px dashed rgba(255,210,58,.55);background:linear-gradient(90deg,rgba(255,210,58,.13),rgba(255,122,224,.07))}'+
  '.tq32.acc{border-style:solid}.tq32.rdy{border-color:#28e07a;box-shadow:0 0 18px rgba(40,224,122,.35)}.tq32>canvas{width:44px;height:44px;grid-row:1}'+
  '.tq32m{display:flex;flex-direction:column;gap:2px;min-width:0;grid-row:1}.tq32m b{font-family:var(--f);font-weight:400;font-size:clamp(11px,1.3vw,15px);color:#ffd23a;letter-spacing:.03em}.tq32m b i{color:#ff8a9a;font-size:.86em;margin-left:.6em}.tq32m b i.ok{color:#28e07a}'+
  '.tq32t{font-family:var(--fm);font-style:italic;font-size:clamp(9px,1.05vw,12px);color:#d8ccf0;line-height:1.35}.tq32w{display:flex;align-items:center;gap:3px;font-family:var(--f);font-size:clamp(9.5px,1.1vw,13px);color:#28e07a}.tq32w canvas{width:20px;height:20px}'+
  '.tq32b{display:flex;flex-direction:column;gap:5px;grid-row:1;grid-column:3}.tq32b .tb{white-space:nowrap}.tq32b .hot{background:rgba(255,210,58,.28);border-color:#ffd23a;color:#fff}.tq32.rdy .hot{background:rgba(40,224,122,.3);border-color:#28e07a}'+
  '#tr30 .tr30r{display:flex;flex-direction:column}#tr30 .tr30r .tb{margin-top:auto}'+
  '.tq32r{grid-column:1/-1;margin:0;font-family:var(--fm);font-size:clamp(8.5px,1vw,11px);color:#b8a8d8;letter-spacing:.04em}.tq32r span{color:#ffd23a}';
  document.head.appendChild(st);}
// ---------- 2) Rig-DJ ----------
const DJ32={on:false,e:null,t:0,ph:'',n:[],perf:0,good:0,miss:0,extra:0,busy:0,q:{},rec:null,tab:null,tap:-99,hit:-99,msg:null,en:0,eye:null,at:null,off:false,rt:0,rank:null,last:0};
const DJ32_W=[.075,.16,.30];// perfekt, gut, daneben (Sekunden)
function dj32Ok(){return!DJ32.off&&G3.on&&G3.ok&&M26.k!=='daily';}
{const _u=updRigStorm;updRigStorm=function(){const e=ev;if(e&&e.type==='rigsturm'&&e.ph==='dj'){dj32Tick(e);return;}const p0=e?e.ph:null,r=_u.apply(this,arguments);
  if(e&&ev===e&&p0==='in'&&e.ph==='go'&&!e.dj32){e.dj32=1;if(dj32Ok())try{dj32Start(e);}catch(err){console.error('3D-32 Rig-DJ',err);dj32Off();e.ph='go';e.t=0;}}return r;};}
function dj32Start(e){const D=DJ32;e.ph='dj';e.t=0;const sec=60/(AU.bpm||180),st=sec<.4?2:1;
  Object.assign(D,{on:true,e,t:0,ph:'play',perf:0,good:0,miss:0,step:st,trk:AU.trk,t0:AU.t0,bpm:AU.bpm,tap:-99,hit:-99,msg:null,en:.15,rt:0,rank:null,q:{},last:performance.now(),scr:0,cs:Math.random()*9});
  // Muster aus 8 Schlägen; Doppelschläge nur, wenn dazwischen genug Zeit ist
  const P8=st===2?pick([[0,1,2,3,4,5,6,7],[0,1,2,2.5,3,4,5,6],[0,1,2,3,3.5,4,5,6],[0,1,1.5,2,3,4,4.5,5]]):[0,1,2,3,4,5,6,7];
  let b=Math.ceil(beatPos()+1.4);b+=(4-((b%4)+4)%4)%4;D.b0=b+4;D.cn=b;D.n=P8.map(p=>({b:D.b0+p*st,r:null,at:0}));
  document.body.classList.add('dj32on');keys.l=keys.r=keys.u=0;keys.up=0;keys.dn=0;keys.fire=0;keys.melee=0;try{joyReset();fireEnd();}catch(_){}
  P.face=1;RS.yaw=-Math.PI/2;RS.vx=RS.vz=0;P.vx=0;D.eye=null;}
function dj32Off(){const D=DJ32;if(!D.on&&!D.tab)return;D.on=false;document.body.classList.remove('dj32on');for(const m of[D.tab,D.rec,D.rec2])if(m&&m.parent)m.parent.remove(m);D.tab=D.rec=D.rec2=null;D.eye=null;D.e=null;RS.yaw=Math.PI/2;try{const o=g3E.map.get(P);if(o){o.fist=undefined;for(const i of[36,37,38,39])if(o.bones[i])o.bones[i].quaternion.identity();}}catch(_){}}
function dj32End(){const e=DJ32.e;dj32Off();if(e&&ev===e&&e.ph==='dj'){e.ph='go';e.t=0;RS.hintT=0;RS.ce=null;}}
function dj32Skip(){const D=DJ32;if(!D.on)return;if(D.ph==='res'){D.rt=Math.max(D.rt,84);return;}try{SFX.tick();}catch(_){}dj32End();}
{const _st=step;step=function(){if(DJ32.on&&(state!=='PLAY'||!ev||ev!==DJ32.e))dj32Off();return _st.apply(this,arguments);};}
// ein Track-Wechsel mitten im Spiel würde den Takt verschieben
{const _md=musDirect;musDirect=function(){if(DJ32.on)return;return _md.apply(this,arguments);};}
function dj32Tick(e){const D=DJ32,now=performance.now();e.t++;D.t++;updParticles();
  // Pause, Ruckler oder Track-Wechsel: offene Schläge um volle Takte nach hinten legen
  if(now-D.last>600||AU.t0!==D.t0||AU.bpm!==D.bpm){const b=beatPos(),op=D.n.filter(n=>!n.r);if(op.length){const f=op[0].b;let nb=Math.ceil(b+3);nb+=(4-((nb%4)+4)%4)%4;const d=nb-f;for(const n of op)n.b+=d;if(D.b0-f>=0)D.b0=nb;}D.t0=AU.t0;D.bpm=AU.bpm;}
  D.last=now;D.en+=(((D.perf*1+D.good*.6)/8)*.85+.15-D.en)*.05;if(D.scr>0)D.scr--;
  if(D.ph==='play'){const b=beatPos();for(const n of D.n)if(!n.r&&(b-n.b)*60/AU.bpm>DJ32_W[1]+.04){n.r='m';n.at=D.t;D.miss++;D.msg={t:'VERPASST!',c:'#ff5a7a',at:D.t};}
    if(D.n.every(n=>n.r)){D.ph='res';D.rt=-14;}}
  else{D.rt++;if(D.rt===1)dj32Result();if(D.rt===1&&D.perf+D.good>=5)for(let i=0;i<46;i++)parts.push({x:P.x+rnd(-46,46),y:GROUND-rnd(40,70),vx:rnd(-2.2,2.2),vy:-rnd(2,5),g:.09,life:ri(50,90),max:90,c:pick(['#ff2f7a','#00e5ff','#fff200','#28e07a','#ffffff']),s:ri(2,4),gl:1,fade:1,_z:RS.hz+rnd(-10,34),_gz:1,_rs:1});
    if(D.rt>=98)dj32End();}}
function dj32Tap(){const D=DJ32;if(!D.on)return;try{auResume();}catch(_){}if(D.ph==='res'){if(D.rt>20)D.rt=Math.max(D.rt,84);return;}D.tap=D.t;
  const b=beatPos();let q=null,bd=9;for(const n of D.n){if(n.r)continue;const d=Math.abs(b-n.b)*60/AU.bpm;if(d<bd){bd=d;q=n;}}if(!q||bd>DJ32_W[2]){D.scr=7;try{SFX.tick();}catch(_){}return;}
  q.at=D.t;const x=P.x,z=RS.hz+22;D.scr=12;
  if(bd<=DJ32_W[0]){q.r='p';D.perf++;D.hit=D.t;D.msg={t:'PERFEKT!',c:'#fff200',at:D.t};try{SFX.perfect();}catch(_){}camPunch(1.1);g3Light(x+rnd(-26,26),GROUND-70,RS.hz-34,'#fff0a0',2.6,210,10);for(let i=0;i<14;i++)parts.push({x:x+rnd(-16,16),y:GROUND-46,vx:rnd(-2,2),vy:-rnd(1.4,3.6),g:.08,life:ri(16,30),max:30,c:pick(['#fff200','#ffffff','#ff2f7a']),s:ri(2,3),gl:1,_z:z,_gz:1,_rs:1});}
  else if(bd<=DJ32_W[1]){q.r='g';D.good++;D.hit=D.t;D.msg={t:'GUT!',c:'#28e07a',at:D.t};try{SFX.good();}catch(_){}camPunch(.5);for(let i=0;i<6;i++)parts.push({x:x+rnd(-14,14),y:GROUND-46,vx:rnd(-1.4,1.4),vy:-rnd(1,2.6),g:.08,life:ri(14,24),max:24,c:'#28e07a',s:2,gl:1,_z:z,_gz:1,_rs:1});}
  else{q.r='m';D.miss++;D.msg={t:b<q.b?'ZU FRÜH!':'ZU SPÄT!',c:'#ff8a5a',at:D.t};try{SFX.fail();}catch(_){}}}
function dj32Result(){const D=DJ32,h=D.perf+D.good,sup=Math.min(42,D.perf*5+D.good*3);D.extra=D.perf>=6?2:h>=5?1:0;D.sup=sup;if(sup)giftSup(sup);score+=D.perf*150+D.good*75;try{styAdd(D.perf*36+D.good*18,'dj32');updHUD();}catch(_){}
  D.rank=D.perf>=8?['ABRISS!','#ff00e5']:h>=7?['DER FLOOR KOCHT!','#fff200']:h>=5?['DIE MENGE GEHT MIT!','#28e07a']:h>=3?['GEHT KLAR.','#00e5ff']:['PLATTE GESPRUNGEN!','#ff5a7a'];
  ST32.dj++;ST32.djP+=D.perf;if(D.perf>=8)ST32.djFull++;st32Save();try{if(h>=5){SFX.capture();SFX.sting&&SFX.sting(D.perf>=6);}else if(h<3)SFX.fail();else SFX.good();}catch(_){}try{typeof dj32Ach==='function'&&dj32Ach();}catch(_){}}
// Extra-Geschenke des Partyvolks (nur, wenn der Sturm gewonnen wurde)
{const _ga=giftApply;giftApply=function(k){const D=DJ32,r=_ga.apply(this,arguments);if(D.extra>0&&!D.busy){const n=D.extra;D.extra=0;D.busy=1;try{const L=Object.keys(GIFTS).filter(q=>GIFTS[q].w>0&&q!==k),got=[];for(let i=0;i<n&&L.length;i++){const q=L.splice(ri(0,L.length-1),1)[0];_ga.call(this,q);got.push(tr(GIFTS[q].n));}
    toast26(tr('DAS PARTYVOLK LEGT NACH'),got.join(' · '),'#ff2fd8');}catch(err){console.error('3D-32 Extra-Geschenk',err);}finally{D.busy=0;}}return r;};}
{const _rf=rsFinish;rsFinish=function(won){if(!won)DJ32.extra=0;dj32Off();return _rf.apply(this,arguments);};}
{const _sl=setupLevel;setupLevel=function(){DJ32.extra=0;return _sl.apply(this,arguments);};}
// Eingabe: Tippen überall, Leertaste / E / J / A; Enter überspringt
{const _dk=dmcKey;dmcKey=function(e){if(DJ32.on&&state==='PLAY'&&ev===DJ32.e){const k=(e.key||'').toLowerCase();if(k==='escape'||k==='esc'||k==='p'||k==='m'||k==='n')return false;if(k==='enter'){if(!e.repeat)dj32Skip();return true;}if(!e.repeat&&(k===' '||k==='e'||k==='j'||k==='f'||k.startsWith('arrow')||k==='a'||k==='d'||k==='w'||k==='s'))dj32Tap();return true;}return _dk.apply(this,arguments);};}
window.addEventListener('pointerdown',e=>{if(!DJ32.on||state!=='PLAY'||ev!==DJ32.e)return;const t=e.target;if(t&&t.closest&&t.closest('button,#pz26,#mp26,#menu,[role="dialog"]'))return;const p=toBuf(e);e.preventDefault();e.stopPropagation();
  if(p.x*2>1010&&p.y*2>84&&p.y*2<150){dj32Skip();return;}dj32Tap();},true);
// Bild: Held am Pult, Pult und Platten, Kamera davor
const DJ32_TAB=F=>{const M='#c4c9d6',K='#15151b';F.add(0,gRBox(62,3,20,1),K,{p:[0,38.5,0]});for(const z of[-10,10])F.add(0,gBox(62.6,.9,.9),M,{p:[0,40,z]});for(const x of[-31,31])F.add(0,gBox(.9,.9,20.6),M,{p:[x,40,0]});
  F.add(0,gRBox(60,31,1.8,.8),'#0f0f15',{p:[0,21.6,9.2]});for(const y of[6.8,36.4])F.add(0,gBox(60.4,.9,1.2),M,{p:[0,y,10]});for(const x of[-29.8,29.8])F.add(0,gBox(.9,30,1.2),M,{p:[x,21.6,10]});
  // Schakal-Emblem (eigenes Crew-Zeichen) und Leuchtstreifen
  F.add(0,gCyl(9.4,9.4,.5,36),'#ff2f7a',{p:[0,22,10.4],r:[Math.PI/2,0,0],e:1.15});F.add(0,gCyl(8.5,8.5,.6,36),'#120a1a',{p:[0,22,10.5],r:[Math.PI/2,0,0]});
  for(const s of[-1,1]){F.add(0,gCone(2.1,6.4,4),'#ffe600',{p:[s*3.7,26.2,11],r:[0,0,-s*.22],e:.9});F.add(0,gBox(3.4,1.1,.6),'#00e5ff',{p:[s*2.9,22.4,11],r:[0,0,s*.34],e:1.7});}F.add(0,gCone(2.6,7.4,4),'#ffe600',{p:[0,17.4,11],r:[Math.PI,0,0],e:.9});
  for(const x of[-21.5,21.5])for(let i=0;i<3;i++)F.add(0,gBox(12.5,1.1,.7),['#00e5ff','#ff2f7a','#fff200'][i],{p:[x,14+i*7.6,10.5],e:1.25});
  // Plattenspieler
  for(const s of[-1,1]){F.add(0,gRBox(20,2.4,15.4,.8),'#2b2c34',{p:[s*19.6,41.4,0]});F.add(0,gCyl(7.1,7.1,.9,36),'#0b0b0f',{p:[s*19.6-1.6,42.9,0]});F.add(0,gCyl(7.15,7.15,.35,36),M,{p:[s*19.6-1.6,42.7,0]});
    F.add(0,gCyl(1.5,1.5,1.4,14),'#8a8f9c',{p:[s*19.6+7.6,43.1,-4.8]});F.add(0,gCyl(.32,.32,10.4,8),'#e4e8f2',{p:[s*19.6+6.0,43.9,.2],r:[Math.PI/2,0,.32]});F.add(0,gBox(1.5,.7,2),'#d8dce8',{p:[s*19.6+4.4,43.6,5.2],r:[0,-.32,0]});F.add(0,gBox(.8,.8,5.4),'#ffb000',{p:[s*19.6+8.8,42.8,3.6],e:.6});F.add(0,gCyl(.7,.7,.5,10),'#28e07a',{p:[s*19.6-8.8,42.8,6.4],e:1.6});}
  // Mischpult
  F.add(0,gRBox(14,3.2,15.6,.8),'#191a21',{p:[0,41.8,0]});for(let i=0;i<4;i++)for(let j=0;j<3;j++)F.add(0,gCyl(.62,.7,1,10),['#ff2f7a','#00e5ff','#fff200'][j],{p:[-4.8+i*3.2,43.8,-5.6+j*2.5],e:.45});for(let i=0;i<4;i++){F.add(0,gBox(.35,.3,5),'#050508',{p:[-4.8+i*3.2,43.45,4.2]});F.add(0,gBox(1.4,.9,.8),'#e8ecf6',{p:[-4.8+i*3.2,43.8,3+((i*37)%5)*.6]});}};
const DJ32_REC=F=>{F.add(0,gCyl(6.6,6.6,.34,40),'#08080b',{p:[0,0,0]});for(const r of[5.7,4.7,3.7])F.add(0,gTorus(r,.055,5,40),'#23232c',{p:[0,.2,0],r:[Math.PI/2,0,0]});F.add(0,gCyl(2.3,2.3,.42,26),'#ff2f7a',{p:[0,0,0],e:.55});F.add(0,gBox(2.1,.5,.7),'#fff200',{p:[1.1,.02,0],e:.8});F.add(0,gCyl(.3,.3,1.1,8),'#e4e8f2',{p:[0,.3,0]});};
function dj32Props(){const D=DJ32;if(D.tab)return;const mk=(k,b)=>{const m=propInst(k,b);if(m.userData.ink)m.userData.ink.visible=false;m.frustumCulled=false;G3.scene.add(m);return m;};D.tab=mk('dj32tab',DJ32_TAB);D.rec=mk('dj32rec',DJ32_REC);D.rec2=mk('dj32rec',DJ32_REC);}
function dj32Fig(){const D=DJ32,o=g3E.map.get(P);if(!o)return;dj32Props();const x=P.x,z=RS.hz,bp=beatPulse(),t=D.t,res=D.ph==='res'&&D.rt>-6,win=res&&D.perf+D.good>=5,bob=bp*(1+D.en*1.4);
  D.tab.position.set(x,0,z+21);const sp=(beatPos()*.95),sc=D.scr>0?Math.sin(D.scr*1.7)*.9*(D.scr/12):0;D.rec.position.set(x-21.2,43.55,z+21);D.rec.rotation.y=-sp;D.rec2.position.set(x+18,43.55,z+21);D.rec2.rotation.y=-sp*1.02+sc;
  fig3HideItems(o);o.grp.visible=true;const pp={lean:win?-.02:.15+bob*.035,ht:.05+bob*.11,hy:-bob*.9,lf:{t:.17,k:.10+bob*.07,f:0},lb:{t:-.12,k:.09+bob*.07,f:0},af:{u:.62,e:1.0},ab:{u:.62,e:1.0}};
  if(o.c32){o.fist=win?.9:.22;fig3Pose(o,pp,true);const b=o.bones,sF=b[9].position,V=(a,c,d)=>new T3.Vector3(a,c,d),q=D.q;
    // rechte Hand (im Bild links): Platte anschieben, beim Tippen scratchen; linke Hand am Mischpult – bei Erfolg Faust hoch
    const rx=17+Math.sin(sp*.5)*.8+sc*3.4;if(win)m32Arm(o,1,V(sF.x+3.5,sF.y+16.5+bp*3.2,sF.z+6.5),V(.5,-.2,.8),V(.05,1,-.12),V(1,0,.1));else m32Arm(o,1,V(rx,46.2,19.5-Math.abs(sc)*2.2),V(-.5,-.2,1),V(.82,-.38,.10),V(-.25,-1,0));
    m32Arm(o,-1,V(15.4,46.0+(t%22<4?.5:0),-3.2-Math.sin(sp*.25)*1.4),V(-.5,-.3,-1),V(.85,-.42,.16),V(-.3,-1,0));m32Soft(o,q,.34);
    _c32q.setFromAxisAngle(_m32.x.set(0,1,0),.10+Math.sin(t*.02)*.12);b[2].quaternion.premultiply(_c32q);o.c32.look=[Math.sin(t*.02)*.2,res?.05:-.22];}
  else{const f=ACT3.dj?ACT3.dj(t/60,0):pp;fig3Pose(o,f,true);}
  o.grp.position.set(x,0,z);o.grp.scale.set(1,1,1);o.grp.rotation.set(0,-Math.PI/2-.06,0);fig3Expr(o,{mouth:win?'laugh':D.t-D.hit<22?'grin':'closed',raise:D.t-D.hit<22?.5:0});fig3Flash(o,0);
  const L=[0xff2f7a,0x00e5ff,0xb040ff,0xffb020],b4=((Math.floor(beatPos()/D.step)%4)+4)%4;g3Light(x-78,GROUND-84,z-46,L[b4],1.2+bp*1.9,250,4,'dj32a');g3Light(x+78,GROUND-84,z-46,L[(b4+1)%4],1.2+bp*1.9,250,4,'dj32b');g3Light(x+30,GROUND-92,z+96,0xffe8d0,.75,240,4,'dj32k');}
{const _gp=g3Player;g3Player=function(){const r=_gp.apply(this,arguments);if(DJ32.on&&rsAct())try{dj32Fig();}catch(err){if(!DJ32.er){DJ32.er=1;console.error('3D-32 Rig-DJ Figur',err);}}return r;};}
{const _cf=rsCamFrame;rsCamFrame=function(){const D=DJ32;if(!(D.on&&ev&&ev.ph==='dj'))return _cf.apply(this,arguments);const now=performance.now();RS.lastR=now;if(!D.eye){D.eye=new T3.Vector3();D.at=new T3.Vector3();D.k=0;}
  D.k+=(1-D.k)*.022;const k=D.k,x=P.x,z=RS.hz,win=D.ph==='res',bp=beatPulse(),s=Math.sin(D.t*.012);
  D.eye.set(x+92-66*k+s*5,66-9*k+(win?-6:0),z+178-52*k);D.at.set(x+10-8*k,46+(win?7:0),z+2);const pu=Math.min(2,CAM3.punch||0)*.012+bp*.004;D.eye.lerp(D.at,pu);
  XCAM.eye.copy(D.eye);XCAM.at.copy(D.at);XCAM.fov=36;XCAM.roll=s*.012;if(XCAM.cull)XCAM.cull.lx=x-398;};}
{const _ds=ppDofState;ppDofState=function(scene,cam){if(DJ32.on&&PP.useDof&&scene===G3.scene&&state==='PLAY'&&DJ32.eye){const D=PP.dof,d=DJ32.eye.distanceTo(DJ32.at);D.focus=d;D.f0=d+46;D.f1=d+430;D.k=1;return;}return _ds.apply(this,arguments);};}
// Anzeige: Wellen laufen auf die Platte zu; Köpfe der Menge davor
{const _dh=drawRigStormHUD;drawRigStormHUD=function(){if(DJ32.on&&ev&&ev.ph==='dj'){dj32HUD();return;}return _dh.apply(this,arguments);};}
function dj32HUD(){const D=DJ32,bp=beatPulse(),b=beatPos(),cx=640,cy=580,R=50,c=ctx,spb=60/AU.bpm;c.save();
  // Menge
  const N=15,en=D.en;for(let i=0;i<N;i++){const x=(i+.5)/N*1340-30+Math.sin(i*7.3+D.cs)*26,sz=30+((i*53)%17),h=62+((i*41)%34),ph=Math.abs(Math.sin((b/D.step+((i*31)%7)/14)*Math.PI)),j=ph*(6+en*30),y=720-h-j;c.fillStyle='#05020b';c.beginPath();c.ellipse(x,y,sz*.62,sz*.78,0,0,TAU);c.fill();c.fillRect(x-sz*1.05,y+sz*.62,sz*2.1,140);
    if((i*17%10)/10<en*1.1){const s=i%2?1:-1,up=y-sz*(1.5+en*.6);c.strokeStyle='#05020b';c.lineWidth=sz*.42;c.lineCap='round';c.beginPath();c.moveTo(x+s*sz*.8,y+sz*.9);c.lineTo(x+s*sz*1.15,y-sz*.2);c.lineTo(x+s*sz*.95,up);c.stroke();c.beginPath();c.arc(x+s*sz*.95,up,sz*.3,0,TAU);c.fill();}}
  const g=c.createLinearGradient(0,430,0,720);g.addColorStop(0,'rgba(7,2,15,0)');g.addColorStop(.45,'rgba(7,2,15,.62)');g.addColorStop(1,'rgba(7,2,15,.86)');c.fillStyle=g;c.fillRect(0,430,1280,290);
  if(D.ph==='play'){// Bahn und Wellen
    c.globalCompositeOperation='lighter';const px=250;c.strokeStyle='rgba(0,229,255,.16)';c.lineWidth=2;c.beginPath();c.moveTo(90,cy);c.lineTo(cx-R-8,cy);c.moveTo(cx+R+8,cy);c.lineTo(1190,cy);c.stroke();
    for(const n of D.n){const dt=(n.b-b)*spb;let d=dt*px*(D.step===2?1.05:1.2),a=1,col='#00e5ff',w=9;if(n.r){const q=(D.t-n.at)/16;if(q>=1)continue;a=1-q;d=n.r==='m'?d:q*46;col=n.r==='p'?'#fff200':n.r==='g'?'#28e07a':'#ff3a5a';w=n.r==='m'?6:12*(1-q)+3;}
      else{if(d>520||d<-60)continue;a=clamp((520-d)/140,0,1);if(dt<.16)col='#ffffff';}
      const r=R+6+Math.max(-14,d);for(const s of[-1,1]){for(const[lw,al]of[[w+12,.18],[w,1]]){c.globalAlpha=a*al;c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();const an=clamp(34/r,.10,.62);if(s>0)c.arc(cx,cy,r,-an,an);else c.arc(cx,cy,r,Math.PI-an,Math.PI+an);c.stroke();}}}
    c.globalAlpha=1;c.globalCompositeOperation='source-over';}
  // Platte = Ziel
  if(D.ph==='play'){const hit=Math.max(0,1-(D.t-D.hit)/12),pr=Math.max(0,1-(D.t-D.tap)/8),k=1+hit*.16-pr*.06+bp*.05;c.save();c.translate(cx,cy);c.scale(k,k);c.shadowColor=hit>0?'#fff200':'#ff2f7a';c.shadowBlur=18+bp*22+hit*30;c.fillStyle='#0a0a0f';c.beginPath();c.arc(0,0,R,0,TAU);c.fill();c.shadowBlur=0;c.lineWidth=4;c.strokeStyle=hit>0?'#fff200':'#ffffff';c.stroke();
    c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.13)';for(const r of[42,36,30,24]){c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();}c.rotate(b*.95);c.fillStyle='#ff2f7a';c.beginPath();c.arc(0,0,18,0,TAU);c.fill();c.fillStyle='#fff200';c.fillRect(3,-3,12,6);c.fillStyle='#0a0a0f';c.beginPath();c.arc(0,0,3,0,TAU);c.fill();
    c.fillStyle='rgba(255,255,255,.12)';for(const a of[.5,.5+Math.PI]){c.beginPath();c.moveTo(0,0);c.arc(0,0,46,a,a+.35);c.closePath();c.fill();}c.restore();
    // Einzähler, Urteil, Punkte
    if(b<D.b0-.2){const n=Math.ceil(D.b0-b);if(n>=1&&n<=4){const f=1-((D.b0-b)%1);c.globalAlpha=clamp(1.3-f,0,1);txt(String(n),cx,420,Math.round(54+f*22),'#ffffff');c.globalAlpha=1;}}
    if(D.msg){const q=(D.t-D.msg.at)/34;if(q<1){c.globalAlpha=1-q*q;txt(D.msg.t,cx,478-q*26,Math.round(24+Math.max(0,1-q*5)*16),D.msg.c);c.globalAlpha=1;}}}
  D.n.forEach((n,i)=>{const x=cx+(i-3.5)*34,y=672;c.beginPath();c.arc(x,y,9,0,TAU);c.fillStyle=n.r==='p'?'#fff200':n.r==='g'?'#28e07a':n.r==='m'?'#7a1a2c':'rgba(255,255,255,.14)';c.fill();c.lineWidth=2;c.strokeStyle=n.r?'#ffffff':'rgba(255,255,255,.4)';c.stroke();});
  // Kopf
  if(D.ph==='play'){const a=clamp(D.t/14,0,1);c.globalAlpha=a;c.save();c.translate(640,60);c.transform(1,0,-.12,1,0,0);txt('RIG-DJ',3,4,44,'#0a0412','center',false);txt('RIG-DJ',0,0,44,'#ff2f7a');c.restore();const s=isTouch?'TIPPE, WENN DIE WELLEN DIE PLATTE TREFFEN':GPD.seen?'A DRÜCKEN, WENN DIE WELLEN DIE PLATTE TREFFEN':'LEERTASTE, WENN DIE WELLEN DIE PLATTE TREFFEN';txt(s,640,104,12,'#ffffff');
    uiPanel(1030,90,226,46,'#5a4a7a');txt('ÜBERSPRINGEN',1143,107,9,'#ffffff');txt(isTouch?'TIPPEN':'ENTER / START',1143,124,6,'#c8b8e8');c.globalAlpha=1;}
  else if(D.rank&&D.rt>0){const t=D.rt,a=clamp(t/8,0,1),k=1+Math.max(0,1-t/9)*1.1;c.globalAlpha=a;c.save();c.translate(640,500);c.scale(k,k);const F=52;let fs=F;c.font=fs+'px '+FONT;const w=c.measureText(tr(D.rank[0])).width;if(w>1080)fs=Math.floor(fs*1080/w);txt(D.rank[0],4,5,fs,'#0a0412','center',false);txt(D.rank[0],0,0,fs,D.rank[1]);c.restore();
    if(t>12){c.globalAlpha=clamp((t-12)/8,0,1);const L=[tr('PERFEKT')+' '+D.perf+' · '+tr('GUT')+' '+D.good+(D.miss?' · '+tr('DANEBEN')+' '+D.miss:'')];txt(L[0],640,562,13,'#ffffff');const M=[];if(D.sup)M.push(tr('SUPER-LADUNG')+' +'+D.sup+' %');if(D.extra)M.push(tr(D.extra>1?'2 EXTRA-GESCHENKE VOM PARTYVOLK':'1 EXTRA-GESCHENK VOM PARTYVOLK'));txt(M.length?M.join(' · '):tr('NÄCHSTES MAL KLAPPT’S'),640,604,14,M.length?'#28e07a':'#c8b8e8');}c.globalAlpha=1;}
  c.restore();let f=Math.max(0,1-D.t/20);if(D.ph==='res'&&D.rt>84)f=Math.max(f,(D.rt-84)/14);if(f>0){ctx.fillStyle='rgba(0,0,0,'+f+')';ctx.fillRect(0,0,1280,720);}}
{const st=document.createElement('style');st.textContent='body.dj32on #pad{display:none!important}body.dj32on #hL,body.dj32on #hC,body.dj32on #weap,body.dj32on #supers,body.dj32on #style26,body.dj32on #vm14,body.dj32on #snd{opacity:0!important;pointer-events:none!important}';document.head.appendChild(st);}
// ---------- 3) Fenster im Handy-Querformat: kompakt, wenig Scrollen ----------
{const st=document.createElement('style');st.id='st32c';const W='html body #tr30,html body #ws28,html body #vg31',A=s=>['#tr30','#ws28','#vg31'].map(q=>'html body '+q+' '+s).join(',');st.textContent=
'@media (max-height:460px) and (min-width:560px){'+W+'{padding:3px}'+
A('.p26i')+'{width:100%;max-width:none;max-height:calc(100vh - 6px);max-height:calc(100dvh - 6px);padding:5px 9px 6px;gap:4px;position:relative;border-radius:12px}'+
A('.p26h')+'{font-size:19px;line-height:1.1;text-align:left;padding-right:120px;letter-spacing:.05em}'+
A('.w28x')+'{position:absolute;top:4px;right:7px;margin:0;font-size:11px;padding:.45em 1.1em;min-height:27px;line-height:1.1}'+
'html body #tr30 .tr30say,html body #ws28 .w28sub,html body #vg31 .vg31sub{display:none}'+
// Händler
'html body #tr30 .tr30m{position:absolute;top:9px;right:118px;font-size:13px;margin:0}html body #tr30 .tr30g{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}'+
'html body #tr30 .tr30r{padding:4px 7px 5px;gap:1px;font-size:8px;line-height:1.25;border-radius:9px;border-left-width:3px}html body #tr30 .tr30r h4{font-size:13px;line-height:1.05;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}'+
'html body #tr30 .tr30r .w28ing{gap:4px;flex-wrap:nowrap}html body #tr30 .tr30r .w28ing canvas{width:20px;height:20px}html body #tr30 .tr30r .w28st{letter-spacing:.02em;font-size:7.5px;line-height:1.15}'+
'html body #tr30 .tr30r .tb{margin-top:auto;font-size:10px;padding:.42em .3em;min-height:25px;line-height:1.1}html body #tr30 .w28note{font-size:7.5px;line-height:1.25}'+
'html body #tr30 .tq32{padding:3px 8px;gap:1px 8px;border-width:1.5px;border-radius:10px}html body #tr30 .tq32>canvas{width:32px;height:32px}html body #tr30 .tq32m{gap:0}html body #tr30 .tq32m b{font-size:11.5px}html body #tr30 .tq32t{font-size:8.5px;line-height:1.2}html body #tr30 .tq32w{font-size:10px}html body #tr30 .tq32w canvas{width:15px;height:15px}'+
'html body #tr30 .tq32b{flex-direction:row}html body #tr30 .tq32b .tb{font-size:10px;padding:.5em .8em;min-height:27px}html body #tr30 .tq32r{font-size:8px;line-height:1.1}'+
A('.w28msg')+'{font-size:10.5px;min-height:0}'+A('.w28msg:not(:empty)')+'{padding:3px 8px}'+
// Hexenküche und Schrott-Schrauber
'html body #ws28 .w28tabs{position:absolute;top:4px;right:112px;gap:4px;margin:0;flex-wrap:nowrap}html body #ws28 .w28tabs .tb{font-size:9px;padding:.5em .8em;min-height:27px}html body #ws28 .w28body{gap:4px}html body #ws28 .w28inv{gap:3px;justify-content:flex-start}'+
'html body #ws28 .w28c{padding:1px 6px 1px 1px;font-size:8px;gap:2px;min-height:21px}html body #ws28 .w28c canvas{width:19px;height:19px}'+
'html body #ws28 .w28pot{padding:2px;gap:6px;border-radius:10px}html body #ws28 .w28slot{width:34px;height:34px;font-size:15px}html body #ws28 .w28slot canvas{width:30px;height:30px}html body #ws28 .w28pot .tb{font-size:11px;padding:.45em 1.1em;min-height:29px}'+
'html body #ws28 .w28grid{grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}html body #ws28.shop .w28grid{grid-template-columns:repeat(6,minmax(0,1fr))}'+
'html body #ws28 .w28r{padding:3px 5px 4px;gap:1px;font-size:7.4px;line-height:1.2;border-radius:8px;border-left-width:3px}html body #ws28 .w28r h4{font-size:11.5px;line-height:1.05;letter-spacing:.02em;overflow-wrap:anywhere}html body #ws28 .w28st{font-size:8px;line-height:1;letter-spacing:.08em}'+
'html body #ws28 .w28ing{gap:2px}html body #ws28 .w28ing canvas{width:16px;height:16px}html body #ws28 .w28w .w28wi{width:60px;height:30px}html body #ws28 .w28w .tb{margin-top:auto;font-size:8.5px;padding:.45em .2em;min-height:24px;line-height:1.1}'+
'html body #ws28 .p26s{font-size:7.8px;line-height:1.25}html body #ws28 h4.vg31h{margin:1px 0 0;font-size:10px}html body #ws28 .w29v{margin:0 .5em 0 0}'+
// Vorglühen
'html body #vg31 .vg31grid{gap:7px}html body #vg31 .vg31w{width:min(100%,136px)}html body #vg31 .vg31go{position:absolute;top:4px;right:7px;margin:0;font-size:12px;padding:.42em 1.1em;min-height:27px;line-height:1.1}html body #vg31 .p26h{padding-right:170px}'+
'html body #vg31 .vg31c{gap:2px}html body #vg31 .vg31bd{min-height:0;font-size:7.5px;line-height:1.2}html body #vg31 .vg31take{font-size:12px!important;padding:.45em .8em!important;min-height:30px}html body #vg31 .vg31rk{font-size:10px;gap:8px}html body #vg31 .vg31lb{margin-top:3px;font-size:9px}'+
'html body #vg31 .vg31bag{max-height:none}html body #vg31 .w28c{font-size:8.5px;padding:1px 7px 1px 1px}html body #vg31 .w28c canvas{width:24px;height:24px}html body #vg31 .vg31hero{padding:2px 5px 2px 2px}html body #vg31 .p26s{font-size:7.5px;line-height:1.25}}';
document.head.appendChild(st);}
// ---------- 4) Tippen zum Hinlaufen (freies Tek-Gelände) ----------
const TW32={on:false,o:null,x:0,z:0,p:[],i:0,tk:0,lx:0,lz:0,bad:0,g:null,ge:null,t0:0,C:26};
const _tw32=T3?new T3.Vector3():null;
function tw32Ok(){return tsfOn()&&ev.phase==='roam'&&state==='PLAY'&&!UI28.open&&!TR30.open&&!VG31.open&&!!G3.cam;}
function tw32Off(){TW32.on=false;TW32.o=null;TW32.p=[];}
// Bildpunkt (1280×720) → Punkt auf dem Boden
function tw32Ground(X,Y){const c=G3.cam;_tw32.set(X/640-1,1-Y/360,.5).unproject(c);const p=c.position,dx=_tw32.x-p.x,dy=_tw32.y-p.y,dz=_tw32.z-p.z;if(dy>-1e-5)return null;const k=-p.y/dy;return[p.x+dx*k,p.z+dz*k];}
// Raster des Geländes (belegt = Bäume, Stände, Anlagen, Techies)
function tw32Grid(){const W=TW32;if(W.g&&W.ge===ev)return W.g;const C=W.C,nx=Math.floor((TSF.X1-TSF.X0)/C)+1,nz=Math.floor((TSF.Z1-TSF.Z0)/C)+1,b=new Uint8Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)b[j*nx+i]=tsfHit(TSF.X0+i*C,TSF.Z0+j*C,15)?1:0;W.ge=ev;return W.g={nx,nz,b};}
function tw32Free(ax,az,bx,bz){const d=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.ceil(d/8));for(let i=1;i<n;i++)if(tsfHit(ax+(bx-ax)*i/n,az+(bz-az)*i/n,13.5))return false;return true;}
// Weg suchen (A* auf dem Raster), danach unnötige Ecken entfernen; near = so nah an das Ziel heran genügt
function tw32Path(x0,z0,x1,z1,near){const G=tw32Grid(),C=TW32.C,{nx,nz,b}=G,N=nx*nz,ci=x=>clamp(Math.round((x-TSF.X0)/C),0,nx-1),cj=z=>clamp(Math.round((z-TSF.Z0)/C),0,nz-1),X=i=>TSF.X0+(i%nx)*C,Z=i=>TSF.Z0+((i/nx)|0)*C;
  const nearest=(x,z)=>{let k=-1,bd=1e9;const i0=ci(x),j0=cj(z);for(let r=0;r<14&&k<0;r++)for(let j=j0-r;j<=j0+r;j++)for(let i=i0-r;i<=i0+r;i++){if(Math.max(Math.abs(i-i0),Math.abs(j-j0))!==r||i<0||j<0||i>=nx||j>=nz||b[j*nx+i])continue;const d=Math.hypot(TSF.X0+i*C-x,TSF.Z0+j*C-z);if(d<bd){bd=d;k=j*nx+i;}}return k;};
  const s=nearest(x0,z0),t=nearest(x1,z1);if(s<0||t<0)return null;if(!near&&tw32Free(x0,z0,x1,z1)&&!tsfHit(x1,z1,13.5))return[[x1,z1]];
  const g=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),done=new Uint8Array(N),open=[s];g[s]=0;const h=i=>Math.hypot(X(i)-X(t),Z(i)-Z(t))/C;let end=-1,it=0;
  while(open.length&&it++<N){let m=0,mf=1e9;for(let q=0;q<open.length;q++){const f=g[open[q]]+h(open[q]);if(f<mf){mf=f;m=q;}}const c=open[m];open[m]=open[open.length-1];open.pop();if(done[c])continue;done[c]=1;if(c===t||(near&&Math.hypot(X(c)-x1,Z(c)-z1)<near)){end=c;break;}
    const i=c%nx,j=(c/nx)|0;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const a=i+di,e=j+dj;if(a<0||e<0||a>=nx||e>=nz)continue;const k=e*nx+a;if(b[k]||done[k])continue;if(di&&dj&&(b[j*nx+a]||b[e*nx+i]))continue;const w=g[c]+(di&&dj?1.4142:1);if(w<g[k]){g[k]=w;from[k]=c;open.push(k);}}}
  if(end<0)return null;const L=[];for(let c=end;c>=0;c=from[c])L.push([X(c),Z(c)]);L.reverse();if(!near&&!tsfHit(x1,z1,13.5))L.push([x1,z1]);
  const out=[];let ax=x0,az=z0,i=0;while(i<L.length){let j=L.length-1;while(j>i&&!tw32Free(ax,az,L[j][0],L[j][1]))j--;out.push(L[j]);ax=L[j][0];az=L[j][1];i=j+1;}return out;}
function tw32Go(x,z,o){const W=TW32,p=tw32Path(P.x,TSF.hz,x,z,o?46:0);if(!p||!p.length){tw32Off();return false;}Object.assign(W,{on:true,o:o||null,x:o?x:p[p.length-1][0],z:o?z:p[p.length-1][1],p,i:0,tk:0,lx:P.x,lz:TSF.hz,bad:0,t0:T});P.dance=false;return true;}
function tw32Dir(){const W=TW32;W.tk++;
  // Ziel bewegt sich (Händler, Hunde): Weg nachziehen
  if(W.o&&W.o.x!==undefined&&W.tk%24===0){const oz=W.o.z===undefined?W.z:W.o.z;if(Math.hypot(W.o.x-W.x,oz-W.z)>26){const t0=W.t0,bad=W.bad;if(!tw32Go(W.o.x,oz,W.o))return[0,0];W.t0=t0;W.bad=bad;W.tk=1;}}
  if(W.o&&Math.hypot((W.o.x||0)-P.x,(W.o.z===undefined?W.z:W.o.z)-TSF.hz)<52){tw32There();return[0,0];}
  if(W.tk%36===0){if(Math.hypot(P.x-W.lx,TSF.hz-W.lz)<12){const o=W.o,n=W.bad+1,t0=W.t0;if(n>3||!tw32Go(o?o.x:W.x,o?(o.z===undefined?W.z:o.z):W.z,o)){tw32Off();return[0,0];}W.bad=n;W.t0=t0;W.tk=1;}else W.bad=0;W.lx=P.x;W.lz=TSF.hz;}
  let q=W.p[W.i];while(q&&Math.hypot(q[0]-P.x,q[1]-TSF.hz)<(W.i<W.p.length-1?13:5.5)){W.i++;q=W.p[W.i];}if(!q){tw32There();return[0,0];}
  const dx=q[0]-P.x,dz=q[1]-TSF.hz,l=Math.hypot(dx,dz)||1,last=W.i===W.p.length-1&&!W.o,m=last?clamp(.3+l/34,.3,1):1;return[dx/l*m,dz/l*m];}
function tw32There(){const o=TW32.o;tw32Off();if(!o||!ev||ev.phase!=='roam')return;const t=tsTargets(ev).find(q=>q.o===o);if(t&&tsfD(o)<78){ev.near=t;tsInteract();}}
{const _i=tsfIn;tsfIn=function(){const m=_i.apply(this,arguments);if(!TW32.on)return m;if(!tw32Ok()||Math.hypot(m[0],m[1])>.05){tw32Off();return m;}return tw32Dir();};}
// Maße der Übersichtskarte (wie in tsfMap)
function tw32Map(){const W0=TSF.X0-40,W1=TSF.X1+40,Zt=TSF.Z0-60,Zb=TSF.Z1+40,mw=isTouch?330:480,mh=Math.round(mw*(Zb-Zt)/(W1-W0)*1.6),mx=isTouch?28:640-mw/2,my=isTouch?70:720-mh-16;return{W0,W1,Zt,Zb,mw,mh,mx,my};}
function tw32Tap(X,Y){const e=ev;if(!tw32Ok())return false;
  const M=tw32Map();if(X>M.mx-8&&X<M.mx+M.mw+8&&Y>M.my-8&&Y<M.my+M.mh+8){tw32Go(clamp(M.W0+(X-M.mx)/M.mw*(M.W1-M.W0),TSF.X0+14,TSF.X1-14),clamp(M.Zt+(Y-M.my)/M.mh*(M.Zb-M.Zt),TSF.Z0+14,TSF.Z1-14),null);try{SFX.tick();}catch(_){}return true;}
  if(X>920&&Y>90&&Y<148+e.qs.length*34)return true;// Aufgabenliste
  let best=null,bd=1;for(const t of tsTargets(e)){const o=t.o;if(!o||o.x===undefined)continue;const p=tsScr(o.x,42,o.z);if(!p.ok)continue;const d=Math.hypot((X-p.x)/62,(Y-p.y)/86);if(d<bd){bd=d;best=t;}}
  if(best){if(tsfD(best.o)<72){tw32Off();e.near=best;tsInteract();}else{tw32Go(best.o.x,best.o.z===undefined?TSF.hz:best.o.z,best.o);try{SFX.tick();}catch(_){}}return true;}
  const g=tw32Ground(X,Y);if(!g)return false;if(tw32Go(clamp(g[0],TSF.X0+14,TSF.X1-14),clamp(g[1],TSF.Z0+14,TSF.Z1-14),null))try{SFX.tick();}catch(_){}return true;}
{const _t=tsTap;tsTap=function(x,y){const e=ev;if(!(e&&e.type==='teksite'&&tw32Ok()))return _t.apply(this,arguments);const X=x*2,Y=y*2;for(const b of e.btns||[])if(X>=b.x&&X<=b.x+b.w&&Y>=b.y&&Y<=b.y+b.h){tw32Off();b.f();return;}
  if(!tw32Tap(X,Y))return _t.apply(this,arguments);};}
// Kurz antippen in der Joystick-Zone zählt auch als Tippen auf den Boden
{let q=null;const z=$('joyZone');if(z){z.addEventListener('pointerdown',e=>{q=tw32Ok()?{id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),m:0}:null;});z.addEventListener('pointermove',e=>{if(q&&e.pointerId===q.id)q.m=Math.max(q.m,Math.hypot(e.clientX-q.x,e.clientY-q.y));});
  z.addEventListener('pointerup',e=>{const p=q;q=null;if(!p||p.id!==e.pointerId||p.m>12||performance.now()-p.t>300||!tw32Ok())return;const b=toBuf(e);tsTap(b.x,b.y);});}}
// Ziel-Ring und Wegpunkte
function tw32HUD(){const W=TW32;if(!W.on||!tw32Ok())return;const o=W.o,x=o?o.x:W.x,z=o&&o.z!==undefined?o.z:W.z,t=T-W.t0,c=ctx;c.save();c.lineJoin='round';
  let ax=P.x,az=TSF.hz,ac=18;for(let i=W.i;i<W.p.length;i++){const q=W.p[i],l=Math.hypot(q[0]-ax,q[1]-az);while(ac<l){const s=tsScr(ax+(q[0]-ax)*ac/l,0,az+(q[1]-az)*ac/l);if(s.ok){c.globalAlpha=.75;c.fillStyle='#fff200';c.beginPath();c.ellipse(s.x,s.y,4.6,2.9,0,0,TAU);c.fill();}ac+=26;}ac-=l;ax=q[0];az=q[1];}
  for(const[r,a,w]of[[17+Math.max(0,1-t/12)*22+Math.sin(T*.16)*1.6,.95,4],[9,.45,2]]){c.globalAlpha=a;c.strokeStyle=o?'#28e07a':'#fff200';c.lineWidth=w;c.beginPath();for(let i=0;i<=26;i++){const an=i/26*TAU,s=tsScr(x+Math.cos(an)*r,0,z+Math.sin(an)*r);if(i)c.lineTo(s.x,s.y);else c.moveTo(s.x,s.y);}c.closePath();c.stroke();}
  c.restore();}
{const _d=drawTekSiteHUD;drawTekSiteHUD=function(){if(TW32.on)try{tw32HUD();}catch(_){}const e=ev,r0=e?e.roam0:undefined;let r;
  // eigener Steuerungs-Hinweis statt des alten
  if(e&&e.free)e.roam0=undefined;try{r=_d.apply(this,arguments);}finally{if(e&&e.free&&r0!==undefined)e.roam0=r0;}
  try{if(e&&e.type==='teksite'&&e.free&&tsfOn()&&e.phase==='roam'&&r0!==undefined){const t=e.t-r0;if(t<520){const s=isTouch?'BODEN ANTIPPEN = HINLAUFEN · JOYSTICK = FREI LAUFEN':'AUF DEN BODEN KLICKEN = HINLAUFEN · WASD / PFEILE / STICK = FREI LAUFEN';ctx.save();ctx.globalAlpha=clamp(Math.min(t/20,(520-t)/40),0,1);ctx.font='10px '+FONT;const w=ctx.measureText(tr(s)).width+60;uiPanel(640-w/2,544,w,44,'#00e5ff');txt(s,640,566,10,'#ffffff');ctx.restore();}}}catch(_){}return r;};}
{const _f=tsfOff;tsfOff=function(){tw32Off();TW32.g=null;TW32.ge=null;return _f.apply(this,arguments);};}
