// ================= Stand 3D-32 · Teil G: FIGUREN NEU (echte Körper, simulierte Kleidung, gebackene Texturen) =================
// Körper: MakeHuman-Grundmodell (CC0), eigene Formen, Kleidung per Stoffsimulation, Texturen selbst berechnet. Daten: <script id="c32-NAME"> (JSON):
//   meta {nv,li,lo,hi,pt,M,P,raw,em}, geo (Deflate, base64), a = Farbe (WebP), n = Ebenen nx|ny|AO|Rauheit (WebP, 2×2 Felder, grau)
// Skelett: Knochen 0–16 wie bisher (fig3Pose), 17–43 Zusatzknochen als Kinder (Becken, Wirbelsäule, Schlüsselbeine, Finger, Kiefer, Lider, Brauen, Mundwinkel, Augen, Verdrehung, Zehen, Lippen).
const C32={on:true,d:{},g:{},t:{},img:{},n:44,PAR:[-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,11,21,11,14,24,14,2,2,2,2,2,2,2,2,2,10,13,9,12,5,8,2,27],
  // Hauptknochen je Zusatzknochen (starre Körperteile, Schnitte)
  MAIN:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,1,1,1,1,11,11,11,14,14,14,2,2,2,2,2,2,2,2,2,10,13,9,12,5,8,2,2],
  key:{},lod:1,mode:'',P:{}};
function c32Tag(n){return typeof document!=='undefined'?document.getElementById('c32-'+n):null;}
// Figur ist da: eingebettet – oder als eigene Datei (data-src) und schon geladen
function c32El(n){const e=c32Tag(n);return e&&e.dataset.src&&!C32.d[n]?null:e;}
function c32Raw(n){if(C32.d[n]!==undefined)return C32.d[n];const e=c32Tag(n);if(e&&e.dataset.src)return null;let d=null;if(e){try{d=JSON.parse(e.textContent);e.textContent='';}catch(x){console.warn('Figur-Daten',n,x);}}return C32.d[n]=d;}
function c32B64(s){const b=atob(s),n=b.length,a=new Uint8Array(n);for(let i=0;i<n;i++)a[i]=b.charCodeAt(i);return a;}
// ---------- Entpacken (Deflate ohne Kopf) ----------
function c32Inflate(src,size){const out=new Uint8Array(size);let ip=0,op=0,bb=0,bn=0;
  const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  const bits=n=>{while(bn<n){bb|=src[ip++]<<bn;bn+=8;}const v=bb&((1<<n)-1);bb>>>=n;bn-=n;return v;};
  // Tabelle: Codelängen → schnelles Nachschlagen (bis 15 Bit, umgedrehte Bits)
  const tab=L=>{let m=0;for(const l of L)if(l>m)m=l;const cnt=new Uint16Array(17),nx=new Uint16Array(17);for(const l of L)cnt[l]++;cnt[0]=0;let c=0;for(let i=1;i<=m;i++){c=(c+cnt[i-1])<<1;nx[i]=c;}
    const T=new Uint16Array(1<<m);for(let s=0;s<L.length;s++){const l=L[s];if(!l)continue;let v=nx[l]++,r=0;for(let i=0;i<l;i++){r=(r<<1)|(v&1);v>>=1;}for(let i=r;i<T.length;i+=1<<l)T[i]=(s<<4)|l;}return{T,m};};
  const sym=t=>{while(bn<t.m){bb|=(ip<src.length?src[ip]:0)<<bn;ip++;bn+=8;}const e=t.T[bb&((1<<t.m)-1)],l=e&15;bb>>>=l;bn-=l;return e>>4;};
  let FL=null,FD=null,last=0;
  while(!last){last=bits(1);const ty=bits(2);let tl,td;
    if(ty===0){ip-=bn>>3;bb=0;bn=0;const n=src[ip]|src[ip+1]<<8;ip+=4;out.set(src.subarray(ip,ip+n),op);ip+=n;op+=n;continue;}
    if(ty===1){if(!FL){const l=new Uint8Array(288);l.fill(8,0,144);l.fill(9,144,256);l.fill(7,256,280);l.fill(8,280,288);FL=tab(l);FD=tab(new Uint8Array(30).fill(5));}tl=FL;td=FD;}
    else{const hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,cl=new Uint8Array(19),O=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(let i=0;i<hc;i++)cl[O[i]]=bits(3);const tc=tab(cl),L=new Uint8Array(hl+hd);let i=0;
      while(i<hl+hd){const s=sym(tc);if(s<16)L[i++]=s;else{let p=0,r;if(s===16){p=L[i-1];r=3+bits(2);}else if(s===17)r=3+bits(3);else r=11+bits(7);while(r--)L[i++]=p;}}tl=tab(L.subarray(0,hl));td=tab(L.subarray(hl));}
    for(;;){const s=sym(tl);if(s<256)out[op++]=s;else if(s===256)break;else{const a=s-257,n=LB[a]+bits(LX[a]),d=sym(td),w=DB[d]+bits(DX[d]);for(let i=0;i<n;i++){out[op]=out[op-w];op++;}}}}
  return out;}
