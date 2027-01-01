// ================= Stand 3D-37 · Teil 10: FEUER, RAUCH, FUNKEN, GESCHOSSE, HÜLSEN, GAS =================
// Vorher: Explosionen waren leuchtende Kugeln, Funken runde Lichtpunkte, Geschosse dicke Balken, Gas und Hülsen flache 2D-Bilder.
// Jetzt: Wolken mit berechneter Struktur (heißer Kern → Feuer → Ruß), Funken als Striche in Flugrichtung, echte Leuchtspuren, kleine 3D-Modelle für Raketen, Granaten, Dosen und Hülsen.
const PU9={p:null,n:0,cap:720,t:null,uhr:0};
const qf9=()=>G3.q==='niedrig'?.42:G3.q==='mittel'?.75:1;
// nahtlose Wolkenstruktur: R grob, G fein
function puT9(){if(PU9.t)return PU9.t;const N=128,[c,x]=mkCv(N,N),I=x.createImageData(N,N),r=rigRng(815),D=I.data,mk=k=>{const a=new Float32Array(k*k);for(let i=0;i<k*k;i++)a[i]=r();return a;};
  const v=(a,k,u,w)=>{const X=u*k,Y=w*k,i=Math.floor(X),j=Math.floor(Y),f=X-i,g=Y-j,s=f*f*(3-2*f),t=g*g*(3-2*g),q=(m,n)=>a[(((n%k)+k)%k)*k+(((m%k)+k)%k)];return(q(i,j)*(1-s)+q(i+1,j)*s)*(1-t)+(q(i,j+1)*(1-s)+q(i+1,j+1)*s)*t;};
  const A=mk(4),B=mk(8),C=mk(16),E=mk(32),F=mk(8),G=mk(16),H=mk(32),st=z=>Math.max(0,Math.min(255,((z-.5)*1.75+.5)*255));
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=i/N,w=j/N,o=(j*N+i)*4;D[o]=st(.46*v(A,4,u,w)+.29*v(B,8,u,w)+.16*v(C,16,u,w)+.09*v(E,32,u,w));D[o+1]=st(.45*v(F,8,u,w)+.33*v(G,16,u,w)+.22*v(H,32,u,w));D[o+2]=128;D[o+3]=255;}
  x.putImageData(I,0,0);const t=PU9.t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;return t;}
function pu9Init(){if(PU9.p)return;const n=PU9.cap,g=new T3.BufferGeometry(),at=(k,s)=>g.setAttribute(k,new T3.BufferAttribute(new Float32Array(n*s),s).setUsage(T3.DynamicDrawUsage));at('position',3);at('aD',4);at('aC',4);g.setDrawRange(0,0);
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,blending:T3.CustomBlending,blendEquation:T3.AddEquation,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor,uniforms:{uK:{value:1},uN:{value:puT9()},uNah:{value:0}},
    vertexShader:'attribute vec4 aD,aC;varying vec4 d,c;varying float bo;uniform float uK,uNah;void main(){d=aD;c=aC;vec4 q=modelViewMatrix*vec4(position,1.0);bo=position.y/max(1.0,aD.x);if(uNah>0.0)d.y*=smoothstep(uNah,uNah*3.0,-q.z);gl_PointSize=clamp(aD.x*uK/-q.z,1.5,1400.0);gl_Position=projectionMatrix*q;}',
    fragmentShader:`varying vec4 d,c;varying float bo;uniform sampler2D uN;
    void main(){vec2 p=gl_PointCoord-.5;float w=d.w*6.2832+d.z*.7,cs=cos(w),sn=sin(w);vec2 q=vec2(cs*p.x-sn*p.y,sn*p.x+cs*p.y);
      float a1=texture2D(uN,q*.62+vec2(d.w*3.71,d.w*1.93-d.z*.10)).r,a2=texture2D(uN,q*1.5+vec2(d.w*1.37+.4,d.w*2.7-d.z*.28)).g,f=a1*.62+a2*.38,l=length(p)*2.0;
      float k=1.0-l-(1.0-f)*.62*(.25+l);k=smoothstep(.0,.26,k-d.z*.34*(1.15-f));if(k<.004)discard;
      float a=k*d.y*smoothstep(-.02,.16,bo+.5-gl_PointCoord.y);
      float h=clamp(c.a*1.25+(f-.52)*1.15*min(1.0,c.a*2.2)-l*.42*c.a,0.0,1.0);
      vec3 fe=mix(vec3(.24,.03,.008),vec3(.95,.26,.03),smoothstep(.10,.42,h));fe=mix(fe,vec3(1.0,.60,.16),smoothstep(.40,.68,h));fe=mix(fe,vec3(1.0,.90,.62),smoothstep(.68,1.0,h));
      float li=.62+.62*f-p.y*.55;vec3 ra=c.rgb*li;float m=smoothstep(.05,.24,h);
      gl_FragColor=vec4(mix(ra*a,fe*a*(1.0+.35*h),m),a*mix(1.0,.42,m*smoothstep(.2,.8,h)));}`});
  const p=PU9.p=new T3.Points(g,m);p.frustumCulled=false;p.renderOrder=5;G3.scene.add(p);}
