// ================= Stand 3D-35 · Zwischensequenzen, Teil 1: KÖRPER (echte Bewegungen + Greifen, Schauen, Stehen) =================
// Eine Körperhaltung ist ein Zahlenfeld (W Werte, Figur-Koordinaten: x vorn, y oben, z rechts; Längen in Beinlängen):
//   hp Hüfte · qp Becken · qc Rumpf · qh Kopf · fR/fL Knöchel · yR,pR,yL,pL Fuß (Drehung, Neigung) · kR/kL Knierichtung ·
//   u/l/d/n je Arm: Oberarm, Unterarm, Finger-Richtung, Handachse. Quellen: Aufnahmen (p35a), darüber Ziele für Hände und Blick.
const M35={W:59,hp:0,qp:3,qc:7,qh:11,fR:15,fL:18,yR:21,pR:22,yL:23,pL:24,kR:25,kL:28,uR:31,lR:34,dR:37,nR:40,uL:43,lL:46,dL:49,nL:52,qt:55,
  V:[15,18,25,28,31,34,37,40,43,46,49,52],U:[25,28,31,34,37,40,43,46,49,52],Q:[3,7,11,55],c:null};
function m35Load(){if(M35.c)return M35.c;const R=c32Inflate(c32B64(M35D),M35R.raw),W=M35R.w,C={};for(const k in M35R.c){const m=M35R.c[k],n=m.n,N=n*W,a=new Float32Array(N);let p=m.o;for(let w=0;w<W;w++){let v=0;for(let i=0;i<n;i++,p++){let d=R[p]|(R[p+N]<<8);if(d>32767)d-=65536;v+=d;a[i*W+w]=v/8192;}}
    C[k]={a,n,f:m.f,v:m.v,d:(n-1)/m.f};}return M35.c=C;}
// Aufnahme abtasten (weiche Zwischenbilder). x = Überblendung am Ende für endloses Weiterlaufen (Sekunden), sonst bleibt das letzte Bild
function m35Cat(c,t,o){const W=M35.W,a=c.a,q=Math.max(0,Math.min(c.n-1.0001,t*c.f)),i=q|0,u=q-i,i0=Math.max(0,i-1)*W,i1=i*W,i2=Math.min(c.n-1,i+1)*W,i3=Math.min(c.n-1,i+2)*W,u2=u*u,u3=u2*u,b0=-.5*u3+u2-.5*u,b1=1.5*u3-2.5*u2+1,b2=-1.5*u3+2*u2+.5*u,b3=.5*u3-.5*u2;
  for(let k=0;k<W;k++)o[k]=a[i0+k]*b0+a[i1+k]*b1+a[i2+k]*b2+a[i3+k]*b3;return o;}
const _m35t=new Float32Array(59);
function m35Mix(o,b,k){// o ← o·(1−k) + b·k, Drehungen auf dem kurzen Weg
  for(const q of M35.Q){let d=0;for(let i=0;i<4;i++)d+=o[q+i]*b[q+i];const s=d<0?-1:1;for(let i=0;i<4;i++)o[q+i]+=(b[q+i]*s-o[q+i])*k;}for(let i=0;i<59;i++){if((i>=3&&i<15)||i>=55)continue;o[i]+=(b[i]-o[i])*k;}return o;}
