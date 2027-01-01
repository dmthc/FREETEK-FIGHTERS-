// ================= Stand 3D-37 · Teil 25: FUNDSACHEN IN 3D (Asservatenkiste, Fliegenpilz, Lachgasballon) =================
// Vorher: flache Pixelbilder auf der 2D-Ebene über dem 3D-Bild. Jetzt echte Modelle mit Schatten, Deckel zum Aufklappen, Lichtsäule in der Farbe des Inhalts.
const FU39={L:new Map(),leer:[],weg:[],t:null,err:0};
const dreh39=(P,n)=>new T3.LatheGeometry(new T3.SplineCurve(P.map(p=>new T3.Vector2(p[0],p[1]))).getPoints(P.length*4).map(v=>{v.x=Math.max(0,v.x);return v;}),n||28);
const kante39=(P,n)=>new T3.LatheGeometry(P.map(p=>new T3.Vector2(p[0],p[1])),n||28);
const schraeg39=(w,h,d,k)=>{const g=gBox(w,h,d),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+p.getY(i)*k);g.computeVertexNormals();return g;};
// ---------- Modelle ----------
WEAP3.ki39=F=>{F.add(0,gRBox(25,10.4,15,1.2),'#3a5c40',{p:[0,6.3,0],g:.18});F.add(0,gRBox(25.8,1.8,15.8,.5),'#1b231c',{p:[0,1.5,0]});F.add(0,gRBox(26,1.6,16,.5),'#a3acb8',{p:[0,11.5,0],g:.6});
  for(const s of[-1,1]){for(const x of[-9.4,9.4])F.add(0,gRBox(1.5,7.4,.9,.3),'#2b4631',{p:[x,6.6,s*7.6]});for(const q of[-1,1]){F.add(0,gRBox(3.2,3.0,3.2,.8),'#b4bdc9',{p:[q*11.5,2.3,s*6.5],g:.6});F.add(0,gRBox(2.4,8.2,2.4,.6),'#2b4631',{p:[q*11.9,6.4,s*6.9]});}
    F.add(0,gTorus(2.5,.55,7,14,Math.PI),'#14171b',{p:[s*12.9,7.0,0],r:[0,Math.PI/2,Math.PI]});F.add(0,gRBox(.9,1.5,6.6,.3),'#8e97a3',{p:[s*12.6,7.4,0],g:.4});}
  F.add(0,gBox(16.4,3.5,.5),'#14161a',{p:[0,6.9,7.5]});for(let i=0;i<5;i++)F.add(0,schraeg39(1.7,3.5,.3,.55),'#f4c81a',{p:[-6.5+i*3.25,6.9,7.72],g:.2,e:.10});
  F.add(0,gRBox(6.2,2.9,.35,.15),'#f4f1e6',{p:[3.9,3.5,7.62]});F.add(0,gBox(6.2,.7,.2),'#d0202c',{p:[3.9,4.6,7.78]});for(let i=0;i<9;i++)F.add(0,gBox(i%3===0?.42:.22,1.3,.2),'#15171b',{p:[1.6+i*.56,3.2,7.78]});
  F.add(0,gBox(22.4,.5,12.4),'#0b0e0f',{p:[0,12.2,0]});for(const s of[-1,1]){F.add(0,gRBox(22.6,1.1,.9,.3),'#2b4631',{p:[0,12.5,s*6.6]});F.add(0,gRBox(.9,1.1,13,.3),'#2b4631',{p:[s*11.5,12.5,0]});}};
WEAP3.kd39=F=>{F.add(0,gRBox(26.2,3.5,16.2,1.1),'#456b4c',{p:[0,2.0,7.8],g:.22});F.add(0,gRBox(26.4,1.1,16.4,.4),'#a3acb8',{p:[0,.55,7.8],g:.6});F.add(0,gBox(22,.4,12.2),'#0d1112',{p:[0,-.05,7.8]});
  for(const x of[-8.2,0,8.2])F.add(0,gRBox(1.7,.9,14.6,.35),'#355740',{p:[x,3.9,7.8]});for(const s of[-1,1]){F.add(0,gRBox(2.9,3.4,1.0,.35),'#ccd4de',{p:[s*7.4,.2,16.2],g:.75});F.add(0,gRBox(1.9,1.1,.7,.25),'#7c8591',{p:[s*7.4,-.7,16.8],g:.5});for(const q of[0,1])F.add(0,gRBox(3.0,2.2,3.0,.7),'#b4bdc9',{p:[s*11.8,2.6,1.3+q*13],g:.6});}
  F.add(0,gTorus(3.5,.62,8,16,Math.PI),'#14171b',{p:[0,3.9,7.8]});F.add(0,gRBox(5.2,1.3,1.5,.5),'#22272d',{p:[0,7.3,7.8]});};
