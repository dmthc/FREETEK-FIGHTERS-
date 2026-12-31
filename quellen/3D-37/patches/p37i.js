// ================= Stand 3D-37 · Teil 9: ENDGEGNER UND FAHRZEUGE IN BEWEGUNG =================
// Federung, drehende Räder und Ketten, Blaulicht, Besatzung, Rückstoß, Wasserstrahlen, Einschlagmarken, Druckwellen, Einschusslöcher, Qualm und Explosionen.
// Mündungen und Schwachstellen kommen aus dem 3D-Modell: Geschossen wird dort, wo die Waffe wirklich ist, getroffen wird, was man sieht.
const O8=T3?{a:new T3.Vector3(),b:new T3.Vector3(),c:new T3.Vector3(),d:new T3.Vector3(),e:new T3.Vector3(),q:new T3.Quaternion(),r:new T3.Quaternion(),m:new T3.Matrix4(),n:new T3.Matrix4(),s:new T3.Vector3(),k:new T3.Color(),v:new T3.Vector3(-1,0,0),ray:new T3.Raycaster()}:null;
Object.assign(V8,{pool:{},wag:new Map(),teil:[],rie:null,kom:null,lt:undefined,uhr:0});
const frei8=()=>!!G3.yaw||(typeof KCF!=='undefined'&&KCF.k>.02);
const eb37=p=>{const E=G3.cam.position,t=E.z/Math.max(60,E.z-p.z);return[E.x+(p.x-E.x)*t,GROUND-(E.y+(p.y-E.y)*t)];};
const welt8=(o,x,y,z,out)=>(out||new T3.Vector3()).set(x,y,z).applyMatrix4(o.matrixWorld);
function merk8(v,b,n,p){if(frei8())return;const q=eb37(p);v.eb[n]=[q[0]-b.x,q[1]-b.y,G3.frame];}
function pt37(b,n,x,y){const v=b._v8,q=v&&v.eb[n];return q&&G3.frame-q[2]<30?{x:b.x+q[0],y:b.y+q[1]}:{x:b.x+x,y:b.y+y};}
// ---------- Qualm, Feuer, Tropfen, Gischt (y nach oben, Farben aus dem Leben: nichts Neonfarbenes) ----------
const RA8=[];
function rauch8(x,y,z,o){if(RA8.length>(G3.q==='niedrig'?110:300))return;RA8.push(Object.assign({x,y,z,vx:rnd(-.2,.2),vy:rnd(.35,.8),vz:rnd(-.15,.15),t:0,L:ri(46,84),r:9,dr:.30,c:'#2c292c',a:.40,k:0,br:.975,g:0},o));}
const feuer8=(x,y,z,s)=>rauch8(x+rnd(-5,5)*s,y,z+rnd(-5,5)*s,{k:1,vx:rnd(-.25,.25),vy:rnd(.7,1.5)*Math.sqrt(s),r:rnd(9,15)*s,dr:-.10*s,L:ri(16,30),a:.75});
const staub8=(x,z,n,o)=>{for(let i=0;i<n;i++)rauch8(x+rnd(-9,9),rnd(1,6),z+rnd(-8,8),Object.assign({vx:rnd(-.5,.9),vy:rnd(.12,.5),r:rnd(7,12),dr:.42,L:ri(30,56),c:pick(['#5a5048','#6a5e54','#4a4440']),a:.30},o));};
const tropf8=(x,y,z,vx,vy,vz,s)=>rauch8(x,y,z,{k:2,vx,vy,vz,g:-.17,br:1,r:s||1.6,dr:0,L:60,a:.8,c:pick(['#bfe4f8','#e8f8ff','#9ccfe8'])});
const FE8=['#fff3c4','#ffc24a','#ff8a1c','#e0480e','#7a2410'];
function ra8Bild(df,PN,PA,PS){for(let i=RA8.length-1;i>=0;i--){const p=RA8[i];p.t+=df;if(df>0){const b=Math.pow(p.br,df);p.vy+=p.g*df;p.vx*=b;p.vz*=b;if(!p.g)p.vy*=Math.pow(.99,df);p.x+=p.vx*df;p.y+=p.vy*df;p.z+=p.vz*df;p.r=Math.max(.5,p.r+p.dr*df);}
    if(p.t>=p.L||p.g&&p.y<0&&p.vy<0){RA8.splice(i,1);continue;}const u=p.t/p.L,y=GROUND-p.y;
    if(p.k===1){const c=FE8[Math.min(4,Math.floor(u*4.6))];ptPush(PA,p.x,y,p.z,c,p.r*2,(1-u*u)*p.a*.62);}
    else if(p.k===2)ptPush(PN,p.x,y,p.z,p.c,p.r*2,p.a);
    else ptPush(PS,p.x,y,p.z,p.c,p.r*2,Math.min(1,u*7)*(1-u)*p.a);}}
// ---------- Wasserstrahl: Schlauch auf einer Wurfbahn mit laufenden Schlieren, reißt nach vorn auf ----------
const ST8={m:new Map(),t:null};
function strT8(){if(ST8.t)return ST8.t;const[c,x]=mkCv(256,64);x.fillStyle='#000';x.fillRect(0,0,256,64);const r=rigRng(4711);for(let i=0;i<210;i++){const w=14+r()*80,h=1+r()*4.5,X=r()*256,Y=r()*64,a=.10+r()*.42;for(const ox of[0,-256])for(const oy of[0,-64]){const g=x.createLinearGradient(X+ox,0,X+ox+w,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.3,'rgba(255,255,255,'+a+')');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(X+ox,Y+oy,w,h);}}
  const t=ST8.t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;return t;}
const strR8=(A,B,h,out)=>(out||new T3.Vector3()).copy(B).sub(A).add(O8.s.set(0,4*h,0)).normalize();// Richtung an der Düse
function strahl37(key,A,B,h,o){o=o||{};const N=26,M=10;let s=ST8.m.get(key);if(!s){const g=new T3.BufferGeometry(),n=(N+1)*(M+1)*2,U=new Float32Array(n*2),S=new Float32Array(n),I=[];for(let l=0;l<2;l++)for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const k=(l*(N+1)+i)*(M+1)+j;U[k*2]=i/N;U[k*2+1]=j/M;S[k]=l;if(i<N&&j<M)I.push(k,k+M+1,k+1,k+1,k+M+1,k+M+2);}
    g.setAttribute('position',new T3.BufferAttribute(new Float32Array(n*3),3).setUsage(T3.DynamicDrawUsage));g.setAttribute('normal',new T3.BufferAttribute(new Float32Array(n*3),3).setUsage(T3.DynamicDrawUsage));g.setAttribute('uv',new T3.BufferAttribute(U,2));g.setAttribute('sch',new T3.BufferAttribute(S,1));g.setIndex(I);
    const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:strT8()},z:{value:0},L:{value:1},o:{value:1}},vertexShader:'attribute float sch;varying vec2 u;varying float s;varying vec3 n,v;void main(){u=uv;s=sch;vec4 q=modelViewMatrix*vec4(position,1.0);v=normalize(-q.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*q;}',
      fragmentShader:'uniform sampler2D t;uniform float z,L,o;varying vec2 u;varying float s;varying vec3 n,v;void main(){float a=texture2D(t,vec2(u.x*L-z,u.y*2.0)).r,b=texture2D(t,vec2(u.x*L*.55-z*.72+.31,u.y*3.0+.2)).r;float k=pow(max(0.0,abs(dot(normalize(n),normalize(v)))),s>.5?1.5:.55);float q=a*.62+b*.62;float d=s>.5?smoothstep(.10+.26*u.x,.80,q)*.62:mix(.95,smoothstep(.04,.42,q),smoothstep(.15,.85,u.x));vec3 c=mix(vec3(.50,.66,.78),vec3(.96,.99,1.0),clamp(q*1.35+.18,0.0,1.0));gl_FragColor=vec4(c,d*k*o*(1.0-.30*u.x));}'});
    const e=new T3.Mesh(g,m);e.frustumCulled=false;e.renderOrder=5;G3.scene.add(e);s={e,g,m,n,auf:0};ST8.m.set(key,s);}
  s.f=G3.frame;s.e.visible=true;const P=s.g.attributes.position.array,Q=s.g.attributes.normal.array,D=O8.a,X=O8.b,Y=O8.c,Z=O8.d,len=A.distanceTo(B),r0=o.r0||2.4,r1=o.r1||8,zt=V8.uhr;s.m.uniforms.z.value=zt*(520/118);s.m.uniforms.L.value=len/118;s.m.uniforms.o.value=o.a===undefined?1:o.a;const lg=o.lg===undefined?1:o.lg;
  for(let i=0;i<=N;i++){const u=i/N*lg,w=u*u,x=A.x+(B.x-A.x)*u,y=A.y+(B.y-A.y)*u+4*h*u*(1-u)+Math.sin(zt*21+u*9)*1.1*w,z=A.z+(B.z-A.z)*u+Math.sin(zt*17+u*7)*1.4*w;D.set(B.x-A.x,B.y-A.y+4*h*(1-2*u),B.z-A.z).normalize();X.set(-D.z,0,D.x).normalize();Y.crossVectors(X,D);
    for(let l=0;l<2;l++){const r=(r0+(r1-r0)*Math.pow(u,.8))*(l?1.75:1);for(let j=0;j<=M;j++){const a=j/M*TAU,c=Math.cos(a),q=Math.sin(a),k=((l*(N+1)+i)*(M+1)+j)*3;Z.set(0,0,0).addScaledVector(X,c).addScaledVector(Y,q);P[k]=x+Z.x*r;P[k+1]=Math.max(.3,y+Z.y*r);P[k+2]=z+Z.z*r;Q[k]=Z.x;Q[k+1]=Z.y;Q[k+2]=Z.z;}}}
  s.g.attributes.position.needsUpdate=true;s.g.attributes.normal.needsUpdate=true;
  // Tropfen lösen sich, Gischt am Aufprall
  const n=V8.df>0?Math.min(3,Math.ceil(V8.df)):0;if(lg>=1)for(let i=0;i<n;i++){const u=rnd(.45,.95),d=B.x>A.x?1:-1;if(i<2)tropf8(A.x+(B.x-A.x)*u,A.y+(B.y-A.y)*u+4*h*u*(1-u),A.z+(B.z-A.z)*u,d*rnd(1.5,3.4),rnd(-.4,.8),rnd(-.6,.6),rnd(.7,1.4));
      for(let k=0;k<2;k++)tropf8(B.x+rnd(-6,6),B.y+1,B.z+rnd(-6,6),d*rnd(-1.2,3.2),rnd(1.2,4.2),rnd(-1.6,1.6),rnd(.8,1.9));if(i<2)rauch8(B.x+rnd(-10,10),B.y+rnd(2,10),B.z+rnd(-8,8),{c:'#cfe2ec',a:.26,vx:d*rnd(-.3,1.3),vy:rnd(.2,.9),r:rnd(6,11),dr:.62,L:ri(20,38)});const w=rnd(.35,.98);rauch8(A.x+(B.x-A.x)*w,A.y+(B.y-A.y)*w+4*h*w*(1-w),A.z+(B.z-A.z)*w,{c:'#d6e6ee',a:.13+.10*w,vx:d*rnd(1.2,2.6),vy:rnd(-.7,-.1),vz:rnd(-.3,.3),r:r0+(r1-r0)*w,r1:(r0+(r1-r0)*w)*2.4,L:ri(14,24),br:.94});}
  return s;}
function strWeg8(){for(const s of ST8.m.values())if(s.f!==G3.frame)s.e.visible=false;}
// ---------- Einschlagmarken: zeigen genau die Fläche, die getroffen wird ----------
const MK8={L:[],t:null};
function mkT8(){if(MK8.t)return MK8.t;const[c,x]=mkCv(256,256);x.translate(128,128);x.strokeStyle='#fff';x.lineWidth=9;x.beginPath();x.arc(0,0,112,0,TAU);x.stroke();x.lineWidth=4;x.globalAlpha=.7;x.setLineDash([22,16]);x.beginPath();x.arc(0,0,84,0,TAU);x.stroke();x.setLineDash([]);x.globalAlpha=1;x.lineWidth=8;for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(124,0);x.lineTo(62,0);x.stroke();}
  const g=x.createRadialGradient(0,0,0,0,0,112);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(255,255,255,.34)');x.fillStyle=g;x.beginPath();x.arc(0,0,112,0,TAU);x.fill();return MK8.t=new T3.CanvasTexture(c);}
function marken8(){let i=0;for(const m of bossMarks){let q=MK8.L[i];if(!q){q=new T3.Mesh(new T3.PlaneGeometry(2,2),new T3.MeshBasicMaterial({map:mkT8(),transparent:true,depthWrite:false,blending:T3.AdditiveBlending,fog:false}));q.rotation.x=-Math.PI/2;q.renderOrder=3;G3.scene.add(q);MK8.L.push(q);}
    i++;const u=Math.min(1,m.t/m.L),r=(m.r||27)*(1.55-.55*ss37(u*4)),p=.5+.5*Math.sin(T*(.22+u*.35));q.visible=true;q.position.set(m.x,1.1,4);q.rotation.z=T*.018;q.scale.set(r,r*.86,1);q.material.color.setRGB(1,.30*(1-u)+.10*p,.05);q.material.opacity=.42+.40*p+.18*u;}
  for(;i<MK8.L.length;i++)MK8.L[i].visible=false;}
