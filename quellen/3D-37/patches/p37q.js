// ================= Stand 3D-37 · Teil 17: GEPACKT! – DER GRIFF-KAMPF MIT ECHTEN FIGUREN =================
// Vorher: flaches Bild, zwei ausgeschnittene Hände. Jetzt steht der Held mitten auf dem Tek, der Bulle hält ihn an den Schultern und schüttelt ihn, man schaut dem Helden über die Schulter.
// Ohrfeigen (Dimitri, Jess), Affenfaust (Geo) und Kopfnüsse (Andi) treffen wirklich das Gesicht: Backe wackelt, wird rot, Handabdruck, blaues Auge, Nasenbluten, Mütze oder Helm fliegt weg.
// Regeln, Zeiten, Punkte und Schaden bleiben, wie sie waren.
const G17={err:0,x:0,z:6,hut:null,sp:[]};
// Kamera hinter dem geduckten Helden: beide Backen des Bullen bleiben frei (Auge, Ziel, Brennweite), Kopfhöhe und Vorlage des Helden, Abstand
const C17={ex:20,ey:77,ez:56,ax:2.5,ay:69.5,az:-32,fov:30.5,hk:60,ln:.22,ab:32,kv:-.56};
// ---------- Uniform: Leuchtstreifen und Ärmelbänder liegen auf dem Stoff statt darin (sahen zerrissen aus) ----------
{const _l=c32Load;c32Load=function(n){const neu=!C32.g[n],G=_l.apply(this,arguments);if(neu&&G&&/^(cm|cw|br)$/.test(n)&&!G.heb17){G.heb17=1;try{const p=G.at.position.array,N=G.at.normal.array,H={stripe:.5,sleeve_st:.35};for(const q of G.pt){const h=H[q[0]];if(h)for(let i=q[1];i<q[1]+q[2];i++)for(let k=0;k<3;k++)p[i*3+k]+=N[i*4+k]/32767*h;}}catch(e){}}return G;};}
// ---------- Gesicht im Shader: rote Backen, Handabdruck, blaues Auge, Nasenbluten, Schwellung, wabbelnde Backen, Aufblasen, Zerfallen ----------
// uG = rot links/rechts, blaues Auge (Vorzeichen = Seite), Nasenbluten · uH = Handabdruck links/rechts, Asche · uV = Schwellung links/rechts, Verschiebung des Untergesichts, Aufblasen (cm)
const GS17={E:{cm:[6.6,75,1.4],cw:[5.3,71.6,1.5],br:[7.1,91.4,1.5]}};
// Treffer an allen Figuren: die Kante blitzt auf und der Stoff wird heller – keine milchige Schablone mehr
{const _c=c32Mat;c32Mat=function(){const m=_c.apply(this,arguments),ob=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=function(sh,R){ob.call(this,sh,R);const z='outgoingLight=mix(outgoingLight,uFlash.rgb,uFlash.a);';if(sh.fragmentShader.indexOf(z)<0||sh.fragmentShader.indexOf('NdV')<0)return;sh.fragmentShader=sh.fragmentShader.replace(z,'if(uFlash.a>.6)outgoingLight=mix(outgoingLight,uFlash.rgb,uFlash.a);else if(uFlash.a>0.0){float fR=pow(clamp(1.0-NdV,0.0,1.0),1.7);outgoingLight=outgoingLight*(1.0+.60*uFlash.a)+uFlash.rgb*uFlash.a*(.08+1.35*fR);}');};m.customProgramCacheKey=()=>ck.call(m)+'|bl17';return m;};}
{const _c=c32Mat;c32Mat=function(n,o){const m=_c.apply(this,arguments),E=GS17.E[n];if(!E||!m.userData.u)return m;const S=[],G=C32.g[n],P=i=>G&&G.M?new T3.Vector3().setFromMatrixPosition(G.M[i]):new T3.Vector3(0,40,0);
  for(const[a,b,r]of[[17,2,8.2],[3,5,4.6],[6,8,4.6],[9,11,3.6],[12,14,3.6]]){const A=P(a),B=P(b);S.push(new T3.Vector4(A.x,A.y,A.z,r),new T3.Vector4(B.x,B.y,B.z,0));}
  Object.assign(m.userData.u,{uG17:{value:new T3.Vector4(0,0,0,0)},uH17:{value:new T3.Vector4(0,0,0,0)},uV17:{value:new T3.Vector4(0,0,0,0)},uE17:{value:new T3.Vector4(E[0],E[1],E[2],0)},uS17:{value:S}});
  const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,R){ob.call(this,sh,R);const a='gAO=gNM.b;}',f='uniform float uNk;',v='vBp=position;',w='#include <common>';if(sh.fragmentShader.indexOf(a)<0||sh.fragmentShader.indexOf(f)<0||sh.vertexShader.indexOf(v)<0)return;
    sh.vertexShader=sh.vertexShader.replace(w,w+'\nuniform vec4 uV17;uniform vec4 uE17;uniform vec4 uS17[10];').replace(v,v+`
if(uE17.w>.5){vec3 p17=position-vec3(uE17.xy,0.0),c17=p17-vec3(-.5,-1.9,p17.z>0.0?3.1:-3.1);float w17=exp(-dot(c17,c17)/3.6)*(p17.z>0.0?uV17.y:uV17.x);vec3 n17=c17*w17*.55;transformed+=objectNormal*w17;
  float j17=exp(-pow((p17.y+3.1)/2.9,2.0))*smoothstep(-3.6,-.2,p17.x);transformed.z+=j17*uV17.z;
  if(uV17.w>.01){vec3 d17=vec3(0.0);float g17=0.0,a17=0.0;for(int i=0;i<5;i++){vec3 A=uS17[i*2].xyz,B=uS17[i*2+1].xyz,ab=B-A,q=position-A;float t=clamp(dot(q,ab)/dot(ab,ab),0.0,1.0);vec3 r=q-ab*t;float l=length(r)+.02,k=1.0/pow(l*l+.6,2.5);d17+=r/l*k;g17+=k;a17+=k*uS17[i*2].w*(i==0?1.0:1.0-.75*smoothstep(.45,1.0,t));}
    vec3 h17=position-vec3(uE17.x-4.6,uE17.y+.6,0.0);float hk=1.0/pow(dot(h17,h17)*.35+.6,2.5);d17+=normalize(h17+vec3(1e-4))*hk;a17+=2.6*hk;g17+=hk;vec3 u17=normalize(d17+vec3(1e-5));transformed+=u17*(a17/g17)*uV17.w;n17+=u17*uV17.w*2.6;}
#ifdef USE_SKINNING
  if(dot(n17,n17)>1e-6)vNormal=normalize(vNormal+normalMatrix*(mat3(bindMatrixInverse)*(mat3(skinMatrix)*n17)));
#endif
}`);
    sh.fragmentShader=sh.fragmentShader.replace(f,f+'uniform vec4 uG17;uniform vec4 uH17;uniform vec4 uE17;float s17(vec2 p,vec2 a,vec2 b,float r){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.0,1.0))-r;}').replace(a,a+`
if(uE17.w>.5){vec3 p17=vBp-vec3(uE17.xy,0.0);float li=p17.z>0.0?1.0:0.0;
  if(m16()==1.0){float ro=mix(uG17.x,uG17.y,li),hd=mix(uH17.x,uH17.y,li);vec2 c=vec2(atan(abs(vBp.z),max(.05,p17.x+4.4))*4.9-2.9,p17.y+1.9);
    float w=exp(-dot(c*vec2(.40,.52),c*vec2(.40,.52)))*step(-4.4,p17.x);diffuseColor.rgb*=mix(vec3(1.0),vec3(1.10,.56,.52),clamp(w*ro,0.0,1.0)*.80);
    if(hd>.01&&p17.x>-4.2){vec2 q=mat2(.94,.34,-.34,.94)*(c+vec2(1.2,.2));float d=(length(q*vec2(.86,.72))-1.0)*1.1;for(int i=0;i<4;i++){float y=(float(i)-1.5)*.66;d=min(d,s17(q,vec2(.8,y*.92),vec2(3.7-abs(float(i)-1.7)*.42,y*1.42),.27));}d=min(d,s17(q,vec2(-.3,.8),vec2(.7,2.35),.30));
      float k=(1.0-smoothstep(-.04,.20,d))*hd*(.72+.28*c3n(vBp*2.2));diffuseColor.rgb*=mix(vec3(1.0),vec3(.98,.30,.30),k*.92);}
    float b=abs(uG17.z)*step(0.0,p17.z*uG17.z);if(b>.01){vec3 d=(p17-vec3(-.2,-.35,sign(uG17.z)*uE17.z))*vec3(.45,1.0,.86);float r=length(d)+(c3n(vBp*1.8)-.5)*.5;diffuseColor.rgb*=mix(vec3(1.0),mix(vec3(.62,.36,.44),vec3(.36,.26,.52),smoothstep(1.9,1.0,r)),smoothstep(2.35,1.35,r)*b);}
    if(uG17.w>.01&&p17.x>.1){float z=abs(vBp.z)-.52+(c3n(vec3(vBp.y*1.1,li*7.0+2.0,.5))-.5)*.75,y=p17.y+2.45,L=uG17.w*(li>.5?5.2:3.4);float k=smoothstep(.36,.24,abs(z)*(1.0+.35*smoothstep(-L,-L+.8,y)))*smoothstep(.12,-.12,y)*smoothstep(-L-.45,-L,y);k=max(k,smoothstep(.62,.40,length(vec2(z,(y+L)*.8)))*smoothstep(.4,1.2,L));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.006,.010),k*.95);if(k>.4)gRgh=.18;}}
  if(uH17.z>.001){float n=c3n(vBp*.75)*.55+c3n(vBp*2.1+5.0)*.45,s=clamp(uH17.z*2.2-(1.0-clamp(vBp.y/82.0,0.0,1.0))*1.05,0.0,1.12);if(n<s)discard;float g=smoothstep(s+.075,s,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,.34,.05),g);gEmi=max(gEmi,g*2.6);}}`);};
  m.customProgramCacheKey=()=>ck.call(m)+'|gs17';return m;};}