// ---------- Geometrie ----------
function c32Load(n){if(C32.g[n])return C32.g[n];const D=c32Raw(n);if(!D)return null;const m=D.meta,nv=m.nv,R=c32Inflate(c32B64(D.geo),m.raw);D.geo=null;let p=0;
  const p16=(n,c,f)=>{for(let k=0;k<c;k++){let a=0;for(let i=0;i<n;i++){const z=R[p+i]|R[p+n+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;f(i,k,a);}p+=2*n;}},p8=(n,c,f)=>{for(let k=0;k<c;k++){let a=0;for(let i=0;i<n;i++){a=(a+R[p+i])&255;f(i,k,a);}p+=n;}};
  const pos=new Float32Array(nv*3),sc=[0,1,2].map(i=>(m.hi[i]-m.lo[i])/65535);p16(nv,3,(i,k,a)=>{pos[i*3+k]=m.lo[k]+a*sc[k];});
  // Vollbart der Nebenfiguren: Schale etwas vor die Haut setzen (sonst Löcher in Nahaufnahmen)
  {const h=m.pt.find(p=>p[0]==='head');for(const p of m.pt)if(/^k_beard_/.test(p[0])&&h){let x=0,z=0;for(let i=h[1];i<h[1]+h[2];i++){x+=pos[i*3];z+=pos[i*3+2];}x/=h[2];z/=h[2];for(let i=p[1];i<p[1]+p[2];i++){const dx=pos[i*3]-x,dz=pos[i*3+2]-z,l=Math.hypot(dx,dz)||1,w=.62;pos[i*3]+=dx/l*w;pos[i*3+2]+=dz/l*w;pos[i*3+1]-=.12;}}}
  const oc=new Uint8Array(nv*2);p8(nv,2,(i,k,a)=>{oc[i*2+k]=a;});const nrm=new Int16Array(nv*4);
  for(let i=0;i<nv;i++){let x=(oc[i*2]-128)/127,y=(oc[i*2+1]-128)/127,z=1-Math.abs(x)-Math.abs(y);if(z<0){const t=x;x=(1-Math.abs(y))*(x>=0?1:-1);y=(1-Math.abs(t))*(y>=0?1:-1);}const l=32767/Math.hypot(x,y,z);nrm[i*4]=x*l;nrm[i*4+1]=y*l;nrm[i*4+2]=z*l;}
  const uv=new Uint16Array(nv*2);p16(nv,2,(i,k,a)=>{uv[i*2+k]=a;});const si=new Uint8Array(nv*4),sw=new Uint8Array(nv*4);p8(nv,4,(i,k,a)=>{si[i*4+k]=a;});p8(nv,4,(i,k,a)=>{sw[i*4+k]=a;});
  const ix=m.li.map(n=>{const I=new Uint16Array(n);let a=0;for(let i=0;i<n;i++){const z=R[p+i]|R[p+n+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;I[i]=a;}p+=2*n;return I;});
  const x4=new Uint8Array(nv*4);m.pt.forEach((q,k)=>{const e=Math.round(Math.min(1,(m.em&&m.em[k]||0)/4)*255);for(let i=q[1];i<q[1]+q[2];i++){x4[i*4]=q[3];x4[i*4+1]=q[4]||0;x4[i*4+2]=e;x4[i*4+3]=k;}});
  const at={position:new T3.BufferAttribute(pos,3),normal:new T3.BufferAttribute(nrm,4,true),uv:new T3.BufferAttribute(uv,2,true),skinIndex:new T3.BufferAttribute(si,4),skinWeight:new T3.BufferAttribute(sw,4,true),c32x:new T3.BufferAttribute(x4,4)};
  const mk=I=>{const g=new T3.BufferGeometry();for(const k in at)g.setAttribute(k,at[k]);g.setIndex(new T3.BufferAttribute(I,1));g.boundingSphere=new T3.Sphere(new T3.Vector3(0,42,0),90);g.boundingBox=new T3.Box3(new T3.Vector3(-60,-5,-60),new T3.Vector3(60,95,60));return g;};
  const M=m.M.map(a=>new T3.Matrix4().set(a[0],a[3],a[6],a[9],a[1],a[4],a[7],a[10],a[2],a[5],a[8],a[11],0,0,0,1)),inv=M.map(x=>x.clone().invert());
  // örtliche Ruhelage der Zusatzknochen (gegenüber dem Elternknochen); Verdreh-Knochen liegen im Spiel deckungsgleich auf dem Elternknochen
  const loc=M.map((x,i)=>{if(i<17||(i>=36&&i<=39))return null;const q=new T3.Quaternion(),v=new T3.Vector3(),s=new T3.Vector3();inv[C32.PAR[i]].clone().multiply(x).decompose(v,q,s);return{v,q};});
  return C32.g[n]={n,m,mk,lods:[],at,ix,on:null,M,inv,loc,pt:m.pt,rig:null,va:{},ha:m.pt.some(q=>q[3]===2)};}
// Dreiecksliste und Netz einer Detailstufe (erst bauen, wenn sie gebraucht wird)
function c32Ix(G,l){if(G.ix[l])return G.ix[l];const I=G.base.ix[l],on=G.on;let n=0,p=0,o=0;G.pt.forEach((q,k)=>{if(on[k])n+=q[5][l];});const J=new Uint16Array(n);G.pt.forEach((q,k)=>{const c=q[5][l];if(on[k]){J.set(I.subarray(p,p+c),o);o+=c;}p+=c;});return G.ix[l]=J;}
function c32Geo(G,l){return G.lods[l]||(G.lods[l]=G.mk(c32Ix(G,l)));}
function c32SetLod(o,l){o.c32.lod=l;o.mesh.geometry=c32Geo(o.c32.G,l);}
// Variante: nur bestimmte Teile der Figur (gleiche Punkte, eigene Dreiecksliste)
function c32Var(G,key,hide){G=G.base||G;if(G.va[key])return G.va[key];return G.va[key]=Object.assign({},G,{base:G,va:null,rig:null,vk:key,on:G.pt.map(q=>!hide(q[0])),ix:[],lods:[]});}
function c32Dress(o,key,hide){const c=o.c32,V=c32Var(c.G,key,hide);if(c.G===V)return;c.G=V;o.mesh.geometry=c.rigid?c32Rigid(V):c32Geo(V,c.lod);}
// Farbe einer Zone: w 0 = Textur unverändert, 1 = Textur (halbe Helligkeit) · 2 · Farbe, 2+Bezugshelligkeit = umfärben nach Helligkeit, 4+ Tarn, 6+ Batik, 8+ Metall, 10+ Neon, 12+ Glitzer
function c32Zone(o,i,col,w){const q=new T3.Color(col);o.mat.userData.u.uZ.value[i].set(q.r,q.g,q.b,w===undefined?1:w);}
function c32Mul(o,i,r,g,b){o.mat.userData.u.uZ.value[i].set(r/2,g/2,b/2,1);}
// starre Fassung (abgetrennte Körperteile): jedes Dreieck hängt ganz an einem Hauptknochen
function c32Rigid(G){if(G.rig)return G.rig;const I=c32Ix(G,1).length>600?c32Ix(G,1):c32Ix(G,0),si=G.at.skinIndex.array,sw=G.at.skinWeight.array,mp=new Map(),src=[],bn=[],J=new Uint16Array(I.length),w=new Float32Array(17);
  for(let t=0;t<I.length;t+=3){w.fill(0);for(let c=0;c<3;c++)for(let k=0;k<4;k++)w[C32.MAIN[si[I[t+c]*4+k]]]+=sw[I[t+c]*4+k];let b=0;for(let i=1;i<17;i++)if(w[i]>w[b])b=i;for(let c=0;c<3;c++){const v=I[t+c],key=v*32+b;let j=mp.get(key);if(j===undefined){j=src.length;mp.set(key,j);src.push(v);bn.push(b);}J[t+c]=j;}}
  const n=src.length,g=new T3.BufferGeometry();for(const k of['position','normal','uv','c32x']){const a=G.at[k],s=a.itemSize,A=new a.array.constructor(n*s);for(let i=0;i<n;i++)for(let c=0;c<s;c++)A[i*s+c]=a.array[src[i]*s+c];g.setAttribute(k,new T3.BufferAttribute(A,s,a.normalized));}
  const a=new Uint8Array(n*4),b=new Uint8Array(n*4);for(let i=0;i<n;i++){a[i*4]=bn[i];b[i*4]=255;}g.setAttribute('skinIndex',new T3.BufferAttribute(a,4));g.setAttribute('skinWeight',new T3.BufferAttribute(b,4,true));g.setIndex(new T3.BufferAttribute(J,1));g.boundingSphere=new T3.Sphere(new T3.Vector3(0,42,0),90);return G.rig=g;}
// ---------- Texturen ----------
// Eine Figur nach der anderen: Bild auspacken → auf die nötige Größe umrechnen → auf die Grafikkarte laden → Zwischenspeicher freigeben
// (sonst lägen beim Start mehrere hundert MB ausgepackte Bilder im Handy-Speicher). Die gepackten Bilder bleiben für den Notfall
// (Grafikkarte verliert ihren Inhalt, z. B. nach langem Wechsel in eine andere App) erhalten.
const C32Q={L:[],run:0};
// Handy: Die feinen Texturen (1536) bekommen nur die vier Helden. Bei wenig Speicher oder wenn die Grafikkarte schon einmal ihren Inhalt verloren hat, reicht 1024 für alle
function c32Size(n){const q=G3.q||'hoch';if(q==='niedrig')return 768;if(!isTouch)return 1536;return q==='mittel'||C32.knapp||(navigator.deviceMemory||8)<=4||n==='al'||n==='jessA'?1024:1536;}
function c32Pic(s){return new Promise(r=>{const i=new Image();i.decoding='async';i.onload=()=>r(i);i.onerror=()=>r(null);i.src='data:image/webp;base64,'+s;});}
// Eigene Dateien (Artefakt): Abruf mit Fortschritt, bricht nach 20 s ohne Daten ab, höchstens drei Versuche. Klappt es nicht, bleibt die alte Figur.
const C32N={p:{},b:{},z:0,hi:0};
function c32Get(n){if(C32N.p[n])return C32N.p[n];const e=c32Tag(n),src=e&&e.dataset.src;if(!src)return Promise.resolve(c32Raw(n));
  const one=async()=>{const ac=new AbortController();let tm=0;const arm=()=>{clearTimeout(tm);tm=setTimeout(()=>ac.abort(),20000);};arm();
    try{const r=await fetch(src,{signal:ac.signal});if(!r.ok)throw new Error('HTTP '+r.status);if(!r.body||!r.body.getReader)return JSON.parse(await r.text());const rd=r.body.getReader(),dc=new TextDecoder(),L=[];let b=0;
      for(;;){const q=await rd.read();if(q.done)break;arm();b+=q.value.length;C32N.b[n]=b;L.push(dc.decode(q.value,{stream:true}));}L.push(dc.decode());return JSON.parse(L.join(''));}finally{clearTimeout(tm);}};
  return C32N.p[n]=(async()=>{for(let i=0;i<3;i++){try{const D=await one();if(D&&D.meta&&D.a)return C32.d[n]=D;}catch(x){console.warn('Figur-Datei',n,x&&x.message);}C32N.b[n]=0;await new Promise(r=>setTimeout(r,500+i*1500));}C32N.p[n]=null;return null;})();}
function c32Img(n){if(C32.img[n])return C32.img[n];const e=c32Tag(n),far=!!(e&&e.dataset.src)&&C32.d[n]===undefined,D0=far?null:c32Raw(n);if(!far&&(!D0||!D0.a))return null;const I=C32.img[n]={ok:false,p:null};
  I.p=new Promise(res=>{const go=D=>{C32Q.L.push(async()=>{try{await c32Fill(n,D);}catch(e){console.warn('Figur-Bild',n,e);}I.ok=true;res(n);});c32Next();};if(D0)go(D0);else c32Get(n).then(D=>{if(D)go(D);else{delete C32.img[n];res(null);}});});return I;}
function c32Next(){if(C32Q.run)return;const f=C32Q.L.shift();if(!f)return;C32Q.run=1;f().then(()=>{C32Q.run=0;c32Next();});}
function c32Up(t,data,w){t.dispose();t.image={data,width:w,height:w};t.needsUpdate=true;if(!G3.R)return;try{G3.R.initTexture(t);t.image=null;}catch(e){if(!t.image)t.image={data,width:w,height:w};}}
async function c32Fill(n,D){const t=c32Tex(n),S=c32Size(n),cv=C32.cv||(C32.cv=document.createElement('canvas')),px=(im,sx,sy,sw,w)=>{if(cv.width!==w||cv.height!==w){cv.width=w;cv.height=w;}const x=C32.cx||(C32.cx=cv.getContext('2d',{willReadFrequently:true}));x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,sx,sy,sw,sw,0,0,w,w);return x.getImageData(0,0,w,w).data;};
  const a=await c32Pic(D.a);if(a){const w=Math.min(S,a.naturalWidth);c32Up(t.a,new Uint8Array(px(a,0,0,a.naturalWidth,w).buffer),w);}
  const m=await c32Pic(D.n);if(m){const h=m.naturalWidth/2|0,w=Math.min(S,h),o=new Uint8Array(w*w*4);for(let q=0;q<4;q++){const d=px(m,(q&1)*h,(q>>1)*h,h,w);for(let i=q,j=0;i<o.length;i+=4,j+=4)o[i]=d[j];}c32Up(t.n,o,w);}
  t.full=true;c32Load(n);}
function c32Tex(n){if(C32.t[n])return C32.t[n];
  const an=G3.R&&G3.R.capabilities?Math.min(isTouch?4:8,G3.R.capabilities.getMaxAnisotropy()):1,mk=v=>{const t=new T3.DataTexture(new Uint8Array(v),1,1,T3.RGBAFormat);t.flipY=false;t.generateMipmaps=true;t.minFilter=T3.LinearMipmapLinearFilter;t.magFilter=T3.LinearFilter;t.anisotropy=an;t.needsUpdate=true;return t;};
  return C32.t[n]={a:mk([120,110,120,255]),n:mk([128,128,255,190]),full:false};}
// Grafikkarte hat ihren Inhalt verloren: alle geladenen Figuren neu hochladen
function c32Lost(){const cv=G3.R&&G3.R.domElement;if(!cv||C32._cl)return;C32._cl=1;cv.addEventListener('webglcontextrestored',()=>setTimeout(()=>{C32.knapp=1;const L=Object.keys(C32.img);for(const n of L)delete C32.img[n];for(const n of L)c32Img(n);},60));}
// ---------- Material ----------
const C32GLSL=`
varying vec2 vUvC;varying vec4 vX;varying vec4 vZ;varying vec3 vBp;uniform sampler2D uAlb,uNrm;
#ifdef C32_DC
uniform sampler2D uDcT;uniform vec4 uDa[C32_DC];uniform vec4 uDb[C32_DC];uniform vec4 uDc[C32_DC];uniform float uDcF,uDcM;
#endif
uniform float uNk;
float vGloss=0.0;vec4 gNM;float gAO=1.0;
float m16(){return floor(vX.x+.5);}
float gMet=0.0,gEmi=0.0,gRgh=-1.0;
float c3h(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float c3n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(c3h(i),c3h(i+vec3(1,0,0)),f.x),mix(c3h(i+vec3(0,1,0)),c3h(i+vec3(1,1,0)),f.x),f.y),mix(mix(c3h(i+vec3(0,0,1)),c3h(i+vec3(1,0,1)),f.x),mix(c3h(i+vec3(0,1,1)),c3h(i+vec3(1,1,1)),f.x),f.y),f.z);}
// Outfits: 2 umfärben, 4 Tarnmuster, 6 Batik, 8 Metall, 10 Neon, 12 Glitzer (dazu die Bezugshelligkeit des Stoffs); rote Zierstreifen bleiben rot
vec3 c32Pat(vec3 al){float md=floor(vZ.a*.5+.001)*2.0,L=dot(al,vec3(.3,.59,.11))/max(.02,vZ.a-md),kr=smoothstep(.28,.42,al.r-al.g)*(1.0-smoothstep(.08,.2,al.g-al.b))*step(md,5.0);vec3 c=vZ.rgb;
  if(md==4.0){float a=c3n(vBp*.40)+.5*c3n(vBp*.95+7.0),b=c3n(vBp*.52+19.0)+.5*c3n(vBp*1.1+3.0),e=c3n(vBp*.6+31.0)+.5*c3n(vBp*1.4+11.0);c=mix(c,c*.45,smoothstep(.76,.80,a));c=mix(c,mix(c,vec3(.42,.30,.18),.7),smoothstep(.84,.88,b));c=mix(c,c*.22,smoothstep(.98,1.02,e));}
  else if(md==6.0){vec2 q=vec2(vBp.x+.25*abs(vBp.z)-1.0,vBp.y-51.0);float r=length(q),t=r*.052+atan(q.y,q.x)/6.2831853+.16*c3n(vBp*.35);vec3 h=.55+.45*cos(6.2831853*(t+vec3(.0,.33,.67)));float s=.5+.5*sin(6.2831853*(t*6.0+c3n(vBp*.8)*.6));c=mix(h,mix(c,vec3(1.0),.75),s*s*.55);}
  else if(md==8.0){gMet=.80;gRgh=.25;c*=1.02+.30*L;L=min(L,1.15);}
  else if(md==10.0){gEmi=.30*smoothstep(.45,1.0,L);c*=.86;}
  else if(md==12.0){vec3 k=floor(vBp*5.5);float h=c3h(k+3.0);vec3 v=normalize(vViewPosition);float w=abs(sin(h*61.0+dot(v,vec3(23.0,17.0,9.0))*(1.0+h)+vBp.x*.7));gEmi=pow(w,26.0)*3.2;gRgh=.30;c=mix(c,vec3(1.0),pow(w,30.0)*.7);}
  return mix(clamp(mix(c*L,vec3(1.0),clamp((L-1.0)*.35,0.0,.6)),0.0,1.0),al,kr);}
mat3 c32Tbn(vec3 N,vec3 p,vec2 uv){vec3 q0=dFdx(p),q1=dFdy(p);vec2 a=dFdx(uv),b=dFdy(uv);vec3 r1=cross(q1,N),r0=cross(N,q0);vec3 T=r1*a.x+r0*b.x,B=r1*a.y+r0*b.y;float d=max(dot(T,T),dot(B,B));float s=d==0.0?0.0:inversesqrt(d);return mat3(T*s,B*s,N);}
`;
if(typeof crewLogoTex==='function'){const _c=crewLogoTex;crewLogoTex=function(k){if(k!=='maskR')return _c(k);if(LOGO_TEX[k])return LOGO_TEX[k];const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');x.fillStyle='#c3202a';x.beginPath();x.ellipse(128,128,124,126,0,0,TAU);x.fill();x.fillStyle='#1c0f0a';x.beginPath();x.ellipse(128,128,110,112,0,0,TAU);x.fill();x.drawImage(_c('mask').image,24,20,208,212);const t=new T3.CanvasTexture(cv);t.anisotropy=4;return LOGO_TEX[k]=t;};}
// Aufdrucke (Crew-Logos, Tattoos): liegen als Abbildung im Atlas, werden im Shader aufgetragen (scharf, gehen mit dem Stoff mit, beim Blick nach links lesbar)
const C32DC={};
// Schriftzug der Polizei (je Land), füllt das ganze Feld
// roter Gasmasken-Aufnäher auf Alex' Jacke
function c32Gas(x,X,Q){x.save();x.translate(X,0);x.scale(Q/256,Q/256);x.fillStyle='#d3202c';for(const s of[-1,1]){x.beginPath();x.moveTo(128+s*66,70);x.lineTo(128+s*122,42);x.lineTo(128+s*124,72);x.lineTo(128+s*76,104);x.fill();}
  x.beginPath();x.moveTo(128,18);x.bezierCurveTo(206,18,214,92,196,138);x.bezierCurveTo(186,176,164,196,150,204);x.lineTo(106,204);x.bezierCurveTo(92,196,70,176,60,138);x.bezierCurveTo(42,92,50,18,128,18);x.fill();x.beginPath();x.arc(128,206,36,0,TAU);x.fill();x.fillStyle='#160609';for(const s of[-1,1]){x.beginPath();x.ellipse(128+s*37,100,25,29,s*.18,0,TAU);x.fill();}x.beginPath();x.arc(128,208,21,0,TAU);x.fill();x.strokeStyle='#d3202c';x.lineWidth=5;for(let i=-1;i<2;i++){x.beginPath();x.moveTo(110,208+i*9);x.lineTo(146,208+i*9);x.stroke();}
  x.strokeStyle='#ff8a8a';x.lineWidth=5;for(const s of[-1,1]){x.beginPath();x.arc(128+s*37,100,17,-2.4,-1.1);x.stroke();}x.restore();}
function c32Pol(x,X,S){const t=LV.label||'POLIZEI';x.save();x.beginPath();x.rect(X,0,S,S);x.clip();x.font='900 100px "Arial Black",Impact,Arial,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';const w=x.measureText(t).width;x.translate(X+S/2,S*.88);x.scale(S*.95/w,S*.80/72);x.fillStyle='#e9edf4';x.fillText(t,0,0);x.restore();}
function c32Dec(n0){const G=C32.g[n0],L=G&&G.m.dc,pol=!!(L&&L.some(d=>d.t==='pol')),n=n0+(pol?'@'+LV.k:'');if(C32DC[n]!==undefined)return C32DC[n];if(!L||!L.length||typeof crewLogoTex!=='function'||typeof document==='undefined')return C32DC[n]=null;
  const cv=document.createElement('canvas'),N=L.length,Q=pol?512:256;cv.width=Q*N;cv.height=Q;const x=cv.getContext('2d'),a=[],b=[],c=[];const PR=typeof C32PR!=='undefined'?C32PR:[],pr=L.some(d=>d.t==='pr'),M=N+(pr?PR.length:0);if(pr){cv.width=Q*M;PR.forEach((f,j)=>{x.save();x.translate((N+j)*Q,0);x.beginPath();x.rect(0,0,Q,Q);x.clip();x.scale(Q/256,Q/256);try{f(x);}catch(e){console.warn('Motiv',j,e);}x.restore();});}
  L.forEach((d,i)=>{if(d.t==='pol')c32Pol(x,i*Q,Q);else if(d.t==='gasR')c32Gas(x,i*Q,Q);else if(d.t!=='pr')x.drawImage(crewLogoTex(d.t).image,i*Q,0,Q,Q);const[A,B,C,D,E,F]=d.m,q=A*E-B*D||1e-9;
    a.push(new T3.Vector4(E/q,-B/q,(B*F-C*E)/q,d.k));b.push(new T3.Vector4(-D/q,A/q,(C*D-A*F)/q,d.t==='pr'?N:i));const w=d.c||(d.t==='orn'||d.t==='tttI'?[1,1,1,.86]:[.95,.93,.97,.96]);c.push(new T3.Vector4(...w));});
  const t=new T3.CanvasTexture(cv);t.flipY=false;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=T3.LinearMipmapLinearFilter;return C32DC[n]={t,a,b,c,N,M,T:L.map(d=>d.t)};}
// Figuren aus normaler Spielentfernung: mehr Helligkeit, Farbkraft und Kantenlicht; Startbild, Garderobe und Porträts bleiben unverändert, Story-Szenen bekommen die Hälfte
const C32_SKIN={value:.80},C32_PL={value:0},C32_POP={value:new T3.Vector3(1,1,1)},C32_POPV=[1.17,1.24,1.45];
function c32PopSet(){const m=state==='MENU'||typeof GD32!=='undefined'&&GD32.on?0:ev&&(ev.type==='dlg'||ev.type==='pick')?.5:1,v=C32_POP.value;v.set(1+(C32_POPV[0]-1)*m,1+(C32_POPV[1]-1)*m,1+(C32_POPV[2]-1)*m);C32_PL.value=1-m;/* Porträtlicht: nur im Menü, in der Garderobe und in Gesprächen */}
{const _rd=render;render=function(){c32PopSet();return _rd.apply(this,arguments);};}
// feine Oberfläche: aus nur, wenn NIEDRIG selbst gewählt wurde; die Automatik (C32.sanft) behält die Programme, damit das Bild nicht stehen bleibt
function c32Fein(){return G3.q!=='niedrig'||!!C32.sanft;}
function c32Mat(n,o){o=o||{};const T=c32Tex(n),ha=!!(C32.g[n]&&C32.g[n].ha),dc=c32Dec(n),m=new T3.MeshStandardMaterial({color:0xffffff,roughness:.8,metalness:0,transparent:!!o.transparent,opacity:o.opacity===undefined?1:o.opacity,side:o.side||(ha?T3.DoubleSide:T3.FrontSide)});if(ha)m.shadowSide=T3.BackSide;
  const Z=[];for(let i=0;i<12;i++)Z.push(new T3.Vector4(1,1,1,0));
  m.userData.u={uFlash:{value:new T3.Vector4(1,1,1,0)},uTint:{value:new T3.Vector4(1,1,1,0)},uEm:{value:0},uRimB:{value:1},uRcH:{value:new T3.Vector4(1,1,1,0)},uHR:{value:new T3.Vector4(1,1,1,0)},uZ:{value:Z},uAlb:{value:T.a},uNrm:{value:T.n},uNk:{value:1}};if(dc)Object.assign(m.userData.u,{uDcT:{value:dc.t},uDa:{value:dc.a},uDb:{value:dc.b.map(v=>v.clone())},uDc:{value:dc.c.map(v=>v.clone())},uDcF:{value:0},uDcM:{value:dc.M}});
  m.onBeforeCompile=function(sh){const u=this.userData.u;Object.assign(sh.uniforms,u,{uPop:C32_POP,uSkin:C32_SKIN,uPl:C32_PL,uRim:U3.uRim,uRimK:U3.uRimK,uRc1:U3.uRc1,uRc2:U3.uRc2,uRd1:U3.uRd1,uRd2:U3.uRd2,uKeyD:U3.uKeyD,uLdr:U3.uLdr,uRimG:U3.uRimG});
    const det=!!(G3.R&&G3.R.capabilities&&G3.R.capabilities.isWebGL2)&&c32Fein();
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 c32x;uniform vec4 uZ[12];varying vec2 vUvC;varying vec4 vX;varying vec4 vZ;varying vec3 vBp;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvUvC=uv;vX=c32x;vBp=position;vZ=uZ[int(c32x.y+.5)];');
    if(sh.vertexShader.indexOf('attribute vec2 uv')<0&&!/USE_UV/.test(''))sh.vertexShader=sh.vertexShader;
    sh.fragmentShader=(dc?'#define C32_DC '+dc.a.length+'\n':'')+(det?'#define C32_N\n':'')+(ha?'#define C32_HA\n':'')+sh.fragmentShader
      .replace('#include <common>','#include <common>\nuniform vec4 uFlash;uniform vec4 uTint;uniform float uEm;uniform float uRimK;uniform float uRimB;uniform vec4 uHR;uniform vec3 uPop;uniform float uSkin;uniform float uPl;\nfloat fWrap=.25;float fSSS=0.0;\n'+C32GLSL+F22GLSL)
      .replace('#include <lights_physical_pars_fragment>',c32LPP())
      .replace('#include <map_fragment>',`gNM=texture2D(uNrm,vUvC);
#ifdef C32_HA
if(m16()==2.0){if(gNM.a<(vX.z>2.0?vX.z/255.0:.42))discard;gNM.a=.44;}else if(!gl_FrontFacing)discard;
#endif
{vec3 al=texture2D(uAlb,vUvC).rgb;if(vZ.a>1.5)al=c32Pat(al);else if(vZ.a>.5)al=clamp(al*2.0*vZ.rgb,0.0,1.0);
#ifdef C32_DC
for(int i=0;i<C32_DC;i++){vec2 d=vec2(dot(uDa[i].xyz,vec3(vUvC,1.0)),dot(uDb[i].xyz,vec3(vUvC,1.0)));vec2 e=clamp(d,.012,.988);float on=step(abs(d.x-e.x)+abs(d.y-e.y),1e-5)*step(abs(vX.w-uDa[i].w),.5);e.x=mix(e.x,1.0-e.x,uDcF);vec4 q=texture2D(uDcT,vec2((e.x+uDb[i].w)/uDcM,e.y));al=mix(al,q.rgb*uDc[i].rgb,q.a*uDc[i].a*on);}
#endif
diffuseColor.rgb=pow(al,vec3(2.2));gAO=gNM.b;}`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(gRgh>0.0?mix(gNM.a,gRgh,.8):gNM.a,.06,1.0);')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=m16()==4.0?.9:gMet;')
      .replace('#include <normal_fragment_maps>',`#ifdef C32_HA
  if(m16()==2.0)normal=normalize(vNormal);
#endif
#ifdef C32_N
  {vec2 xy=(gNM.rg*2.0-1.0)*uNk;vec3 tn=vec3(xy,sqrt(max(.04,1.0-dot(xy,xy))));normal=normalize(c32Tbn(normal,-vViewPosition,vUvC)*tn);}
#endif`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*((m16()==2.0?0.0:vX.z/255.0*4.0)+uEm+gEmi);{float m=m16();fWrap=m==1.0?.24:m==0.0?.22:m==2.0?.3:.1;fSSS=m==1.0?.55:0.0;}`)
      .replace('#include <output_fragment>',`{vec3 nV=normalize(normal),vV=normalize(vViewPosition);float nv0=dot(nV,vV),NdV=clamp(nv0,0.0,1.0),rf=smoothstep(-.30,.10,nv0)*(1.0-.8*smoothstep(.22,.8,fwidth(nv0)));/* Flimmern an fernen Kanten dämpfen */float mm=m16();
  vec3 nW=inverseTransformDirection(nV,viewMatrix),vW=inverseTransformDirection(vV,viewMatrix);float em1=mm==2.0?1.0:1.0-min(vX.z/255.0*4.0,1.0);
  float ao=gAO,ao2=mix(1.0,ao,.65);
  float lit=smoothstep(-.25,.55,dot(nW,uKeyD))*ao2;vec3 dc=diffuseColor.rgb;
  // Spiegelungen der Studio-Umgebung
  vec3 Rw=reflect(-vW,nW);vec3 F0=mix(vec3(.04),dc,metalnessFactor);vec3 Fr=F0+(max(vec3(1.0-roughnessFactor),F0)-F0)*pow(1.0-NdV,5.0)*rf;
  // Haut: farbige Partylichter nur gedämpft annehmen, sonst verfälschen sie Nase und Wangen
  if(mm==1.0){vec3 td=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,lr=td/max(dc,vec3(.02));outgoingLight+=dc*mix(vec3(dot(lr,vec3(.3,.55,.15))),lr,.30-.16*uPl)-td;}
  if(mm==2.0){vec3 td=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,lr=td/max(dc,vec3(.02));outgoingLight+=dc*mix(vec3(dot(lr,vec3(.3,.55,.15))),lr,.55-.25*uPl)-td;}
  if(mm==1.0&&uPl>0.0){vec3 sp=reflectedLight.directSpecular;outgoingLight+=mix(vec3(dot(sp,vec3(.34))),sp,1.0-.90*uPl)*(1.0-.45*uPl)-sp;}
  // Porträtlicht: weiches warmes Licht aus Blickrichtung, damit man die Gesichter erkennt
  if(mm==0.0&&uPl>0.0){vec3 td=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,lr=td/max(dc,vec3(.02));outgoingLight+=dc*mix(vec3(dot(lr,vec3(.3,.55,.15))),lr,1.0-.45*uPl)-td;}
  if(uPl>0.0)outgoingLight+=dc*vec3(1.0,.965,.945)*smoothstep(-.40,1.0,dot(nW,normalize(vW+vec3(0.0,.30,0.0))))*uPl*(mm==1.0?.36:mm==2.0?.20:.13)*mix(.45,1.0,ao);
  float ks=gMet>0.0?1.15:mm==0.0?.55:mm==1.0?.7:mm==2.0?.10:1.25;vec3 ev=env22(Rw,roughnessFactor);if(mm==5.0)outgoingLight-=reflectedLight.directSpecular*.85;if(mm==5.0)ev=mix(vec3(dot(ev,vec3(.34))),ev,.25)*.42;if(mm==1.0)ev=mix(ev,vec3(dot(ev,vec3(.34)))*.62,.92*uPl);outgoingLight+=ev*Fr*ks*em1*ao*mix(1.0,1.9,step(3.0,mm));
  if(mm==2.0){// Haar: zwei Glanzbänder quer zur Wuchsrichtung
    vec3 tg=normalize(cross(nW,cross(vec3(0.0,1.0,0.0),nW)+vec3(1e-4,0.0,0.0)));float hG=vX.z>2.0?.12:1.0;
#ifdef C32_N
    if(vX.z<=2.0){vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vUvC),s1=dFdy(vUvC);vec3 tv=q1*s0.x-q0*s1.x;float tl=dot(tv,tv);if(tl>1e-20){tg=inverseTransformDirection(tv*inversesqrt(tl),viewMatrix);tg=normalize(tg-nW*dot(tg,nW));}}
#endif
    vec3 hH=normalize(uKeyD+vW);float th=dot(tg,hH),t2=th-.16;
    outgoingLight+=(vec3(1.0,.95,.88)*pow(sqrt(max(0.0,1.0-th*th)),90.0)*(.012+.30*dc)+dc*pow(sqrt(max(0.0,1.0-t2*t2)),22.0)*.55)*lit*hG;outgoingLight+=dc*pow(max(dot(-vW,uKeyD),0.0),3.0)*.4*(1.0-NdV);}
  else if(mm==1.0){float f=pow(1.0-NdV,3.5);outgoingLight+=dc*f*.35*lit+vec3(1.0,.9,.8)*pow(max(dot(nW,normalize(uKeyD+vW)),0.0),38.0)*.055*(1.0-roughnessFactor)*2.0*lit;}
  else if(mm==0.0){outgoingLight+=dc*pow(1.0-NdV,2.4)*.55*rf*(.3+.7*lit);}
  if(mm==5.0||mm==3.0){float gS=max(dot(nW,normalize(uKeyD+vW)),0.0);outgoingLight+=vec3(1.0,.97,.93)*pow(gS,mix(24.0,260.0,1.0-roughnessFactor))*(1.0-roughnessFactor)*(mm==5.0?.10:.55)*ao;}
  if(mm==5.0&&vX.z>.5){// Augen: fester Lichtpunkt oben links wie von einem Studiolicht, damit der Blick lebt
    float gE=smoothstep(.9940,.9978,dot(nV,normalize(vec3(-.12,.055,1.0))));outgoingLight+=vec3(1.0,.98,.95)*gE*.62*ao;}
  if(mm==2.0&&!gl_FrontFacing)outgoingLight*=.44;/* Innenseite der Frisur liegt im Schatten */
  // Haut: Belichtung zurücknehmen, Lichter weich auslaufen lassen, damit Falten, Bart und Wangenschatten stehen bleiben
  if(mm==1.0){float lS=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=mix(vec3(lS),outgoingLight,mix(.86,.98,uPl))*mix(vec3(.985,1.0,1.10),vec3(1.0,.960,1.015),uPl)*uSkin/(1.0+.30*max(lS-.45,0.0));}
  // zurück in den Farbraum der Bild-Pipeline
  outgoingLight=pow(max(outgoingLight,vec3(0.0)),vec3(1.0/2.2));
  // zwei farbige Gegenlichter an der zugewandten Kante, Leuchten des gespielten Helden
  float fr=pow(1.0-NdV,3.4)*rf;float ra=smoothstep(.0,.7,dot(nW,uRd1)),rb=smoothstep(.0,.7,dot(nW,uRd2));float rk=(mm==1.0?.11-.07*uPl:mm==2.0?.16-.06*uPl:mm==3.0?.7:1.0-.35*uPl)*mix(.35,1.0,ao);
  outgoingLight+=(uRc1*ra+mix(uRc2,uRcH.rgb,uRcH.a)*rb)*fr*uRimK*uRimB*uRimG*.62*rk*em1*mix(uPop.z,1.0,step(.5,uLdr));
  outgoingLight+=uHR.rgb*pow(1.0-NdV,2.8)*rf*uHR.a*.55*em1;
  if(uLdr<.5){float lP=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=max(mix(vec3(lP),outgoingLight,uPop.y),vec3(0.0))*uPop.x;}// aus Spielentfernung kräftiger, damit sich Figuren vom Hintergrund abheben
  outgoingLight=mix(outgoingLight,uTint.rgb*max(dot(outgoingLight,vec3(.3,.55,.15)),.25)*1.6,uTint.a);
  outgoingLight=mix(outgoingLight,uFlash.rgb,uFlash.a);
  if(uLdr>.5)outgoingLight=film22(outgoingLight);}
#include <output_fragment>`)
      .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=C32_AMB*gAO*mix(1.0,gAO,.5);reflectedLight.directDiffuse*=mix(1.0,gAO,.55);reflectedLight.directSpecular*=gAO*(m16()==2.0?.30:1.0);')
      .replace('#define STANDARD','#define STANDARD\n#define C32_AMB '+C32.amb.toFixed(3));};
  m.customProgramCacheKey=()=>'c32|'+(c32Fein()?1:0)+(ha?'h':'')+(dc?'d'+dc.a.length:'');return m;}
C32.amb=.42;
// Umgebungsverdeckung im Bild begrenzen: Gesichter, Münder und Falten saufen nicht mehr ab
if(typeof PP_FS!=='undefined')PP_FS.mix=PP_FS.mix.replace('texture2D(tA,vUv).r','max(.55,texture2D(tA,vUv).r)');
// Nahaufnahme: Der Suchkreis der Verdeckung ist im Bild gedeckelt und deckt dann nur noch Augenwinkel und Nasenflügel ab; Stärke im gleichen Verhältnis zurücknehmen
if(typeof PP_FS!=='undefined')PP_FS.ao=PP_FS.ao.replace('rs=min(rs,.06);','float rv=min(1.0,.06/max(rs,1e-4));rs=min(rs,.06);').replace('*uInt,0.0,1.0)','*uInt*mix(.04,1.0,rv),0.0,1.0)');
// Grundstimmung um den Mund (Ruhe): leichtes Grinsen je Figur
C32.NE={andi:.05,dimitri:.20,gio:.32,jess:.24,jessA:.24,jessC:.24,al:0,cm:-.25,br:-.4,cw:-.1};// Ruhegesicht wie auf den Vorlagen: Geo und Jess lächeln, Andi schaut ernst
C32.LID={al:.70,andi:.60,dimitri:.66,gio:.80,jess:.73,jessA:.73,jessC:.73};// Lidschluss (Winkel) passend zur Lidspalte
let _c32LPP=null;
function c32LPP(){if(_c32LPP)return _c32LPP;return _c32LPP=f16LPP().replace('vec3( .5, .13, .07 )','vec3( .55, .10, .045 )');}
// ---------- Figur erzeugen ----------
const _c32v=T3?new T3.Vector3():null,_c32q=T3?new T3.Quaternion():null,_c32e=T3?new T3.Euler():null;
// Welche neue Figur gehört zu welchem Schlüssel?
function c32Name(k,D){if(!C32.on||!k)return null;if(k.startsWith('cop:')){const q=C32.cop(k);return c32El(q)||C32.d[q]?q:null;}const n=C32.key[k]!==undefined?C32.key[k]:(c32El(k)||C32.d[k])?k:null;if(!n)return null;return typeof n==='function'?n(D,k):n;}
function c32Prop(P,G){// Maße des neuen Körpers in die Spielfigur übernehmen (Gelenke, Längen, Fußhöhe)
  const q=G.m.P;if(P._c32===G.n)return P;P._c32=G.n;const hl=P.heel||0,ry=q.headTop*.455;
  Object.assign(P,{hipY:q.hipY,torso:q.torso,shF:q.shF.slice(),shB:q.shB.slice(),hipF:[0,0],hipB:[0,0],thigh:q.thigh,shin:q.shin,uarm:q.uarm,farm:q.farm,sz25:q.szF,hz25:q.hz,headRy:ry,neckL:q.headTop-2*ry,headF:1.2,H25:84});
  P.footR=Math.max(1,q.ank-1-(hl?1+P.footL*Math.sin(hl):0));return P;}
function c32New(n,D,k,opt){const G=br32G(c32Load(n),n);if(!G)return null;opt=opt||{};const mat=c32Mat(n),P0=/^(cop:|tek:|party)/.test(k)?(C32.P[n]||(C32.P[n]=Object.assign({},D.P||PROP.cop,{_c32:0}))):D.P||PROP.dimitri;c32Prop(P0,G);
  const B=[];for(let i=0;i<C32.n;i++)B.push(new T3.Bone());for(let i=1;i<C32.n;i++){B[C32.PAR[i]].add(B[i]);const l=G.loc[i];if(l){B[i].position.copy(l.v);B[i].quaternion.copy(l.q);}}
  const g=opt.rigid?c32Rigid(G):c32Geo(G,opt.lod?1:0),mesh=new T3.SkinnedMesh(g,mat);mesh.add(B[0]);mesh.bind(new T3.Skeleton(B,G.inv.map(m=>m.clone())),new T3.Matrix4());mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=false;
  const ink=new T3.Object3D();ink.visible=false;ink.material={dispose(){}};const grp=new T3.Group();grp.add(mesh);
  const o={k,D,P:P0,grp,mesh,ink,mat,bones:B,pose:null,turn:1,face:1,items:{},vis:true,used:0,hs:1,piv:{hair:[0,8],cloth:[0,2]},c32:{G,n,rigid:!!opt.rigid,lod:opt.lod?1:0,fix:!!opt.lod,gF:.3,gB:.3,tF:.3,tB:.3,ph:Math.random()*6.28,ex:{j:0,l:0,b:0,r:0,c:0,u:0,v:0},tx:{j:0,l:0,b:0,r:0,c:0,u:0,v:0},bl:0,blT:60+Math.random()*180}};
  if(mat.userData.u.uDcF)mesh.onBeforeRender=()=>{mat.userData.u.uDcF.value=o.face<0?1:0;};
  if(!opt.rigid&&!opt.lod)o.face3={c32:1};if(opt.lod&&!opt.rigid){const F=C32.far||(C32.far=[]);F.push(o);if(F.length>90)C32.far=F.filter(q=>q.grp.parent);}if(typeof c32Look==='function')c32Look(o,D,k,0);return o;}
{const _fn=fig3New;fig3New=function(D,k,opt){const kk=k||fig3Key(D);let n=null;try{n=c32Name(kk,D);}catch(e){}if(n){try{const o=c32New(n,D,kk,opt);if(o)return o;}catch(e){console.warn('Figur 3D-32',n,e);}}return _fn.call(this,D,k,opt);};}
// ---------- Pose: Schicht über den bisherigen Bewegungen (Rumpfdrehung, Wirbelsäule, Armabstand, Hände, Atmung) ----------
function c32Pose(o,pp,aim,opt){const c=o.c32,b=o.bones,P=o.P,L=c.G.loc,cl=(v,a,z)=>v<a?a:v>z?z:v,t=G3.t||0;
  const af=pp.af||{u:.2,e:.3},ab=pp.ab||{u:.1,e:.3},lf=pp.lf||{t:.2,k:.2},lb=pp.lb||{t:-.2,k:.2},lean=pp.lean||0,sz=P.sz25,hz=P.hz25;
  const yaw=aim?.10:cl((af.u-ab.u)*.24,-.42,.42),hy=cl((lf.t-lb.t)*.16,-.22,.22),H=b[1].position;c.yaw=yaw;
  // Rumpf dreht um die Hochachse, Schultern wandern mit; Arme leicht abgespreizt (Kleidung hat Platz)
  b[1].rotation.set(0,yaw,-lean);const S=(i,s,A,uu)=>{const sh=b[i].position,el=b[i+1].position,wr=b[i+2].position,x=sh.x-H.x,y0=sh.y,dx=x*Math.cos(yaw)+s*sz*Math.sin(yaw)-x,z=s*sz*Math.cos(yaw)-x*Math.sin(yaw);
      const up=Math.max(0,Math.min(1,(uu-1.25)/1.3)),ab_=(aim?.03:.15+.05*up-.10*Math.max(0,Math.min(1,(Math.abs(uu)-.5)/.9)))*s,ca=Math.cos(ab_),sa=Math.sin(ab_),fa=ab_*(aim?-1.5:-.55),cf=Math.cos(fa),sf=Math.sin(fa);
      const ex=el.x-sh.x,ey=el.y-sh.y,wx=wr.x-el.x,wy=wr.y-el.y,ly=up*1.5;
      sh.set(sh.x+dx,y0+ly,z);el.set(sh.x+ex,sh.y+ey*ca,sh.z-ey*sa);wr.set(el.x+wx,el.y+wy*cf,el.z-wy*sf);
      b[i].rotation.set(-ab_,0,b[i].rotation.z);b[i+1].rotation.set(-fa,0,b[i+1].rotation.z);b[i+2].rotation.set(-fa,0,b[i+2].rotation.z);
      const q=b[i===9?19:20],l=L[i===9?19:20];q.quaternion.copy(l.q);if(up>0){_c32e.set(-s*up*.32,0,0);_c32q.setFromEuler(_c32e);q.quaternion.premultiply(_c32q);}};
  S(9,1,af,aim?Math.PI/2-(aim.th||0)-.3:af.u);S(12,-1,ab,aim?Math.PI/2-(aim.th||0)-.5:ab.u);
  // Becken: folgt den Beinen, neigt sich weniger als der Brustkorb; Wirbelsäule verteilt die Beugung
  const br=Math.sin(t*1.9+c.ph)*.012;_c32e.set(0,-yaw*.72+hy,lean*.42);_c32q.setFromEuler(_c32e);b[17].quaternion.copy(L[17].q).multiply(_c32q);_c32e.set(0,-yaw*.38,lean*.16-br);_c32q.setFromEuler(_c32e);b[18].quaternion.copy(L[18].q).multiply(_c32q);
  // Zehen knicken beim Abrollen
  for(const[i,l]of[[40,lf],[41,lb]]){const f=l.f||0,to=cl(-f*.0+(f>.25?(f-.25)*.8:0),0,.6);_c32e.set(0,0,to);b[i].quaternion.copy(L[i].q).multiply(_c32q.setFromEuler(_c32e));}
  if(!c.rigid){c32Hands(o,pp,aim);c32Face(o);}
  if(o.hs32){const h=b[FB.head],q=o.hs32;if(h.scale.x>.5){h.scale.set(q[0],q[1],q[2]);b[27].scale.set(q[3]||1,1,q[4]||1);}}}
// Hände: g = 0 offen … 1 Faust (Gegenstand in der Hand → Griff)
function c32Hands(o,pp,aim){const c=o.c32,b=o.bones,L=c.G.loc;let iF=false,iB=false;for(const s in o.items){const it=o.items[s];if(!it.visible)continue;if(it.parent===b[11])iF=true;else if(it.parent===b[14])iB=true;}
  const sw=Math.min(1,Math.abs(((pp.af||{}).u||0)-((pp.ab||{}).u||0))*.6),f0=o.fist===undefined?.34+sw*.4:o.fist,hb=(i)=>o.fist!==undefined?0:Math.max(0,Math.min(1,(b[i+2].position.y-b[i+1].position.y)*.16+.30))*.72;c.tF=iF?.92:Math.min(.98,f0+hb(9));c.tB=iB?.92:Math.min(.98,f0+hb(12));c.gF+=(c.tF-c.gF)*.35;c.gB+=(c.tB-c.gB)*.35;
  const set=(i,s,g)=>{const w=Math.sin((G3.t||0)*1.3+c.ph+i)*.03;const r=(j,x,y,z)=>{_c32e.set(x,y,z);b[j].quaternion.copy(L[j].q).multiply(_c32q.setFromEuler(_c32e));};r(i,s*(-.10+g*1.42+w),0,0);r(i+1,s*(-.05+g*1.55+w),0,0);r(i+2,s*(.22+g*.6),s*(.10+g*.3),-.12-g*.45);};set(21,1,c.gF);set(24,-1,c.gB);}
// Gesicht: Kiefer, Lider, Brauen, Mundwinkel über Knochen; Blinzeln
// Mundformen: Kiefer, Mundwinkel, Brauen, Oberlippe hoch, Unterlippe runter
const C32M={closed:[0,0,0,0,0],talk:[.09,.1,0,.10,.25],open:[.24,0,.1,.30,.45],o:[.19,-.45,.2,.42,.35],grin:[0,1.8,0,.50,.30],frown:[0,-.7,0,0,0],pain:[.04,1.2,-.5,.80,.80],laugh:[.17,1.8,.2,.55,.42]};
function c32Face(o){const c=o.c32,b=o.bones,L=c.G.loc,x=c.ex,t=c.tx;for(const k in x)x[k]+=(t[k]-x[k])*.4;if(--c.blT<=0){c.bl=8;c.blT=110+Math.random()*220;}let l=x.l;if(c.bl>0){c.bl--;l=Math.max(l,1-Math.abs(c.bl-4)/4);}
  const r=(j,ax,ay,az,dx,dy,dz)=>{_c32e.set(ax,ay,az);b[j].quaternion.copy(L[j].q).multiply(_c32q.setFromEuler(_c32e));b[j].position.copy(L[j].v);if(dx||dy||dz){b[j].position.x+=dx||0;b[j].position.y+=dy||0;b[j].position.z+=dz||0;}};
  r(27,0,0,-x.j,-x.j*.4,0,0);for(const[i,s]of[[28,1],[29,-1]])r(i,0,0,-Math.min(1,l+Math.max(0,Math.min(1.8,x.c))*.05)*(C32.LID[c.n]||.62));
  for(const[i,s]of[[30,1],[31,-1]])r(i,s*x.b*.22,0,0,0,x.r*.30-Math.max(0,x.b)*.16,-s*Math.max(0,x.b)*.12);
  const mc=x.c+(C32.NE[c.n]===undefined?.18:C32.NE[c.n])*(1-Math.min(1,Math.abs(x.c)));for(const[i,s]of[[32,1],[33,-1]])r(i,0,0,0,-Math.max(0,mc)*.26-Math.min(0,mc)*.04-x.j*.3,(mc>0?mc*.44:mc*.26)-x.j*1.5,s*mc*.42);
  r(42,0,0,x.u*.10,x.u*.03,x.u*.25,0);r(43,0,0,-x.v*.10,x.v*.02,-x.v*.20,0);
  if(c.look){r(34,0,c.look[0],c.look[1]);r(35,0,c.look[0],c.look[1]);}}
// Blick zu einem Punkt (meist die Kamera): Winkel [seitlich, hoch] im Kopf, begrenzt auf mx
const _bl32m=new T3.Matrix4(),_bl32n=new T3.Matrix4(),_bl32v=new T3.Vector3(),_bl32e=new T3.Vector3();
function c32Blick(o,p,mx,k){const G=o.c32.G,B=o.bones[2];B.updateWorldMatrix(true,false);_bl32m.multiplyMatrices(B.matrixWorld,G.inv[2]).invert();_bl32v.copy(p).applyMatrix4(_bl32m);_bl32e.setFromMatrixPosition(_bl32n.copy(G.inv[34]).invert());_bl32e.z=0;_bl32v.sub(_bl32e);mx=mx||.34;k=k===undefined?1:k;
  const y=-Math.atan2(_bl32v.z,Math.max(.01,_bl32v.x))*k,h=Math.atan2(_bl32v.y,Math.hypot(_bl32v.x,_bl32v.z))*k*.35;return[Math.max(-mx,Math.min(mx,y)),Math.max(-mx*.6,Math.min(mx*.6,h))];}
{const _fe=fig3Expr;fig3Expr=function(o,ex){if(!o||!o.c32)return _fe(o,ex);ex=ex||{};const m=ex.m||C32M[ex.mouth]||C32M.closed,t=o.c32.tx;t.j=m[0];t.c=m[1];t.u=m[3];t.v=m[4];t.l=Math.min(1,ex.eyes||0);t.b=(ex.brow||0)+(m[2]<0?-m[2]*.4:0);t.r=ex.raise||0;};}
{const _fp=fig3Pose;fig3Pose=function(o,pp,gnd,aim,opt){_fp(o,pp,gnd,aim,opt);if(o&&o.c32){try{c32Pose(o,pp,aim,opt);}catch(e){if(!C32._e){C32._e=1;console.warn('Pose 3D-32',e);}}}};}
// Gegenstände: Griff liegt in der Handfläche der neuen Hand; Neigung der Hand herausrechnen
{const _fi=fig3Item;fig3Item=function(o,slot,k,bone,ang,dx,dy){const it=_fi.apply(this,arguments);if(it&&o&&o.c32){const B=o.bones[FB[bone]],s=bone==='hdF'?1:bone==='hdB'?-1:0;if(s){it.position.set((dx||0)+.25,(dy===undefined?-1.8:dy)-2.1,-s*.95);_c32q.copy(B.quaternion).invert();_c32e.set(0,0,ang);it.quaternion.setFromEuler(_c32e).premultiply(_c32q);}if(it.userData.ink)it.userData.ink.visible=false;}return it;};}
// ---------- Detailstufe nach Größe im Bild ----------
function c32Lod(){const R=G3.R,C=G3.cam;if(!R||!C||!C.isPerspectiveCamera)return;const h=720*(G3.pr||1),f=h/(2*Math.tan(C.fov*Math.PI/360)),q=G3.q==='hoch'?1:G3.q==='mittel'?.7:.45;
  for(const o of g3E.list){const c=o.c32;if(!c||c.rigid||c.fix)continue;o.grp.getWorldPosition(_c32v);const d=Math.max(30,_c32v.distanceTo(C.position)),px=84*Math.abs(o.grp.scale.y)*f/d*q,l=px>300?0:px>105?1:2;if(l!==c.lod)c32SetLod(o,l);}
  // Tänzer im Hintergrund und an den Rigs: nie feinste Stufe, weit weg die gröbste
  if(C32.far&&(C32.ft=(C32.ft||0)+1)%6===0)for(const o of C32.far){const c=o.c32;if(!o.grp.parent||!o.grp.visible)continue;o.grp.getWorldPosition(_c32v);const d=Math.max(30,_c32v.distanceTo(C.position)),px=84*Math.abs(o.grp.scale.y)*f/d*q,l=px>(c.lod===1?125:140)?1:2;if(l!==c.lod)c32SetLod(o,l);}}
{const _sw=g3FigSweep;g3FigSweep=function(){_sw();try{c32Lod();}catch(e){}};}
// ---------- Aussehen je Figur: Teile und Farben (v = Spielart, hängt am Spielobjekt) ----------
C32.cop=k=>{const[,kind,w]=k.split(':');return kind==='brute'?'br':w==='w'?'cw':'cm';};
const C32SKIN=[[1,1,1],[1.06,1.05,1.05],[.93,.88,.84],[.80,.70,.64],[1.03,.98,.94]];
function c32Cop(o,k,v){const[,kind]=k.split(':'),n=o.c32.n,m=MAT.cop,br=n==='br',Q=(i,c)=>c&&c32Zone(o,i,mHex(c));
  Q(1,br?m.blk:m.uni);Q(2,br?m.blk:m.pants);Q(3,br?m.vest:(m.vestP||m.uni));Q(4,br?'#e8d23a':m.refl);if(br)c32Zone(o,4,'#e8d23a');Q(5,m.helm);Q(6,m.cap||m.uni);c32Zone(o,7,mHex(m.band||m.silver));Q(8,br?m.gog:m.visor);const s=C32SKIN[v%5];c32Mul(o,9,s[0],s[1],s[2]);if(br)return;
  const kp=LV.kepi?'k_kepi_':'k_cap_',on=kind==='shield'?['k_helm_','k_guard_']:kind==='gren'?['k_gren_','k_mask_','k_gl_']:kind==='laerm'?['k_cups','k_hivis_']:kind==='reiter'?['k_ride_']:[kp],mo=n==='cm'&&(kind==='shield'||kind==='gren'||v%3===1);
  c32Dress(o,kind+(LV.kepi?'K':'')+(mo?'-':''),q=>q==='hair_mo'?mo:(kind==='laerm'&&/^(vest|stripe|pouch|pol_)/.test(q))||(q.startsWith('k_')&&!on.some(a=>q.startsWith(a))));}
function c32Look(o,D,k,v){v=v||0;const c=o.c32;if(c.lv===v+'@'+LV.k)return;c.lv=v+'@'+LV.k;if(k.startsWith('cop:'))c32Cop(o,k,v);}
// Spielart hängt am Spielobjekt, damit abgetrennte Teile zur Figur passen
function c32V(ent){if(!ent||typeof ent!=='object')return 0;if(ent.c32v===undefined){try{ent.c32v=1+(Math.random()*997|0);}catch(e){return 0;}}return ent.c32v;}
{const _gf=g3Fig;g3Fig=function(ent,D,key,opt){const o=_gf.apply(this,arguments);if(o&&o.c32&&(o.k.startsWith('cop:')||o.k.startsWith('tek:')||o.k.startsWith('party')))c32Look(o,o.D,o.k,c32V(ent));return o;};}
if(typeof x32Fig==='function'){const _xf=x32Fig;x32Fig=function(vo){const g=_xf.apply(this,arguments);if(g&&g.c32&&vo&&vo.c32)c32Look(g,vo.D,vo.k,vo.ent?c32V(vo.ent):0);return g;};}
// ---------- Laden: erst die Helden (Startbild), dann im Hintergrund alle anderen ----------
function c32All(){return typeof document==='undefined'?[]:Array.from(document.querySelectorAll('script[id^="c32-"]')).map(e=>e.id.slice(4));}
const c32Hero=n=>/^(jess|andi|dimitri|gio)/.test(n);
// Fortschritt 0–1: eigene Dateien zählen nach Bytes (75 %) und Auspacken (25 %), eingebettete nur nach Auspacken
function c32Part(L){if(!L||!L.length)return 1;let s=0;for(const n of L){const e=c32Tag(n),I=C32.img[n],ok=I&&I.ok?1:0,z=e&&e.dataset.src?+e.dataset.size||1e6:0;s+=z?(C32.d[n]?.75:.75*Math.min(1,(C32N.b[n]||0)/z))+.25*ok:ok;}return Math.min(1,s/L.length);}
// Fortschritt merken: nur echte Fortschritte zählen, sonst endet das Warten (Start 22 s, im Spiel 15 s) und die alten Figuren springen ein
function c32Go(L){const p=c32Part(L);if(p>C32N.hi+1e-4){C32N.hi=p;C32N.z=Date.now();}return p;}
// Der Renderer steht schon vor dem Start bereit, damit die Figuren direkt hochgeladen werden können (g3Init läuft nur einmal)
{const _gi=g3Init;let r;g3Init=function(){if(r===undefined)r=_gi.apply(this,arguments);return r;};}
{const _bt=boot;boot=function(){if(C32.boot)return _bt();const L=c32All(),A=L.filter(c32Hero),B=L.filter(n=>!c32Hero(n));let ok=false;try{ok=!!(L.length&&T3&&g3Init());}catch(e){}if(!ok){C32.boot=1;return _bt();}c32Lost();
  const ld=$('load'),lb=ld&&ld.querySelector('.lbar'),bar=lb&&lb.querySelector('i');let tx=null;if(bar){bar.style.animation='none';bar.style.transition='width .25s';bar.style.width='4%';}
  if(lb){tx=document.createElement('div');tx.style.cssText='font-size:11px;letter-spacing:.05em;color:#c8b8e8;margin-top:12px;line-height:1.4';lb.insertAdjacentElement('afterend',tx);}
  const show=()=>{const p=c32Go(A);if(bar)bar.style.width=Math.round(4+96*p)+'%';if(tx)tx.textContent=tr('DIE CREW ZIEHT SICH AN')+' … '+Math.round(100*p)+' %';};C32N.z=Date.now();
  const iv=setInterval(()=>{show();if(Date.now()-C32N.z>22000)run();},120);show();
  const run=()=>{if(C32.boot)return;C32.boot=1;clearInterval(iv);C32N.L=B;C32N.rest=B.length;C32N.hi=0;C32N.z=Date.now();try{_bt();}catch(e){console.error(e);if(ld)ld.textContent='FEHLER: '+e.message;}
    // der Rest (Bullen, Raver, Alex) lädt hinter dem Startbild weiter
    setTimeout(()=>{for(const n of B){const I=c32Img(n);(I?I.p:Promise.resolve()).then(()=>{if(--C32N.rest===0)c32Late();});}},60);};
  Promise.all(A.map(n=>{const I=c32Img(n);return I?I.p:null;})).then(run);};}
// Raver, die im Hintergrund des Startbilds schon als alte Figur tanzen, gegen die neuen tauschen
function c32Late(){if(typeof g3World!=='undefined'&&g3World&&g3World.dancers)g3World.dancersN=-1;}
// Wer schneller ins Spiel geht, als der Rest geladen ist, sieht kurz den Ladebalken (das Spiel steht so lange still)
function c32Wait(){if(!(C32N.rest>0)||state==='MENU'){if(C32N.el){C32N.el.remove();C32N.el=null;}return false;}const p=c32Go(C32N.L);if(!C32N.el)C32N.z=Date.now();if(Date.now()-C32N.z>15000){C32N.rest=0;return c32Wait();}
  let d=C32N.el;if(!d){d=C32N.el=document.createElement('div');d.id='load32';d.innerHTML='<div><b></b><div class="lbar"><i></i></div><span></span></div>';d.querySelector('b').textContent='FREETEK FIGHTERS 3D';d.querySelector('i').style.animation='none';document.body.appendChild(d);}
  d.querySelector('i').style.width=Math.round(4+96*p)+'%';d.querySelector('span').textContent=tr('DIE CREW ZIEHT SICH AN')+' … '+Math.round(100*p)+' %';return true;}
if(typeof document!=='undefined'){const st=document.createElement('style');st.textContent='#load32{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;text-align:center;background:#07020f;color:#fff;font-family:var(--fd);letter-spacing:.06em}#load32 b{font-weight:400;font-size:18px;display:block;margin-bottom:14px}#load32 .lbar{width:220px;max-width:60vw;height:5px;margin:0 auto;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden}#load32 .lbar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#00e5ff,#ff2f7a);transition:width .25s}#load32 span{display:block;margin-top:12px;font-family:var(--f);font-size:11px;color:#c8b8e8}';document.head.appendChild(st);}
