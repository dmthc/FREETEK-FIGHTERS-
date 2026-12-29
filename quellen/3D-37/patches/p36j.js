// ================= Stand 3D-36 · Zwischensequenzen, Teil 10: VORBAU (Kulissen, Figuren und Grafikprogramme entstehen vor der Szene, nicht mitten im Bild) =================
// Früher fror das Bild beim ersten Szenenbeginn ein, weil alles auf einmal gemalt, gebaut und übersetzt wurde. Jetzt läuft das in kleinen
// Häppchen: für die erste Szene direkt nach dem Start der Tour (mit Ladebalken), für spätere Szenen kurz vor dem Aufblenden.
const VB36={on:!(typeof window!=='undefined'&&window.OHNE_VORBAU),f:{},L:[],W:0,d:0,an:0,id:null,t0:0,el:null,K:new Set(),m:[],rt:null,cam:null,warm:0};
const SZ36={schule:{s:['saal','hof'],f:['andi','jess','dimitri','marvin','bassmann'],p:['lampe','schluessel','latte','span']},
  urbex:{s:['zaun'],f:['jess','andi','dimitri','marvin','bassmann','urbex'],p:['rucksack','stirn','kamera','pfahl36','dose36','laub']},
  plan:{s:['haus','hof'],f:['jess','andi','dimitri','marvin','bassmann','kalle'],p:['flasche']},
  kalle:{s:['haus'],f:['jess','andi','dimitri','marvin','kalle'],p:['geld','flasche','glas']},
  einbruch:{s:['hinter'],f:['jess','andi','dimitri','marvin'],p:['lampe','schneider']},
  keller:{s:['keller','hinter'],f:['jess','andi','dimitri','marvin'],p:['kiste','handy','flasche']},
  zaun:{s:['hinter'],f:['jess','andi','dimitri','marvin'],p:['schneider']},
  versteck:{s:['saal'],f:['jess','andi','dimitri','marvin'],p:['sucher','noten','funke']},
  holz:{s:['saal'],f:['jess','andi','dimitri','marvin'],p:['lampe','schrauber','paneel']},
  s35flucht:{s:['hof'],f:['jess','andi','dimitri','marvin','bassmann'],p:['platte']}};
const TX36={saal:['dielen','beton','putz','paneel'],hof:['asphalt','ziegel','fliese','beton','putz','dielen'],zaun:['gras','asphalt','ziegel','beton','dielen'],haus:['gras','putz','fliese','tapete','dach','ziegel','beton'],hinter:['beton','ziegel'],keller:['beton','ziegel','kalk','putz']};
// ---------- Aufwärmen der Grafikkarte: winzige Probebilder, je Grafikprogramm eins ----------
const vb36Mat=o=>Array.isArray(o.material)?o.material:[o.material];
function vb36Key(o,m){let k='';try{k=m.customProgramCacheKey?m.customProgramCacheKey():'';}catch(e){}return[m.type,k.length>90?k.length+k.slice(0,60):k,m.map?1:0,m.normalMap?1:0,m.envMap?1:0,m.alphaMap?1:0,m.side,m.transparent?1:0,m.alphaTest>0?1:0,m.vertexColors?1:0,m.fog?1:0,m.blending,m.flatShading?1:0,o.isInstancedMesh?1:0,o.isSkinnedMesh?1:0,o.isSprite?1:0,o.isPoints?1:0,o.castShadow?1:0,m.isShaderMaterial?m.fragmentShader.length:0].join('|');}
function vb36Bild(obj,L){if(!L.length)return;const R=G3.R,S=S35.sc,B=1<<30;if(!VB36.rt){const z=PP.rt,t=VB36.rt=ppRT(8,8,z?z.texture.type:PP.hdr?T3.HalfFloatType:T3.UnsignedByteType,{depthBuffer:true});if(z&&z.depthTexture){const d=t.depthTexture=new T3.DepthTexture(8,8);d.type=z.depthTexture.type;d.minFilter=d.magFilter=T3.NearestFilter;}VB36.cam=new T3.PerspectiveCamera(60,1,1,9000);VB36.cam.position.set(0,120,700);VB36.cam.layers.mask=B;VB36.cam.updateMatrixWorld();}
  const fremd=!obj.parent;if(fremd)S.add(obj);const zu=[];const alt=[],li=[];S.traverse(o=>{if(o.isLight){li.push([o,o.layers.mask]);o.layers.mask|=B;}});
  for(const o of L){alt.push([o,o.layers.mask,o.frustumCulled,o.isInstancedMesh?o.count:-1]);o.layers.mask=B;o.frustumCulled=false;if(o.isInstancedMesh&&!o.count)o.count=1;for(let q=o;q&&q!==S;q=q.parent)if(!q.visible){zu.push(q);q.visible=true;}}
  const tg=R.getRenderTarget(),sm=R.shadowMap,au=sm.autoUpdate,ac=R.autoClear;try{sm.autoUpdate=false;sm.needsUpdate=true;R.autoClear=true;R.setRenderTarget(VB36.rt);R.render(S,VB36.cam);}finally{R.autoClear=ac;sm.autoUpdate=au;R.setRenderTarget(tg);for(const[o,m,f,n]of alt){o.layers.mask=m;o.frustumCulled=f;if(n>=0)o.count=n;}for(const[o,m]of li)o.layers.mask=m;for(const q of zu)q.visible=false;if(fremd)S.remove(obj);}}
