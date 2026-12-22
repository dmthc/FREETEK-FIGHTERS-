// ================= Stand 3D-32 · Teil H: RAVER, HÄNDLER, NEBENFIGUREN =================
// Zwei Grundfiguren (rm Mann, rw Frau) mit wechselbaren Frisuren, Kleidung, Hüten und Zubehör; Farben kommen je Figur aus der Palette (makeTekki) oder gewürfelt (Menge).
// Zonen: 1 Oberteil, 2 Hose, 3 Schuhe, 4 Haare, 5 Hut/Tasche, 6 T-Shirt/Top, 7 Leuchtbänder, 8 Brillenglas, 9 Haut
const C32H={rm:{moh:['k_h_moh'],short:['k_h_cap','k_h_short'],dread:['k_h_cap','k_h_dread'],mop:['k_h_cap','k_h_mop'],hat:['k_h_cap','k_h_lowhair','k_hat_'],cap:['k_h_cap','k_h_lowhair','k_cap_'],bean:['k_h_cap','k_h_lowhair','k_bean_']},
  rw:{buns:['k_h_bun','k_h_face'],dread:['k_h_cap','k_h_dread'],tail:['k_h_tail','k_h_tie','k_h_face'],bob:['k_h_bob'],hat:['k_h_bob','k_hat_']}};
// Farbwelten der Menge: Oberteil, Hose, Shirt, Hut
const C32TH=[['#1c1c22','#2c2d34','#1e1e25','#1b1b20'],['#5d7038','#2b2b31','#d8d3c0','#5d7038'],['#2a2a32','#7a6f4c','#3f8a3a','#6b6044'],['#d8f000','#1d1d23','#d8f000','#1d1d23'],['#ff6a1a','#3c4628','#ff7a1a','#22242a'],['#7a35c0','#1d1d23','#9b4dff','#4a2575'],
  ['#12909c','#2b2d34','#19b8c8','#11606a'],['#a82645','#2b2b31','#d03058','#6a1a30'],['#8d939f','#23252b','#b4bac4','#3a3d44'],['#e8e4d8','#3f5678','#eeeadf','#3f5678'],['#ff3f9c','#23232b','#ff4fa8','#23232b'],['#c2622a','#38342c','#e07f38','#5e4128'],['#28c86a','#1d1d23','#30e07a','#1d1d23'],['#ffc800','#2a2a34','#ffd21a','#2a2a34']];
