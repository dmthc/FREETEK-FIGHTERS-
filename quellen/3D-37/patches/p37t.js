// ================= Stand 3D-37 · Teil 20: TIERE (RUDEL, POLIZEIHUNDE, PFERD DER REITERSTAFFEL) =================
// Vorher waren die Tiere aus Kugeln und Röhren zusammengesetzt. Jetzt: selbst modellierte Körper mit Fell, Maul, Zähnen, Augen, Halstuch, Geschirr,
// Sattel und Zaumzeug, Gelenkketten wie beim echten Tier und die Gangarten Schritt, Trab und Galopp. Pfoten und Hufe bleiben beim Auftreten am Boden stehen.
// Regeln (Tempo, Reichweiten, Bisse, Schaden) bleiben unverändert. Hunde und Pferde werden nie verletzt.
const T20={an:true,err:0,g:{},pool:{}};
function fehl20(e,wo){console.warn('Tiere 3D-37 '+wo,e);if(++T20.err>12)T20.an=false;}
// ---------- Daten entpacken ----------
function daten20(n){let A=T20.g[n];if(A)return A;const D=TIER20[n],nv=D.nv,R=c32Inflate(c32B64(D.d),D.raw);D.d=null;let p=0;
  const p16=(n,f)=>{let a=0;for(let i=0;i<n;i++){const z=R[p+i]|R[p+n+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;f(i,a);}p+=2*n;},p8=f=>{let a=0;for(let i=0;i<nv;i++){a=(a+R[p+i])&255;f(i,a);}p+=nv;},b1=()=>{const a=new Uint8Array(nv);p8((i,v)=>{a[i]=v;});return a;};
  const pos=new Float32Array(nv*3);for(let k=0;k<3;k++){const s=(D.hi[k]-D.lo[k])/65535,l=D.lo[k];p16(nv,(i,a)=>{pos[i*3+k]=l+a*s;});}
  const ox=b1(),oy=b1(),nr=new Int16Array(nv*4);for(let i=0;i<nv;i++){let x=(ox[i]-128)/127,y=(oy[i]-128)/127;const z=1-Math.abs(x)-Math.abs(y);if(z<0){const t=x;x=(1-Math.abs(y))*(x>=0?1:-1);y=(1-Math.abs(t))*(y>=0?1:-1);}const l=32767/(Math.hypot(x,y,z)||1);nr[i*4]=x*l;nr[i*4+1]=y*l;nr[i*4+2]=z*l;}
  const si=new Uint8Array(nv*4),sw=new Uint8Array(nv*4);for(let k=0;k<4;k++)p8((i,a)=>{si[i*4+k]=a;});for(let k=0;k<4;k++)p8((i,a)=>{sw[i*4+k]=a;});
  const m=b1(),q=[];for(let k=0;k<7;k++)q.push(b1());const tA=new Uint8Array(nv*4),tB=new Uint8Array(nv*4),tM=new Uint8Array(nv*4);for(let i=0;i<nv;i++){for(let k=0;k<4;k++)tA[i*4+k]=q[k][i];for(let k=0;k<3;k++)tB[i*4+k]=q[4+k][i];tM[i*4]=m[i];}
  // Wuchsrichtung des Fells (in der Hautebene)
  const J=D.J,hund=n!=='pferd',ax0=D.nase[0]-J[5][0],ay0=D.nase[1]-J[5][1],al=Math.hypot(ax0,ay0),ax=ax0/al,ay=ay0/al,tF=new Int8Array(nv*4),LG=new Set([15,16,17,20,21,22,24,25,26,28,29,30]);
  for(let i=0;i<nv;i++){let wk=0,wr=0,wl=0;for(let k=0;k<4;k++){const b=si[i*4+k],w=sw[i*4+k]/255;if(b===5||b===6||b===8||b===9)wk+=w;else if(b>=10&&b<=12)wr+=w;else if(LG.has(b))wl+=w;}
    let x=(1-wk)*-.80-wk*ax*.9,y=(1-wk)*-.60-wk*(ay*.9+.12),z=0;x+=(-.10-x)*wl;y+=(-1-y)*wl;if(wr>.5){x=n==='misch'?-.55:-.35;y=n==='misch'?.35:-.94;}if(m[i]===14){x=wr>.5?0:-.34;y=-1;}z=Math.sign(pos[i*3+2])*.18*(1-wk)*(m[i]===14?0:1);
    const a=nr[i*4]/32767,b=nr[i*4+1]/32767,c=nr[i*4+2]/32767,d=x*a+y*b+z*c;x-=a*d;y-=b*d;z-=c*d;const l=127/(Math.hypot(x,y,z)||1);tF[i*4]=x*l;tF[i*4+1]=y*l;tF[i*4+2]=z*l;}
  let ni=0;for(const g of D.gr)ni+=g[1];const ix=new Uint16Array(ni);{let o=0;for(const g of D.gr){const b=o;p16(g[1],(i,a)=>{ix[b+i]=a;});o+=g[1];}}
  const at={position:new T3.BufferAttribute(pos,3),normal:new T3.BufferAttribute(nr,4,true),skinIndex:new T3.BufferAttribute(si,4),skinWeight:new T3.BufferAttribute(sw,4,true),tA:new T3.BufferAttribute(tA,4,true),tB:new T3.BufferAttribute(tB,4,true),tM:new T3.BufferAttribute(tM,4),tF:new T3.BufferAttribute(tF,4,true)};
  A=T20.g[n]={n,hund,at,ix,gr:D.gr,geo:{},J:J.map(j=>new T3.Vector3(j[0],j[1],j[2])),auge:D.auge,nase:D.nase};A.inv=A.J.map(j=>new T3.Matrix4().makeTranslation(-j.x,-j.y,-j.z));masse20(A);return A;}
function geo20(A,gr){let g=A.geo[gr];if(g)return g;const L=gr.split(',').map(Number);let n=0,p=0,o=0;for(const q of A.gr)if(L.includes(q[0]))n+=q[1];const I=new Uint16Array(n);for(const q of A.gr){if(L.includes(q[0])){I.set(A.ix.subarray(p,p+q[1]),o);o+=q[1];}p+=q[1];}
  g=new T3.BufferGeometry();for(const k in A.at)g.setAttribute(k,A.at[k]);g.setIndex(new T3.BufferAttribute(I,1));const r=A.hund?46:96,h=A.hund?20:56;g.boundingSphere=new T3.Sphere(new T3.Vector3(0,h,0),r);g.boundingBox=new T3.Box3(new T3.Vector3(-r,-6,-r),new T3.Vector3(r,h+r,r));return A.geo[gr]=g;}
// ---------- Fell-Material: Licht wie bei den Figuren, Strähnen entlang der Wuchsrichtung, Fellglanz quer dazu ----------
const lin20=h=>{const c=new T3.Color(h);return[Math.pow(c.r,2.2),Math.pow(c.g,2.2),Math.pow(c.b,2.2)];};
// Farbe, Rauheit, Fell, Metall, Leuchtstreifen
const MT20=[['#ffffff',.70,1,0,0],['#17120f',.34,0,0,0],['#5a1c20',.42,0,0,0],['#080505',.06,0,0,0],['#e6dcc4',.35,0,0,0],['#c4596a',.36,0,0,0],['#a87a66',.75,.35,0,0],['#141c34',.82,0,0,0],['#c9d238',.55,0,0,1],['#1d1512',.42,0,0,0],['#9aa0aa',.28,0,.9,0],['#c81f94',.80,0,0,0],['#9fc4dd',.08,0,0,0],['#2b2622',.48,0,0,0],['#0f0b0a',.46,0,0,0],['#5a3210',.08,0,0,0],['#1a120e',.12,0,0,0]];
// Farbzonen: Grund, Bauch hell, Rücken, Maske, Weiß · Stärken: Maske, Rücken, Bauch, Streuung · Weiß an Pfoten/Blesse · Strähnen je Einheit (grob, fein) · Glanz (Stärke, Schärfe) · Rauheit
const FE20={
  polizei:{a:'schaefer',c:['#7f6044','#a68a68','#181411','#1a1512','#cbc4b8'],k:[1,1,1,.80],w:[0,0],s:[.95,3.3],g:[.16,20]},
  h0:{a:'misch',c:['#6c4d34','#cbbca4','#38291d','#291e17','#d2cbbf'],k:[.8,.9,1,.75],w:[1,1],s:[.95,3.3],g:[.16,20],t:'#b01c82',z:1},
  h1:{a:'misch',c:['#19181b','#d6cfc3','#0f0e11','#141216','#ddd6ca'],k:[.9,1,1,.7],w:[1,1],s:[.95,3.3],g:[.26,24],t:'#1597a8',z:.96},
  h2:{a:'schaefer',c:['#988b76','#b4a894','#86775f','#6e5f4b','#b9b1a4'],k:[.45,.8,1,.60],w:[0,0],s:[.95,3.3],g:[.10,18],t:'#7aa81e',z:1.03},
  h3:{a:'schaefer',c:['#625e5a','#aaa498','#26262b','#333237','#c4bdb1'],k:[.85,1,1,.85],w:[0,0],s:[.95,3.3],g:[.14,20],t:'#dd7012',z:1.05},
  h4:{a:'misch',c:['#94633c','#d8c3a0','#784b2c','#5f3d28','#ddd4c4'],k:[.6,.8,1,.8],w:[.7,0],s:[.95,3.3],g:[.18,20],t:'#6a3ad0',z:.92},
  pferd:{a:'pferd',c:['#5b3b27','#84603f','#3d271a','#130f0d','#cfc8bc'],k:[1,1,1,.42],w:[0,1],s:[.55,2.6],g:[.55,13],r:.52},
  pferd2:{a:'pferd',c:['#2c1c14','#5a3c28','#1c120e','#0d0a09','#d6cdbf'],k:[1,1,1,.40],w:[0,0],s:[.55,2.6],g:[.62,13],r:.50}};
function mat20(fa){const F=FE20[fa],m=new T3.MeshStandardMaterial({color:0xffffff,roughness:.8,metalness:0}),ma=[],mb=[];MT20.forEach((q,i)=>{const c=lin20(i===11&&F.t?F.t:q[0]),w=1-q[2];ma.push(new T3.Vector4(c[0]*w,c[1]*w,c[2]*w,i===0&&F.r?F.r:q[1]));mb.push(new T3.Vector4(q[2],q[3],q[4],0));});
  m.userData.u={uFlash:{value:new T3.Vector4(1,1,1,0)},uTint:{value:new T3.Vector4(1,1,1,0)},uEm:{value:0},uRimB:{value:1},uRcH:{value:new T3.Vector4(1,1,1,0)},uMa:{value:ma},uMb:{value:mb},uFa:{value:F.c.map(h=>new T3.Vector3(...lin20(h)))},uFk:{value:new T3.Vector4(...F.k)},uFw:{value:new T3.Vector2(...F.w)},uFs:{value:new T3.Vector2(...F.s)},uFg:{value:new T3.Vector2(...F.g)},uHa:{value:new T3.Vector3()}};
  m.onBeforeCompile=function(sh){Object.assign(sh.uniforms,this.userData.u,{uPop:C32_POP,uRimK:U3.uRimK,uRc1:U3.uRc1,uRc2:U3.uRc2,uRd1:U3.uRd1,uRd2:U3.uRd2,uKeyD:U3.uKeyD,uLdr:U3.uLdr,uRimG:U3.uRimG});
    const fein=c32Fein(),VA='varying vec4 vCo;varying vec4 vPa;varying vec4 vZo;varying vec4 vFe;varying vec4 vRp;varying vec3 vFv;varying float vEy;\n';
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 tA;attribute vec4 tB;attribute vec4 tM;attribute vec4 tF;uniform vec4 uMa[17];uniform vec4 uMb[17];uniform vec2 uFw;uniform vec3 uHa;\n'+VA)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
{int mi=int(tM.x+.5);vec4 a=uMa[mi],b=uMb[mi];vCo=vec4(a.rgb,b.x);vPa=vec4(a.a,b.y,b.z,tA.x);vZo=vec4(tA.z,tA.w,tB.x,max(tB.y*uFw.x,tB.z*uFw.y));vFe=vec4(tF.xyz,tA.y);vRp=vec4(position,mi==14?1.0:0.0);vEy=mi==3||mi>=15?1.0:0.0;
if(mi==14)transformed+=uHa*tB.y*tB.y;
#ifdef USE_SKINNING
vFv=normalMatrix*(mat3(skinMatrix)*tF.xyz);
#else
vFv=normalMatrix*tF.xyz;
#endif
}`);
    sh.fragmentShader=(fein?'#define T20F\n':'')+sh.fragmentShader
      .replace('#include <common>','#include <common>\nuniform vec4 uFlash;uniform vec4 uTint;uniform float uEm;uniform float uRimK;uniform float uRimB;uniform vec3 uPop;uniform vec3 uFa[5];uniform vec4 uFk;uniform vec2 uFs;uniform vec2 uFg;\nfloat fWrap=.25;float fSSS=0.0;float gAO=1.0;float gHo=0.0;float gHk=0.0;\n'+VA+F22GLSL+`
float h20(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n20(vec3 x){vec3 i=floor(x),f=x-i;f=f*f*(3.0-2.0*f);return mix(mix(mix(h20(i),h20(i+vec3(1,0,0)),f.x),mix(h20(i+vec3(0,1,0)),h20(i+vec3(1,1,0)),f.x),f.y),mix(mix(h20(i+vec3(0,0,1)),h20(i+vec3(1,0,1)),f.x),mix(h20(i+vec3(0,1,1)),h20(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 b20(vec3 sp,vec3 sn,float h){vec3 dx=dFdx(sp),dy=dFdy(sp);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,sn),r2=cross(sn,dx);float d=dot(dx,r1);return normalize(abs(d)*sn-sign(d)*(hx*r1+hy*r2));}`)
      .replace('#include <lights_physical_pars_fragment>',c32LPP())
      .replace('#include <map_fragment>',`{vec3 al=vCo.rgb;gAO=vPa.w;vec3 p=vRp.xyz;float pw=max(length(dFdx(p)),length(dFdy(p)));
if(vCo.a>.02){vec3 fd=normalize(vFe.xyz+vec3(1e-5));float k1=1.0-smoothstep(.34,.95,pw*uFs.x),gr=0.0,fi=.5,k2=0.0;
#ifdef T20F
  vec3 q=p*uFs.x;for(int i=0;i<3;i++)gr+=n20(q+fd*(float(i)-1.0)*.95);gr=.5+(gr/3.0-.5)*1.75*k1;
  k2=1.0-smoothstep(.30,.85,pw*uFs.y);if(k2>.01){vec3 r=p*uFs.y;fi=0.0;for(int i=0;i<5;i++)fi+=n20(r+fd*(float(i)-2.0)*1.10);fi=.5+(fi*.2-.5)*2.3*k2;}
#else
  gr=.5+(n20(p*uFs.x*.8)-.5)*k1;
#endif
  float g3=n20(p*uFs.x*.22+7.0),br=(gr-.5)*.62+(fi-.5)*.34;
  float he=smoothstep(.18,.82,vZo.y+br*.8),sa=smoothstep(.18,.82,vZo.x+br),ma=smoothstep(.12,.88,vZo.z+br*.5),we=smoothstep(.2,.8,vZo.w+br*.6);
  vec3 c=mix(uFa[0],uFa[1],he*uFk.z);c=mix(c,uFa[2],sa*uFk.y);c=mix(c,uFa[3],ma*uFk.x);c=mix(c,uFa[4],we);
  c*=exp2(((gr-.5)*.55+(fi-.5)*1.10+(g3-.5)*.40)*uFk.w);al+=c*vCo.a;gHo=gr*.13/uFs.x+fi*.20/uFs.y*k2;gHk=(gr-.5)*.7+(fi-.5)*.8;}
else if(vRp.w>.5){float k=1.0-smoothstep(.10,.42,pw),s=n20(p*vec3(4.6,.42,4.6)),s2=n20(p*vec3(1.3,.16,1.3)+3.0);al*=exp2((s-.5)*1.5*k+(s2-.5)*1.1);gHk=(s-.5)*k;gHo=s*.10*k;}
else if(vPa.y<.5&&vEy<.5){float k=1.0-smoothstep(.10,.40,pw);al*=1.0+(n20(p*5.0)-.5)*.30*k*(1.0-vPa.z*.7);}
diffuseColor.rgb=al;}`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vPa.x,.05,1.0);')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=vPa.y;')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
#ifdef T20F
if(gHo>0.0)normal=b20(-vViewPosition,normal,gHo);
#endif`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(uEm+vPa.z*.22);fWrap=vCo.a>.5||vRp.w>.5?.30:.20;`)
      .replace('#include <output_fragment>',`{vec3 nV=normalize(normal),vV=normalize(vViewPosition);float nv0=dot(nV,vV),NdV=clamp(nv0,0.0,1.0),rf=smoothstep(-.30,.10,nv0)*(1.0-.8*smoothstep(.22,.8,fwidth(nv0)));
  vec3 nW=inverseTransformDirection(nV,viewMatrix),vW=inverseTransformDirection(vV,viewMatrix);float ao=gAO,ao2=mix(1.0,ao,.65),lit=smoothstep(-.25,.55,dot(nW,uKeyD))*ao2,fe=vCo.a,ha=vRp.w;vec3 dc=diffuseColor.rgb;
  vec3 Rw=reflect(-vW,nW);vec3 F0=mix(vec3(.04),dc,metalnessFactor);vec3 Fr=F0+(max(vec3(1.0-roughnessFactor),F0)-F0)*pow(1.0-NdV,5.0)*rf;
  vec3 ev=env22(Rw,roughnessFactor);if(vEy>.5)ev=mix(vec3(dot(ev,vec3(.34))),ev,.25)*.6;outgoingLight+=ev*Fr*ao*mix(1.0,.42,max(fe,ha));
  {vec3 tg=inverseTransformDirection(normalize(vFv+vec3(1e-5)),viewMatrix);tg=normalize(tg-nW*dot(tg,nW)+vec3(1e-5));vec3 hH=normalize(uKeyD+vW);float th=dot(tg,hH)+gHk*.34;
    if(fe>.02)outgoingLight+=(dc*1.5+vec3(.016,.014,.012))*pow(sqrt(max(0.0,1.0-th*th)),uFg.y)*uFg.x*lit*fe*(.55+.9*clamp(gHk+.5,0.0,1.0));
    if(ha>.5)outgoingLight+=(vec3(.030,.027,.026)+dc*.9)*pow(sqrt(max(0.0,1.0-th*th)),34.0)*1.1*lit+vec3(.010,.009,.010)*pow(sqrt(max(0.0,1.0-(th+.2)*(th+.2))),12.0)*lit;}
  outgoingLight+=dc*pow(1.0-NdV,2.2)*.60*rf*(.3+.7*lit)*max(fe,step(.6,roughnessFactor)*.8);
  outgoingLight+=dc*vPa.z*(.10+.55*NdV*NdV);
  if(vEy>.5){float gE=smoothstep(.9900,.9965,dot(nV,normalize(vec3(-.16,.20,1.0))));outgoingLight+=vec3(1.0,.98,.95)*gE*.75;}
  outgoingLight=pow(max(outgoingLight,vec3(0.0)),vec3(1.0/2.2));
  float fr=pow(1.0-NdV,3.4)*rf,ra=smoothstep(.0,.7,dot(nW,uRd1)),rb=smoothstep(.0,.7,dot(nW,uRd2)),rk=mix(.35,1.0,ao)*mix(1.0,.72,fe);
  outgoingLight+=(uRc1*ra+mix(uRc2,uRcH.rgb,uRcH.a)*rb)*fr*uRimK*uRimB*uRimG*.62*rk*mix(uPop.z,1.0,step(.5,uLdr));
  if(uLdr<.5){float lP=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=max(mix(vec3(lP),outgoingLight,uPop.y),vec3(0.0))*uPop.x;}
  outgoingLight=mix(outgoingLight,uTint.rgb*max(dot(outgoingLight,vec3(.3,.55,.15)),.25)*1.6,uTint.a);
  if(uFlash.a>.6)outgoingLight=mix(outgoingLight,uFlash.rgb,uFlash.a);else if(uFlash.a>0.0)outgoingLight=outgoingLight*(1.0+.60*uFlash.a)+uFlash.rgb*uFlash.a*(.08+1.35*pow(clamp(1.0-NdV,0.0,1.0),1.7));
  if(uLdr>.5)outgoingLight=film22(outgoingLight);}
#include <output_fragment>`)
      .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=C32_AMB*gAO*mix(1.0,gAO,.5);reflectedLight.directDiffuse*=mix(1.0,gAO,.55);reflectedLight.directSpecular*=gAO*(vCo.a>.5||vRp.w>.5?.35:1.0);')
      .replace('#define STANDARD','#define STANDARD\n#define C32_AMB '+C32.amb.toFixed(3));};
  m.customProgramCacheKey=()=>'t20|'+(c32Fein()?1:0);return m;}
// ---------- Körper: Beine, Ruhemaße ----------
const BE20=[{v:0,s:-1,b:[27,28,29,30]},{v:1,s:-1,b:[18,19,20,21,22]},{v:0,s:1,b:[23,24,25,26]},{v:1,s:1,b:[13,14,15,16,17]}];// Reihenfolge: hinten links, vorn links, hinten rechts, vorn rechts
const VV20=()=>new T3.Vector3(),_y=T3?{a:VV20(),b:VV20(),c:VV20(),d:VV20(),e:VV20(),f:VV20(),g:VV20(),q:new T3.Quaternion(),r:new T3.Quaternion(),s:new T3.Quaternion(),t:new T3.Quaternion(),u:new T3.Quaternion(),eu:new T3.Euler(),R:{a:0,b:0,f:1}}:null;
function masse20(A){const J=A.J;A.be=BE20.map(B=>{const j=B.b.map(i=>J[i]),n=j.length-1,P=j[n],H=j[0],o={v:B.v,s:B.s,b:B.b,H,P,j};
    o.al=Math.atan2(P.z-H.z,H.y-P.y);o.yb=P.y;
    if(!B.v){o.sA=[j[1].x-j[0].x,j[1].y-j[0].y];o.sB=[j[2].x-j[1].x,j[2].y-j[1].y];o.sC=[j[3].x-j[2].x,j[3].y-j[2].y];}
    else{o.sS=[j[1].x-j[0].x,j[1].y-j[0].y];o.sA=[j[2].x-j[1].x,j[2].y-j[1].y];o.sB=[j[3].x-j[2].x,j[3].y-j[2].y];o.sC=[j[4].x-j[3].x,j[4].y-j[3].y];}
    o.la=Math.atan2(P.x-H.x,H.y-P.y);o.lv=(B.v?Math.hypot(...o.sS):0)+Math.hypot(...o.sA)+Math.hypot(...o.sB)+Math.hypot(...o.sC);return o;});}
// zwei Glieder A und B so drehen, dass A+B den Vektor d ergibt; sg = Seite des Knicks
function zwei20(ax,ay,bx,by,dx,dy,sg,R){const la=Math.hypot(ax,ay),lb=Math.hypot(bx,by),D=Math.hypot(dx,dy)||1e-3,c=Math.max(Math.abs(la-lb)+.15,Math.min((la+lb)*.9985,D));R.f=D/((la+lb)*.9985);
  const w=Math.atan2(dy,dx),wa=w+sg*Math.acos(kl37((la*la+c*c-lb*lb)/(2*la*c),-1,1)),ux=Math.cos(w)*c-Math.cos(wa)*la,uy=Math.sin(w)*c-Math.sin(wa)*la;R.a=wk37(wa-Math.atan2(ay,ax));R.b=wk37(Math.atan2(uy,ux)-Math.atan2(by,bx));return R;}
// Knochen setzen: Drehung um x (Bein seitlich) nach Drehung um z (in Laufrichtung)
function kn20(b,p,ax,az){b.position.copy(p);const sa=Math.sin(ax/2),ca=Math.cos(ax/2),sz=Math.sin(az/2),cz=Math.cos(az/2);b.quaternion.set(sa*cz,-sa*sz,ca*sz,ca*cz);}
function wei20(b,von,nach,ziel){return ziel.copy(nach).sub(von).applyQuaternion(b.quaternion).add(b.position);}
// Hinterbein: Oberschenkel und Mittelfuß bewegen sich gemeinsam (wie am echten Tier), dazwischen der Unterschenkel
function hinten20(o,B,H,P,beug,pf){const b=o.bones,j=B.j,R=_y.R,ab=-(Math.atan2(P.z-H.z,H.y-P.y)-B.al),ca=Math.cos(-ab),sa=Math.sin(-ab),dy0=P.y-H.y,dz0=P.z-H.z,dx=P.x-H.x,dy=dy0*ca-dz0*sa;let e=beug;
  for(let n=0;n<4;n++){const c=Math.cos(e),s=Math.sin(e),Ax=B.sA[0]+B.sC[0]*c-B.sC[1]*s,Ay=B.sA[1]+B.sC[0]*s+B.sC[1]*c;zwei20(Ax,Ay,B.sB[0],B.sB[1],dx,dy,1,R);if(R.f<=1||e<-.5)break;e-=.17;}
  const p=_y.a;kn20(b[B.b[0]],H,ab,R.a);wei20(b[B.b[0]],j[0],j[1],p);kn20(b[B.b[1]],p,ab,R.b);wei20(b[B.b[1]],j[1],j[2],p);kn20(b[B.b[2]],p,ab,R.a+e);wei20(b[B.b[2]],j[2],j[3],p);kn20(b[B.b[3]],p,ab*.4,pf);return R.f;}
// Vorderbein: Schulterblatt schwingt mit, Ellbogen nach hinten, Handwurzel klappt beim Vorschwingen ein
function vorn20(o,B,H,P,klapp,pf,gl){const b=o.bones,j=B.j,R=_y.R,la=Math.atan2(P.x-H.x,Math.max(4,H.y-P.y))-B.la,fs=kl37(la*.46,-.42,.46);const Hs=_y.b.copy(H);
  const ab=-(Math.atan2(P.z-H.z,H.y-P.y)-B.al),ca=Math.cos(-ab),sa=Math.sin(-ab),fm=klapp+kl37(la,-.75,.75)*(.86-.5*Math.min(1,Math.abs(klapp))),cm=Math.cos(fm),sm=Math.sin(fm),mx=B.sC[0]*cm-B.sC[1]*sm,my=B.sC[0]*sm+B.sC[1]*cm,cs=Math.cos(fs),ss=Math.sin(fs),sx=B.sS[0]*cs-B.sS[1]*ss,sy=B.sS[0]*ss+B.sS[1]*cs;
  for(let n=0;n<2;n++){const dy0=P.y-Hs.y,dz0=P.z-Hs.z,dx=P.x-Hs.x-sx-mx,dy=dy0*ca-dz0*sa-sy-my;zwei20(B.sA[0],B.sA[1],B.sB[0],B.sB[1],dx,dy,-1,R);if(n||R.f<=1)break;const L=Math.hypot(dx,dy),z=Math.min(gl,L*(1-1/R.f)+.05);Hs.x+=dx/L*z;Hs.y+=dy/L*z*.8;}
  const p=_y.a;kn20(b[B.b[0]],Hs,ab,fs);wei20(b[B.b[0]],j[0],j[1],p);kn20(b[B.b[1]],p,ab,R.a);wei20(b[B.b[1]],j[1],j[2],p);kn20(b[B.b[2]],p,ab,R.b);wei20(b[B.b[2]],j[2],j[3],p);kn20(b[B.b[3]],p,ab,fm);wei20(b[B.b[3]],j[3],j[4],p);kn20(b[B.b[4]],p,ab*.4,pf);return R.f;}
// ---------- Gangarten: ab Tempo v (Einheiten/s) · Schrittlänge · Anteil am Boden · Versatz (hinten links, vorn links, hinten rechts, vorn rechts) · Hub vorn/hinten ----------
const GA20={hund:{C:[-2,25],Dm:33,tol:3,um:9,lk:1.5,g:[{v:0,L:v=>24+v*.32,b:.63,o:[0,.25,.5,.75],h:[2.8,2.2]},{v:80,L:v=>31+v*.24,b:.46,o:[0,.5,.5,1],h:[4.8,3.8]},{v:190,L:v=>40+v*.21,b:.30,o:[0,.58,.10,.48],h:[7.6,6.2]}]},
  pferd:{C:[-6,66],Dm:76,tol:6,um:12,lk:3.2,g:[{v:0,L:v=>46+v*.45,b:.63,o:[0,.25,.5,.75],h:[6.5,5]},{v:118,L:v=>62+v*.38,b:.44,o:[0,.5,.5,1],h:[14,10]},{v:232,L:v=>84+v*.32,b:.37,o:[0,.27,.25,.5],h:[18,14]}]}};
function neuSt20(){return{tt:undefined,T:undefined,x:0,z:0,yaw:0,vx:0,vz:0,w:0,vy:0,y:0,ph:Math.random(),g:0,gw:[1,0,0],mv:0,b:.6,o:[0,.25,.5,.75],f:[0,1,2,3].map(()=>({w:0,k:0,x:0,z:0,y:0,X:0,Z:0,ax:0,az:0,s0:0,pf:0,kl:0})),p:{},lu:0,sk:0,ry:{x:0,v:0},rz:{x:0,v:0},ho:{x:0,v:0},hz:{x:0,v:0},uhr:Math.random()*50,oh:[0,0],ohT:0,neu:1};}
const zi20=(S,n,z,r,dt)=>{const p=S.p;if(p[n]===undefined)p[n]=z;return p[n]+=(z-p[n])*(1-Math.exp(-dt*r));};
// Haltung setzen. W = Wünsche: ge geduckt, th Neigung, dx vor/zurück, si sitzen, st steigen, n1/n2 Hals, kp/ky/kr Kopf (hoch/links/schräg), ma Maul, zu Zunge, oh Ohren (−1 angelegt … 1 gespitzt), ru Rute hoch, wd Wedeln, wf Takt, fz Füße vor
function tier20(o,x,y,z,yaw,W){const S=o.st||(o.st=neuSt20()),A=o.A,h=A.hund,G=h?GA20.hund:GA20.pferd,J=A.J,b=o.bones,sc=o.sc||1,tt=T+(hitstop>0?0:G3.sub||0);W=W||{};
  let df=S.tt===undefined?0:tt-S.tt;const weg=Math.hypot(x-S.x,z-S.z);if(df<0||df>40||S.tt===undefined||weg>90*sc){S.neu=1;df=0;}S.tt=tt;const dt=Math.min(df,6)/60;S.uhr+=dt;
  const c=Math.cos(yaw),s=Math.sin(yaw);
  // Tempo aus dem zurückgelegten Weg
  if(S.neu||S.T===undefined||T<S.T){S.T=T;S.x=x;S.z=z;S.y=y;S.yaw=yaw;S.vx=S.vz=S.w=S.vy=0;}
  else if(T>S.T){const n=T-S.T,a=1-Math.pow(.60,n),q=60/n/sc;S.vx+=((x-S.x)*q-S.vx)*a;S.vz+=((z-S.z)*q-S.vz)*a;S.w+=(wk37(yaw-S.yaw)*60/n-S.w)*(1-Math.pow(.80,n));S.vy=(y-S.y)*q;S.T=T;S.x=x;S.z=z;S.y=y;S.yaw=yaw;}
  const fx=S.vx*c-S.vz*s,fz=S.vx*s+S.vz*c,u=Math.hypot(fx,fz);
  while(S.g<2&&u>G.g[S.g+1].v*1.07)S.g++;while(S.g>0&&u<G.g[S.g].v*.90)S.g--;const g=G.g[S.g],lauf=u>G.um&&!W.fest;
  S.mv+=((lauf?1:0)-S.mv)*(1-Math.exp(-dt*(lauf?14:9)));for(let i=0;i<3;i++)S.gw[i]+=((i===S.g?1:0)-S.gw[i])*(1-Math.exp(-dt*8));
  const L=g.L(Math.max(u,G.um)),bz=Math.min(g.b,G.Dm/L);S.b+=(bz-S.b)*(S.neu?1:1-Math.exp(-dt*9));for(let i=1;i<4;i++){const d=g.o[i]-S.o[i];S.o[i]+=kl37(d,-dt*2.4,dt*2.4);}
  if(lauf){if(!S.lf){S.lf=1;S.ph=S.b*.97;}S.ph=(S.ph+dt*u/L)%1;}else S.lf=0;
  const p=S.ph,w0=S.gw[0]*S.mv,w1=S.gw[1]*S.mv,w2=S.gw[2]*S.mv,cs=(n,a)=>Math.cos(TAU*n*(p-a)),flott=kl37(u/380,.55,1.1);
  const lu=S.lu+=((y>G.lk*.6?1:0)-S.lu)*(1-Math.exp(-dt*(y>G.lk*.6?22:16)));
  // ---- Rumpf
  const P=S.p,ge=zi20(S,'ge',W.ge||0,11,dt),thW=zi20(S,'th',W.th||0,9,dt),dxW=zi20(S,'dx',W.dx||0,9,dt),si=ss37(zi20(S,'si',W.si||0,6.5,dt)),st=zi20(S,'st',W.st||0,30,dt);
  let hy,hp,fl,ro,sw;
  if(h){hy=w0*.35*cs(2,.12)-w1*.95*cs(2,S.b/2)-w2*1.5*cs(2,.17)*flott;hp=w2*.115*cs(1,.15)*flott;fl=w2*.36*cs(1,.93)*flott;ro=w0*.04*Math.sin(TAU*(p+.1))+w1*.02*Math.sin(TAU*p);sw=w0*.06*Math.sin(TAU*p)+w1*.03*Math.sin(TAU*p);}
  else{hy=w0*.8*cs(2,.1)-w1*2.3*cs(2,S.b/2)+w2*3.0*cs(1,.93);hp=w2*.088*cs(1,.07);fl=w2*.08*cs(1,.93);ro=w0*.03*Math.sin(TAU*(p+.1))+w1*.012*Math.sin(TAU*p);sw=w0*.035*Math.sin(TAU*p);}
  ro-=kl37(S.w*u*.00105,-.28,.28);const bi=kl37(S.w*.11,-.34,.34);
  let th=0,tx=0,ty=0;const dr=(a,cx,cy)=>{if(!a)return;const ox=Math.cos(th)*cx-Math.sin(th)*cy+tx,oy=Math.sin(th)*cx+Math.cos(th)*cy+ty;th+=a;tx=ox-(Math.cos(th)*cx-Math.sin(th)*cy);ty=oy-(Math.sin(th)*cx+Math.cos(th)*cy);};
  const steig=h?kl37(S.vy/210,-.55,.55)*lu:0;dr(hp+thW+steig,G.C[0],G.C[1]);ty+=hy-ge-S.sk;tx+=dxW;
  if(h&&si>.001){dr(.80*si,J[13].x,J[13].y);tx-=1.3*si;ty-=1.7*si;}
  if(st>.001){const H=J[23];dr(st*1.12,H.x,H.y);tx-=(h?1.5:5)*st;ty-=(h?3.5:9)*st;}
  const R3=(q,a,bx,by,bz2)=>q.setFromEuler(_y.eu.set(bx,by,a,'YZX'));
  const atm=1+(h?.013*Math.sin(S.uhr*(W.zu>.3?13:5.2)):.008*Math.sin(S.uhr*2.3));
  // Lendenwirbel, Becken, Brust: rund (Sprung zusammen) oder gestreckt
  const jl=J[1],pl=_y.c.set(Math.cos(th)*jl.x-Math.sin(th)*jl.y+tx,Math.sin(th)*jl.x+Math.cos(th)*jl.y+ty,0);
  R3(b[1].quaternion,th,ro,sw*.3,0);b[1].position.copy(pl);R3(b[0].quaternion,th+fl*.55,ro,sw-bi*.5,0);b[0].position.copy(J[0]).sub(jl).applyQuaternion(b[0].quaternion).add(pl);
  R3(b[2].quaternion,th-fl*.45,ro,-sw*.6+bi*.5,0);b[2].position.copy(J[2]).sub(jl).applyQuaternion(b[1].quaternion).add(pl);b[2].scale.set(1,atm,atm*atm);
  // ---- Füße: am Boden stehen sie fest in der Welt, in der Luft schwingen sie zum nächsten Auftritt
  const Tst=S.b*L/Math.max(u,1),Tsw=(1-S.b)*L/Math.max(u,1),eng=1-.30*w2-.16*w1,vz=zi20(S,'fz',W.fz||0,9,dt),auf=S.lz?1-Math.exp(-dt*20):1;let schw=-1,sinkt=0;for(let i=0;i<4;i++)if(S.f[i].w&&!S.f[i].frei)schw=i;
  for(let i=0;i<4;i++){const f=S.f[i],B=A.be[i];let nx=B.P.x+(B.v?w2*(h?1:2):w2*(h?4:7))+vz,nz=B.P.z*eng;if(!B.v){nx+=(1.7-B.P.x)*si;nz*=1+.35*si;}if(st>.02&&!h&&!B.v)nx+=15*st;if(W.br)nz*=1+W.br;f.n=nx;
    const hub=G.g[0].h[B.v?0:1]*S.gw[0]+G.g[1].h[B.v?0:1]*S.gw[1]+G.g[2].h[B.v?0:1]*S.gw[2]*flott,lockt=()=>{f.w=0;f.k=0;f.X=x+(f.x*c+f.z*s)*sc;f.Z=z+(-f.x*s+f.z*c)*sc;f.y=0;};
    if(S.neu){f.x=nx;f.z=nz;f.pf=f.kl=0;lockt();}
    let ph=0,kl=0,sch=0;
    if(lauf){const psi=(((p-S.o[i])%1)+1)%1,lx=nx+fx*Tst*.5,lz=nz+fz*Tst*.5;
      if(psi<S.b){if(f.w)lockt();f.gang=1;const k=psi/S.b;sch=0;if(k>.72)ph=-(k-.72)/.28;}
      else{const r=(psi-S.b)/(1-S.b);if(!f.w||f.gang!==1){f.w=1;f.gang=1;f.ax=f.x;f.az=f.z;f.s0=r>.9?r:r<.12?0:r;f.ay=f.y;}const k=kl37((r-f.s0)/(1-f.s0),0,1),k2=k*k,k3=k2*k,m=-Math.min(1,S.mv)*Tsw*.30,h0=2*k3-3*k2+1,h1=k3-2*k2+k,h2=-2*k3+3*k2,h3=k3-k2;
        f.x=h0*f.ax+h1*fx*m+h2*lx+h3*fx*m*.8;f.z=h0*f.az+h1*fz*m+h2*lz+h3*fz*m*.8;f.y=Math.pow(Math.sin(Math.PI*Math.pow(k,B.v?.86:.80)),.9)*hub*(1-f.s0*.6);sch=Math.sin(Math.PI*Math.min(1,k*1.18));f.sw=k;}}
    else{f.gang=0;if(f.w){f.k+=dt/(h?(st>.02||W.fest?.12:.20):.34);const k=Math.min(1,f.k),e=ss37(k);if(f.m!==2){f.m=2;f.ax=f.x;f.az=f.z;f.k=0;}else{const vl=W.fest?.055:0;f.x=f.ax+(nx+fx*vl-f.ax)*e;f.z=f.az+(nz+fz*vl-f.az)*e;f.y=Math.sin(Math.PI*k)*hub*.55;sch=Math.sin(Math.PI*k)*.6;if(k>=1){lockt();f.m=0;}}}
      else if(Math.hypot(f.x-nx,f.z-nz)>(st>.02||W.fest?G.tol*.8:G.tol)&&(schw<0||schw===3-i)){f.w=1;f.k=0;f.m=2;f.ax=f.x;f.az=f.z;schw=i;}}f.frei=0;
    if(!f.w){const dx=(f.X-x)/sc,dz=(f.Z-z)/sc;f.x=dx*c-dz*s;f.z=dx*s+dz*c;f.y=0;const ex=f.x-nx,ez=f.z-nz,e=Math.hypot(ex,ez),mx=G.Dm*(lauf?.66:st>.02?.24:.45);const ms=h?9:19;if(e>mx||Math.abs(ez)>ms){const q=e>mx?mx/e:1;f.x=nx+ex*q;f.z=nz+kl37(ez*q,-ms,ms);f.X=x+(f.x*c+f.z*s)*sc;f.Z=z+(-f.x*s+f.z*c)*sc;}}
    // Handwurzel, Zehen
    const zk=B.v?sch*(h?.80:1.0)*(1*S.gw[0]+1.55*S.gw[1]+1.75*S.gw[2])*-.85:sch*(h?.42:.36);f.kl+=(zk-f.kl)*(1-Math.exp(-dt*40));const zp=f.w?-(h?.95:.80)*sch:(h?.55:.32)*ph;f.pf+=(zp-f.pf)*(1-Math.exp(-dt*40));
    // Ziel des Fußgelenks
    const Hj=_y.d,sch0=B.v?2:0;Hj.copy(J[B.b[0]]).sub(J[sch0]).applyQuaternion(b[sch0].quaternion).add(b[sch0].position);const Z=_y.e.set(f.x,B.yb+f.y+(f.w?0:Math.max(0,-ph)*(h?.9:1.8)),f.z);if(!B.v&&si>0)Z.y-=.6*si;
    let kz=f.kl,kp=f.pf;
    // in der Luft: Beine nach dem Verlauf des Sprungs
    if(lu>.002){const k=.5-.5*Math.tanh(S.vy/(h?110:150)),v=h?1:2.4;const ax=B.v?Hj.x+(4+13*k)*v:Hj.x+(-15+19*k)*v,ay=B.v?Hj.y-(15+8.5*k)*v:Hj.y-(18.5-3*k)*v;_y.f.set(ax,ay,Hj.z+B.s*.6);Z.lerp(_y.f,lu);kz+=(((B.v?-1.15*(1-k)-.15:.25*k)-kz))*lu;kp+=((B.v?-.55+.45*k:-.85)-kp)*lu;f.x=Z.x;f.z=Z.z;if(!f.w||f.m!==2){f.w=1;f.k=.55;f.m=2;f.ax=f.x;f.az=f.z;}}
    // steigendes Pferd (und raufende Hunde): Vorderbeine schlagen
    if(st>.02&&B.v){const q=Math.min(1,st*2.6),w=S.uhr*(h?13:7.5)+(B.s>0?0:1.9),v=h?1:2.5;_y.f.set(Hj.x+(9.5+3.8*Math.sin(w))*v,Hj.y-(13.5+3.6*Math.cos(w))*v,Hj.z+B.s*(h?1:0));Z.lerp(_y.f,q);kz+=(-1.25-.35*Math.sin(w+.8)-kz)*q;kp+=(-.75-kp)*q;f.x=Z.x;f.z=Z.z;f.frei=1;if(!f.w||f.m!==2){f.w=1;f.k=.5;f.m=2;f.ax=f.x;f.az=f.z;}}
    const F=B.v?vorn20(o,B,Hj,Z,kz,kp,h?3.2:7.5):hinten20(o,B,Hj,Z,(si>0&&!B.v?.39*si:0)+kz,kp);if(!f.w&&F>1)sinkt=Math.max(sinkt,(F-1)*B.lv);}
  S.sk+=((sinkt>0?Math.min(h?3:7,S.sk+sinkt):0)-S.sk)*(1-Math.exp(-dt*(sinkt>0?18:5)));
  // ---- Hals und Kopf: der Kopf bleibt ruhig, der Hals gleicht den Rumpf aus
  const tr=th-fl*.45,aus=h?.80:.45;let n1=zi20(S,'n1',W.n1||0,8,dt),n2=zi20(S,'n2',W.n2||0,8,dt),kp=zi20(S,'kp',W.kp||0,10,dt);const ky=zi20(S,'ky',W.ky||0,W.kh||7,dt),kr=zi20(S,'kr',W.kr||0,8,dt);
  if(!h){n1+=w0*.055*cs(2,.05)+w2*.085*cs(1,.12);n2+=w0*.03*cs(2,.10)+w2*.05*cs(1,.16);kp-=w2*.04*cs(1,.1);}else{n1+=w0*.03*cs(2,.05)-w2*.05*cs(1,.2);}
  const at=Math.sin(S.uhr*(h?1.7:1.1))*.012;n1+=-tr*aus*.40+at;n2+=-tr*aus*.35;kp+=-tr*aus*.25-at;
  const ket=(i,v,a,yy,rr)=>{_y.q.setFromEuler(_y.eu.set(rr,yy,a,'YZX'));b[i].quaternion.copy(b[v].quaternion).multiply(_y.q);b[i].position.copy(J[i]).sub(J[v]).applyQuaternion(b[v].quaternion).add(b[v].position);};
  ket(3,2,n1,ky*.30+bi*.3,0);ket(4,3,n2,ky*.28+bi*.2,0);ket(5,4,kp,ky*.42,kr);
  const ma=zi20(S,'ma',W.ma||0,W.mh||24,dt),zu=zi20(S,'zu',W.zu||0,6,dt);ket(6,5,-ma,0,0);ket(7,6,ma*.30+zu*.10,Math.sin(S.uhr*3)*.08*zu,0);if(h){{const q=_y.f.set((2.1+.32*Math.sin(S.uhr*26))*zu,.46*zu+.5*Math.min(.5,ma),.35*zu*Math.sin(S.uhr*.7)).applyQuaternion(b[7].quaternion);b[7].position.add(q);}ket(31,7,-1.15*zu-.12*zu*Math.sin(S.uhr*26-.6),.12*zu*Math.sin(S.uhr*.9),0);b[31].scale.set(1+.95*zu,1,1+.10*zu);}
  // Ohren zucken ab und zu
  if(S.uhr>S.ohT){S.ohT=S.uhr+.6+Math.random()*3;S.oh[Math.random()<.5?0:1]=(Math.random()-.4)*.9;}S.oh[0]*=Math.exp(-dt*3);S.oh[1]*=Math.exp(-dt*3);const oh=zi20(S,'oh',W.oh||0,9,dt);
  for(const[i,q,sd]of[[8,0,1],[9,1,-1]]){const a=(oh<0?-oh*(h?.95:1.05):-oh*.10)+w2*.10*cs(1,.4),dr2=(oh<0?oh*.35:0)*sd+S.oh[q]*sd*.6;ket(i,5,a,dr2,-(oh<0?-oh*.30:0)*sd);}
  // Rute/Schweif: federt nach, wedelt
  const ru=zi20(S,'ru',W.ru||0,6,dt),wd=zi20(S,'wd',W.wd||0,6,dt),wf=W.wf||16,wq=Math.sin(S.uhr*wf)*wd;if(dt>0){fed37(S.ry,kl37(S.w*.10,-.6,.6)+wq*.55,h?16:7,h?.45:.35,dt);fed37(S.rz,ru+kl37(u*(h?.0006:.0016),0,h?.35:.62)+w2*(h?.20:.16)*cs(1,.55)-kl37(S.vy*.0012,-.4,.4),h?15:7.5,.42,dt);}
  const ay=S.ry.x,az=S.rz.x;ket(10,0,-az*.8+th*.35*(1-si)-si*.95,ay*.9,0);ket(11,10,-az*.55+(h?-si*.35:0),ay*.8+wq*.25,0);ket(12,11,-az*.35+(h?-si*.25:.10*Math.sin(S.uhr*1.3)),ay*.7+wq*.35,0);
  // Haare schwingen (Mähne), Zügel
  if(!h&&dt>0){fed37(S.ho,-hy*.35-kl37(u*.006,0,2.4),13,.28,dt);fed37(S.hz,-S.w*.8,11,.3,dt);o.mat.userData.u.uHa.value.set(kl37(S.ho.x*1.2,-4,2),kl37(Math.abs(S.ho.v)*.03,0,2.2),kl37(S.hz.x,-3,3));}
  if(!h){const q=b[31];if(o.zuegel){q.position.copy(o.zuegel);q.quaternion.identity();}else{q.position.set(J[31].x+6,J[31].y-5.2,0).sub(J[2]).applyQuaternion(b[2].quaternion).add(b[2].position);q.quaternion.copy(b[2].quaternion);}}
  S.neu=0;S.u=u;S.th=th;
  const gr=o.grp;gr.scale.setScalar(sc);gr.position.set(x,y,z);gr.rotation.set(0,yaw,0);if(W.kipp){const cy=G.C[1]*sc;_y.f.set(0,cy,0).applyEuler(_y.eu.set(0,yaw,W.kipp,'XYZ'));gr.rotation.set(0,yaw,W.kipp);gr.position.set(x-_y.f.x,y+cy-_y.f.y,z-_y.f.z);}
  return o;}
// ---------- Tier bauen (mit Vorrat) ----------
function neu20(fa,gr){const k=fa+'|'+gr,pl=T20.pool[k];if(pl&&pl.length){const o=pl.pop();o.st=null;o.zuegel=null;o.grp.visible=true;fig3Flash(o,0);fig3Tint(o,0);return o;}
  const A=daten20(FE20[fa].a),mat=mat20(fa),mesh=new T3.SkinnedMesh(geo20(A,gr),mat),B=A.J.map(j=>{const q=new T3.Bone();q.position.copy(j);mesh.add(q);return q;});mesh.bind(new T3.Skeleton(B,A.inv.map(m=>m.clone())),new T3.Matrix4());mesh.castShadow=true;mesh.receiveShadow=false;
  const grp=new T3.Group();grp.add(mesh);const D=()=>new T3.Object3D();return{grp,mesh,mat,bones:B,A,fa,k,sc:FE20[fa].z||1,st:null,t20:1,scarf:{visible:true},body:D(),head:D(),jaw:D(),tail:D(),ears:[D(),D()],legs:[]};}
function frei20(o){if(!o)return;o.grp.visible=false;if(o.grp.parent)o.grp.parent.remove(o.grp);const pl=T20.pool[o.k]||(T20.pool[o.k]=[]);if(pl.length<8)pl.push(o);}
// ---------- Launen: was der Hund gerade tut ----------
function wunsch20(o){const W=o.W||(o.W={});W.ge=W.th=W.dx=W.si=W.st=W.n1=W.n2=W.kp=W.ky=W.kr=W.ma=W.zu=W.oh=W.ru=W.wd=W.fz=W.br=0;W.wf=16;W.mh=24;W.kh=7;W.fest=0;W.kipp=0;return W;}
function blick20(o,W,x,z,yaw,zx,zy,zz,g){const dx=zx-x,dz=zz-z,l=Math.hypot(dx,dz),a=wk37(Math.atan2(-dz,dx||.01)-yaw),q=Math.abs(a)>2.2?Math.max(0,1-(Math.abs(a)-2.2)*2):1,ho=(o.A.hund?35:98)*(o.sc||1);W.ky+=kl37(a,-1.15,1.15)*g*q;W.kp+=kl37(Math.atan2(zy-ho,Math.max(20,l)),-.6,.6)*g*q*.8;}
function hund20(o,mode,q){const S=o.st,W=wunsch20(o),t=S?S.uhr:0,u=S&&S.u||0,hech=a=>{W.ma=a+.07*Math.sin(t*26);W.zu=1;};q=q||{};
  if(mode==='sit'){W.si=1;W.wd=.35+.5*(q.lieb||0);W.wf=13;W.ru=.1;W.oh=.6;W.n1=.06;hech(.30);W.kr=.16*Math.sin(t*.55)*Math.max(0,Math.sin(t*.21));}
  else if(mode==='bite'){W.dx=-3.4;W.ge=3.2;W.th=-.12;W.n1=-.16;W.n2=-.08;const w=Math.sin(t*24)*(.55+.45*Math.sin(t*3.1));W.ky=.62*w;W.kr=.40*Math.sin(t*24+.7);W.kh=60;W.ma=.10;W.oh=-.8;W.ru=.45;W.wd=.12;W.fz=3.4;W.br=.35;}
  else if(mode==='knurr'){W.ge=4;W.th=-.10;W.n1=-.40;W.n2=-.10;W.kp=.16;W.ma=.20+.03*Math.sin(t*44);W.oh=-.9;W.ru=.16;W.fz=1.6;W.br=.25;}
  else if(mode==='bell'){const k=Math.pow(Math.max(0,Math.sin(t*15)),2);W.n1=.05+.05*k;W.kp=.10*k;W.ma=.08+.52*k;W.mh=60;W.oh=.5;W.ru=.35;W.wd=.2;W.th=.03*k;}
  else if(mode==='rauf'){W.fest=1;W.st=q.st||0;W.ge=2.5*(1-Math.min(1,W.st*3));W.n1=-.10+.18*Math.sin(t*11+(q.p||0));W.n2=.10*Math.sin(t*13);W.kp=.12;W.ky=.50*Math.sin(t*12+(q.p||0));W.kr=.55*Math.sin(t*9.5+1);W.kh=30;W.ma=.42+.24*Math.sin(t*25);W.mh=50;W.oh=-1;W.ru=.5;W.wd=.25;W.br=.12;}
  else if(mode==='flucht'){W.n1=-.30;W.n2=-.10;W.kp=.18;W.oh=-1;W.ru=-1.0;W.ma=.22;W.zu=.6;W.ge=1.2;}
  else if(mode==='benom'){W.ge=2.6;W.n1=-.38;W.n2=-.2;W.ky=.42*Math.sin(t*5.2);W.kr=.30*Math.sin(t*4.1);W.kh=20;W.oh=-.5;W.ru=-.4;W.ma=.16;W.br=.4;}
  else if(mode==='jump'){W.n1=-.12;W.n2=-.04;W.kp=.14;W.oh=-.6;W.ma=q.boese?.55:.34;W.zu=q.boese?0:1;W.ru=.4;W.wd=q.boese?0:.6;}
  else if(u>190){W.n1=-.34;W.n2=-.14;W.kp=.16;W.oh=-.55;hech(.26);W.ru=.30;if(q.boese){W.zu=.3;W.ma=.30;}}
  else if(u>70){W.n1=-.16;W.n2=-.06;W.kp=.06;W.oh=.1;hech(.22);W.ru=.26;W.wd=.08;}
  else if(u>9){const sn=q.streun?ss37((Math.sin(t*.42+(o.ph||0))-.25)*4):0;W.n1=-.10-.52*sn;W.n2=-.04-.42*sn;W.kp=.10*sn;W.oh=.25;W.ru=.12;W.wd=.22;W.wf=9;if(sn<.3)hech(.16);}
  else{W.oh=.6;W.ru=q.boese?.35:.18;W.wd=(q.lieb?.55:.14);W.wf=q.lieb?17:8;if(!q.boese)hech(.24);else W.ma=.05;}
  return W;}
// ---------- Hunde auf dem Tek-Gelände ----------
{const _n=dog3New,_p=dog3Pose,_l=dog3Place;
  dog3New=function(v){if(!T20.an)return _n.apply(this,arguments);try{const o=neu20('h'+(((v|0)%5+5)%5),'0');o.gr='0';o.ph=Math.random()*6;o.v=v;return o;}catch(e){fehl20(e,'bauen');return _n.apply(this,arguments);}};
  dog3Pose=function(o,mode){if(!o||!o.t20)return _p.apply(this,arguments);o.m20=mode;};
  dog3Place=function(o,x,y,z,face,sc){if(!o||!o.t20)return _l.apply(this,arguments);try{const yz=face<0?Math.PI+.35:-.35;if(o.yg===undefined||!o.st||T-o.yT>30)o.yg=yz;else if(T!==o.yT)o.yg+=wk37(yz-o.yg)*(1-Math.pow(.84,T-o.yT));o.yT=T;
    const gr=o.scarf.visible?'0,1':'0';if(o.gr!==gr){o.gr=gr;o.mesh.geometry=geo20(o.A,gr);}const lieb=o.scarf.visible?1:0,W=hund20(o,o.m20||'stand',{lieb,streun:!lieb});
    if(o.m20!=='jump'&&W.si>0||!(o.st&&o.st.u>9))blick20(o,W,x,z,o.yg,P.x,GROUND-P.y+58,ev&&ev.type==='teksite'&&typeof TSF!=='undefined'?TSF.hz:G3HZ,.85);tier20(o,x,GROUND-y,z,o.yg,W);}catch(e){fehl20(e,'Gelände');}};}
// ---------- Das Rudel im Kampf ----------
{const _pk=pack3Upd;pack3Upd=function(){if(!T20.an)return _pk.apply(this,arguments);
  const show=G3.on&&state==='PLAY'&&packOn()&&(!ev||packSt()||(ev.type==='rigsturm'));for(const[d,o]of PACK.o){if(!PACK.dogs.includes(d)||!o.t20){if(o.t20)frei20(o);else{G3.scene.remove(o.grp);tsDisposeAll(o.grp);}PACK.o.delete(d);}else if(!show)o.grp.visible=false;}if(!show)return;
  const V=G3.view,st=packSt();PACK.dogs.forEach(d=>{try{let o=PACK.o.get(d);if(!o){o=neu20('h'+(((d.v|0)%5+5)%5),'0,1');PACK.o.set(d,o);}if(o.grp.parent!==G3.scene)G3.scene.add(o.grp);
    const vis=d.x>V.x0-120&&d.x<V.x0+V.w+120;o.grp.visible=vis;if(!vis){if(o.st)o.st.neu=1;return;}
    const e=d.tgt,beisst=d.st==='bite'||d.st==='drag',rauf=d.st==='x32f';let W,vor=0,yaw=d.yaw||0;
    if(rauf)W=hund20(o,'rauf',{st:d.st20||0,p:0});
    else if(beisst){W=hund20(o,'bite');if(e){const l=Math.hypot(e.x-d.x,enZ(e)-d.z);vor=kl37(27*o.sc-l,0,22);W.kp-=.10;}}
    else{W=hund20(o,d.mode==='jump'?'jump':d.mode==='sit'?'sit':d.st==='run'?'run':'stand',{lieb:d.st==='roam'?1:0,boese:d.st==='run'?1:0});if(d.st==='roam'&&!(o.st&&o.st.u>60))blick20(o,W,d.x,d.z,yaw,P.x,GROUND-P.y+58,st?RS.hz:G3HZ,.9);}
    o.vor=(o.vor||0)+(vor-(o.vor||0))*.35;const jy=beisst||rauf?0:d.jy||0;tier20(o,d.x-Math.cos(yaw)*o.vor,(st?0:GROUND-groundAt(d.x))+jy,d.z+Math.sin(yaw)*o.vor,yaw,W);}catch(err){fehl20(err,'Rudel');}});};}
// ---------- Polizeihund: Schäferhund mit Geschirr ----------
{const _n=x32bDogNew,_f=x32bDogFree,_d=x32bDogs3,_c=x32bClouds3;
  x32bDogNew=function(){if(!T20.an)return _n.apply(this,arguments);try{const o=neu20('polizei','0,2');o.sc=1.08;G3.scene.add(o.grp);return o;}catch(e){fehl20(e,'Polizeihund');return _n.apply(this,arguments);}};
  x32bDogFree=function(o){if(o&&o.t20)frei20(o);else _f.apply(this,arguments);};
  x32bClouds3=function(){if(!T20.an)return _c.apply(this,arguments);};
  x32bDogs3=function(){if(!T20.an)return _d.apply(this,arguments);const seen=new Set();
    for(const e of enemies){if(e.type!=='pdog'||!e.rs||e.gone)continue;try{let o=X32B.dogO.get(e);if(!o){o=x32bDogNew();X32B.dogO.set(e,o);}seen.add(e);if(!o.t20)continue;const yaw=e.yaw||0,L=e.st==='lunge';
      const mode=e.dead?((e.fleeT||0)<14?'benom':'flucht'):e.x32f?'rauf':e.air?'jump':e.stun>0||e.hurt>0?'benom':L?(e.stT>14?'knurr':'jump'):e.st==='back'?'bell':'run',W=hund20(o,mode,{boese:1,st:e.st20||0,p:2.2});
      if(!e.dead&&!e.x32f&&!e.air){const cd=PACK.dogs.find(d=>d.tgt===e);if(cd)blick20(o,W,e.x,e.rz,yaw,cd.x,34,cd.z,.8);else if(mode!=='benom')blick20(o,W,e.x,e.rz,yaw,P.x,GROUND-P.y+50,RS.hz,.7);}
      if(e.air)W.kipp=e.aRot||0;tier20(o,e.x,(e.jy||0)+(e.ry||0),e.rz,yaw,W);o.grp.visible=true;
      if(e.flash>0)fig3Flash(o,Math.min(.42,.12*e.flash),[1,.93,.86]);else if(L&&e.stT>14&&!e.dead){const k=.5+.5*Math.sin(T*.42);fig3Flash(o,.16+.26*k,[2.1,.14,.20]);}else fig3Flash(o,0);}catch(err){fehl20(err,'Polizeihund');}}
    for(const[e,o]of Array.from(X32B.dogO))if(!seen.has(e)){X32B.dogO.delete(e);x32bDogFree(o);}};}
// Rauferei: Die Hunde steigen gegeneinander, schnappen und kreisen; Staub und Fellbüschel statt der Comic-Wolke (Dauer und Ausgang wie bisher)
{const _t=x32bFightTick,_e=x32bFightEnd;x32bFightTick=function(F){const n0=parts.length;_t.apply(this,arguments);if(!T20.an||F.done)return;if(parts.length>n0)parts.length=n0;const d=F.d,e=F.e,t=F.t;if(F.a0===undefined){F.a0=Math.atan2(d.z-F.z,d.x-F.x);F.r0=Math.max(18,Math.hypot((d.x-e.x)/2,(d.z-e.rz)/2));}
  const hoch=ss37((t-10)/14)*(1-ss37((t-F.dur+12)/12)),s1=hoch*(.34+.20*Math.sin(t*.19)),s2=hoch*(.32+.22*Math.sin(t*.19+2.0)),a=F.a0+t*.034+.35*Math.sin(t*.07),r=21-6.5*hoch+2.2*Math.sin(t*.37),c=Math.cos(a),s=Math.sin(a);
  d.st20=Math.max(0,s1);e.st20=Math.max(0,s2);d.x=F.x+c*r;d.z=F.z+s*r;e.x=F.x-c*r;e.rz=F.z-s*r;d.yaw=Math.atan2(s,-c)+.16*Math.sin(t*.23);e.yaw=Math.atan2(-s,c)+.16*Math.sin(t*.21+1);d.jy=e.jy=0;
  if(t%4===0)staub8(F.x+rnd(-12,12),F.z+rnd(-8,8),1,{r:rnd(6,10),a:.24});if(t%7===0)rauch8(F.x+rnd(-8,8),rnd(20,34),F.z+rnd(-6,6),{k:2,vx:rnd(-1.4,1.4),vy:rnd(.6,1.6),vz:rnd(-1,1),g:-.045,br:.95,r:rnd(.9,1.6),dr:.03,L:ri(26,44),a:.85,c:pick(['#4a3a2a','#8a6c4c','#6b5138','#2a2420','#b8a88e'])});};
  x32bFightEnd=function(F){const d=F&&F.d,e=F&&F.e;if(d)d.st20=0;if(e)e.st20=0;return _e.apply(this,arguments);};}
// ---------- Pferd ----------
function ross20(H,x,z,yaw,rear,art,ek){const S=H.st,t=S?S.uhr:0,u=S&&S.u||0,W=wunsch20(H);W.wf=2.6;W.wd=.10+.22*Math.max(0,Math.sin(t*.7));W.st=rear>.02?rear:0;
  if(rear>.06){W.n1=-.16;W.n2=-.20;W.kp=-.10;W.oh=-.8;W.ma=.30+.10*Math.sin(t*19);W.ru=.45;}
  else if(art==='flucht'){W.n1=.10;W.n2=.02;W.kp=.24;W.oh=-.8;W.ru=.55;W.ma=.10;}
  else if(u>232){W.n1=-.24;W.n2=-.10;W.kp=.20;W.oh=-.6;W.ru=.35;W.ma=.08;}
  else if(u>118){W.n1=.04;W.n2=.02;W.kp=-.06;W.oh=.4;W.ru=.12;}
  else{W.n1=.03*Math.sin(t*.8);W.kp=-.05+.05*Math.sin(t*1.7)*Math.max(0,Math.sin(t*.33));W.oh=.5;}
  tier20(H,x,0,z,yaw,W);if(H.st.u>200&&H.st.f)for(const f of H.st.f){if(!f.w&&f.st20){f.st20=0;if(Math.random()<.55)staub8(f.X,f.Z,1,{r:rnd(4,8),dr:.34,a:.22});}else if(f.w)f.st20=1;}return H;}
{const _n=x32bHorseNew,_f=x32bHorseFree,_h=x32bHorses3;
  x32bHorseNew=function(){if(!T20.an)return _n.apply(this,arguments);try{T20.nr=(T20.nr||0)+1;const o=neu20(T20.nr%3===0?'pferd2':'pferd','0,1');G3.scene.add(o.grp);return o;}catch(e){fehl20(e,'Pferd');return _n.apply(this,arguments);}};
  x32bHorseFree=function(o){if(o&&o.t20)frei20(o);else _f.apply(this,arguments);};
  x32bHorses3=function(){if(!T20.an)return _h.apply(this,arguments);for(const[e,H]of Array.from(X32B.horseO)){if(!enemies.includes(e)||e.gone){X32B.horseO.delete(e);x32bHorseFree(H);continue;}if(H.used!==G3.frame)H.grp.visible=false;}
    for(const h of X32B.horses){if(!h.o.t20)continue;try{h.o.zuegel=null;ross20(h.o,h.x,h.z,h.yaw,h.rear,'flucht');h.o.grp.visible=true;}catch(e){fehl20(e,'Pferd ohne Reiter');}}};}
// ---------- Reiter: sitzt im Sattel, Füße in den Bügeln, Zügel in der linken Hand, Knüppel rechts ----------
B37.typ.reiter=1;SB37.reiter=SB37.cop;
const RE20={R:{fig:0,w:1,T:[0,0,0],D:[1,0,0],N:[0,.1,-1],p:[-.4,-.6,.8],g:.95},L:{fig:1,w:1,T:[0,0,0],D:[1,0,0],N:[0,.2,1],p:[-.7,-.6,-.5],g:.95}};
function reiter20(o,K,C,pp,gnd,aim,opt){const e=C.e;if(e.dead||!T20.an)return bulle37(o,K,C,pp,gnd,aim,opt);
  let H=X32B.horseO.get(e);if(!H){H=x32bHorseNew();X32B.horseO.set(e,H);}if(!H.t20)return bulle37(o,K,C,pp,gnd,aim,opt);H.used=G3.frame;
  const D=r35Dim(o),lg=D.leg,F=K.F,yaw=e.yaw||0,st=e.st;K.bul=1;K.eig=0;K.rd=null;const tt=T+(hitstop>0?0:G3.sub||0);let df=K.t===undefined?0:tt-K.t;if(df<0||df>40)df=0;df=Math.min(df,8);K.t=tt;const dt=df/60;K.uhr=(K.uhr||0)+dt;K.yaw=yaw;
  ross20(H,e.x,e.rz,yaw,e.rear||0,st);const S=H.st,B=H.bones[2],J=H.A.J[2],sz=(x,y,z,v)=>v.set(x-J.x,y-J.y,z-J.z).applyQuaternion(B.quaternion).add(B.position),p=S.ph,w1=S.gw[1]*S.mv,w2=S.gw[2]*S.mv,rear=S.p.st||0;
  // Wünsche je nach Lage: Vorlage, aus dem Sattel, Zügelhand vor
  const an=st==='charge'?1:0,sch=st==='melee',ta=st==='tell';let vo=.03+.10*w1+.10*w2+.40*an+rear*.55+(ta?.06:0),auf=2.4*w1*Math.max(0,Math.sin(TAU*(p-.10)))+an*3.0+w2*.5*(1+Math.cos(TAU*(p-.9)));
  const m=sch?26-(e.stT-(hitstop>0?0:G3.sub||0)):0;if(sch){const L=taf37([[0,0,0],[9,-.16,-.34],[15,.36,.34],[19,.32,.28],[26,0,0]],m,_t37);vo+=L[0];K.dr=L[1];}else K.dr=0;
  K.vo20=(K.vo20===undefined?vo:K.vo20)+(vo-(K.vo20===undefined?vo:K.vo20))*(1-Math.exp(-dt*(sch?26:9)));K.au20=(K.au20||0)+(auf-(K.au20||0))*(1-Math.exp(-dt*22));K.dr20=(K.dr20||0)+(K.dr-(K.dr20||0))*(1-Math.exp(-dt*24));
  if(e.hurt>0&&!(K.hA>=e.hurt)){K.hv.v-=8;K.hr.v+=(Math.random()-.5)*12;K.hd.v+=(Math.random()-.5)*10;}K.hA=e.hurt>0?e.hurt:0;fed37(K.hv,0,12,.34,dt);fed37(K.hr,0,11,.40,dt);fed37(K.hd,0,13,.40,dt);fed37(K.le,kl37(-S.vy*0,0,0),10,.5,dt);
  const hp=sz(-2.6,81.4+K.au20,0,_y.a);F.fill(0);F[0]=hp.x/lg;F[1]=(hp.y-D.ank)/lg;F[2]=hp.z/lg;const ro=kl37(-S.w*S.u*.0007,-.2,.2),wi=.035*w2*Math.cos(TAU*(p-.15));
  _y.eu.set(ro,0,S.th*.55-K.vo20*.55,'YZX');_y.q.setFromEuler(_y.eu).toArray(F,3);_y.eu.set(ro*.8+K.hr.x*.4,K.dr20+K.hd.x*.5,-K.vo20+wi+K.hv.x*-.6*-1,'YZX');_y.q.setFromEuler(_y.eu).toArray(F,7);_y.q.toArray(F,55);_y.eu.set(ro*.4,K.dr20*.3,-K.vo20*.35,'YZX');_y.q.setFromEuler(_y.eu).toArray(F,11);
  for(const[f,s,y,k]of[[15,1,21,25],[18,-1,23,28]]){const v=sz(-3.2-an*1.5,51.3,15.7*s,_y.b);F[f]=v.x/lg;F[f+1]=(v.y-D.ank)/lg;F[f+2]=v.z/lg;F[y]=-.24*s;F[y+1]=-.15-.10*an+rear*.3;F[k]=.80;F[k+1]=.22;F[k+2]=.66*s;}
  const A=[.22,-.96,.16,.95,.10,-.10,.98,.05,0,0,.1,-1];for(let i=0;i<12;i++){F[31+i]=A[i];F[43+i]=i%3===2?-A[i]:A[i];}m35Norm(F);
  // Hände
  const zl=RE20.L,h=sz(8.9+3.4*an+w2*1.3*Math.cos(TAU*(p-.3)),86.9+an*.8,-2.6,_y.c);zl.T[0]=h.x;zl.T[1]=h.y;zl.T[2]=h.z;zl.D[0]=.93;zl.D[1]=.12+S.th*.8;zl.D[2]=.30;
  const zr=RE20.R,w=K.uhr;let a;if(ta)a=[-1+2.2*Math.cos(w*11),D.sy+13,D.sz+4+2.2*Math.sin(w*11),-.18,.96,.12];else if(an)a=[5,D.sy+12.5,D.sz+4,.30,.93,.10];
  else if(sch){const Q=taf37([[0,8,D.sy-8,D.sz+4,.80,.55,.1],[9,-4,D.sy+13,D.sz+6,-.35,.92,.15],[13,13,D.sy+8,D.sz+6,.82,.45,.1],[16,18,D.sy-9,D.sz+3,.78,-.62,0],[20,12,D.sy-17,D.sz,.55,-.83,-.1],[26,8,D.sy-8,D.sz+4,.80,.55,.1]],m,_t37);a=[Q[0],Q[1],Q[2],Q[3],Q[4],Q[5]];}
  else a=[8.4+.5*Math.sin(w*2),D.sy-9.5,D.sz+3.5,.86,.42,.08];
  const V=K.ha20||(K.ha20=a.slice()),kk=1-Math.exp(-dt*(sch?34:10));for(let i=0;i<6;i++){V[i]+=(a[i]-V[i])*kk;}zr.T[0]=V[0];zr.T[1]=V[1];zr.T[2]=V[2];zr.D[0]=V[3];zr.D[1]=V[4];zr.D[2]=V[5];
  K.zR=zr;K.zL=zl;K.W=null;K.sch=null;K.az=0;
  const X=K.Xb||(K.Xb={hands:{R:K.hR,L:K.hL},look:[0,0],lw:0,res:(q,s,DD)=>armB37(o,K,q,s,DD)});X.hands.R=K.hR;X.hands.L=K.hL;K.hR.w=K.hL.w=.01;K.hR.T.set(0,0,0);const dx=P.x-e.x,dz=RS.hz-e.rz,la=wk37(Math.atan2(-dz,dx||.01)-yaw);X.look[0]=kl37(-la,-1.15,1.15);X.look[1]=kl37(Math.atan2(GROUND-P.y+60-114,Math.max(30,Math.hypot(dx,dz))),-.6,.2);X.lw=(Math.abs(la)<2.1?.8:.2)*(1-kl37(Math.abs(K.hv.x)*2,0,.85));
  X.g=.9;K.gX=.9;X.gR=X.gL=undefined;K.f=G3.frame;K.on=true;const h2=o.bones[2].scale.x;pose37(o,F,X);o.bones[2].scale.setScalar(h2);
  // Zügel laufen in die linke Hand
  H.zuegel=(H.zv||(H.zv=VV20())).set(.6,-3.6,.6).applyQuaternion(o.bones[14].quaternion).add(o.bones[14].position);H.bones[31].position.copy(H.zuegel);H.bones[31].quaternion.identity();
  K.ja=K.ja||new Float32Array(45);K.jb=K.jb||new Float32Array(45);if(T!==K.jT){const q=K.ja;K.ja=K.jb;K.jb=q;K.jN=T-(K.jT===undefined?T-1:K.jT);K.jT=T;}gel37(o,K.jb);K.gx=e.x;K.gy=0;K.gz=e.rz;K.gw=yaw;K.jg=K.jg||[0,0,0,0];K.vx=S.vx/60;K.vz=S.vz/60;}
{const _r=x32bRider3;x32bRider3=function(e,o){const H=X32B.horseO.get(e);if(!T20.an||!(H&&H.t20||e.dead&&o.k37&&o.k37.rd))return _r.apply(this,arguments);if(e.dead)return;
  fig3Item(o,'bt','baton','hdF',0);H.grp.visible=!(X32.ck>.35&&X32.run&&!e.dead&&x32InView(e.x,e.rz,46));e.ph=(e.ph||0)+(e.mv||0)*.1;e.x32bLift=0;o.grp.rotation.order='XYZ';o.grp.scale.setScalar(1);o.grp.position.set(e.x,0,e.rz);o.grp.rotation.set(0,e.yaw||0,0);};}
// tödlich getroffen: kippt seitlich aus dem Sattel
{const _d=x32bRiderDie;x32bRiderDie=function(e){_d.apply(this,arguments);if(!T20.an)return;const s=e.x32bFall?e.x32bFall.side:1,y=e.yaw||0;e.ri37=[Math.sin(y)*s-Math.cos(y)*.35,Math.cos(y)*s+Math.sin(y)*.35];e.kb=e.ri37[0]*2.6;e.kbz=e.ri37[1]*2.6;};}

// ---------- Vorarbeit: Daten im Menü entpacken, Grafikprogramm in den ersten Bildern des Levels bauen (kein Ruckeln beim ersten Hund) ----------
{const Q=['schaefer','misch','pferd'];let n=0;const _r=render;render=function(){if(Q.length&&T20.an&&state==='MENU'&&!FE13.q.length&&++n%12===0){try{const k=Q.shift();daten20(k);}catch(e){fehl20(e,'Daten');}}return _r.apply(this,arguments);};}
{const _u=g3UpdEnts;g3UpdEnts=function(){_u.apply(this,arguments);if(!T20.an||state!=='PLAY')return;try{const W=T20.w||(T20.w={});if(W.o){if(++W.n>=3){W.o.mesh.frustumCulled=true;frei20(W.o);W.o=null;}return;}const k=G3.q+'|'+c32Fein();if(W.k===k||ev&&ev.type==='rigsturm')return;W.k=k;
  const o=neu20('polizei','0,2');o.mesh.frustumCulled=false;G3.scene.add(o.grp);tier20(o,P.x,-260,G3HZ,0,wunsch20(o));o.grp.scale.setScalar(.01);W.o=o;W.n=0;}catch(e){fehl20(e,'Vorarbeit');}};}