// Werte an die Figur geben bzw. zurücknehmen
function haut17(o,W){const u=o&&o.mat&&o.mat.userData.u;if(!u||!u.uE17)return;if(!W){u.uE17.value.w=0;u.uV17.value.set(0,0,0,0);u.uH17.value.set(0,0,0,0);u.uG17.value.set(0,0,0,0);return;}u.uE17.value.w=1;u.uG17.value.set(W.rl,W.rr,W.au,W.na);u.uH17.value.set(W.hl,W.hr,W.as||0,0);u.uV17.value.set(W.sl,W.sr,W.ve,W.bl||0);}
{const _x=x32Fig;x32Fig=function(vo){const g=_x.apply(this,arguments),a=vo&&vo.mat&&vo.mat.userData.u,b=g&&g.mat&&g.mat.userData.u;if(a&&b&&a.uE17&&b.uE17)for(const k of['uG17','uH17','uV17','uE17'])b[k].value.copy(a[k].value);return g;};
 const _f=g3FigFree;g3FigFree=function(e,o){if(o&&o.g17){haut17(o,null);o.g17=0;if(o.c32)o.c32.lv=null;}return _f.apply(this,arguments);};}
// ---------- Mütze, Helm oder Schutzbrille fliegt weg: eigenes Teil aus der Figur ----------
const HUT17=/^(k_cap_|k_kepi_|k_helm_|k_gren_|k_ride_|goggle|gogglass)/;
function hut17(o){const c=o.c32,G=c.G,B=G.base||G,key=c.n+'|'+(G.vk||'');const H=G17.H||(G17.H={});if(H[key])return H[key];const I=B.ix[0],use=new Map(),J=[];let p=0;G.pt.forEach((q,k)=>{const n=q[5][0];if(HUT17.test(q[0])&&(!G.on||G.on[k])&&!/visor/.test(q[0]))for(let i=p;i<p+n;i++){let j=use.get(I[i]);if(j===undefined){j=use.size;use.set(I[i],j);}J.push(j);}p+=n;});if(!J.length)return null;
  const n=use.size,g=new T3.BufferGeometry(),src=[...use.keys()],lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],P=B.at.position.array;for(const v of src)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],P[v*3+k]);hi[k]=Math.max(hi[k],P[v*3+k]);}const M=[0,1,2].map(k=>(lo[k]+hi[k])/2);
  for(const k of['position','normal','uv','c32x']){const a=B.at[k],s=a.itemSize,A=new a.array.constructor(n*s);src.forEach((v,i)=>{for(let q=0;q<s;q++)A[i*s+q]=a.array[v*s+q]-(k==='position'?M[q]:0);});g.setAttribute(k,new T3.BufferAttribute(A,s,a.normalized));}
  const w=new Uint8Array(n*4);for(let i=0;i<n;i++)w[i*4]=255;g.setAttribute('skinIndex',new T3.BufferAttribute(new Uint8Array(n*4),4));g.setAttribute('skinWeight',new T3.BufferAttribute(w,4,true));g.setIndex(J);return H[key]={g,M,r:Math.max(hi[0]-lo[0],hi[2]-lo[2])/2,h:(hi[1]-lo[1])/2};}
// Kopfbedeckung als eigenes Teil auf dem Kopf (Mütze sitzt im Nacken, damit man die Augen sieht); lf = Lage: nach hinten, gedreht, schräg, angehoben
function hutAuf17(q,o){hutWeg17();const T_=hut17(o);if(!T_)return;const c=o.c32,n=c.n,b=new T3.Bone(),k=new T3.SkinnedMesh(T_.g,o.mat);k.add(b);k.bind(new T3.Skeleton([b],[new T3.Matrix4()]),new T3.Matrix4());k.frustumCulled=false;k.castShadow=true;G3.scene.add(k);const helm=/^k_(helm|gren|ride)/.test((c.G.pt.find((x,i)=>HUT17.test(x[0])&&(!c.G.on||c.G.on[i]))||[''])[0]);
  G17.hut={m:k,q,o,auf:1,T:T_,piv:n==='cw'?[.2,71.5,0]:n==='br'?[1.6,91.5,0]:[1.6,75.5,0],lf:{h:n==='br'?0:helm?.13:.25,d:0,s:0,y:helm?.3:.35},z:{h:n==='br'?0:helm?.13:.25,d:0,s:0},p:new T3.Vector3(),q3:new T3.Quaternion(),s:1,r:T_.r,h:T_.h,b:0};
  c32Dress(o,(c.G.vk||'')+'|ab17',(on=>r=>HUT17.test(r)||on.has(r))(new Set(c.G.pt.filter((x,i)=>c.G.on&&!c.G.on[i]).map(x=>x[0]))));o.g17=1;}
function hutSitz17(H){const o=H.o;if(!o.c32||!o.grp.visible){H.m.visible=false;return;}H.m.visible=true;const W=_m17.multiplyMatrices(o.bones[2].matrixWorld,o.c32.G.inv[2]),P=H.piv,M=H.T.M,L=H.lf;for(const k of['h','d','s'])L[k]+=(H.z[k]-L[k])*.35;_n17.makeRotationFromEuler(_e17.set(L.s,L.d,L.h,'YXZ'));_n17.setPosition(0,0,0);const v=_u17.set(M[0]-P[0],M[1]-P[1],M[2]-P[2]).applyMatrix4(_n17);_n17.setPosition(v.x+P[0],v.y+P[1]+L.y,v.z+P[2]);W.multiply(_n17);const s=_w17;W.decompose(H.p,H.q3,s);H.s=s.x;H.m.position.copy(H.p);H.m.quaternion.copy(H.q3);H.m.scale.setScalar(H.s);}
function hutAb17(vx,vy,vz){const H=G17.hut;if(!H||!H.auf)return;H.auf=0;H.q=H.q3;H.v=new T3.Vector3(vx,vy,vz);H.w=new T3.Vector3(rnd(-.12,.12),rnd(-.2,.2),-Math.sign(vx||1)*rnd(.16,.26));}
const _m17=T3?new T3.Matrix4():null,_n17=T3?new T3.Matrix4():null,_e17=T3?new T3.Euler():null;
const _q17=T3?new T3.Quaternion():null,_v17=T3?new T3.Vector3():null,_u17=T3?new T3.Vector3():null,_w17=T3?new T3.Vector3():null;
function hutTick17(){const H=G17.hut;if(!H||H.auf)return;if(!H.ruh){H.v.y-=.19;H.p.add(H.v);const w=H.w.length();if(w>1e-4)H.q.premultiply(_q17.setFromAxisAngle(_v17.copy(H.w).multiplyScalar(1/w),w));const up=_v17.set(0,1,0).applyQuaternion(H.q),b=H.h*Math.abs(up.y)+H.r*Math.sqrt(Math.max(0,1-up.y*up.y));
    if(H.p.y<b&&H.v.y<0){H.p.y=b;if(H.v.y<-.9){H.v.y*=-.34;H.v.x*=.6;H.v.z*=.6;H.w.multiplyScalar(.6);}else{H.v.set(H.v.x*.7,0,H.v.z*.7);H.w.multiplyScalar(.7);_q17.setFromUnitVectors(up,_u17.set(0,up.y<-.2?-1:1,0));_q17.slerp(_id17,.8);H.q.premultiply(_q17);if(Math.abs(up.y)>.995)H.ruh=1;}}}
  H.m.position.copy(H.p);H.m.quaternion.copy(H.q);H.m.scale.setScalar(H.s);}