const C32NEON=['#39ff6a','#ff3fd0','#00e5ff','#ffe600','#ff7a1a','#b45cff'],C32HAIR=['#1f1714','#3a2618','#5e3f24','#8a6438','#c4a060','#8c3018','#2a2a2f'],C32WILD=['#28e07a','#ff3fae','#00a8c0','#ff6a1a','#9b4dff','#e23030','#d8f000'],C32SHOE=['#26262b','#e8e4da','#3a3a42','#8a2a2a','#2a3a5a'];
// Motive für Shirts und Hoodies (256×256, weiß/grau, Farbe kommt über den Aufdruck): eigene Entwürfe
const C32PR=(()=>{const T=(x,L,sz,y0,dy,col)=>{x.fillStyle=col||'#fff';x.textAlign='center';x.textBaseline='alphabetic';L.forEach((t,i)=>{x.font='900 '+(Array.isArray(sz)?sz[i]:sz)+'px "Arial Black",Impact,Arial,sans-serif';const w=x.measureText(t).width;x.save();x.translate(128,y0+i*dy);x.scale(Math.min(1.25,236/w),1);x.fillText(t,0,0);x.restore();});},
  C=(x,r,f,lw)=>{x.beginPath();x.arc(128,128,r,0,TAU);if(lw){x.lineWidth=lw;x.stroke();}else x.fill();};
  return[
  x=>{// Lautsprecher
    x.strokeStyle=x.fillStyle='#fff';C(x,112,0,9);C(x,92,0,4);x.globalAlpha=.55;for(let i=0;i<24;i++){const a=i/24*TAU;x.beginPath();x.moveTo(128+Math.cos(a)*48,128+Math.sin(a)*48);x.lineTo(128+Math.cos(a)*86,128+Math.sin(a)*86);x.lineWidth=4;x.stroke();}x.globalAlpha=1;C(x,40);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(114,114,13,0,TAU);x.fill();for(const[a,b]of[[36,36],[220,36],[36,220],[220,220]]){x.globalCompositeOperation='source-over';x.beginPath();x.arc(a,b,9,0,TAU);x.fill();}},
  x=>{T(x,['LAUTER','LAUTER','LAUTER'],[62,62,62],78,66);},
  x=>{T(x,['200','BPM'],[118,74],122,86);x.fillRect(26,232,204,10);},
  x=>{// Auge mit Strahlen
    x.strokeStyle=x.fillStyle='#fff';x.lineWidth=7;for(let i=0;i<20;i++){const a=i/20*TAU,r=i%2?118:98;x.beginPath();x.moveTo(128+Math.cos(a)*74,128+Math.sin(a)*60);x.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r);x.stroke();}x.beginPath();x.moveTo(52,128);x.quadraticCurveTo(128,58,204,128);x.quadraticCurveTo(128,198,52,128);x.lineWidth=10;x.stroke();C(x,30);x.globalCompositeOperation='destination-out';C(x,13);x.globalCompositeOperation='source-over';x.beginPath();x.arc(120,120,5,0,TAU);x.fill();},
  x=>{// Schädel mit Kopfhörern
    x.fillStyle=x.strokeStyle='#fff';x.beginPath();x.arc(128,110,72,Math.PI*.96,TAU*1.02);x.lineTo(186,168);x.quadraticCurveTo(164,176,164,196);x.lineTo(164,222);x.lineTo(92,222);x.lineTo(92,196);x.quadraticCurveTo(92,176,70,168);x.closePath();x.fill();x.globalCompositeOperation='destination-out';for(const s of[-1,1]){x.beginPath();x.ellipse(128+s*31,132,20,23,s*.15,0,TAU);x.fill();}x.beginPath();x.moveTo(128,152);x.lineTo(116,176);x.lineTo(140,176);x.closePath();x.fill();x.lineWidth=5;for(let i=0;i<4;i++){x.beginPath();x.moveTo(107+i*14,196);x.lineTo(107+i*14,224);x.stroke();}x.globalCompositeOperation='source-over';x.lineWidth=13;x.beginPath();x.arc(128,116,94,Math.PI*1.03,TAU*.985);x.stroke();for(const s of[-1,1]){x.beginPath();x.ellipse(128+s*92,134,17,34,0,0,TAU);x.fill();}},
  x=>{// Pilz
    x.fillStyle='#fff';x.beginPath();x.moveTo(26,132);x.bezierCurveTo(26,40,92,18,128,18);x.bezierCurveTo(164,18,230,40,230,132);x.quadraticCurveTo(128,166,26,132);x.fill();x.beginPath();x.moveTo(104,156);x.quadraticCurveTo(112,204,94,238);x.lineTo(162,238);x.quadraticCurveTo(144,204,152,156);x.fill();x.globalCompositeOperation='destination-out';for(const[a,b,r]of[[84,84,17],[140,58,14],[176,100,19],[122,112,10],[52,118,8]]){x.beginPath();x.arc(a,b,r,0,TAU);x.fill();}},
  x=>{// Kassette
    x.strokeStyle=x.fillStyle='#fff';x.lineWidth=9;x.strokeRect(22,60,212,136);x.fillRect(46,82,164,16);for(const s of[-1,1]){x.beginPath();x.arc(128+s*42,138,21,0,TAU);x.stroke();x.beginPath();x.arc(128+s*42,138,7,0,TAU);x.fill();}x.lineWidth=5;x.strokeRect(100,122,56,32);x.beginPath();x.moveTo(74,194);x.lineTo(88,170);x.lineTo(168,170);x.lineTo(182,194);x.stroke();},
  x=>{// Schwingung
    x.strokeStyle='#fff';x.lineWidth=9;x.lineCap='round';for(let i=0;i<17;i++){const h=[10,24,16,44,30,70,52,96,60,104,48,82,34,56,20,32,12][i];x.beginPath();x.moveTo(24+i*13,128-h);x.lineTo(24+i*13,128+h);x.stroke();}},
  x=>{// Spirale aus Punkten
    x.fillStyle='#fff';for(let i=0;i<150;i++){const a=i*2.39996,r=9.2*Math.sqrt(i);x.beginPath();x.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,1.8+r*.036,0,TAU);x.fill();}},
  x=>{T(x,['KEIN','SCHLAF'],[92,72],116,82);x.fillRect(20,216,216,12);x.fillRect(20,20,216,12);},
  x=>{// Blitz im Kreis
    x.strokeStyle=x.fillStyle='#fff';C(x,112,0,12);x.beginPath();x.moveTo(150,26);x.lineTo(78,142);x.lineTo(122,142);x.lineTo(104,230);x.lineTo(182,108);x.lineTo(136,108);x.closePath();x.fill();},
  x=>{// Gasmaske
    x.fillStyle=x.strokeStyle='#fff';x.beginPath();x.moveTo(128,20);x.bezierCurveTo(214,20,222,96,206,146);x.bezierCurveTo(196,184,168,206,150,210);x.lineTo(106,210);x.bezierCurveTo(88,206,60,184,50,146);x.bezierCurveTo(34,96,42,20,128,20);x.fill();x.globalCompositeOperation='destination-out';for(const s of[-1,1]){x.beginPath();x.arc(128+s*40,104,28,0,TAU);x.fill();}x.beginPath();x.arc(128,176,24,0,TAU);x.fill();x.globalCompositeOperation='source-over';x.lineWidth=5;for(const s of[-1,1]){x.beginPath();x.arc(128+s*40,104,18,0,TAU);x.stroke();}for(let i=-1;i<2;i++)x.fillRect(110,170+i*10-2,36,5);x.beginPath();x.ellipse(196,196,34,22,.7,0,TAU);x.fill();},
  x=>{x.drawImage(crewLogoTex('tttP').image,0,0,256,256);},
  x=>{x.drawImage(crewLogoTex('seal').image,0,0,256,256);}];})();