// eine Wolke: y nach oben, r Halbmesser, h Hitze 0–1, u Alter 0–1, s Zufallswert
function pu9(x,y,z,r,col,a,h,u,s){const n=PU9.n;if(n>=PU9.cap||a<.012)return;const g=PU9.p.geometry.attributes,p=g.position.array,d=g.aD.array,c=g.aC.array,q=typeof col==='string'?rgb3(col):col;p[n*3]=x;p[n*3+1]=y;p[n*3+2]=z;d[n*4]=r*2.5;d[n*4+1]=a;d[n*4+2]=u;d[n*4+3]=s;c[n*4]=q[0];c[n*4+1]=q[1];c[n*4+2]=q[2];c[n*4+3]=h;PU9.n=n+1;}
function pu9Ab(){const g=PU9.p.geometry,n=PU9.n;g.setDrawRange(0,n);for(const k of['position','aD','aC']){const a=g.attributes[k];a.updateRange.offset=0;a.updateRange.count=n*a.itemSize;a.needsUpdate=true;}PU9.n=0;}
// ---------- Striche: Funken, Leuchtspuren, Splitter (Kopf hell, Schweif läuft aus) ----------
const SP9={a:null,cap:620};
function sp9Init(){if(SP9.a)return;const[c,x]=mkCv(64,16),g=x.createLinearGradient(0,0,64,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,'rgba(255,255,255,.42)');g.addColorStop(.92,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,16);x.globalCompositeOperation='destination-in';const v=x.createLinearGradient(0,0,0,16);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(.5,'#000');v.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=v;x.fillRect(0,0,64,16);
  const a=new T3.PlaneGeometry(1,1),b=a.clone().rotateX(Math.PI/2),P_=[],U=[],I=[];for(const q of[a,b]){const n=P_.length/3;P_.push(...q.attributes.position.array);U.push(...q.attributes.uv.array);for(const i of q.index.array)I.push(i+n);}const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(P_,3));G.setAttribute('uv',new T3.Float32BufferAttribute(U,2));G.setIndex(I);G.translate(-.5,0,0);
  const m=new T3.MeshBasicMaterial({map:new T3.CanvasTexture(c),transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,fog:false}),im=SP9.a=new T3.InstancedMesh(G,m,SP9.cap);im.instanceMatrix.setUsage(T3.DynamicDrawUsage);im.setColorAt(0,new T3.Color());im.instanceColor.setUsage(T3.DynamicDrawUsage);im.count=0;im.frustumCulled=false;im.renderOrder=6;G3.scene.add(im);}
const _s9=T3?{x:new T3.Vector3(1,0,0),d:new T3.Vector3(),p:new T3.Vector3(),q:new T3.Quaternion(),s:new T3.Vector3(),m:new T3.Matrix4(),c:new T3.Color()}:null;
// Strich mit Kopf bei (x,y,z), Richtung (vx,vy,vz) mit y nach oben
function sp9(x,y,z,vx,vy,vz,len,r,col,a){const im=SP9.a,i=im.count;if(i>=SP9.cap)return;const S=_s9;S.d.set(vx,vy,vz);if(S.d.lengthSq()<1e-6)S.d.set(1,0,0);S.q.setFromUnitVectors(S.x,S.d.normalize());S.m.compose(S.p.set(x,y,z),S.q,S.s.set(len,r*2,r*2));im.setMatrixAt(i,S.m);const c=typeof col==='string'?rgb3(col):col;S.c.setRGB(c[0]*a,c[1]*a,c[2]*a);im.setColorAt(i,S.c);im.count=i+1;}
// gleichmäßig leuchtender Strang (Laser, Stromschlag)
function be9Init(){if(SP9.b)return;const[c,x]=mkCv(8,32),v=x.createLinearGradient(0,0,0,32);v.addColorStop(0,'rgba(255,255,255,0)');v.addColorStop(.32,'rgba(255,255,255,.30)');v.addColorStop(.5,'#fff');v.addColorStop(.68,'rgba(255,255,255,.30)');v.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=v;x.fillRect(0,0,8,32);
  const im=SP9.b=new T3.InstancedMesh(SP9.a.geometry,new T3.MeshBasicMaterial({map:new T3.CanvasTexture(c),transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,fog:false}),160);im.instanceMatrix.setUsage(T3.DynamicDrawUsage);im.setColorAt(0,new T3.Color());im.instanceColor.setUsage(T3.DynamicDrawUsage);im.count=0;im.frustumCulled=false;im.renderOrder=6;G3.scene.add(im);}
function be9(x0,y0,z0,x1,y1,z1,r,col,a){const im=SP9.b,i=im.count;if(i>=160)return;const S=_s9;S.d.set(x1-x0,y1-y0,z1-z0);const l=S.d.length();if(l<.01)return;S.q.setFromUnitVectors(S.x,S.d.multiplyScalar(1/l));S.m.compose(S.p.set(x1,y1,z1),S.q,S.s.set(l,r*2,r*2));im.setMatrixAt(i,S.m);const c=rgb3(col);S.c.setRGB(c[0]*a,c[1]*a,c[2]*a);im.setColorAt(i,S.c);im.count=i+1;}
function blitz9(x0,y0,z0,x1,y1,z1,k){const n=Math.max(3,Math.min(9,Math.round(Math.hypot(x1-x0,y1-y0)/16)));let a=x0,b=y0,c=z0;for(let i=1;i<=n;i++){const u=i/n,j=i<n?6:0,p=x0+(x1-x0)*u+rnd(-j,j),q=y0+(y1-y0)*u+rnd(-j,j),w=z0+(z1-z0)*u+rnd(-j,j);be9(a,b,c,p,q,w,4.4,'#48b8ff',.55*k);be9(a,b,c,p,q,w,1.1,'#f0fbff',1*k);if(i<n&&Math.random()<.35)be9(p,q,w,p+rnd(-15,15),q+rnd(-15,15),w+rnd(-8,8),.8,'#9adcff',.8*k);a=p;b=q;c=w;}}
// ---------- kleine 3D-Modelle für Geschosse, Dosen, Hülsen, Brocken ----------
const GE9={bau:{
  rocket:F=>{F.add(0,gCyl(1.5,1.5,9,10),'#4a5648',{r:[0,0,Math.PI/2]});F.add(0,gCone(1.5,4,10),'#8a2a1c',{p:[6.5,0,0],r:[0,0,-Math.PI/2]});F.add(0,gCyl(1.1,1.7,1.8,10),'#1a1c20',{p:[-5,0,0],r:[0,0,Math.PI/2]});for(const a of[0,1,2,3])F.add(0,gBox(2.6,2.2,.3),'#2a2e34',{p:[-4,Math.cos(a*Math.PI/2)*2.2,Math.sin(a*Math.PI/2)*2.2],r:[a*Math.PI/2,0,0]});},
  grenade:F=>{F.add(0,gEll(2.5,2.1,2.1,12,9),'#3c5a26',{});F.add(0,gCyl(.9,1.1,1.6,8),'#8a8e94',{p:[2.6,0,0],r:[0,0,Math.PI/2]});F.add(0,gBox(3.6,.5,.8),'#a8acb2',{p:[1.2,2.1,0],r:[0,0,-.25]});F.add(0,gTorus(2.15,.22,6,14),'#2a401a',{r:[0,Math.PI/2,0]});},
  shell:F=>{F.add(0,gCyl(2.1,2.1,6.5,12),'#3a3e36',{r:[0,0,Math.PI/2]});F.add(0,gCone(2.1,4,12),'#c8a020',{p:[5.2,0,0],r:[0,0,-Math.PI/2]});F.add(0,gCyl(2.2,2.2,1,12),'#b06a28',{p:[-2.2,0,0],r:[0,0,Math.PI/2]});},
  brocken:F=>{const r=rigRng(5);for(let i=0;i<7;i++)F.add(0,gEll(1.6+r()*2.4,1.3+r()*2,1.6+r()*2,7,5),['#4a3626','#5e4631','#3a2a1e','#6a5a48'][i%4],{p:[(r()-.5)*5,(r()-.5)*4,(r()-.5)*5],r:[r()*3,r()*3,0]});for(let i=0;i<4;i++)F.add(0,gBox(.35,3.4,.35),'#4a7a2a',{p:[(r()-.5)*4,2.6,(r()-.5)*4],r:[r()-.5,0,r()-.5]});},
  stone:F=>{F.add(0,gEll(2.6,2,2.3,7,5),'#8a8a92',{});F.add(0,gEll(1.6,1.5,1.7,6,4),'#a4a4ac',{p:[.9,.7,.2]});},
  dose:F=>{F.add(0,gCyl(1.9,1.9,6.4,12),'#6a7060',{r:[0,0,Math.PI/2]});F.add(0,gCyl(1.94,1.94,1.3,12),'#c8d020',{r:[0,0,Math.PI/2]});F.add(0,gCyl(1.1,1.5,1.2,10),'#c4ccd4',{p:[3.7,0,0],r:[0,0,Math.PI/2]});F.add(0,gBox(3.2,.4,.8),'#aab2ba',{p:[2.2,2.1,0],r:[0,0,-.2]});}},L:{}};
