// ================= Stand 3D-36 · Teil D: TON DER ZWISCHENSEQUENZEN (Stimmen, Geräusche, Räume, Schleich-Musik) =================
// Stimmen: künstlich erzeugt mit dem frei nutzbaren Sprachmodell Supertonic 3 (Supertone, OpenRAIL-M). Alle Stimmen sind erfundene Mischungen und ahmen keine echte Person nach.
// Geräusche: Aufnahmen unter CC0 (Kenney, OpenGameArt, Freesound), Musik und Raumhall selbst berechnet.
// Die Daten liegen im Artefakt als eigene Dateien ton/…json, in der Ein-Datei-Fassung als Textblöcke ton-…. Fehlt etwas, laufen die alten berechneten Geräusche und die Untertitel weiter.
const TN36={an:true,D:{},P:{},buf:new Map(),q:[],bz:0,amb:null,raum:'',lz:'',V:null,alarm:0,pol:0,eule:9,al:0,mus:''};
try{TN36.an=localStorage.getItem('ff36Stimme')!=='0';}catch(e){}
function ton36Tag(id){return document.getElementById('ton-'+id);}
function ton36Get(id){if(TN36.P[id])return TN36.P[id];const e=ton36Tag(id);if(!e)return TN36.P[id]=Promise.resolve(null);const src=e.dataset.src;
  const fertig=D=>{if(!D)return null;TN36.D[id]=D;if(D.l){D.i=new Map();D.l.forEach((z,n)=>{z.n=n;D.i.set(z.w+'|'+z.t,z);});}return D;};
  if(!src)return TN36.P[id]=new Promise(r=>setTimeout(()=>{try{r(fertig(JSON.parse(e.textContent)));}catch(x){r(null);}},0));
  return TN36.P[id]=(async()=>{for(let i=0;i<3;i++){try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),45000);try{const r=await fetch(src,{signal:ac.signal});if(!r.ok)throw new Error('HTTP '+r.status);return fertig(await r.json());}finally{clearTimeout(tm);}}catch(x){console.warn('Ton-Datei',id,x&&x.message);}await new Promise(r=>setTimeout(r,600+i*2000));}TN36.P[id]=null;return null;})();}
const ton36Sprache=()=>ton36Tag('st_'+LANG)?'st_'+LANG:'';
function ton36Laden(){ton36Get('ger');const s=ton36Sprache();if(TN36.an&&s)ton36Get(s);}
// ---------- Entpacken: ein Klang nach dem anderen, im Leerlauf ----------
function dek36(b64){return new Promise((ok,no)=>{const a=AU.ctx;if(!a)return no(new Error('kein Ton'));const s=atob(b64),n=s.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=s.charCodeAt(i);try{const p=a.decodeAudioData(u.buffer,ok,no);if(p&&p.catch)p.catch(no);}catch(e){no(e);}});}
function roh36(k){const i=k.indexOf(':'),d=k.slice(0,i),n=k.slice(i+1),D=TN36.D[d];if(!D)return null;if(d==='ger')return D[n]&&D[n][0];const z=D.l&&D.l[+n];return z&&z.m;}
function buf36(k){const b=TN36.buf.get(k);if(b)return b;if(b===undefined)vor36([k],1);return null;}
function vor36(L,eilig){for(const k of L){if(TN36.buf.get(k))continue;const i=TN36.q.indexOf(k);if(i>=0){if(!eilig)continue;TN36.q.splice(i,1);}if(eilig)TN36.q.unshift(k);else TN36.q.push(k);}if(!TN36.bz)dekLauf36();}
function dekLauf36(){if(!AU.ctx||!TN36.q.length){TN36.bz=0;return;}TN36.bz=1;const k=TN36.q.shift(),r=roh36(k),weiter=()=>setTimeout(dekLauf36,4);if(TN36.buf.get(k))return weiter();if(!r){return weiter();}dek36(r).then(b=>{TN36.buf.set(k,b);if(k.slice(0,3)!=='ger')huell36(k,b);}).catch(()=>{TN36.buf.set(k,null);}).then(weiter);}
// Lautstärke-Verlauf der Stimme (50 Werte je Sekunde) für die Kieferbewegung
function huell36(k,b){const z=TN36.D[k.slice(0,k.indexOf(':'))].l[+k.slice(k.indexOf(':')+1)],d=b.getChannelData(0),h=Math.floor(b.sampleRate*.02),n=Math.floor(d.length/h),e=new Float32Array(n);let m=0;for(let i=0;i<n;i++){let s=0;for(let j=i*h;j<(i+1)*h;j+=3)s+=d[j]*d[j];e[i]=Math.sqrt(s/h*3);if(e[i]>m)m=e[i];}for(let i=0;i<n;i++)e[i]/=m||1;z.e=e;}
// ---------- Mischpult: Stimmen, Geräusche, Umgebung, Raumhall ----------
const HALL36={hof:[.8,.11,3000,.09],zaun:[.5,.05,2400,.05],haus:[.45,.13,3400,.02],hinter:[1.0,.20,3200,.06],keller:[.75,.36,4200,.012],saal:[2.1,.42,2600,.035]};// Länge, Anteil, Helligkeit, Vorlauf
function ir36(a,q){const sr=a.sampleRate,L=q[0]*(AU_MOB?.75:1),N=Math.floor((L+q[3])*sr),b=a.createBuffer(2,N,sr),v=Math.floor(q[3]*sr);for(let c=0;c<2;c++){const d=b.getChannelData(c),r=mRng(71+c*29);let lp=0,hp=0;const k0=1-Math.exp(-TAU*q[2]/sr);for(let i=v;i<N;i++){const t=(i-v)/sr,k=k0*(.35+.65*Math.exp(-t*2.2/L));lp+=(r()-lp)*k;hp+=(lp-hp)*.012;d[i]=(lp-hp)*Math.exp(-t*6.2/L)*Math.min(1,t*180);}
    for(let j=0;j<6;j++){const p=v+Math.floor((.004+Math.abs(r())*.055*(q[0]+.3))*sr);if(p<N)d[p]+=(j%2?-.5:.5)*Math.pow(.82,j);}}return b;}