function c32Hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
// Aussehen setzen: L = {h Frisur, o tee|hood|coat, l baggy|hot, x Zubehör, c Farben, sk Hautton-Faktor, sc Größe}
function c32Rave(o,L){const n=o.c32.n,w=n==='rw',H=C32H[n],on=(H[L.h]||H[w?'bob':'short']).slice(),x=L.x||[],c=L.c||{};
  if(L.o==='hood')on.push('k_hood_');else if(w)on.push('k_top','k_arm');else if(L.o==='coat')on.push('k_coat_','k_tee');else on.push('k_tee','k_tbk','k_tsl','k_arm');if(!w&&L.o!=='coat')on.push('k_pbk');
  if(w){if(L.l==='hot')on.push('k_hot','k_leg');else on.push('k_baggy');}
  for(const q of x)on.push({shade:'k_shade_',glass:'k_glass',bag:'k_bag_',cam:'k_cam_',chain:'k_chain',neon:'k_neon',lamp:'k_lamp_',phones:'k_phones',beard:'k_beard_',cig:'k_cig'}[q]||q);
  const key=[L.h,L.o,L.l||'',x.slice().sort().join('+')].join('/');c32Dress(o,key,q=>q.startsWith('k_')&&!on.some(a=>q.startsWith(a)));
  const Q=(i,v)=>v&&c32Zone(o,i,v);Q(1,c.top);Q(2,c.pants);Q(3,c.shoe||'#2a2a30');Q(4,c.hair);Q(5,c.hat||c.top);Q(6,c.tee||c.top);Q(7,c.neon||'#39ff6a');Q(8,c.lens||'#ff7a1a');const s=L.sk||C32SKIN[0];c32Mul(o,9,s[0],s[1],s[2]);
  // Aufdrucke: L.p = {f vorn, b hinten (Motiv-Nummer oder keins), c Farbe}
  const u=o.mat.userData.u,dc=C32DC[n];if(dc&&u.uDc){const p=L.p||{},q=new T3.Color(p.c||'#e8e8f0');let j=0;dc.T.forEach((t,i)=>{if(t!=='pr')return;const h=dcHood(o,i),v=h?p.h:(j++?p.b:p.f),on_=v!==undefined&&v!==null&&(h?L.o==='hood':L.o!=='hood');u.uDc.value[i].set(q.r,q.g,q.b,on_?.94:0);if(on_)u.uDb.value[i].w=dc.N+(v%C32PR.length);});}
  const k=L.sc||[1,1,1];o.mesh.scale.set(k[0],k[1],k[2]);o.hs32=L.hs||null;}