WEAP3.pi39=F=>{F.add(0,dreh39([[0,0],[2.4,.1],[3.7,1.1],[3.5,2.7],[2.5,4.4],[2.05,7],[1.9,9.6],[1.7,11]],22),'#f4ecd9',{e:.04});for(let i=0;i<3;i++)F.add(0,gTorus(3.35-i*.33,.28,5,20),'#e2d4b8',{p:[0,2.5+i*.8,0],r:[Math.PI/2,0,0]});
  F.add(0,kante39([[4.1,6.5],[3.5,7.6],[1.95,8.5]],26),'#fff8e6',{e:.05});F.add(0,kante39([[1.95,8.4],[3.3,7.4],[4.0,6.4]],26),'#e8dabd');
  F.add(0,kante39([[9.1,9.5],[5.6,10.3],[1.6,10.8]],36),'#d9c39c');for(let i=0;i<22;i++){const a=i/22*TAU;F.add(0,gBox(6.8,.55,.22),'#f6e7c6',{p:[Math.cos(a)*5.3,10.0,-Math.sin(a)*5.3],r:[0,a,.10]});}
  const K=[[9.0,9.35],[9.75,9.75],[9.95,10.9],[9.3,13.0],[7.6,15.1],[5.1,16.6],[2.5,17.4],[0,17.6]],C=new T3.SplineCurve(K.map(p=>new T3.Vector2(p[0],p[1])));F.add(0,new T3.LatheGeometry(C.getPoints(26).map(v=>{v.x=Math.max(0,v.x);return v;}),36),'#e3152c',{e:.10,g:.55});
  const W=[[.34,.2,1.5],[.34,1.5,1.2],[.36,2.7,1.6],[.33,3.9,1.25],[.36,5.2,1.5],[.55,.9,1.55],[.56,2.2,1.3],[.54,3.4,1.5],[.57,4.6,1.2],[.55,5.8,1.45],[.75,.4,1.25],[.76,2.9,1.35],[.74,4.9,1.15],[.97,1.5,1.2]];
  for(const[u,a,s]of W){const p=C.getPoint(u),t=C.getTangent(u),th=Math.atan2(t.y,-t.x);F.add(0,gEll(s,.62,s*.9,9,6),'#fff6e2',{p:[Math.cos(a)*p.x,p.y,-Math.sin(a)*p.x],r:[0,a,-(Math.PI/2-Math.atan2(-t.x,t.y))],e:.12});}};
WEAP3.ba39=F=>{F.add(0,gCone(1.5,1.9,12),'#5b8fe6',{p:[0,15.1,0]});F.add(0,gTorus(1.15,.36,7,14),'#4a7cd6',{p:[0,14.2,0],r:[Math.PI/2,0,0]});let a=[0,14,0];for(let i=1;i<=9;i++){const b=[Math.sin(i*.9)*1.0,14-i*1.55,Math.cos(i*1.1)*.6];stab37(F,a,b,.20,'#eef2fa',{n:5});a=b;}};
function ballon39(){if(FU39.bg)return[FU39.bg,FU39.bm];FU39.bg=dreh39([[.9,15.4],[2.0,16.4],[4.6,18.9],[7.0,22.6],[8.2,26.8],[7.9,31.0],[5.9,34.4],[3.0,36.2],[0,36.8]],32);const m=FU39.bm=new T3.MeshLambertMaterial({color:0x5a96ff,transparent:true,depthWrite:false,emissive:0x0c2a66});
  m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <output_fragment>',`{vec3 N=normalize(normal),V=normalize(vViewPosition);float fr=pow(1.0-clamp(abs(dot(N,V)),0.0,1.0),2.0),s1=pow(max(dot(N,normalize(vec3(-.46,.62,.64))),0.0),70.0),s2=pow(max(dot(N,normalize(vec3(.55,-.25,.62))),0.0),14.0);
  outgoingLight=outgoingLight*(.72+.45*fr)+vec3(.30,.55,1.25)*fr*.55+vec3(.35,.5,.8)*s2*.22+vec3(1.25)*s1;diffuseColor.a=clamp(.66+.32*fr+s1,0.0,1.0);}
