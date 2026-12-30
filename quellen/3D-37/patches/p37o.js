// ================= Stand 3D-37 · Teil 15: STROMKETTE IN DER ECHTEN 3D-WELT =================
// Vorher: flache Pfützen, Strichkabel und alte Comicbullen. Jetzt: geflutete Wiese vor dem Rig (die Pfützen spiegeln Lichter und Figuren), Notstrom-Aggregat mit Hebelschalter und Kabeltrommel,
// Krokodilklemme am Finger, Kabel als Körper im Raum, Krampf mit Röntgenbild, verkohlte Gelenkpuppen. Regeln, Zeiten, Punkte und Belohnungen unverändert.
// Neu nur: Treffer zählen an den sichtbaren Figuren, die Bullen laufen nicht mehr ineinander, und nach dem Loslassen legt der Held erst den Hebel um (0,4 s).
const KA15={y:215,z:490,s:Math.sin(.436),c:Math.cos(.436),f:180/Math.tan(Math.PI/6),zn:6};
const _a15={x:0,z:0},_b15={x:0,y:0,d:1},_v15=T3?{a:new T3.Vector3(),b:new T3.Vector3(),c:new T3.Vector3(),x:new T3.Vector3(),y:new T3.Vector3(),z:new T3.Vector3(),m:new T3.Matrix4()}:null;
// Spielfeld-Koordinaten (640×360, feste Kamera) → Weltpunkt in Höhe h und zurück
function ebene15(x,y,h,o){const K=KA15,dx=(x-320)/K.f,dy=(180-y)/K.f,vy=-K.s+dy*K.c,vz=-K.c-dy*K.s;let t=vy<-.02?(h-K.y)/vy:1e5;t=Math.min(t,(K.zn-K.z)/vz);o=o||{};o.x=M12.X+dx*t;o.z=K.z+vz*t;return o;}
function buehne15(x,y,z,o){const K=KA15,dy=y-K.y,dz=z-K.z,d=Math.max(20,-dy*K.s-dz*K.c),u=dy*K.c-dz*K.s;o=o||{};o.x=320+(x-M12.X)/d*K.f;o.y=180-u/d*K.f;o.d=d;return o;}
const groesse15=y=>{const z=ebene15(320,y,0,_a15).z;return(y-buehne15(M12.X,88,z,_b15).y)/110;};
// ---------- Modelle ----------
const MO15={mat:null};
function teil15(F){const m=new T3.Mesh(F.build(),MO15.mat||(MO15.mat=toonMat({vc:true,side:T3.DoubleSide})));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m;}
// Aggregat: Rohrrahmen, Motor mit Kühlrippen und Seilzug, Auspuff, Generator, Tank, Schalttafel, Hebelschalter obenauf (x = vom Helden weg, z = seine rechte Seite)
function aggregat15(){const g=new T3.Group(),F=new FigGeo(),Y='#d89a18',E='#343742',S='#121318',q=[Math.PI/2,0,0],st=(a,b,r,c,n)=>stab37(F,a,b,r,c,{n:n||9});
  for(const s of[-1,1]){const x=s*14;for(const z of[-1,1]){st([x,6,z*23],[x,31,z*23],1.25,Y);st([x,31,z*23],[x,34.4,z*19.6],1.25,Y);st([x,6,z*23],[x,3,z*19.6],1.25,Y);F.add(0,gEll(1.27,1.27,1.27,8,6),Y,{p:[x,31,z*23]});F.add(0,gEll(1.27,1.27,1.27,8,6),Y,{p:[x,34.4,z*19.6]});F.add(0,gCyl(2,2.4,3,10),S,{p:[x,1.5,z*17]});}st([x,34.4,-19.6],[x,34.4,19.6],1.25,Y);st([x,3,-19.6],[x,3,19.6],1.25,Y);}
  for(const z of[-21.4,21.4]){st([-14,33,z],[14,33,z],1.15,Y);st([-14,4.4,z],[14,4.4,z],1.15,Y);}F.add(0,gBox(26,1.4,40),E,{p:[0,5.2,0]});
  F.add(0,gRBox(15,13,15,1.6),E,{p:[0,13,9]});for(let i=0;i<8;i++)F.add(0,gRBox(18.6,.8,13,.3),i%2?'#5c6270':'#4a4f5c',{p:[0,8+i*1.7,9]});F.add(0,gRBox(9,7,9,1.6),'#4a4e5a',{p:[4,22,9],r:[0,0,-.5]});
  F.add(0,gCyl(7.6,7.6,3.4,26),'#b82c26',{p:[0,14,18.8],r:q});F.add(0,gCyl(5.8,5.8,.6,26),S,{p:[0,14,20.6],r:q});for(let i=0;i<9;i++){const a=i/9*TAU;F.add(0,gBox(4.4,.7,.5),'#8a8f9a',{p:[Math.cos(a)*3.3,14+Math.sin(a)*3.3,21],r:[0,0,a]});}F.add(0,gCyl(1.6,1.6,1,12),'#c8ccd4',{p:[0,14,21.2],r:q});F.add(0,gRBox(4.2,1.5,1.6,.6),S,{p:[6.4,20.6,20.4],r:[0,0,.3]});
  F.add(0,gRBox(9,9,9,1.8),S,{p:[-8.6,20,11]});for(let i=0;i<4;i++)F.add(0,gBox(.5,6,.7),'#3a3d46',{p:[-13.2,20,8+i*2]});
  F.add(0,gRBox(7,8,15,2.4),'#6e5c4c',{p:[10,24.4,10]});for(let i=0;i<6;i++)F.add(0,gBox(.5,5.4,1),'#1e1814',{p:[13.6,24.4,4.6+i*2.2]});F.add(0,gCyl(1.5,1.5,9,12),'#4a4038',{p:[10,32,17]});F.add(0,gCyl(1.9,1.5,1.6,12),'#2a2420',{p:[10,36.6,17]});
  F.add(0,gCyl(7.8,7.8,17,28),'#8e94a2',{p:[0,13.4,-8],r:q});for(let i=0;i<7;i++)F.add(0,gTorus(7.85,.32,5,28),'#5a6070',{p:[0,13.4,-14.4+i*2.1]});F.add(0,gCyl(6.4,7.8,3,28),'#6a707c',{p:[0,13.4,-18],r:q});
  F.add(0,gRBox(25,8.2,30,3.2),'#b82c26',{p:[0,30.6,-4]});F.add(0,gRBox(25.6,1.1,30.6,.5),'#6e1814',{p:[0,28.4,-4]});F.add(0,gCyl(2.7,2.9,1.7,18),S,{p:[7,35.4,-13]});F.add(0,gCyl(1.9,1.9,.5,14),'#e8e4d8',{p:[7,35,-4]});
  // Schalttafel: drei blaue und eine rote Steckdose, Spannungsmesser, Lampen, Warnzeichen
  const R=[0,0,-Math.PI/2];F.add(0,gRBox(2.6,17,27,1),S,{p:[14.6,17,-7]});for(let i=0;i<3;i++){const z=-16+i*6.6;F.add(0,gCyl(2.7,3.1,2.6,16),'#1f56b8',{p:[16.6,12.8,z],r:R});F.add(0,gCyl(2.1,2.1,.4,16),'#0c1a30',{p:[18,12.8,z],r:R});F.add(0,gRBox(.8,5.4,5.4,.4),'#3474dc',{p:[18.4,16.2,z],r:[0,0,-.9]});}
  F.add(0,gCyl(3.1,3.5,2.8,18),'#c42420',{p:[16.6,12.8,3.6],r:R});F.add(0,gCyl(2.4,2.4,.4,16),'#2c0a08',{p:[18.2,12.8,3.6],r:R});F.add(0,gCyl(3.3,3.3,1,22),'#8a8f9a',{p:[16,21.4,-15],r:R});F.add(0,gCyl(2.8,2.8,.3,22),'#f2eedf',{p:[16.6,21.4,-15],r:R,e:.35});F.add(0,gBox(.3,3.2,.35),'#d01818',{p:[16.9,22.2,-14.3],r:[.6,0,0]});
  for(const[z,c]of[[-9,'#30ff70'],[-6.4,'#ffb020'],[-3.8,'#ff3020']])F.add(0,gEll(.9,.9,.9,8,6),c,{p:[16.1,22.6,z],e:1.7});{const G=profil37([[-2.6,-2],[2.6,-2],[0,2.6]],.4,.15);G.rotateY(Math.PI/2);F.add(0,G,'#ffd21a',{p:[16.3,21,2.6],e:.35});const Z=profil37([[.2,1.4],[-.9,-.2],[-.1,-.2],[-.5,-1.5],[.8,.3],[0,.3],[.5,1.4]],.3,.05);Z.rotateY(Math.PI/2);F.add(0,Z,S,{p:[16.7,20.7,2.6]});}
  // Kasten des Hebelschalters mit Kupferkontakten
  F.add(0,gRBox(12,6.4,12.6,1.2),'#7c8290',{p:[-12,37.4,1.5]});F.add(0,gRBox(12.4,1.2,13,.4),S,{p:[-12,34.8,1.5]});for(let i=0;i<4;i++)F.add(0,gBox(.5,5,1.5),i%2?S:'#ffd21a',{p:[-5.9,37.4,-2.6+i*2.8],r:[.5,0,0]});for(const s of[-1,1]){F.add(0,gBox(3.4,4.4,.7),'#c87a34',{p:[-12,42,1.5+s*3.6],g:.8});F.add(0,gBox(2.4,3.2,.6),'#c87a34',{p:[-17,41.4,1.5+s*3.6],r:[0,0,.5],g:.8});F.add(0,gCyl(1.1,1.1,1.6,10),'#d8dce4',{p:[-12,42,1.5+s*3.6],r:q,g:.8});}
  g.add(teil15(F));
  const L=new T3.Group();L.position.set(-12,42,1.5);g.add(L);const H=new FigGeo();for(const s of[-1,1])H.add(0,gRBox(14,1.7,.8,.3),'#d08a40',{p:[6,0,s*2.5],g:.9});H.add(0,gRBox(2,1.5,6.4,.4),'#2a2c34',{p:[8,0,0]});H.add(0,gCyl(.8,.8,11.4,10),'#c8ccd4',{p:[13.5,0,0],r:q});H.add(0,gCyl(1.55,1.55,10,14),'#d8182a',{p:[13.5,0,0],r:q,e:.12});for(const s of[-1,1])H.add(0,gEll(2,2,1.2,12,8),'#8a0f1c',{p:[13.5,0,s*5.2]});L.add(teil15(H));g.userData.hebel=L;return g;}