function dcHood(o,i){const G=o.c32.G;return/^k_hood/.test(G.pt[G.m.dc[i].k][0]);}
// gewürfelte Raver der Menge: 28 Zusammenstellungen je Geschlecht, Farben frei
function c32Crowd(n,v){const w=n==='rw',a=rigRng(4001+(v%28)*977+(w?500009:0)),r=rigRng(90001+v*131),A=(L,f)=>L[Math.floor(f()*L.length)%L.length],x=[],t=A(C32TH,r),ne=A(C32NEON,r),wild=r()<.45;for(let i=0;i<3;i++){a();r();}
  let h,o,l='';if(w){h=['buns','dread','tail','bob','hat','tail','buns'][v%7];o=a()<.36?'hood':'tee';l=a()<.42?'hot':'baggy';}
  else{h=['short','moh','dread','hat','mop','cap','bean'][v%7];const q=a();o=q<.36?'hood':q<.50?'coat':'tee';}
  if(a()<.40)x.push('shade');else if(!w&&a()<.12)x.push('glass');if(!w&&o==='tee'&&a()<.42)x.push('bag');if(o!=='hood'&&a()<.42)x.push('chain');if(o!=='coat'&&a()<.60)x.push('neon');if(!w&&a()<.20)x.push('beard');if(a()<.22)x.push('cig');
  const hc=(h==='moh'||(wild&&!x.includes('beard')&&h!=='mop'))?A(C32WILD,r):A(C32HAIR,r),s=.965+r()*.075;
  const lt=c32Lum(o==='hood'?t[0]:t[2])>.5,pc=r()<.4?ne:lt?'#1c1c24':'#e8e8f0',P1=()=>Math.floor(r()*C32PR.length),p={c:pc,f:r()<.55?P1():null,b:r()<.5?P1():null,h:r()<.75?P1():null};if(x.includes('bag'))p.f=null;
  return{h,o,l,x,p,c:{top:t[0],pants:t[1],tee:o==='coat'?A(C32TH,r)[2]:t[2],hat:r()<.3?ne:t[3],hair:hc,shoe:A(C32SHOE,r),neon:ne,lens:A(['#ff7a1a','#ff3fd0','#00c8ff','#ffd000','#7a5cff','#5a5f6a'],r)},sk:C32SKIN[Math.floor(r()*C32SKIN.length)],sc:[s,s,s],hs:c32Hs(r)};}
// Kopfform: Länge, Höhe, Breite, Kiefer (jede Figur etwas anders)
function c32Hs(r){const f=(a)=>1+(r()+r()-1)*a;return[f(.05),f(.055),f(.075),f(.05),f(.13)];}
// benannte Figuren (Techies, Händler, Nachbarn, Freunde): Farben aus ihrer Palette
function c32Named(D,n,k){const m=D.m,w=n==='rw',H=mHex,h0=c32Hash(k),x=[],st=m.style,c={top:H(m.top),pants:H(m.pants),tee:H(m.top),hair:H(m.hair),shoe:H(m.shoe||m.pants),hat:H(m.top),neon:C32NEON[h0%6],lens:['#ff7a1a','#ff3fd0','#00c8ff','#ffd000'][(h0>>3)%4]};
  let h,o=m.hoodie?'hood':m.longSleeve&&!w?'coat':'tee',l=w?((h0>>5)%3===0?'hot':'baggy'):'';const sc=[1,1,1];
  if(w)h={buns:'buns',dreads:'dread',short:'bob',hat:'hat'}[st]||'tail';
  else h={mohawk:'moh',dreads:'dread',hat:'hat',kalle:'cap',short:'short',bassmann:'short',marvin:'mop',urbex:'bean',buns:'mop'}[st]||'short';
  if(st==='hat'){c.hat=H(m.hair);c.hair=C32HAIR[h0%5];if(!w)x.push('shade');}
  if(st==='kalle'){c.hat=H(m.pants);x.push('beard','glass');}
  if(st==='bassmann'){x.push('phones');sc[0]=1.12;sc[1]=1.06;sc[2]=1.15;}
  if(st==='marvin'){sc[0]=.97;sc[1]=1.03;sc[2]=.95;}
  if(st==='urbex'){c.hat=H(m.hair);c.hair='#2a1c14';x.push('lamp');if(!m.hoodie)o='hood';}
  if(m.cam&&o!=='hood')x.push('cam');
  if(o==='tee'){if(!w&&(h0>>7)%2)x.push('bag');if((h0>>8)%3)x.push('chain');x.push('neon');c.hat=st==='hat'||st==='kalle'||st==='urbex'?c.hat:'#22222a';}
  if(o==='coat'){c.tee=c32Lum(c.top)>.5?['#2e4a5e','#7a2438','#2f5a3a'][(h0>>4)%3]:'#c9c3b2';if((h0>>8)%2)x.push('chain');}
  if((st==='mohawk'||st==='dreads'||st==='buns')&&!m.fem&&(h0>>9)%2)x.push('shade');
  if(m.x32)x.push(...m.x32.filter(q=>!x.includes(q)));if(m.o32)o=m.o32;if(m.l32)l=m.l32;if(m.h32)h=m.h32;
  // Hautton aus der Palette (Verhältnis zum Grundton)
  const b=new T3.Color(w?'#e0a488':'#d89c7c'),s=new T3.Color(H(m.skin)),f=(a,z)=>Math.max(.55,Math.min(1.14,Math.pow(a/z,.85)));const lt=c32Lum(o==='coat'?c.tee:c.top)>.5,p={c:(h0>>10)%3===0?c.neon:lt?'#1c1c24':'#e8e8f0',f:(h0>>12)%5<3&&!x.includes('bag')?(h0>>14)%14:null,b:(h0>>18)%14,h:(h0>>16)%14};if((h0>>11)%4===0)x.push('cig');
  return{h,o,l,x,c,p,sk:m.sick?[.97,1.03,1.06]:[f(s.r,b.r),f(s.g,b.g),f(s.b,b.b)],sc,hs:c32Hs(rigRng(h0%9973+7))};}