#include <output_fragment>`);};m.customProgramCacheKey=()=>'ballon39';return[FU39.bg,m];}
// ---------- Licht: weiche Säule (dreht sich zur Kamera), Bodenring, Glut in der Kiste ----------
function saeuleT39(){if(FU39.t)return FU39.t;const[c,x]=mkCv(64,256),I=x.createImageData(64,256);for(let j=0;j<256;j++)for(let i=0;i<64;i++){const u=Math.abs(i-31.5)/31.5,v=j/255,w=.50+.50*v,q=Math.max(0,1-u/w),a=(Math.pow(q,2.2)*.42+Math.exp(-Math.pow(u/.13,2))*.55)*Math.pow(v,1.5)*(v>.97?(1-v)/.03:1),k=(j*64+i)*4;I.data[k]=I.data[k+1]=I.data[k+2]=255;I.data[k+3]=255*Math.min(1,a);}x.putImageData(I,0,0);return FU39.t=new T3.CanvasTexture(c);}
function glutT39(){if(FU39.gt)return FU39.gt;const[c,x]=mkCv(64,64),g=x.createRadialGradient(32,32,2,32,32,34);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return FU39.gt=new T3.CanvasTexture(c);}
const lichtM39=(t,col,o)=>new T3.MeshBasicMaterial(Object.assign({map:t,color:col,transparent:true,opacity:0,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,fog:false},o));
function farbe39(p){if(p.k==='shroom')return'#ff3ad8';if(p.k==='gas')return'#6ab0ff';const it=p.it;return it.t==='w'?RAR[it.r].c:'#5aff4a';}
function neu39(p){const g=new T3.Group(),D={g,k:p.k,col:farbe39(p),f:0,t:null,a:0,w:{x:0,v:0},h:0,ph:Math.abs(p.x*.37)%TAU,lag:0};g.rotation.order='YXZ';D.in=new T3.Group();g.add(D.in);
  if(p.k==='loot'){D.in.add(propInst('w_ki39',WEAP3.ki39));D.d=new T3.Group();D.d.position.set(0,12.3,-7.8);D.d.add(propInst('w_kd39',WEAP3.kd39));D.in.add(D.d);
    D.gl=new T3.Mesh(new T3.PlaneGeometry(22,12),lichtM39(glutT39(),D.col));D.gl.rotation.x=-Math.PI/2;D.gl.position.y=13.2;D.gl.renderOrder=6;D.in.add(D.gl);
    D.led=new T3.Mesh(gRBox(16.4,.8,.6,.25),new T3.MeshBasicMaterial({color:D.col}));D.led.position.set(0,9.5,7.7);D.in.add(D.led);D.r=p.it.t==='w'?p.it.r:-1;D.hh=p.it.t==='w'?122+D.r*22:96;D.zz=42;}
  else if(p.k==='shroom'){D.in.add(propInst('w_pi39',WEAP3.pi39));D.in.scale.setScalar(1.12);D.hh=72;D.zz=40;}
  else{const[bg,bm]=ballon39(),b=new T3.Mesh(bg,bm);b.castShadow=true;b.renderOrder=5;D.in.add(propInst('w_ba39',WEAP3.ba39));D.in.add(b);D.hh=0;D.zz=18;}
  if(D.hh){D.s=new T3.Mesh(new T3.PlaneGeometry(1,1),lichtM39(saeuleT39(),D.col));D.s.renderOrder=4;G3.scene.add(D.s);D.b=new T3.Mesh(new T3.PlaneGeometry(2,2),lichtM39(riT9(),D.col));D.b.rotation.x=-Math.PI/2;D.b.renderOrder=3;G3.scene.add(D.b);}
  const e=p.k==='gas'?null:enemies.find(q=>q.dead&&q.dT<8&&!q.rs&&Math.abs(q.x-p.x)<16);D.z=e?enZ(e):D.zz;G3.scene.add(g);return D;}
