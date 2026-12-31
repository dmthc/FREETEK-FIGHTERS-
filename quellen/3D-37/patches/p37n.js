// ================= Stand 3D-37 · Teil 14: BLUT IM STOFF =================
// Treffer hinterlassen echte Flecken auf Uniform und Haut: Einschussloch, dunkler nasser Fleck, Läufer nach unten, Spritzer rundherum. Gemalt wird direkt im Figuren-Shader,
// in der Ruhelage der Figur – deshalb bleibt jeder Fleck auch beim Laufen, Fallen und Liegen genau an seiner Stelle. (Vorher: glatte rote Kugeln auf der Brust.)
const WU14={N:6,typ:{cm:1,cw:1,br:1},err:0,R:[]};
{const _c=c32Mat;c32Mat=function(n,o){const m=_c.apply(this,arguments);if(!WU14.typ[n]||!m.userData.u)return m;const L=[];for(let i=0;i<WU14.N;i++)L.push(new T3.Vector4(0,0,0,0));Object.assign(m.userData.u,{uWu:{value:L},uWn:{value:0}});
  const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,R){ob.call(this,sh,R);const a='gAO=gNM.b;}';if(sh.fragmentShader.indexOf(a)<0||sh.fragmentShader.indexOf('uniform float uNk;')<0)return;
    sh.fragmentShader=sh.fragmentShader.replace('uniform float uNk;','uniform float uNk;uniform vec4 uWu[6];uniform float uWn;').replace(a,a+`
if(uWn>.5){float wb=0.0,wk=0.0,wn=0.0;vec3 wp=vBp+vec3(c3n(vBp*.80)-.5,c3n(vBp*.80+9.0)-.5,c3n(vBp*.80+17.0)-.5)*2.4+(c3n(vBp*2.7+3.0)-.5)*.9;float fa=c3n(vec3(vBp.x*1.6,vBp.y*.09,vBp.z*1.6)+4.0);
  for(int i=0;i<6;i++){vec4 w=uWu[i];if(w.w>.01){vec3 d=wp-w.xyz,e=vBp-w.xyz;float s=length(d)/w.w,u=-e.y/w.w;wb=max(wb,1.0-smoothstep(.78,1.0,s));
    wb=max(wb,step(0.0,u)*(1.0-smoothstep(1.2,2.7,u+(fa-.5)*2.0))*smoothstep(.50,.58,fa)*(1.0-smoothstep(.55,.95,length(e.xz)/w.w)));
    wn=max(wn,(1.0-smoothstep(1.1,2.3,length(e)/w.w))*smoothstep(.76,.80,c3n(vBp*2.3+float(i)*3.7)));
    wk=max(wk,1.0-smoothstep(.16,.24,(length(e)+(c3n(vBp*4.0)-.5)*.5)/w.w));}}
  float wt=max(wb,wn);vec3 bl=mix(vec3(.085,.004,.007),vec3(.20,.008,.012),c3n(vBp*1.1+2.0));
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(bl,bl*(diffuseColor.rgb*3.0+.25),.35),wt*.94);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.001,.002),wk);if(wt>.35)gRgh=.30;}`);};
  m.customProgramCacheKey=()=>ck.call(m)+'|wu14';return m;};}
// ---------- Trefferpunkt auf der Haut finden ----------
// Stichprobe der sichtbaren Punkte einer Figur (Lage in Ruhe, stärkster Knochen)
function probe14(geo){const c=geo.userData.wu14;if(c&&c.ix===geo.index)return c;const p=geo.attributes.position,si=geo.attributes.skinIndex,sw=geo.attributes.skinWeight,ix=geo.index;if(!p||!si||!sw||!ix)return null;
  const N=Math.min(1500,Math.floor(ix.count/3)),st=ix.count/N,P=new Float32Array(N*3),B=new Uint8Array(N);
  for(let i=0;i<N;i++){const v=ix.getX(Math.floor(i*st));P[i*3]=p.getX(v);P[i*3+1]=p.getY(v);P[i*3+2]=p.getZ(v);let b=si.getX(v),w=sw.getX(v);if(sw.getY(v)>w){w=sw.getY(v);b=si.getY(v);}if(sw.getZ(v)>w){w=sw.getZ(v);b=si.getZ(v);}if(sw.getW(v)>w)b=si.getW(v);B[i]=b;}
  return geo.userData.wu14={P,B,N,ix};}