const _id17=T3?new T3.Quaternion():null;
function hutWeg17(){const H=G17.hut;if(H){G3.scene.remove(H.m);H.m.skeleton.dispose&&H.m.skeleton.dispose();G17.hut=null;}}
// ---------- Geos Affenfaust: geflochtener Knoten am Seil ----------
function faust17(){const F=new FigGeo(),r=2.35,d=.60,cols=['#efe2be','#e2d0a2','#f3e9cc'];for(let a=0;a<3;a++)for(let i=-1;i<2;i++){const y=i*1.12,R=Math.sqrt(r*r-y*y);F.add(0,gTorus(R,d,7,22),i?cols[a]:'#e8582a',{p:a===0?[0,y,0]:a===1?[y,0,0]:[0,0,y],r:a===0?[Math.PI/2,0,0]:a===1?[0,Math.PI/2,0]:[0,0,0]});}F.add(0,gEll(1.9,1.9,1.9,10,8),'#a8946a');F.add(0,gCyl(.75,.9,2.2,9),'#e8582a',{p:[0,3.4,0]});const m=new T3.Mesh(F.build(),toonMat({vc:true}));m.castShadow=true;m.frustumCulled=false;return m;}
function seil17(){const N=9,F=new FigGeo();F.add(0,gCyl(.46,.46,1,8),'#e8dcb8',{p:[0,.5,0]});const im=new T3.InstancedMesh(F.build(),toonMat({vc:true}),N);im.frustumCulled=false;im.castShadow=true;const w=new T3.Color(1,1,1);for(let i=0;i<N;i++)im.setColorAt(i,w);return im;}
// Seil von A (Hand) nach B (Knoten), hängt je nach Schlaffheit durch
function seilBild17(im,A,B,dh){const n=im.count;const P=i=>{const u=i/n;return _u17.set(A.x+(B.x-A.x)*u,A.y+(B.y-A.y)*u-Math.sin(u*Math.PI)*dh,A.z+(B.z-A.z)*u);};const a=new T3.Vector3().copy(A),m=new T3.Matrix4(),q=new T3.Quaternion(),s=new T3.Vector3(),Y=new T3.Vector3(0,1,0);for(let i=1;i<=n;i++){const b=P(i).clone(),d=b.clone().sub(a),l=d.length()||.001;q.setFromUnitVectors(Y,d.multiplyScalar(1/l));m.compose(a,q,s.set(1,l*1.05,1));im.setMatrixAt(i-1,m);a.copy(b);}im.instanceMatrix.needsUpdate=true;}
// ---------- Zustand ----------
function neu17(){const f=()=>({x:0,v:0});return{n:0,st:'',t:0,d:60,w0:40,h:0,b:0,rot:0,AR:{},AL:{},hR:{},hL:{},zR:{},zL:{},O:null,kd:f(),ks:f(),kv:f(),rd:f(),rv:f(),zs:f(),jw:f(),hk:f(),hs:f(),hr:f(),sch:0,W:{rl:0,rr:0,au:0,na:0,hl:0,hr:0,sl:0,sr:0,ve:0},hut:0,ab:28,kb:0,uh:0};}
const mis17=(A,B,k)=>A.map((v,i)=>v+(B[i]-v)*k);
function zu17(A,T,D,N,p,g,a){if(!A.T){A.T=T.slice();A.D=D.slice();A.N=N.slice();A.p=p.slice();A.g=g;return A;}for(let i=0;i<3;i++){A.T[i]+=(T[i]-A.T[i])*a;A.D[i]+=(D[i]-A.D[i])*a;A.N[i]+=(N[i]-A.N[i])*a;A.p[i]+=(p[i]-A.p[i])*a;}A.g+=(g-A.g)*a;return A;}
// Bahn einer Hand: [[t,T,D,N,p,g],…]; hart=1 → beschleunigt bis zum Aufschlag
function bahn17(L,t){let i=0;while(i<L.length-2&&t>L[i+1][0])i++;const a=L[i],b=L[i+1],u=clamp((t-a[0])/Math.max(1e-6,b[0]-a[0]),0,1),k=b[6]?u*u*(1.6-.6*u):ss37(u);return[mis17(a[1],b[1],k),mis17(a[2],b[2],k),mis17(a[3],b[3],k),mis17(a[4],b[4],k),a[5]+(b[5]-a[5])*k];}
function abw17(){const M=M12;return M.e&&M.e.type==='olleslap'&&M.z17||null;}
// Kopf und Schultern beider Figuren in der Welt (letztes Bild)
const kp17=(o,v)=>o&&o.bones?kopf12(o,v):null;
// Handschellen: zwei Ringe mit Kette, baumeln im Startbild an seiner Faust
function schelle17(){const F=new FigGeo(),ring=(x,y,r)=>{F.add(0,gTorus(2.8,.44,8,24),'#ccd4de',{p:[x,y,0],r:[0,r,0],g:.85});F.add(0,gRBox(2.7,1.9,1.2,.3),'#929cab',{p:[x,y+2.5,0],r:[0,r,0],g:.8});F.add(0,gCyl(.34,.34,1.5,8),'#3a4250',{p:[x,y+2.5,0],r:[Math.PI/2,0,0]});};ring(0,-2.6,0);ring(.5,-12.6,.55);for(let i=0;i<4;i++)F.add(0,gTorus(.66,.2,6,12),'#aeb8c4',{p:[.05*i,-6.0-i*.86,0],r:[0,i%2?Math.PI/2:.2,0],g:.8});return teilG18(F);}
function schelleBild17(e){const M=M12,Z=M.z17,k=e.phase==='intro'?Z.schelle||0:0,m=F18.P.schelle;if(k<.55){if(m)m.visible=false;return;}const o=g3E.map.get(M.cop17);if(!o)return;const g=ding18('schelle',schelle17);o.grp.updateMatrixWorld(true);g.visible=true;const v=_v17.set(0,-3.2,0).applyMatrix4(o.bones[14].matrixWorld),u=(M.t+(hitstop>0?0:G3.sub||0))/60;g.position.copy(v);g.rotation.set(.30*Math.sin(u*8.4),Math.PI*.5+.5*Math.sin(u*2.2),.34*Math.sin(u*7.5+.8));if(e.pT>38&&e.pT%22===0&&Z.kl!==e.pT){Z.kl=e.pT;SFX.cuffs&&SFX.cuffs();}}
// ---------- Der Bulle: hält fest, schüttelt, deckt sich, holt aus, haut zu, taumelt ----------
function cop17(q,F,K){const M=M12,e=M.e,Z=M.z17,o=g3E.map.get(q);if(!e||!Z||!o||!o.c32)return;const D=r35Dim(o),df=K.df||0,dt=df/60,sub=hitstop>0?0:G3.sub||0,t=Z.t+sub,big=q.type==='brute',ho=g3E.map.get(P),lo=(x,y,z)=>lok12(q.x,0,q.rz,q.yaw,q.gr37||1,[x,y,z]);
  const sy=D.ank+D.leg+D.sy,kopfH=D.ank+D.leg+D.to+6.6;let hc=[big?9:4,kopfH,0];if(Z.n>2&&o.bones[2].matrixWorld.elements[13]>20){const v=kopf12(o,_v17);hc=lo(v.x,v.y,v.z);}let hh=[P.x,77,M.hz];if(ho&&Z.n>2){const v=kopf12(ho,_v17);hh=[v.x,v.y,v.z];}
  const hs=s=>{const b=ho&&ho.bones[s>0?9:12];if(b&&Z.n>2){_v17.setFromMatrixPosition(b.matrixWorld);return[_v17.x,_v17.y,_v17.z];}return[P.x+s*8.5,66,M.hz];};
  const st=e.phase==='play'?e.st:e.phase==='intro'?'rant':e.phase,si=e.side||1,sc=-si;// sc: Arm des Bullen auf der Bildseite si (seine Rechte ist im Bild links)
  const greif=c=>{const w=hs(-c),v=lo(w[0]-c*2.8,w[1]+.6,w[2]-1.2);return[v,[.93,.08,-.26*c],[.05,-.42,-.90*c],[-.25,-1,.55*c],.55];};
  // Grundhaltung: breiter Stand, Gewicht nach vorn, Kopf vorgereckt
  let O=[.03,0,0,C17.kv,.04,0,-.03,.02],R=greif(1),L=greif(-1),rate=.30,rO=.22;const bp=beatPulse(),u=K.uhr;// O = Rumpf vor/dreh/seite, Kopf vor/dreh/seite, Hüfte hoch, Hüfte vor
  Z.sch=0;F[17]+=.06;F[20]-=.06;F[15]+=.10;F[18]-=.09;
  if(big){O[0]=.42;O[3]=-.30;O[6]=-.12;O[7]=.05;}
  if(st==='rant'){const schu=e.pose==='rant'||e.phase==='intro',w=u*13;Z.sch=schu?Math.sin(w)*ss37(t/8):Math.sin(u*3)*.2;
    if(schu){R[0][0]+=Z.sch*1.7;L[0][0]+=Z.sch*1.7;O[0]+=.03+.06*Math.sin(w-.6);O[3]+=-.07+.07*Math.sin(w+1.2);O[4]=.04+.06*Math.sin(u*2.1);O[5]=.05*Math.sin(u*1.3);
      if(e.phase==='intro'){const k=1-ss37((e.pT+sub-70)/14),w2=Math.sin(u*7.5);L=[0,1,2,3].map(i=>mis17(L[i],[[15.5+.8*w2,hc[1]+(big?1:5)+1.0*Math.sin(u*5.1),-(D.sz+3.5)],[.22,.96,.05],[.80,-.20,.55],[-.45,-1,-.75]][i],k)).concat([.55+.40*k]);O[1]+=-.16*k;O[4]+=.10*k;O[0]-=.05*k;Z.schelle=k;}}
    else{const a=Math.sin(u*9.5)*2.6;R=[[17+a*.7,sy+3+a,9],[.72,.68,-.12],[.68,-.72,-.15],[-.2,-1,.7],.96];O[1]=.16;O[0]+=.06;O[3]+=.05*Math.sin(u*9.5);O[5]=-.08;}}
  else if(st==='guardL'||st==='guardR'||st==='guardB'){const kl=.6*Math.sin(u*5);const d=c=>[[hc[0]+4.8,hc[1]-3.4+kl*c,hc[2]+c*6.0],[.10,.98,-.12*c],[-.55,-.02,-.83*c],[.35,-1,.5*c],.10],b=c=>[[hc[0]+7.6,hc[1]-2.6+kl*c,hc[2]+c*3.7],[.02,.99,-.20*c],[-.92,0,-.38*c],[.3,-1,.35*c],.12];
    if(st==='guardB'){R=b(1);L=b(-1);O=[.02,0,0,-.24,0,0,-.06,-.03];rate=.42;}else{const c=st==='guardL'?1:-1;if(c>0)R=d(1);else L=d(-1);O[4]=-.16*c;O[5]=.08*c;O[1]=-.12*c;rate=.40;}if(big&&st==='guardB'){O[0]=.34;O[3]=-.05;}}
  else if(st==='wind'){const c=sc,r=e.stT-sub,k=ss37(t/9),zi=Math.sin(u*31)*.35*k,A=[[-7,hc[1]+5+zi,c*(D.sz+13)],[-.30,.86,.40*c],[.92,.20,.28*c],[-.5,-.7,.7*c],.06];let v=lo(hh[0]+si*5.4,hh[1]-1.2,hh[2]-2.4);const X=[v,[.62,.70,-.34*c],[.42,0,-.90*c],[-.3,-.7,.9*c],.05],N_=greif(c),a=r<4?clamp((4-r)/4,0,1):0,b=a*a*(1.5-.5*a);
    const H=[0,1,2,3].map(i=>mis17(mis17(N_[i],A[i],k),X[i],b)).concat([.08]);if(c>0)R=H;else L=H;O=[(big?.36:.0)-.10*k+.24*b,(-.50*k+1.02*b)*c,(.10*k-.12*b)*c,(big?-.26:C17.kv*.8),(.30*k-.62*b)*c,0,-.06-.02*k,.02-.05*k+.12*b];rate=a>0?1:.34;rO=a>0?.8:.24;Z.aus=c;Z.fw=1;}
  else if(st==='slap'){const c=sc,q0=Z.fw?0:3,x=Math.max(0,t-q0),a=q0&&t<q0?ss37(t/q0):1,k=ss37(x/6),z=ss37((x-7)/8),v=lo(hh[0]+si*5.4,hh[1]-1.2,hh[2]-2.4),E_=[[v[0]-5,v[1]-5,-c*12],[.50,.40,-.78*c],[-.40,-.1,-.90*c],[-.3,-.7,.9*c],.1],N_=greif(c);let H=[0,1,2,3].map(i=>mis17(mis17([v,[.62,.70,-.34*c],[.42,0,-.90*c],[-.3,-.7,.9*c]][i],E_[i],k),N_[i],z)).concat([.1+.4*z]);if(c>0)R=H;else L=H;
    O=[(big?.40:.12)*(1-z*.4)+.06*k*(1-z),(.52+.16*k)*(1-z)*c*a,-.06*c*(1-z),big?-.26:C17.kv*.8,(-.30-.1*k)*(1-z)*c,0,-.07,.09*(1-z)];rate=q0&&t<q0?.55:x<7?.9:.34;rO=.5;}
  else if(st==='hurt'){const a=1-ss37((t-6)/8);R[0]=mis17(R[0],[13,sy-9,15],a);L[0]=mis17(L[0],[13,sy-9,-15],a);R[1]=mis17(R[1],[.7,-.1,.55],a);L[1]=mis17(L[1],[.7,-.1,-.55],a);R[4]=L[4]=.55-.35*a;O=[big?.22:-.02,0,0,-.12,0,0,-.05,-.03];rate=.4;rO=.4;}
  else if(st==='fin0'||st==='ko'||st==='fintitle'||st==='fin'){const w=u*2.5;O=[(big?.30:.05)+.09*Math.sin(w*.8),.16*Math.sin(w*.55),.15*Math.sin(w),-.02+.16*Math.sin(w*.9+1),.20*Math.sin(w*.5+2),.24*Math.sin(w+.6),-.105-.018*Math.sin(w*1.7),.05*Math.sin(w)];R=[[7+2*Math.sin(w),D.ank+D.leg-6,D.sz+6],[.20,-.96,.05],[0,0,-1],[-.5,-.5,.6],.32];L=[[6-2*Math.sin(w+.7),D.ank+D.leg-6,-D.sz-6],[.20,-.96,-.05],[0,0,1],[-.5,-.5,-.6],.32];rate=.10;rO=.10;F[17]+=.05;F[20]-=.05;}
  if(st!=='wind'&&st!=='slap')Z.fw=0;
  // Federn der Treffer: Kopf fliegt herum, Schultern folgen, ein Schritt zurück
  fed37(Z.kd,0,13.5,.34,dt);fed37(Z.ks,0,14,.36,dt);fed37(Z.kv,0,13,.38,dt);fed37(Z.rd,0,11,.42,dt);fed37(Z.rv,0,11,.45,dt);fed37(Z.zs,0,8.5,.62,dt);fed37(Z.jw,0,27,.17,dt);
  const a=x=>df>0?1-Math.pow(1-x,df):Z.O?0:1;if(!Z.O)Z.O=O.slice();else{const k=a(rO);for(let i=0;i<8;i++)Z.O[i]+=(O[i]-Z.O[i])*k;}const o_=Z.O;
  if(Z.fin&&Z.fin.cop){if(Z.fin.cop(q,F,K,D)===false)return;}
  if(!big)F[1]=Math.max(F[1],.965);F[1]+=o_[6]-.012*bp;F[0]+=o_[7];rumpf37(F,o_[0]+Z.rv.x,o_[1]+Z.rd.x,o_[2]+Z.ks.x*.25,.35);kopf37(F,o_[3]+Z.kv.x,o_[4]+Z.kd.x,o_[5]+Z.ks.x);m35Norm(F);
  const AR=zu17(Z.AR,...R,a(rate)),AL=zu17(Z.AL,...L,a(rate));q.zR37=hand12(Z.zR,1,AR.T,AR.D,AR.N,AR.p,AR.g);q.zL37=hand12(Z.zL,-1,AL.T,AL.D,AL.N,AL.p,AL.g);if(st==='fin0'||st==='ko'||st==='fintitle'||st==='fin'){Z.zR.w=Z.zL.w=.75;}
  K.gH=.3;}