function frei39(D){G3.scene.remove(D.g);for(const m of[D.s,D.b])if(m){G3.scene.remove(m);m.geometry.dispose();m.material.dispose();}if(D.gl){D.gl.geometry.dispose();D.gl.material.dispose();D.led.geometry.dispose();D.led.material.dispose();}}
function sicht39(D,v){D.g.visible=v;if(D.s){D.s.visible=v;D.b.visible=v;}}
function bild39(D,p,tt){const df=D.t===null?0:Math.max(0,Math.min(6,tt-D.t));D.t=tt;sicht39(D,true);const Y=GROUND-p.y,bo=GROUND-groundAt(p.x),luft=p.k!=='gas'&&Y>bo+.6,bp=beatPulse(),I=D.in,C=G3.cam.position;
  D.z+=(D.zz-D.z)*Math.min(1,df*.10);D.g.position.set(p.x,Y,D.z);let of=0,hell=1;
  if(p.k==='gas'){if(p.thrown){D.g.rotation.set(0,0,-(p.rot||0)*.55);I.position.y=0;}else{const r=D.g.rotation;r.z+=(Math.sin(tt*.05+p.x)*.15-r.z)*Math.min(1,df*.1);r.y=Math.sin(tt*.021)*.5;}I.scale.set(1+Math.sin(tt*.17)*.012,1-Math.sin(tt*.17)*.012,1);return;}
  // Landung: kurzes Stauchen mit Nachfedern, etwas Staub
  if(luft)D.lag=Math.max(D.lag,Math.abs(p.vy||0));else if(D.lag>0){D.w.v-=Math.min(.20,.035*D.lag);if(D.lag>1.4&&V8.df>0)staub8(p.x,D.z,3,{r:rnd(4,7),a:.24});D.lag=0;}
  for(let i=0;i<df;i++){D.w.v+=(-D.w.x*.16-D.w.v*.20);D.w.x+=D.w.v;}const q=kl37(D.w.x,-.34,.34);
  if(p.k==='shroom'){const n=Math.abs(P.x-p.x)<70&&!luft?kl37((P.x-p.x)/40,-1,1):0;D.a+=(n-D.a)*Math.min(1,df*.16);I.rotation.y=tt*.021+D.ph;const k=1+bp*.055+Math.sin(tt*.11+D.ph)*.015;I.scale.set(1.12/Math.sqrt(k)*(1-q*.5),1.12*k*(1+q),1.12/Math.sqrt(k)*(1-q*.5));D.g.rotation.z=-D.a*.34+(luft?-(p.vy||0)*.10:Math.sin(tt*.07+D.ph)*.05);I.position.y=.2+bp*1.6;}
  else{const t=p.openT?p.openT+(hitstop>0?0:G3.sub||0):0;D.g.rotation.y=-.34+Math.sin(D.ph*3)*.16;D.g.rotation.z=luft?(p.vy||0)*.055:0;of=t?Math.min(1,t/10):0;const u=of-1,au=of?1+2.9*u*u*u+1.9*u*u:0;D.d.rotation.x=-au*1.92;
    I.position.y=t&&t<9?Math.sin(t/9*Math.PI)*3.2:0;I.scale.set(1-q*.45,1+q,1-q*.45);D.auf=of;hell=t?(t<24?1+of*1.5:Math.max(0,2.5*(1-(t-24)/15))):1;D.gl.material.opacity=t?Math.min(1,t/5)*(t<26?1:Math.max(0,1-(t-26)/13)):0;
    if(t>=1&&!D.fk){D.fk=1;for(let i=0;i<14;i++)rauch8(p.x+rnd(-8,8),Y+13,D.z+rnd(-4,4),{k:3,g:-.12,br:.95,vx:rnd(-1.5,1.5),vy:rnd(1.4,3.6),vz:rnd(-.8,1.2),r:.6,L:ri(16,30),a:1,c:i%3?D.col:'#ffffff'});}
    if(t&&t<30)g3Light(p.x,GROUND-Y-22,D.z+14,D.col,1.5*Math.min(1,t/4)*(1-Math.max(0,t-20)/10),170,4,'fu39');}
  const al=(luft?.35:1)*hell,S=D.s,hh=D.hh*(1+.25*of);S.material.opacity=Math.min(1,(.50+bp*.20)*al);S.scale.set(30*(1+.5*of),hh,1);S.position.set(p.x,Y+hh/2+(of?12:0),D.z-(p.k==='loot'?0:2));S.rotation.y=Math.atan2(C.x-p.x,C.z-D.z);
  const r=(p.k==='loot'?19:13)*(1+bp*.16);D.b.material.opacity=Math.min(1,(.34+bp*.26)*al*(luft?0:1));D.b.position.set(p.x,Math.max(bo,0)+1.3,D.z);D.b.scale.set(r,r*.72,1);}