// Aufgaben für ein Objekt: Texturen einzeln hochladen, je neues Programm ein Probebild, zum Schluss alles übrige
function vb36Warm(obj){const T=new Set(),P=[],A=[];if(!obj||!G3.R)return A;obj.traverse(o=>{if(!o.material||!(o.isMesh||o.isSprite||o.isPoints||o.isLine))return;for(const m of vb36Mat(o)){for(const k of['map','normalMap','alphaMap','emissiveMap','bumpMap'])if(m[k]&&m[k].isTexture&&!m[k].isRenderTargetTexture)T.add(m[k]);const k=vb36Key(o,m);if(!VB36.K.has(k)){VB36.K.add(k);P.push(o);}}});
  for(const t of T)A.push(()=>G3.R.initTexture(t));for(const o of P)A.push(()=>vb36Bild(obj,[o]));const N=[];obj.traverse(o=>{if((o.isMesh||o.isSprite||o.isPoints||o.isLine)&&o.material)N.push(o);});for(let i=0;i<N.length;i+=36){const q=N.slice(i,i+36);A.push(()=>vb36Bild(obj,q));}return A;}
// ---------- Aufgabenliste je Szene ----------
const vb36Plus=(w,f)=>{VB36.L.push({w,f});VB36.W+=w;};
function vb36Liste(id){const Z=SZ36[id];VB36.L=[];VB36.W=0;VB36.d=0;if(!Z)return;const low=G3.q==='niedrig'||G3.q==='test';
  vb36Plus(1,()=>{buildStoryBG();s35Init();});const tx=new Set();for(const n of Z.s)if(!S35.sets[n])for(const k of TX36[n]||[])if(!X36[k])tx.add(k);for(const k of tx){vb36Plus(4,()=>{T36[k]();});if(!low)vb36Plus(1,()=>{X36[k].n;});}
  for(const n of Z.s)if(!S35.sets[n])vb36Plus(4,()=>{const G=new T3.Group();G.userData.L={};B35[n](G,G.userData);S35.sets[n]=G;});
  for(const h of Z.f)if(!S35.F[h])vb36Plus(6,()=>{s35A(h).fig();});
  for(const n of Z.s)vb36Plus(7,()=>vb36Warm(S35.sets[n]));for(const h of Z.f)vb36Plus(3,()=>vb36Warm(s35A(h).fig().grp));
  vb36Plus(2,()=>{const A=[];for(const k of Z.p)if(P35[k]){const m=s35Prop(k);for(const f of vb36Warm(m))A.push(f);}return A;});
  if(typeof vb36Extra==='function')vb36Plus(2,()=>vb36Extra(id));
  if(!low)for(const n of Z.s.slice().reverse())vb36Plus(2,()=>{s35Set(n);});}
function vb36Start(id){if(!VB36.on||VB36.f[id]||!SZ36[id]||!T3||!G3.on||!G3.ok||!G3.R||!S35.on||!C32.on||(VB36.an&&VB36.id===id))return;VB36.id=id;VB36.an=1;VB36.neu=1;VB36.t0=performance.now();VB36.hi=0;}
function vb36Ende(){VB36.an=0;VB36.L=[];if(VB36.id)VB36.f[VB36.id]=1;VB36.warm=1;if(VB36.el){VB36.el.remove();VB36.el=null;}if(typeof STA!=='undefined'&&STA)STA.lastT=undefined;}
// Rückmeldung der Grafikkarte: höchstens zwei Häppchen Vorsprung, sonst staut sich alles und das erste Szenenbild friert ein
function vb36Marke(){const g=G3.R&&G3.R.getContext();if(!g||!G3.R.capabilities.isWebGL2||!g.fenceSync)return;try{const m=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);if(m){g.flush();VB36.m.push([m,performance.now()]);}}catch(e){}}
function vb36Offen(){const g=G3.R&&G3.R.getContext();while(VB36.m.length){const[m,t]=VB36.m[0];let f=true;try{f=g.getSyncParameter(m,g.SYNC_STATUS)===g.SIGNALED||performance.now()-t>6000;if(f)g.deleteSync(m);}catch(e){f=true;}if(!f)break;VB36.m.shift();}return VB36.m.length;}
function vb36Balken(){let d=VB36.el;if(!d){d=VB36.el=document.createElement('div');d.id='load32';d.className='vb36';d.innerHTML='<div><b></b><div class="lbar"><i></i></div><span></span></div>';d.querySelector('b').textContent='FREETEK FIGHTERS 3D';d.querySelector('i').style.animation='none';document.body.appendChild(d);}
  VB36.hi=Math.max(VB36.hi||0,VB36.d/(VB36.W||1));d.querySelector('i').style.width=Math.round(4+96*VB36.hi)+'%';d.querySelector('span').textContent=tr('DIE KULISSE WIRD AUFGEBAUT')+' … '+Math.round(100*VB36.hi)+' %';}