function bus36(){const a=AU.ctx;if(!a||!AU.comp)return null;if(TN36.B&&TN36.B.a===a)return TN36.B;const B={a,g:{}};for(const n of['fx','st','am','hi','ho']){B[n]=a.createGain();}B.fx.gain.value=.44;B.st.gain.value=.64;B.am.gain.value=0;B.ho.gain.value=1;B.fx.connect(AU.sfxC);B.am.connect(AU.sfxC);B.st.connect(AU.vox||AU.comp);B.ho.connect(AU.comp);B.cv=null;TN36.B=B;TN36.amb=null;TN36.raum='';TN36.V=null;return B;}
function hallR36(n){const B=bus36();if(!B||TN36.raum===n)return;TN36.raum=n;const q=HALL36[n]||HALL36.hof;try{if(B.cv){B.hi.disconnect();const o=B.cv;setTimeout(()=>{try{o.disconnect();}catch(e){}},2500);}const c=B.a.createConvolver();c.normalize=true;c.buffer=(B.ir||(B.ir={}))[n]||(B.ir[n]=ir36(B.a,q));B.hi.connect(c);c.connect(B.ho);B.cv=c;B.w=q[1];}catch(e){}}
{const _m=auApplyMute;auApplyMute=function(){_m.apply(this,arguments);const B=TN36.B;if(B&&B.a===AU.ctx)try{const t=B.a.currentTime,v=AU.sOn?1:0;B.fx.gain.setTargetAtTime(.44*v,t,.02);B.st.gain.setTargetAtTime(.64*v,t,.02);B.ho.gain.setTargetAtTime(v,t,.02);amb36();}catch(e){}};}
// ---------- Geräusch-Gruppen: Name → Aufnahmen, Grundlautstärke, Tonhöhen-Streuung ----------
const GR36={stb:[5,.34,.07],stg:[5,.36,.08],sth:[5,.42,.07],stk:[5,.36,.09],stoff:[4,.15,.08],brett:[5,.62,.06],holz:[3,.75,.05],klopf:[3,.62,.05],glas:[3,.34,.10],metl:[3,.40,.07],metm:[3,.50,.06],blech:[3,.60,.06],bohr:[3,.40,.05],knarz:[3,.34,.08],faust:[3,.62,.06],hund:[3,.16,.05],laub:[5,.36,.08],ast:[2,.40,.10],kette:[3,.42,.07],klick:[3,.40,.06],tuerauf:[2,.52,.04],tuerzu:[2,.62,.04],knips:[2,.46,.04],schluck:[2,.40,.06],ruelps:[2,.46,.05],eule:[2,.16,.03],wusch:[2,.26,.08],klatsch:[3,.50,.06],plumps:[2,.85,.05],rums:[2,.70,.05],eisen:[2,.75,.05],geld:[2,.32,.08],atem:[3,.24,.06],japs:[3,.24,.05],schep:[1,.40,.08],gong:[1,.30,.03],tor:[1,.44,.05],giess:[1,.36,.03],start:[1,.50,.02],feuer:[1,.40,.05],zisch:[1,.22,.05],lach:[1,.40,.03],herz:[1,.75,.02],gurt:[1,.24,.05],ding:[1,.22,.02],schere:[1,.34,.05],platsch:[3,.42,.09],plop:[2,.60,.06],papier:[3,.30,.08]};
const LZ36={};
// Ort im Bild → Links/Rechts und Entfernung
function ort36(w){const C=S35.C;if(!C||!w)return[0,1];const v=_t36v.set(w[0],w[1],w[2]),d=v.distanceTo(C.position)*Math.tan(C.fov*Math.PI/360);v.project(C);const p=v.z>1?0:Math.max(-1,Math.min(1,v.x));return[p*.5,Math.max(.22,Math.min(1,1.12-d/420))];}
const _t36v=T3?new T3.Vector3():null;
// o: v Lautstärke ×, r Tonhöhe ×, w Ort [x,y,z] oder Name einer Person, h Hall ×, d Verzögerung s, n fester Teil der Gruppe
function ger36(g,o){if(_s35fast||!AU.on||!AU.sOn)return!!TN36.D.ger;const D=TN36.D.ger,a=AU.ctx;if(!D||!a||a.state!=='running')return false;o=o||{};const q=GR36[g];if(!q)return false;let i=o.n||0;if(!i){i=1+Math.floor(Math.random()*q[0]);if(q[0]>1&&i===LZ36[g])i=i%q[0]+1;LZ36[g]=i;}
  const b=buf36('ger:'+g+i);if(!b)return TN36.buf.has('ger:'+g+i)?false:true;const B=bus36();if(!B)return false;let w=o.w;if(typeof w==='string'){const m=s35A(w);w=[m.x,m.y+(o.y===undefined?40:o.y),m.z];}const[p,f]=w?ort36(w):[0,1];
  try{const t=a.currentTime+(o.d||0),s=a.createBufferSource(),n=a.createGain();s.buffer=b;s.playbackRate.value=(o.r||1)*(1+(Math.random()*2-1)*q[2]);n.gain.value=q[1]*(o.v===undefined?1:o.v)*f;s.connect(n);let z=n;if(a.createStereoPanner&&Math.abs(p)>.03){z=a.createStereoPanner();z.pan.value=p;n.connect(z);}z.connect(B.fx);const hh=(B.w||.1)*(o.h===undefined?1:o.h);let e=null;if(hh>.01){e=a.createGain();e.gain.value=hh*.44;z.connect(e);e.connect(B.hi);}if(e)disc(s,n,z,e);else disc(s,n,z);s.start(t);return true;}catch(e){return false;}}
