// ================= Stand 3D-37 · Teil 24: LETZTER DURCHGANG (kleine Fehler, die erst beim Durchspielen auffallen) =================
// ---------- Beute-Anzeige und große Mitteilungen laufen nicht mehr ineinander ----------
const MS38={r:null,f:-9};
// Was steht gerade in der Mitte? (Mitteilung aus dem HTML, Kill-Ansage) → Rechtecke in Zeichen-Koordinaten
function mitte38(){if(MS38.f===G3.frame&&MS38.r)return MS38.r;const L=[];try{if(kb26MsgOn()){const c=cv.getBoundingClientRect(),q=KB26.m.getBoundingClientRect();if(c.width>0&&q.width>0){const k=1280/c.width,h=720/c.height,z=document.createRange();z.selectNodeContents(KB26.m);const w=z.getBoundingClientRect();L.push([(w.left-c.left)*k,(q.top-c.top)*h,(w.right-c.left)*k,(q.bottom-c.top)*h]);}}
    if(KS.show){const s=tr(KS.show.txt||''),b=Math.min(32,Math.floor(720/(s.length+1)))*s.length*.36+12,y=kb26Y();L.push([640-b,y-28,640+b,y+62]);}if(ev&&ev.ph==='win'&&rsAct()){const y=DMC.res?232:250;L.push([404,y-34,876,y+34]);}}catch(e){}MS38.r=L;MS38.f=G3.frame;return L;}
// Stil-Buchstabe und Treffer-Zähler am rechten Rand (HTML + Zeichnung) als Rechteck
function stil38(){if(MS38.sf===G3.frame)return MS38.s;let r=null;try{const e=document.getElementById('style26'),H=M24;if(e&&e.classList.contains('on')){const c=cv.getBoundingClientRect(),q=e.getBoundingClientRect();if(c.width>0&&q.width>0){const k=1280/c.width,h=720/c.height;r=[(q.left-c.left)*k,(q.top-c.top)*h,(q.right-c.left)*k,(q.bottom-c.top)*h];}}if(H.hits>1&&H.hitT>0)r=r?[Math.min(r[0],UI11.xr-178),r[1],r[2],Math.max(r[3],368)]:[UI11.xr-178,300,UI11.xr,368];}catch(e){}MS38.s=r;MS38.sf=G3.frame;return r;}
ls27Text=function(o,x,y,al){if(al<=.01)return;const nm=tr(o.nm),sub=o.sub?tr(o.sub):'';let sz=Math.max(16,Math.min(30,Math.floor(840/(nm.length+1)))),ssz=Math.max(11,Math.min(17,Math.floor(700/(sub.length+1))));{const q=1-.32*kampf42();sz*=q;ssz*=Math.max(.76,q);}
  const br=(t,z)=>{ctx.font=z+'px '+FONT;return ctx.measureText(t).width;};let wd=Math.max(br(nm,sz),sub?br(sub,ssz):0),li=UI11.xl+16,re=UI11.xr-16,h=sz+(sub?ssz+12:0)+(o.lab?22:0),y1=y-50,y0=y1-h-12;
  {const q=stil38();if(q&&q[3]>y0&&q[1]<y1+70)re=Math.min(re,q[0]-14);}
  for(const q of mitte38()){if(q[3]<y0||q[1]>y1+70)continue;if(x<=(q[0]+q[2])/2)re=Math.min(re,q[0]-18);else li=Math.max(li,q[2]+18);}
  const k=Math.max(.6,Math.min(1,(re-li)/Math.max(1,wd)));sz*=k;ssz*=k;wd*=k;const cx=clamp(x,Math.min(li+wd/2,x+400),Math.max(re-wd/2,li+wd/2));let yy=y1;ctx.save();ctx.globalAlpha=al;
  if(sub){txt(sub,cx,yy-ssz/2,ssz,'#fff200');yy-=ssz+11;}txt(nm,cx,yy-sz/2,sz,hell11(o.col));yy-=sz+11;if(o.lab)txt(o.lab,cx,yy-7,13,hell11(o.col));ctx.restore();LS27.r11={x:cx,y:(yy+y)/2,w:wd/2+6,h:(y+44-yy)/2,T,fest:1};};
// auch solange nur das Symbol zu sehen ist, hält die Anzeige ihren Platz frei
{const _f=ls27Frame;ls27Frame=function(){const r=_f.apply(this,arguments);if(LS27.act.length){const h=ls27HoldPt();LS27.r12={x:h.x,y:h.y,w:52,h:50,T,fest:1};}return r;};}