function ge9(k,x,y,z,rx,ry,rz,s){const Q=GE9.L[k]||(GE9.L[k]={a:[],n:0});let m=Q.a[Q.n];if(!m){const F=new FigGeo();GE9.bau[k](F);m=new T3.Mesh(F.build(),toonMat({vc:true}));m.castShadow=G3.q!=='niedrig';m.frustumCulled=false;m.rotation.order='YZX';G3.scene.add(m);Q.a.push(m);}Q.n++;m.visible=true;m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.setScalar(s||1);return m;}
function ge9Ab(){for(const k in GE9.L){const Q=GE9.L[k];for(let i=Q.n;i<Q.a.length;i++)Q.a[i].visible=false;Q.n=0;}}
// Patronenhülsen: Messing und rote Schrothülsen, liegen danach auf dem Boden
const HU9={a:null,b:null};
function hu9Init(){if(HU9.a)return;const mk=(r,l,col)=>{const g=gCyl(r,r,l,8);g.rotateZ(Math.PI/2);const im=new T3.InstancedMesh(g,new T3.MeshLambertMaterial({color:col}),90);im.instanceMatrix.setUsage(T3.DynamicDrawUsage);im.count=0;im.frustumCulled=false;G3.scene.add(im);return im;};HU9.a=mk(.42,1.7,0xd8a83a);HU9.b=mk(.75,2.9,0xc02a1c);}
function hu9(L,x0,x1){HU9.a.count=HU9.b.count=0;const S=_s9;for(const s of L){if(s.x<x0||s.x>x1)continue;const im=s.sg?HU9.b:HU9.a,i=im.count;if(i>=90)continue;const z=pz(s)*.9+(s.onG?4:2),w=s.onG?(s._z||0)*2.3:s.x*.35+s.y*.21;_te.set(s.onG?0:w*.7,w,s.onG?0:w*1.3);S.q.setFromEuler(_te);const k=s.life<16?s.life/16:1;S.m.compose(S.p.set(s.x,Math.max(.5,GROUND-s.y+(s.onG?-1.6:0)),z),S.q,S.s.set(k,k,k));im.setMatrixAt(i,S.m);im.count=i+1;}HU9.a.instanceMatrix.needsUpdate=true;HU9.b.instanceMatrix.needsUpdate=true;}
// ---------- Mündungsfeuer: gezackte Flamme in Laufrichtung, jede Salve anders gedreht ----------
const MF9={L:[],n:0,t:null,neu:[]};
function mfT9(){if(MF9.t)return MF9.t;const[c,x]=mkCv(256,128),r=rigRng(77);x.translate(18,64);const zack=(l,b,n,cl,a)=>{x.globalAlpha=a;x.fillStyle=cl;x.beginPath();x.moveTo(-10,0);for(let i=0;i<=n;i++){const u=i/n,w=b*Math.sin(Math.PI*Math.pow(u,.55))*(i%2?1:.45)*(.8+r()*.4);x.lineTo(u*l,-w);}x.lineTo(l*1.02,0);for(let i=n;i>=0;i--){const u=i/n,w=b*Math.sin(Math.PI*Math.pow(u,.55))*(i%2?1:.45)*(.8+r()*.4);x.lineTo(u*l,w);}x.closePath();x.fill();};
  x.filter='blur(5px)';zack(218,58,11,'#ff6a10',.55);x.filter='blur(2.5px)';zack(178,40,9,'#ffab30',.85);x.filter='blur(1.5px)';zack(122,24,7,'#fff0c0',1);x.filter='none';return MF9.t=new T3.CanvasTexture(c);}