// ---------- Die Geräusche der Regie: Aufnahme, sonst das alte berechnete Geräusch ----------
{const alt=Object.assign({},S35S),M={knock:[['klopf'],['brett',{v:.35}]],step:[['schritt']],shutter:[['knips']],leaf:[['laub']],door:[['tuerauf']],coin:[['geld']],drill:[['bohr']],wood:[['brett'],['holz',{v:.55}]],metal:[['metm',{v:.9}],['metl',{v:.5,d:.03}]],engine:[['start']],puff:[['stoff',{v:2.2}]],glass:[['glas']]};
 for(const k in M)S35S[k]=()=>{let ok=false;for(const[g,o]of M[k])ok=(g==='schritt'?schritt36(null,1):ger36(g,o))||ok;if(!ok&&alt[k])alt[k]();};
 const wenn=(f,k)=>()=>{if(!f()&&alt[k])alt[k]();};
 S35S.step=()=>{if(S35.t-TN36.pol<.4&&S35.t>=TN36.pol)return;if(!schritt36(null,.8)&&alt.step)alt.step();};
 S35S.klaps=wenn(()=>ger36('klatsch',{v:.42,r:.86})&&ger36('stoff',{v:.8}),'step');
 S35S.klick=wenn(()=>ger36('klick',{v:.9}),'piep');
 S35S.glitz=wenn(()=>ger36('ding',{v:1.1,r:1.5})&&ger36('ding',{v:.7,r:2.0,d:.11}),'glass');
 S35S.schnipp=wenn(()=>ger36('schere',{v:.9})&&ger36('metl',{v:.22,r:1.3}),'metal');
 S35S.polizei=()=>{if(TN36.D.ger)TN36.si=.13;else if(alt.siren)alt.siren();};
 S35S.siren=()=>{if(!TN36.D.ger&&alt.siren)alt.siren();};
 // Bassmanns Bass aus dem Bauch: tiefer Ton mit Druck
 S35S.womm=()=>{if(!vOK())return;const a=AU.ctx,B=bus36(),t=a.currentTime;if(!B)return;try{const o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),w=a.createWaveShaper(),l=a.createBiquadFilter();o.type='sine';o2.type='triangle';o.frequency.setValueAtTime(92,t);o.frequency.exponentialRampToValueAtTime(46,t+.09);o.frequency.exponentialRampToValueAtTime(38,t+.46);o2.frequency.setValueAtTime(184,t);o2.frequency.exponentialRampToValueAtTime(76,t+.4);w.curve=AU.curve;l.type='lowpass';l.frequency.setValueAtTime(900,t);l.frequency.exponentialRampToValueAtTime(140,t+.3);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.85,t+.018);g.gain.setValueAtTime(.8,t+.16);g.gain.exponentialRampToValueAtTime(.001,t+.52);const h=a.createGain();h.gain.value=.30;o.connect(h);o2.connect(h);h.connect(w);w.connect(l);l.connect(g);g.connect(B.fx);disc(o,h,w,l,g);o.start(t);o2.start(t);o.stop(t+.55);o2.stop(t+.55);vAdd(t+.56);}catch(e){}ger36('plumps',{v:.7});};}
{const L={land:(n)=>ger36('plumps',{v:Math.min(1.1,.35+(n||8)/16)})&&ger36('stoff',{v:1.4,d:.02}),clank:()=>ger36('eisen')||0};const _s=snd35;snd35=function(k,...a){if(_s35fast)return;if(typeof k==='string'&&L[k]&&TN36.D.ger&&AU.ctx&&AU.ctx.state==='running'){L[k](...a);return;}return _s.apply(this,arguments);};}
// ---------- Schritte: aus der wirklichen Fußbewegung, Klang nach Boden ----------
function boden36(x,z){const n=S35.set?Object.keys(S35.sets).find(k=>S35.sets[k]===S35.set):'';if(n==='zaun')return Math.abs(z-60)<100?'stk':'stg';if(n==='saal')return'sth';if(n==='haus')return z<-104?'stb':'stk';return'stb';}
function schritt36(a,v){const now=S35.t;if(now-TN36.pol<.045&&now>=TN36.pol)return true;TN36.pol=now;const x=a?a.x:0,z=a?a.z:0,b=boden36(x,z),o={v:v||1};if(a)o.w=[x,a.y+4,z];const ok=ger36(b,o);if(b==='stg'||b==='stk'&&Math.random()<.25)ger36('laub',{v:.16*(v||1),w:o.w});return ok;}
{const _f=Akt35.prototype.frame;Akt35.prototype.frame=function(dt){const r=_f.apply(this,arguments);if(!this.vis||_s35fast)return r;const O=this.out,s=this.sr36||(this.sr36=[0,0,0,0]);for(let i=0;i<2;i++){const h=O[16+i*3];if(h>s[i])s[i]=h;else if(s[i]>.075&&h<.028){const gang=this.path?Math.min(1.25,.45+this.v/170):.42;s[i]=0;schritt36(this,gang*(this.path&&this.path.c==='snk'?.4:1)*(S35.lsp===this.h?.8:1));}if(h<.028)s[i]=Math.min(s[i],h);}
  if(this.puste&&S35.C)puste36(this);
  // Stoff raschelt bei großen Gesten
  if(this.up&&this.up.t<.05&&this.up!==this.up36){this.up36=this.up;if(S35.C&&ort36([this.x,this.y+50,this.z])[1]>.8)ger36('stoff',{v:.75,w:[this.x,this.y+50,this.z]});}return r;};}