function trommel15(){const g=new T3.Group(),F=new FigGeo(),K='#2c2f39',q=[Math.PI/2,0,0],st=(a,b,r,c)=>stab37(F,a,b,r,c||K,{n:8});
  for(const s of[-1,1]){const z=s*11;st([-11,1.2,z],[0,16,z],1.05);st([11,1.2,z],[0,16,z],1.05);st([-12.4,1.2,z],[12.4,1.2,z],1.05);F.add(0,gCyl(2.2,2.2,1.8,14),'#8a909c',{p:[0,16,z],r:q});st([0,16,z],[0,31,s*8],.95);}st([-11,1.2,-11],[-11,1.2,11],1.05);st([11,1.2,-11],[11,1.2,11],1.05);st([0,31,-8],[0,31,8],1.5,'#15161b');g.add(teil15(F));
  const d=new T3.Group();d.position.y=16;g.add(d);const R=new FigGeo();for(const s of[-1,1]){const z=s*8.4;R.add(0,gCyl(13,13,1.3,34),'#1a1c24',{p:[0,0,z],r:q});R.add(0,gTorus(13,.85,6,34),'#e0287a',{p:[0,0,z]});for(let i=0;i<5;i++){const a=i/5*TAU;R.add(0,gCyl(2.5,2.5,1.5,14),'#050507',{p:[Math.cos(a)*7.8,Math.sin(a)*7.8,z],r:q});R.add(0,gBox(3.4,.8,1.6),i%2?'#00c8e0':'#ffd21a',{p:[Math.cos(a+.63)*10.6,Math.sin(a+.63)*10.6,z],r:[0,0,a+.63]});}R.add(0,gCyl(3,3,2,16),'#9aa0ac',{p:[0,0,z],r:q});}
  R.add(0,gCyl(8.4,8.4,15.4,26),'#8a3606',{r:q});for(let i=0;i<9;i++)R.add(0,gTorus(8.9,1.0,6,28),i%3===1?'#ff8420':'#f26408',{p:[0,0,-6.8+i*1.7]});stab37(R,[0,0,12.4],[8.4,0,12.4],.8,'#c8ccd4',{n:8});R.add(0,gCyl(1.3,1.3,5,12),'#d8182a',{p:[8.4,0,15],r:q});R.add(0,gCyl(1,1,27,10),'#8a909c',{r:q});d.add(teil15(R));g.userData.rad=d;return g;}