// Ladestufen der Affenfaust (Rauten über dem Kopf) machen der Beute Platz
{const _a=affPips;affPips=function(){if(LS27.act.length&&!rsAct())return;return _a.apply(this,arguments);};}
// ---------- Blitze leuchten vom Rand herein statt das ganze Bild einzufärben ----------
const BL38={w:0};
function blitz38(col,a){const c=ctx,g=c.createRadialGradient(640,360,110,640,360,770*Math.max(1,(V37.k||1)*.9));g.addColorStop(0,ls27A(col,a*.10));g.addColorStop(.45,ls27A(col,a*.24));g.addColorStop(1,ls27A(col,Math.min(1,a*1.05)));c.save();c.fillStyle=g;c.fillRect(-400,-200,2080,1120);c.restore();}
{const _d=drawStrobeFlicker;drawStrobeFlicker=function(){const r=_d.apply(this,arguments);if(flashW>0&&G3.on&&G3.ok){blitz38(flashC,Math.min(1,flashW/18*(FLASH_FULL?1:.35)));BL38.w=flashW;flashW=0;}return r;};}
{const _r=render;render=function(){BL38.w=0;try{return _r.apply(this,arguments);}finally{if(BL38.w){flashW=BL38.w;BL38.w=0;}}};}
// ---------- Laufende Wirkungen (Tempo, Bass-Boost, Drohnen): links unter dem Geld statt mitten im Bild ----------
const WI38=[];
function pille38(L,col,ruf,x,y){const c=ctx;for(const q of L){c.font='9px '+FONT;const w=Math.ceil(c.measureText(q).width)+26;c.save();rrPath(c,x,y-9,w,19,9.5);c.fillStyle='rgba(8,3,18,.62)';c.fill();c.lineWidth=1.1;c.strokeStyle=ls27A(hell11(col),.45);c.stroke();c.beginPath();c.arc(x+10,y+.5,ruf?3.1+1.5*Math.sin(T*.2):2.6,0,TAU);c.fillStyle=hell11(col);c.fill();c.restore();txt(q,x+18,y+1,9,'#ffffff','left');y+=23;}return y;}
{const _t=txt;txt=function(s,x,y,z,col){if(!ev&&state==='PLAY'&&typeof s==='string'&&G3.on&&(x===640&&(y===182&&z===9&&col==='#ff9ad8'||y===160&&z===11&&col==='#00e5ff')||x===1250&&y===186)){WI38.push([tr(s),x===1250?'#8ab8ff':col]);return;}return _t.apply(this,arguments);};}
{const _d=drawFatal;drawFatal=function(){if(WI38.length){const c=ctx,x=UI11.xl+18;let y=UI11.py+47;for(const[s,col,ruf]of WI38)y=pille38(s.split(' · ').length>1&&col==='#ff9ad8'?s.split(' · '):[s],col,ruf,x,y);WI38.length=0;}return _d.apply(this,arguments);};}
// ---------- Kopfwurf: Anleitung am Handy oben, unten liegen die Knöpfe darauf ----------
{const _t=txt;txt=function(s,x,y,z,col,al,ol){if(KC.on&&KC.sty==='head'&&x===640&&z===11&&y>620&&col==='#fff200'){if(kcBars()<.97)return;if(isTouch){y=720-y+1;z=10;}return _t.call(this,s,640,y,z,col,al,ol);}if(KCF.k>.02&&typeof s==='string'&&s[0]==='▼'&&!ev)return;return _t.apply(this,arguments);};}
// ---------- Tränengas brennt am Bildrand, die Mitte bleibt lesbar ----------
drawGasHaze=function(){if(!(gasIn>0)||ev)return;const a=Math.min(1,gasIn/14),pu=.5+.5*Math.sin(T*.12),c=ctx,g=c.createRadialGradient(640,380,150,640,360,800*Math.max(1,(V37.k||1)*.9));g.addColorStop(0,'rgba(205,220,160,'+(.035+.02*pu)*a+')');g.addColorStop(.5,'rgba(160,180,100,'+(.11+.04*pu)*a+')');g.addColorStop(1,'rgba(92,112,48,'+(.52*a)+')');c.save();c.fillStyle=g;c.fillRect(-400,-200,2080,1120);c.restore();};
// ---------- Kill-Kamera: alte Ersatz-Zeichnung (Gas als Leuchtpunkte, zweiter Laserstrahl) entfällt, das macht längst die 3D-Wirkung ----------
{const i=FX3.pre.findIndex(f=>/#9ab838/.test(String(f))),f=FX3.pre[i];if(f)FX3.pre[i]=function(PN,PA,PS,TR,TG){if(V8.an&&(rsAct()||RS.on&&ev&&ev.type==='rigsturm')&&typeof sturm39==='function'){sturm39(PN,PA,PS,TR,TG);return;}if(!V8.an||rsAct()||RS.on&&ev&&ev.type==='rigsturm')return f.apply(this,arguments);if(!(KCF.live&&KCF.k>.02))return;
  for(const b of bullets){if(b.k==='ut')trPush(TR,b.x,b.y,2,b.rot||0,10,3.2,'#d8b070');else if(b.k==='bassw')ptPush(PA,b.x,b.y,2,'#00e5ff',(b.r||7)*3,.32);}};else console.warn('p37x: Gas der Kill-Kamera nicht gefunden');}