// Körper: Seufzen, Lachen, Keuchen, Trinken, Dinge greifen und werfen, Rempeln, Laub, Pfützen
const KST36={jess:1.18,dimitri:1.02,andi:.95,marvin:.85,bassmann:.84,kalle:.9,urbex:1.1};
const beiM36=(a,y)=>[a.x,a.y+(y||68)*(a.sc||1),a.z],spricht36=a=>TN36.V&&TN36.V.h===a.h;
for(const k of['seufz','lache']){const f=P35M[k];if(f)P35M[k]=function(){const r=f.apply(this,arguments);if(typeof r==='function')r.ton=k;return r;};}
{const _m=Akt35.prototype.mod;Akt35.prototype.mod=function(n,f){const r=_m.apply(this,arguments);if(f&&f.ton&&!_s35fast&&this.vis&&!spricht36(this)){const q=KST36[this.h]||1,w=beiM36(this);if(f.ton==='seufz')ger36('atem',{n:3,v:1.25,r:q,w});else if(S35.lsp!==this.h&&(S35.t<(TN36.la||0)||S35.t-(TN36.la||-9)>6)){TN36.la=S35.t;ger36('lach',{v:.6,r:Math.min(1.2,q),w});}}return r;};}
{const _h=Akt35.prototype.hold,T={flasche:['glas',.6],glas:['glas',.5],schluessel:['kette',.55,1.7],schrauber:['klick',.8],schneider:['metl',.6],lampe:['klick',.7],geld:['geld',.9],kamera:['klick',.5]};Akt35.prototype.hold=function(s,k){const r=_h.apply(this,arguments);if(typeof k==='string'&&!_s35fast&&S35.lt>.08){const q=T[k.split('#')[0]];if(q)ger36(q[0],{v:q[1],r:q[2]||1,w:beiM36(this,45)});}return r;};}
{const _h=Akt35.prototype.hand;Akt35.prototype.hand=function(s,q){if(q&&typeof trinkt36!=='undefined'&&q===trinkt36&&!_s35fast){const w=beiM36(this);ger36('schluck',{v:1,d:.36,w});ger36('schluck',{v:.8,d:.82,r:.94,w});}return _h.apply(this,arguments);};}
{const _w=wirf36;wirf36=function(a,k,h,d){if(!_s35fast){const w=beiM36(a,50),n=typeof k==='string'?k.split('#')[0]:'';ger36('wusch',{v:.7,w});ger36('klatsch',{v:.35,r:.9,d:d||.62,w});if(n==='schluessel')ger36('kette',{v:.8,r:1.6,d:d||.62,w});}return _w.apply(this,arguments);};}
HK36.laub=(x,y,z,n)=>{if(_s35fast||S35.t-(TN36.lt||-9)<.22&&S35.t>=(TN36.lt||0))return;TN36.lt=S35.t;ger36('laub',{v:Math.min(1.5,.35+n/14),w:[x,y,z]});};
HK36.spritz=(x,z,n)=>{if(!_s35fast)ger36('platsch',{v:Math.min(1.3,.4+n/14),w:[x,3,z]});};
function puste36(a){a.pu36=(a.pu36===undefined?.3:a.pu36)-1/60;if(a.pu36>0)return;a.pu36=.62+Math.random()*.16;a.puN=!a.puN;if(spricht36(a))return;const w=beiM36(a);if(ort36(w)[1]<.45)return;ger36(a.puN?'japs':'atem',{n:a.puN?1+Math.floor(Math.random()*2):1+Math.floor(Math.random()*2),v:a.puN?.5:.8,r:(KST36[a.h]||1)*(a.puN?.9:1),w});}
// ---------- Umgebung: Schleifen je Schauplatz, dazu einzelne Rufe ----------
const AMB36={hof:{grillen:.10,wind:.10,strasse:.10},zaun:{grillen:.17,wind:.13},haus:{grillen:.13,wind:.05,kuehl:.05},hinter:{wind:.10,strasse:.09,grillen:.05},keller:{tropf:.13,kuehl:.15},saal:{wind:.035,kuehl:.03}};
function set36(){for(const k in S35.sets)if(S35.sets[k]===S35.set)return k;return'';}
function schl36(n){const B=bus36(),A=TN36.amb||(TN36.amb={});if(A[n])return A[n];const D=TN36.D.ger;if(!B||!D||!D[n])return null;const b=buf36('ger:'+n);if(!b)return null;const s=B.a.createBufferSource(),g=B.a.createGain();s.buffer=b;s.loop=true;s.loopStart=D[n][2]+.03;s.loopEnd=Math.min(b.duration-.01,D[n][2]+.03+D[n][3]);g.gain.value=0;s.connect(g);let z=g;if(n==='alarm'||n==='sirene'){const l=B.a.createBiquadFilter();l.type='lowpass';l.frequency.value=9000;g.connect(l);z=l;A[n+'_f']=l;const e=B.a.createGain();e.gain.value=.5;l.connect(e);e.connect(B.hi);}z.connect(B.am);s.start(B.a.currentTime+.01,s.loopStart+Math.random()*D[n][3]*.8);return A[n]={s,g,v:-1};}
function pegel36(n,v,t){const L=TN36.amb&&TN36.amb[n];if(!L&&v<=0)return;const l=schl36(n);if(!l||l.v===v)return;l.v=v;try{const g=l.g.gain,x=AU.ctx.currentTime;g.cancelScheduledValues(x);g.setValueAtTime(g.value,x);g.setTargetAtTime(v,x,t||.35);}catch(e){}}
function amb36(){const B=TN36.B;if(!B||B.a!==AU.ctx)return;const an=AU.sOn&&AU.on&&TN36.akt,n=an?set36():'';B.am.gain.setTargetAtTime(an?1:0,B.a.currentTime,an?.25:.18);const S=AMB36[n]||{};for(const k of['grillen','wind','strasse','kuehl','tropf','motor','saege'])pegel36(k,(TN36.ex&&TN36.ex[k]!==undefined?TN36.ex[k]:0)||S[k]||0);pegel36('alarm',n?TN36.al:0,.06);pegel36('sirene',n?TN36.si||0:0,.8);}
// Alarmanlage: laut im Hof, dumpf durch die Wand im Orchestergraben, von fern am Hänger. Beim Sprechen etwas leiser
function heul36(){const H=S35.sets.hinter&&S35.sets.hinter.userData,id=S35.id,n=set36();let a=0,f=8000;if(id==='zaun'&&H&&H.on){a=n==='hinter'?.12:.05;f=n==='hinter'?7000:900;}else if(S35.key==='versteck:0'){a=S35.lt<4.05?.13:0;f=620;}else if(id==='s35flucht'&&ev&&ev.S&&ev.S.al){a=.05;f=1500;}
  if(a&&TN36.V)a*=.6;if(a!==TN36.al){TN36.al=a;if(a&&TN36.amb&&TN36.amb.alarm_f)TN36.amb.alarm_f.frequency.value=f;TN36.alf=f;pegel36('alarm',a,a?.08:.03);if(a&&TN36.amb&&TN36.amb.alarm_f)TN36.amb.alarm_f.frequency.value=f;}}