function c32Lum(h){const q=new T3.Color(h);return q.r*.3+q.g*.59+q.b*.11;}
// Grund-Paletten der Menge (makeTekki ohne eigene Palette) erkennen
function c32Def(k){if(!C32.def){C32.def={};for(let i=0;i<4;i++)C32.def[fig3Key(tekDes(i))]=i+1;}return C32.def[k]||0;}
C32.tek=(D,k)=>{const m=D&&D.m;if(!m||!m.style)return null;if(m.style==='alex')return'al';const d=c32Def(k);if(d)return d===2||d===3?'rw':'rm';
  return m.fem||m.style==='buns'||(m.style==='short'&&mHex(m.hair)==='#a8a2ae')?'rw':'rm';};
{const _nm=c32Name;c32Name=function(k,D){if(C32.on&&k&&k.startsWith('tek:')){const n=C32.tek(D,k);return n&&(c32El(n)||C32.d[n])?n:null;}return _nm(k,D);};}
{const _lk=c32Look;c32Look=function(o,D,k,v){if(!k.startsWith('tek:'))return _lk(o,D,k,v);if(o.c32.n==='al')return;const c=o.c32;if(!v&&c32Def(k))v=C32.seq=(C32.seq||0)+1;v=v||0;if(c.lv===v)return;c.lv=v;c32Rave(o,c32Def(k)?c32Crowd(c.n,v):c32Named(D,c.n,k));};}
if(typeof TS_LOOK!=='undefined'){if(TS_LOOK.tr1)TS_LOOK.tr1.fem=1;}
// ---------- feiernde Bullen: pm (Herzchen-Boxershorts, Krawatte als Stirnband) und pw (Sport-Top, Hotpants, Dienstmütze) ----------
for(const k of['partyM','partyNM'])C32.key[k]='pm';for(const k of['partyW','partyNW'])C32.key[k]='pw';
const C32NEO=['#ff2f8f','#28f0ff','#c8ff2a','#ffb01e','#b56bff'];
{const _lk=c32Look;c32Look=function(o,D,k,v){if(!k||!k.startsWith('party')||!o.c32||(o.c32.n!=='pm'&&o.c32.n!=='pw'))return _lk(o,D,k,v);v=v||0;const c=o.c32,id=k+v+'@'+LV.k;if(c.lv===id)return;c.lv=id;const m=MAT.cop,N=k.startsWith('partyN'),Q=(i,q)=>q&&c32Zone(o,i,mHex(q));
  Q(1,m.uni);Q(2,m.pants);Q(6,m.cap||m.uni);Q(7,m.band||m.silver);c32Zone(o,10,C32NEO[v%5]);c32Zone(o,8,C32NEO[(v+2)%5]);const s=C32SKIN[v%5];c32Mul(o,9,s[0],s[1],s[2]);
  const sh=N||v%3===1,kp=LV.kepi?'k_kepi_':'k_cap_';c32Dress(o,'pa'+(N?1:0)+(sh?1:0)+(LV.kepi?'K':''),q=>q.startsWith('k_')&&!((N&&q==='k_mos'&&c.n==='pm')||(sh&&q.startsWith('k_shade'))||q.startsWith(kp)));
  o.hs32=c32Hs(rigRng(v*7919+11));fig3Expr(o,{mouth:v%2?'grin':'laugh',brow:-.1,raise:.4});};}