const _w14m=T3?new T3.Matrix4():null,_w14v=T3?new T3.Vector3():null;
// nächster sichtbarer Punkt zum Strahl p + t·d (Weltkoordinaten, y nach oben); raus = Austrittsseite. Ergebnis: Lage in Ruhe
function strahl14(o,x,y,z,dx,dy,dz,raus){const geo=o.mesh.geometry,S=probe14(geo);if(!S)return null;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;const sk=o.mesh.skeleton,M=[];let best=1e9,bi=-1;
  for(let i=0;i<S.N;i++){const b=S.B[i];let m=M[b];if(!m){const k=sk.bones[b];if(!k)continue;m=M[b]=new T3.Matrix4().multiplyMatrices(k.matrixWorld,sk.boneInverses[b]);if(Math.abs(k.scale.x)<.05)m.weg=1;}if(m.weg)continue;
    const e=m.elements,X=S.P[i*3],Y=S.P[i*3+1],Z=S.P[i*3+2],wx=e[0]*X+e[4]*Y+e[8]*Z+e[12]-x,wy=e[1]*X+e[5]*Y+e[9]*Z+e[13]-y,wz=e[2]*X+e[6]*Y+e[10]*Z+e[14]-z,t=wx*dx+wy*dy+wz*dz,q=wx*wx+wy*wy+wz*wz-t*t,s=Math.max(0,q-3)*1.5+(raus?-t:t);
    if(s<best){best=s;bi=i;}}
  return bi<0?null:[S.P[bi*3],S.P[bi*3+1],S.P[bi*3+2]];}