function fund39(){const f=G3.frame,an=state==='PLAY'&&!an12()&&!rsAct(),tt=T+(hitstop>0?0:G3.sub||0);
  if(an)for(const p of pickups){if(p.got||p.k!=='shroom'&&p.k!=='gas'&&!(p.k==='loot'&&p.it))continue;let D=FU39.L.get(p);if(!D)FU39.L.set(p,D=neu39(p));D.f=f;bild39(D,p,tt);}
  for(const[p,D]of FU39.L){if(D.f===f)continue;if(!an){sicht39(D,false);continue;}FU39.L.delete(p);
    if(p.got&&p.k==='loot'){if(D.s){G3.scene.remove(D.s);G3.scene.remove(D.b);}D.gl.visible=false;D.led.material.color.setHex(0x1c2420);D.x=p.x;D.y=GROUND-groundAt(p.x);D.t0=tt;FU39.leer.push(D);if(FU39.leer.length>5)frei39(FU39.leer.shift());}
    else if(p.got){D.t0=tt;D.x=p.x;D.y=GROUND-p.y;FU39.weg.push(D);}else frei39(D);}
  // leere Kisten bleiben eine Weile offen liegen
  FU39.leer=FU39.leer.filter(D=>{const t=tt-D.t0;if(t>560||t<0||D.x<cam-330){frei39(D);return false;}D.g.visible=an;D.g.position.y=D.y-Math.max(0,t-500)/60*22;return true;});
  // eingesammelte Pilze und Ballons fliegen zum Helden und schrumpfen dabei weg
  FU39.weg=FU39.weg.filter(D=>{const t=(tt-D.t0)/11;if(!(t>=0&&t<1)){frei39(D);return false;}if(D.s){D.s.visible=D.b.visible=false;}const k=t*t*(3-2*t);D.g.visible=an;D.g.position.set(D.x+(P.x-D.x)*k,D.y+(GROUND-P.y+(D.k==='gas'?34:46)-D.y)*k+Math.sin(t*Math.PI)*9,D.z+(16-D.z)*k);D.g.rotation.y+=.3;D.g.scale.setScalar(Math.max(.01,1-k*.92));return true;});}
{const _u=g3UpdEnts;g3UpdEnts=function(){const r=_u.apply(this,arguments);if(FU39.err<3)try{fund39();}catch(e){if(++FU39.err>=3){for(const[,D]of FU39.L)frei39(D);FU39.L.clear();}console.warn('Fundsachen',e);}return r;};}
{const _h=g3HideGame;g3HideGame=function(){const r=_h.apply(this,arguments);for(const[,D]of FU39.L)sicht39(D,false);for(const D of FU39.leer)D.g.visible=false;for(const D of FU39.weg)D.g.visible=false;return r;};}
{const _s=setupLevel;setupLevel=function(){for(const[,D]of FU39.L)frei39(D);FU39.L.clear();for(const D of FU39.leer)frei39(D);for(const D of FU39.weg)frei39(D);FU39.leer.length=FU39.weg.length=0;return _s.apply(this,arguments);};}
{const _d=drawPickup;drawPickup=function(c,p){if(G3.on&&FU39.err<3&&p&&(p.k==='shroom'||p.k==='gas'||p.k==='loot'&&p.it))return;return _d.apply(this,arguments);};}
// aufsteigendes Funkeln in der Lichtsäule
FX3.pre.push((PN,PA)=>{if(state!=='PLAY')return;const tt=T+(hitstop>0?0:G3.sub||0);for(const[p,D]of FU39.L){if(D.f!==G3.frame||!D.s||p.openT>26)continue;const n=(p.k==='shroom'?4:5+Math.max(0,D.r)*2)>>(G3.q==='niedrig'?1:0);for(let i=0;i<n;i++){const k=((tt*.011+i/n+p.x*.0007)%1+1)%1,w=Math.sin(k*Math.PI);ptPush(PA,p.x+Math.sin(k*9+i*2.1)*9,p.y-5-k*D.hh*.8,D.z+Math.cos(k*7+i*1.7)*6,i%2?'#ffffff':D.col,1.3+w*1.6,w*.9);}}});
// ---------- Beute-Anzeige: Pilz und Ballon als saubere Symbole statt hochgezogener Pixelbilder ----------
function pilz39(c){const O='#0a0412';c.lineJoin='round';c.lineCap='round';c.strokeStyle=O;c.lineWidth=5;let g=c.createLinearGradient(-12,0,14,0);g.addColorStop(0,'#fffaf0');g.addColorStop(1,'#d9c8a6');c.beginPath();c.moveTo(-8,-4);c.quadraticCurveTo(-7,14,-14,27);c.quadraticCurveTo(-12,35,0,35);c.quadraticCurveTo(12,35,14,27);c.quadraticCurveTo(7,14,8,-4);c.closePath();c.fillStyle=g;c.fill();c.stroke();
  c.beginPath();c.moveTo(-8,9);c.quadraticCurveTo(-15,13,-16,19);c.quadraticCurveTo(0,13,16,19);c.quadraticCurveTo(15,13,8,9);c.closePath();c.fillStyle='#fffaf0';c.fill();c.lineWidth=3;c.stroke();c.lineWidth=5;
  c.beginPath();c.moveTo(-37,2);c.quadraticCurveTo(0,13,37,2);c.quadraticCurveTo(0,-9,-37,2);c.closePath();c.fillStyle='#e9d5ae';c.fill();c.stroke();g=c.createRadialGradient(-10,-24,3,0,-8,42);g.addColorStop(0,'#ff6a6a');g.addColorStop(.4,'#ee1c34');g.addColorStop(1,'#a60a22');
  c.beginPath();c.moveTo(-38,3);c.quadraticCurveTo(-40,-35,0,-37);c.quadraticCurveTo(40,-35,38,3);c.quadraticCurveTo(0,-7,-38,3);c.closePath();c.fillStyle=g;c.fill();c.stroke();c.fillStyle='#fff8ea';for(const[a,b,r,s]of[[-17,-19,6.5,.8],[5,-27,6,.7],[22,-13,5,1],[-2,-11,4.6,.8],[-29,-7,3.6,1.1],[12,-6,3.2,.8]]){c.beginPath();c.ellipse(a,b,r,r*s,a*.01,0,TAU);c.fill();}
  c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3;c.beginPath();c.moveTo(-28,-20);c.quadraticCurveTo(-20,-30,-8,-32);c.stroke();}