// Gesichtsausdruck des Bullen
function mimik17(o,e,Z){const st=e.phase==='play'?e.st:e.phase==='intro'?'rant':e.phase,t=Z.t,red=e.sayT>0&&st!=='hurt'&&st!=='wind',w=Math.floor(T/5)*7919%5,wund=1-e.mut/(e.mutMax||100);let x;
  if(st==='hurt')x={mouth:t<4?'o':'pain',eyes:t<9?.95:.5,brow:-.3,raise:.2};else if(st==='wind')x={mouth:'pain',brow:-1,eyes:.18,raise:-.2};else if(st==='slap')x={mouth:t<8?'open':'grin',brow:-1,eyes:.1};
  else if(/^guard/.test(st))x={mouth:red?(w%2?'talk':'frown'):'frown',brow:-.5,eyes:st==='guardB'?.55:.3,raise:.1};else if(st==='fin0'||st==='fin'||st==='ko'||st==='fintitle')x={mouth:T%80<40?'o':'talk',eyes:.62+.12*Math.sin(T*.05),brow:.5,raise:.6};
  else x=red?{mouth:w<2?'open':w<4?'talk':'pain',brow:-.95,eyes:.12+.25*wund,raise:-.1}:{mouth:'pain',brow:-.9,eyes:.15+.3*wund};fig3Expr(o,Z.fin&&Z.fin.mimik?Z.fin.mimik(x)||x:x);}