// ---------- Leuchtschweif der Schläge: lief seit dem neuen Bildaufbau nicht mehr aus und blieb in der Luft hängen ----------
{const _r=g3Render;g3Render=function(){for(const id in TRL3){const q=TRL3[id];if(q.built!==TRL_F)q.mesh.visible=false;}TRL_F++;return _r.apply(this,arguments);};}
// ---------- Jeder Bulle bekommt eine eigene Nummer: bisher hatten alle dieselbe und standen deshalb in einer Ebene ineinander, im Gleichtakt ----------
let NR38=0;{const _s=spawnEnemy;spawnEnemy=function(){const n=enemies.length,r=_s.apply(this,arguments);for(let i=n;i<enemies.length;i++)if(enemies[i].id===undefined)enemies[i].id=++NR38;return r;};}
{const _g=g3Enemy;g3Enemy=function(e){if(e&&e.id===undefined)e.id=++NR38;return _g.apply(this,arguments);};}
{const _z=enZ;enZ=function(e){return !e.rs&&B37.typ[e.type]&&G3.on?z37(e)+(e.dz||0):_z(e);};}
// ---------- Wartende Bullen leben: Entsetzen, wenn ein Kollege dran ist, sonst Funk, Handzeichen, Fäuste, Schildklopfen ----------
const WA38={tod:[]},_wR38={ub:1,w:0,T:[0,0,0],D:[1,0,0],N:[0,0,-1],p:[-.3,-1,.6],g:.3},_wL38={ub:1,w:0,T:[0,0,0],D:[1,0,0],N:[0,0,1],p:[-.3,-1,-.6],g:.3},_w38=[null,null];
function hz38(z,w,T_,D_,N_,p,g){z.w=w;z.T=T_;z.D=D_;z.N=N_;z.p=p;z.g=g;return z;}
function wart38(e,F,K,D,dt,rs){const id=e.id||0,typ=e.type,X=X32.run,y=D.sy;_w38[0]=_w38[1]=null;let ziel=0;
  if(typ!=='brute'){const ez=rs?(e.rz||0):z37(e);if(rs&&X&&X.e&&X.e!==e&&X.t>4+(id*5)%12&&Math.hypot(X.e.x-e.x,(X.e.rz||0)-ez)<240)ziel=1;
    else for(const q of WA38.tod)if(T>=q.t&&T-q.t>4+(id*3)%9&&T-q.t<44+(id*7)%34&&q.e!==e&&Math.hypot(q.x-e.x,q.z-ez)<130){ziel=.85;break;}}
  if(ziel&&!(K.sr>.06))K.sv=(id*7+Math.floor(T/50))%4;K.sr=(K.sr||0)+(ziel-(K.sr||0))*(1-Math.exp(-dt*(ziel>(K.sr||0)?10:2.6)));const s=ss37(K.sr*1.08),pis=!!K.W;
  if(s>.01){const v=K.sv||0,z=Math.sin(K.uhr*29)*.005*s;F[0]-=.05*s;F[1]-=.045*s;F[2]+=z;F[15]-=.09*s;rumpf37(F,(v===1?.10:-.17)*s+z,(v===2?.55:0)*s,z*2,v===1?.55:.15);if(v===2)kopf37(F,.05*s,.45*s,0);
    if(typ!=='shield'){if(v===0)_w38[1]=hz38(_wL38,s,[14,y+3,-9],[.12,.98,-.05],[1,0,.05],[-.3,-1,-.5],.04);else if(v===1)_w38[1]=hz38(_wL38,s,[9.5,y+5,-5.6],[.10,.62,.78],[-1,0,.15],[-.1,-1,-.5],.22);else if(v===2)_w38[1]=hz38(_wL38,s,[12,y+11,-5],[.05,.50,.86],[1,.1,-.1],[.1,-.5,-1],.18);else _w38[1]=hz38(_wL38,s,[3,y+19,-7.5],[-.15,.42,.9],[-.1,-.9,.45],[.1,.1,-1],.10);}
    if(typ!=='gren'&&typ!=='shield')_w38[0]=v===0&&!pis?hz38(_wR38,s,[14,y+2,9],[.12,.98,.05],[1,0,-.05],[-.3,-1,.5],.04):hz38(_wR38,s,[5,y-17,D.sz+5],[.30,-.95,.1],[0,.1,-1],[-.6,-.4,.7],pis?.9:.25);}
  if(s<.6){const L=4.6,q=K.uhr/L+(id*.377)%1,n=Math.floor(q),u=(q-n)*L;let r=Math.sin(id*12.9898+n*78.233)*43758.5453;r-=Math.floor(r);const w=ss37(u/.42)*(1-ss37((u-3.5)/.6))*(1-ss37(s/.5));
    if(w>.01){if(typ==='brute'){if(r<.62){const b=Math.pow(Math.abs(Math.sin(u*4.4)),.6),x=13.5;_w38[0]=hz38(_wR38,w,[x+1,y-9+b*7,4.5],[.25,-.1,-1],[0,-1,0],[-.3,-.5,1],.97);_w38[1]=hz38(_wL38,w,[x,y-11.5,-4],[.25,0,1],[0,1,0],[-.3,-.6,-1],.10);rumpf37(F,.06*w,0,0,-.05);}
        else kopf37(F,-.05*w,0,.42*Math.sin(u*2.2)*w);}
      else if(typ==='shield'){if(r<.62){/* Knüppel klopft im Takt an den Schild */const p=beatPos()%1,a=p<.22?ss37(p/.22):1-ss37((p-.22)/.5);_w38[0]=hz38(_wR38,w,[8+5.5*a,y-6+2*a,11.5-4*a],[.62+.3*a,.66-.35*a,-.10-.35*a],[0,.15,-1],[-.4,-.8,.8],.95);rumpf37(F,.05*a*w,0,0,.1);}}
      else if(r<.34){}
      else if(r<.56){_w38[1]=hz38(_wL38,w,[8.5,y+1.5,-7.4],[-.30,.62,.72],[-1,.1,-.1],[.1,-1,-.5],.75);kopf37(F,.16*w,-.22*w,-.14*w);if(u>.7&&u<3.3)K.fu38=T;}
      else if(r<.76){const a=Math.sin(u*5.2)*.5+.5;_w38[1]=hz38(_wL38,w,[20,y+1+3*a,-9-2.5*a],[.95,.12+.2*a,-.1],[.1,-.5,.85],[-.2,-1,-.6],.08);rumpf37(F,.05*w,.10*w,0,0);}
      else if(r<.88)_w38[1]=hz38(_wL38,w,[8.5,y+14.5,-5.2],[.0,.30,.95],[-.9,-.1,.1],[.2,-.3,-1],.25);
      else{const b=Math.sin(u*6.4);F[2]+=.018*b*w;F[1]-=.018*w*(1-b*b);rumpf37(F,0,0,.05*b*w,0);}}}
  return _w38;}
{const _k=killEnemy;killEnemy=function(e){const t0=!!(e&&e.dead),r=_k.apply(this,arguments);if(e&&!t0&&e.dead){WA38.tod.push({t:T,x:e.x,z:e.rs?(e.rz||0):z37(e),e});if(WA38.tod.length>10)WA38.tod.shift();}return r;};}
{const _g=g3Enemy;g3Enemy=function(e){const r=_g.apply(this,arguments);if(e&&!e.dead){const o=g3E.map.get(e),K=o&&o.k37;if(K&&K.on&&o.used===G3.frame&&o.c32&&!(e.mund38>T)){if(K.src==='steh'&&K.sr>.3)fig3Expr(o,{mouth:(e.id||0)%2?'o':'open',brow:.7,raise:1,eyes:0});else if(K.fu38===T)fig3Expr(o,{mouth:Math.floor(T/6)%3?'talk':'closed',brow:-.3});}}return r;};}
// ---------- Blut, Brocken und Ansagen entstehen in der Tiefe des getroffenen Bullen (wie schon im Rig-Sturm) ----------
{const tief=e=>GZ===null&&e&&!e.rs&&B37.typ[e.type]&&G3.on&&!an12()&&!rsAct();
 const _d=damageEnemy;damageEnemy=function(e){const a=arguments;return tief(e)?gzRun(z37(e),()=>_d.apply(this,a)):_d.apply(this,a);};
 const _k=killEnemy;killEnemy=function(e){const a=arguments;return tief(e)?gzRun(z37(e),()=>_k.apply(this,a)):_k.apply(this,a);};
 const _u=updDeath;updDeath=function(e){const a=arguments;return tief(e)?gzRun(z37(e),()=>_u.apply(this,a)):_u.apply(this,a);};}