function ruf36(dt){TN36.eule-=dt;if(TN36.eule>0)return;const n=set36();TN36.eule=9+Math.random()*12;if(TN36.al)return;if(n==='zaun'||n==='haus')ger36(Math.random()<.7?'eule':'hund',{v:.9,h:4,w:null});else if(n==='hof'||n==='hinter')ger36(Math.random()<.5?'hund':'eule',{v:.7,h:4});else if(n==='saal'||n==='keller'){TN36.eule*=.6;ger36('knarz',{v:.5,h:3,r:.7});}}
// ---------- Stimme zur Untertitel-Zeile ----------
function stz36(){if(!TN36.an||!S35.ch||!S35.lsp)return null;const D=TN36.D['st_'+LANG];return D&&D.i.get(S35.lsp+'|'+S35.ch[S35.ci])||null;}
function stStop36(t){const V=TN36.V;if(!V)return;TN36.V=null;try{const x=AU.ctx.currentTime;V.g.gain.cancelScheduledValues(x);V.g.gain.setValueAtTime(V.g.gain.value,x);V.g.gain.linearRampToValueAtTime(0,x+(t||.05));V.s.stop(x+(t||.05)+.02);}catch(e){}}
function stSpiel36(z){const a=AU.ctx,B=bus36(),b=buf36('st_'+LANG+':'+z.n);if(!a||!B||!b||a.state!=='running'||!AU.sOn)return false;const n=S35.lsp==='n';let p=0,f=1;if(!n){const m=S35.A[S35.lsp];if(m&&m.vis){const o=ort36([m.x,m.y+60,m.z]);p=o[0]*.55;f=.62+.38*o[1];}}
  try{const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=f*(n?1.02:1);s.connect(g);let y=g;if(a.createStereoPanner&&Math.abs(p)>.02){y=a.createStereoPanner();y.pan.value=p;g.connect(y);}y.connect(B.st);let e=null;if(!n){e=a.createGain();e.gain.value=(B.w||.1)*.8;y.connect(e);e.connect(B.hi);}const t0=a.currentTime+.015;s.start(t0);if(e)disc(s,g,y,e);else disc(s,g,y);TN36.V={s,g,z,t0,d:b.duration,h:S35.lsp};
    // Musik beim Sprechen deutlich zurücknehmen
    if(AU.vd){const v=AU.vd.gain;v.cancelScheduledValues(t0);v.setTargetAtTime(.36,t0,.06);v.setTargetAtTime(TN36.akt?.82:1,t0+b.duration,.35);}return true;}catch(e){return false;}}
// Stelle im gesprochenen Text [Buchstabe, Lautstärke] zur laufenden Stimme
function stJetzt36(){const V=TN36.V;if(!V||!AU.ctx)return null;const t=AU.ctx.currentTime-V.t0-Math.min(.2,auLat());if(t>V.d+.12)return null;const A=V.z.a;let p=0;if(t<=A[0][0])p=A[0][1]-1.5;else{p=A[A.length-1][1]+1.5;for(let i=1;i<A.length;i++)if(t<A[i][0]){const u=(t-A[i-1][0])/Math.max(.01,A[i][0]-A[i-1][0]);p=A[i-1][1]+(A[i][1]-A[i-1][1])*u;break;}}
  const e=V.z.e,k=e?(e[Math.max(0,Math.min(e.length-1,Math.floor(t*50)))]*.6+e[Math.max(0,Math.min(e.length-1,Math.floor(t*50)+1))]*.4):.6;return{p,e:t<0?0:Math.min(1,k*1.5),s:V.z.s,t,d:V.d};}