// Krokodilklemme: zwei Kiefer am Gelenk, x = Biss-Richtung
function klemme15(){const g=new T3.Group(),mk=s=>{const F=new FigGeo(),P=[[-8,.9],[-2,2.6],[3,2.9],[8.6,1.5],[9.4,-.5],[8.3,.35],[7.1,-.45],[6,.35],[4.8,-.45],[3.6,.35],[2.4,-.45],[1.2,.35],[-1,.1],[-8,.1]].map(p=>[p[0],p[1]*s]);F.add(0,profil37(s>0?P:P.slice().reverse(),3.6,.35),'#aeb6c2',{g:.8});F.add(0,gRBox(10.5,2.9,5,1.2),s>0?'#e01828':'#b01020',{p:[-8,2.0*s,0],r:[0,0,-.14*s]});for(let i=0;i<4;i++)F.add(0,gBox(.7,.6,5.3),'#7a0a14',{p:[-11+i*1.9,(3.5-.10*i)*s,0]});F.add(0,gCyl(1.2,1.2,4.8,12),'#d8b04a',{p:[-1.4,1.0*s,0],r:[Math.PI/2,0,0],g:.8});return teil15(F);};const o=mk(1),u=mk(-1);g.add(o,u);g.userData={o,u};return g;}
function richt15(g,dx,dy,dz){const V=_v15;V.x.set(dx,dy,dz).normalize();V.z.crossVectors(V.x,V.y.set(0,1,0));if(V.z.lengthSq()<1e-5)V.z.set(0,0,1);V.z.normalize();V.y.crossVectors(V.z,V.x);g.quaternion.setFromRotationMatrix(V.m.makeBasis(V.x,V.y,V.z));}
const maul15=(g,a)=>{g.userData.o.rotation.z=a;g.userData.u.rotation.z=-a;};
// ---------- Röntgenbild: Skelett hängt an denselben Knochen wie die Figur ----------
const XR15={g:{},m:null};
function xrMat15(){return XR15.m||(XR15.m=new T3.ShaderMaterial({transparent:true,depthWrite:false,vertexColors:true,uniforms:{uK:{value:1.25}},vertexShader:`varying vec3 vN,vC;
#include <common>
#include <skinning_pars_vertex>
void main(){vC=color;
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
vN=normalize(transformedNormal);
#include <begin_vertex>
#include <skinning_vertex>
#include <project_vertex>
vec4 q=projectionMatrix*(mvPosition+vec4(0.0,0.0,24.0,0.0));gl_Position.z=q.z/q.w*gl_Position.w;}`,fragmentShader:'varying vec3 vN,vC;uniform float uK;void main(){float f=clamp(vN.z,0.0,1.0);gl_FragColor=vec4(vC*(.22+.95*f)*uK,1.0);}'}));}
function knochen15(o){const n=o.c32.n,G=o.c32.G;if(XR15.g[n])return XR15.g[n];const F=new FigGeo(),m=new T3.Matrix4(),p=new T3.Vector3(),J=[],qh=[];for(let i=0;i<44;i++){m.copy(G.inv[i]).invert();p.setFromMatrixPosition(m);J.push([p.x,p.y,p.z]);if(i===11||i===14)qh[i]=new T3.Vector3(1,0,0).transformDirection(m);}
  const c='#c4efff',V=new T3.Vector3(),Y=new T3.Vector3(0,1,0),Q=new T3.Quaternion(),ad=(A,x,y,z)=>[A[0]+x,A[1]+y,A[2]+z],st=(b,A,B,r)=>{V.set(B[0]-A[0],B[1]-A[1],B[2]-A[2]);const l=V.length();if(l<.05)return;Q.setFromUnitVectors(Y,V.normalize());const g=gCyl(r,r,l,7);g.applyQuaternion(Q);g.translate((A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2);F.add(b,g,c);},ku=(b,P,a,d,e,r)=>F.add(b,gEll(a,d===undefined?a:d,e===undefined?a:e,9,7),c,{p:P,r:r||[0,0,0]});
  const k=(J[2][1]-J[1][1])/25.2,h0=J[1][1],Yk=y=>h0+(y-43.3)*k;
  for(const s of[-1,1])ku(1,[-4.6*k,Yk(60),s*5*k],.5*k,3.3*k,2.3*k,[s*.25,s*.35,.1]);
  for(let i=0;i<15;i++){const u=i/14,y=h0+(J[2][1]-h0+1.5)*u,x=(-1.9-.9*Math.sin(u*Math.PI*1.7+.4))*k*(1-u*.25),b=u<.34?18:u<.92?1:2;ku(b,[x,y,0],1.15*k,.66*k,1.3*k);st(b,[x,y,0],[x-2*k,y-.9*k,0],.32*k);}
  const rx=[4.6,5.4,5.9,6.1,6.0,5.7,5.1,4.3,3.2],rz=[6.2,7.1,7.6,7.7,7.5,7.0,6.2,5.0,3.6],t=-.26;let oben=null,unten=null;for(let i=0;i<9;i++){const y=Yk(51.4+i*1.72),cx=.4*k;F.add(1,gTorus(1,.082,5,26),c,{p:[cx,y,0],r:[Math.PI/2,t,0],s:[rx[i]*k,rz[i]*k,5.4*k]});const f=[cx+rx[i]*k*Math.cos(t),y+rx[i]*k*Math.sin(t),0];if(i===2)unten=f;if(i===8)oben=f;}st(1,unten,oben,.95*k);
  for(const[s,a,b,d]of[[1,3,9,19],[-1,6,12,20]]){st(d,[oben[0],oben[1]+.8*k,s*.8*k],ad(J[b],.2,.6*k,0),.48*k);
    ku(17,[-.7*k,h0+2.3*k,s*3.4*k],1.2*k,3.2*k,2.9*k,[s*.3,s*.55,0]);st(17,[1.4*k,h0-2*k,s*3*k],[2.2*k,h0-2.5*k,0],.55*k);
    // Bein
    const H=J[a],Kn=J[a+1],A=J[a+2],Z=J[a===3?40:41];ku(a,ad(H,0,0,s*.4*k),1.5*k);st(a,ad(H,0,-1.4*k,s*1.5*k),ad(Kn,0,1*k,0),.95*k);ku(a,ad(Kn,0,1.1*k,.9*k),1.2*k);ku(a,ad(Kn,0,1.1*k,-.9*k),1.2*k);ku(a+1,ad(Kn,2.5*k,.6*k,0),.6*k,1.25*k,1.05*k);ku(a+1,ad(Kn,.1*k,-1*k,0),1.3*k,.8*k,1.7*k);st(a+1,ad(Kn,.3*k,-1*k,-s*.3*k),ad(A,.1*k,.6*k,-s*.2*k),.8*k);st(a+1,ad(Kn,-1*k,-2.2*k,s*1.4*k),ad(A,-.3*k,.3*k,s*1.2*k),.42*k);ku(a+1,A,1.15*k);
    ku(a+2,ad(A,-2*k,-2.4*k,0),1.9*k,1.1*k,1.1*k);for(let j=0;j<4;j++){const w=(j-1.5);st(a+2,ad(A,.6*k,-1.2*k,w*.6*k),ad(Z,0,-.4*k,w*1.05*k),.36*k);st(a===3?40:41,ad(Z,0,-.4*k,w*1.05*k),ad(Z,3*k,-1*k,w*1.15*k),.34*k);}
    // Arm und Hand
    const S=J[b],E=J[b+1],W=J[b+2],f1=J[b===9?21:24],f2=J[b===9?22:25],th=J[b===9?23:26],ax=qh[b+2];ku(b,S,1.45*k);st(b,S,E,.86*k);ku(b+1,E,1.2*k,1*k,1.3*k);st(b+1,ad(E,.6*k,-.4*k,0),ad(W,.6*k,.3*k,0),.52*k);st(b+1,ad(E,-.6*k,-.2*k,0),ad(W,-.5*k,.2*k,0),.5*k);ku(b+2,W,1.2*k,.9*k,.9*k);
    const D=new T3.Vector3(f1[0]-W[0],f1[1]-W[1],f1[2]-W[2]).normalize(),v=(P,o,l)=>[P[0]+ax.x*o*k+D.x*l*k,P[1]+ax.y*o*k+D.y*l*k,P[2]+ax.z*o*k+D.z*l*k],bf=b===9?21:24;for(let j=0;j<4;j++){const w=[-1.5,-.5,.5,1.45][j];st(b+2,v(W,w*.55,.4),v(f1,w,0),.34*k);st(bf,v(f1,w,0),v(f2,w*1.05,.6),.31*k);st(bf+1,v(f2,w*1.05,.6),v(f2,w*1.1,3.4-Math.abs(w)*.4),.27*k);}st(b+2,v(W,.9,.3),th,.36*k);st(b===9?23:26,th,v(th,1.1,2.6),.32*k);}
  ku(17,[-2.4*k,h0+1.4*k,0],1.3*k,2.2*k,1.7*k);
  // Schädel: Augenhöhlen und Nase sind Flächen nach vorn, von hinten unsichtbar
  const H=J[2],r=(J[28][1]-H[1])/6.4,P=(x,y,z)=>[H[0]+x*r,H[1]+y*r,(z||0)*r],dk='#01050a',fl=(b,a,d,x,y,z,ry)=>{const g=new T3.CircleGeometry(1,16);g.scale(a*r,d*r,1);F.add(b,g,dk,{p:P(x,y,z),r:[0,Math.PI/2-(ry||0),0]});};
  for(const s of[-1,1]){st(27,P(.4,5,s*2.9),P(1,2.1,s*2.6),.6*r);st(27,P(1,2.1,s*2.6),P(4.6,1.1,s*.9),.62*r);}ku(27,P(4.7,1.2),1.2*r,.85*r,1.6*r);ku(27,P(4.6,2.1),1.0*r,.6*r,1.7*r);
  F.add(2,gEll(4.9*r,4.5*r,3.9*r,16,12),c,{p:P(.2,8.3)});ku(2,P(4,7.8),1.3*r,1.1*r,3.0*r);ku(2,P(3.3,4.9),2.3*r,2.4*r,2.3*r);for(const s of[-1,1])ku(2,P(3.7,5,s*2.4),1.4*r,.8*r,1.0*r);ku(2,P(4.2,3.4),1.6*r,1.0*r,1.8*r);
  for(const s of[-1,1])fl(2,1.25,1.2,5.55,6.5,s*1.55,s*.2);fl(2,.55,.95,5.95,4.7,0);fl(2,.16,1.7,6.0,2.75,0);{const g=new T3.PlaneGeometry(3.0*r,.28*r);F.add(2,g,dk,{p:P(6,2.62),r:[0,Math.PI/2,0]});for(const z of[-1.2,-.6,0,.6,1.2]){const h=new T3.PlaneGeometry(.12*r,1.7*r);F.add(2,h,dk,{p:P(6.02,2.7,z),r:[0,Math.PI/2,0]});}}
  return XR15.g[n]=F.build();}
function roentgen15(o,k){let s=o&&o.xr15;if(!(k>0)){if(s)s.visible=false;return false;}if(!o||!o.c32||o.c32.rigid||o.c32.G.inv.length<44)return false;if(!s){s=o.xr15=new T3.SkinnedMesh(knochen15(o),xrMat15());s.bind(o.mesh.skeleton,new T3.Matrix4());s.frustumCulled=false;s.renderOrder=7;o.grp.add(s);}s.visible=true;fig3Flash(o,0);fig3Tint(o,.94,[.004,.010,.030]);return true;}
{const _f=g3FigFree;g3FigFree=function(e,o){if(o&&o.xr15)o.xr15.visible=false;return _f.apply(this,arguments);};}
// Krampf unter Strom: durchgebogen auf Zehenspitzen, Kopf im Nacken, Arme weit weg, alles zittert (t = Schritte seit dem ersten Schlag)
function krampf15(F,K,t,s){const k=ss37(t/5),w=(K.uhr||0)*44+s*7,z=(a,b)=>Math.sin(w*a+b);F[1]+=(.055+.02*z(1,0))*k;F[22]+=.72*k;F[24]+=.72*k;F[17]+=.07*k;F[20]-=.07*k;F[15]+=.045*z(.9,1)*k;F[18]+=.045*z(1.1,2)*k;
  rumpf37(F,(-.24+.07*z(1.3,.5))*k,.16*z(.7,1)*k,.12*z(.9,2)*k,.4);kopf37(F,(-.44+.12*z(1.7,0))*k,.2*z(1.1,3)*k,.15*z(.8,1)*k);const a=.10*z(1.2,0),b=.12*z(1,2);arm37(F,1,[-.12+a,.34+b,.94],[.16+b,.86+a,.44],[.25+a,.92,.25],[.2,.1,-1],k);arm37(F,-1,[-.12-b,.24+a,.95],[.24-a,.80,.52-b],[.28,.90,.3-b],[.2,.1,-1],k);m35Norm(F);K.gH=.06;K.gR=K.gL=.06;}
// ---------- Wasser: neun Pfützen, die ineinanderlaufen; spiegelt Himmel, Laser, Rig und Figuren, Ringe um die Füße, Strom als Adern ----------
function wasser15(){const M=M12;if(M.wa15)return M.wa15;const U=gr22Uniforms(),v4=n=>{const a=[];for(let i=0;i<n;i++)a.push(new T3.Vector4(0,0,1,1));return a;};
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uP:{value:v4(9)},uE:{value:new Float32Array(9)},uC:{value:v4(14)},uCn:{value:0},uT:{value:0},uB:{value:0},uR:{value:new T3.Vector4(0,95,-26,120)},uF1:{value:new T3.Color('#ff2f7a')},uF2:{value:new T3.Color('#00c8ff')},uSp:{value:0},uSpT:{value:null},uTM:{value:new T3.Matrix4()},uLp:{value:[0,1,2].map(()=>new T3.Vector3())},uLc:{value:[0,1,2].map(()=>new T3.Color(0))},uGL:U.uGL,uGLc:U.uGLc,uGSky:U.uGSky},vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.0);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`
varying vec3 w;uniform vec4 uP[9];uniform float uE[9];uniform vec4 uC[14];uniform int uCn;uniform float uT,uB,uSp;uniform vec4 uR;uniform vec3 uF1,uF2;uniform vec4 uGL[6];uniform vec3 uGLc[6];uniform vec3 uGSky;uniform sampler2D uSpT;uniform mat4 uTM;uniform vec3 uLp[3];uniform vec3 uLc[3];
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h1(i),h1(i+vec2(1.0,0.0)),f.x),mix(h1(i+vec2(0.0,1.0)),h1(i+vec2(1.0,1.0)),f.x),f.y);}
void main(){vec2 q=w.xz;float n=n1(q*.036)*.52+n1(q*.085+4.1)*.30+n1(q*.24+9.3)*.18,m=0.0,en=0.0;
 for(int i=0;i<9;i++){vec2 d=(q-uP[i].xy)/uP[i].zw;float g=exp(-dot(d,d)*1.15);m+=g;en=max(en,uE[i]*min(1.0,g*2.2));}
 m=m*.92+(n-.5)*1.05;float na=smoothstep(.06,.31,m),wa=smoothstep(.325,.365,m);if(na<.02)discard;float tief=smoothstep(.34,.80,m);
 vec2 e=vec2(1.3,0.0),p1=q*.15+uT*vec2(.50,.32),p2=q*.21-uT*vec2(.33,.46);vec2 g=vec2(n1(p1)-n1(p1+e.xy)+n1(p2)-n1(p2+e.xy),n1(p1)-n1(p1+e.yx)+n1(p2)-n1(p2+e.yx))*.0125;
 for(int i=0;i<14;i++){if(i>=uCn)break;vec2 d=q-uC[i].xy;float l=length(d)+.01;g+=d/l*exp(-l*.060)*cos(l*.62-uT*6.0)*(.024+.05*uC[i].w)*step(3.0,l);}
 g*=mix(.45,1.0,tief)*wa;vec3 N=normalize(vec3(-g.x,1.0,-g.y)),V=normalize(cameraPosition-w),R=reflect(-V,N);R.y=abs(R.y);float c=max(dot(N,V),0.0),F=mix(.46,1.0,pow(1.0-c,2.4));
 // Himmel, Waldkante, Laser, Lichterkette
 vec3 hi=mix(uGSky,vec3(dot(uGSky,vec3(.3,.5,.2)))*vec3(.80,.90,1.35),.45),env=mix(hi*2.9,hi*1.05,smoothstep(0.0,.62,R.y));
 if(R.z<-.03){float t=(-330.0-w.z)/R.z;vec2 h=w.xy+R.xy*t;float wk=118.0+84.0*n1(vec2(h.x*.017,3.0))+34.0*n1(vec2(h.x*.085,9.0));env=mix(env,hi*vec3(.13,.24,.26)+vec3(.004,.010,.008),smoothstep(wk+9.0,wk-9.0,h.y)*.9);
  for(int i=0;i<6;i++){vec4 L=uGL[i];vec2 dv=vec2(sin(L.y),cos(L.y));float d=abs((h.x-L.x)*dv.y-h.y*dv.x),wd=4.5+t*.006;env+=uGLc[i]*L.z*.8*exp(-d*d/(wd*wd))*step(0.0,h.y);}
  t=(-72.0-w.z)/R.z;h=w.xy+R.xy*t;float bu=fract(h.x/17.0)-.5,by=h.y-126.0-10.0*cos(h.x*.0242);env+=vec3(1.0,.72,.36)*exp(-(bu*bu*289.0+by*by)/11.0)*2.2;
  if(uSp<.5){// ohne Spiegelbild (niedrige Stufe): Rig und Figuren als einfache Umrisse
   t=(uR.z-w.z)/R.z;h=w.xy+R.xy*t;float rx=smoothstep(uR.y+5.0,uR.y-3.0,abs(h.x-uR.x))*smoothstep(uR.w+5.0,uR.w-3.0,h.y);vec2 z=fract(vec2((h.x-uR.x)/31.0,h.y/30.0))-.5;float ko=smoothstep(.42,.38,length(z));vec3 rk=mix(vec3(.05,.045,.07),vec3(.12,.11,.15),ko*smoothstep(.12,.2,length(z)));
   float le=exp(-pow((h.y-uR.w+8.0)/6.0,2.0))+.5*exp(-pow((h.y-4.0)/7.0,2.0));rk+=mix(uF1,uF2,smoothstep(-.5,.5,(h.x-uR.x)/uR.y))*le*(.35+1.1*uB);env=mix(env,rk,rx);
   for(int i=0;i<14;i++){if(i>=uCn)break;vec4 C=uC[i];float tt=(C.y-w.z)/R.z;if(tt<0.0)continue;vec2 p=vec2(w.x+R.x*tt-C.x,(w.y+R.y*tt)/C.z);if(p.y>88.0||abs(p.x)>24.0)continue;p.x/=C.z;
    float b=p.y<43.0?smoothstep(6.4,3.4,abs(abs(p.x)-mix(6.5,4.2,p.y/43.0))):p.y<68.0?smoothstep(13.0,9.0,abs(p.x)-(p.y-55.0)*.05):smoothstep(6.2,4.0,length(vec2(p.x,(p.y-75.0)*.80)));
    vec3 k=p.y>69.0?(p.y<78.0?vec3(.34,.21,.16):vec3(.05,.055,.09)):p.y>54.0&&p.y<58.0?vec3(.26,.30,.32):vec3(.045,.058,.11);env=mix(env,k+vec3(.25,.85,1.1)*C.w,b*.85);}}}
 if(uSp>.5){vec4 s=uTM*vec4(w.x,.75,w.z,1.0);vec2 uv=s.xy/s.w+vec2(g.x*.42,g.y*.75);vec4 r=texture2D(uSpT,uv)*.36+texture2D(uSpT,uv+vec2(.0012,.0050))*.20+texture2D(uSpT,uv-vec2(.0012,.0050))*.20+texture2D(uSpT,uv+vec2(-.0010,.0115))*.12+texture2D(uSpT,uv-vec2(-.0010,.0115))*.12;env=env*(1.0-r.a)+min(r.rgb,vec3(2.0))*1.55;}
 // Lampen glitzern auf den Wellen
 for(int i=0;i<3;i++){vec3 L=normalize(uLp[i]-w);float s=max(dot(R,L),0.0);env+=uLc[i]*(pow(s,3600.0)*4.0+pow(s,46.0)*.045);}
 vec3 col=mix(mix(vec3(.050,.036,.026),vec3(.014,.014,.020),tief),env,F*mix(.72,1.0,tief));float kante=exp(-pow((m-.352)/.016,2.0));col+=env*.30*kante;
 if(en>.01){vec2 v=q*.052;float r1=abs(n1(v+vec2(uT*.8,-uT*.6))+n1(v*2.1-vec2(uT*1.1,uT*.4))*.5-.75),r2=abs(n1(v*1.4+vec2(-uT*1.0,uT*.9)+7.0)+n1(v*2.9+uT*.7)*.5-.75);float ad=exp(-r1*r1*2600.0)+.7*exp(-r2*r2*2600.0);col+=vec3(.08,.40,.62)*en*(.10+.18*n)+vec3(.42,.95,1.15)*ad*en*1.25;}
 // Rand: nasser Schlamm dunkelt die Wiese ab und glänzt leicht
 vec3 sl=vec3(.016,.010,.006)+env*.10*F*(.5+n);gl_FragColor=vec4(mix(sl,col,wa),mix(na*.62,.985,wa));}`});
  const me=new T3.Mesh(new T3.PlaneGeometry(1180,420),m);me.rotation.x=-Math.PI/2;me.position.set(0,.75,200);me.renderOrder=1;me.frustumCulled=false;M.grp.add(me);return M.wa15=me;}