// ---------- Druckwelle am Boden: Erdwall mit hellem Kamm, Steine und Staub ----------
const WL8={L:[],t:null};
function wlT8(){if(WL8.t)return WL8.t;const[c,x]=mkCv(128,64),r=rigRng(99);for(let i=0;i<128;i++){const h=22+10*Math.sin(i*.31)+8*Math.sin(i*.83+1)+r()*9,g=x.createLinearGradient(0,64-h-6,0,64);g.addColorStop(0,'rgba(255,240,205,0)');g.addColorStop(.22,'rgba(255,236,196,.95)');g.addColorStop(.5,'rgba(196,160,118,.72)');g.addColorStop(1,'rgba(120,94,72,.55)');x.fillStyle=g;x.fillRect(i,64-h-6,1.4,h+6);}const t=WL8.t=new T3.CanvasTexture(c);t.wrapS=T3.RepeatWrapping;return t;}
function wellen8(){let i=0;for(const w of bossWaves){let q=WL8.L[i];if(!q){const g=new T3.CylinderGeometry(118,112,17,26,1,true,-.62,1.24);g.translate(0,8.5,-115);g.rotateY(Math.PI/2);q=new T3.Mesh(g,new T3.MeshBasicMaterial({map:wlT8().clone(),transparent:true,depthWrite:false,side:T3.DoubleSide,fog:false}));q.material.map.needsUpdate=true;q.material.map.repeat.set(3,1);q.renderOrder=4;G3.scene.add(q);WL8.L.push(q);}
    i++;const d=Math.sign(w.v)||-1,a=Math.min(1,w.t/5)*Math.min(1,(200-w.t)/40);q.visible=true;q.position.set(w.x,0,-6);q.scale.set(d,.85+.25*Math.sin(w.t*.8),1);q.material.map.offset.x=w.t*.031;q.material.opacity=a;
    if(V8.df>0){for(let k=0;k<2;k++){const z=rnd(-46,34);rauch8(w.x-d*(z*z/230)-d*rnd(2,12),rnd(2,7),z,{c:pick(['#7a6a58','#8e7c68','#5e5248']),a:.34,vx:d*rnd(-.2,1.2),vy:rnd(.3,1.1),r:rnd(5,9),dr:.5,L:ri(18,34)});}if(Math.random()<.7){const z=rnd(-40,30);rauch8(w.x-d*(z*z/230),4,z,{k:2,g:-.2,br:1,vx:w.v*rnd(.3,.8),vy:rnd(1.4,3.6),vz:rnd(-.6,.6),r:rnd(.9,2.1),dr:0,L:50,a:1,c:pick(['#5a4a3a','#7a6450','#3a302a'])});}}}
  for(;i<WL8.L.length;i++)WL8.L[i].visible=false;}
// Zeit seit dem letzten Bild (einmal je Bild; ruht bei Treffer-Stopp)
function tick8(){if(V8.fr===G3.frame)return;V8.fr=G3.frame;const tt=T+(hitstop>0?0:G3.sub||0);let df=V8.lt===undefined?0:tt-V8.lt;if(df<0||df>40)df=0;V8.lt=tt;V8.df=Math.min(df,8);V8.uhr+=V8.df/60;}
FX3.pre.push((PN,PA,PS)=>{tick8();ra8Bild(V8.df,PN,PA,PS);strWeg8();});
// ---------- Fahrzeuge holen und zurücklegen (einmal gebaut, immer wieder benutzt) ----------
const BAU8={taran:mTaran37,wawe:mWawe37,sky:mSky37,dozer:mDozer37,blind:mBlind37};
function hol8(k,S){const key=k+'|'+LV.k,L=V8.pool[key]||(V8.pool[key]=[]);let v=L.pop();if(!v){v=BAU8[k](wagen37(S));v.k=k;v.key=key;v.ent={};v.hid=[];for(const r of v.raeder)r.m.rotation.order='ZXY';G3.scene.add(v.grp);}
  v.S=S;v.innen.scale.setScalar(S);neu8(v);v.grp.visible=true;return v;}
function neu8(v){for(const o of v.hid)o.visible=true;v.hid.length=0;v.eb={};v.tote=0;v.tt=v.pT=undefined;v.vx=0;v.uhr=0;v.yaw=0;v.dr=0;v.F={};v.m={};v.todT=0;for(const k in v.f){v.f[k].x=v.f[k].v=0;}const u=v.mat.userData.u;u.uTint.value.set(.05,.045,.045,0);u.uFlash.value.set(1,.92,.82,0);if(v.lo){v.lo.count=0;v.lo.i=0;}for(const s of v.schw){if(s.m)s.m.visible=true;if(s.g)s.g.visible=true;if(s.k)s.k.visible=true;}if(v.glas)v.glas.visible=true;for(const l of v.sch)l.material.color.set('#c2c8d4');v.brand=0;v.kar.position.set(0,0,0);v.kar.rotation.set(0,0,0);v.grp.rotation.set(0,0,0);}
function leg8(v){v.grp.visible=false;for(const q of V8.teil)if(q.v===v)q.t=1e9;(V8.pool[v.key]||(V8.pool[v.key]=[])).push(v);}
function alt8(){for(const k in V8.pool)if(!k.endsWith('|'+LV.k)){for(const v of V8.pool[k])v.weg();delete V8.pool[k];}}
// Feder je Name am Fahrzeug
const fe8=(v,n,ziel,w,z)=>fed37(v.F[n]||(v.F[n]={x:ziel,v:0}),ziel,w,z,V8.df/60);
// ---------- Bewegung: Federung, Räder, Ketten, Blaulicht, Scheinwerfer ----------
function bewe8(v,x,y3,o){o=o||{};tick8();const df=V8.df,dt=df/60;if(v.pT===undefined||T-v.pT>24||T<v.pT){v.pT=T;v.px=x;v.vx=0;v.lx=x;v.ax=0;}
  else if(T>v.pT){const n=T-v.pT;let q=(x-v.px)/n;if(Math.abs(q)>20)q=0;const v0=v.vx;v.vx+=(q-v.vx)*(1-Math.pow(.5,n));v.ax=(v.vx-v0)/n;v.px=x;v.pT=T;}
  const S=v.S,dx=v.lx===undefined?0:kl37(x-v.lx,-40,40);v.lx=x;v.weg0=(v.weg0||0)+dx;const vb=Math.abs(v.vx),tot=o.tot,f=v.f;v.uhr+=dt;
  v.grp.position.set(x,y3,o.z===undefined?-v.hz*S-8:o.z);v.grp.rotation.set(o.kipp||0,o.yaw||0,o.rot||0,'YXZ');
  if(!v.flug){// Federung: Nicken beim Anfahren und Bremsen, Bodenwellen, Motorzittern
    const w=v.weg0,uneben=(Math.sin(w*.052)*.9+Math.sin(w*.131+1.3)*.55)*Math.min(1,vb*.5),mot=tot?0:(Math.sin(v.uhr*61)*.16+Math.sin(v.uhr*47+1)*.12)*(o.last||1);
    fed37(f.ni,kl37(v.ax*(o.yaw>1.5?-1:1)*.34+(o.nick||0),-.11,.11),9.5,.42,dt);fed37(f.he,uneben*.55+(o.hub||0),12,.38,dt);fed37(f.ro,Math.sin(w*.083+.7)*.012*Math.min(1,vb*.5)+(o.roll||0),10,.4,dt);
    v.kar.position.y=f.he.x+mot;v.kar.rotation.set(f.ro.x,0,f.ni.x);
    const drehw=(o.yaw>1.5?-1:1)*dx/S;for(const r of v.raeder){r.m.rotation.z-=drehw/r.r;r.m.position.y=r.y+Math.max(-.4,Math.sin((w+r.x*S)*.07)*.7*Math.min(1,vb*.5))+(o.rad?o.rad(r):0);}}
  // Blaulicht
  let hell=0;for(const b of v.blau){const a=tot?0:blitz37(b.s,b.ph);b.g.material.opacity=a*.95;O8.k.set(b.c||LV.light||'#2a6aff');if(a>.5){b.m.material.color.copy(O8.k).lerp(_v8w,.55);if(!b.c)hell=b.s?-1:1;}else b.m.material.color.copy(O8.k).multiplyScalar(tot?.05:.16+a);}
  if(hell&&!o.leise){const b=v.blau[0];g3Light(x+hell*60,GROUND-(y3+(b.y+16)*S),v.grp.position.z+70,LV.light||'#2a6aff',1.9,430,3,v);}
  for(const s of v.schw){const an=!tot;if(s.m)s.m.material.color.setHex(an?0xfff2c8:0x14130f);if(s.g)s.g.visible=an;if(s.k)s.k.visible=an&&G3.q!=='niedrig';}
  // Treffer: kurzes Aufglühen; Wrack: verkohlt
  const u=v.mat.userData.u;u.uFlash.value.w=o.blitz>0&&!tot?Math.min(.085,.03*o.blitz):0;u.uTint.value.w=tot?Math.min(.86,.30+tot*.012):Math.min(.34,Math.max(0,.5-(o.hp===undefined?1:o.hp))*.7);
  v.grp.updateMatrixWorld(true);}
const _v8w=T3?new T3.Color(1,1,1):null;
// Schaden sichtbar machen: unter der Hälfte qualmt es, unter einem Viertel brennt es
function scha8(v,hp,L){if(!(V8.df>0)||v.tote)return;const S=v.S;if(hp<.55&&Math.random()<(.62-hp)*.9*V8.df){const p=L[0];welt8(v.kar,p[0]+rnd(-6,6),p[1],p[2],O8.a);rauch8(O8.a.x,O8.a.y,O8.a.z,{r:rnd(7,12)*S,dr:.42,L:ri(50,90),a:.40+(.5-hp)*.35,c:pick(['#242124','#2e2a2c','#38333a']),vy:rnd(.6,1.2),vx:-v.vx*.2+rnd(-.2,.2)});}
  if(hp<.30&&Math.random()<.55*V8.df){const p=L[Math.random()<.6?0:Math.min(1,L.length-1)];welt8(v.kar,p[0],p[1]-2,p[2],O8.a);feuer8(O8.a.x,O8.a.y,O8.a.z,.8*S);if(Math.random()<.2)g3Light(O8.a.x,GROUND-O8.a.y,O8.a.z+30,'#ff8a30',1.1,240,8);}}