const redet36=c=>{const z=stz36();if(z&&TN36.V&&TN36.V.z===z){const j=stJetzt36();return!!j&&j.t<j.d-.08;}if(z&&TN36.wart>0)return false;return S35.ct<c.length*.052+.1;};
// Dauer eines Untertitels: so lang wie bisher, mit Stimme mindestens bis zum Ende des Satzes
function dauer36(c){const z=stz36(),b=s35ChT(c);if(!z||!AU.ctx||AU.ctx.state!=='running'||!AU.sOn)return b;const v=TN36.V&&TN36.V.z===z?TN36.V.ab||0:0;return Math.max(b,v+z.d+.32);}
// Spricht eine Sprachfassung deutlich länger als die Regie plant, werden Einsätze und Schnitte der Zeile gleichmäßig gestreckt (höchstens 30 %)
function streck36(e,l){S35.zk=1;const q=S35.q;if(!q||!l||!l[1]||l.c||l.fx||!S35.ch||!(q.dur>1))return;const D=TN36.an&&AU.ctx&&AU.ctx.state==='running'&&AU.sOn?TN36.D['st_'+LANG]:null;let g=.35;for(const c of S35.ch){const z=D&&l[0]?D.i.get(l[0]+'|'+c):null;g+=Math.max(s35ChT(c),z?z.d+.36:0);}
  if(g-q.dur<.6)return;const k=S35.zk=Math.min(1.3,(g-.25)/q.dur);for(const x of q.ev)x.t*=k;for(const x of q.sh)x.t*=k;q.dur*=k;}
{const _l=s35Line;s35Line=function(e){const k=S35.key;_l.apply(this,arguments);if(S35.key!==k){S35.zk=1;if(S35.q&&S35.lt===0)try{streck36(e,e.S.L[e.li]);}catch(x){S35.zk=1;}}};}
// ---------- Musik ----------
// „Schleich-Tekno“: gedämpfte Kick wie durch die Wand, Fingerschnippen, gezupfter Bass, ein kleines Motiv in h-Moll
function gPizz(sr,n,len){const f=mf(n),N=Math.floor(len*sr),x=new Float32Array(N),D=sr/f,M=Math.ceil(D)+2,d=new Float32Array(M),r=mRng(n*7+3);let lp=0;for(let i=0;i<M;i++){lp+=(r()-lp)*.45;d[i]=lp*(i<D?1:0);}let w=0,y=0,z=0,h=0;const g=Math.pow(.001,1/(f*len*.95)),k=.42;for(let i=0;i<N;i++){let q=w-D;while(q<0)q+=M;const a=q|0,b=(a+1)%M,s=d[a]+(d[b]-d[a])*(q-a);y+=(s-y)*(1-k*.6);const v=i<D?d[Math.min(M-1,i)]:y*g;d[w]=v;w=(w+1)%M;h+=(v-h)*.9;z+=(h-z)*.02;const t=i/sr;x[i]=(h-z*.6+.55*Math.sin(TAU*f*t)*Math.exp(-t*7))*Math.min(1,t*900);}return mPeak(mFade(x,Math.floor(.03*sr)),.9);}
function gSchnipp(sr){const N=Math.floor(.22*sr),x=new Float32Array(N),r=mRng(77),a=new MSVF(sr),b=new MSVF(sr);a.set(2350,5);b.set(3900,3);for(let i=0;i<N;i++){const t=i/sr,e=Math.exp(-t/.010)+.5*Math.exp(-Math.pow((t-.013)/.004,2))+.10*Math.exp(-t/.05),n=r();a.run(n*e);b.run(n*e);x[i]=a.bp*1.2+b.bp*.7;}return mPeak(x,.85);}
function gDumpf(sr){const N=Math.floor(.34*sr),x=new Float32Array(N);let p=0;for(let i=0;i<N;i++){const t=i/sr,f=48+70*Math.exp(-t/.022);p+=f/sr;x[i]=Math.tanh(1.5*Math.sin(TAU*p))*Math.exp(-t/.10)*Math.min(1,t*260);}return mPeak(mFade(x,Math.floor(.04*sr)),.92);}
SGEN.pz=(sr,p)=>gPizz(sr,+p[1],+p[2]);SGEN.sn36=sr=>gSchnipp(sr);SGEN.kd=sr=>gDumpf(sr);
MCH.pz=[.86,'s',.16,.18,-.08];MCH.sn=[.50,'d',.20,0,.22];
TRACKS.s36={bpm:112,form:'free',trim:1.5,duck:.72,drel:.10,R:[35,35,35,35,31,31,33,30],
  // Bass: schleicht chromatisch, viel Luft dazwischen. Motiv: zwei Takte Frage, zwei Takte Antwort
  BA:[0,-1,-1,0,-1,-1,3,-1,4,-1,-1,-1,-1,-1,7,6],BB:[0,-1,-1,0,-1,-1,3,-1,2,-1,-1,-1,0,-1,-1,-2],
  MA:[[0,71],[3,74],[6,73],[8,71],[11,66]],MB:[[2,71],[4,72],[6,73],[8,74],[12,78],[14,76]],MC:[[0,74],[3,73],[6,69],[8,71],[14,66]],MD:[[0,71],[6,70],[8,71]],
  keys(){const s=new Set(['kd','sn36','m:ch','m:shk']);for(const r of this.R)for(const P of[this.BA,this.BB])for(const o of P)if(o>-1||o<-1)s.add('pz:'+(r+o+(r<33?12:0))+':0.5');for(const M of[this.MA,this.MB,this.MC,this.MD])for(const[,n]of M)s.add('pz:'+n+':0.42');return[...s];},
  play(t,st,bar,I,X){const T=this,r0=T.R[(bar>>1)%8],r=r0+(r0<33?12:0),sd=X.sd,sw=st%2?sd*.16:0,b4=bar%4,b16=bar%16,tt=t+sw;
    if(st%4===0)pS(t,'kd','kick',st===0?.50:.38);
    if(st===4||st===12)pS(tt,'sn36','sn',st===4?.9:1);if(st===15&&b4===3)pS(tt,'sn36','sn',.5);
    const o=(b4%2?T.BB:T.BA)[st];if(o!==-1)pS(tt,'pz:'+(r+o)+':0.5','pz',st===0?1:.78);
    if(I>=.4&&st%4===2)pS(tt,'m:ch','hat',.55);if(I>=.4&&st%2===1)pS(tt,'m:shk','shk',st%4===3?.75:.45);
    if(b16>=4||T.sofort){const M=[T.MA,T.MB,T.MC,T.MD][b4];for(const[q,n]of M)if(q===st&&(b16<12||b4<2))pS(tt,'pz:'+n+':0.42','pz',.68);}
    if(st===0&&b4===0&&b16>=8)padChord(t,[59,62,66],X.bar*3.6,.016,520);}};