function ball39(c){const O='#0a0412';c.lineJoin='round';c.lineCap='round';c.strokeStyle=O;c.lineWidth=5;c.beginPath();c.moveTo(0,22);c.quadraticCurveTo(8,30,0,37);c.stroke();c.strokeStyle='#eef2fa';c.lineWidth=2;c.stroke();c.strokeStyle=O;c.lineWidth=5;c.beginPath();c.moveTo(-5,23);c.lineTo(5,23);c.lineTo(0,15);c.closePath();c.fillStyle='#4a7cd6';c.fill();c.stroke();
  const g=c.createRadialGradient(-9,-20,3,0,-8,34);g.addColorStop(0,'#cfe2ff');g.addColorStop(.3,'#7ab0ff');g.addColorStop(1,'#2a5ad0');c.beginPath();c.moveTo(0,17);c.bezierCurveTo(-34,4,-32,-38,0,-38);c.bezierCurveTo(32,-38,34,4,0,17);c.closePath();c.fillStyle=g;c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(-11,-23,4.5,8,.5,0,TAU);c.fill();}
{const _i=ls27Icon;ls27Icon=function(c,o,x,y,s){const I=o&&o.ic||{};if(I.k!=='spr'||I.fr!==SPR.shroom&&I.fr!==SPR.balloon)return _i.apply(this,arguments);c.save();try{c.translate(x,y);c.scale(s,s);(I.fr===SPR.shroom?pilz39:ball39)(c);}finally{c.restore();}};}
// ---------- Rig-Sturm beginnt: eine noch stehende Mitteilung („Weiter geht's!“) macht dem Titel Platz ----------
{const _s=startRigStorm;startRigStorm=function(){const r=_s.apply(this,arguments);if(r){const m=document.getElementById('msg');if(m){clearTimeout(m._t);m.classList.remove('on');}}return r;};}
// ================= Rig-Sturm: dieselben Schuss-Wirkungen wie auf der Straße (vorher dicke Leuchtstäbe, Punkte und Zylinder) =================
function sturm39(PN,PA,PS,TR,TG){const df=V8.df,E=G3.cam.position,nah=(x,y,z)=>{const a=x-E.x,b=y-E.y,c=z-E.z;return a*a+b*b+c*c<76*76;};
  for(const b of RS.bul){const vx=b.vx||0,vy=b.vh||0,vz=b.vz||0,v=Math.hypot(vx,vy,vz)||1,x=b.x,y=b.h,z=b.z,Y=GROUND-y;b.n9=(b.n9||0)+df;
    if(b.k==='flame'){const t=1-b.life/28;if(b.sd===undefined)b.sd=Math.random();pu9(x,y,z,4+t*17,'#241c1c',Math.max(0,1-t*.72)*.9,Math.max(.12,1.2-t*1.15),t*.55,b.sd);if(T%5===0&&b.sd<.12)g3Light(x,Y,z+10,'#ff8a30',1.5,260,4,'fl9');continue;}
    if(b.k==='bassw'){const r=(b.r||7);ptPush(PA,x,Y,z,'#00e5ff',r*3.0,.26);if(b.w28!=='bass'){const u=Math.hypot(vx,vz)||1,ux=vx/u,uz=vz/u;let p=null;for(let i=0;i<=14;i++){const a=i/14*TAU,q=[x-uz*Math.cos(a)*r,y+Math.sin(a)*r*.9,z+ux*Math.cos(a)*r];if(p)be9(p[0],p[1],p[2],q[0],q[1],q[2],1.5,'#40f0ff',.7);p=q;}}continue;}
    const gi=Math.atan2(-vz,vx),ni=Math.atan2(vy,Math.hypot(vx,vz));
    if(b.k==='stone'){ge9('stone',x,y,z,b.n9*.21,b.n9*.13,b.n9*.17,1);continue;}
    if(b.k==='grenade'){ge9('grenade',x,y,z,b.n9*.12,gi,-b.n9*.16,1.05);if(T%8<4)ptPush(PA,x,Y-3,z+2,'#ff2030',7,.95);continue;}
    if(b.k==='rocket'){ge9('rocket',x,y,z,b.n9*.12,gi,ni,1.05);const a=x-vx/v*9,c=y-vy/v*9,d=z-vz/v*9;pu9(a,c,d,5.5,'#2a2020',.95,1.1,.2,(b.n9*.37)%1);ptPush(PA,a,GROUND-c,d,'#ffa040',22,.4);if(df>0)for(let i=0;i<Math.min(3,Math.ceil(df));i++)rauch8(a-vx/v*i*v*.8,c-vy/v*i*v*.8,d-vz/v*i*v*.8,{r:3.4,L:ri(30,52),a:.42,vx:rnd(-.2,.2),vy:rnd(0,.35),br:.96,c:pick(['#8a8482','#6e6866','#9a9492'])});g3Light(x,Y,z+20,'#ff9a40',1.3,240,3,'ra9');continue;}
    if(b.k==='spore'){ptPush(PA,x,Y,z,b.c||'#5aff4a',13,.5);ptPush(PA,x,Y,z,'#e8ffe0',4.5,.95);continue;}
    if(nah(x,y,z))continue;if(b.k==='cannon'){sp9(x,y,z,vx,vy,vz,20,2.2,'#5aff8a',.8);ptPush(PA,x,Y,z,'#7aff9a',12,.75);ptPush(PA,x,Y,z,'#eafff0',5,.9);continue;}
    const l=Math.min(b.k==='pellet'?22:34,4+b.n9*v);sp9(x,y,z,vx,vy,vz,l,b.k==='pellet'?.85:1.0,b.c||'#ffe27a',.75);sp9(x,y,z,vx,vy,vz,l*.62,.42,'#fff8e4',1);}
  // Kugeln der Bullen: schmale rote Leuchtspur mit hellem Kern, Mündungsfeuer an der Dienstwaffe
  for(const b of RS.eb){const vx=b.vx||0,vy=b.vh||0,vz=b.vz||0,v=Math.hypot(vx,vy,vz)||1,x=b.x,y=b.h,z=b.z,neu=b.n9===undefined;b.n9=(b.n9||0)+df;if(neu)mf9(x-vx/v*3,y-vy/v*3,z-vz/v*3,vx/v,vy/v,vz/v,13,1);if(nah(x,y,z))continue;
    const l=Math.min(22,5+b.n9*v*.9);sp9(x+vx*.4,y+vy*.4,z+vz*.4,vx,vy,vz,l,1.35,'#ff5a22',.95);sp9(x+vx*.4,y+vy*.4,z+vz*.4,vx,vy,vz,l*.8,.58,'#fff0d0',1);ptPush(PA,x,GROUND-y,z,'#ff4a20',9.5,.42);}
  // Laser: derselbe gebündelte Strahl wie auf der Straße, aus der echten Mündung
  const B=RS.beam;if(B){const A=lauf9(),ax=A?A.x:B.x0,ay=A?A.y:B.h0,az=A?A.z:B.z0,ex=B.x1,ey=B.h1,ez=B.z1,f=.82+.18*Math.sin(T*2.3),L=Math.hypot(ex-ax,ey-ay,ez-az)||1;be9(ax,ay,az,ex,ey,ez,7.5*f,'#ff1fc0',.42);be9(ax,ay,az,ex,ey,ez,3.1,'#22e8ff',.85*f);be9(ax,ay,az,ex,ey,ez,1.15,'#ffffff',1);ptPush(PA,ax,GROUND-ay,az,'#40e8ff',13*f,.75);ptPush(PA,ex,GROUND-ey,ez,'#ff50d8',24*f,.6);ptPush(PA,ex,GROUND-ey,ez,'#ffffff',8,.9);
    if(df>0)for(let i=0;i<Math.min(4,Math.ceil(df*1.4));i++)rauch8(ex,ey,ez,{k:3,g:-.12,br:.96,vx:(ax-ex)/L*rnd(.5,3.4)+rnd(-1,1),vy:rnd(-.6,3),vz:(az-ez)/L*rnd(.5,3.4)+rnd(-1,1),r:rnd(.35,.6),L:ri(9,20),a:1});g3Light(ax,GROUND-ay,az,'#40e0ff',.9,170,3,'beamA');}
  for(const z of RS.zaps){const k=Math.min(1,z.t/6);if(k>0){blitz9(z.a.x,z.a.h,z.a.z,z.b.x,z.b.h,z.b.z,k);g3Light(z.b.x,GROUND-z.b.h,z.b.z+16,'#60c8ff',1.5*k,240,3,'zap0');}}}