function m35At(n,t,o,seg,x){const c=m35Load()[n];if(!c)return o;const s0=seg?seg[0]:0,s1=Math.min(c.d,seg?seg[1]:c.d),L=s1-s0;if(x===0)return m35Cat(c,s0+Math.min(L,t),o);x=Math.min(x||.8,L*.4);const P=L-x;t=((t%P)+P)%P;m35Cat(c,s0+x+t,o);if(t>P-x){m35Cat(c,s0+t-(P-x),_m35t);const k=(t-(P-x))/x;m35Mix(o,_m35t,k*k*(3-2*k));}return o;}
function m35Norm(o){for(const q of M35.Q){const l=Math.hypot(o[q],o[q+1],o[q+2],o[q+3])||1;for(let i=0;i<4;i++)o[q+i]/=l;}for(const v of M35.U){const l=Math.hypot(o[v],o[v+1],o[v+2])||1;for(let i=0;i<3;i++)o[v+i]/=l;}return o;}
// linke und rechte Körperhälfte tauschen
function m35Mir(o){const sw=(a,b,n)=>{for(let i=0;i<n;i++){const t=o[a+i];o[a+i]=o[b+i];o[b+i]=t;}};sw(15,18,3);sw(21,23,2);sw(25,28,3);sw(31,43,12);o[2]*=-1;for(const q of M35.Q){o[q]*=-1;o[q+1]*=-1;}for(const v of M35.V)o[v+2]*=-1;o[21]*=-1;o[23]*=-1;for(const v of[40,52])for(let i=0;i<3;i++)o[v+i]*=1;return o;}
// ---------- Haltung auf eine Figur legen ----------
const _r=T3?{H:new T3.Vector3(),S:new T3.Vector3(),E:new T3.Vector3(),W:new T3.Vector3(),u:new T3.Vector3(),p:new T3.Vector3(),n:new T3.Vector3(),y:new T3.Vector3(),x:new T3.Vector3(),z:new T3.Vector3(),a:new T3.Vector3(),b:new T3.Vector3(),q:new T3.Quaternion(),r:new T3.Quaternion(),s:new T3.Quaternion(),qp:new T3.Quaternion(),qc:new T3.Quaternion(),qh:new T3.Quaternion(),m:new T3.Matrix4(),e:new T3.Euler(),Y:new T3.Vector3(0,1,0)}:null;
const R35N={lean:0,ht:0,lf:{t:0,k:0},lb:{t:0,k:0},af:{u:0,e:.1},ab:{u:0,e:.1}};
function r35Bas(q,d,n){const R=_r;R.y.copy(d).negate();R.x.crossVectors(R.y,n);if(R.x.lengthSq()<1e-6)R.x.set(1,0,0);R.x.normalize();R.z.crossVectors(R.x,R.y);R.m.makeBasis(R.x,R.y,R.z);q.setFromRotationMatrix(R.m);}
function r35Tw(q){let t=2*Math.atan2(q.y,q.w);if(t>Math.PI)t-=TAU;if(t<-Math.PI)t+=TAU;return t;}
// Maße einer Figur (einmal aus der Grundhaltung gelesen)
function r35Dim(o){if(o.d35)return o.d35;fig3Pose(o,R35N,false);const P=o.P,b=o.bones,hl=P.heel||0;return o.d35={hz:Math.abs(b[3].position.z),leg:P.thigh+P.shin,ank:1+P.footR+(hl?1+P.footL*Math.sin(hl):0),sx:P.shF[0],sy:P.shF[1],sz:P.sz25,to:P.torso,ua:P.uarm,fa:P.farm,H:P.headRy*2+P.neckL};}
// F = Haltung (normiert), X = {hands:{R:{T,w,pole,D,N,dw,g,th},L:…}, look:[seitlich,hoch] (Kopf in Figur-Koordinaten), lw, eyes, ground, pelvis}
function r35Pose(o,F,X){const D=r35Dim(o),P=o.P,b=o.bones,R=_r,G=o.c32.G.loc,lg=D.leg,M=M35;X=X||{};fig3Pose(o,R35N,false);
  R.qp.fromArray(F,M.qp);R.qc.fromArray(F,M.qc);R.qh.fromArray(F,M.qh);
  R.H.set(F[0]*lg,D.ank+F[1]*lg,F[2]*lg);if(X.twist){R.s.setFromAxisAngle(R.Y,-X.twist);R.qc.premultiply(R.s);}
  // Füße zuerst: Reicht ein Bein nicht bis zum Boden, sinkt die Hüfte
  const foot=s=>s>0?M.fR:M.fL,mx=lg*.997;for(let k=0;k<2;k++)for(const s of[1,-1]){R.a.set(0,0,s*D.hz).applyQuaternion(R.qp).add(R.H);const i=foot(s),ax=F[i]*lg-R.a.x,az=F[i+2]*lg-R.a.z,ay=D.ank+F[i+1]*lg,h2=mx*mx-ax*ax-az*az,top=ay+Math.sqrt(Math.max(1,h2));if(R.a.y>top)R.H.y-=R.a.y-top;}
  b[1].position.copy(R.H);b[1].quaternion.copy(R.qc);R.q.copy(R.qc).invert();
  b[17].quaternion.copy(R.q).multiply(R.qp).multiply(G[17].q);R.s.copy(R.qp).slerp(R.qc,.55);b[18].quaternion.copy(R.q).multiply(R.s).multiply(G[18].q);
  // Kopf: Blickziel, Rest aus der Aufnahme
  if(X.look&&X.lw>0){R.e.set(0,-X.look[0],X.look[1],'YZX');R.s.setFromEuler(R.e);if(X.roll){R.e.set(X.roll,0,0);R.r.setFromEuler(R.e);R.s.multiply(R.r);}R.qh.slerp(R.s,X.lw);}
  b[2].position.set(0,D.to,0).applyQuaternion(R.qc).add(R.H);b[2].quaternion.copy(R.qh);
  // Beine
  for(const s of[1,-1]){const i=s>0?3:6,ft=foot(s),kp=s>0?M.kR:M.kL,yw=F[s>0?M.yR:M.yL],pt=F[s>0?M.pR:M.pL],L1=P.thigh,L2=P.shin,S=b[i].position;S.set(0,0,s*D.hz).applyQuaternion(R.qp).add(R.H);
    R.W.set(F[ft]*lg,D.ank+F[ft+1]*lg,F[ft+2]*lg);R.u.copy(R.W).sub(S);let d=R.u.length();R.u.multiplyScalar(1/(d||1));d=Math.max(Math.abs(L1-L2)+.5,Math.min(L1+L2-.02,d));const a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a));
    R.p.set(F[kp],F[kp+1],F[kp+2]);R.p.addScaledVector(R.u,-R.p.dot(R.u));if(R.p.lengthSq()<1e-4)R.p.set(1,0,0);R.p.normalize();
    b[i+1].position.copy(S).addScaledVector(R.u,a).addScaledVector(R.p,h);b[i+2].position.copy(S).addScaledVector(R.u,d);
    R.n.crossVectors(R.u,R.p);R.a.copy(b[i+1].position).sub(S).normalize();R.b.copy(b[i+2].position).sub(b[i+1].position).normalize();r35Bas(b[i].quaternion,R.a,R.n);r35Bas(b[i+1].quaternion,R.b,R.n);
    R.e.set(0,yw,-(pt+(P.heel||0)),'YZX');b[i+2].quaternion.setFromEuler(R.e);
    const to=Math.max(0,Math.min(.7,(pt-.12)*.95)),t=s>0?40:41;R.e.set(0,0,to);b[t].quaternion.copy(G[t].q).multiply(R.r.setFromEuler(R.e));}
  // Handziele erst jetzt: Die Knie dieses Bilds stehen fest
  if(X.hands)for(const k of['R','L']){const hd=X.hands[k];if(hd&&hd.w>0&&X.res)X.res(hd,k==='R'?1:-1,D);}
  // Arme
  for(const s of[1,-1]){const i=s>0?9:12,u=s>0?M.uR:M.uL,hd=X.hands&&(s>0?X.hands.R:X.hands.L),L1=P.uarm,L2=P.farm,S=b[i].position;
    R.a.fromArray(F,u);R.b.fromArray(F,u+3);let el=Math.max(0,Math.min(1,(R.a.y+.25)/1.1));const w=hd&&hd.T?s35Ez(hd.w||0):0;
    if(w>0){const sy=hd.T.y-(R.H.y+D.sy);el=el*(1-w)+w*Math.max(0,Math.min(1,(sy+6)/24));}
    S.set(D.sx+(w>0?w*(hd.sh||0):0),D.sy+el*1.8,s*D.sz).applyQuaternion(R.qc).add(R.H);R.e.set(-s*el*.34,0,0);const c=s>0?19:20;b[c].quaternion.copy(G[c].q).premultiply(R.r.setFromEuler(R.e));
    R.E.copy(S).addScaledVector(R.a,L1);R.W.copy(R.E).addScaledVector(R.b,L2);
    let gD=null;R.n.crossVectors(R.a,R.b);R.z.set(0,0,1).applyQuaternion(R.qc);
    if(w>0){R.p.copy(R.E).addScaledVector(S,-.5).addScaledVector(R.W,-.5);R.p.normalize().multiplyScalar(1-w);{const q=w<1&&hd.wT!==hd.w?Math.sin(Math.PI*w)*Math.min(6,R.W.distanceTo(hd.T)*.15):0;R.W.lerp(hd.T,w);if(q){R.W.x+=q*.85;R.W.z+=s*q*.5;}}if(hd.pole)R.p.addScaledVector(hd.pole,w);R.u.copy(R.W).sub(S);let d=R.u.length();R.u.multiplyScalar(1/(d||1));d=Math.max(Math.abs(L1-L2)+.4,Math.min(L1+L2-.06,d));const a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a));R.p.addScaledVector(R.u,-R.p.dot(R.u));if(R.p.lengthSq()<1e-4)R.p.set(-.3,-1,s*.4);R.p.normalize();
      R.E.copy(S).addScaledVector(R.u,a).addScaledVector(R.p,h);R.W.copy(S).addScaledVector(R.u,d);R.a.copy(R.E).sub(S).normalize();R.b.copy(R.W).sub(R.E).normalize();R.n.crossVectors(R.a,R.b);}
    const nl=R.n.length();if(nl<.12){R.n.addScaledVector(R.z,.12-nl);}R.n.normalize();
    b[i+1].position.copy(R.E);b[i+2].position.copy(R.W);r35Bas(b[i].quaternion,R.a,R.n);r35Bas(b[i+1].quaternion,R.b,R.n);
    // Hand: Aufnahme, höchstens 60° gegen den Unterarm geknickt; Ziel-Ausrichtung darüber
    const HD=_r35h||(_r35h={D:new T3.Vector3(),N:new T3.Vector3()});HD.D.fromArray(F,u+6);HD.N.fromArray(F,u+9);HD.D.lerp(R.b,.35).normalize();
    if(w>0){if(hd.D){HD.D.lerp(hd.D,w);HD.N.lerp(hd.N,w);}else{HD.D.lerp(R.b,w);}}
    HD.D.normalize();const cs=HD.D.dot(R.b);if(cs<.42){HD.D.addScaledVector(R.b,.42-cs).normalize();}
    // N = Handfläche; Handknochen: rechts zeigt die Handfläche nach −z, links nach +z
    R.y.copy(HD.D).negate();R.z.copy(HD.N).multiplyScalar(-s);R.z.addScaledVector(R.y,-R.z.dot(R.y));if(R.z.lengthSq()<1e-4)R.z.copy(R.n);R.z.normalize();R.x.crossVectors(R.y,R.z);R.m.makeBasis(R.x,R.y,R.z);b[i+2].quaternion.setFromRotationMatrix(R.m);
    // Verdrehung über Ober- und Unterarm verteilen
    R.a.copy(b[i+1].position).sub(S).normalize();R.r.setFromUnitVectors(R.x.set(0,-1,0).applyQuaternion(R.qc),R.a).multiply(R.qc);R.s.copy(R.r).invert().multiply(b[i].quaternion);b[s>0?38:39].quaternion.setFromAxisAngle(R.Y,-r35Tw(R.s)*.6);
    R.s.copy(b[i+1].quaternion).invert().multiply(b[i+2].quaternion);b[s>0?36:37].quaternion.setFromAxisAngle(R.Y,r35Tw(R.s)*.6);
    const gS=s>0?X.gR:X.gL;r35Hand(o,s,hd&&hd.g!==undefined?hd.g:gS!==undefined?gS:X.g===undefined?.30:X.g,hd&&hd.th,hd&&hd.gw);}
  if(X.eyes)o.c32.look=X.eyes;}
let _r35h=null;
// Finger: g 0 gestreckt … 1 Faust; th = Daumen (−1 abgespreizt/hoch … 1 eingeschlagen); weiche Übergänge
function r35Hand(o,s,g,th,snap){const c=o.c32,b=o.bones,L=c.G.loc,k=s>0?'gR35':'gL35',tk=s>0?'tR35':'tL35',i=s>0?21:24;if(c[k]===undefined){c[k]=g;c[tk]=th===undefined?g:th;}c[k]+=(g-c[k])*.18;c[tk]+=((th===undefined?g:th)-c[tk])*.18;g=c[k];const t=c[tk],w=Math.sin((G3.t||0)*1.1+c.ph+i)*.025,r=(j,x,y,z)=>{_c32e.set(x,y,z);b[j].quaternion.copy(L[j].q).multiply(_c32q.setFromEuler(_c32e));};
  r(i,s*(-.08+g*1.42+w),0,0);r(i+1,s*(-.02+g*1.6+w),0,0);r(i+2,s*(.20+t*.62),s*(.08+t*.3),-.10-t*.45);}