// Echte Spiegelung: das Geschehen (Figuren, Rig, Fahrzeug, Blitze) ein zweites Mal von unter der Wasserfläche, in halber Auflösung; Wald und Himmel rechnet die Wasserfläche selbst
const SP15={rt:null,cam:null,w:0,h:0,c:T3?new T3.Color():null};
function spiegel15(){const M=M12,R=G3.R,C=G3.cam,S=G3.scene,U=M.wa15.material.uniforms,q=G3.q;if(q==='niedrig'||q==='test'||!PP.ok||!PP.rt){U.uSp.value=0;return;}
  const k=q==='hoch'?.5:.38,w=Math.round(PP.W*k),h=Math.round(PP.H*k),ty=PP.rt.texture.type;if(!SP15.rt||SP15.w!==w||SP15.h!==h||SP15.ty!==ty){if(SP15.rt)SP15.rt.dispose();SP15.rt=new T3.WebGLRenderTarget(w,h,{type:ty,minFilter:T3.LinearFilter,magFilter:T3.LinearFilter,depthBuffer:true,stencilBuffer:false});SP15.w=w;SP15.h=h;SP15.ty=ty;}
  const c=SP15.cam||(SP15.cam=new T3.PerspectiveCamera()),V=_v15,y=.75;c.position.set(C.position.x,2*y-C.position.y,C.position.z);V.a.set(0,0,-1).applyQuaternion(C.quaternion);V.a.y*=-1;V.b.set(0,1,0).applyQuaternion(C.quaternion);V.b.y*=-1;c.up.copy(V.b);c.lookAt(V.a.add(c.position));
  c.projectionMatrix.copy(C.projectionMatrix);c.projectionMatrix.elements[8]*=-1;c.projectionMatrixInverse.copy(c.projectionMatrix).invert();c.updateMatrixWorld(true);U.uTM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
  const weg=[];for(const o of S.children)if(o.visible&&(o===g3World.grp||o.isPoints)){o.visible=false;weg.push(o);}M.wa15.visible=false;const sm=R.shadowMap,au=sm.autoUpdate,ne=sm.needsUpdate,rt=R.getRenderTarget(),ca=R.getClearAlpha();R.getClearColor(SP15.c);sm.autoUpdate=false;sm.needsUpdate=false;c.layers.mask=3;
  try{R.setClearColor(0,0);R.setRenderTarget(SP15.rt);R.render(S,c);}finally{R.setRenderTarget(rt);R.setClearColor(SP15.c,ca);sm.autoUpdate=au;sm.needsUpdate=ne;for(const o of weg)o.visible=true;M.wa15.visible=true;}
  U.uSpT.value=SP15.rt.texture;U.uSp.value=1;}
{const _g=g3Render;g3Render=function(){const M=M12;if(M.art==='strom'&&M.zeich&&M.wa15&&M.wa15.visible&&KCF.k>.5)try{spiegel15();}catch(err){if(!M.spF){M.spF=1;console.warn('Spiegel',err);}M.wa15.visible=true;M.wa15.material.uniforms.uSp.value=0;}return _g.apply(this,arguments);};}
// Pfützen im Boden: farbige Gegenlichter glänzen breit statt als grelle Kleckse
{const _g=ground22;ground22=function(){const m=_g.apply(this,arguments),f=m.onBeforeCompile;m.onBeforeCompile=function(sh){f.apply(this,arguments);sh.fragmentShader=sh.fragmentShader.replace(',.07,gPud)+',',.19,gPud)+').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular/=1.0+2.4*max(reflectedLight.directSpecular.r,max(reflectedLight.directSpecular.g,reflectedLight.directSpecular.b));').replace('env+=uGLc[i]*L.z*exp(-d*d/(w*w))*step(0.0,h.y)*(1.25-rgh*.75);','env+=uGLc[i]*L.z*exp(-d*d/(w*w*.4))*step(0.0,h.y)*(.70-rgh*.42);');};return m;};}
// ---------- Kabel: Schlauch entlang geglätteter Punkte, helle Stromfront läuft hindurch ----------
const KB15={N:300,M:7,me:null,u:null,P:[],S:[],R:0};
function kabelInit15(){const N=KB15.N,M=KB15.M,g=new T3.BufferGeometry(),n=N*M,I=[];for(const[k,s]of[['position',3],['normal',3],['aS',1]])g.setAttribute(k,new T3.BufferAttribute(new Float32Array(n*s),s).setUsage(T3.DynamicDrawUsage));for(let i=0;i<N-1;i++)for(let j=0;j<M;j++){const a=i*M+j,b=i*M+(j+1)%M;I.push(a,a+M,b,b,a+M,b+M);}g.setIndex(I);
  const m=new T3.MeshStandardMaterial({color:'#f25c06',roughness:.46,metalness:0,emissive:'#3a1000',emissiveIntensity:.5}),U=KB15.u={uF:{value:-1e4},uA:{value:0},uT:{value:0}};m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='attribute float aS;varying float vS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS=aS;');s.fragmentShader='varying float vS;uniform float uF,uA,uT;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float d=uF-vS,g=exp(-d*d/900.0)*2.6+step(0.0,d)*(.14+1.3*pow(.5+.5*sin(vS*.10-uT*30.0),10.0));totalEmissiveRadiance+=vec3(.22,.80,1.0)*g*uA;}');};m.customProgramCacheKey=()=>'kabel15';
  const me=KB15.me=new T3.Mesh(g,m);me.frustumCulled=false;me.castShadow=true;me.receiveShadow=true;M12.grp.add(me);}
// P = Knoten [x,y,z,c?]; c = Bulle, an dessen Knöchel das Kabel hängt (bekommt seine Lauflänge)
function schlauch15(P,r){if(!KB15.me)kabelInit15();const N=KB15.N,Mj=KB15.M,g=KB15.me.geometry,A=g.attributes.position.array,B=g.attributes.normal.array,S=g.attributes.aS.array,n=P.length;let L=0;for(let i=1;i<n;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]);const st=Math.max(4.2,L*1.12/(N-6));
  let k=0,s=0,ax=0,ay=0,az=0;const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t),Q=KB15.Q||(KB15.Q=new Float32Array(N*4));
  for(let i=0;i<n-1&&k<N;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n-1,i+2)],l=Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]),m=Math.max(1,Math.round(l/st));for(let j=0;j<(i===n-2?m+1:m)&&k<N;j++){const t=j/m,x=cr(a[0],b[0],c[0],d[0],t),y=Math.max(r,cr(a[1],b[1],c[1],d[1],t)),z=cr(a[2],b[2],c[2],d[2],t);if(k)s+=Math.hypot(x-ax,y-ay,z-az);if(j===0&&b[3])b[3].sK=s;Q[k*4]=ax=x;Q[k*4+1]=ay=y;Q[k*4+2]=az=z;Q[k*4+3]=s;k++;}}
  if(P[n-1][3])P[n-1][3].sK=s;
  for(let i=0;i<k;i++){const a=Math.max(0,i-1)*4,b=Math.min(k-1,i+1)*4;let tx=Q[b]-Q[a],ty=Q[b+1]-Q[a+1],tz=Q[b+2]-Q[a+2];const l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;let sx=-tz,sz=tx;const sl=Math.hypot(sx,sz)||1;sx/=sl;sz/=sl;const ux=-sz*ty,uy=sz*tx-sx*tz,uz=sx*ty;for(let j=0;j<Mj;j++){const f=j/Mj*TAU,c=Math.cos(f),d=Math.sin(f),e=(i*Mj+j)*3,nx=sx*c+ux*d,ny=uy*d,nz=sz*c+uz*d;A[e]=Q[i*4]+nx*r;A[e+1]=Q[i*4+1]+ny*r;A[e+2]=Q[i*4+2]+nz*r;B[e]=nx;B[e+1]=ny;B[e+2]=nz;S[i*Mj+j]=Q[i*4+3];}}
  g.setDrawRange(0,Math.max(0,(k-1)*Mj*6));for(const q of['position','normal','aS'])g.attributes[q].needsUpdate=true;KB15.R=k;KB15.L=s;}