function fleck14(e,p,r,wachs){if(!p||!e)return;const h14=e.gr14||(e.gr14=e.type==='brute'?1.22:1);if(p[1]>33*h14&&p[1]<46*h14&&Math.abs(p[2])<5&&Math.abs(p[0])<11)p=[p[0],p[1]+13*h14,p[2]];const L=e.wu14||(e.wu14=[]);for(const w of L)if(Math.hypot(w.x-p[0],w.y-p[1],w.z-p[2])<w.r*.55){w.r=Math.min(w.r*1.12+r*.12,8);return;}const w={x:p[0],y:p[1],z:p[2],r,t0:T,g:wachs||0};if(L.length<WU14.N)L.push(w);else{let k=0;for(let i=1;i<L.length;i++)if(L[i].r<L[k].r)k=i;L[k]=w;}}
// Treffer an der Figur e aus Richtung d (Weltkoordinaten; y nach oben)
function wunde14(e,x,y,z,dx,dy,dz,r,durch){try{const o=g3E.map.get(e);if(!o||!o.c32||!o.mat.userData.u.uWu)return;fleck14(e,strahl14(o,x,y,z,dx,dy,dz,0),r);if(durch)fleck14(e,strahl14(o,x,y,z,dx,dy,dz,1),r*1.25);}catch(err){if(!WU14.err++)console.warn('Wunde',err);}}
// verteilt über den Körper (Explosion, Schrot, Prügel); hals = Kragen durchtränkt, wenn der Kopf weg ist
function wunden14(e,n,r){for(let i=0;i<n;i++){const a=rnd(0,TAU),y=GROUND-e.y+rnd(26,64)*(e.gr37||1);wunde14(e,e.x,y,e.rs?e.rz:z37(e),Math.cos(a),rnd(-.2,.2),Math.sin(a),r*rnd(.75,1.25));}}
function kragen14(e){const o=g3E.map.get(e),y=o&&o.J&&o.J.neck?-o.J.neck.y:68.5;fleck14(e,[3.4,y-4,1.2],6.4);fleck14(e,[-2.4,y-3,-1.4],5.6);}
{const _de=damageEnemy;damageEnemy=function(e,dmg,head,dir,src,hx,hy){const vor=e&&!e.dead,r=_de.apply(this,arguments);if(!vor||!G3.on||!WU14.typ||!X32_TYPES[e.type]||src==='burn'||e.gone)return r;
    const rs=!!e.rs,z=rs?e.rz:z37(e),y=GROUND-(hy===undefined?e.y-e.h*.6:hy),nah=src==='melee'||src==='stone'||src==='mv';let dx=dir||1,dz=0;if(rs){dx=e.x-P.x;dz=e.rz-RS.hz;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;}
    if(src==='laser'&&T%12)return r;if(src==='blast')wunden14(e,3,3);else if(nah){if(head||Math.random()<.5)wunde14(e,e.x+rnd(-1,1),GROUND-e.y+(e.type==='brute'?90:73)*(e.gr37||1)+rnd(-2,2),z+rnd(-2,2),dx,0,dz,rnd(1.5,2.3));}
    else wunde14(e,e.x,y,z+rnd(-5,5),dx,rnd(-.08,.08),dz,Math.min(4.6,rnd(1.9,2.6)+dmg*.03),dmg>=24);
    return r;};}
{const _ke=killEnemy;killEnemy=function(e,how){const r=_ke.apply(this,arguments);try{if(e&&X32_TYPES[e.type]&&!e.gone){if(how==='head'||how==='rip')kragen14(e);else if(how==='fall'&&!(e.wu14&&e.wu14.length>1))wunde14(e,e.x,GROUND-e.y+50*(e.gr37||1),(e.rs?e.rz:z37(e))+rnd(-3,3),e.kdir||1,0,0,4,1);if(e.wu14)for(const w of e.wu14){w.g=.35;w.t1=T;}}}catch(err){}return r;};}
// ---------- je Bild: Flecken wachsen, Werte an den Shader ----------
{const _ge=g3Enemy;g3Enemy=function(e){const r=_ge.apply(this,arguments),o=e&&g3E.map.get(e),u=o&&o.mat&&o.mat.userData.u;if(!u||!u.uWu)return r;const L=e.wu14;if(!L||!L.length){u.uWn.value=0;return r;}
    u.uWn.value=L.length;const V=u.uWu.value;for(let i=0;i<V.length;i++){const w=L[i];if(!w){V[i].w=0;continue;}const a=T-w.t0;V[i].set(w.x,w.y,w.z,w.r*(.42+.58*(1-Math.exp(-Math.max(0,a)/34)))*(1+(w.g||0)*(1-Math.exp(-Math.max(0,T-(w.t1||T))/90))));}return r;};}
{const _ff=g3FigFree;g3FigFree=function(ent,o){const u=o&&o.mat&&o.mat.userData.u;if(u&&u.uWn)u.uWn.value=0;return _ff.apply(this,arguments);};}
// Rig-Sturm: Schaden sichtbar (statt der Kugeln): Flecken auf Brust, Bauch, Schulter, Gesicht je nach verlorener Kraft; abgetrennte Teile nehmen ihre Flecken mit
const WU14S=[[8.5,57,-3,2.6],[8.5,47,3,2.3],[6,76,2.4,1.7],[8.6,62,4.5,2.2],[8,41,-3.5,2.6],[7.4,72,-1,1.6]];
x32Wounds=function(o,e){const f=e.maxHp>0?clamp(1-Math.max(0,e.hp)/e.maxHp,0,1):0,n=e.dead?5:Math.min(5,Math.floor(f*6)),k=e.w14n||0;if(n<=k||!o.c32)return;e.w14n=k+1;const q=WU14S[(k+(e.id||0))%WU14S.length],s=(o.P.hipY+o.P.torso)/63.2||1;try{const S=probe14(o.mesh.geometry);let b=1e9,bi=-1;
    for(let i=0;i<S.N;i++){const d=(S.P[i*3]-q[0]*1.3)**2+(S.P[i*3+1]-q[1]*s)**2+(S.P[i*3+2]-q[2])**2;if(d<b){b=d;bi=i;}}if(bi>=0)fleck14(e,[S.P[bi*3],S.P[bi*3+1],S.P[bi*3+2]],q[3]*rnd(.85,1.2));}catch(err){if(!WU14.err++)console.warn('Wunde',err);}};
{const _xf=x32Fig;x32Fig=function(vo){const g=_xf.apply(this,arguments),a=vo&&vo.mat&&vo.mat.userData.u,b=g&&g.mat&&g.mat.userData.u;if(a&&b&&a.uWu&&b.uWu){b.uWn.value=a.uWn.value;a.uWu.value.forEach((v,i)=>b.uWu.value[i].copy(v));}return g;};}
// ---------- Stümpfe: Fleisch, Knochen, zerrissener Stoff ----------
function fleisch14(F,r,rn,o){o=o||{};const k=r/3.1;F.add(0,gEll(r*.98,1.3*k,r*.94,16,8),'#4c0710',{p:[0,.3*k,0],g:.9});
  for(let i=0;i<(o.n||15);i++){const a=i*2.4+rn()*.5,q=r*Math.sqrt((i+.4)/(o.n||15))*.86,h=.45+rn()*.7;F.add(0,gEll((.75+rn()*.75)*k,h*k,(.6+rn()*.6)*k,8,6),['#7d0c17','#5e0911','#981a25','#41060b','#8a3a30'][i%5],{p:[Math.cos(a)*q,(1.0+rn()*.5)*k,Math.sin(a)*q],r:[rn()*.8,rn()*3,rn()*.8],g:.9});}
  const kn=o.kn||[[0,0,.9]];for(const c of kn){F.add(0,gCyl(c[2]*k*.82,c[2]*k,2.3*k,9),'#cdbb98',{p:[c[0]*k,1.5*k,c[1]*k],r:[.12,0,.14]});F.add(0,gCyl(c[2]*k*.42,c[2]*k*.42,.12*k,8),'#3c070c',{p:[c[0]*k-.17*k,2.66*k,c[1]*k+.14*k],r:[.12,0,.14]});}
  const nf=o.f||17;for(let i=0;i<nf;i++){const a=i/nf*TAU+rn()*.25,l=(.25+rn()*rn()*1.5)*k,b=(.5+rn()*.45)*k,c=Math.cos(a),n=Math.sin(a),R=r*(o.R||1.03),e=(rn()-.35)*.5*k,g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute([c*R-n*b,-1.1*k,n*R+c*b,c*R+n*b,-1.1*k,n*R-c*b,c*(R+e)+n*b*.4,l,n*(R+e)-c*b*.4,c*(R+e)-n*b*.5,l*.7,n*(R+e)+c*b*.5],3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();F.add(0,g,i%4===1?(o.h||'#6b2f27'):i%4===3?'#4c0a12':(o.s||'#10172f'));}}
function stumpf14(r,o){const F=new FigGeo();fleisch14(F,r,rigRng(Math.round(r*31)+7),o);const m=new T3.Mesh(F.build(),toonMat({vc:true,side:T3.DoubleSide})),G=new T3.Group();m.frustumCulled=false;m.castShadow=false;G.add(m);return G;}
x32StumpGrp=function(r){try{return stumpf14(r,r>6?{n:34,f:26,kn:[[-1.1,0,.55]],R:1.0}:r>3.5&&r<3.7?{h:'#7a4236',R:1.02}:{});}catch(e){const g=new T3.Group();g.add(new T3.Mesh(x32G().sph,x32G().meat));return g;}};
stumpf37=function(o){const G=stumpf14(3.15,{h:'#7a4236',s:'#1a1216',kn:[[-.25,0,.95]]}),a=o.stump;if(a){G.position.copy(a.position);if(a.parent){a.parent.add(G);a.parent.remove(a);}}else{G.position.set(.3,o.P.torso+1.2,0);o.bones[1].add(G);}o.stump=G;o.st37=1;};

// ---------- Blut am Boden: nass glänzend und vom Licht der Szene beleuchtet statt gleichmäßig leuchtend rot; Lachen mit unregelmäßigem Rand ----------
function lache14(seed){const[c,x]=bl3Canvas(256,256),R=rigRng(seed||907),n=72,ph=[R()*6,R()*6,R()*6,R()*6];x.translate(128,128);const form=(k,g)=>{x.beginPath();for(let i=0;i<=n;i++){const a=i/n*TAU,r=(74+13*Math.sin(a*2+ph[0])+9*Math.sin(a*3+ph[1])+6*Math.sin(a*5+ph[2])+4*Math.sin(a*9+ph[3]))*k+g;i?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(r,0);}x.closePath();x.fill();};
  const F=[];for(let i=0;i<7;i++){const a=R()*TAU,l=84+R()*30;F.push([a,l,5+R()*7]);}const S=[];for(let i=0;i<16;i++)S.push([R()*TAU,92+R()*30,1.2+R()*4]);
  const alles=(col,k,g)=>{x.fillStyle=col;form(k,g);for(const[a,l,w]of F){x.beginPath();x.ellipse(Math.cos(a)*l*.82,Math.sin(a)*l*.82,l*.26+g,w+g,a,0,TAU);x.fill();}for(const[a,l,w]of S){x.beginPath();x.ellipse(Math.cos(a)*l,Math.sin(a)*l,w*1.5+g*.4,w+g*.4,a,0,TAU);x.fill();}};
  x.shadowColor='rgba(30,0,4,.9)';x.shadowBlur=5;alles('rgba(46,0,7,.95)',1,2);x.shadowBlur=0;alles('rgba(92,0,12,.96)',.95,-1);x.globalCompositeOperation='source-atop';const g=x.createRadialGradient(-14,-10,6,0,0,84);g.addColorStop(0,'rgba(120,4,18,.9)');g.addColorStop(.75,'rgba(84,0,12,.4)');g.addColorStop(1,'rgba(50,0,7,0)');x.fillStyle=g;x.fillRect(-128,-128,256,256);const t=new T3.CanvasTexture(c);t.anisotropy=4;return t;}
function nass14(){BL3.dec.forEach((im,v)=>{const m=new T3.MeshStandardMaterial({map:v===4?lache14():im.material.map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.30,metalness:0,color:'#9a9094'});m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nfloat h14b(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}\nfloat n14b(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h14b(i),h14b(i+vec2(1.0,0.0)),f.x),mix(h14b(i+vec2(0.0,1.0)),h14b(i+vec2(1.0,1.0)),f.x),f.y);}').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec2 q=vUv*7.0+float(int(vUv.x*2.0));normal=normalize(normal+(viewMatrix*vec4(n14b(q)-.5,0.0,n14b(q+17.0)-.5,0.0)).xyz*.42);}').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular/=1.0+1.6*max(reflectedLight.directSpecular.r,max(reflectedLight.directSpecular.g,reflectedLight.directSpecular.b));');};m.customProgramCacheKey=()=>'nass14';im.material.dispose();im.material=m;im.receiveShadow=true;});}
{const _i=bl3Init;bl3Init=function(){const neu=!BL3.ok,r=_i.apply(this,arguments);if(neu&&BL3.ok)try{nass14();}catch(e){console.warn('Blut am Boden',e);}return r;};}

// ---------- Abgerissene Teile im normalen Kampf: echter Stumpf statt roter Kugel, bleiben flach liegen und sinken am Ende ein (vorher: standen schräg im Boden und blinkten weg) ----------
{const _g=g3Gibs;g3Gibs=function(){_g.apply(this,arguments);for(const[g,w]of FX3.gibMap){try{
  if(!w.s14){w.s14=1;const o=w.o,b=o.grp.children.find(c=>c.isMesh&&c.geometry&&c.geometry.type==='SphereGeometry'),kk=gibKind(g.fr);if(b&&kk){const j=x32Joint(o,kk[1]==='head'?'hd':kk[1]==='arm'?'aF':'lF'),s=x32StumpGrp(kk[1]==='arm'?2.9:j[3]);o.grp.add(s);x32Orient(s,j[0],j[1],j[2],true);o.grp.remove(b);b.geometry.dispose();b.material.dispose();}w.kopf=kk&&kk[1]==='head';w.rz=-g.rot;}
  if(g.onG){const q=w.kopf?Math.round(w.rz/(Math.PI/2))*Math.PI/2:Math.PI/2+Math.round((w.rz-Math.PI/2)/Math.PI)*Math.PI;w.rz+=(q-w.rz)*.22;w.l14=Math.min(1,(w.l14||0)+.1);}else{w.rz=-g.rot;w.y14=w.ry;w.l14=0;}
  w.outer.rotation.set(0,w.y14===undefined?w.ry:w.y14,w.rz);const h=w.kopf?4.6:2.2;if(g.onG)w.outer.position.y+=(h-w.outer.position.y)*w.l14;w.outer.visible=true;if(g.life<60)w.outer.position.y-=(60-g.life)*.20;}catch(e){}}};}
// Riss es ihm den Arm ab, fehlt er dem Gefallenen auch: Stumpf an der Schulter, es spritzt stoßweise nach
{const _k=killEnemy;killEnemy=function(e,how){const l=gibs[gibs.length-1],r=_k.apply(this,arguments);if(how==='fall'&&e&&!e.rs&&X32_TYPES[e.type]){const g=gibs[gibs.length-1];if(g&&g!==l&&g.fr===ES(e).arm)e.arm14=(e.face<0)===(Math.random()<.8)?'aB':'aF';}return r;};}
{const _e=g3Enemy,V=T3?new T3.Vector3():null;g3Enemy=function(e){const r=_e.apply(this,arguments);if(!e||!e.arm14&&!e.a14)return r;const o=g3E.map.get(e);if(!o||!o.bones)return r;
  if(e.dead&&e.arm14){for(const i of X32_BN[e.arm14])o.bones[i].scale.setScalar(X32_CS);let s=o.s14;if(!s||s.p!==e.arm14){if(s)s.g.parent.remove(s.g);const D=r35Dim(o),v=e.arm14==='aF'?1:-1,g=x32StumpGrp(e.type==='brute'?3.9:3.0);g.position.set(D.sx,D.sy-.4,v*(D.sz-1.2));g.rotation.x=v*Math.PI/2;o.bones[1].add(g);s=o.s14={g,p:e.arm14};}s.g.visible=true;o.a14=1;e.a14=1;
    if(e.dT<90&&e.dT%9===0&&G3.frame!==e.f14){e.f14=G3.frame;o.grp.updateMatrixWorld(true);V.set(0,0,0);s.g.localToWorld(V);const d=V.clone();V.set(0,1,0);s.g.localToWorld(V).sub(d);const k=1-e.dT/110;gzRun(d.z,()=>bleed(d.x,GROUND-d.y,Math.round(2+4*k),1.2+1.6*k,Math.atan2(-V.y,V.x)));}}
  return r;};
  const _f=g3FigFree;g3FigFree=function(ent,o){if(o&&o.a14){o.a14=0;if(o.s14)o.s14.g.visible=false;if(o.bones)for(const i of[9,10,11,12,13,14])o.bones[i].scale.setScalar(1);}return _f.apply(this,arguments);};}

// ---------- Mützen fliegen vom Kopf: bei harten Schlägen und beim Umfallen; sie trudeln, hüpfen und bleiben liegen ----------
const HU14={L:[],err:0};
function kahl14(o){const G=o.c32.G;c32Dress(o,(G.vk||'')+'|ab17',(on=>r=>HUT17.test(r)||on.has(r))(new Set(G.pt.filter((x,i)=>G.on&&!G.on[i]).map(x=>x[0]))));o.h14=1;}
function helm14(o){const G=o.c32.G,p=G.pt.find((x,i)=>HUT17.test(x[0])&&(!G.on||G.on[i]));return!p?-1:/^k_(cap|kepi)/.test(p[0])?0:1;}
function hutFlug14(e,o){const T_=hut17(o);if(!T_)return false;while(HU14.L.length>9)hutEnde14(HU14.L[0]);const b=new T3.Bone(),m=new T3.SkinnedMesh(T_.g,o.mat),k=e.kdir||(e.x<P.x?-1:1),W=new T3.Matrix4(),p=new T3.Vector3(),q=new T3.Quaternion(),s=new T3.Vector3(),r=(a,c)=>a+Math.random()*(c-a);m.add(b);m.bind(new T3.Skeleton([b],[new T3.Matrix4()]),new T3.Matrix4());m.frustumCulled=false;m.castShadow=true;
  o.grp.updateMatrixWorld(true);W.multiplyMatrices(o.bones[2].matrixWorld,o.c32.G.inv[2]).multiply(new T3.Matrix4().makeTranslation(T_.M[0],T_.M[1]+1.2,T_.M[2]));W.decompose(p,q,s);if(!(s.x>.3))return false;G3.scene.add(m);kahl14(o);
  let vx=k*r(.4,1.7),vz=r(-.5,1.0);if(e.rs){const dx=e.x-P.x,dz=(e.rz||0)-RS.hz,l=Math.hypot(dx,dz)||1,w=r(.6,1.9),a=r(-.9,.9);vx=dx/l*w-dz/l*a;vz=dz/l*w+dx/l*a;}
  HU14.L.push({m,o,e,p,q,s:s.x,v:new T3.Vector3(vx,r(2.2,3.7),vz),w:new T3.Vector3(r(-.12,.12),r(-.22,.22),-k*r(.10,.25)),r:T_.r*s.x,h:T_.h*s.x,ruh:0,T});m.position.copy(p);m.quaternion.copy(q);m.scale.setScalar(s.x);return true;}
function hutEnde14(H){const i=HU14.L.indexOf(H);if(i>=0)HU14.L.splice(i,1);G3.scene.remove(H.m);if(H.m.skeleton.dispose)H.m.skeleton.dispose();}
function hutSchritt14(H){if(H.e.dead&&H.e.dT>199)H.p.y-=.14;if(H.ruh)return;H.v.y-=.19;H.v.multiplyScalar(.995);H.p.add(H.v);const w=H.w.length();if(w>1e-4)H.q.premultiply(_q17.setFromAxisAngle(_v17.copy(H.w).multiplyScalar(1/w),w));const g=GROUND-groundAt(H.p.x),up=_v17.set(0,1,0).applyQuaternion(H.q),b=g+H.h*Math.abs(up.y)+H.r*Math.sqrt(Math.max(0,1-up.y*up.y));
  if(H.p.y<b&&H.v.y<0){H.p.y=b;if(H.v.y<-.9){H.v.y*=-.34;H.v.x*=.6;H.v.z*=.6;H.w.multiplyScalar(.6);}else{H.v.set(H.v.x*.7,0,H.v.z*.7);H.w.multiplyScalar(.7);_q17.setFromUnitVectors(up,_u17.set(0,up.y<-.2?-1:1,0));_q17.slerp(_id17,.8);H.q.premultiply(_q17);if(Math.abs(up.y)>.995)H.ruh=1;}}}
{const _g=g3FxUpd;g3FxUpd=function(){for(let i=HU14.L.length-1;i>=0;i--){const H=HU14.L[i];try{if(H.e.gone&&!H.e.dead){hutEnde14(H);continue;}let n=Math.min(6,T-H.T);H.T=T;while(n-->0)hutSchritt14(H);H.m.position.copy(H.p);H.m.quaternion.copy(H.q);}catch(x){hutEnde14(H);}}return _g.apply(this,arguments);};
  const _e=g3Enemy;g3Enemy=function(e){const r=_e.apply(this,arguments);if(!e||!e.hut14)return r;const o=g3E.map.get(e);if(!o||!o.c32||o.h14||!o.grp.visible)return r;try{if(e.hut14===2)kahl14(o);else if(hutFlug14(e,o))e.hut14=2;else e.hut14=0;}catch(x){e.hut14=0;if(!HU14.err++)console.warn('Mütze',x);}return r;};
  const _f=g3FigFree;g3FigFree=function(ent,o){if(o&&o.h14){for(const H of HU14.L.slice())if(H.o===o)hutEnde14(H);o.h14=0;if(o.c32)o.c32.lv=null;}return _f.apply(this,arguments);};
  const _x=x32Fig;x32Fig=function(vo){const g=_x.apply(this,arguments);if(g&&g.c32&&vo&&vo.c32){if(vo.h14&&vo.c32.G.vk){c32Dress(g,vo.c32.G.vk,()=>0);g.h14=1;}else if(g.h14){g.h14=0;g.c32.lv=null;c32Look(g,vo.D,vo.k,vo.ent?c32V(vo.ent):0);}}return g;};
  const ab=(e,a,b)=>{if(!e||e.hut14||e.gone||!X32_TYPES[e.type]||an12())return;const o=g3E.map.get(e);if(!o||!o.c32||o.h14)return;const h=helm14(o);if(h<0||Math.random()>(h?b:a))return;e.hut14=1;};
  const _d=damageEnemy;damageEnemy=function(e,dmg,head,dir,src){const l=e&&!e.dead,r=_d.apply(this,arguments);if(l&&!e.dead&&(src==='melee'||src==='stone')&&!head)ab(e,.34,.06);return r;};
  const _k=killEnemy;killEnemy=function(e,how){const r=_k.apply(this,arguments);if(how==='fall'||how==='gas'||how==='burn')ab(e,.62,.16);else if(how==='blown')ab(e,.9,.4);return r;};}