// ---------- Der Held von hinten: Hände bereit, Ohrfeige / Affenfaust / Kopfnuss ----------
function held17(o,e,F,K,nq){const M=M12,Z=M.z17,q=M.cop17,D=r35Dim(o),df=K.df||0,dt=df/60,sub=hitstop>0?0:G3.sub||0,A=osAtk(e),lo=(x,y,z)=>lok12(P.x,0,M.hz,M.yaw,1,[x,y,z]),co=q&&g3E.map.get(q),sy=D.ank+D.leg+D.sy,u=K.uhr,bp=beatPulse(),W=ST37[hero]||ST37.dimitri;
  let C=[24,75,0];if(co&&Z.n>1&&!q.dead){const v=kopf12(co,_v17);C=lo(v.x,v.y,v.z);}const h=e.phase==='play'?e.hand:null,ht=h?h.t+sub:99;if(h&&h.t>4&&Z.zC)C=Z.zC;else Z.zC=C;// während und nach dem Aufschlag bleibt der Kopf als Ziel stehen
  if(Z.fin&&Z.fin.heldF){Z.fin.heldF(o,F,K,D,lo,C,nq);return;}
  const s=h?h.side:0,blk=h&&h.res==='block',bk=s=>[C[0]-2.6,C[1]-1.9,C[2]+s*5.6];
  // Boxerstand, federt im Takt
  const du=Z.du=e.phase==='intro'?ss37((e.pT+sub-62)/40):Z.fin||e.phase==='fintitle'?Math.max(0,(Z.du===undefined?1:Z.du)-df*.12):Math.min(1,(Z.du===undefined?1:Z.du)+df*.12),ln=C17.ln*du;huft37(F,-.34);F[15]-=.10+.06*du;F[18]+=.12+.10*du;F[17]+=.05+.03*du;F[20]-=.05+.03*du;F[1]-=.045+.016*bp;const wi=Math.sin(u*2.7);F[2]+=(.022+.03*du)*wi;{const zi=((hero==='jess'?C17.hk-2.5:C17.hk)-6.4-Math.cos(ln+.08)*D.to-D.ank)/D.leg-.012*bp;F[1]+=(Math.min(F[1],zi)-F[1])*du;}const sw=Z.sch||0;F[0]+=.016*sw;rumpf37(F,.08+ln-.09*sw,-.06+.05*wi,.03*wi,.4);kopf37(F,-.20*du+.16*(Z.sch1=(Z.sch1||0)+(sw-(Z.sch1||0))*Math.min(1,df*.45)),0,.03*Math.sin(u*9)*Math.abs(sw));
  let dr=0,vor=0,sei=0,kv=0,ks=0;
  const ber=c=>A==='kopf'?(()=>{const v=q&&!q.dead?lo(q.x+c*7.4,co?sy2(co)-3.4:63,q.rz+13):[18,64,c*5];return[v,[.86,.42,-.28*c],[.30,-.50,-.80*c],[-.4,-1,.9*c],.80];})():[[10+1.1*Math.sin(u*2.7+c),sy+(c>0?-1.6:.4)+1.2*Math.sin(u*3.1+c*1.3),c*(D.sz+9.6)],[.42,.90,.05*c],[.50,.10,-.84*c],[-.35,-1,.75*c],A==='affe'?1:.14];
  let R=ber(1),L=ber(-1),rate=.34;const setz=(c,H)=>{if(c>0)R=H;else L=H;};
  if(h&&A==='hand'){const b=bk(s),H=blk?[[0,...ber(s)],[1.6,[0,C[1]+1,s*(D.sz+19)],[.30,.42,.85*s],[.95,.05,-.28*s],[-.6,-.5,.8*s],.03],[5,[b[0]-3,b[1]+1.4,b[2]+s*4.6],[.66,.62,-.12*s],[.30,0,-.95*s],[-.3,-.8,.9*s],.02,1],[8,[b[0]-9,b[1]+4,s*(D.sz+9)],[.2,.95,.2*s],[.7,0,-.7*s],[-.35,-1,.8*s],.1],[14,...ber(s)]]
      :[[0,...ber(s)],[1.6,[-3,C[1]+2,s*(D.sz+21)],[.22,.36,.90*s],[.96,.05,-.24*s],[-.6,-.4,.8*s],.02],[5,b,[.70,.62,-.30*s],[.24,0,-.97*s],[-.3,-.7,.9*s],.02,1],[8.4,[b[0]-1.5,b[1]-3.4,-s*9.5],[.58,.36,-.73*s],[-.45,0,-.89*s],[-.2,-.8,.7*s],.06],[18,...ber(s)]];
    setz(s,bahn17(H,ht));rate=1;const k=ht<1.6?ht/1.6:0,z=clamp((ht-1.6)/3.4,0,1),r=ss37((ht-8)/9);dr=s*(ht<1.6?-.46*k:-.46+(blk?.70:1.05)*z*z)*(1-r);vor=(ht<1.6?-.04*k:-.04+.30*z)*(1-r);F[0]+=.07*z*(1-r);}
  else if(h&&A==='affe'){const b=bk(s),H=[[0,...ber(s)],[1.8,[-2,C[1]+3,s*(D.sz+16)],[.1,.8,.5*s],[.8,.1,-.5*s],[-.6,-.5,.8*s],1],[5,[C[0]-13,C[1]+.5,s*11.5],[.86,.36,-.32*s],[.2,0,-.97*s],[-.3,-.7,.9*s],1,1],[8.6,[C[0]-11,C[1]-4,-s*6],[.60,.15,-.76*s],[-.4,0,-.9*s],[-.2,-.8,.7*s],1],[blk?14:18,...ber(s)]];
    setz(s,bahn17(H,ht));rate=1;const k=ht<1.8?ht/1.8:0,z=clamp((ht-1.8)/3.2,0,1),r=ss37((ht-8.5)/9);dr=s*(ht<1.8?-.44*k:-.44+.98*z*z)*(1-r);vor=(ht<1.8?-.06*k:-.06+.30*z)*(1-r);F[0]+=.06*z*(1-r);}
  else if(h&&A==='kopf'){const k=ss37(ht/2),z=ht>2?clamp((ht-2)/3,0,1):0,r=ss37((ht-7)/9),zz=z*z,ab=(1-zz)*k;vor=(-.20*ab+.20*zz)*(1-r);sei=s*(.10*ab+.05*zz)*(1-r);kv=(-.45*ab+.62*zz)*(1-r);ks=-s*.10*zz*(1-r);const zi=blk?.96:1.03;F[1]+=(-.07*ab)*(1-r)+(zi-F[1])*zz*(1-r);F[0]+=(-.07*ab+((C[0]-7.5-Math.sin(.42)*D.to-5)/D.leg-F[0])*zz*(blk?.8:1))*(1-r);F[2]+=((C[2]-s*.6)/D.leg-F[2])*zz*(1-r)*.9;F[19]+=.05*zz*(1-r);F[24]+=.5*zz*(1-r);F[22]+=.35*zz*(1-r);rate=.6;}
  if(Z.fin&&Z.fin.held){const r=Z.fin.held(o,F,K,D,{R,L,C,lo});if(r){if(r.R)R=r.R;if(r.L)L=r.L;if(r.rate)rate=r.rate;}}
  // selbst getroffen: Kopf und Schultern fliegen herum
  fed37(Z.hk,0,13,.36,dt);fed37(Z.hs,0,13,.38,dt);fed37(Z.hr,0,10,.45,dt);rumpf37(F,vor-.10*Math.abs(Z.hr.x),dr+Z.hr.x,sei+Z.hs.x*.3,.35);kopf37(F,kv,Z.hk.x-dr*.55,ks+Z.hs.x);m35Norm(F);
  const a=x=>df>0?1-Math.pow(1-x,df):Z.hR.T?0:1,AR=zu17(Z.hR,...R,a(h&&s>0||A==='kopf'?rate:Math.min(rate,.34))),AL=zu17(Z.hL,...L,a(h&&s<0||A==='kopf'?rate:Math.min(rate,.34)));nq.zR=hand12(Z.zhR||(Z.zhR={}),1,AR.T,AR.D,AR.N,AR.p,AR.g);nq.zL=hand12(Z.zhL||(Z.zhL={}),-1,AL.T,AL.D,AL.N,AL.p,AL.g);}