// ---------- Neue Runde: Figuren auf dem Feld verteilen (keiner steht im anderen) ----------
function weg15T(){const M=M12;if(M.tf15)for(const f of M.tf15.values()){if(f.o.xr15)f.o.xr15.visible=false;fig12Weg(f.o,f.w);}M.tf15=new Map();}
const blick15=(x,z)=>Math.atan2(-(520-z),M12.X-150-x);
function neu15(e){const M=M12,X=M.X;enemies=[];decals=[];gibs=[];parts=[];blood=[];M.paar.clear();weg15T();M.vor=0;M.heb=0;M.eh=8;M.zs=0;
  if(!M.pf15){M.pf15=1;for(const p of e.puddles){p.y=190+(p.y-170)/160*130;const w=ebene15(p.x,p.y,0,{}),s=KA15.f/buehne15(w.x,0,w.z,_b15).d;p.wx=w.x;p.wz=w.z;p.a=Math.max(46,p.rx*1.5/s);p.b=p.a*.60;p.e=0;}}for(const p of e.puddles)p.e=0;
  const L=e.cops.map(c=>{const w=ebene15(c.x,190+(clamp(c.y,167,333)-170)/160*130,0,{});return{c,x:w.x,z:clamp(w.z,58,300),r:c.kind==='brute'&&!c.tek?26:22};});
  for(let n=0;n<90;n++)for(let i=0;i<L.length;i++){const a=L[i];for(let j=i+1;j<L.length;j++){const b=L[j];let dx=b.x-a.x,dz=b.z-a.z;const d=Math.hypot(dx,dz)||.01,s=a.r+b.r+3-d;if(s>0){if(d<1){dx=Math.cos(i*2.4+j);dz=Math.sin(i*2.4+j);}else{dx/=d;dz/=d;}a.x-=dx*s*.5;b.x+=dx*s*.5;a.z-=dz*s*.5;b.z+=dz*s*.5;}}
    a.z=clamp(a.z,58,300);const d=buehne15(a.x,0,a.z,_b15).d/KA15.f;a.x=clamp(a.x,X-150*d,X+262*d);const gx=a.x-(X-206),gz=a.z-258,gd=Math.hypot(gx,gz);if(gd<74)a.x+=74-gd;}
  for(const{c,x,z}of L){const s=buehne15(x,0,z,{});c.x=s.x;c.y=s.y;c.s15=Math.random()*9;c.kj=c.sK=undefined;
    if(c.tek){const w=c.v%2===1;M.tf15.set(c,{w,o:fig12(w,1+((c.v*431+e.round*173+77)%1900)),ent:{},x,z,yaw:blick15(x,z)+rnd(-.5,.5),stil:pick([3,8,13,11])});}
    else{const q=cop12(c.kind,x,z,blick15(x,z)+rnd(-.35,.35),{bl37:.85});q.y0=q.yaw;q.hak37=(F,K)=>haltung15(c,q,F,K);q.c15=c;M.paar.set(c,q);}}}