// ---------- Jess' Hinrichtungen: freie Hände; „Maul gestopft“ erledigt ein Megafon ----------
WEAP3.mega38=F=>{const L=(P_,c,g)=>F.add(0,new T3.LatheGeometry(P_.map(p=>new T3.Vector2(p[0],p[1])),28),c,{p:[0,0,0],r:[0,0,-Math.PI/2],g:g||.3});
  L([[.01,-4.6],[2.3,-4.6],[2.75,-4.1],[2.75,-.6],[2.3,-.1]],'#3a3e48',.3);L([[2.3,-.1],[2.05,.5],[2.3,2.2],[2.95,4.8],[3.9,7.2],[5.3,9.4],[6.7,10.9]],'#e9e6df',.35);L([[6.7,10.9],[7.05,11.2],[7.05,11.6],[6.75,11.8],[6.4,11.5]],'#d3263a',.4);L([[6.4,11.5],[5.0,9.5],[3.6,7.1],[2.6,4.6],[1.7,3.2],[.01,3.0]],'#23252c',.15);L([[.01,7.4],[.9,7.0],[1.5,5.6],[1.5,3.2]],'#8a8f9c',.5);
  F.add(0,gRBox(1.9,6.6,2.3,.6),'#2b2e37',{p:[-1.6,-5.2,0],r:[0,0,-.10]});F.add(0,gRBox(.8,1.7,1.0,.25),'#d3263a',{p:[-.2,-3.6,0]});F.add(0,gTorus(3.1,.24,6,20,Math.PI*1.15),'#1c1e25',{p:[-5.0,-2.6,0],r:[0,0,1.6]});F.add(0,gCyl(.55,.55,.5,12),'#3ae07a',{p:[-4.0,2.4,1.2],r:[.45,0,0],g:.9});};
const _mg38=T3?[new T3.Vector3(),new T3.Vector3(),new T3.Vector3(),new T3.Vector3(),new T3.Vector3(),new T3.Matrix4()]:null;
function mega38(o){let A=o.items.mega38;if(!A){const m=weapInst('mega38');if(!m)return;A=new T3.Group();A.add(m);o.items.mega38=A;o.bones[FB.hdF].add(A);}const B=o.bones[FB.hdF],[h,X,Y,Z,p,M]=_mg38;A.visible=true;A.position.set(3.6,-3.4,-.9);A.rotation.set(0,0,-Math.PI/2);
  const r=X32.run,co=r&&r.e&&g3E.map.get(r.e);if(!co||!co.c32||r.t<5||r.t>40)return;o.grp.updateMatrixWorld(true);co.grp.updateMatrixWorld(true);kopf12(co,h);B.worldToLocal(h);X.copy(h).sub(A.position);const d=X.length();X.normalize();if(X.y>-.2)return;Y.set(1,0,0).addScaledVector(X,-X.x).normalize();Z.crossVectors(X,Y);M.makeBasis(X,Y,Z);A.quaternion.setFromRotationMatrix(M);A.position.addScaledVector(X,Math.max(-7,Math.min(5,d-14.2))+(r.inf?Math.sin(T*1.9)*.35:0));}
{const _m=mvPose3;mvPose3=function(o,k){const r=_m.apply(this,arguments);if(k[0]==='d'&&k[1]==='X'){try{if(o.items.dildo)o.items.dildo.visible=false;if(k==='dXma')mega38(o);}catch(e){if(!K37.err++)console.warn('Megafon',e);}}return r;};}
// ---------- Blut auf der Linse: weiche, durchscheinende Spritzer statt harter Kleckse ----------
function lens38(l){const R=l.r,S=Math.ceil(R*8),c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');let q=Math.floor(R*9973+l.x*31+l.y*17)%2147483647||7;const z=()=>(q=q*16807%2147483647)/2147483647,M=S/2,ov=(x,y,a,b,w)=>{g.beginPath();g.ellipse(x,y,a,b,w,0,TAU);g.fill();};
  const H=[],rn=7+Math.floor(z()*5);for(let i=0;i<6;i++){const a=z()*TAU,d=z()*R*.42;H.push([Math.cos(a)*d,Math.sin(a)*d*.9,R*(.34+z()*.30),R*(.30+z()*.26),a]);}
  for(let i=0;i<rn;i++){const a=i/rn*TAU+z()*.7,l1=R*(.9+Math.pow(z(),2)*1.7);for(let k=0;k<5;k++){const u=k/4,d=R*.45+(l1-R*.45)*u;H.push([Math.cos(a)*d,Math.sin(a)*d,R*(.20-.13*u)*(1+z()*.3),R*(.11-.07*u),a]);}H.push([Math.cos(a)*l1*1.05,Math.sin(a)*l1*1.05,R*(.06+z()*.09),R*(.05+z()*.05),a]);}
  for(let i=0;i<22;i++){const a=z()*TAU,d=R*(1.3+Math.pow(z(),1.6)*2.3),r=R*(.025+Math.pow(z(),3)*.15);H.push([Math.cos(a)*d,Math.sin(a)*d,r*(1+z()*.9),r,a]);}
  g.translate(M,M);g.fillStyle='#3a0207';for(const h of H)ov(h[0],h[1],h[2],h[3],h[4]);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(138,10,20,.55)';for(const h of H)ov(h[0]-h[2]*.08,h[1]-h[3]*.10,h[2]*.80,h[3]*.78,h[4]);g.fillStyle='rgba(196,34,40,.30)';for(const h of H)if(h[2]>R*.1)ov(h[0]+h[2]*.12,h[1]+h[3]*.28,h[2]*.52,h[3]*.38,h[4]);g.fillStyle='rgba(255,214,210,.30)';for(const h of H)if(h[2]>R*.3)ov(h[0]-h[2]*.34,h[1]-h[3]*.42,h[2]*.17,h[3]*.09,-.5);
  l.im38=c;l.S38=S;}