const sy2=o=>{const D=r35Dim(o);return D.ank+D.leg+D.sy;};
// ---------- Treffer: Blitz, Schweiß, Spucke, Zähne, Blut; Federn anstoßen ----------
const back17=(o,side)=>{const v=kopf12(o,new T3.Vector3());return v.set(v.x+side*4.6,v.y-1.8,v.z+3.2);};
function treff17(e,side,blk){const M=M12,Z=M.z17,q=M.cop17,o=g3E.map.get(q);if(!o)return;const w=back17(o,side),y2=GROUND-w.y,A=osAtk(e),ctr=e.msgC==='#ff2fd8',m=ctr?1.55:1,big=q.type==='brute'?.72:1;Z.imp=w.clone();
  if(blk){Z.ks.v+=-side*2.2;Z.kd.v+=-side*3;gzRun(w.z+5,()=>spark(w.x+side*3,y2,10,['#ffffff','#fff0b0'],2.6));for(let i=0;i<5;i++)rauch8(w.x+side*3+rnd(-2,2),w.y+rnd(-2,3),w.z+3,{r:1.6,r1:rnd(5,8),L:ri(12,20),a:.22,vx:side*rnd(.1,.6),vy:rnd(0,.5),c:'#d8ccc0'});return;}
  const k=A==='kopf'?1.15:A==='affe'?1.25:1;Z.kd.v+=-side*(A==='kopf'?7:17)*m*k*big;Z.ks.v+=-side*(-6.5)*m*big*(A==='kopf'?.3:1);Z.kv.v+=(A==='kopf'?-15:-3.6)*m*big;Z.rd.v+=-side*5.2*m*big;Z.rv.v+=-(A==='kopf'?6.5:2.6)*m*big;Z.zs.v+=(A==='kopf'?92:52)*m*big;Z.jw.v+=side*105*m;Z.wob=1;
  const W=Z.W,l=side>0;// im Bild rechts = linke Backe des Bullen (z<0)
  W[l?'rl':'rr']=Math.min(1,W[l?'rl':'rr']+.30);if(A==='hand')W[l?'hl':'hr']=1;W[l?'sl':'sr']=Math.min(1.15,W[l?'sl':'sr']+(A==='affe'?.34:.20));const wund=1-e.mut/(e.mutMax||100);if(wund>.42&&!W.au0)W.au0=l?-1:1;if(wund>.62||A==='kopf'&&e.hits>1||A==='affe'&&e.hits>2)W.na0=Math.min(1,(W.na0||0)+.45);
  gzRun(w.z+2,()=>{spark(w.x+side*1.5,y2,ctr?10:5,['#ffffff','#fff2c0','#ffd08a'],ctr?3.2:2);if(ctr)ringFx(w.x,y2,34,'#ff2fd8',.62,13);if(wund>.3&&(A==='affe'||A==='kopf'))bleed(w.x-side*3,y2+2,3,1.6);
    const n=A==='affe'?(ctr?3:Math.random()<.6?1:0):A==='kopf'?(Math.random()<.45?1:0):Math.random()<.16*m?1:0;for(let i=0;i<n;i++)parts.push({x:w.x-side*4,y:y2+2,vx:-side*rnd(1.4,3.4),vy:-rnd(1.2,3),g:.22,life:ri(40,60),max:60,c:'#f6f1e6',s:1.4,_z:w.z+3,_gz:1,_rs:1});});
  for(let i=0;i<(ctr?16:10);i++)tropf8(w.x-side*rnd(2,6),w.y+rnd(-2,3),w.z+rnd(0,3),-side*rnd(1,3.6),rnd(.3,2.4),rnd(-.4,1.3),rnd(.35,.8));
  g3Light(w.x+side*6,y2-4,w.z+16,ctr?'#ffb0f0':'#fff0d8',ctr?1.5:1,120,6,'g17t');M.ki=ctr?1.5:1;
  // Mütze oder Helm: verrutscht beim ersten Treffer, fliegt beim nächsten weg (Konter: sofort)
  const H=G17.hut;if(H&&H.auf){if(e.hits>=2||ctr){hutAb17(-side*rnd(1.1,1.9),rnd(2.6,3.4),-rnd(.1,.7));SFX.whack('soft');}else{H.z.s=-side*.34;H.z.d=-side*.42;H.z.h+=.06;}}}
// ---------- Das Spiel in der Welt ----------
ART12.olleslap={
  start(e){const M=M12,o=e.gE,kind=e.cur,big=kind==='brute';M.X=G17.x;P.x=M.X;P.y=GROUND;cam=M.X-320;M.hz=Math.max(60,Math.min(230,G17.z+(e.back?0:54)));M.yaw=Math.PI/2;M.f1=560;hutWeg17();const Z=M.z17=neu17();Z.ab=big?41:C17.ab;Z.hits=e.hits;Z.blocks=e.blocks;Z.red=0;G17.sp.length=0;
    const q=M.cop17=cop12(kind==='copw'?'cop':kind,M.X+3,M.hz-Z.ab,-Math.PI/2,{ohne37:1,shield:0,fem:kind==='copw'?1:0,c32v:o&&typeof o==='object'?c32V(o):1,bl37:.25,cop17:1});q.hak37=(F,K)=>cop17(q,F,K);
    // Raver feuern an: im Halbkreis hinter dem Bullen, nicht in Rigs, Zelten oder Wagen
    const L=[],r=rigRng(lvl*977+Math.round(M.X));let n=0;for(const[a,d]of[[-.98,124],[1.02,104],[-.70,132],[.70,128],[-.42,150],[.38,152],[-1.18,150],[1.24,112],[-.12,168]]){const x=M.X+Math.sin(a)*d*(1.15+.1*r()),z=M.hz-18-Math.cos(a)*d;if(z<-40&&typeof frei37==='function'&&!frei37(x,z))continue;if(z<28&&rigs.some(R=>Math.abs(x-R.x)<150))continue;L.push({x,z,yaw:Math.atan2(-(M.hz-20-z),M.X-x),d:.34});n++;}
    raver12(L,lvl*7+5);if(!M.fa17&&hero==='gio'){M.fa17=[faust17(),faust17()];M.se17=[seil17(),seil17()];}if(M.fa17){if(!M.grp){M.grp=new T3.Group();G3.scene.add(M.grp);}for(const m of[...M.fa17,...M.se17]){if(m.parent!==M.grp)M.grp.add(m);m.visible=false;}}M.bl17=null;},
  ende(){const M=M12,Z=M.z17;if(Z&&Z.fin&&Z.fin.ende)try{Z.fin.ende();}catch(x){}hutWeg17();if(M.fa17)for(const m of[...M.fa17,...M.se17])m.visible=false;const o=M.cop17&&g3E.map.get(M.cop17);if(o){haut17(o,null);if(o.c32)o.c32.lv=null;o.g17=0;}M.cop17=null;M.z17=null;M.fin17=null;G17.sp.length=0;},
  tick(e){const M=M12,Z=M.z17,q=M.cop17;Z.n++;const st=e.phase==='play'?e.st+(e.st==='wind'||e.st==='slap'?e.side:''):e.phase;if(st!==Z.st){Z.st=st;Z.t=0;Z.d=e.stT;}else Z.t++;
    Z.stop=0;if(e.hits>Z.hits){Z.hits=e.hits;treff17(e,e.last,0);M.jub=24;}if(e.blocks>Z.blocks){Z.blocks=e.blocks;treff17(e,e.hand?e.hand.side:1,1);}
    if(e.red>Z.red&&e.phase==='play'){const s=e.side||1;Z.hk.v+=-s*13;Z.hs.v+=s*6;Z.hr.v+=-s*5;const h=g3E.map.get(P);if(h){const v=kopf12(h,_v17);const X=v.x+s*5,Y=v.y-1,z=v.z-2;gzRun(z,()=>spark(X,GROUND-Y,12,['#ffffff','#ffd0c0'],3));for(let i=0;i<7;i++)tropf8(X,Y,z,-s*rnd(.8,2.6),rnd(.3,2),rnd(-.8,.8),rnd(.3,.6));}M.ki=1.2;}Z.red=e.red;
    const W=Z.W;for(const k of['hl','hr'])if(W[k]>0)W[k]=Math.max(.42,W[k]-.004);if(W.au0)W.au+=(W.au0*.9-W.au)*.02;if(W.na0)W.na+=(W.na0-W.na)*.018;
    if(q&&!q.dead&&!(Z.fin&&Z.fin.frei)){q.x=M.X+3;q.rz=M.hz-Z.ab-clamp(Z.zs.x,-2,9);q.st='walk';}
    if(e.phase==='fin'&&Z.fin&&Z.fin.tick)Z.fin.tick(e.fin.t,e,q,Z);else if(e.phase==='fintitle'&&Z.fin&&Z.fin.nach)Z.fin.nach(e.finT,e,q,Z);
    hutTick17();if(!Z.fin&&(X32.gibs.length||X32.fo.length))gib17();
    // Schüttelt er den Helden, staubt es an den Füßen
    if(Math.abs(Z.sch)>.9&&M.t%6===0)rauch8(P.x+rnd(-9,9),1.5,M.hz-6+rnd(-6,6),{r:2,r1:rnd(6,9),L:ri(20,34),a:.2,vx:rnd(-.4,.4),vy:rnd(.1,.4),c:'#6a5e5a'});},
  kam(C,e){const M=M12,Z=M.z17,X=M.X,z=M.hz,sub=hitstop>0?0:G3.sub||0,t=M.t+sub,q=e.phase==='intro'?ss37((e.pT+sub-74)/36):1,ki=clamp(M.ki||0,0,1.6),s=Math.sin(t*.017),s2=Math.sin(t*.0113+1),big=e.cur==='brute'?1:0;
    const c=C17,sl=Z.sl=(Z.sl||0)+(((e.phase==='play'&&e.hand)?e.hand.side:0)-(Z.sl||0))*.09;C.eye.set(mische12(X+100+16*big,X+c.ex+2.2*s+sl*3,q),mische12(61+6*big,c.ey+7*big+1.2*s2,q),mische12(z+44,z+c.ez+8*big,q));C.at.set(mische12(X-20,X+c.ax-sl*.6,q),mische12(58+7*big,c.ay+7*big,q),mische12(z+15+2*big,z+c.az-6*big,q));C.fov=mische12(40,c.fov,q)-1.6*ki;C.roll=Math.sin(t*1.9)*.008*ki;C.near=4;
    M.foc=C.eye.distanceTo(NAH12.a.set(X,72,z-Z.ab));M.f1=mische12(560,300,q);if(Z.fin&&Z.fin.kam)Z.fin.kam(C,(e.phase==='fintitle'?Z.fin.e:0)+(e.phase==='fin'?e.fin.t:e.finT||0)+sub,e,M,Z);
    const b=((Math.floor(beatPos())%4)+4)%4,F=['#ff2f7a','#00e5ff','#b040ff','#ffb020'],bp=beatPulse();g3Light(X+52,GROUND-116,z+34,'#ffe8d2',1.05,250,4,'g17k');g3Light(X-74,GROUND-96,z-Z.ab-46,F[b],1.0+bp*1.6,230,4,'g17a');g3Light(X+84,GROUND-92,z-Z.ab-52,F[(b+1)%4],1.0+bp*1.6,230,4,'g17b');},
  held(o,e){const M=M12,q=M.cop17,co=q&&g3E.map.get(q),v=co&&!q.dead?kopf12(co,_w17):_w17.set(M.X,60,M.hz-30);const nq={art:'steh',stil:0,S:ST37[hero]||ST37.dimitri,yaw:M.yaw,ue:.2,blick:[v.x,v.y,v.z],bw:.85,hak:(F,K)=>held17(o,e,F,K,nq)};npc37(o,P,nq);const Z=M.z17,h=e.hand;fig3Expr(o,e.red>14?{mouth:'pain',eyes:.8,brow:-.4}:h?{mouth:'open',brow:-.9,eyes:.1}:e.phase==='intro'?{mouth:e.pT%46<23?'pain':'open',brow:-.7,eyes:.15}:{mouth:'pain',brow:-.8,eyes:.12});if(Z.fin&&Z.fin.heldBild)Z.fin.heldBild(o,e);},
  bild(e){const M=M12,Z=M.z17,ho_=g3E.map.get(P);if(ho_)ho_.grp.updateMatrixWorld(true);M.grp.visible=true;const los=e.phase==='fin'||e.phase==='fintitle';schelleBild17(e);raverBild12(r=>M.jub>0||los?{art:'jubel',stil:r.p,mund:'laugh'}:{art:r.p%4===1?'red':'tanz',stil:r.p%4===1?r.p:[11,2,3,12][r.p%4],amp:1.05,mund:'laugh',blick:[M.X,70,M.hz-14]});
    // Affenfäuste an ihren Seilen
    if(M.fa17){const oF=Z.fin&&Z.fin.ohneFaust,ho=g3E.map.get(P);for(let i=0;i<2;i++){const m=M.fa17[i],l=M.se17[i],an=hero==='gio'&&!(typeof oF==='function'?oF(i?1:-1):oF);m.visible=l.visible=an&&!!ho;if(!an||!ho)continue;faustBild17(e,ho,i?1:-1,m,l);}}
    if(Z.fin&&Z.fin.bild)Z.fin.bild(e);}};