function mf9(x,y,z,dx,dy,dz,s,leise){let m=MF9.L[MF9.n];if(!m){const g=new T3.PlaneGeometry(1,.5);g.translate(.47,0,0);const mt=new T3.MeshBasicMaterial({map:mfT9(),transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,fog:false});m=new T3.Group();const h=[];for(const a of[0,Math.PI/3,-Math.PI/3]){const q=new T3.Mesh(g,mt);q.rotation.x=a;q.renderOrder=7;m.add(q);h.push(q);}m.userData.h=h;G3.scene.add(m);MF9.L.push(m);}
  MF9.n++;m.visible=true;m.position.set(x,y,z);const S=_s9;S.q.setFromUnitVectors(S.x,S.d.set(dx,dy,dz).normalize());m.quaternion.copy(S.q);m.rotateX(rnd(0,3));m.scale.set(s*rnd(.8,1.2),s*rnd(.8,1.15),s*rnd(.8,1.15));if(!leise)g3Light(x+dx*8,GROUND-y,z+22,'#ffc268',Math.min(2.6,.7+s*.055),300,3,'mf9');}
function mf9Ab(){for(let i=MF9.n;i<MF9.L.length;i++)MF9.L[i].visible=false;MF9.n=0;}
// ---------- Ring auf dem Boden bzw. in der Luft (Druckwelle, Spezialfähigkeiten) ----------
const RI9={L:[],t:null};
function riT9(){if(RI9.t)return RI9.t;const[c,x]=mkCv(256,256),g=x.createRadialGradient(128,128,70,128,128,127);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.62,'rgba(255,255,255,.16)');g.addColorStop(.86,'rgba(255,255,255,.95)');g.addColorStop(.93,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return RI9.t=new T3.CanvasTexture(c);}
function ri9(){let i=0;for(const r of rings){let m=RI9.L[i];if(!m){m=new T3.Mesh(new T3.PlaneGeometry(2,2),new T3.MeshBasicMaterial({map:riT9(),transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,fog:false}));m.renderOrder=4;G3.scene.add(m);RI9.L.push(m);}
    i++;const p=r.t/r.dur,R=Math.max(1,r.max*(1-Math.pow(1-p,2.2))),b=GROUND-r.y<34&&r.flat<.5;m.visible=true;m.rotation.set(b?-Math.PI/2:0,0,0);m.position.set(r.x,b?1.6:GROUND-r.y,r._z||(b?2:6));m.scale.set(R,b?R*.9:R*Math.max(.3,r.flat),1);const c=rgb3(r.col);m.material.color.setRGB(c[0],c[1],c[2]);m.material.opacity=Math.max(0,1-p)*.8;}
  for(;i<RI9.L.length;i++)RI9.L[i].visible=false;}
{const _rf=ringFx;ringFx=function(){_rf.apply(this,arguments);if(GZ!==null&&rings.length)rings[rings.length-1]._z=GZ;};}
// ---------- Brandflecken ----------
const BR9={L:[],i:0,t:null};
function brT9(){if(BR9.t)return BR9.t;const[c,x]=mkCv(128,128),r=rigRng(3);x.translate(64,64);for(let i=0;i<70;i++){const a=r()*TAU,l=20+r()*42;x.strokeStyle='rgba(6,5,7,'+(.10+r()*.22)+')';x.lineWidth=2+r()*7;x.beginPath();x.moveTo(Math.cos(a)*6,Math.sin(a)*6);x.lineTo(Math.cos(a+r()*.2)*l,Math.sin(a+r()*.2)*l);x.stroke();}const g=x.createRadialGradient(0,0,4,0,0,50);g.addColorStop(0,'rgba(5,4,6,.9)');g.addColorStop(.5,'rgba(8,7,9,.62)');g.addColorStop(1,'rgba(10,9,11,0)');x.fillStyle=g;x.fillRect(-64,-64,128,128);return BR9.t=new T3.CanvasTexture(c);}
function fleck9(x,z,r){let m=BR9.L[BR9.i%14];if(!m){m=new T3.Mesh(new T3.PlaneGeometry(2,2),new T3.MeshBasicMaterial({map:brT9(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));m.rotation.x=-Math.PI/2;m.renderOrder=1;G3.scene.add(m);BR9.L.push(m);}BR9.i++;m.visible=true;m.position.set(x,.7,z);m.rotation.z=Math.random()*TAU;m.scale.set(r,r*.8,1);m.userData.t=0;}
function br9(df){for(const m of BR9.L)if(m.visible){m.userData.t+=df;const u=m.userData.t/900;m.material.opacity=Math.min(1,(1-u)*2.2)*.58;if(u>=1)m.visible=false;}}
// ---------- Explosion: Blitz, Feuerball, der zu Ruß wird, Bodenstaub, Funkenregen, Erde ----------
function knall9(x,y,z,s,o){o=o||{};const q=qf9(),n=k=>Math.max(1,Math.round(k*q*Math.min(1.7,.55+s*.45))),bo=y<34*s+10,R=(a,b)=>rnd(a,b);
  rauch8(x,y+4*s,z+6,{k:1,h:1.25,kalt:.5,r:15*s,r1:30*s,L:7,a:.95,vx:0,vy:.4,vz:0,br:.9});
  for(let i=n(9);i--;){const a=R(0,TAU),e=bo?R(.05,1.35):R(-1.2,1.35),v=R(1.2,3.0)*s;rauch8(x+Math.cos(a)*5*s,y+R(-2,6)*s,z+Math.sin(a)*5*s,{k:1,h:R(.95,1.2),kalt:R(1.15,1.55),r:R(7,11)*s,r1:R(18,29)*s,L:ri(26,46),a:.92,vx:Math.cos(a)*Math.cos(e)*v,vy:Math.sin(e)*v*1.05+.25,vz:Math.sin(a)*Math.cos(e)*v*.7,br:.90,c:pick(['#332d2f','#3e3638','#2a2527'])});}
  for(let i=n(6);i--;)rauch8(x+R(-13,13)*s,y+R(2,20)*s,z+R(-12,4)*s,{h:.16,kalt:3,r:R(9,14)*s,r1:R(28,46)*s,L:ri(80,140),a:.36,vx:R(-.45,.75)*s,vy:R(.6,1.5),vz:R(-.3,.2),br:.98,c:pick(['#3a3437','#4a4346','#564e4e']),spaet:ri(3,12)});
  if(bo){for(let i=n(9);i--;){const a=R(0,TAU),v=R(1.6,3.4)*s;rauch8(x+Math.cos(a)*8*s,R(2,6),z+Math.sin(a)*6*s,{r:R(6,9)*s,r1:R(15,24)*s,L:ri(34,64),a:.42,vx:Math.cos(a)*v,vy:R(.05,.4),vz:Math.sin(a)*v*.55,br:.91,c:pick(['#4e443c','#5e5248','#403832'])});}
    for(let i=n(11);i--;)rauch8(x+R(-6,6)*s,R(2,6),z+R(-6,6),{k:2,g:-.2,br:1,vx:R(-2.6,2.6)*s,vy:R(2.4,6.4)*Math.sqrt(s),vz:R(-1.4,2),r:R(.7,1.8),dr:0,L:80,a:1,c:pick(['#3a2c20','#54402e','#2a201a'])});if(!o.ohneFleck)fleck9(x,z,R(26,32)*s);}
  for(let i=n(16);i--;){const a=R(0,TAU),e=bo?R(.1,1.45):R(-1.4,1.45),v=R(2.8,7.8)*Math.sqrt(s);rauch8(x,y+2,z,{k:3,g:-.13,br:.972,vx:Math.cos(a)*Math.cos(e)*v,vy:Math.sin(e)*v,vz:Math.sin(a)*Math.cos(e)*v*.7,r:R(.5,.95),L:ri(22,54),a:1});}
  g3Light(x,GROUND-y-10*s,z+34,'#ffb050',Math.min(4.6,2.2+s*.9),Math.min(820,330+s*150),Math.round(11+s*4));}
// alle Explosionen des Spiels laufen hier durch
{const _bf=boomFx;boomFx=function(x,y,s){if(!G3.on||!V8.an)return _bf.apply(this,arguments);s=s||1;const b=GROUND-y;knall9(x,Math.max(3,b),GZ!==null?GZ:4,Math.min(3.2,.42+s*.62));if(s>=1.2){ringFx(x,GROUND-2,58*s,'#ffcf90',.3,13);}};}
knall8=function(x,y,z,s){knall9(x,y,z,Math.min(3,s*1.05));};
// ---------- Teilchen zeichnen (ersetzt die Zeichnung aus Teil 9) ----------
ra8Bild=function(df,PN){for(let i=RA8.length-1;i>=0;i--){const p=RA8[i];if(p.spaet>0){p.spaet-=df;continue;}p.t+=df;if(p.sd===undefined){p.sd=Math.random();p.r0=p.r;}
    if(df>0){const b=Math.pow(p.br,df);p.vy+=p.g*df;p.vx*=b;p.vz*=b;if(!p.g)p.vy*=Math.pow(Math.min(.99,p.br+.02),df);p.x+=p.vx*df;p.y+=p.vy*df;p.z+=p.vz*df;if(p.r1===undefined)p.r=Math.max(.5,p.r+p.dr*df);else{const q=1-Math.min(1,p.t/p.L);p.r=p.r0+(p.r1-p.r0)*(1-q*q*q);}}
    if(p.k===3&&p.y<.6&&p.vy<0){p.y=.6;p.vy*=-.38;p.vx*=.7;p.vz*=.7;}
    if(p.t>=p.L||p.k===2&&p.g&&p.y<0&&p.vy<0){RA8.splice(i,1);continue;}const u=p.t/p.L;
    if(p.k===2){const v=Math.hypot(p.vx,p.vy);if(p.r<2&&v>1.6&&p.c[1]>'7')sp9(p.x,p.y,p.z,p.vx,p.vy,p.vz,Math.min(11,v*1.5),p.r*.75,p.c,p.a*.8);else ptPush(PN,p.x,GROUND-p.y,p.z,p.c,p.r*2,p.a);}
    else if(p.k===3){const v=Math.hypot(p.vx,p.vy,p.vz),h=1-u;sp9(p.x,p.y,p.z,p.vx,p.vy,p.vz,Math.max(1.6,Math.min(15,v*2.3)),p.r,h>.6?'#fff0b8':h>.35?'#ffbe50':h>.15?'#ff7a1c':'#b8340c',Math.min(1,h*2.4));}
    else if(p.k===1){const h=Math.max(0,(p.h===undefined?1:p.h)*(1-u*(p.kalt||.85)));pu9(p.x,p.y,p.z,p.r,p.c,Math.min(1,u*9+.35)*Math.min(1,(1-u)*2.2)*p.a*(.42+.58*Math.min(1,h*2.4)),h,u*.8,p.sd);}
    else pu9(p.x,p.y,p.z,p.r,p.c,Math.min(1,u*7)*(1-u)*Math.min(1.6,1.15+u)*p.a*1.25,p.h?Math.max(0,p.h*(1-u*(p.kalt||1))):0,u*.6,p.sd);}};
// ---------- Bild für Bild: alle 2D-Teilchenlisten in 3D ----------
const _aw9={P:null,mu:0};
function fx9Bild(){g3FxInit();pu9Init();sp9Init();be9Init();hu9Init();const V=G3.view,x0=V.x0-46,x1=V.x0+V.w+46,PN=FX3.ptsN,PA=FX3.ptsA,PS=FX3.ptsS,TR=FX3.tr,TG=FX3.trG;TR.count=0;TG.count=0;SP9.a.count=0;SP9.b.count=0;PU9.n=0;tick8();const df=V8.df;
  const k=G3.R.domElement.height/360*G3.D0*(360/V.h);for(const p of[PN,PA,PS])p.material.uniforms.uK.value=k;PU9.p.material.uniforms.uK.value=k;PU9.p.material.uniforms.uNah.value=KCF&&KCF.k>.02?16:0;
  // Funken als Striche, Rauch als Wolken
  for(const p of parts){if(p.x<x0||p.x>x1)continue;const c=rgb3(p.c),z=pz(p),y=GROUND-p.y;
    if(p.fade){const u=1-p.life/p.max;if(p.sd===undefined)p.sd=Math.random();const hell=c[3]>.7;pu9(p.x,y,z,p.s*(hell?1.7:2.3)*(1+u*1.3),c,Math.min(1,u*8+.3)*(1-u)*(hell?.42:.62),0,u*.6,p.sd);}
    else if(c[3]>.5){const v=Math.hypot(p.vx,p.vy),h=Math.min(1,p.life/14);sp9(p.x,y,z,p.vx,-p.vy,((z*7)%5-2)*.12*v,Math.max(1.4,Math.min(13,v*2.6)),p.s*.42,c,h*.95);}
    else ptPush(PN,p.x,p.y,z,c,p.s*1.7,Math.min(1,p.life/10+.2));}
  blood3Upd(x0,x1);
  if(typeof mists!=='undefined')for(const m of mists){if(m.x<x0||m.x>x1)continue;const u=m.life/m.max;if(m.sd===undefined)m.sd=Math.random();pu9(m.x,GROUND-m.y,pz(m),m.r*(1.05+u*.5),u<.35?'#6a0710':'#470509',(1-u)*Math.min(1,u*8+.4)*.62,0,u*.65,m.sd);}
  // Geschosse
  for(const b of bullets){if(b.x<x0||b.x>x1)continue;if(b.k==='ut'||b.k==='bassw')continue;const vx=b.vx||0,vy=-(b.vy||0),v=Math.hypot(vx,vy)||1,z=b._z9===undefined?4:b._z9,y=GROUND-b.y;b.n9=(b.n9||0)+df;
    if(b.k==='e'||b.k==='enemy'||!b.k){const l=Math.min(24,5+b.n9*v*.9);sp9(b.x+vx*.4,y+vy*.4,z,vx,vy,0,l,1.5,'#ff5a22',.95);sp9(b.x+vx*.4,y+vy*.4,z,vx,vy,0,l*.8,.62,'#fff0d0',1);ptPush(PA,b.x,b.y,z,'#ff4a20',9.5,.42);if(b.n9<=df+.01)mf9(b.x-vx/v*3,y-vy/v*3,z,vx/v,vy/v,0,b.dmg>10?17:13,b.o!=='e');}
    else if(b.k==='pistol'||b.k==='pellet'){const l=Math.min(b.k==='pellet'?22:34,4+b.n9*v);sp9(b.x,y,z,vx,vy,0,l,b.k==='pellet'?.85:1.0,b.c||'#ffe27a',.75);sp9(b.x,y,z,vx,vy,0,l*.62,.42,'#fff8e4',1);}
    else if(b.k==='cannon'){sp9(b.x,y,z,vx,vy,0,20,2.2,'#5aff8a',.8);ptPush(PA,b.x,b.y,z,'#7aff9a',12,.75);ptPush(PA,b.x,b.y,z,'#eafff0',5,.9);}
    else if(b.k==='flame'){const t=1-b.life/28;if(b.sd===undefined)b.sd=Math.random();pu9(b.x,y,z,4+t*17,'#241c1c',Math.max(0,1-t*.72)*.9,Math.max(.12,1.2-t*1.15),t*.55,b.sd);if(T%5===0&&b.sd<.12)g3Light(b.x,b.y,z+24,'#ff8a30',1.5,260,4,'fl9');}
    else if(b.k==='rocket'){ge9('rocket',b.x,y,z,b.n9*.12,0,Math.atan2(vy,vx),1.05);pu9(b.x-vx/v*9,y-vy/v*9,z,5.5,'#2a2020',.95,1.1,.2,(b.n9*.37)%1);ptPush(PA,b.x-vx/v*8,b.y+vy/v*8,z,'#ffa040',22,.4);if(df>0)for(let i=0;i<Math.min(3,Math.ceil(df));i++)rauch8(b.x-vx/v*(10+i*v*.8),y-vy/v*(10+i*v*.8),z,{r:3.4,r1:rnd(9,13),L:ri(30,52),a:.42,vx:rnd(-.2,.2),vy:rnd(0,.35),br:.96,c:pick(['#8a8482','#6e6866','#9a9492']),h:i?0:.3,kalt:5});g3Light(b.x,b.y,z+26,'#ff9a40',1.3,240,3,'ra9');}
    else if(b.k==='grenade'){ge9('grenade',b.x,y,z,0,0,-(b.rot||0),1.05);if(T%8<4)ptPush(PA,b.x,b.y-3,z+2,'#ff2030',7,.95);}
    else if(b.k==='shell'){const w=Math.atan2(vy,vx);if(b.deb){ge9('brocken',b.x,y,z,b.n9*.09,b.n9*.05,b.n9*.12,1.25);if(df>0&&Math.random()<.6*df)rauch8(b.x+rnd(-4,4),y,z,{k:2,g:-.18,br:1,vx:vx*.4+rnd(-.5,.5),vy:rnd(-.4,.6),r:rnd(.7,1.5),dr:0,L:60,a:1,c:pick(['#4a3626','#5e4631'])});}
      else{ge9('shell',b.x,y,z,b.n9*.1,0,w,1.2);ptPush(PA,b.x-vx/v*6,b.y+vy/v*6,z,'#ff8a30',13,.55);if(df>0)rauch8(b.x-vx/v*6,y-vy/v*6,z,{r:2.6,r1:rnd(6,9),L:ri(20,34),a:.34,vx:0,vy:.1,c:'#6a6462'});}}
    else if(b.k==='stone')ge9('stone',b.x,y,z,b.rot||0,(b.rot||0)*.7,b.rot||0,1);
    else if(b.k==='spore'){ptPush(PA,b.x,b.y,z,b.c||'#5aff4a',13,.5);ptPush(PA,b.x,b.y,z,'#e8ffe0',4.5,.95);}
    else{sp9(b.x,y,z,vx,vy,0,16,1.3,b.c||'#ffe27a',.8);ptPush(PA,b.x,b.y,z,b.c||'#ffe27a',8,.5);}}
  // Gas: dichte Schwaden am Boden, Dosen als Modell
  if(typeof gasPuffs!=='undefined'){PU9.gk=(PU9.gk===undefined?1:PU9.gk)+((KC.on?.08:1)-(PU9.gk===undefined?1:PU9.gk))*(KC.on?.34:.10);/* in der Kill-Kamera dünner, sonst verdeckt das Gas den Treffer */for(const p of gasPuffs){if(p.x<x0||p.x>x1)continue;const a=gasA(p);if(a<=0)continue;const zz=p.z9===undefined?(p.z9=rnd(-20,16)):p.z9,u=p.t/p.L;pu9(p.x,GROUND-p.y+3,zz,p.r*1.06,p.o==='p'?'#8fae62':u<.35?'#b9bdac':'#9fa592',a*.30*PU9.gk,0,.30+u*.42,(p.ph*.159+u*.05)%1);}
    for(const n of gasNades){if(n.held===2||n.x<x0||n.x>x1)continue;const s=n.dead>50?Math.max(.01,1-(n.dead-50)/20):1,m=ge9('dose',n.x,Math.max(2,GROUND-n.y),n.st==='fly'?4:6,0,n.st==='fly'?0:.5,-n.rot,s*1.05);if(n.st==='smoke'&&n.em>0&&df>0&&Math.random()<.8)rauch8(n.x+4,4,8,{r:2,r1:rnd(8,12),L:ri(18,30),a:.5,vx:rnd(.2,1.3),vy:rnd(.5,1.5),br:.95,c:'#d4d8c6'});}}
  hu9(shells,x0,x1);ri9();br9(df);
  // Mündungsfeuer des Helden an der echten Laufmündung
  held9Feuer();strahl9(TR,PA);
  for(const f of FX3.pre){try{f(PN,PA,PS,TR,TG);}catch(e){console.warn('FX3.pre',e);}}
  ptsFlush(PN);ptsFlush(PA);ptsFlush(PS);trFlush(TR);trFlush(TG);pu9Ab();for(const im of[SP9.a,SP9.b]){im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;}ge9Ab();mf9Ab();g3Gibs();}
const _hf9=T3?[new T3.Vector3(),new T3.Vector3()]:null;
function held9Feuer(){const o=g3E.map.get(P);if(!o||o.used!==G3.frame&&o.used!==G3.frame-1||P.muzzle<=0||rsAct()){_aw9.mu=P.muzzle;return;}const w=P.weapon;if(w==='LASER-STRAHL'||w==='FLAMMENWERFER'||w==='TASER-GEWEHR'||w==='STEINSCHLEUDER'||w==='SPOREN-BLASROHR'){_aw9.mu=P.muzzle;return;}
  const li=WPN[w]?o.items['L:'+w]:null,it=li&&li.visible?li:w==='DOPPELPISTOLEN'&&P.alt&&o.items.gB&&o.items.gB.visible?o.items.gB:o.items.gF&&o.items.gF.visible?o.items.gF:null;if(!it){_aw9.mu=P.muzzle;return;}
  const tip=li&&li.visible?(LW3[w]?LW3[w].tip:12):o.k==='andi'?14:o.k==='gio'?3:12,[A,B]=_hf9;it.updateWorldMatrix(true,false);it.localToWorld(A.set(tip,1.3,0));it.localToWorld(B.set(tip+10,1.3,0)).sub(A).normalize();const neu=P.muzzle>_aw9.mu||P.muzzle>=3,sg=w==='PUMPGUN'||w==='SCHROTFLINTE',s=sg?30:w==='MINIGUN'?22:w==='RAKETENWERFER'||w==='GRANATWERFER'?20:17;
  mf9(A.x,A.y,A.z,B.x,B.y,B.z,s*(neu?1:.6));if(neu&&_aw9.mu<P.muzzle&&V8.df>0){for(let i=0;i<(sg?4:1);i++)rauch8(A.x,A.y,A.z,{r:2.4,r1:rnd(7,11)*(sg?1.3:1),L:ri(20,36),a:.24,vx:B.x*rnd(.6,2.4),vy:B.y*1.2+rnd(.1,.5),vz:rnd(-.2,.2),br:.92,c:'#8a8482'});if(sg)for(let i=0;i<5;i++)rauch8(A.x,A.y,A.z,{k:3,g:-.1,br:.95,vx:B.x*rnd(3,7),vy:B.y*5+rnd(-1.4,1.8),vz:rnd(-1,1),r:.5,L:ri(8,18),a:1});}
  _aw9.mu=P.muzzle;}
// Laser, Taserblitze und Peitsche in 3D (vorher aufgemalte Linien)
function lauf9(){const o=g3E.map.get(P),w=P.weapon;if(!o)return null;const li=WPN[w]?o.items['L:'+w]:null,it=li&&li.visible?li:o.items.gF&&o.items.gF.visible?o.items.gF:null;if(!it)return null;it.updateWorldMatrix(true,false);return it.localToWorld(_hf9[0].set(li&&li.visible?(LW3[w]?LW3[w].tip:12):o.k==='andi'?14:o.k==='gio'?3:12,1.3,0));}
function strahl9(TR,PA){if(rsAct())return;const df=V8.df;
  if(P.beam&&state==='PLAY'){const b=P.beam,L=b.len||330,ex=b.x+Math.cos(b.th)*L,ey=GROUND-(b.y+Math.sin(b.th)*L),A=lauf9(),ax=A?A.x:b.x,ay=A?A.y:GROUND-b.y,az=A?A.z:6,f=.82+.18*Math.sin(T*2.3);
    const ez=b.z1===undefined?4:b.z1;be9(ax,ay,az,ex,ey,ez,7.5*f,'#ff1fc0',.42);be9(ax,ay,az,ex,ey,ez,3.1,'#22e8ff',.85*f);be9(ax,ay,az,ex,ey,ez,1.15,'#ffffff',1);ptPush(PA,ax,GROUND-ay,az,'#40e8ff',13*f,.75);ptPush(PA,ex,GROUND-ey,ez+2,'#ff50d8',24*f,.6);ptPush(PA,ex,GROUND-ey,ez+3,'#ffffff',8,.9);
    if(L<326&&df>0)for(let i=0;i<Math.min(4,Math.ceil(df*1.4));i++)rauch8(ex,ey,ez+2,{k:3,g:-.12,br:.96,vx:-Math.cos(b.th)*rnd(.5,3.4)+rnd(-1,1),vy:rnd(-.6,3),vz:rnd(-.8,1.6),r:rnd(.35,.6),L:ri(9,20),a:1});g3Light(ex,GROUND-ey,ez+24,'#ff50d8',1.7,260,3,'beam');g3Light(ax,GROUND-ay,az+18,'#40e0ff',.9,170,3,'beamA');}
  for(const z of zaps){if(!z.pts)continue;const k=Math.min(1,z.t/6);for(let i=1;i<z.pts.length;i++){const a=z.pts[i-1],c=z.pts[i];blitz9(a.x,GROUND-a.y,7,c.x,GROUND-c.y,5,k);g3Light(c.x,c.y,26,'#60c8ff',1.6*k,240,3,'zap'+(i%2));}}
  if(P.whip){const w=P.whip,p=Math.min(1,w.t/5),L=190*p,f=P.face,A=lauf9(),sx=A?A.x:P.x+f*14,sy=A?A.y:GROUND-P.y+58,ex=P.x+f*(14+L),ey=GROUND-P.y+52;let a=sx,b=sy;for(let i=1;i<=9;i++){const u=i/9,x=sx+(ex-sx)*u,y=sy+(ey-sy)*u+Math.sin(u*Math.PI*(1+p))*30*(1-p*.7)*(1-u*.4),an=Math.atan2(y-b,x-a),l=Math.hypot(x-a,y-b);trPush(TR,(a+x)/2,GROUND-(b+y)/2,8,an,l+.6,1.15*(1-u*.72),i%2?'#5a1426':'#7a1c34');a=x;b=y;}}}
// Der Laser endet am Blech: Fahrzeuge und Endgegner halten den Strahl sichtbar auf (Treffer-Regeln unverändert)
{const _lh=laserHit;laserHit=function(x,y,dx,dy){const r=_lh.apply(this,arguments),b=P.beam;if(!b||!V8.an||!G3.on||rsAct())return r;try{let s=b.len||330,z=null;
  const H=(l,r2,t,u,zz)=>{let a=-1e9,c=1e9;for(const[p,d,lo,hi]of[[x,dx,l,r2],[y,dy,t,u]]){if(Math.abs(d)<1e-4){if(p<lo||p>hi)return;continue;}const q=(lo-p)/d,w=(hi-p)/d;a=Math.max(a,Math.min(q,w));c=Math.min(c,Math.max(q,w));}if(c>Math.max(a,0)&&a>0&&a<s){s=a;z=zz;}};
  for(const e of enemies){if(e.dead||(e.type!=='wasser'&&e.type!=='heli'))continue;const v=V8.wag.get(e);if(!v||!v.huelle)continue;const S=v.S,fl=e.type==='heli',m=(fl?Math.cos(v.yaw||0)<0:v.dr0>1.5)?-1:1,zz=v.grp.position.z+v.hz*S*.75;for(const c of prof8(v))H(e.x+(m>0?c[0]:-c[1])*S,e.x+(m>0?c[1]:-c[0])*S,e.y-c[2]*S*.97,fl?e.y-c[3]*S*.97:e.y,zz);}
  if(boss&&boss.on&&!boss.dead){const h=bossRay(x,y,dx,dy,s);if(h){const t=(h.x-x)*dx+(h.y-y)*dy;if(t>0&&t<s){s=t;const v=boss._v8;z=v&&v.grp?v.grp.position.z+(h.hd?8:(v.hz||40)*v.S*.75):4;}}}
  if(z!==null){b.len=s+4+5*Math.sin(T*1.7);b.z1=z;}}catch(err){fehl8(err,'Laser');}return r;};}
// Einbau: neue Zeichnung statt der alten, 2D-Reste entfallen
let SE9=0;const _s9n=()=>SE9&&V8.an&&G3.on;
{const _ds=drawSide3D;drawSide3D=function(){SE9=1;try{return _ds.apply(this,arguments);}finally{SE9=0;}};}
{const _alt=g3FxUpd;
 g3FxUpd=function(){if(!V8.an)return _alt.apply(this,arguments);if(KCF&&typeof kcCull==='function'){const C=kcCull();if(C)kcWide(fx9Bild,C.x0,C.w);else fx9Bild();}else fx9Bild();try{mega3Upd();shr3Upd();conf3Upd();}catch(e){console.error('Effekte',e);}};}
{const _po=g3PlayerOverlay;let sh=null;g3PlayerOverlay=function(){if(!V8.an)return _po.apply(this,arguments);const m=P.muzzle,b=P.beam,w=P.whip;P.muzzle=0;P.beam=P.whip=null;try{_po.apply(this,arguments);}finally{P.muzzle=m;P.beam=b;P.whip=w;}sh=shells;shells=[];};
 const _dr=drawRings;drawRings=function(){if(sh){shells=sh;sh=null;}if(_s9n())return;return _dr.apply(this,arguments);};
 const _sg=drawSparkGlow;drawSparkGlow=function(){if(_s9n())return;return _sg.apply(this,arguments);};
 const _dl=drawLights;drawLights=function(){if(_s9n())return;return _dl.apply(this,arguments);};
 const _dz=drawZaps;drawZaps=function(){if(_s9n()){for(const z of zaps)z.t--;zaps=zaps.filter(z=>z.t>0);return;}return _dz.apply(this,arguments);};
 const _dg=drawGas;drawGas=function(){if(_s9n())return;return _dg.apply(this,arguments);};}
{const _hg=g3HideGame;g3HideGame=function(){const r=_hg.apply(this,arguments);if(PU9.p)PU9.p.geometry.setDrawRange(0,0);if(SP9.a)SP9.a.count=0;if(SP9.b)SP9.b.count=0;if(HU9.a)HU9.a.count=HU9.b.count=0;for(const k in GE9.L)for(const m of GE9.L[k].a)m.visible=false;for(const L of[MF9.L,RI9.L,BR9.L])for(const m of L)m.visible=false;return r;};}