drawLens=function(c,arr){if(!arr||!arr.length)return;for(const l of arr){if(!l.im38)lens38(l);c.save();c.translate(l.x,l.y);c.globalAlpha=l.a*.80;
    for(const d of l.dr){if(d.len<2)continue;const w=d.w*.62,L=d.len,b=Math.sin(d.dx*3+l.r)*1.6,g=c.createLinearGradient(0,0,0,L);g.addColorStop(0,'rgba(74,3,9,.25)');g.addColorStop(.6,'rgba(74,3,9,.60)');g.addColorStop(1,'rgba(96,5,13,.92)');c.fillStyle=g;c.beginPath();c.moveTo(d.dx-w*.5,l.r*.3);c.bezierCurveTo(d.dx-w*.32+b,L*.35,d.dx-w*.26-b,L*.7,d.dx-w*.34,L-w*.4);c.arc(d.dx,L-w*.2,w*.46,Math.PI,0,true);c.bezierCurveTo(d.dx+w*.26-b,L*.7,d.dx+w*.32+b,L*.35,d.dx+w*.5,l.r*.3);c.fill();}
    c.drawImage(l.im38,-l.S38/2,-l.S38/2);c.restore();}};
// ---------- Ansage vor einem Minispiel: erst wenn es ruhig ist, schmaler, nie über Hinterhalt oder Kill-Kamera; bis dahin nur ein kleines Zeichen am Rand ----------
function voll38(){if(KC.on||fatal||kb26MsgOn()||typeof btLocked==='function'&&btLocked())return true;let n=0;for(const e of enemies)if(!e.dead&&!e.gone&&Math.abs(e.x-P.x)<430)n++;return n>2;}
{const _s=step;step=function(){const L=LEAD22.on,r=_s.apply(this,arguments);if(L&&LEAD22.on===L&&!L.out&&state==='PLAY'&&!ev&&G3.on){const b=voll38();L.v38=(L.v38||0)+((b?0:1)-(L.v38||0))*(b?.22:.12);if(b){if((L.w||0)<840)L.t=Math.min(L.t,L.gez>70?LEAD22.dur-100:0);}else if(L.v38>.5)L.gez=(L.gez||0)+1;}return r;};}
{const _l=lead22Draw;lead22Draw=function(){const L=LEAD22.on;if(!G3.on||!L||L.out>0||ev||state!=='PLAY')return _l.apply(this,arguments);const D=LEAD22.T[L.k],c=ctx,v=ss37(L.v38||0),pu=.5+.5*Math.sin(T*.2);
  if(v<.98&&!KC.on)WI38.push([tr(D.w),D.c,1]);
  if(v>.02){const w=860,h=84,x0=640-w/2,y=UI11.cy+46-(1-v)*22,g=c.createLinearGradient(x0,0,x0+w,0),l=c.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,'rgba(8,3,18,0)');g.addColorStop(.14,'rgba(8,3,18,.80)');g.addColorStop(.86,'rgba(8,3,18,.80)');g.addColorStop(1,'rgba(8,3,18,0)');l.addColorStop(0,ls27A(D.c,0));l.addColorStop(.5,ls27A(D.c,1));l.addColorStop(1,ls27A(D.c,0));
    c.save();c.globalAlpha=v;c.fillStyle=g;c.fillRect(x0,y,w,h);c.fillStyle=l;c.fillRect(x0,y,w,2);const k=Math.max(0,1-L.t/LEAD22.dur);c.fillRect(640-w*.5*k,y+h-2,w*k,2);
    const s=tr(D.w);c.font='11px '+FONT;const b=c.measureText(s).width;c.beginPath();c.arc(640-b/2-16,y+17,8+pu*1.5,0,TAU);c.fillStyle=D.c;c.fill();txt('!',640-b/2-16,y+18,11,'#0a0412','center',false);txt(s,640+2,y+18,11,hell11(D.c));fit22(D.t,640,y+43,w*.80,17,'#ffffff','center');fit22(D.s,640,y+67,w*.76,11,'#fff200','center');c.restore();}
  const f=(L.t-(LEAD22.dur-16))/16;if(f>0){c.fillStyle='rgba(4,2,10,'+Math.min(1,f).toFixed(3)+')';c.fillRect(-400,-200,2080,1120);}};}
// ---------- Polizei-Drohne neu: Rumpf, Ausleger, Kufen, schwenkende Kamera, verwischte Rotoren statt weißer Teller ----------
const DR38=new Map();let _rs38=null;
WEAP3.dr38=F=>{F.add(0,gEll(11,4.4,8.2,20,12),'#2c313d',{p:[0,0,0]});F.add(0,gEll(8.6,3.4,6.0,18,10),'#dfe3ec',{p:[-.8,2.3,0]});F.add(0,gRBox(10.5,2.2,4.2,.8),'#39404f',{p:[-2.2,5.0,0]});F.add(0,gRBox(1.1,1.0,2.4,.3),'#3ae07a',{p:[-7.3,5.1,0],g:.9});for(const s of[-1,1])F.add(0,gRBox(13,1.5,.9,.4),'#2a5cff',{p:[0,.5,s*7.7],g:.35});
  for(const a of[.66,-.66,Math.PI-.66,Math.PI+.66]){const c=Math.cos(a),s=Math.sin(a);F.add(0,gRBox(17,1.7,2.5,.7),'#3a404d',{p:[c*14.5,1.7,s*14.5],r:[0,-a,0]});F.add(0,gCyl(2.0,2.5,4.4,14),'#20242d',{p:[c*23.5,2.4,s*23.5]});F.add(0,gCyl(1.1,1.5,1.3,12),'#aeb4c2',{p:[c*23.5,5.1,s*23.5]});}
  for(const s of[-1,1]){F.add(0,gCyl(.55,.55,19,8),'#1b1e26',{p:[0,-8.3,s*6.4],r:[0,0,Math.PI/2]});for(const q of[-1,1])F.add(0,gCyl(.42,.42,6.2,8),'#1b1e26',{p:[q*5.2,-5.5,s*5.6],r:[-s*.28,0,0]});}F.add(0,gCyl(.22,.3,7,6),'#15171d',{p:[-9,5.6,3],r:[0,0,.45]});F.add(0,gCyl(.22,.3,7,6),'#15171d',{p:[-9,5.6,-3],r:[0,0,.45]});};