const MUS36={schule:'s36',urbex:'s36',plan:'s36',kalle:'s36',einbruch:'s36',keller:'s36',zaun:'s36',versteck:'s36',holz:'s36'};
function mus36(id){if(!TRACKS[id]||(AU.pend?AU.pend.id===id:AU.trk===id))return;TN36.mus=id;setMusic(id);}
// ---------- Einzelne Klang-Einsätze je Zeile (ergänzen die Geräusche der Regie): [Sekunde, Gruppe, Optionen] ----------
const KL36={
 'schule:0':[[.06,'knarz',{v:.8,r:.72}],[2.95,'stoff',{v:1}],[3.9,'atem',{v:1.4,r:.85}]],
 'schule:2':[[.9,'atem',{n:3,v:1.5,r:.85,w:'andi',y:68}],[1.9,'atem',{n:1,v:1.1,r:.75,w:'andi',y:68}],[5.95,'holz',{v:.45,w:'marvin'}]],
 'schule:4':[[.5,'wusch',{v:.45}],[1.52,'wusch',{v:.7}]],
 'schule:5':[[5.35,'stoff',{v:1.8}],[5.62,'stoff',{v:1.6}],[5.9,'stoff',{v:1.5}],[6.25,'stoff',{v:1.2,r:.8}]],
 'urbex:0':[[2.85,'klick',{v:.6,r:1.3}],[3.85,'gurt',{v:1.1}],[9.12,'ast',{v:.9,w:'andi',y:2}],[12.62,'japs',{v:.8,r:.9}]],
 'urbex:1':[[3.95,'klatsch',{v:.32,r:.85}],[4.16,'klatsch',{v:.28,r:.85}],[5.74,'klatsch',{v:.6}],[5.76,'stoff',{v:1.8}]],
 'urbex:3':[[.12,'atem',{v:.8}],[1.5,'ast',{v:1.1}],[4.95,'blech',{v:1.1}],[5.0,'rums',{v:.55}]],
 'urbex:6':[[.02,'tor',{v:1}],[.32,'kette',{v:.9}],[.78,'kette',{v:.7}],[1.2,'kette',{v:.55}]],
 'urbex:8':[[2.25,'ast',{v:.7,w:[888,30,-46]}],[3.2,'stoff',{v:1.2}],[4.72,'ast',{v:1,w:[888,30,-46]}]],
 'urbex:9':[[.05,'ast',{v:.9,w:[888,30,-46]}],[1.65,'klatsch',{v:.35,w:'andi'}],[1.95,'klatsch',{v:.3,w:'andi'}]],
 'urbex:11':[[1.0,'ast',{v:.7}],[3.3,'ast',{v:.8}],[4.1,'stoff',{v:1.5}],[5.0,'ast',{v:1.3}],[5.04,'stoff',{v:2.2}]],
 'plan:0':[[4.37,'stoff',{v:1.7}],[5.17,'stoff',{v:1.1}]],
 'plan:1':[[2.0,'klatsch',{v:.25,r:.85}],[2.72,'knarz',{v:.8,r:.75}],[6.95,'japs',{v:.8,r:.8,w:'marvin',y:70}]],
 'kalle:1':[[5.35,'stoff',{v:1.5}]],
 'kalle:3':[[.35,'giess',{v:1.1,w:'kalle'}],[2.35,'stoff',{v:1.7}],[2.62,'stoff',{v:1.5}],[2.9,'stoff',{v:1.5}],[5.05,'japs',{v:1.1,r:.9,w:'andi',y:68}],[5.75,'atem',{n:3,v:1.2,r:.9,w:'andi',y:68}]],
 'einbruch:0':[[2.46,'knarz',{v:1,r:1.15}],[6.38,'metl',{v:.7}]],
 'keller:0':[[.1,'knarz',{v:.9}],[.6,'japs',{v:.7,r:.85}],[2.3,'knarz',{v:.7,r:1.2}],[5.65,'knarz',{v:.8,r:.9}]],
 'keller:2':[[1.1,'stoff',{v:2.1}],[1.62,'knarz',{v:1.1,r:.8}],[1.7,'stoff',{v:2.4}],[2.2,'plop',{v:1.3,r:.7}]],
 'keller:3':[[1.2,'stoff',{v:1.6}],[1.45,'stoff',{v:1.4}],[1.75,'klatsch',{v:.3}]],
 'keller:4':[[4.95,'glas',{v:.5}]],
 'keller:5':[[2.6,'ruelps',{v:.7,w:'andi',y:68}]],
 'zaun:0':[[.35,'metl',{v:.5}],[.97,'schere',{v:1.3}],[1.0,'ast',{v:1,r:.7}],[1.12,'kette',{v:1.1}],[1.97,'tor',{v:1.1}]],
 'zaun:1':[[.1,'japs',{v:.6}]],
 'versteck:0':[[2.0,'papier',{v:1}],[2.05,'herz',{v:.8}],[2.55,'klatsch',{v:.35,r:.9}],[2.85,'herz',{v:.8}],[3.6,'herz',{v:.8}],[3.8,'papier',{v:1}],[4.35,'herz',{v:.7}],[5.0,'atem',{n:3,v:1.3,r:.9}]],
 'versteck:1':[[7.05,()=>{TN36.ex.saege=.05;}],[8.2,()=>{TN36.ex.saege=0;}]],
 'versteck:2':[[.02,()=>{TN36.ex.saege=0;}],[1.03,'ding',{v:1,r:.75}],[1.1,'japs',{v:1.1,r:.85,w:'andi',y:68}]],
 'versteck:3':[[2.15,'knarz',{v:1,r:.72}],[2.2,'japs',{v:.8,r:.85}],[3.0,'eisen',{v:.45}]],
 'holz:0':[[7.12,'japs',{v:1,r:1.15}],[7.42,'atem',{v:1.5,r:.8}],[7.7,'japs',{v:.8,r:1.05}]],
 's35flucht:0':[[.04,()=>{if(ev&&ev.S&&!ev.S.al)ger36('knarz',{v:1,r:.8});if(STORY.flags.motor)TN36.ex.motor=.11;}]],
 's35flucht:1':[[0,()=>{if(ev&&ev.S&&ev.S.al)for(let i=0;i<4;i++)ger36('klatsch',{v:.42,r:.8,d:.02+i*.491,w:[157,60,69]});}],[3.62,()=>{if(ev&&ev.S&&!ev.S.al)ger36('japs',{v:1.3,r:1.05,w:'andi',y:68});}]],
 's35flucht:2':[[1.6,'tuerzu',{v:.9}],[2.5,()=>{TN36.ex.motor=.20;}],[5.3,()=>{TN36.ex.motor=.09;}]]
};
// ---------- Takt: läuft mit jeder Zwischensequenz mit ----------
{const _t=s35Tick;s35Tick=function(){const v=TN36.akt;if(!v){TN36.akt=1;ton36Laden();TN36.lz='';TN36.ex={};TN36.si=0;TN36.al=0;TN36.set='';}TN36.tick=performance.now();const id0=S35.id;const r=_t.apply(this,arguments);ton36Takt(id0);return r;};}
function szene36(id){// Stimmen dieser Szene vorab entpacken, alte freigeben
  const D=TN36.D['st_'+LANG];if(!D||!AU.ctx)return false;const S=ev&&ev.S;if(!S||!S.L)return true;const K=[];for(const l of S.L){if(!l||!l[1])continue;for(const c of s35Chunk(lineText(l))){const z=D.i.get(l[0]+'|'+c);if(z)K.push('st_'+LANG+':'+z.n);}}for(const k of Array.from(TN36.buf.keys()))if(k.slice(0,3)==='st_'&&K.indexOf(k)<0)TN36.buf.delete(k);TN36.q=TN36.q.filter(k=>k.slice(0,3)!=='st_');for(let i=K.length-1;i>=0;i--)vor36([K[i]],1);return true;}