// Ein Bild lang bauen (höchstens etwa 30 ms, mindestens eine Aufgabe)
function vb36Zug(){const t0=performance.now();if(VB36.neu){if(VB36.neu===1&&!S35.sc){VB36.neu=2;VB36.d=0;VB36.W=1;vb36Balken();return;}VB36.neu=0;vb36Liste(VB36.id);}
  const offen=vb36Offen();if(VB36.L.length&&offen<3){
    while(VB36.L.length){const q=VB36.L.shift();let A=null;try{A=q.f();}catch(e){console.warn('Vorbau 3D-36',e);}if(Array.isArray(A)&&A.length){const w=q.w/A.length;VB36.L.unshift(...A.map(f=>({w,f})));}else VB36.d+=q.w;if(performance.now()-t0>30)break;}
    vb36Marke();}
  if(!VB36.L.length&&!vb36Offen()){vb36Ende();return;}
  if(performance.now()-VB36.t0>=260||VB36.el)vb36Balken();}
{const _s=step;step=function(){if(VB36.an)return;return _s.apply(this,arguments);};}
{const _r=render;render=function(){if(VB36.an){if(state!=='PLAY'){vb36Ende();VB36.f[VB36.id]=0;}else{vb36Zug();if(VB36.an)return;}}return _r.apply(this,arguments);};}
{const _d=startDlg;startDlg=function(){const r=_d.apply(this,arguments);if(typeof ev!=='undefined'&&ev&&ev.type==='dlg'&&s35Is(ev))vb36Start(ev.id);return r;};}
{const _t=startTour;startTour=function(cont){const r=_t.apply(this,arguments);if(typeof STORY!=='undefined'&&STORY&&STORY.stage===0&&state==='PLAY')vb36Start(ev&&ev.type==='dlg'&&SZ36[ev.id]?ev.id:'schule');return r;};}
// ---------- Aufräumen: Ist das Holz im Bunker (oder geht es zurück ins Menü), gibt das Spiel den Grafikspeicher der Kulissen wieder frei ----------
function vb36Raus(){VB36.warm=0;VB36.f={};VB36.K.clear();const T=new Set(),M=new Set();const tex=m=>{for(const k of['map','normalMap','alphaMap','emissiveMap','bumpMap'])if(m[k]&&m[k].isTexture&&!m[k].isRenderTargetTexture)T.add(m[k]);};
  const alt=new Set();for(const n in S35.sets){const G=S35.sets[n];G.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)for(const m of vb36Mat(o)){M.add(m);tex(m);}});const rt=G.userData.env36;if(rt&&rt.texture){alt.add(rt.texture);rt.dispose();}G.userData.env36=undefined;}
  for(const k in S35.P)S35.P[k].traverse(o=>{if(o.geometry)o.geometry.dispose();});for(const k in M35X){const m=M35X[k];if(!m)continue;if(m.isTexture)T.add(m);else if(m.isMaterial){M.add(m);tex(m);if(m.envMap&&alt.has(m.envMap))m.envMap=v35Env();}}
  for(const k in X36){T.add(X36[k].c);if(X36[k]._n)T.add(X36[k]._n);}for(const t of T)t.dispose();for(const m of M)m.dispose();for(const h in S35.F){const o=S35.F[h];if(o&&o.mesh&&o.mesh.geometry)o.mesh.geometry.dispose();}S35.envN=null;}
setInterval(()=>{if(!VB36.warm||VB36.an)return;const weg=state==='MENU'||(state==='PLAY'&&typeof STORY!=='undefined'&&STORY&&STORY.stage>0&&!s35Is(ev));if(!weg){VB36.w=0;return;}if(++VB36.w>=3){VB36.w=0;try{vb36Raus();}catch(e){console.warn('Aufräumen 3D-36',e);}}},1500);
if(typeof window!=='undefined'&&!window.PRUEF36){const _g=g3Init;g3Init=function(){const r=_g.apply(this,arguments);if(G3.R&&G3.R.debug)G3.R.debug.checkShaderErrors=false;return r;};}