WEAP3.dr38a=F=>{F.add(0,gCyl(1.4,1.8,2.2,10),'#3a404d',{p:[0,2.4,0]});F.add(0,gEll(3.1,3.0,3.1,16,12),'#14161c',{p:[0,-.6,0]});F.add(0,gCyl(1.9,1.9,2.2,16),'#2a2f3a',{p:[2.3,-.6,0],r:[0,0,Math.PI/2]});F.add(0,gCyl(1.45,1.45,.4,16),'#5aa8ff',{p:[3.5,-.6,0],r:[0,0,Math.PI/2],g:1});};
WEAP3.dr38b=F=>{F.add(0,gRBox(19,.35,1.7,.15),'#15171d',{p:[0,0,0]});for(const s of[-1,1])F.add(0,gRBox(1.8,.4,1.75,.15),'#d9a520',{p:[s*8.6,0,0]});};
function rot38(){if(_rs38)return _rs38;const[c,g]=mkCv(128,128);g.translate(64,64);const q=g.createRadialGradient(0,0,5,0,0,63);q.addColorStop(0,'rgba(14,16,22,.12)');q.addColorStop(.5,'rgba(22,25,33,.34)');q.addColorStop(.86,'rgba(34,38,48,.46)');q.addColorStop(.92,'rgba(196,150,40,.42)');q.addColorStop(1,'rgba(40,44,54,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,63,0,TAU);g.fill();for(const a of[0,Math.PI])for(let i=0;i<12;i++){g.fillStyle='rgba(205,214,232,.030)';g.beginPath();g.moveTo(0,0);g.arc(0,0,58,a,a+.9-i*.07);g.closePath();g.fill();}
  const t=new T3.CanvasTexture(c);return _rs38={g:new T3.CircleGeometry(10.2,30),m:new T3.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:T3.DoubleSide,opacity:.85})};}
function drohne38(d){let D=DR38.get(d);if(!D){const g=new T3.Group(),k=propInst('w_dr38',WEAP3.dr38),a=propInst('w_dr38a',WEAP3.dr38a),L=[],R=[],S=rot38();a.position.set(7.6,-4.6,0);g.add(k);g.add(a);
    [.66,-.66,Math.PI-.66,Math.PI+.66].forEach((w,i)=>{const r=new T3.Group(),b=propInst('w_dr38b',WEAP3.dr38b),s=new T3.Mesh(S.g,S.m);b.castShadow=false;s.rotation.x=-Math.PI/2;s.position.y=.3;s.renderOrder=5;r.position.set(Math.cos(w)*23.5,6.1,Math.sin(w)*23.5);r.add(b);r.add(s);g.add(r);R.push(r);r.rotation.y=i*.8;
      const m=new T3.Mesh(new T3.SphereGeometry(.95,8,6),new T3.MeshBasicMaterial({color:i<2?0xff2030:0x2a6aff}));m.position.set(Math.cos(w)*23.5,-.4,Math.sin(w)*23.5);g.add(m);const h=schein37(i<2?'#ff2030':'#2a6aff',26,0);h.position.copy(m.position);g.add(h);L.push({m,h,r:i<2});});
    const rec=new T3.Mesh(new T3.SphereGeometry(.7,8,6),new T3.MeshBasicMaterial({color:0xff1030}));rec.position.set(10.3,1.6,0);g.add(rec);G3.scene.add(g);DR38.set(d,D={g,k,a,R,L,rec,t:null,yaw:P.x>d.x?-.4:-Math.PI+.4,nz:0,nx:0,f:0});}
  D.f=G3.frame;const tt=T+(hitstop>0?0:G3.sub||0),df=D.t===null?0:Math.max(0,Math.min(6,tt-D.t));D.t=tt;const tot=d.st==='dead',vx=d.vx||0,vy=d.vy||0;
  const zy=D.nah>.3?(P.face>0?Math.PI-.62:.62):P.x>d.x?-.42:-Math.PI+.42;D.yaw+=(zy-D.yaw)*Math.min(1,df*.06);const f=Math.cos(D.yaw)>0?1:-1;D.nz+=((tot?0:-vx*f*.16+Math.sin(tt*.11)*.03)-D.nz)*Math.min(1,df*.12);D.nx+=((tot?.5:.10+Math.sin(tt*.07+1)*.05+vy*.08)-D.nx)*Math.min(1,df*.12);
  D.nah=(D.nah||0)+((tot?0:ss37(1-(Math.hypot(P.x-d.x,P.y-64-d.y)-34)/70))-(D.nah||0))*Math.min(1,df*.09);D.g.position.set(d.x+D.nah*40*(P.face||1),GROUND-d.y+(tot?0:Math.sin(tt*.13)*1.1)+D.nah*16,8+D.nah*26);D.g.rotation.set(0,0,0);D.g.rotation.order='YXZ';D.g.rotation.set(D.nx*(f>0?1:-1),D.yaw+(tot?tt*.16:0),D.nz+(tot?(d.rot||0)*.8:0));D.g.scale.setScalar(1.05);
  for(let i=0;i<4;i++){D.R[i].rotation.y+=(i%2?1:-1)*(tot?(i===1?.02:.55):1.37)*df;D.R[i].children[1].visible=!tot||i!==1;}
  const bl=Math.floor(tt/6)%2,dx=P.x-d.x,dy=GROUND-P.y+50-(GROUND-d.y);D.a.rotation.z=kl37(Math.atan2(dy,Math.abs(dx)+1),-1.45,.3);for(const q of D.L){const an=!tot&&(q.r?bl:!bl);q.m.material.color.setHex(an?(q.r?0xff5a66:0x6aa0ff):q.r?0x3a0a10:0x0a163a);q.h.material.opacity=an?.55:0;}D.rec.visible=!tot&&(d.st==='film'||Math.floor(tt/14)%2===0);fig3FlashM(D.k,d.hit>0?.42*d.hit/6:0);
  let v=true;if(KCF.live&&KCF.k>.05&&G3.cam&&G3.cam.position.distanceTo(D.g.position)<92)v=false;D.g.visible=v;
  if(tot&&df>0&&V8.df>0){if(T%2===0)rauch8(d.x+rnd(-4,4),GROUND-d.y+4,8,{r:3,r1:rnd(9,14),L:ri(24,40),a:.5,vx:rnd(-.3,.3),vy:rnd(.2,.8),br:.96,c:'#2c2826'});if(T%3===0)rauch8(d.x,GROUND-d.y,10,{k:3,g:-.14,br:.95,vx:rnd(-2.4,2.4),vy:rnd(-.5,2.4),vz:rnd(-1,1.4),r:.5,L:ri(8,18),a:1});}
  else if(d.st==='hunt'&&v){const l=Math.hypot(dx,dy);if(l<300&&l>30){const k=.13+.10*(bl?1:0);_k.a.set(3.6,-.6,0);D.g.updateMatrixWorld(true);D.a.localToWorld(_k.a);be9(_k.a.x,_k.a.y,_k.a.z,P.x,GROUND-P.y+52,6,.7,'#ff2440',k);}}}