// Haltung eines Bullen: steht; hängt an der Klemme (schaut hinunter, schüttelt das Bein); unter Strom
function haltung15(c,q,F,K){const M=M12,sub=hitstop>0?0:G3.sub||0;if(c.zapT){krampf15(F,K,c.zapT+sub,c.s15);return;}if(c.clip){const t=M.t-(c.tK||M.t)+sub,s=c.seite||1,k=ss37(t/8),w=Math.sin(t*.62+c.s15)*(.35+.65*Math.pow(.5+.5*Math.sin(t*.071+c.s15),2)),i=s>0?15:18,a=ss37((t-4)/8);F[2]-=s*.055*k;F[1]-=.02*k;F[i]+=(.10+.055*w)*a;F[i+1]+=(.085+.03*Math.abs(w))*a;F[i+2]+=s*(.03+.04*w)*a;F[s>0?22:24]+=.30*a;rumpf37(F,.26*k,-s*.20*k,s*.05*k,.1);kopf37(F,.40*k,-s*.22*k,0);m35Norm(F);}}
function spasmus15(){}
ART12.strom={
  start(e){const M=M12,X=M.X;if(!M.grp)raver12([],1);M.f1=1100;M.foc=0;M.agA={x:AGG.x,y:AGG.y};M.pf15=0;M.vor=0;M.durch=0;M.zapU=0;M.ki=0;M.hz=226;M.yaw=-.35;P.x=X-252;P.y=GROUND;const cy=Math.cos(M.yaw),sy=Math.sin(M.yaw),W_=(f,r)=>[P.x+cy*f+sy*r,M.hz-sy*f+cy*r];
    if(!M.ag15){M.ag15=aggregat15();M.tr15=trommel15();M.kl15=[];for(let i=0;i<15;i++){const k=klemme15();M.kl15.push(k);M.grp.add(k);}M.grp.add(M.ag15,M.tr15);}for(const k of M.kl15)k.visible=false;
    const a=W_(34,4),t=W_(66,24);M.agP=a;M.trP=t;M.ag15.position.set(a[0],0,a[1]);M.ag15.rotation.y=M.yaw;M.tr15.position.set(t[0],0,t[1]);M.tr15.rotation.y=-.12;M.ag15.visible=M.tr15.visible=true;const s=buehne15(t[0],14,t[1],{});AGG.x=s.x;AGG.y=s.y+20;
    raver12([[-318,74],[-352,116],[-300,22],[-336,30],[262,-14],[300,8],[232,-34],[-268,-26]].map((q,i)=>({x:X+q[0],z:q[1],yaw:-Math.PI/2+(q[0]<0?.75:-.55)+(i%3-1)*.2})),lvl*7+3);
    M.waw=null;if(G3.q!=='niedrig'&&G3.q!=='test'&&typeof hol8==='function')try{M.waw=hol8('wawe',.87);}catch(q){M.waw=null;}wasser15().visible=true;neu15(e);},
  ende(){const M=M12;if(M.agA){AGG.x=M.agA.x;AGG.y=M.agA.y;M.agA=null;}weg15T();for(const n of['ag15','tr15','wa15'])if(M[n])M[n].visible=false;if(M.kl15)for(const k of M.kl15)k.visible=false;if(KB15.me)KB15.me.visible=false;if(M.waw){leg8(M.waw);M.waw=null;}},
  tick(e){const M=M12,X=M.X,zap=e.zap,res=e.phase==='res';
    // Hebel, Motor, Auspuff
    const u=M.vor>0?26-M.vor:0,hz=M.vor>0?ss37((u-11)/5):zap?1:res?.0:0;M.heb+=(hz-M.heb)*(M.vor>0?1:.2);if(M.t%(zap?3:7)===0){const g=M.ag15,p=_v15.a.set(10,38,17).applyMatrix4(g.matrixWorld);rauch8(p.x,p.y,p.z,{r:1.8,r1:zap?15:9,L:ri(34,60),a:zap?.36:.2,vx:rnd(-.1,.3),vy:rnd(.7,1.3)*(zap?1.4:1),br:.98,c:zap?'#262226':'#5a5456'});}
    if(M.vor===10){const p=_v15.a.set(-17,42,1.5).applyMatrix4(M.ag15.matrixWorld);gzRun(p.z+4,()=>spark(p.x,GROUND-p.y,26,['#ffffff','#9ff0ff','#fff0a0'],4.2));g3Light(p.x,GROUND-p.y-6,p.z+20,'#8fe8ff',2.6,220,12,'z15h');for(let i=0;i<5;i++)rauch8(p.x+rnd(-4,4),p.y+2,p.z+rnd(-4,4),{r:2,r1:12,L:ri(24,44),a:.4,vy:rnd(.6,1.4),c:'#c8d4dc'});}
    // Freie Bullen weichen sich aus
    const L=e.cops.filter(c=>!c.dead&&!(c.tek&&!M.tf15.has(c)));for(const c of L)ebene15(c.x,c.y,0,c.w15||(c.w15={}));
    for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.w15.x-a.w15.x,dz=b.w15.z-a.w15.z;if(dx*dx+dz*dz<1764&&Math.abs(dz)<40){const s=dx<0?-1:1;for(const[c,r]of[[a,-s],[b,s]])if(!c.clip&&!c.zapT){c.vx=Math.abs(c.vx||.12)*r;c.x+=r*.22;}}}
    for(const c of e.cops){const q=M.paar.get(c),f=M.tf15.get(c),o=q||f;if(!o)continue;if(!c.dead&&!(res&&!c.clip)){const w=ebene15(c.x,c.y,0,_a15);if(q){q.x=w.x;q.rz=w.z;}else{f.x=w.x;f.z=w.z;}}
      if(c.clip&&c.kj===undefined){c.kj=e.path.length;c.tK=M.t;const g=q?g3E.map.get(q):f.o,l=e.path[Math.max(0,e.path.length-2)],w=l?ebene15(l.x,l.y,30,_a15):{x:o.x-9,z:0},v=lok12(o.x,0,q?q.rz:f.z,o.yaw,1,[w.x,0,w.z]);c.seite=v[2]<0?-1:1;gzRun((q?q.rz:f.z)+8,()=>spark(o.x,GROUND-10,9,['#ffe9a0','#ffffff'],2.4));if(q)q.flash=3;}
      if(q&&!c.dead){if(c.clip){q.bl37=c.zapT?0:.15;}else if(zap){const z=zap.chain[Math.min(zap.chain.length-1,Math.max(0,Math.floor((zap.t-12)/9)))],k=M.paar.get(z);q.bl37=0;if(k){q.yaw+=wk37(Math.atan2(-(k.rz-q.rz),k.x-q.x)-q.yaw)*.07;}}
        else{let y=q.y0;if(e.drawing&&e.path.length>1){const w=ebene15(e.path[e.path.length-1].x,e.path[e.path.length-1].y,36,_a15);y+=clamp(wk37(Math.atan2(-(w.z-q.rz),w.x-q.x)-y),-.6,.6);}q.yaw+=wk37(y-q.yaw)*.08;}
        if(!c.clip&&!zap&&!res){const a=Math.floor((M.t+c.s15*61)/120)%4;q.st=c.kind==='cop'&&a===1?'aim':c.kind==='cop'&&a===3?'ruf':'walk';}else q.st='walk';
        if(res||(zap&&zap.t>12+zap.chain.length*9&&!c.clip)){const r=q.x>X+40?1:-1,dx=res?2.5:1.1;if(res||q.id%2){q.x+=(res&&q.x<X-120?1:r)*dx;q.rz-=.5;q.yaw+=wk37((r>0||res&&q.x<X-120?.2:Math.PI-.2)-q.yaw)*.2;q.st='walk';const s=buehne15(q.x,0,Math.max(40,q.rz),_b15);c.x=s.x;c.y=s.y;if(Math.abs(q.x-X)>620)q.gone=true;}}}
      if(q&&c.zapT>=2&&!c.ab){c.ab=1;const g=g3E.map.get(q),K=g&&g.k37;if(K&&K.sicht)try{const s=K.sicht,n={};if(s.sh)n.sh=s.sh;if(s.gn)n.gn=s.gn;K.sicht=n;q.kdir=Math.random()<.5?-1:1;abwurf37(g,K,q);}catch(err){}q.ab16=1;q.shield=0;q.ohne37=1;}
      if(c.zapT===3&&!c.gz){c.gz=1;c.ze=1;gzRun((q?q.rz:f.z)+8,()=>spark(o.x,GROUND-20,14,['#ffffff','#7fe8ff'],3.4));}
      if(c.dead&&!c.t15){c.t15=1;const z=q?q.rz:f.z,x=o.x;for(let k=0;k<7;k++)rauch8(x+rnd(-11,11),rnd(20,74),z+rnd(-8,8),{c:pick(['#0e0c0e','#1c181a','#2c2628']),a:.5,r:rnd(7,12),r1:rnd(20,32),L:ri(50,90),vx:rnd(-.5,.5),vy:rnd(.5,1.4)});for(let k=0;k<4;k++)feuer8(x,rnd(10,52),z,.85);gzRun(z+6,()=>{spark(x,GROUND-44,20,['#fff6c0','#7fe8ff','#ffb040'],4.4);ringFx(x,GROUND-3,74,'#8fe6ff',.34,16);});g3Light(x,GROUND-54,z+34,'#ff9a40',1.8,240,12,'z15t'+(k15++%2));for(let k=0;k<10;k++)tropf8(x+rnd(-14,14),2,z+rnd(-10,10),rnd(-1.8,1.8),rnd(1.6,4),rnd(-1.4,1.4),rnd(.9,1.8));
        if(q){const r=Math.random()*TAU;q.kohle=1;q.noBlood=1;raus12(q,Math.cos(r)*.8,-.5+Math.sin(r)*.55,rnd(46,100),rnd(110,175),0);}else{f.tot=1;M.oh=60;}M.jub=c.tek?0:50;}
      if(c.dead){const t=c.dT,g=q?g3E.map.get(q):f.o;if(g&&t<230&&t%(t<60?3:9)===0){const p=_v15.a.setFromMatrixPosition(g.bones[t%12<6?1:2].matrixWorld);rauch8(p.x+rnd(-5,5),p.y+rnd(0,6),p.z+rnd(-5,5),{c:t<60?'#221e20':'#4a4446',a:t<60?.32:.15,r:rnd(3,6),r1:rnd(16,30),L:ri(60,110),vx:rnd(-.1,.25),vy:rnd(.45,.95),br:.985});if(t<46&&t%2)feuer8(p.x,p.y,p.z,.45);}if(q&&t===42)for(let k=0;k<8;k++)tropf8(q.x+rnd(-20,20),2,q.rz+rnd(-10,10),rnd(-1.2,1.2),rnd(1.2,2.8),rnd(-1,1),rnd(.8,1.6));}}
    if(M.oh>0)M.oh--;
    // Wasser unter Strom
    for(const p of e.puddles){let z=0;for(const c of e.cops)if(c.zapT>1&&c.zapT<40&&c.w15){const d=Math.hypot((c.w15.x-p.wx)/p.a,(c.w15.z-p.wz)/p.b);z=Math.max(z,clamp(2.4-d,0,1)*(c.dead?.4:1));}p.e+=(z-p.e)*(z>p.e?.5:.06);}
    M.eh+=((e.drawing?36:2.4)-M.eh)*.24;},
  kam(C,e){const M=M12,X=M.X,K=KA15,sub=hitstop>0?0:G3.sub||0,t=M.t+sub,z=e.zap;let q=e.phase==='intro'?ss37((e.pT+sub-34)/70):1;const s=Math.sin(t*.011),s2=Math.sin(t*.0073+1),kl=g3Light;
    C.eye.set(mische12(X+206,X,q),mische12(38,K.y,q),mische12(388,K.z,q));C.at.set(mische12(X+30,X,q),mische12(40,K.y-K.s*300,q),mische12(60,K.z-K.c*300,q));C.fov=mische12(42,60,q);M.foc=mische12(260,330,q);M.f1=mische12(520,1300,q);
    if(M.vor>0){const u=26-M.vor+sub,v=ss37(u/26);C.eye.set(X-146-10*v,62-6*v,338-12*v);C.at.set(X-238,50-3*ss37((u-11)/5),234);C.fov=40-3*v;C.roll=u>15?Math.sin(u*2.3)*.012*Math.max(0,1-(u-15)/9):0;M.foc=C.eye.distanceTo(NAH12.a.set(X-240,50,234));M.f1=330;}
    else if(e.phase==='res'&&(e.kills<8||e.pT>112)){const r=ss37((e.pT-(e.kills<8?0:112))/70);C.eye.set(X-184+10*s,70+4*s2-8*r,452-24*r);C.at.set(X-396+8*s,58,120);C.fov=40;M.foc=C.eye.distanceTo(NAH12.a.set(X-250,60,230));M.f1=560;}
    else if(z&&z.t<1){}
    else if(z){const L=z.chain,n=L.length;let x0=1e9,x1=-1e9,z1=0,cx=0,cz=0;for(const c of L){const w=c.w15||{x:X,z:180};x0=Math.min(x0,w.x);x1=Math.max(x1,w.x);z1=Math.max(z1,w.z);cx+=w.x/n;cz+=w.z/n;}const f=clamp((z.t+sub-14)/9,0,n-1),i=Math.floor(f),a=L[i].w15||{x:cx},b=(L[Math.min(n-1,i+1)].w15)||a,fx=mische12(a.x,b.x,f-i),tx=mische12(cx,fx,.35),xr=x1-x0,zz=clamp(z1+128+xr*.36,cz+150,536),g=ss37((z.t+sub)/150);C.eye.set(clamp(tx-46+92*g,X-96,X+330),50+xr*.10+10*g,zz-14*g);C.at.set(tx+6*s,44,mische12(cz,z1,.3)-20);C.fov=44;M.foc=C.eye.distanceTo(NAH12.a.set(tx,44,cz));M.f1=640;const zi=clamp((M.ki||0),0,1);C.roll=Math.sin(t*1.7)*.006*zi;}
    kl(X-20,GROUND-170,250,'#ffe6cc',.95,640,4,'h12k');const T_=beatPulse(),b=((Math.floor(beatPos())%4)+4)%4,F=['#ff2f7a','#00e5ff','#b040ff','#ffb020'];kl(X+120,GROUND-150,40,F[b],.8+T_*1.2,420,4,'h12b');kl(P.x+30,GROUND-96,M.hz+70,'#ffe2c4',.72,240,4,'h12h');
    if(z&&z.t>8){let c=null;for(const k of z.chain)if(k.zapT>1&&!k.dead)c=k;if(c&&c.w15)kl(c.w15.x,GROUND-58,c.w15.z+46,'#6fd8ff',1.1+.5*Math.sin(M.t*.9),300,4,'z15z');}},
  held(o,e){const M=M12,D=r35Dim(o),sub=hitstop>0?0:G3.sub||0,res=e.phase==='res',gut=e.kills>=8,z=e.zap,u=M.vor>0?26-M.vor+sub:0,an=M.vor>0||!!z,bp=beatPulse(),zi=z?Math.sin(M.t*2.1)*.5:0;
    if(res){npc37(o,P,Object.assign(gut?{art:'tanz',stil:(SG37[hero]||SG37.andi)[Math.floor(e.pT/140)%2],amp:1.15}:{art:'steh',stil:1,hak:traurig12},{S:ST37[hero]||ST37.dimitri,yaw:M.yaw=-1.25,ue:.3,blick:[XCAM.eye.x,XCAM.eye.y,XCAM.eye.z],bw:.6}));fig3Expr(o,gut?{mouth:'laugh',eyes:.3,raise:.3}:{mouth:'frown',brow:-.6});return;}
    M.yaw=-.35;const h=M.heb,a=1.70+1.80*h,hx=22+13.5*Math.cos(a),hy=42+13.5*Math.sin(a),be=mische12(.67,-1.0,h),Dv=[Math.cos(be),Math.sin(be),-.06],Nv=[Math.sin(be),-Math.cos(be),0],aus=M.vor>0?ss37(u/7)*(1-ss37((u-11)/4)):0,zR=hand12({},1,[hx+zi*.2,hy+.4+zi*.3,an?8.4:5.6],Dv,Nv,[-.3,-.8,.7],.96);
    // linke Hand zeigt auf die Klemme, zum Umlegen packen beide zu
    const E=M.kE||[P.x+60,30,M.hz],SL=[2,D.ank+D.leg+D.sy-1,-D.sz],v=lok12(P.x,0,M.hz,M.yaw,1,E),dx=v[0]-SL[0],dy=v[1]-SL[1]+6,dz=v[2]-SL[2],l=Math.hypot(dx,dy,dz)||1,rr=(D.ua+D.fa)*.97,T1=[SL[0]+dx/l*rr,SL[1]+dy/l*rr,SL[2]+dz/l*rr],pk=an?(z?1:ss37((u-1)/7)):0,T2=[hx+zi*.2,hy+.4-zi*.3,2.4],mi=(p,q)=>[0,1,2].map(i=>p[i]+(q[i]-p[i])*pk),zL=hand12({},-1,mi(T1,T2),mi([dx/l,dy/l+.06,dz/l],Dv),mi([.1,-1,.15],Nv),mi([-.2,-1,-.5],[-.3,-.8,-.7]),mische12(.5,.96,pk));
    npc37(o,P,{art:'steh',stil:0,zR,zL,S:ST37[hero]||ST37.dimitri,yaw:M.yaw,ue:.25,blick:an&&!z?[P.x+30,46,M.hz+8]:[E[0],E[1]+(z?26:0),E[2]],bw:.9,hak:(F,K)=>{K.hL.src=pk<.4?{h:'zeig'}:null;F[1]-=.045+.02*bp+.15*h-.05*aus;F[15]+=.07;F[18]-=.09;F[17]+=.03;F[20]-=.03;rumpf37(F,.11+.03*bp+.24*h-.20*aus+zi*.03,an?.05:.16+.03*Math.sin(M.t*.05),0,.35);if(z)kopf37(F,-.10+.05*Math.sin(M.t*.6),0,.05*Math.sin(M.t*.47));m35Norm(F);}});
    fig3Expr(o,M.oh>0?{mouth:'o',brow:.4,raise:1}:z?{mouth:'laugh',eyes:.35,brow:-.3}:an?{mouth:'open',brow:-.8,eyes:.15}:e.drawing?{mouth:'grin',brow:-.35,eyes:.12}:{mouth:'talk',brow:.1,raise:.3});},
  bild(e){const M=M12,X=M.X,z=e.zap,res=e.phase==='res',sub=hitstop>0?0:G3.sub||0,t=M.t+sub;M.grp.visible=true;tick8();
    // Aggregat rüttelt, Trommel dreht mit dem Kabel
    const g=M.ag15,j=z?.42:.13;g.visible=M.tr15.visible=true;g.position.set(M.agP[0]+Math.sin(t*2.3)*j,Math.abs(Math.sin(t*1.9))*j,M.agP[1]+Math.cos(t*2.7)*j);g.rotation.y=M.yaw_a===undefined?-.35:M.yaw_a;g.userData.hebel.rotation.z=1.70+1.80*M.heb;g.updateMatrixWorld(true);M.trD=(M.trD||0)+((e.len*.075)-(M.trD||0))*.25;M.tr15.userData.rad.rotation.z=-M.trD;
    if(M.waw){const S=.87;bewe8(M.waw,X+330,0,{z:-64,yaw:.62,last:.7});}
    // Knöchel, Klemmen, Kabel
    const ch=e.cops.filter(c=>c.clip).sort((a,b)=>a.order-b.order);let n=0;const Ks=[],kl=M.kl15,tr=M.trP,P_=[[tr[0]+2,25,tr[1]-1],[tr[0]+13,7,tr[1]-3],[tr[0]+24,1.8,tr[1]-5]];
    const fuss=c=>{const q=M.paar.get(c),f=M.tf15.get(c),o=q?g3E.map.get(q):f&&f.o;if(!o)return null;const b=o.bones[c.seite<0?8:5];o.grp.updateMatrixWorld(true);const p=_v15.b.setFromMatrixPosition(b.matrixWorld),la=P_[P_.length-1];if(c.dead){if(!c.fK)c.fK=[p.x,p.z];}let dx=(c.fK?c.fK[0]:p.x)-la[0],dz=(c.fK?c.fK[1]:p.z)-la[2];const l=Math.hypot(dx,dz)||1;if(!c.rK)c.rK=[dx/l,dz/l];const r=c.rK,k=kl[n++];if(!k)return null;k.visible=true;const y=c.dead?2.6:Math.max(5.4,p.y+2.4),x0=c.dead?c.fK[0]:p.x,z0=c.dead?c.fK[1]:p.z;k.position.set(x0-r[0]*9,y,z0-r[1]*9);k.scale.setScalar(1.12);richt15(k,r[0],c.dead?.04:.10,r[1]);maul15(k,c.dead?.10:.24+.05*Math.sin(t*.9+c.s15));return[x0-r[0]*21,Math.max(1.8,y-2.4),z0-r[1]*21,c];};
    let ci=0;const L=e.path;for(let i=1;i<L.length;i++){while(ci<ch.length&&ch[ci].kj!==undefined&&ch[ci].kj<=i+1){const f=fuss(ch[ci++]);if(f)P_.push(f);}const p=L[i],w=p.w15||(p.w15=ebene15(p.x,p.y,36,{})),la=P_[P_.length-1];if(ch.some(c=>c.kj!==undefined&&Math.abs(c.kj-1-i)<3))continue;if(Math.hypot(w.x-la[0],w.z-la[2])<17)continue;const a=i*1.7;P_.push([w.x+Math.sin(a)*2.4,1.8,w.z+Math.cos(a*1.3)*2.4]);}
    while(ci<ch.length){const f=fuss(ch[ci++]);if(f)P_.push(f);}
    // loses Ende mit der schnappenden Klemme
    {const la=P_[P_.length-1],v=P_[Math.max(0,P_.length-2)],l=L.length>1?L[L.length-1]:null;let w=l?ebene15(l.x,l.y,mische12(2,36,clamp((M.eh-2.4)/33.6,0,1)),{}):{x:tr[0]+40,z:tr[1]-2};if(!l&&!res)w={x:tr[0]+37,z:tr[1]+3};let dx=w.x-la[0],dz=w.z-la[2],d=Math.hypot(dx,dz);const o=M.dE||(M.dE=[1,0]);if(d>4){o[0]+=(dx/d-o[0])*.25;o[1]+=(dz/d-o[1])*.25;const s=Math.hypot(o[0],o[1])||1;o[0]/=s;o[1]/=s;}
      const frei=!(z&&ch.length)&&!(M.vor>0),y=l?M.eh:11+2.2*Math.sin(t*.10);M.kE=[w.x,y,w.z];if(frei||!l){const k=kl[n++];if(k){k.visible=true;k.position.set(w.x,y,w.z);k.scale.setScalar(l&&e.drawing?1.75:1.5);richt15(k,o[0],l&&!e.drawing?.02:-.16,o[1]);maul15(k,e.drawing?.20+.20*Math.max(0,Math.sin(t*.55)):l?.12:.16+.10*Math.max(0,Math.sin(t*.16)));}
        const r=l&&e.drawing?20:18,bx=w.x-o[0]*r,bz=w.z-o[1]*r;if(y>8&&d>46){P_.push([bx-o[0]*30,Math.max(1.8,y*.16),bz-o[1]*30]);}P_.push([bx,Math.max(1.8,y+1),bz]);}
      else if(z&&ch.length){const c=ch[ch.length-1],w2=c.w15;if(w2)M.kE=[w2.x,40,w2.z];}}
    for(;n<kl.length;n++)kl[n].visible=false;
    schlauch15(P_,1.45);KB15.me.visible=true;
    // Stromfront
    {const U=KB15.u;let f=-1e4,a=0;if(z){const c=z.chain,T_=z.t+sub,m=c.length,la=12+(m-1)*9;if(T_<12)f=(c[0].sK||0)*ss37((T_-2)/10);else{const i=Math.min(m-1,Math.floor((T_-12)/9)),v=clamp((T_-12)/9-i,0,1),A=c[i].sK||0,B=i<m-1?c[i+1].sK||A:A;f=A+(B-A)*v;}a=T_<la+44?1:Math.max(0,1-(T_-la-44)/24);}U.uF.value=f;U.uA.value=a*(.8+.2*Math.sin(t*1.7));U.uT.value=t/60;M.sf=a;}
    // Tekkis: tanzen selig im Wasser, erschrecken an der Klemme, zucken, liegen benommen da
    for(const[c,f]of M.tf15){const o=f.o,G=o.grp;G.visible=true;G.scale.setScalar(.98);G.position.set(f.x,0,f.z);if(!f.tot)f.yaw+=wk37(blick15(f.x,f.z)+.35*Math.sin(t*.011+c.s15)-f.yaw)*.05;G.rotation.set(0,f.yaw,0);let q;
      if(f.tot){q={art:'liegt',hak:(F,K)=>{if(c.dT>66){const k=ss37((c.dT-66)/22),w=Math.sin(K.uhr*3);arm37(F,1,[.55,.80+.05*w,.35],[.25,.95,.05+.1*w],[.1,.98,0],[1,0,0],k);K.gR=.12;}K.gL=.2;}};fig3Tint(o,.62,[.05,.04,.045]);fig3Expr(o,{mouth:'o',eyes:.8,raise:.4});}
      else if(c.zapT){q={art:'steh',stil:0,hak:(F,K)=>krampf15(F,K,c.zapT+sub,c.s15)};fig3Expr(o,{mouth:'pain',raise:1});}
      else if(c.clip){const w=Math.sin(t*.42+c.s15),w2=Math.sin(t*.27+c.s15*2),st=c.seite>0?15:18,au=ss37((M.t-(c.tK||0))/9);q={art:'steh',stil:1,hak:(F,K)=>{const hb=Math.max(0,Math.sin(t*.30+c.s15));F[0]-=.05*au;F[1]-=(.03+.02*Math.abs(w2))*au;F[st+1]+=.12*hb*au;F[st]+=.08*hb*au;F[st>15?24:22]+=.3*hb*au;rumpf37(F,(-.10+.05*w2)*au,.22*w2*au,.05*w*au,.2);kopf37(F,.16*au,.34*Math.sin(t*.55+c.s15)*au,.08*w);for(const s of[1,-1])arm37(F,s,[.52,-.40,.42+.10*w*s],[.62,.66,.16+.30*w*s],[.10,.98,.22*w*s],[1,0,.1*s],au);m35Norm(F);K.gR=K.gL=.02;}};fig3Expr(o,{mouth:'o',brow:.5,raise:1});fig3Tint(o,.05,[.24,.18,.44]);}
      else{q={art:'tanz',stil:f.stil,amp:1};fig3Expr(o,{mouth:'grin',eyes:.4});fig3Tint(o,.05,[.24,.18,.44]);}
      q.w=f.w;q.yaw=f.yaw;q.ue=c.zapT||f.tot?.1:.3;npc37(o,f.ent,q);}
    // Röntgenblitz und Ruß
    for(const c of e.cops){const q=M.paar.get(c),f=M.tf15.get(c),o=q?g3E.map.get(q):f&&f.o;if(!o)continue;const zt=c.zapT||0,x=zt>3&&(zt<34&&Math.floor((zt+c.s15)/5)%2===0||c.dead&&c.dT<5);if(!roentgen15(o,x?1:0)){if(zt>1&&!c.dead){fig3Tint(o,0);fig3Flash(o,.16,[.45,.85,1]);}else if(c.dead&&q){fig3Tint(o,.80,[.030,.024,.024]);fig3Flash(o,.30*Math.max(0,1-c.dT/46)*(.7+.3*Math.sin(t*1.3)),[1,.30,.05]);}}}
    // Wasser
    {const W_=M.wa15,U=W_.material.uniforms,I=rigSet(M.rig||rigs[0]).info;W_.visible=true;W_.position.x=X+60;e.puddles.forEach((p,i)=>{if(i<9){U.uP.value[i].set(p.wx,p.wz,p.a,p.b);U.uE.value[i]=p.e;}});let k=0;for(const c of e.cops){const q=M.paar.get(c),f=M.tf15.get(c);if(k>13||!(q||f)||c.dead||q&&q.gone)continue;const s=c.kind==='brute'&&q?1.22:1;U.uC.value[k++].set((q||f).x,q?q.rz:f.z,s,c.zapT?.55:0);}if(k<14)U.uC.value[k++].set(P.x,M.hz,1,0);U.uCn.value=k;U.uT.value=t/60;U.uB.value=beatPulse();U.uR.value.set(X,I.w/2,-26,118);const T_=beatPulse(),b=((Math.floor(beatPos())%4)+4)%4,L=[[X-20,170,60,'#ffe6cc',.9],[X+120,150,-10,['#ff2f7a','#00e5ff','#b040ff','#ffb020'][b],.5+T_],[X-190,150,-40,['#00e5ff','#b040ff','#ffb020','#ff2f7a'][b],.5+T_]];L.forEach((l,i)=>{U.uLp.value[i].set(l[0],l[1],l[2]);U.uLc.value[i].set(l[3]).multiplyScalar(l[4]);});}
    const J=M.jub>0||res&&e.kills>=8;raverBild12(r=>M.oh>0?{art:'red',stil:r.p,mund:'o'}:J?{art:'jubel',stil:r.p,mund:'laugh'}:res?{art:r.p%2?'red':'steh',stil:r.p,mund:'frown',blick:[P.x,62,M.hz]}:{art:r.p%3===1?'red':'tanz',stil:r.p%3===1?r.p:r.stil,amp:.85,handy:r.p%5===2,mund:'grin',blick:M.kE});}};