// ---------- Rig-Sturm: Lärmschutz-Meldung als kleines Feld links statt quer über das Bild; Dach-Phase mit kleinem Titel und Pfeilen über den Bullen ----------
x32bHUD=function(){if(!X32B.muteOn)return;if(ev&&ev.ph!=='win'&&ev.ph!=='dj'){const p=eur30On()?eur30Pos():{x:UI11.xl+18,y:UI11.py+64};pille38(tr('LÄRMSCHUTZ: PEGEL GEDROSSELT · KEIN BEAT-BONUS').split(' · '),'#e2f21e',1,UI11.xl+18,p.y+(eur30On()?56:20));}
  for(const e of enemies){if(e.type!=='laerm'||e.dead||!e.rs)continue;const p=kcProj(e.x,(e.ry||0)+e.h+30,e.rz);if(p.ok)pfeil39(p.x,p.y-4,'#e2f21e',e.x);}};
function pfeil39(x,y,col,ph){const b=Math.sin(T*.2+(ph||0))*3,c=ctx;c.save();c.beginPath();c.moveTo(x-9,y-12+b);c.quadraticCurveTo(x,y-15+b,x+9,y-12+b);c.lineTo(x,y+1+b);c.closePath();c.fillStyle=col;c.strokeStyle='rgba(8,3,18,.85)';c.lineWidth=3;c.lineJoin='round';c.stroke();c.fill();c.restore();}
function dach39(){const e=ev;if(!e||e.type!=='rigsturm'||e.ph!=='roof')return;for(const o of enemies){if(!o.roof||o.dead||o.gone)continue;const p=kcProj(o.x,(o.ry||0)+o.h+20,o.rz);if(p.ok&&p.y>UI11.cy+8&&!(e.t<230&&p.y<UI11.cy+70&&Math.abs(p.x-640)<250))pfeil39(p.x,p.y,'#ff4a5a',o.x*.05);}
  if(e.t<230){const a=Math.min(1,e.t/8,(230-e.t)/24),s=1+Math.max(0,1-e.t/10)*.6;ctx.save();ctx.globalAlpha=a;ctx.translate(640,UI11.cy+26);ctx.scale(s,s);txt('OBEN AUF DEM RIG!',0,0,24,'#ff3350');ctx.restore();ctx.globalAlpha=a*Math.min(1,e.t/40);txt('RUNTERSCHIESSEN!',640,UI11.cy+50,12,'#ffffff');ctx.globalAlpha=1;}}
{const _m=showMsg;showMsg=function(t){if(t==='OBEN AUF DEM RIG!'&&rsAct()&&G3.on)return;return _m.apply(this,arguments);};}
{const _h=drawRigStormHUD;drawRigStormHUD=function(){const e=ev,_t=txt;if(e&&e.ph==='roof'){txt=function(s){if(s==='RUNTERSCHIESSEN!')return;return _t.apply(this,arguments);};try{_h.apply(this,arguments);}finally{txt=_t;}dach39();}else _h.apply(this,arguments);};}
{const _h=hn26Draw;hn26Draw=function(){if(ev&&ev.type==='rigsturm'&&ev.ph==='roof'&&ev.t<230){hn26Btn(null);return;}return _h.apply(this,arguments);};}