g3Drone=function(d){const o=g3Drones.get(d);if(o)o.visible=false;try{drohne38(d);}catch(e){if(!K37.err++)console.warn('Drohne',e);}};
{const _u=g3UpdEnts;g3UpdEnts=function(){const r=_u.apply(this,arguments);for(const[d,D]of DR38)if(D.f!==G3.frame||!drones.includes(d)){G3.scene.remove(D.g);DR38.delete(d);}return r;};}
{const _h=g3HideGame;g3HideGame=function(){const r=_h.apply(this,arguments);for(const[,D]of DR38)D.g.visible=false;return r;};}
// ---------- Kopfwurf und andere Kill-Kameras: nichts klebt vor der Linse (die alte Regel dafür lief seit dem neuen Bildaufbau nicht mehr) ----------
const NA38=[];
{const _r=g3Render;g3Render=function(){const F=KCF,fr=KC.on&&F.live&&F.k>.3&&state==='PLAY'&&!ev&&G3.cam;
  if(FX3.ptsN){const nr=fr?18:0,L=[FX3.ptsN,FX3.ptsA,FX3.ptsS];for(const p of L)p.material.uniforms.uNear.value=nr;if(KC.on&&F.live&&F.k>.0005&&state==='PLAY'&&!ev){const k1=G3.R.domElement.height/2*G3.cam.projectionMatrix.elements[5],f=Math.min(1,F.k*1.2);for(const p of L){const u=p.material.uniforms.uK;u.value+=(k1-u.value)*f;}}}
  if(fr){const c=G3.cam.position,weg=o=>{if(o&&o.grp.visible){o.grp.visible=false;NA38.push(o.grp);}},nah=(x,y,z)=>Math.hypot(x-c.x,y-c.y,z-c.z);
    if(!F.ego){const o=g3E.map.get(P);if(o&&nah(o.grp.position.x,o.grp.position.y+45,o.grp.position.z)<(KC.cm==='chase'?115:48))weg(o);}
    for(const e of enemies){const o=g3E.map.get(e);if(!o||!o.grp.visible)continue;const g=o.grp.position,R=e.dead&&o.k37&&o.k37.rd;if(R?nah(R.ox+R.p[3],R.oy+R.p[4],R.oz+R.p[5])<(KC.sty==='head'&&KC.g&&KC.g.e===e?66:44):nah(g.x,g.y+40,g.z)<34)weg(o);}}
  try{return _r.apply(this,arguments);}finally{for(const g of NA38)g.visible=true;NA38.length=0;}};}