let k15=0;
// Lichtbögen: Kabel → Beine, um den Körper, von Bulle zu Bulle
FX3.pre.push(()=>{const M=M12,e=M.e;if(M.art!=='strom'||!M.zeich||!e||!e.zap)return;const L=e.zap.chain;for(let i=0;i<L.length;i++){const c=L[i],w=c.w15;if(!w||!(c.zapT>1)||c.dead)continue;const k=c.zapT<30?1:.6,h=c.kind==='brute'&&!c.tek?1.2:1;for(let j=0;j<2;j++){const a=Math.random()*TAU,y=rnd(14,82)*h;blitz9(w.x+Math.cos(a)*9,y,w.z+Math.sin(a)*7+4,w.x+Math.cos(a)*rnd(20,40),rnd(.5,20),w.z+Math.sin(a)*rnd(10,24)+4,.75*k);}if(i&&!L[i-1].dead&&L[i-1].w15&&Math.random()<.6){const v=L[i-1].w15;if(Math.hypot(v.x-w.x,v.z-w.z)<240)blitz9(v.x,rnd(20,60),v.z,w.x,rnd(20,60),w.z,.9*k);}pu9(w.x,44*h,w.z+4,40*h,[.18,.62,1],.20*k,0,0,M.t*.1+i);}});
{const _s=startStrom;startStrom=function(){_s.apply(this,arguments);los12();};
 const _r=stRound;stRound=function(){_r.apply(this,arguments);if(an12()&&M12.pf15)try{welt12(()=>neu15(ev));}catch(err){fehler12(err);}};
 const _l=stRelease;stRelease=function(){const e=ev,M=M12;if(!an12()||M.durch)return _l.apply(this,arguments);if(e.zap||M.vor>0||!e.cops.some(c=>c.clip))return;M.vor=26;};
 const _u=updStrom;updStrom=function(){const M=M12,e=ev;if(an12()&&M.vor>0){if(e.msgT>0)e.msgT--;if(--M.vor===10){M.durch=1;try{stRelease();}finally{M.durch=0;}M.ki=1;shakeIt(5);}tick12();return;}_u.apply(this,arguments);tick12();};
 const _d=stDown;stDown=function(){if(an12()&&M12.vor>0)return;return _d.apply(this,arguments);};
 const _m=stMove;stMove=function(x,y){if(an12()){if(M12.vor>0)return;y=Math.max(y,150);}return _m.call(this,x,y);};
 const _g=stScale;stScale=function(y){return an12()?groesse15(y):_g.apply(this,arguments);};
 const _z=drawStromScene;drawStromScene=function(){if(an12())try{bild12();G3.drew=true;return;}catch(err){fehler12(err);}return _z.apply(this,arguments);};
 const _h=drawStromHUD;drawStromHUD=function(){if(!an12())return _h.apply(this,arguments);stromHUD15(ev);};}