// Knoten: kreist neben der Hand, beim Schlag schwingt er am gestreckten Seil genau auf die Backe
function faustBild17(e,ho,s,m,l){const M=M12,Z=M.z17,q=M.cop17,co=q&&g3E.map.get(q),sub=hitstop>0?0:G3.sub||0,B=Z['fb'+s]||(Z['fb'+s]={p:null,ph:s>0?0:2.2});ho.grp.updateMatrixWorld(true);const H=_v17.setFromMatrixPosition(ho.bones[s>0?11:14].matrixWorld).clone(),t=M.t+sub,h=e.phase==='play'&&e.hand&&e.hand.side===s?e.hand:null;H.y-=.5;let z,dh=1.2;const w=t*.30+B.ph,L=13.5,kr=new T3.Vector3(H.x+s*(3.5+1.2*Math.sin(w*.5)),H.y+Math.sin(w)*L*.86,H.z-Math.cos(w)*L*.86+1);z=kr;
  if(Z.fin&&Z.fin.faust){const r=Z.fin.faust(s,H,t);if(r){z=r;dh=.4;}}
  else if(h){const ht=h.t+sub,k=co&&!q.dead?kopf12(co,_w17):_w17.set(M.X,74,M.hz-28),C=[k.x+s*6.4,k.y-1.6,k.z+3],P_=[[0,kr.x,kr.y,kr.z],[1.8,H.x+s*9,H.y+5,H.z+11],[5,...C],[8.6,...(h.res==='block'?[C[0]+s*12,C[1]+6,C[2]+8]:[C[0]-s*21,C[1]-4,C[2]+4])],[18,kr.x,kr.y,kr.z]];let i=0;while(i<P_.length-2&&ht>P_[i+1][0])i++;const a=P_[i],b=P_[i+1],u=clamp((ht-a[0])/(b[0]-a[0]),0,1),v=i===1?u*u:ss37(u);z=new T3.Vector3(a[1]+(b[1]-a[1])*v,a[2]+(b[2]-a[2])*v,a[3]+(b[3]-a[3])*v);dh=ht>4&&ht<9?.2:1;}
  if(!B.p)B.p=z.clone();else B.p.lerp(z,h?1:.7);m.position.copy(B.p);const d=_u17.copy(H).sub(B.p).normalize();m.quaternion.setFromUnitVectors(_w17.set(0,1,0),d);seilBild17(l,H,_w17.copy(B.p).addScaledVector(d,3.9).clone(),dh);}
// ---------- Bild: Bulle nach allen anderen Schichten: Hände frei, Gesicht, Haut-Werte ----------
{const _ge=g3Enemy;g3Enemy=function(e){const r=_ge.apply(this,arguments);if(!e||!e.cop17||!M12.zeich)return r;try{const M=M12,Z=M.z17,o=g3E.map.get(e),v=M.e;if(!o||!Z||!v||!o.c32)return r;fig3HideItems(o);if(!e.dead)mimik17(o,v,Z);if(!Z.hut&&!e.dead){Z.hut=1;try{hutAuf17(e,o);}catch(err){if(!G17.err++)console.warn('Mütze',err);}}const W=Z.W,sub=hitstop>0?0:G3.sub||0;W.ve=clamp(Z.jw.x,-1.7,1.7);haut17(o,W);
    // Aufschlag: die getroffene Backe wird eingedrückt
    const h=v.phase==='play'&&v.hand;if(h&&h.res==='hit'&&h.t<8){const u=o.mat.userData.u.uV17.value,k=1-clamp((h.t+sub-5)/3,0,1);if(h.side>0)u.x-=1.5*k;else u.y-=1.5*k;}
    o.g17=1;o.grp.updateMatrixWorld(true);if(G17.hut&&G17.hut.auf)hutSitz17(G17.hut);if(Z.fin&&Z.fin.copBild)Z.fin.copBild(e,o,v,Z);}catch(err){if(!G17.err++)console.warn('Griff',err);}return r;};}
// Schweif der schlagenden Hand
FX3.pre.push(()=>{const M=M12,Z=abw17();if(!M.zeich||!Z)return;const e=M.e,h=e.phase==='play'&&e.hand,ho=g3E.map.get(P),A=osAtk(e),S=G17.sp;if(h&&ho&&A!=='kopf'&&h.t<9&&h.res!=='block'){const p=A==='affe'&&M.fa17?M.fa17[h.side>0?1:0].position:_v17.set(0,-5.5,0).applyMatrix4(ho.bones[h.side>0?11:14].matrixWorld);S.push([p.x,p.y,p.z]);while(S.length>9)S.shift();}else if(S.length)S.shift();
  const n=S.length;for(let i=1;i<n;i++){const a=S[i-1],b=S[i],k=i/n;if(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<.6)continue;be9(a[0],a[1],a[2],b[0],b[1],b[2],1.2+3.6*k,'#dfeaff',.26*k*k);}
  // Sterne kreisen um den K.-o.-Kopf
  const q=M.cop17,o=q&&g3E.map.get(q);if(o&&!q.dead&&(e.phase==='fin0'||e.phase==='fin'&&Z.fin&&Z.fin.stern&&Z.fin.stern(e.fin.t))){const k=kopf12(o,_v17),t=M.t*.085;for(let i=0;i<5;i++){const a=t+i*TAU/5,x=k.x+Math.cos(a)*11,z=k.z+Math.sin(a)*11,y=k.y+10+1.2*Math.sin(a*2+t);stern17(x,y,z,1.7+.35*Math.sin(t*5+i),i%2?'#ffffff':'#ffd23a',.95);}}});