// Der kopflose Körper sackt in Echtzeit zusammen, statt in der Zeitlupe die Sicht zu versperren
{const _t=tot37;tot37=function(o,K,e,dt,kopf){if(KC.on&&KC.sty==='head'&&KC.g&&KC.g.e===e&&(KC.ph==='in'||KC.ph==='aim'||KC.ph==='wind'))dt*=4.2;return _t.call(this,o,K,e,dt,kopf);};}
// Münzen dicht vor der freien Kamera ausblenden
{const L=FX3.pre,i=L.findIndex(f=>/eur30Mesh\(\)/.test(String(f)));if(i>=0){const f=L[i];L[i]=function(){if(!(KC.on&&KCF.live&&KCF.k>.05&&G3.cam))return f.apply(this,arguments);const a=EUR30.coins,c=G3.cam.position,m=KC.cm==='aim'||KC.cm==='ego'?170:80;EUR30.coins=a.filter(q=>Math.hypot(q.x-c.x,q.h+4-c.y,(q.z||0)-c.z)>m);try{return f.apply(this,arguments);}finally{EUR30.coins=a;}};}}
// Elite-Balken und Randpfeile: nur für Bullen vor der Kamera (dahinter wurden sie gespiegelt irgendwo ins Bild gemalt)
function vor38(f){return function(){if(!(KC.on&&KCF.live!==undefined&&KCF.k>.02&&G3.on&&G3.cam))return f.apply(this,arguments);const a=enemies;enemies=a.filter(e=>{const q=kcProj(e.x,GROUND-e.y+e.h*.5,enZ(e));return q.ok;});try{return f.apply(this,arguments);}finally{enemies=a;}};}
el26Draw=vor38(el26Draw);oa26Draw=vor38(oa26Draw);
// Fadenkreuz, Flugbahn und fliegender Kopf treffen den Bullen dort, wo er wirklich steht (Tiefe)
let ZI38=0,ZN38=0;
{const _p=kcProj;kcProj=function(x,y,z){if(ZI38){const t=KC.aim&&KC.aim.cur,q=t&&t!==boss&&!t.rs?enZ(t):0;if(z===2){const s=Math.min(1,(ZN38+++2)/16),H=KHH.w&&KHH.w.outer.visible?KHH.w.outer.position:null,h=H&&grabHandPos();if(H){x+=(H.x-h.x)*(1-s);y+=(H.y-(GROUND-h.y))*(1-s);}z=(H?H.z:2)*(1-s)+q*s;}else z=q;}return _p(x,y,z);};}
{const _k=kcReticle;kcReticle=function(){ZI38=1;ZN38=0;try{return _k.apply(this,arguments);}finally{ZI38=0;}};}
{const _f=kcHeadFly;kcHeadFly=function(){if(state==='PLAY'&&!ev)for(const g of gibs){const q=g.kc,t=q&&q.tgt;if(t&&t!==boss&&!t.dead&&!t.gone){const r=Math.max(1,q.tt-q.t);g._z=pz(g)+((enZ(t)/GZF38)-pz(g))/r;}}return _f.apply(this,arguments);};}
const GZF38=.6;

// Wurfarm in der Ego-Sicht: folgt der Blickrichtung (auch steil nach oben), Faust greift den Kopf am Schopf, Holen und Werfen mit Schwung
const EG38=T3?{q0:new T3.Quaternion(),q:new T3.Quaternion(),m:new T3.Matrix4(),o:new T3.Vector3(),z:new T3.Vector3(),u:new T3.Vector3(0,1,0),h:new T3.Vector3(),t:new T3.Vector3(),x:new T3.Vector3(),y:new T3.Vector3(),n:new T3.Vector3()}:null;
function ego38(){const o=g3E.map.get(P),F=KCF,c=G3.cam;if(!o||!o.c32)return;if(!c||!KC.on||!F.ego||!F.arm||F.k<=.5||!o.grp.visible){if(o._eg38){o._eg38=0;for(const i of[15,16])if(o.bones[i])o.bones[i].scale.setScalar(1);}return;}const E=EG38,f=P.face<0?-1:1;o._eg38=1;for(const i of[15,16])if(o.bones[i])o.bones[i].scale.setScalar(.001);
  E.m.lookAt(E.o.set(0,0,0),E.z.set(f,0,0),E.u);E.q0.setFromRotationMatrix(E.m).invert();E.q.copy(c.quaternion).multiply(E.q0);o.grp.quaternion.premultiply(E.q);
  const w=KC.ph==='wind'?kl37(kcPt()/20,0,1):0,a=w<.55?ss37(w/.55):1-ss37((w-.55)/.3)*1.5,tt=G3.t,b=o.bones;
  // Handrücken nach oben, Finger nach vorn unten gekrallt
  E.y.set(-.90,.44,.06).normalize();E.n.set(.44,.90,0);E.n.addScaledVector(E.y,-E.n.dot(E.y)).normalize();E.x.crossVectors(E.y,E.n);E.m.makeBasis(E.x,E.y,E.n);b[11].quaternion.setFromRotationMatrix(E.m);r35Hand(o,1,.80,.55,true);
  o.grp.updateMatrixWorld(true);b[11].getWorldPosition(E.h);E.t.set(14.5+a*7+Math.sin(tt*1.7)*.35,-2.2+a*9+Math.sin(tt*2.2)*.5,-55+a*9).applyMatrix4(c.matrixWorld);o.grp.position.add(E.t.sub(E.h));o.grp.updateMatrixWorld(true);
  const u=o.mat&&o.mat.userData.u;if(u){if(u.uRimB)u.uRimB.value*=.45;if(u.uTint)u.uTint.value.w*=.35;if(u.uFlash)u.uFlash.value.w*=.4;}
  const W=KHH.w&&KHH.w.outer;if(W&&W.visible){b[11].getWorldPosition(E.h);E.t.set(0,0,-4.5).applyQuaternion(c.quaternion);const g=P.grab&&P.grab.e,br=g&&g.type==='brute';W.position.set(E.h.x+E.t.x,E.h.y-(br?12.2:10.6),E.h.z+E.t.z);}}
{const _g=g3Player;g3Player=function(){const r=_g.apply(this,arguments);try{ego38();}catch(e){if(!K37.err++)console.warn('Ego-Arm',e);}return r;};}
{const _t=kcThrowHead;kcThrowHead=function(g){const W=KHH.w&&KHH.w.outer.visible?KHH.w.outer.position.z:null,r=_t.apply(this,arguments),h=gibs[gibs.length-1];if(W!==null&&h&&h.kc)h._z=W/GZF38;return r;};}

// Funken und Leuchtspuren dicht vor der freien Kamera weglassen (sonst „Kometen“ quer durchs Bild)
let NL38=null;function nah38(x,y,z){const c=NL38;return c&&(x-c.x)*(x-c.x)+(y-c.y)*(y-c.y)+(z-c.z)*(z-c.z)<NR2_38;}const NR2_38=95*95;
{const _f=g3FxUpd;g3FxUpd=function(){NL38=KC.on&&KCF.live&&KCF.k>.05&&!ev&&G3.cam?G3.cam.position:null;try{return _f.apply(this,arguments);}finally{NL38=null;}};}
{const _s=sp9;sp9=function(x,y,z){if(NL38&&nah38(x,y,z))return;return _s.apply(this,arguments);};}