// Anzeige: Zeit und Kabel unter dem Lebensbalken, Runde und Zähler, Ring am Startpunkt bzw. am losen Ende, Kettenzähler an der Klemme
function stromHUD15(e){const c=ctx,M=M12,xl=UI11.xl,xr=UI11.xr;
  if(e.phase==='intro'){karte12('STROMKETTE!','#00e5ff',['DIE BULLEN STEHEN IN DEN WASSERWERFER-PFÜTZEN','FINGER AUFS AGGREGAT, KABEL DURCH MÖGLICHST VIELE BULLEN ZIEHEN','LOSLASSEN = 230 VOLT FÜR ALLE · GEGRILLTER TEKKI = −10 LEBEN UND MEHR BULLEN','JEDER GEGRILLTE BULLE SENKT DEN NACHSCHUB · KETTE AB 6 = +15 % SCHADEN'],110);return;}
  if(e.phase==='res'){if(!fatal)ergebnis12('STROMKETTE!','#00e5ff',[[e.kills+' BULLEN GEGRILLT · BESTE KETTE '+e.best,'#fff200']],e.fx,e.pT-(e.kills>=8?116:0));return;}
  const x=xl+20,y=UI11.py+16,w=236,feld=(yy,h)=>{const g=c.createLinearGradient(x-8,0,x+w+60,0);g.addColorStop(0,'rgba(8,3,18,.70)');g.addColorStop(.7,'rgba(8,3,18,.42)');g.addColorStop(1,'rgba(8,3,18,0)');c.save();c.fillStyle=g;rrPath(c,x-8,yy-13,w+68,h,10);c.fill();c.restore();},an=!e.zap&&!(M.vor>0),left=Math.max(0,(e.lim-e.t)/60),kn=an&&left<3;
  feld(y,78);txt('ZEIT',x,y,10,'#ffffff','left');txt(left.toFixed(1),x+w,y,10,!an?'#7f8ba0':kn&&T%16<8?'#ffffff':kn?'#ff3a5a':'#00e5ff','right');uiBar(x,y+13,w,7,left/(e.lim/60),!an?'#4a5a70':kn?'#ff3a5a':'#00e5ff');
  const m=Math.max(0,e.maxLen-e.len);txt('KABEL',x,y+37,10,'#ffffff','left');txt(Math.round(m/22)+' M',x+w,y+37,10,m<220?'#ff3a5a':'#ff9a3a','right');uiBar(x,y+50,w,7,m/e.maxLen,m<220?'#ff3a5a':'#ff7a10');
  txt('RUNDE '+e.round+'/'+e.rounds,x,y+88,11,'#c8b8e8','left');txt('GEGRILLT: '+e.kills,x,y+110,14,'#ffffff','left');
  const n=e.cops.filter(q=>q.clip&&!q.tek).length;
  if(an){const E=M.kE;if(!e.path.length){const p=kcProj(M.trP[0],15,M.trP[1]),s=1+.10*Math.sin(T*.14);c.save();c.lineWidth=4;c.strokeStyle='#fff200';c.shadowColor='#ff7a10';c.shadowBlur=14;c.beginPath();c.arc(p.x,p.y,54*s,0,TAU);c.stroke();c.globalAlpha=.4;c.lineWidth=2;c.beginPath();c.arc(p.x,p.y,54*s+14+8*Math.sin(T*.14),0,TAU);c.stroke();c.restore();
        // Finger zeigt, wie es geht: vom Ring quer übers Feld
        const u=((T%130)/130),v=ss37(clamp((u-.12)/.62,0,1)),X0=p.x,Y0=p.y,x2=X0+470*v,y2=Y0-120*Math.sin(v*2.6)-20*v,al=clamp(u/.1,0,1)*clamp((1-u)/.16,0,1);if(e.round===1){c.save();c.globalAlpha=al*.85;c.strokeStyle='#ff9a3a';c.lineWidth=5;c.setLineDash([12,10]);c.beginPath();for(let i=0;i<=20;i++){const q=v*i/20,a=X0+470*q,b=Y0-120*Math.sin(q*2.6)-20*q;i?c.lineTo(a,b):c.moveTo(a,b);}c.stroke();c.setLineDash([]);c.fillStyle='#ffffff';c.beginPath();c.arc(x2,y2,15,0,TAU);c.fill();c.globalAlpha=al*.4;c.beginPath();c.arc(x2,y2,25,0,TAU);c.fill();c.restore();}
        txt('← HIER STARTEN',p.x+76,p.y+44,12,'#fff200','left');}
    else if(E){const p=kcProj(E[0],E[1],E[2]);if(!e.drawing){const s=1+.12*Math.sin(T*.2);c.save();c.lineWidth=3.5;c.strokeStyle='#ff9a3a';c.beginPath();c.arc(p.x,p.y,40*s,0,TAU);c.stroke();c.restore();}else{c.save();c.globalAlpha=.55;c.lineWidth=2.5;c.strokeStyle='#ffffff';c.beginPath();c.arc(p.x,p.y,34,0,TAU);c.stroke();c.restore();}
      if(n){M.zn15=(M.zn15||0)+((M.zl15!==n?1:0)-(M.zn15||0))*.12;if(M.zl15!==n){M.zl15=n;M.zn15=1;}const s=1+.5*M.zn15;c.save();c.translate(clamp(p.x+46,xl+60,xr-60),p.y-40);c.scale(s,s);txt('x'+n,0,0,n>=6?30:24,n>=6?'#fff200':'#9ff4ff');c.restore();}}}
  // Sprechblase des erwischten Tekkis, sonst große Meldung
  if(e.msgT>0&&e.msg){if(/NICHT ICH|AUF PILZ/.test(e.msg)){if(!an)return;let k=null;for(const[q,f]of M.tf15)if(q.clip&&(!k||q.order>k.o))k={o:q.order,f};if(k){const p=kcProj(k.f.x,98,k.f.z);bubble(e.msg,clamp(p.x,xl+300,xr-250),clamp(p.y,150,470));return;}}
    const a=Math.min(1,e.msgT/12),s=1+Math.max(0,(e.msgT-62)/8)*.35,bad=/TEKKI|NUR |KEIN/.test(e.msg);c.save();c.globalAlpha=a;c.translate(640,UI11.cy+58);c.scale(s,s);txt(e.msg,0,0,27,bad?'#ff5a6a':'#9ff4ff');c.restore();}}