function ton36Takt(id0){const a=AU.ctx,dt=1/60;if(S35.id!==TN36.sz){TN36.sz=S35.id;TN36.szOk=0;TN36.ex={};TN36.cue=null;const m=MUS36[S35.id]||(S35.id==='s35flucht'?(ev&&ev.S&&ev.S.al?'mcp':'s36'):'');if(m){mus36(m);AU.int=m==='mcp'?1.4:1;}}
  if(!a)return;heul36();if(!TN36.szOk)TN36.szOk=szene36(S35.id);if(TN36.D.ger&&!TN36.gv){TN36.gv=1;vor36(Object.keys(TN36.D.ger).map(k=>'ger:'+k));}
  const n=set36();if(n!==TN36.set){TN36.set=n;if(n)hallR36(n);amb36();TN36.ambT=0;}TN36.ambT=(TN36.ambT||0)+dt;if(TN36.ambT>.4){TN36.ambT=0;amb36();}ruf36(dt);
  // Klang-Einsätze der Zeile
  if(S35.key!==TN36.ck){TN36.ck=S35.key;TN36.cn=(KL36[S35.key]||[]).slice().sort((x,y)=>x[0]-y[0]);}while(TN36.cn&&TN36.cn.length&&TN36.cn[0][0]*(S35.zk||1)<=S35.lt){const c=TN36.cn.shift();if(typeof c[1]==='function')try{c[1]();}catch(e){}else ger36(c[1],c[2]);}
  // Stimme: neue Zeile → alte ausblenden, neue starten, sobald sie entpackt ist (höchstens .9 s warten)
  const k=S35.ch?S35.key+':'+S35.ci+':'+LANG:'';if(k!==TN36.lz){TN36.lz=k;stStop36();const z=stz36();TN36.wart=z&&AU.sOn&&a.state==='running'?.9:0;}
  if(TN36.wart>0){const z=stz36();if(!z)TN36.wart=0;else if(stSpiel36(z)){TN36.V.ab=S35.ct;TN36.wart=0;}else TN36.wart-=dt;}}
// Ende der Zwischensequenz: alles ausblenden, Musik zurück
{const _u=updDlg;updDlg=function(){const r=_u.apply(this,arguments);if(TN36.akt&&!(S35.on&&s35Is(ev)))ton36Aus();return r;};}
{const _s=showMenu;showMenu=function(){const r=_s.apply(this,arguments);if(TN36.akt)ton36Aus();return r;};}
function ton36Aus(){if(!TN36.akt)return;TN36.akt=0;TN36.sz='';TN36.al=0;TN36.si=0;TN36.ex={};TN36.alarm=0;stStop36(.12);amb36();if(AU.trk==='s36'||AU.pend&&AU.pend.id==='s36')setMusic('mcp');TN36.mus='';try{if(AU.vd)AU.vd.gain.setTargetAtTime(1,AU.ctx.currentTime,.3);}catch(e){}}
// Pause: der Ton steht samt Stimme still (Tonausgabe angehalten) und spricht danach an derselben Stelle weiter.
// Abschalten erst, wenn drei Prüfungen lang kein Schritt mehr kam und keine Pause ist – ein einzelnes langes Bild darf die Stimme nicht neu starten
{let lt=0,n=0;const pz=()=>typeof PZ26!=='undefined'&&PZ26.on||document.hidden;setInterval(()=>{if(!TN36.akt||pz()){n=0;return;}if(TN36.tick!==lt){lt=TN36.tick;n=0;return;}if(++n>=2){n=0;ton36Aus();}},300);}
// ---------- Schalter „Stimmen“ ----------
function setStimme36(on){TN36.an=!!on;try{localStorage.setItem('ff36Stimme',on?'1':'0');}catch(e){}if(!on)stStop36();else ton36Laden();sync36();}
function sync36(){for(const id of['mStimme','pzStimme']){const b=$(id);if(b){b.textContent=tr(TN36.an?'STIMMEN AN':'STIMMEN AUS');b.classList.toggle('off',!TN36.an);}}}
{const m=$('mSfx');if(m&&!$('mStimme')){const b=document.createElement('button');b.id='mStimme';b.type='button';b.className='tb';m.after(b);b.addEventListener('click',e=>{e.preventDefault();setStimme36(!TN36.an);auResume();});}}
{const m=$('pzSfx');if(m&&!$('pzStimme')){const b=document.createElement('button');b.id='pzStimme';b.type='button';b.className='tb';m.after(b);b.addEventListener('click',()=>{setStimme36(!TN36.an);});if(typeof pz26Sync==='function'){const _p=pz26Sync;pz26Sync=function(){const r=_p.apply(this,arguments);sync36();return r;};}}}
{const _s=syncSoundUI;syncSoundUI=function(){_s.apply(this,arguments);sync36();};syncSoundUI();}
for(const[l,a,b]of[['en','VOICES ON','VOICES OFF'],['pl','GŁOSY WŁ.','GŁOSY WYŁ.'],['fr','VOIX ON','VOIX OFF'],['cs','HLASY ZAP.','HLASY VYP.'],['nl','STEMMEN AAN','STEMMEN UIT'],['it','VOCI ON','VOCI OFF']])Object.assign(I18N[l],{'STIMMEN AN':a,'STIMMEN AUS':b});
// Laden, sobald die Figuren da sind (nicht vorher: die Figuren gehen vor)
{let n=0;const w=()=>{n++;const frei=typeof C32Q==='undefined'||(!C32Q.L.length&&!C32Q.run);if((frei&&n>6)||n>60)ton36Laden();else setTimeout(w,1000);};setTimeout(w,2500);}