function ausp8(v,staerke){if(!v.auspuff||!(V8.df>0)||v.tote)return;if(Math.random()<(.10+staerke*.5)*V8.df){welt8(v.kar,v.auspuff[0],v.auspuff[1],v.auspuff[2],O8.a);rauch8(O8.a.x,O8.a.y,O8.a.z,{r:rnd(3,5)*v.S,dr:.30,L:ri(24,48),a:.20+staerke*.26,c:pick(['#3a3636','#4a4646','#2a2828']),vy:rnd(.6,1.3)+staerke*.6,vx:rnd(-.1,.3)-v.vx*.3});}}
// ---------- Einschusslöcher ----------
let _lo8=null;function loT8(){if(_lo8)return _lo8;const[c,x]=mkCv(64,64);x.translate(32,32);const g=x.createRadialGradient(0,0,2,0,0,30);g.addColorStop(0,'rgba(8,8,10,1)');g.addColorStop(.34,'rgba(12,11,12,1)');g.addColorStop(.42,'rgba(150,154,160,.95)');g.addColorStop(.56,'rgba(70,72,78,.65)');g.addColorStop(.8,'rgba(20,18,18,.32)');g.addColorStop(1,'rgba(10,10,10,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,30,0,TAU);x.fill();x.strokeStyle='rgba(160,164,170,.7)';x.lineWidth=1.6;for(let i=0;i<7;i++){const a=i*.9+.3,l=16+((i*7)%5)*2;x.beginPath();x.moveTo(Math.cos(a)*11,Math.sin(a)*11);x.lineTo(Math.cos(a+.1)*l,Math.sin(a+.1)*l);x.stroke();}return _lo8=new T3.CanvasTexture(c);}
function loch8(v,x,y,gr){if(!v||!v.huelle||v.tote||frei8()||V8.lof===G3.frame)return;V8.lof=G3.frame;const E=G3.cam.position,R=O8.ray;R.set(E,O8.a.set(x-E.x,GROUND-y-E.y,-E.z).normalize());v.huelle.matrixWorld.copy(v.kar.matrixWorld);const h=R.intersectObject(v.huelle,false)[0];if(!h)return;
  if(!v.lo){const m=new T3.MeshBasicMaterial({map:loT8(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,color:0x8a8e98});v.lo=new T3.InstancedMesh(new T3.PlaneGeometry(1,1),m,48);v.lo.count=0;v.lo.i=0;v.lo.frustumCulled=false;v.lo.renderOrder=2;v.kar.add(v.lo);}
  O8.m.copy(v.huelle.matrixWorld).invert();O8.b.copy(h.point).applyMatrix4(O8.m);O8.c.copy(h.face.normal);O8.d.copy(E).applyMatrix4(O8.m).sub(O8.b);if(O8.c.dot(O8.d)<0)O8.c.multiplyScalar(-1);O8.b.addScaledVector(O8.c,.35);O8.q.setFromUnitVectors(_k.Q,O8.c);O8.r.setFromAxisAngle(_k.Q,Math.random()*TAU);O8.q.multiply(O8.r);const s=(gr||1)*rnd(4.2,6.2);O8.m.compose(O8.b,O8.q,O8.s.set(s,s,s));v.lo.setMatrixAt(v.lo.i%48,O8.m);v.lo.i++;v.lo.count=Math.min(48,v.lo.i);v.lo.instanceMatrix.needsUpdate=true;
  // Funkenregen von der getroffenen Stelle weg
  O8.c.transformDirection(v.kar.matrixWorld);for(let i=0;i<4;i++)rauch8(h.point.x,h.point.y,h.point.z,{k:2,g:-.16,br:.99,vx:O8.c.x*2+rnd(-1.6,1.6),vy:O8.c.y*2+rnd(.4,2.6),vz:O8.c.z*2+rnd(-.6,1),r:rnd(.6,1.2),dr:-.02,L:ri(12,24),a:1,c:pick(['#fff0b0','#ffd060','#ffb030'])});}
// ---------- Besatzung ----------
// q = {x,y,z Kopfmitte in Fahrzeugmaßen, t Teil, yaw, sc, hoch 0–1, zR,zL Handziele, stil, hak, gr Tiefe beim Ducken}
function mann8(v,b,n,q){const ent=v.ent[n]||(v.ent[n]={crew:n,id:2,h:[0,0,0],n:0});const hoch=fe8(v,'h_'+n,q.hoch===undefined?1:q.hoch,11,.72);if(hoch<.06)return null;
  const o=g3Fig(ent,DES.shield,'cop:shield',{}),g=o.grp,sc=q.sc||1,yaw=q.yaw;fig3HideItems(o);g.rotation.order='XYZ';g.rotation.set(0,yaw,0);g.scale.setScalar(sc);o.face=1;
  npc37(o,ent,{art:q.art||'steh',stil:q.stil||0,zR:q.zR,zL:q.zL,blick:q.blick,yaw,hak:q.hak,bw:q.bw});
  const h=o.bones[2],k=ent.n<6?.5:.035;O8.a.set(.6,6.6,0).applyQuaternion(h.quaternion).add(h.position).multiplyScalar(sc).applyAxisAngle(_k.Y,yaw);ent.n++;ent.h[0]+=(O8.a.x-ent.h[0])*k;ent.h[1]+=(O8.a.y-ent.h[1])*k;ent.h[2]+=(O8.a.z-ent.h[2])*k;
  welt8(q.t||v.kar,q.x,q.y,q.z,O8.b);O8.b.y-=(1-hoch)*(q.gr||34);g.position.set(O8.b.x-ent.h[0],O8.b.y-ent.h[1],O8.b.z-ent.h[2]);
  O8.c.copy(g.position).add(O8.a);if(hoch>.6)merk8(v,b,n,O8.c);fig3Flash(o,b.flash>0?Math.min(.3,.08*b.flash):0,[1,.9,.8]);fig3Tint(o,0);o._hoch=hoch;return o;}
// Blickziel der Besatzung: der Held
const _bl8=[0,0,0],blick8=()=>{_bl8[0]=P.x;_bl8[1]=GROUND-P.y+58;_bl8[2]=6;return _bl8;};
// Teil abreißen: Kopie fliegt, Original wird versteckt (kommt beim nächsten Einsatz wieder)
function weg8(v,o,vx,vy,vz,dr,r){if(!o||!o.visible)return null;o.updateWorldMatrix(true,true);const c=o.clone(true);O8.m.copy(o.matrixWorld).decompose(c.position,c.quaternion,c.scale);o.visible=false;v.hid.push(o);G3.scene.add(c);const q={v,o:c,p:c.position,vx,vy,vz,w:new T3.Vector3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize(),wa:dr||.12,r:r||8,t:0,ruh:0};V8.teil.push(q);return q;}
function teile8(){const df=V8.df;for(let i=V8.teil.length-1;i>=0;i--){const q=V8.teil[i];q.t+=df;if(q.t>900){G3.scene.remove(q.o);V8.teil.splice(i,1);continue;}if(q.ruh||df<=0)continue;q.vy-=.24*df;q.p.x+=q.vx*df;q.p.y+=q.vy*df;q.p.z+=q.vz*df;O8.q.setFromAxisAngle(q.w,q.wa*df);q.o.quaternion.premultiply(O8.q);
    if(q.t<50&&Math.random()<.4*df)rauch8(q.p.x,q.p.y,q.p.z,{r:rnd(4,8),dr:.3,L:ri(24,44),a:.34});if(q.p.y<q.r){q.p.y=q.r;if(q.vy<-1.6){q.vy*=-.34;q.vx*=.6;q.vz*=.6;q.wa*=.55;staub8(q.p.x,q.p.z,3);shakeIt(3);}else{q.vy=0;q.vx*=.7;q.vz*=.7;q.wa*=.5;if(Math.abs(q.vx)<.05&&q.wa<.01)q.ruh=1;}}}}
// große Explosion: Feuerball, Splitter, Licht
function knall8(x,y,z,s){for(let i=0;i<14*s;i++)rauch8(x+rnd(-10,10)*s,y+rnd(-8,10)*s,z+rnd(-8,8)*s,{k:1,vx:rnd(-1.5,1.5)*s,vy:rnd(.2,2.2)*s,vz:rnd(-1,1)*s,r:rnd(12,24)*s,dr:rnd(.1,.5),L:ri(16,34),a:.8,br:.93});for(let i=0;i<8*s;i++)rauch8(x+rnd(-14,14)*s,y+rnd(-6,16)*s,z+rnd(-10,10)*s,{vx:rnd(-.8,.8)*s,vy:rnd(.6,1.8),r:rnd(14,24)*s,dr:.55,L:ri(60,110),a:.52,c:pick(['#1e1a1c','#2a2526','#36302e'])});for(let i=0;i<10*s;i++)rauch8(x,y,z,{k:2,g:-.2,br:.995,vx:rnd(-4.5,4.5)*s,vy:rnd(1.5,6.5)*s,vz:rnd(-2,3),r:rnd(.8,1.9),dr:0,L:80,a:1,c:pick(['#ffd060','#ff8a20','#1a1a1c','#2a2a30'])});g3Light(x,GROUND-y,z+40,'#ffa040',3.2,620,20);}
// ---------- Werkzeuge für die einzelnen Fahrzeuge ----------
// Warnlampen vorn: leuchten vor jedem Rammstoß rot auf (statt des roten Kästchens)
function warn8(v,x,y,z,an){let L=v.warn;if(!L){L=v.warn=[1,-1].map(s=>{const g=schein37('#ff1a24',70,0);g.position.set(x,y,z*s);v.kar.add(g);return g;});}const a=an&&Math.floor(T/4)%2?1:0;for(const g of L)g.material.opacity=a;if(a){welt8(v.kar,x-20,y,0,O8.a);g3Light(O8.a.x,GROUND-O8.a.y,30,'#ff2030',2.2,300,3,'warn8');}}
// Stange zwischen zwei Punkten (Körper mit Höhe 1 entlang y)
function stange8(m,ax,ay,az,bx,by,bz){O8.a.set(bx-ax,by-ay,bz-az);const l=O8.a.length()||1;m.position.set((ax+bx)/2,(ay+by)/2,(az+bz)/2);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(_k.Y,O8.a.multiplyScalar(1/l));}
const muend8=(x,y,z,s,col)=>{for(let i=0;i<6;i++)rauch8(x+rnd(-3,3),y+rnd(-3,3),z,{k:1,vx:rnd(-3.2,-.4)*s,vy:rnd(-.6,.9),vz:rnd(-.6,.6),r:rnd(6,12)*s,dr:.3,L:ri(6,13),a:.95});for(let i=0;i<4;i++)rauch8(x,y,z,{vx:rnd(-2.6,-.3)*s,vy:rnd(0,.9),r:rnd(6,10)*s,dr:.6,L:ri(30,56),a:.34,c:pick(['#6a6460','#4a4642'])});g3Light(x,GROUND-y,z+30,col||'#ffc060',2.8,420,7);};
const rand8=(D,s,h)=>({w:1,T:[8.6,D-h,s*9.5],D:[.55,-.22,-s*.75],N:[-.05,-1,0],p:[-.6,-.5,s],g:.45});// Hand auf dem Lukenrand
// ================= Verhalten je Fahrzeug (nur Darstellung – Regeln stehen weiter unten in den BT-Funktionen) =================
const LB8={},DS8=20.2;// Schulterhöhe über dem Brustknochen
LB8.taran=(v,b,tot)=>{const S=v.S,st=b.st,t=b.stT,G=v.T,anl=st==='charge'&&t<34,hp=b.hp/b.maxHp;
  bewe8(v,b.x,GROUND-b.y,{tot,blitz:b.flash,hp,nick:b.lift?-.095:anl?-.03+.012*Math.sin(t*.9):0,hub:b.lift?7:0,last:anl||st==='charge'?3:1,roll:v.m.lahm?.055:0});if(tot)return;
  const wirkt=st==='spray'&&t>14&&b.ix!==undefined,sch=st==='shell';let el=sch?(b.el8||.35):st==='drop'?.02:.07+.02*Math.sin(v.uhr*.8),dr=st==='idle'?Math.sin(v.uhr*.6)*.10:0;
  if(wirkt){welt8(G.rohr,-58,0,0,O8.e);strE8(v,'s',b.ix,4,v.m.sE||(v.m.sE=new T3.Vector3()),(v.m.jt||0)>9);strR8(O8.e,v.m.sE,13,O8.d);dr=kl37(Math.atan2(O8.d.z,-O8.d.x),-.7,.7);el=Math.asin(kl37(O8.d.y,-.6,.6));}
  G.turm.rotation.y=fe8(v,'tu',dr,7,.8);G.rohr.rotation.z=-fe8(v,'el',el,9,.75);if(sch&&b.shots>(v.m.sh||0)){fe8(v,'rk',0,20,.5);v.F.rk.v+=330;v.f.ni.v-=1.0;v.f.he.v-=14;v.m.fx=1;}v.m.sh=sch?b.shots:0;G.rohrM.position.x=kl37(fe8(v,'rk',0,17,.6),-2,16);
  G.turm.updateMatrixWorld(true);welt8(G.rohr,-59,0,0,O8.e);merk8(v,b,'rohr',O8.e);if(v.m.fx){v.m.fx=0;muend8(O8.e.x,O8.e.y,O8.e.z,1.25);}
  if(wirkt){v.m.jt=(v.m.jt||0)+V8.df;strahl37('b0',O8.e.clone(),v.m.sE,13,{r0:3.4,r1:16,lg:Math.min(1,v.m.jt/9)});}else v.m.jt=0;
  const auf=b.hatch||!b.on?0:1;G.luke.rotation.z=-1.78*fe8(v,'lu',auf,9,.62);const zeig=sch&&t<70;mann8(v,b,'kopf',{x:32.5,y:117.5,z:0,yaw:Math.PI+.34,hoch:auf,zR:rand8(DS8,1,12),zL:zeig?{w:1,T:[21-3*Math.max(0,Math.sin(t*.3)),DS8+2,-6],D:[1,.05,-.05],N:[0,-1,0],p:[-.3,-.8,-.6],g:.75}:rand8(DS8,-1,12),blick:blick8()});
  G.tuer.rotation.y=fe8(v,'td',st==='drop'&&t>5&&t<98?2.0:0,8.5,.55);warn8(v,-104,42,34,anl);
  if(st==='charge'&&t>=34||Math.abs(v.vx)>2.4){if(V8.df>0){staub8(b.x+54*S,-10,1);if(T%2)staub8(b.x-50*S,-10,1);}}
  if(v.m.lift&&!b.lift){for(let i=0;i<5;i++)staub8(b.x-70*S,-12+i*4,2,{vx:rnd(-2.2,.4)});}v.m.lift=b.lift;ausp8(v,st==='charge'?1:.2);scha8(v,hp,[[60,86,2],[-34,66,0]]);};
// Wasserwerfer-Türme: J = [[Turm,Kopf,Aufprall oder null],…]
// Trifft der Strahl den Helden, wandert sein Ende vom Boden an den Körper; NASS8 lässt den Helden dagegenstemmen (p37b)
const NASS8={t:-99,d:1};
function strE8(v,k,x,z,B,da){const tr=da&&state==='PLAY'&&P.hp>0&&Math.abs(P.x-x)<30&&P.y>GROUND-60,n='h'+k,h=v.m[n]=(v.m[n]||0)+((tr?1:0)-(v.m[n]||0))*Math.min(1,V8.df*.16);if(tr){NASS8.t=T;NASS8.d=v.grp.position.x>P.x?-1:1;}
  return B.set(x+(P.x-NASS8.d*11-x)*h,2+(GROUND-P.y+42)*h,z+(-1-z)*h);}
function tuerm8(v,b,J,yaw0){const G=v.T;J.forEach(([n,kn,j,hh],i)=>{hh=hh||15;const g=G[n],r=G[n+'r'],an=j!==null&&j!==undefined;if(!g.visible)return;let th=(v.m.ruh||0)+.22*Math.sin(v.uhr*.55+i*2),el=.10+.05*Math.sin(v.uhr*.8+i);const B=v.m['B'+i]||(v.m['B'+i]=new T3.Vector3()),A=v.m['A'+i]||(v.m['A'+i]=new T3.Vector3());
    if(an){strE8(v,i,j,4+i*-5,B,(v.m['t'+i]||0)>10);strR8(A,B,hh,O8.d);if(yaw0>1.5){O8.d.x*=-1;O8.d.z*=-1;}th=Math.atan2(O8.d.z,-O8.d.x);el=Math.asin(kl37(O8.d.y,-.7,.74));}
    g.rotation.y=fe8(v,n+'y',th,an?11:3.5,.85);r.rotation.z=-fe8(v,n+'e',el,an?11:4,.85);g.updateMatrixWorld(true);welt8(r,-39,0,0,A);
    if(an&&v.pT!==undefined){v.m['t'+i]=(v.m['t'+i]||0)+V8.df;strahl37((b.type||'b')+(b.id||0)+n,A,B,hh,{r0:3.4*v.S/1.3,r1:15,lg:Math.min(1,v.m['t'+i]/10)});r.children[0]&&(r.children[0].position.x=Math.sin(v.uhr*70)*.35);}else v.m['t'+i]=0;
    if(kn)mann8(v,b,kn,{t:g,x:5.5,y:27,z:0,yaw:Math.PI+yaw0+g.rotation.y+.12,sc:Math.min(1,v.S/1.15),zR:{w:1,T:[10,DS8-4,6.4],D:[.92,.10,-.32],N:[0,-.75,-.6],p:[-.4,-.7,1],g:.8},zL:{w:1,T:[10,DS8-4,-6.4],D:[.92,.10,.32],N:[0,-.75,.6],p:[-.4,-.7,-1],g:.8},blick:blick8()});});}
LB8.wawe=(v,b,tot)=>{const S=v.S,st=b.st,t=b.stT,G=v.T,anl=st==='ram'&&t<30,hp=b.hp/b.maxHp,sw=st==='sweep';bewe8(v,b.x,GROUND-b.y,{tot,blitz:b.flash,hp,nick:anl?-.022+.008*Math.sin(t*.9):0,last:anl||st==='ram'?2.4:1,roll:v.m.lahm?.045:0});if(tot)return;
  tuerm8(v,b,[['t1','kopf',b.j1],['t2','kopf2',b.j2,92]],0);G.tuer.rotation.y=fe8(v,'td',st==='drop'&&t>8&&t<108?2.0:0,8.5,.55);warn8(v,-126,42,34,anl);
  if(st==='ram'&&t>=30&&t<70&&V8.df>0){staub8(b.x+46*S,-10,1);staub8(b.x-86*S,-10,1);}ausp8(v,st==='ram'?1:.22);scha8(v,hp,[[70,100,0],[-80,92,0]]);};
LB8.dozer=(v,b,tot)=>{const S=v.S,st=b.st,t=b.stT,G=v.T,anl=st==='ram'&&t<34,hp=b.hp/b.maxHp,ra=b.raise||0,sb=st==='push';bewe8(v,b.x,GROUND-b.y,{tot,blitz:b.flash,hp,nick:anl?-.03:ra*.022,last:sb||anl||st==='ram'?3.2:1.6});kette8(v);
  const g=G.schild;if(g.visible){g.position.set(-92,44+ra*44+(sb?Math.sin(v.uhr*40)*.35:0),0);g.rotation.z=ra*.35;for(const a of G.arm){O8.b.set(a.B[0],a.B[1],a.B[2]).applyAxisAngle(_k.Q,g.rotation.z).add(g.position);stange8(a.m,a.A[0],a.A[1],a.A[2],O8.b.x,O8.b.y,O8.b.z);}for(const a of G.hub){O8.b.set(a.B[0],a.B[1],a.B[2]).applyAxisAngle(_k.Q,g.rotation.z).add(g.position);const x=O8.b.x,y=O8.b.y,z=O8.b.z;stange8(a.k,a.A[0],a.A[1],a.A[2],x,y,z);O8.c.set(a.A[0],a.A[1],a.A[2]).lerp(O8.b.set(x,y,z),.55);stange8(a.m,a.A[0],a.A[1],a.A[2],O8.c.x,O8.c.y,O8.c.z);}}
  if(tot)return;const m=ra>.5?.55+.3*Math.sin(T*.35):0;G.motor.material.opacity=m;G.motorS.material.opacity=m*.9;g.updateMatrixWorld(true);welt8(v.kar,-74,52,0,O8.a);merk8(v,b,'motor',O8.a);welt8(g,-8,30,0,O8.a);merk8(v,b,'kante',O8.a);if(m)g3Light(b.x-74*S,b.y-52*S,24,'#ff6a20',1.6*m,260,3,'motor8');
  const h=(s,q)=>({w:1,T:[15+q,DS8-8,s*12],D:[.7,-.35,-s*.25],N:[0,-1,0],p:[-.5,-.7,s*.8],g:.85});mann8(v,b,'kopf',{x:41,y:101,z:0,yaw:Math.PI+.20,zR:h(1,2.5*Math.sin(v.uhr*(sb?5:1.7))),zL:h(-1,-2.5*Math.sin(v.uhr*(sb?4.1:1.3))),blick:blick8()});
  if(st==='lift'&&t>=24&&t<=72&&b.stT%(b.ph>1?12:16)<2&&v.m.wt!==Math.floor(t/4)){v.m.wt=Math.floor(t/4);const q=pt37(b,'kante',-110*S,-110*S);for(let i=0;i<7;i++)rauch8(q.x+rnd(-8,8),GROUND-q.y,rnd(-40,30),{k:2,g:-.2,br:1,vx:rnd(-3,-.5),vy:rnd(1,4),r:rnd(1,2.6),dr:0,L:70,a:1,c:pick(['#5a4632','#7a6248','#3a2e24'])});staub8(q.x,-20,3,{y:GROUND-q.y,vx:rnd(-1.4,-.2)});}
  warn8(v,-104,38,44,anl);if(V8.df>0&&(sb||st==='ram'&&t>=34&&t<80)){staub8(b.x-104*S,-14,1,{vx:rnd(-1.4,.2)});if(T%2)staub8(b.x+90*S,-8,1);}ausp8(v,sb||st==='ram'?1:.45);scha8(v,hp,[[-30,80,0],[70,120,0]]);};
// Gleiskette: 46 Glieder je Seite laufen um Leit- und Antriebsrad
function kette8(v){const im=v.kettI;if(!im)return;const x0=-60,x1=96,R=15.6,y0=17.4,g=x1-x0,L=2*g+2*Math.PI*R,sp=L/46,off=((-(v.weg0||0)/v.S)%L+L)%L;if(v.ket===off&&v.ketF)return;v.ket=off;v.ketF=1;for(let i=0;i<46;i++){let s=(i*sp+off)%L,x,y,a;if(s<g){x=x0+s;y=y0-R;a=0;}else if(s<g+Math.PI*R){a=(s-g)/R;x=x1+R*Math.sin(a);y=y0-R*Math.cos(a);}else if(s<2*g+Math.PI*R){const q=s-g-Math.PI*R;x=x1-q;y=y0+R-1.8*Math.pow(Math.sin(q/g*Math.PI*2),2);a=Math.PI;}else{const f=(s-2*g-Math.PI*R)/R;a=Math.PI+f;x=x0-R*Math.sin(f);y=y0+R*Math.cos(f);}
    O8.q.setFromAxisAngle(_k.Q,a);for(const k of[0,1]){O8.m.compose(O8.a.set(x,y,k?-38:38),O8.q,O8.s.set(1,1,1));im.setMatrixAt(i+k*46,O8.m);}}im.instanceMatrix.needsUpdate=true;}
LB8.blind=(v,b,tot)=>{const S=v.S,st=b.st,t=b.stT,G=v.T,anl=st==='charge'&&t<30,hp=b.form==='car'?kl37((b.hp/b.maxHp-.5)*2,0,1):0,x=tot?b.wx||b.x:b.x;bewe8(v,x,tot?0:GROUND-b.y,{tot,blitz:b.flash,hp,nick:anl?-.03:0,last:anl||st==='charge'?2.6:1,roll:v.m.lahm?.05:0});if(tot)return;
  const mg=st==='mg'&&t>20&&t<110;G.ring.rotation.y=fe8(v,'ri',st==='idle'?.12*Math.sin(v.uhr*.7):0,6,.8);G.mg.rotation.z=Math.PI-b.ang;G.mgM.position.x=mg?Math.random()*2.2:0;G.ring.updateMatrixWorld(true);welt8(G.mg,-38,1.6,0,O8.e);merk8(v,b,'mg',O8.e);
  if(mg&&T%4<2&&V8.df>0){const d=[Math.cos(b.ang),-Math.sin(b.ang)];for(let i=0;i<3;i++)rauch8(O8.e.x+d[0]*i*6,O8.e.y+d[1]*i*6,O8.e.z,{k:1,vx:d[0]*2,vy:d[1]*2,r:rnd(4,8)-i,dr:0,L:ri(3,6),a:1});g3Light(O8.e.x,GROUND-O8.e.y,O8.e.z+30,'#ffd070',1.8,300,3,'mg8');welt8(G.mg,2,0,6,O8.a);rauch8(O8.a.x,O8.a.y,O8.a.z,{k:2,g:-.22,br:1,vx:rnd(.6,2),vy:rnd(1.4,2.8),vz:rnd(.4,1.4),r:1,dr:0,L:60,a:1,c:'#d8a840'});}
  const wf=st==='grenade'&&(t>8&&t<26||t>30&&t<46),w=wf?ss37(((t%22)-8)/12):0;mann8(v,b,'kopf',{t:G.ring,x:12.5,y:20.5,z:0,yaw:Math.PI+.16,zR:wf?{w:1,T:[-6+26*w,DS8+15-6*w,9-6*w],D:[-.4+1.2*w,.9-.6*w,0],N:[0,0,-1],p:[-.4,-.3,1],g:.6}:{w:1,T:[8.6,DS8-8,4.6],D:[.8,.28,-.25],N:[0,-.3,-1],p:[-.5,-.8,.8],g:.9},zL:{w:1,T:[8.6,DS8-8,-4.6],D:[.8,.28,.25],N:[0,-.3,1],p:[-.5,-.8,-.8],g:.9},blick:blick8()});
  welt8(v.kar,-117,18,24,O8.a);merk8(v,b,'rohre',O8.a);if(st==='rocket'&&(t===24||t===56)&&v.m.ra!==t){v.m.ra=t;muend8(O8.a.x,O8.a.y,O8.a.z,1.1);}warn8(v,-116,46,30,anl);if(st==='charge'&&t>=30&&t<76&&V8.df>0){staub8(b.x+68*S,-10,1);staub8(b.x-72*S,-10,1);}ausp8(v,st==='charge'?1:.2);scha8(v,hp,[[70,82,-10],[-70,76,0]]);};
// ---------- Hubschrauber ----------
const sitz8=F=>{F[0]=0;F[1]=.50;F[2]=0;F[15]=.60;F[16]=.02;F[17]=.13;F[18]=.62;F[19]=.03;F[20]=-.13;F[25]=.45;F[26]=.88;F[27]=.10;F[28]=.45;F[29]=.88;F[30]=-.10;F[21]=F[23]=0;F[22]=F[24]=.12;rumpf37(F,-.05,0,0,.6);m35Norm(F);};
function seilM8(key,A,B,an){let m=V8['seil_'+key];if(!an){if(m)m.visible=false;return;}if(!m){m=V8['seil_'+key]=new T3.Mesh(gCyl(.55,.55,1,6),new T3.MeshLambertMaterial({color:0x8a8478}));m.castShadow=true;m.frustumCulled=false;G3.scene.add(m);}m.visible=true;m.userData.f=G3.frame;stange8(m,A.x,A.y,A.z,B.x,B.y,B.z);}
// Lage, Rotoren, Suchscheinwerfer, Kanone, Pilot – für den Endgegner und die normalen Polizeihubschrauber
function flug8(v,b,o){const S=v.S,G=v.T,tot=o.tot,df=V8.df;tick8();if(!tot){const dx=P.x-b.x;if(dx>60)v.dr=1;else if(dx<-20)v.dr=0;}
  const yaw=tot?v.yaw:(v.yaw=fe8(v,'yaw',v.dr*Math.PI,3.6,.85)),vor=-(v.vx||0)*Math.cos(yaw);bewe8(v,b.x,GROUND-b.y+(tot?0:Math.sin(v.uhr*1.3)*1.4*S/1.3),{tot,blitz:b.flash,hp:o.hp,leise:o.leise,yaw,z:o.z,rot:tot?o.rot||0:fe8(v,'nk',kl37(vor*.075,-.15,.22)+(o.nase||0),4,.8)+Math.sin(v.uhr*.9)*.015,kipp:tot?o.kipp||0:.03+Math.sin(v.uhr*.7)*.03});
  v.m.rs=(v.m.rs===undefined?.62:v.m.rs)+((o.rotor===undefined?.62:o.rotor)-(v.m.rs===undefined?.62:v.m.rs))*Math.min(1,df*.03);G.rotor.rotation.y+=v.m.rs*df;G.heck.rotation.z+=v.m.rs*1.5*df;G.scheibe.visible=v.m.rs>.25;
  G.kegel.visible=!tot&&G3.q!=='niedrig';if(tot)return;
  // Suchscheinwerfer folgt dem Helden
  const richt=(g,zx,zy,zz,w)=>{g.getWorldPosition(O8.a);O8.b.set(zx,zy,zz).sub(O8.a);const d=O8.b.length();O8.b.normalize();g.parent.getWorldQuaternion(O8.q);O8.b.applyQuaternion(O8.q.invert());O8.r.setFromUnitVectors(O8.v,O8.b);g.quaternion.slerp(O8.r,1-Math.pow(1-w,Math.max(0,df)));return d;};
  v.m.zx=v.m.zx===undefined?P.x-60:v.m.zx+(P.x+Math.sin(v.uhr*1.7)*16-v.m.zx)*Math.min(1,df*.05);const d=richt(G.such,v.m.zx,GROUND-P.y+18,8,.12);G.kegel.scale.set((d/S+12)/300,1,1);if(o.licht!==0)g3Light(v.m.zx,GROUND-14,34,'#fff0cc',o.licht||1.4,230,3,'such'+(b.id||0));
  if(o.feuert)richt(G.kan,P.x,GROUND-P.y+42,6,.25);else G.kan.quaternion.slerp(O8.r.set(0,0,0,1),Math.min(1,df*.05));G.kan.updateMatrixWorld(true);welt8(G.kan,-37,-3,0,O8.e);merk8(v,b,'kan',O8.e);
  mann8(v,b,'kopf',{x:-43,y:11,z:5,yaw:yaw+Math.PI+.12,sc:.76*S/1.3,art:'steh',hak:sitz8,zR:{w:1,T:[15,DS8-15,4],D:[.75,-.15,-.5],N:[0,-.6,-.8],p:[-.5,-.8,.7],g:.85},zL:{w:1,T:[13,DS8-19,-9],D:[.85,-.3,.2],N:[0,-.8,.5],p:[-.5,-.8,-.7],g:.85},blick:blick8()});}
LB8.sky=(v,b,tot)=>{const S=v.S,st=b.st,t=b.stT,hp=b.hp/b.maxHp;if(tot){v.yaw=(v.yaw||0)+(b.crash?0:.045*V8.df);const u=b.crash?ss37((b.dT-(v.m.ct||(v.m.ct=b.dT)))/22):0;flug8(v,b,{tot,rot:kl37((b.rot||0),-.55,.55)*(1-u)*.8,kipp:u*.62,rotor:b.crash?0:.42});return;}
  flug8(v,b,{hp,nase:st==='strafe'?.09:st==='rockets'?.05:0,feuert:st==='strafe'&&t>10});
  if(st==='strafe'&&t>16&&t%(b.ph>1?5:7)<2&&v.m.mf!==t){v.m.mf=t;welt8(v.T.kan,-37,-3,0,O8.e);for(let i=0;i<3;i++)rauch8(O8.e.x+rnd(-3,3),O8.e.y+rnd(-3,3),O8.e.z,{k:1,vx:rnd(-1,1),vy:rnd(-1,.4),r:rnd(4,8),dr:0,L:ri(3,7),a:1});g3Light(O8.e.x,GROUND-O8.e.y,20,'#ffd070',1.8,320,3,'mg8');}
  welt8(v.kar,-18,-15,31,O8.a);merk8(v,b,'rak',O8.a);if(st==='rockets'&&t>=46&&(t-46)%6===0&&v.m.ra!==t&&t<46+(b.ph>1?5:3)*6){v.m.ra=t;muend8(O8.a.x,O8.a.y,O8.a.z,.9);}
  // Abseilen: Seil hängt aus der Tür, bis alle unten sind
  const an=st==='rappel'&&t>22&&t<112||enemies.some(e=>e.seil8&&!e.dead);welt8(v.kar,0,-20,14,O8.d);seilM8('b',O8.d.clone(),O8.e.set(O8.d.x+Math.sin(v.uhr*2.1)*7,3,O8.d.z+Math.sin(v.uhr*1.6)*5),an);scha8(v,hp,[[18,34,0],[60,14,0]]);
  // Abwind wirbelt Staub auf
  if(V8.df>0&&Math.random()<.35*V8.df){const a=rnd(0,TAU);staub8(b.x+Math.cos(a)*70,-40+Math.sin(a)*40,1,{vx:Math.cos(a)*1.6,vz:Math.sin(a)*1.2,a:.18});}};
// ================= Untergang: Kette von Explosionen, Teile fliegen ab, das Wrack brennt aus =================
function brand8(v,L,s){if(!(V8.df>0))return;const S=v.S;for(let i=0;i<(G3.q==='niedrig'?1:2);i++){const p=pick(L);welt8(v.kar,p[0]+rnd(-9,9),p[1]-3,p[2]+rnd(-9,9),O8.a);if(Math.random()<.8)feuer8(O8.a.x,O8.a.y,O8.a.z,s*S*rnd(.7,1.1));}if(Math.random()<.75){const p=pick(L);welt8(v.kar,p[0]+rnd(-9,9),p[1]+8,p[2],O8.a);rauch8(O8.a.x,O8.a.y,O8.a.z,{r:rnd(12,19)*S,dr:.55,L:ri(70,120),a:.5,vy:rnd(.9,1.7),vx:rnd(-.1,.5),c:pick(['#1a1719','#242022','#2e2a2a'])});}
  const f=.75+.18*Math.sin(T*.7)+.12*Math.sin(T*1.9);welt8(v.kar,L[0][0],L[0][1],30,O8.a);g3Light(O8.a.x,GROUND-O8.a.y,O8.a.z+30,'#ff8028',2.1*f*Math.min(1,s+.3),480,3,'brand'+v.key);}
const kn8=(v,x,y,z,s)=>{welt8(v.kar,x,y,z,O8.a);knall8(O8.a.x,O8.a.y,O8.a.z,s);boomFx(O8.a.x,GROUND-O8.a.y,s*1.5);SFX.boom();shakeIt(8*s);for(let i=0;i<3*s;i++)g3Deb('shard',O8.a.x+rnd(-20,20),O8.a.y+rnd(-6,10),O8.a.z+rnd(-10,20),rnd(-5,5),rnd(3,8),rnd(-2,4),190,pick([0x1c2434,0x8a8e98,0x14141a]));};
const TD8={taran:[[1,v=>{kn8(v,14,92,0,1.5);weg8(v,v.T.turm,1.3,8.6,.35,.10,12);}],[16,v=>{kn8(v,-60,50,30,.9);weg8(v,v.T.ramme,-2.2,3.2,.5,.05,14);}],[34,v=>{kn8(v,54,60,38,1.0);weg8(v,v.T.tuer,1.2,5.5,2.2,.16,6);}],[52,v=>{v.m.lahm=1;kn8(v,-46,30,44,.8);weg8(v,v.raeder[0].m,-1.7,4.6,1.6,.20,18);}],[74,v=>kn8(v,30,80,0,1.2)]],
  wawe:[[1,v=>{kn8(v,54,100,0,1.4);weg8(v,v.T.t2,1.8,8.2,.5,.11,10);}],[14,v=>{kn8(v,-82,96,0,1.1);weg8(v,v.T.t1,-1.4,7.4,.9,.12,10);}],[32,v=>{kn8(v,-100,50,30,.9);weg8(v,v.T.ramme,-2.3,3,.6,.05,14);}],[48,v=>{kn8(v,30,60,44,1.0);weg8(v,v.T.tuer,1.1,5.6,2.4,.17,6);}],[64,v=>{v.m.lahm=1;kn8(v,-86,26,44,.8);weg8(v,v.raeder[0].m,-1.8,4.4,1.5,.20,18);}],[84,v=>kn8(v,80,80,0,1.3)]],
  dozer:[[1,v=>{kn8(v,-40,76,0,1.5);}],[12,v=>{if(v.glas){v.glas.visible=false;v.hid.push(v.glas);}kn8(v,42,96,0,1.0);}],[28,v=>{kn8(v,-90,50,0,1.0);for(const a of v.T.arm.concat(v.T.hub))for(const m of[a.m,a.k])if(m&&m.visible){m.visible=false;v.hid.push(m);}weg8(v,v.T.schild,-1.7,3.4,.3,.045,20);}],[50,v=>{kn8(v,90,60,30,1.1);}],[76,v=>kn8(v,0,80,0,1.3)]],
  blind:[[1,v=>{kn8(v,14,90,0,1.6);weg8(v,v.T.ring,.9,9.2,.3,.13,10);}],[14,v=>{v.m.lahm=1;kn8(v,-72,30,42,.9);weg8(v,v.raeder[0].m,-1.2,5.4,-2.5,.2,18);}],[30,v=>kn8(v,70,70,20,1.1)]],
  sky:[]};
const BR8={taran:[[14,86,0],[-54,58,10],[50,80,0]],wawe:[[20,98,0],[-80,90,0],[80,98,0]],dozer:[[-34,76,0],[42,90,0],[90,58,0]],blind:[[14,84,0],[-50,80,0],[70,80,0]],sky:[[10,24,0],[-40,2,0],[60,14,0]]};
function tod8(v,b,t){if(!v.tote){v.tote=1;v.todT=0;for(const l of v.sch)l.material.color.set('#4a4440');for(const n of['h_kopf','h_kopf2'])if(v.F[n])v.F[n].x=0;if(v.glas&&v.k==='sky'){v.glas.visible=false;v.hid.push(v.glas);}if(v.warn)for(const g of v.warn)g.material.opacity=0;if(v.T.motor){v.T.motor.material.opacity=0;v.T.motorS.material.opacity=0;}seilM8('b',null,null,false);if(v.k==='sky')kn8(v,10,24,0,1.1);}
  for(const[z,f]of TD8[v.k]||[])if(z>v.todT&&z<=t)f(v);
  if(v.k==='sky'){const boden=b.crash||b.landed;if(boden&&!v.m.auf){v.m.auf=1;kn8(v,0,0,0,1.9);kn8(v,-50,0,10,1.1);weg8(v,v.T.rotor,rnd(1.4,2.4),7.4,1.2,.24,5);weg8(v,v.T.heck,2.8,5,1.4,.3,5);weg8(v,v.T.kan,-2.6,4,1,.2,6);for(let i=0;i<8;i++)staub8(b.x+rnd(-80,80),rnd(-40,20),2,{vx:rnd(-2,2),dr:.8,L:70,a:.36});}
    else if(!boden&&V8.df>0){welt8(v.kar,20,26,0,O8.a);for(let i=0;i<2;i++){rauch8(O8.a.x+rnd(-6,6),O8.a.y,O8.a.z,{r:rnd(9,16),dr:.5,L:ri(60,100),a:.5,vy:rnd(.2,.8)});feuer8(O8.a.x,O8.a.y,O8.a.z,1.1);}}}
  v.todT=t;brand8(v,BR8[v.k],Math.min(1.15,.35+t*.012));}
// ================= Riese (Frankreich) und Kommandant (Italien): echte 3D-Figuren mit den Bewegungen der Bullen =================
// Turmschild des Riesen: mattgraue Platte mit Sichtschlitz, umlaufender Rahmen, Schrammen, Haltegriff
WEAP3.turm37=F=>{const w=27,h=47,n='#2a303c',d='#171b23',l='#59616f';for(const s of[-1,0,1])F.add(0,gRBox(1.1,h,s?9.4:9.6,.5),n,{p:[s?-.75:0,0,s*9.2],r:[0,s*.17,0]});
  for(const y of[h/2-.8,-h/2+.8])for(const s of[-1,0,1])F.add(0,gRBox(1.9,1.7,s?9.6:9.6,.4),d,{p:[s?-.75:0,y,s*9.2],r:[0,s*.17,0]});for(const s of[-1,1])F.add(0,gRBox(1.9,h,1.5,.4),d,{p:[-1.6,0,s*(w/2+.1)],r:[0,s*.17,0]});
  F.add(0,gRBox(1.9,5.6,18,.5),d,{p:[.25,13.5,0]});F.add(0,gBox(.5,3.6,15.6),'#8fb4c8',{p:[1.05,13.5,0]});F.add(0,gBox(.3,.5,15.2),'#e2f2fa',{p:[1.32,14.6,0]});
  for(const y of[7,-1,-9,-17])F.add(0,gRBox(.8,.9,20,.3),l,{p:[.6,y,0]});for(const[y,z]of[[20.5,-8],[20.5,8],[-20.5,-8],[-20.5,8],[3,-11],[3,11]])F.add(0,gCyl(.7,.7,.8,8),l,{p:[.8,y,z],r:[0,0,Math.PI/2]});
  for(const[y,z,r]of[[-5,4,.5],[-12,-5,-.7],[2,-3,.25],[-15,3,1.1]])F.add(0,gBox(.12,.22,6.5),'#7d8694',{p:[.66,y,z],r:[r,0,0]});F.add(0,gCyl(.55,.55,9,8),'#0e1014',{p:[-3.2,1,0]});for(const y of[-3.2,5.2])F.add(0,gBox(3,1,1),'#0e1014',{p:[-1.8,y,0]});};
const GR8=1.36,GK8=1.17;// Größe von Riese und Kommandant
const prox8=(b,k,o)=>{let e=V8[k];if(e&&e.b===b)b._v8=e;if(!e||e.b!==b){if(e){const f=g3E.map.get(e);if(f)g3FigFree(e,f);}e=V8[k]=Object.assign({b,id:2,w:30,h:140,hp:1,shield:0,animT:0,flash:0,hurt:0,kb:0,cool:1,dT:0,dead:false,boss37:1,eb:{}},o);b._v8=e;}return e;};
function kopf8(o,sc,out){const h=o.bones[2];O8.a.set(.6,6.6,0).applyQuaternion(h.quaternion).add(h.position);o.grp.updateMatrixWorld(true);return(out||O8.b).copy(O8.a).applyMatrix4(o.grp.matrixWorld);}
const _gw8={w:1,T:[0,0,0],D:[1,0,0],N:[0,-1,0],p:[-.4,-.9,.8],g:.9};
function gw8(D,zi){// Gaswerfer in der rechten Hand: locker oder im Anschlag
  const r=_gw8;r.T=[13+4*zi,D-9+9*zi,8.5-2.5*zi];r.D=[.94,-.34+.50*zi,-.10];r.N=[0,-.25,-1];return r;}
function riese8(b){const e=prox8(b,'rie',{type:'brute',turm37:1,sk37:GR8,gr37:GR8,z37:0}),st=b.st,t=b.stT;e.x=b.x;e.y=b.y;e.face=b.face||-1;e.flash=0;e.animT=b.anim||0;e.hurt=0;e.shield=0;e.st='walk';e.stT=0;e.zR37=null;e.cough=b.gas>0?1:0;
  const zu=!(st==='volley'||st==='stagger'||st==='p2'||b.dead);e.shield=zu?2:0;e.mvVy=b.air?b.vy:undefined;let zi=0;
  if(b.dead){e.dead=true;e.dT=b.dT;e.how=b.how8||'half';e.how='fall';e.kdir=P.x<b.x?1:-1;e.kb=0;}
  else{e.dead=false;if(st==='bash'){if(t<28){e.st='tell';e.stT=34-t*.55;}else{e.st='charge';e.animT*=2;}}else if(st==='stagger')e.st='stun';else if(st==='volley'){e.st='walk';zi=1;}else if(st==='call')e.st='ruf';else if(st==='p2'){e.st='brull';}else if(st==='stomp'&&t<16)e.st='tell',e.stT=34-t*.8;}
  e.zi=(e.zi||0)+(zi-(e.zi||0))*Math.min(1,V8.df*.16);const o0=g3E.map.get(e),K0=o0&&o0.k37,D=o0&&o0.d35?o0.d35.sy:24;
  if(!b.dead&&(st==='volley'||st==='idle'||st==='walk'||st==='enter'))e.zR37=gw8(D,e.zi);
  e.hak37=(F,K,src)=>{if(st==='p2'){const w=Math.sin(K.uhr*31)*.02;rumpf37(F,-.34,.1*Math.sin(K.uhr*6),0,-.5);F[1]-=.06;F[17]+=.08;F[20]-=.08;for(const[i,s]of[[31,1],[43,-1]]){const A=[.25,-.35,.9*s,.55,.80,-.2*s];for(let q=0;q<6;q++)F[i+q]=A[q]+w;}m35Norm(F);K.gH=.97;}else if(e.zi>.2&&src==='steh'){rumpf37(F,-.05*e.zi,-.18*e.zi,0,0);F[15]+=.08*e.zi;F[18]-=.12*e.zi;}};
  if(!b.dead&&!K37.an)e.st='walk';g3Enemy(e);const o=g3E.map.get(e);if(!o||o.used!==G3.frame)return;o.grp.scale.setScalar(GR8);fig3Flash(o,b.flash>0?Math.min(.11,.035*b.flash):0,[1,.84,.72]);
  if(b.dead){fig3HideItems(o);return;}
  if(e.shield>0){const s=fig3Item(o,'sh','turm37','hdF',0,3,-1);if(s)s.material.userData.u.uRimB.value=.16;}
  const it=fig3Item(o,'gw','L_GRANATWERFER','hdF',0,0,0);if(it){it.scale.setScalar(.92);it.quaternion.setFromAxisAngle(_k.Q,-Math.PI/2*0+.0);it.position.set(1.0,-3.4,-1.0);it.quaternion.setFromAxisAngle(_k.Q,-.10);}
  if(st==='volley'&&b.shots!==e.ss){if(b.shots>(e.ss||0)&&it){o.grp.updateMatrixWorld(true);it.localToWorld(O8.a.set(14,1,0));for(let i=0;i<5;i++)rauch8(O8.a.x,O8.a.y,O8.a.z,{vx:e.face*rnd(.6,2.4),vy:rnd(0,.8),r:rnd(5,9),dr:.6,L:ri(26,46),a:.42,c:pick(['#b9bfae','#8f9688'])});const K=o.k37;if(K){K.hv.v-=3.2;K.sq.v+=.8;}}e.ss=b.shots;}else if(st!=='volley')e.ss=0;
  kopf8(o,GR8,O8.e);merk8(e,b,'kopf',O8.e);if(it){o.grp.updateMatrixWorld(true);it.localToWorld(O8.a.set(14,1,0));merk8(e,b,'muend',O8.a);}
  // Schweiß und Wut in Phase 2, Staub unter schweren Schritten, Anlauf: roter Schimmer
  if(V8.df>0){if(b.st==='bash'&&t>=28&&t<52)staub8(b.x-e.face*16,8,1);const K=o.k37;if(K&&Math.abs(K.vx)>.5&&!b.air){const s=Math.floor((K.ph||0)*2);if(s!==e.sp){e.sp=s;staub8(b.x+rnd(-8,8),4,2,{a:.2,r:7});if(ps8(b))shakeIt(1.6);}}}
  if(st==='bash'&&t<28)fig3Tint(o,.16+.16*Math.sin(T*.5),[2.1,.16,.22]);else if(b.ph>1)fig3Tint(o,.07,[1.8,.4,.35]);
  // Rücken offen: Pfeil in die 3D-Welt gestellt
  pfeil8(b,b.turnT>0);sterne8(b,st==='stagger',O8.e);}
const ps8=b=>Math.abs(b.x-P.x)<420;
function pfeil8(b,an){let m=V8.pf;if(!m){if(!an)return;const s=new T3.Shape();s.moveTo(0,-9);s.lineTo(9,3);s.lineTo(3.6,3);s.lineTo(3.6,14);s.lineTo(-3.6,14);s.lineTo(-3.6,3);s.lineTo(-9,3);s.closePath();m=V8.pf=new T3.Mesh(new T3.ShapeGeometry(s),new T3.MeshBasicMaterial({color:0x00d8ff,transparent:true,depthTest:false,fog:false,side:T3.DoubleSide}));m.renderOrder=9;G3.scene.add(m);}
  m.visible=an;if(!an)return;m.position.set(b.x-b.face*20,172+Math.sin(T*.3)*4,10);m.material.opacity=.65+.35*Math.sin(T*.4);}
function sterne8(b,an,H){let g=V8.st;if(!g){if(!an)return;g=V8.st=new T3.Group();const s=new T3.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?1.7:4.2;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}s.closePath();const q=new T3.ShapeGeometry(s);for(let i=0;i<4;i++)g.add(new T3.Mesh(q,new T3.MeshBasicMaterial({color:0xffe24a,side:T3.DoubleSide,fog:false})));G3.scene.add(g);}
  g.visible=an;if(!an)return;g.children.forEach((m,i)=>{const a=T*.09+i*Math.PI/2;m.position.set(H.x+Math.cos(a)*19,H.y+17+Math.sin(a*2)*2,H.z+Math.sin(a)*19);m.rotation.y=T*.05+i;});}
function komm8(b){const e=prox8(b,'kom',{type:'cop',sk37:GK8,gr37:GK8,z37:0,waffe37:'L_SCHROTFLINTE',rl37:1.2,r037:.10}),st=b.st,t=b.stT;e.x=b.x;e.y=b.y;e.face=b.face||-1;e.flash=0;e.animT=T;e.hurt=0;e.mvVy=undefined;e.st='walk';e.stT=0;
  if(b.dead){e.dead=true;e.dT=b.dT;e.how='head';e.kdir=P.x<b.x?1:-1;e.kb=0;}
  else{e.dead=false;if(st==='shoot'){const re=t>=18&&t<30||t>=40&&t<52;e.st=re?'recoil':'aim';e.stT=re?16-(t-(t<30?18:40)):20;}else if(st==='roll'){e.st='rolle';e.stT=t;e.face=b.rdir||e.face;}else if(st==='throw'){e.st='throw';e.stT=kl37(37-t,1,38);}else if(st==='call')e.st='ruf';else if(st==='p2'&&b.y<GROUND-3)e.mvVy=b.vy;else if(st==='idle'&&!b.run)e.st='zielt';}
  g3Enemy(e);const o=g3E.map.get(e);if(!o||o.used!==G3.frame)return;o.grp.scale.setScalar(GK8);fig3Flash(o,b.flash>0?Math.min(.11,.035*b.flash):0,[1,.84,.72]);if(b.dead){fig3HideItems(o);return;}
  const it=fig3Item(o,'L:c','L_SCHROTFLINTE','hdF',0,0,0);if(it){let br=it.userData.brl;if(!br){br=it.userData.brl=propInst('w_L_SCHROTFLINTE_B',WEAP3['L_SCHROTFLINTE_B']);br.position.set(.6,.6,0);it.add(br);}br.rotation.z=0;o.grp.updateMatrixWorld(true);it.localToWorld(O8.e.set(19,1.4,0));merk8(e,b,'muend',O8.e);
    if((t===18||t===40)&&st==='shoot'&&e.mz!==t){e.mz=t;const d=e.face;for(let i=0;i<7;i++)rauch8(O8.e.x+d*i*2,O8.e.y+rnd(-2,2),O8.e.z,{k:1,vx:d*rnd(1,5),vy:rnd(-.8,.8),vz:rnd(-.6,.6),r:rnd(4,8),dr:.1,L:ri(4,9),a:1});for(let i=0;i<4;i++)rauch8(O8.e.x,O8.e.y,O8.e.z,{vx:d*rnd(.8,2.6),vy:rnd(0,.6),r:rnd(4,7),dr:.55,L:ri(24,44),a:.36,c:'#8a8680'});g3Light(O8.e.x,GROUND-O8.e.y,O8.e.z+24,'#ffd080',2.4,340,5);}if(st!=='shoot')e.mz=0;}
  kopf8(o,GK8,O8.e);merk8(e,b,'kopf',O8.e);fig3Tint(o,.10,[.5,.12,.14]);if(V8.df>0&&b.run&&T%7===0)staub8(b.x-e.face*8,6,1,{a:.16,r:5});}
// ================= Einbau ins Spiel =================
V8.an=true;V8.err=0;
const fehl8=(e,wo)=>{if(!V8.err++)console.error('Fahrzeuge 3D-37 '+wo,e);if(V8.err>40)V8.an=false;};
function aus8(){if(V8.v){leg8(V8.v);V8.v=null;}V8.vb=null;for(const k in V8)if(k.startsWith('seil_')&&V8[k])V8[k].visible=false;if(V8.pf)V8.pf.visible=false;if(V8.st)V8.st.visible=false;}
function boss8(b){if(V8.vb!==b){aus8();V8.vb=b;if(BAU8[b.k]){V8.v=hol8(b.k,BS37[b.k]);prof8(V8.v);}}const v=V8.v;
  if(b.k==='crs'){riese8(b);return;}
  if(b.form==='cmd'){if(v.t0===undefined||v.t0>T)v.t0=T;const t=Math.max(1,T-v.t0);LB8.blind(v,b,t);tod8(v,b,Math.min(t,400));komm8(b);return;}
  v.t0=undefined;b._v8=v;LB8[b.k](v,b,b.dead?Math.max(1,b.dT):0);if(b.dead)tod8(v,b,Math.max(1,b.dT));}
{const _ov=g3BossOverlay,_cl=g3BossClear;g3BossClear=function(){_cl.apply(this,arguments);aus8();};
 g3BossOverlay=function(){if(!V8.an)return _ov.apply(this,arguments);tick8();const b=boss;if(!b){// nach dem Sieg bleibt das Wrack (oder der umgefallene Riese) liegen, bis die Reise weitergeht
    const w=V8.vb;if(w&&w.dead&&(V8.sieg||ev&&ev.type==='card'&&ev.kind!=='intro')){if(V8.rT!==T){V8.rT=T;w.dT=(w.dT||0)+1;}try{boss8(w);}catch(e){fehl8(e,'Wrack');}}else if(w)aus8();}else try{boss8(b);}catch(e){fehl8(e,'Endgegner');}
  try{teile8();marken8();wellen8();}catch(e){fehl8(e,'Marken');}};}
// Umriss des Fahrzeugs als schmale Rechtecke: getroffen wird, was man sieht
function prof8(v){if(v.prof)return v.prof;const A=v.huelle.geometry.attributes.position.array,N=26;let a=1e9,z=-1e9;for(let i=0;i<A.length;i+=3){a=Math.min(a,A[i]);z=Math.max(z,A[i]);}const w=(z-a)/N,L=[];for(let i=0;i<N;i++)L.push([a+i*w,a+(i+1)*w,-1e9,1e9]);
  for(let i=0;i<A.length;i+=9)for(let e=0;e<3;e++){const p=i+e*3,q=i+(e+1)%3*3;for(let s=0;s<=12;s++){const u=s/12,x=A[p]+(A[q]-A[p])*u,y=A[p+1]+(A[q+1]-A[p+1])*u,c=L[Math.min(N-1,Math.max(0,Math.floor((x-a)/w)))];c[2]=Math.max(c[2],y);c[3]=Math.min(c[3],y);}}
  return v.prof=L.filter(c=>c[2]>-1e8);}
function teil8(b,extra){const v=b._v8,S=BS37[b.k];if(!v||!v.prof)return[bT().box(b)];const m=v.flug&&Math.cos(v.yaw||0)<0?-1:1,L=v.prof.map(c=>({l:b.x+(m>0?c[0]:-c[1])*S,r:b.x+(m>0?c[1]:-c[0])*S,t:b.y-c[2]*S*.97,b:v.flug?b.y-c[3]*S*.97:b.y}));if(extra)for(const r of extra)L.push(R4(b,r[0]*S,r[1]*S,r[2]*S,r[3]*S));return L;}
// Wurfbahn mit Schwerkraft: landet nach n Bildern genau auf tx
const wurf8=(x0,y0,tx,n)=>({vx:(tx-x0)/n,vy:(GROUND+4-y0-.08*n*(n-1))/n});
function bt8(k,neu){const B=BT[k],alt=Object.assign({},B);for(const n in neu){const f=neu[n],a=B[n];if(typeof f!=='function'){B[n]=f;continue;}B[n]=function(b,...r){return V8.an&&G3.on?f(b,...r):typeof a==='function'?a.call(B,b,...r):n==='dieUpd'?dieStd8(b):a;};}return alt;}
function dieStd8(b){if(b.dT%6===0&&b.dT<90){boomFx(b.x+rnd(-90,80),b.y-rnd(10,110),rnd(1,2));SFX.boom();shakeIt(8);}}
// Bullen steigen durch die Fahrzeugtür aus bzw. rutschen am Seil herunter
function tuer8(e,x,h){e.x=x;e.z8={v:-30,t:0,L:30,h};e.z37=-30;e.st='walk';e.cool=Math.max(e.cool||0,20);}
{const _ue=updEnemy;updEnemy=function(e){if(!V8.an||!G3.on)return _ue.apply(this,arguments);
  if(e.seil8&&!e.dead){e.animT++;if(e.flash>0)e.flash--;if(e.hurt>0)e.hurt--;e.st='walk';const g=groundAt(e.x),b=boss;e.seil8++;e.face=P.x>e.x?1:-1;e.y+=g-e.y<30?2.1:3.3;if(b&&b.k==='sky'&&!b.dead)e.x+=(b.x+Math.sin(e.seil8*.07)*5-e.x)*.25;if(e.y>=g-1){e.y=g;e.seil8=0;e.z8={v:-27,t:0,L:22,h:0};e.z37=-27;staub8(e.x,-22,4);}return;}
  const z=e.z8;if(z){z.t++;const u=z.t/z.L,o=((e.id||0)%5-2)*6;e.z37=z.v+(o-z.v)*ss37(u);if(u>=1||e.dead){delete e.z37;e.z8=null;}
    if(z.h&&z.t<15&&!e.dead){const q=z.t/14;e.y=GROUND-z.h*(1-q*q);e.animT++;e.x+=(P.x>e.x?1:-1)*.7;e.face=P.x>e.x?1:-1;if(e.flash>0)e.flash--;if(z.t===14){e.y=GROUND;staub8(e.x,-10,2,{a:.2});}return;}}
  const n=bullets.length,r=_ue.apply(this,arguments);
  // Polizeihubschrauber: Schüsse kommen aus der Kanone
  if(e.type==='heli'&&!e.dead&&bullets.length>n){const v=V8.wag.get(e),q=v&&v.eb.kan;if(q&&G3.frame-q[2]<30)for(let i=n;i<bullets.length;i++){const k=bullets[i],s=Math.hypot(k.vx,k.vy);k.x=e.x+q[0];k.y=e.y+q[1];const a=Math.atan2(P.y-40-k.y,P.x-k.x);k.vx=Math.cos(a)*s;k.vy=Math.sin(a)*s;}}
  return r;};}
{const _tf=terrFollow;terrFollow=function(e){if(e.seil8||e.z8&&e.z8.h&&e.z8.t<15)return;return _tf.apply(this,arguments);};}
// Schüsse auf die Schwachstelle fliegen vor der Karosserie vorbei; Körpertreffer verteilen sich über das ganze Blech statt nur auf die Kante
{const _bh=bossHit;bossHit=function(x,y){if(!_bh(x,y))return false;const b=boss;if(!V8.an||!G3.on||!b||!b._v8||!b._v8.prof)return true;let q=null;for(const u of bullets)if(u.x===x&&u.y===y&&u.o==='p'){q=u;break;}if(!q||!(q.vx||q.vy))return true;
  const w=bT().weak(b),n=Math.hypot(q.vx,q.vy);if(w)for(const s of Array.isArray(w)?w:[w]){const dx=s.x-x,dy=s.y-y;if((dx*q.vx+dy*q.vy)/n>0&&Math.abs(dx*q.vy-dy*q.vx)/n<s.r*.85)return false;}
  if(q.t8===undefined){q.t8=q.boom?rnd(3,16):rnd(5,120);q.x8=x;q.y8=y;}return!(Math.hypot(x-q.x8,y-q.y8)<q.t8&&_bh(x+q.vx,y+q.vy));};}
{const _br=bossRay;bossRay=function(x,y,dx,dy,L){const h=_br.apply(this,arguments);if(h&&!h.hd&&!h.blk&&V8.an&&G3.on&&boss._v8&&boss._v8.prof){const w=bT().weak(boss);if(w)for(const s of Array.isArray(w)?w:[w]){const ex=s.x-x,ey=s.y-y,t=ex*dx+ey*dy;if(t>0&&t<L&&Math.abs(ex*dy-ey*dx)<s.r*.85)return{x:s.x,y:s.y,hd:true};}h.x+=dx*(20+30*Math.sin(T*.13));h.y+=dy*20;}return h;};}
{const _db=damageBoss;damageBoss=function(d,x,y,hd){const b=boss,r=_db.apply(this,arguments);try{if(b&&!hd&&b._v8&&b._v8.prof&&V8.an&&G3.on)loch8(b._v8,x,y,d>90?2.6:1);}catch(e){fehl8(e,'Loch');}return r;};}
{const _de=damageEnemy;damageEnemy=function(e,dmg,head,dir,src,hx,hy){const r=_de.apply(this,arguments);if(e&&(e.type==='wasser'||e.type==='heli')&&!e.dead&&V8.an&&G3.on){const v=V8.wag.get(e);if(v)try{loch8(v,hx+(dir||1)*rnd(4,70),hy+rnd(-7,7),dmg>90?2.4:1);}catch(x){fehl8(x,'Loch');}}return r;};}
// ---------- Polizeihubschrauber und Wasserwerfer zwischen den Rigs: gleiche Modelle, kleiner ----------
function heli8(v,e){if(e.dead){if(!v.tote){v.tote=1;v.y0=v.yaw||0;v.T.kegel.visible=false;welt8(v.kar,10,24,0,O8.a);knall8(O8.a.x,O8.a.y,O8.a.z,.8);if(v.glas){v.glas.visible=false;v.hid.push(v.glas);}}v.yaw=v.y0+(e.spin||0);v.side=e.landed?Math.min(.95,(v.side||0)+.08*V8.df):0;const w=e.wreck||0;
    flug8(v,e,{tot:Math.max(1,e.dT),rot:e.landed?.06:kl37((e.rot||0),-.5,.5)*.8,kipp:v.side,rotor:e.landed?0:.40-Math.min(.2,e.dT*.002)});if(w>300)v.grp.position.y-=(w-300)*.9;
    if(e.tailOff&&v.T.heck.visible)weg8(v,v.T.heck,-e.kdir*rnd(2,4),rnd(3,6),rnd(0,2),.35,4);if(e.landed&&v.T.rotor.visible){weg8(v,v.T.rotor,rnd(-2,2),7.5,1.4,.26,4);weg8(v,v.T.kan,-2,4,1.2,.2,5);for(let i=0;i<8;i++)staub8(e.x+rnd(-60,60),rnd(-34,20),2,{vx:rnd(-2,2),dr:.8,L:70,a:.34});}
    if(w<280)brand8(v,BR8.sky,.9*(1-w/330));return;}
  v.side=0;flug8(v,e,{hp:e.hp/(e.maxHp||e.hp),feuert:e.burst>0,licht:1.1,leise:true,rotor:.62});scha8(v,e.hp/(e.maxHp||e.hp),[[18,34,0],[60,14,0]]);
  if(e.burst>0&&T%7<2&&v.m.mf!==T){v.m.mf=T;for(let i=0;i<2;i++)rauch8(O8.e.x,O8.e.y,O8.e.z,{k:1,vx:rnd(-.6,.6),vy:rnd(-.6,.3),r:rnd(3,6),dr:0,L:ri(3,6),a:1});}}
function wasser8(v,e){const S=v.S;if(v.dr0===undefined){v.dr0=e.face<0?0:Math.PI;v.T.t2.visible=false;v.hid.push(v.T.t2);}const yaw=v.dr0,vorn=yaw>1.5?1:-1,hp=e.hp/(e.maxHp||e.hp);
  if(e.dead){const k=Math.min(1,e.dT/26),g=e.gone2||0;if(!v.tote){v.tote=1;if(v.F.h_kopf)v.F.h_kopf.x=0;welt8(v.kar,-30,100,0,O8.a);knall8(O8.a.x,O8.a.y,O8.a.z,1.1);weg8(v,v.T.t1,rnd(-1,1)+e.kdir,8,.8,.12,8);weg8(v,v.T.ramme,vorn*2.2,3.2,.6,.06,12);weg8(v,v.raeder[1].m,-vorn*1.6,5,1.6,.2,16);}
    bewe8(v,e.x,GROUND-e.y+(e.hopY||0)-(g>0&&g<60?(60-g)*1.5:0),{tot:Math.max(1,e.dT),yaw,kipp:(e.tilt||0)*k*.5,roll:.03});if(g>40)brand8(v,BR8.wawe,Math.min(1,.4+e.dT*.01));return;}
  bewe8(v,e.x,GROUND-e.y,{blitz:e.flash,hp,yaw,z:-v.hz*S-26,last:1});const q=V8.wb||(V8.wb={});q.type='wasser';q.id=e.id||0;q.x=e.x;q.y=e.y;q.flash=e.flash;const an=e.spray>0,n0=58*WAS_S;
  // der Strahl folgt dem Helden (getroffen wird wie bisher überall vor der Düse)
  if(an){const d=kl37((P.x-e.x)*e.face,n0+30,n0+250);v.m.ix=v.m.ix===undefined?d+26:v.m.ix+kl37(d-v.m.ix,-4.5*V8.df,4.5*V8.df);}else v.m.ix=undefined;const ix=e.x+e.face*(v.m.ix||0);
  if(!an){const t=v.T.t1,z=e.face===vorn?0:Math.PI;v.m.ruh=z;}tuerm8(v,q,[['t1','kopf',an?ix:null]],yaw);ausp8(v,.25);scha8(v,hp,[[70,100,0],[-80,92,0]]);}
{const _gv=g3Vehicle,_vs=g3VehSweep;g3Vehicle=function(e){if(!V8.an)return _gv.apply(this,arguments);if(e.gone)return;if(e.x<G3.view.x0-330||e.x>G3.view.x0+G3.view.w+330)return;let v=V8.wag.get(e);try{if(!v){const h=e.type==='heli';v=hol8(h?'sky':'wawe',h?.65:.87);v.dr0=undefined;v.side=0;if(h){v.dr=e.face<0?0:1;v.yaw=v.dr*Math.PI;v.F.yaw={x:v.yaw,v:0};}V8.wag.set(e,v);}v.used=G3.frame;tick8();if(e.type==='heli')heli8(v,e);else wasser8(v,e);}catch(x){fehl8(x,'Wagen');}};
 g3VehSweep=function(){_vs.apply(this,arguments);for(const[e,v]of V8.wag)if(v.used!==G3.frame){leg8(v);V8.wag.delete(e);}};}
{const _hg=g3HideGame;g3HideGame=function(){const r=_hg.apply(this,arguments);aus8();for(const[e,v]of V8.wag){leg8(v);}V8.wag.clear();for(const q of V8.teil)G3.scene.remove(q.o);V8.teil.length=0;RA8.length=0;for(const s of ST8.m.values())s.e.visible=false;for(const m of MK8.L)m.visible=false;for(const m of WL8.L)m.visible=false;return r;};}
// alter 2D-Strahl entfällt (jetzt 3D)
{const _dw=drawWasserJet;drawWasserJet=function(){if(V8.an&&G3.on)return;return _dw.apply(this,arguments);};}
// ================= Spielregeln passend zu den echten Maßen =================
// Ablauf und Zeiten der Angriffe bleiben wie sie waren. Neu: Positionen nach dem Modell, Geschosse landen genau auf ihren Marken, Bullen kommen aus Türen und am Seil.
{const S=BS37.taran,W_=118;bt8('taran',{
  box:b=>({l:b.x-104*S,r:b.x+92*S,t:b.y-100*S,b:b.y}),weak:b=>{if(b.hatch)return null;const p=pt37(b,'kopf',33*S,-111*S);return{x:p.x,y:p.y,r:11.5};},parts:b=>teil8(b,[[-12,40,-92,-80]]),
  aim:(b,h)=>h&&!b.hatch?pt37(b,'kopf',33*S,-111*S):{x:b.x-36*S,y:b.y-56*S},front:b=>b.x-107*S,
  upd(b){const p2=b.ph>1,lx=cam+W-W_;b.hatch=b.st==='idle'||b.st==='shell'?0:1;
    if(b.st==='idle'){if(b.x>lx)b.x-=1;if(b.stT>(p2?30:48)){b.st=pick(p2?['shell','charge','spray','drop','quake','quake']:['shell','shell','charge','spray','drop']);b.stT=0;b.shots=0;b.n=p2?2:1;}}
    else if(b.st==='shell'){const q=pt37(b,'rohr',-60*S,-96*S),n=72;{const w=wurf8(q.x,q.y,P.x,n);b.el8=kl37(Math.atan2(-w.vy,Math.max(.5,-w.vx)),.12,.95);}
      if(b.stT%(p2?15:22)===0&&b.shots<(p2?6:4)){b.shots++;const tx=clamp(P.x+clamp(P.vx,-3,3)*28+rnd(-30,30),cam+16,b.x-112*S),w=wurf8(q.x,q.y,tx,n);
        bullets.push({x:q.x,y:q.y,vx:w.vx,vy:w.vy,dmg:18,life:200,o:'e',k:'shell',c:'#ff7a10',boom:36});SFX.rocket();bossMarks.push({x:tx,t:0,L:n});}
      if(b.stT>(p2?110:100)){b.st='idle';b.stT=0;}}
    else if(b.st==='charge'){if(b.stT<34){if(b.stT%8===0)SFX.alarm();}else{b.x-=p2?5.6:4.4;
        if(Math.abs(P.x-(b.x-98*S))<27&&P.y>GROUND-60&&P.dashT<=0){hurtPlayer(30,-1);P.vx=-9;}if(b.x-107*S<cam+30||b.stT>130){b.st='back';b.stT=0;}}}
    else if(b.st==='back'){b.x+=p2?3.4:2.6;if(b.x>lx-6){if(--b.n>0){b.st='charge';b.stT=0;}else{b.st='idle';b.stT=0;}}}
    else if(b.st==='spray'){if(b.stT%10===0)SFX.water();b.ix=b.ix===undefined||b.stT===1?b.x-150*S:b.ix+clamp(P.x-b.ix,-1.8,1.8);if(b.stT>22)jetHit(b.ix,-.7,.3);if(b.stT>(p2?130:110)){b.st='idle';b.stT=0;b.ix=undefined;}}
    else if(b.st==='drop'){if((b.stT===20||b.stT===50||(p2&&b.stT===80))&&bossAdds()<3){const e=spawnEnemy(p2&&b.stT===80?'gren':p2&&b.stT===50?'shield':'cop');tuer8(e,b.x+43*S*.95,24);}if(b.stT>100){b.st='idle';b.stT=0;}}
    else if(b.st==='quake'){if(b.stT===12)b.lift=1;if(b.stT===30){b.lift=0;shakeIt(14);SFX.boom();SFX.drop();bossWave(b.x-104*S,-4.6,20);}if(b.stT===46&&p2)b.lift=1;if(b.stT===58&&p2){b.lift=0;shakeIt(10);SFX.boom();bossWave(b.x-104*S,-6,20);}if(b.stT>80){b.st='idle';b.stT=0;}}
    bossTouch(b.x-98*S,100,12);},dieUpd(b){}});}
{const S=BS37.wawe,W_=136;bt8('wawe',{stopX:138,
  box:b=>({l:b.x-126*S,r:b.x+120*S,t:b.y-104*S,b:b.y}),weak:b=>[pt37(b,'kopf',-76*S,-121*S),pt37(b,'kopf2',60*S,-127*S)].map(p=>({x:p.x,y:p.y,r:11})),parts:b=>teil8(b,[[-100,-64,-104,-92],[36,72,-108,-96]]),
  aim:(b,h)=>h?pt37(b,'kopf',-76*S,-121*S):{x:b.x-40*S,y:b.y-56*S},front:b=>b.x-129*S,
  upd(b){const p2=b.ph>1,lx=cam+W-W_;
    if(b.st==='idle'){if(b.x>lx)b.x-=1;if(b.stT>(p2?28:44)){b.st=pick(p2?['jet2','sweep','drop','ram','jet2']:['jet','jet','drop','ram']);b.stT=0;b.j1=null;b.j2=null;}}
    else if(b.st==='jet'||b.st==='jet2'){if(b.stT%10===0)SFX.water();if(b.stT===16){b.j1=P.x+60;if(b.st==='jet2')b.j2=P.x-90;}
      if(b.j1!==null){b.j1+=clamp(P.x-b.j1,-(p2?2.2:1.7),p2?2.2:1.7);if(b.stT>28)jetHit(b.j1,-.8,.3);}if(b.j2!==null){b.j2+=clamp(P.x-40-b.j2,-1.3,1.3);if(b.stT>28)jetHit(b.j2,-.6,.26);}
      if(b.stT>(p2?150:120)){b.st='idle';b.stT=0;b.j1=b.j2=null;}}
    else if(b.st==='sweep'){if(b.stT%8===0)SFX.water();if(b.stT===20)b.j1=b.x-140*S;if(b.j1!==null){if(b.stT>30)b.j1-=3.4;if(b.stT>30&&Math.abs(P.x-b.j1)<22&&P.y>GROUND-46&&P.dashT<=0&&!(P.gasT>0)){P.vx-=.9;P.hp-=.5*DF().dmg*foeMul();if(T%6===0){updHUD();if(P.hp<=0){P.hp=0;gameOver();}}}if(b.j1<cam+20){b.st='idle';b.stT=0;b.j1=null;}}}
    else if(b.st==='drop'){if((b.stT===24||b.stT===54||(p2&&b.stT===84))&&bossAdds()<3){const e=spawnEnemy(b.stT===84?'gren':b.stT===54?'cop':'shield');tuer8(e,b.x+20*S*.95,28);}if(b.stT>110){b.st='idle';b.stT=0;}}
    else if(b.st==='ram'){if(b.stT<30){if(b.stT%8===0)SFX.alarm();}else if(b.stT<70){b.x-=p2?4.6:3.6;if(Math.abs(P.x-(b.x-122*S))<25&&P.y>GROUND-70&&P.dashT<=0){hurtPlayer(30,-1);P.vx=-9;}}
      else{b.x+=2.4;if(b.x>lx||b.stT>150){b.st='idle';b.stT=0;}}}
    bossTouch(b.x-121*S,90,12);},dieUpd(b){}});}
{const S=BS37.sky;bt8('sky',{
  box:b=>({l:b.x-112*S,r:b.x+118*S,t:b.y-46*S,b:b.y+40*S}),weak:b=>{const p=pt37(b,'kopf',-43*S*(b._v8&&Math.cos(b._v8.yaw||0)<0?-1:1),-8*S);return{x:p.x,y:p.y,r:16};},parts:b=>teil8(b),
  aim:(b,h)=>h?pt37(b,'kopf',-43*S,-8*S):{x:b.x,y:b.y+2},
  upd(b){const p2=b.ph>1;b.y+=((b.ty||118)-b.y)*.04+Math.sin(T*.05)*.25;
    if(b.st==='idle'){b.x+=clamp(((b.hx||cam+W-150)-b.x)*.03,-2,2);if(b.stT>(p2?30:46)){b.st=pick(p2?['strafe','rockets','gas','rappel','strafe']:['strafe','rockets','gas']);b.stT=0;b.shots=0;b.dir=b.x>P.x?-1:1;}}
    else if(b.st==='strafe'){b.ty=108;b.x+=b.dir*(p2?3:2.4);if(b.stT%(p2?5:7)===0&&b.stT>16){const m=pt37(b,'kan',-60*S,30*S),a=Math.atan2(P.y-40-m.y,P.x-m.x)+rnd(-.08,.08);bullets.push({x:m.x,y:m.y,vx:Math.cos(a)*5.8,vy:Math.sin(a)*5.8,dmg:8,life:140,o:'e',k:'e',c:'#ffd000'});SFX.shot();}
      if((b.dir<0&&b.x<cam+140)||(b.dir>0&&b.x>cam+W-110)||b.stT>200){b.st='idle';b.stT=0;b.hx=b.dir<0?cam+160:cam+W-150;b.ty=118;}}
    else if(b.st==='rockets'){if(b.stT===10){b.tg=[];for(let i=0;i<(p2?5:3);i++){const tx=P.x+(i-(p2?2:1))*54+rnd(-10,10);b.tg.push(tx);bossMarks.push({x:tx,t:0,L:62+i*6,r:20});}}
      if(b.stT>=46&&b.stT<46+(p2?5:3)*6&&(b.stT-46)%6===0){const tx=b.tg[(b.stT-46)/6],m=pt37(b,'rak',-18*S,16*S),tt=26;bullets.push({x:m.x,y:m.y,vx:(tx-m.x)/tt,vy:(GROUND+4-m.y)/tt,dmg:24,life:80,o:'e',k:'rocket',c:'#ff7a10',boom:32});SFX.rocket();}
      if(b.stT>110){b.st='idle';b.stT=0;}}
    else if(b.st==='gas'){b.x+=clamp(P.x-b.x,-2.6,2.6);if(b.stT===40||b.stT===70||(p2&&b.stT===100))throwGasNade(b.x,b.y+34*S,P.x+rnd(-40,40),'e',3);if(b.stT>(p2?120:96)){b.st='idle';b.stT=0;}}
    else if(b.st==='rappel'){b.ty=100;if((b.stT===40||b.stT===78)&&bossAdds()<3){const e=spawnEnemy(b.stT===40?'brute':'gren');e.x=b.x;e.y=b.y+64*S;e.seil8=1;e.z37=-27;}if(b.stT>134){b.st='idle';b.stT=0;b.ty=118;}}},
  dieUpd(b){const g=GROUND-33*S;if(!b.crash){b.rot=Math.min(.5,(b.rot||0)+.012);b.vy+=.13;b.y+=b.vy;b.x+=1.2*(b.x>cam+W-120?-1:1);if(b.dT%14===5)boomFx(b.x+rnd(-30,30),b.y-rnd(0,30),1);if(b.y>=g){b.y=g;b.crash=1;b.vy=0;boomFx(b.x,GROUND-24,3.2);SFX.boom();SFX.heavy();shakeIt(22);hitstop=Math.max(hitstop,4);craterAt(b.x,GROUND-4,80,true);}}
    else if(b.dT%11===0&&b.dT<110){boomFx(b.x+rnd(-70,70),GROUND-rnd(14,60),rnd(.8,1.4));SFX.boom();}}});}
{const S=BS37.dozer,W_=124;bt8('dozer',{stopX:132,
  box:b=>({l:b.x-110*S,r:b.x+116*S,t:b.y-124*S,b:b.y}),weak:b=>{const p=b.raise>.6?pt37(b,'motor',-74*S,-52*S):pt37(b,'kopf',41*S,-98*S);return{x:p.x,y:p.y,r:b.raise>.6?17:12.5};},parts:b=>teil8(b,[[-84,114,-34,0]]),
  aim:(b,h)=>h?(b.raise>.6?pt37(b,'motor',-74*S,-52*S):pt37(b,'kopf',41*S,-98*S)):{x:b.x-34*S,y:b.y-56*S},front:b=>b.x-112*S,
  block:(b,x,y,dir)=>{if(dir<=0||x>b.x-82*S||x<b.x-114*S||b.dead)return false;const r=(b.raise||0)*44,top=b.y-(76+r)*S,bot=b.y-(r<4?0:(12+r)*S);return y>top&&y<bot;},
  upd(b){const p2=b.ph>1,lx=cam+W-W_,want=(b.st==='lift'&&b.stT>16&&b.stT<90)?1:0;b.raise+=(want-b.raise)*.12;
    if(b.st==='idle'){if(b.x>lx)b.x-=1;if(b.stT>(p2?26:42)){b.st=pick(p2?['push','lift','ram','gas','lift']:['push','lift','ram','push']);b.stT=0;b.shots=0;}}
    else if(b.st==='push'){b.x-=p2?1:.7;const f=b.x-113*S;if(P.x>f&&P.y>GROUND-84&&P.dashT<=0){P.x=f;P.vx=Math.min(P.vx,-1.5);P.hp-=.4*DF().dmg*foeMul();if(T%10===0){updHUD();if(P.hp<=0){P.hp=0;gameOver();}}}
      if(b.stT>(p2?150:170)||f<cam+34){b.st='back';b.stT=0;}}
    else if(b.st==='back'){b.x+=2;if(b.x>lx||b.stT>120){b.st='idle';b.stT=0;}}
    else if(b.st==='lift'){if(b.stT>=24&&b.stT<=72&&b.stT%(p2?12:16)===0){const tx=clamp(P.x+rnd(-50,50),cam+14,b.x-120*S),n=62,m=pt37(b,'kante',-100*S,-116*S),w=wurf8(m.x,m.y,tx,n);bullets.push({x:m.x,y:m.y,vx:w.vx,vy:w.vy,dmg:20,life:160,o:'e',k:'shell',c:'#8a6a3a',boom:26,deb:1});SFX.heavy();bossMarks.push({x:tx,t:0,L:n,r:16});}
      if(b.stT>110){b.st='idle';b.stT=0;}}
    else if(b.st==='ram'){if(b.stT<34){b.x+=.6;if(b.stT%8===0)SFX.alarm();}else if(b.stT<80){b.x-=p2?5.2:4.4;if(Math.abs(P.x-(b.x-110*S))<26&&P.y>GROUND-84&&P.dashT<=0){hurtPlayer(30,-1);P.vx=-10;}}
      else{b.x+=2.2;if(b.x>lx||b.stT>170){b.st='idle';b.stT=0;}}}
    else if(b.st==='gas'){if(b.stT===20||b.stT===32||b.stT===44||b.stT===56){const m=pt37(b,'kopf',41*S,-98*S);throwGasNade(m.x-14,m.y,P.x+(b.shots++-1.5)*50,'e',5.6);}if(b.stT>90){b.st='idle';b.stT=0;}}
    bossTouch(b.x-104*S,84,12);},dieUpd(b){}});}
{const S=BS37.blind,W_=126,A=Object.assign({},BT.blind);bt8('blind',{stopX:130,
  box:b=>b.form==='cmd'?A.box(b):{l:b.x-114*S,r:b.x+112*S,t:b.y-86*S,b:b.y},parts:b=>b.form==='cmd'?[R4(b,-15,15,-82,0)]:teil8(b,[[-10,38,-100,-80]]),
  weak:b=>{if(b.form==='cmd'){const p=pt37(b,'kopf',(b.face||1)*6,-92);return{x:p.x,y:p.y,r:9};}const p=pt37(b,'kopf',26*S,-104*S);return{x:p.x,y:p.y,r:11};},
  aim:(b,h)=>b.form==='cmd'?(h?pt37(b,'kopf',(b.face||1)*6,-92):{x:b.x,y:b.y-56}):h?pt37(b,'kopf',26*S,-104*S):{x:b.x-38*S,y:b.y-50*S},front:b=>b.form==='cmd'?null:b.x-117*S,
  phase2(b){A.phase2(b);b.x=b.wx-4;b.y=GROUND-104;b.vy=-3.4;},p2upd(b){b.vy=(b.vy||0)+.3;b.y=Math.min(GROUND,b.y+b.vy);if(b.y<GROUND)b.x-=2.9;else if(!b.lan8){b.lan8=1;staub8(b.x,0,5);shakeIt(5);SFX.heavy();}},
  upd(b){if(b.form==='cmd'){const n=bullets.length;A.upd(b);if(bullets.length>n){const m=pt37(b,'muend',b.face*30,-62),a=Math.atan2(P.y-44-m.y,P.x-m.x),k=bullets.length-n;for(let i=0;i<k;i++){const q=bullets[n+i],w=a+(i-(k-1)/2)*.09;q.x=m.x;q.y=m.y;q.vx=Math.cos(w)*6.2;q.vy=Math.sin(w)*6.2;}}return;}
    const lx=cam+W-W_,want=Math.atan2(P.y-50-(b.y-113),P.x-(b.x+10));let d=want-b.ang;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;b.ang+=clamp(d,-.035,.035);
    if(b.st==='idle'){if(b.x>lx)b.x-=1;if(b.stT>40){b.st=pick(['mg','mg','rocket','grenade','charge']);b.stT=0;b.shots=0;}}
    else if(b.st==='mg'){if(b.stT>20&&b.stT<110&&b.stT%4===0){const m=pt37(b,'mg',10+Math.cos(b.ang)*44,-113+Math.sin(b.ang)*44);bullets.push({x:m.x,y:m.y,vx:Math.cos(b.ang)*6.6,vy:Math.sin(b.ang)*6.6,dmg:7,life:140,o:'e',k:'e',c:'#ffd000'});SFX.shot();}if(b.stT>120){b.st='idle';b.stT=0;}}
    else if(b.st==='rocket'){if(b.stT===24||b.stT===56){bullets.push({x:b.x-116*S,y:GROUND-20,vx:-5.4,vy:0,dmg:24,life:160,o:'e',k:'rocket',c:'#ff7a10',boom:28});SFX.rocket();}if(b.stT>90){b.st='idle';b.stT=0;}}
    else if(b.st==='grenade'){if(b.stT===20||b.stT===40){const m=pt37(b,'kopf',26*S,-104*S);throwGasNade(m.x-12,m.y-4,P.x+rnd(-40,40),'e',5.4);}if(b.stT>70){b.st='idle';b.stT=0;}}
    else if(b.st==='charge'){if(b.stT<30){if(b.stT%8===0)SFX.alarm();}else if(b.stT<76){b.x-=4.8;if(Math.abs(P.x-(b.x-110*S))<25&&P.y>GROUND-70&&P.dashT<=0){hurtPlayer(24,-1);P.vx=-9;}}
      else{b.x+=2.4;if(b.x>lx||b.stT>160){b.st='idle';b.stT=0;}}}
    bossTouch(b.x-108*S,80,12);},
  dieUpd(b){if(b.form==='cmd'){A.dieUpd(b);if(b.dT===1)gib(SPR.cop.head,b.x,b.y-96,(P.x<b.x?1:-1)*3,-7);}}});}
{bt8('crs',{weak:b=>{const p=pt37(b,'kopf',(b.face||-1)*5,-126);return{x:p.x,y:p.y,r:11};},aim:(b,h)=>h?pt37(b,'kopf',(b.face||-1)*5,-126):{x:b.x,y:b.y-70}});
 // Gas-Dosen fliegen aus der Mündung des Werfers
 const _tg=throwGasNade;throwGasNade=function(x,y,tx,o,spd){const b=boss;if(b&&b.k==='crs'&&b.st==='volley'&&o==='e'&&V8.an&&G3.on&&b._v8){const m=pt37(b,'muend',x-b.x,y-b.y);x=m.x;y=m.y;}return _tg.call(this,x,y,tx,o,spd);};}