// ein vierzackiger Lichtstern
function stern17(x,y,z,r,col,a){be9(x-r*1.5,y,z,x+r*1.5,y,z,r*.42,col,a);be9(x,y-r*1.5,z,x,y+r*1.5,z,r*.42,col,a);pu9(x,y,z,r*.55,col,a*.8,0,0,0);}
// abgetrennte Teile und Fontänen laufen auch außerhalb des Rig-Sturms
function gib17(){for(const F of X32.fo)x32FoTick(F);X32.fo=X32.fo.filter(F=>!F.dead);for(const G of X32.gibs.slice())x32GibTick(G);}
{const _u=x32Upd;x32Upd=function(){if(abw17())return;return _u.apply(this,arguments);};}
// ---------- Einhängen ----------
{const _s=startGrabBrawl;startGrabBrawl=function(o){G17.x=P.x;G17.z=RS.on?RS.hz:6;_s.apply(this,arguments);if(ev&&ev.type==='olleslap'&&ev.F&&ev.F.grab)los12();};
 const _u=updOlleSlap;updOlleSlap=function(){_u.apply(this,arguments);if(ev&&ev.type==='olleslap')tick12();};
 const _d=drawOlleSlapScene;drawOlleSlapScene=function(){if(an12())try{bild12();G3.drew=true;return;}catch(err){fehler12(err);}return _d.apply(this,arguments);};
 const _h=drawOlleSlapHUD;drawOlleSlapHUD=function(){if(!an12())return _h.apply(this,arguments);griffHUD17(ev);};
 // Jess haut im neuen Griff-Kampf mit der flachen Hand zu (wie schon im Duell gegen die Olle)
 const _o=osAtk;osAtk=function(e){const a=_o.apply(this,arguments);return a==='dildo'&&e&&e.F&&e.F.grab&&an12()?'hand':a;};}
// ---------- Anzeige ----------
function hand17(c,x,y,s,sp,col){c.save();c.translate(x,y);c.scale(sp?-s:s,s);c.rotate(-.12);c.fillStyle=col;rrPath(c,-9,-5,18,19,7);c.fill();for(let i=0;i<4;i++){rrPath(c,-9+i*4.7,[-19,-23,-22,-17][i],3.9,24,1.95);c.fill();}c.save();c.translate(8,8);c.rotate(.85);rrPath(c,-2,-17,4.6,19,2.3);c.fill();c.restore();c.restore();}
function griffHUD17(e){const c=ctx,M=M12,Z=M.z17,xl=UI11.xl,xr=UI11.xr;if(!Z)return;
  if(e.phase==='intro'){karte12('GEPACKT!','#ff2f7a',e.F.intro,110);return;}
  const q=M.cop17,o=q&&g3E.map.get(q),spiel=e.phase==='play',Pr=(x,y,z)=>kcProj(x,y,z),k=o&&!q.dead?kopf12(o,_v17).clone():null,kp=k&&Pr(k.x,k.y,k.z);
  // Bulle: Name und Kraft in der Mitte oben
  if(spiel||e.phase==='fin0'){const w=380,x=640-w/2,y=UI11.py+10,f=e.mut/(e.mutMax||100);Z.geist=Z.geist===undefined?f:Z.geist+(f-Z.geist)*.05;txt(SAY_NAME[e.F.who]||'POLIZIST',x,y,11,'#ffffff','left');if(e.counters)txt(e.counters+' '+tr('KONTER'),x+w,y,9,'#ff8ae8','right');uiBar(x,y+14,w,9,Math.max(f,Z.geist),'#ffffff');if(f>0){c.save();const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#ff2f7a');g.addColorStop(1,'#ff7a4a');c.fillStyle=g;rrPath(c,x,y+14,Math.max(9,w*f),9,4.5);c.fill();c.restore();}}
  // Sprechblase des Bullen
  if(e.sayT>0&&kp&&e.say&&!(spiel&&e.st==='wind')){c.save();c.globalAlpha=Math.min(1,e.sayT/12);bubble(trSay(e.F.who,e.say),clamp(kp.x+262,xl+300,xr-250),clamp(kp.y-120,196,340));c.restore();}
  if(e.phase==='fin0'){const p=1+Math.sin(T*.25)*.05;c.save();c.translate(640,556);c.scale(p,p);c.shadowColor='#ff1744';c.shadowBlur=26;txt('FINISHER!',0,0,46,T%16<8?'#ffffff':'#fff200');c.restore();if(T%36<26)txt('TIPPEN ODER TASTE FÜR DEN FINISHER',640,614,12,'#ffffff');}
  if(e.combo>=2&&spiel){const s=1+Math.max(0,(e.msgT-40)/10)*.35;c.save();c.translate(xr-112,430);c.scale(s,s);txt('x'+e.combo,0,0,Math.min(44,24+e.combo*2),'#ff5ae8');c.restore();txt('KOMBO',xr-112,466,10,'#ffffff');}
  if(e.msgT>0&&e.msg&&e.phase!=='fin'&&e.phase!=='fintitle'){const s=1+Math.max(0,(e.msgT-42)/8)*.45,a=Math.min(1,e.msgT/10);let z=30;c.font=z+'px '+FONT;while(z>14&&c.measureText(tr(e.msg)).width>430){z--;c.font=z+'px '+FONT;}c.save();c.globalAlpha=a;c.translate(clamp((kp?kp.x:640)+(e.msgX?e.msgX*270:-300),xl+240,xr-240),e.msgX?(kp?clamp(kp.y+6,200,420):300):380);c.scale(s,s);c.shadowColor=e.msgC;c.shadowBlur=16;txt(e.msg,0,0,z,e.msgC);c.restore();}
  if(e.red>0){const a=e.red/26,g=c.createRadialGradient(640,360,230,640,360,820);g.addColorStop(0,'rgba(255,20,40,0)');g.addColorStop(1,'rgba(255,16,36,'+(.72*a)+')');c.fillStyle=g;c.fillRect(xl-60,0,xr-xl+120,720);}
  if(!spiel)return;
  // Ringe: freie Backe weiß, beim Ausholen läuft der rote Ring an seiner Faust zu
  const st=e.st,frei=st==='guardB'?[]:st==='guardL'?[1]:st==='guardR'?[-1]:[-1,1];if(k&&st!=='hurt'&&st!=='slap')for(const s of frei){const p=Pr(k.x+s*4.4,k.y-1.6,k.z+4),r=31+2.5*Math.sin(T*.2);c.save();c.globalAlpha=(st==='wind'?.95:frei.length===1?.85:.42);c.lineWidth=3;c.strokeStyle=st==='wind'?'#ff2fd8':'#ffffff';c.beginPath();c.arc(p.x,p.y,r,0,TAU);c.stroke();c.restore();}
  if(st==='wind'&&o){const b=o.bones[e.side<0?11:14],v=_v17.set(0,-4,0).applyMatrix4(b.matrixWorld),p=Pr(v.x,v.y,v.z),f=clamp(e.stT/Math.max(1,Z.d),0,1),r=30+70*f;c.save();c.lineWidth=5;c.strokeStyle=T%8<4?'#ff2030':'#fff200';c.beginPath();c.arc(p.x,p.y,r,0,TAU);c.stroke();c.globalAlpha=.5;c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,30,0,TAU);c.stroke();c.restore();if(T%14<10){c.save();c.shadowColor='#ff1744';c.shadowBlur=20;txt('KONTERN!',640,590,30,'#ffffff');c.restore();}}
  else if(st==='guardB')txt('VOLLE DECKUNG · WARTEN!',640,600,15,'#ffb06a');
  // Tasten
  for(const s of[-1,1]){const x=s<0?xl+112:xr-112,y=592,an=e.hand&&e.hand.side===s?1-e.hand.t/18:0,ok=frei.includes(s),col=st==='wind'?'#ff2fd8':ok?(s<0?'#ff2f7a':'#00e5ff'):'#7a6c8a',R=66,zu=!ok&&st!=='hurt'&&st!=='slap';c.save();c.translate(x,y);const g=1-an*.07;c.scale(g,g);c.beginPath();c.arc(0,0,R,0,TAU);c.fillStyle='rgba(8,3,20,.52)';c.fill();c.globalAlpha=zu?.10:.16+an*.7+(st==='wind'?.14*(T%10<5?1:0):0);c.fillStyle=col;c.fill();c.globalAlpha=zu?.55:1;c.lineWidth=st==='wind'?4:2.6;c.strokeStyle=col;c.stroke();hand17(c,0,-9,1.12,s>0,'#ffffff');txt(s<0?'LINKS':'RECHTS',0,42,8,'#ffffff');if(zu){c.globalAlpha=.9;c.lineWidth=5;c.strokeStyle='#ff3a5a';c.beginPath();c.moveTo(-34,-34);c.lineTo(34,34);c.stroke();}c.globalAlpha=1;if(!isTouch)txt(s<0?'◄ / A':'► / D',0,-R-14,10,col);c.restore();}}
