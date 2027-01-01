// ================= Stand 3D-37 · Spiel-Figuren, Teil 2: BEWEGUNG (echte Aufnahmen statt Schlüsselbilder) =================
// Helden (und in Teil 3 die Gegner) bewegen sich im Spiel mit denselben Aufnahmen echter Menschen wie in den Zwischensequenzen:
// Schritt-Zyklen nach Tempo gemischt, Füße rollen mit dem Weg ab, Übergänge laufen weich aus, Waffen liegen in beiden Händen,
// Rückstoß, Landung, Treffer und Gewichtsverlagerung federn. Die alte Pose wird weiter berechnet (Maße, Ersatz für seltene Aktionen).
{const _l=m35Load;m35Load=function(){if(M35.c)return M35.c;const C=_l();try{const R=c32Inflate(c32B64(M37D),M37R.raw),W=M37R.w;for(const k in M37R.c){const m=M37R.c[k],n=m.n,N=n*W,a=new Float32Array(N);let p=m.o;
    for(let w=0;w<W;w++){let v=0;for(let i=0;i<n;i++,p++){let d=R[p]|(R[p+N]<<8);if(d>32767)d-=65536;v+=d;a[i*W+w]=v/8192;}}C[k]={a,n,f:m.f,v:m.v,d:(n-1)/m.f,s0:m.a,s1:m.b};}}catch(e){console.warn('Bewegungen 3D-37',e);}return C;};}
const K37={an:true,drin:false,ctx:null,hf:null,z:{},err:0};
const _k=T3?{A:new T3.Vector3(),U:new T3.Vector3(),Z:new T3.Vector3(),O:new T3.Vector3(),SR:new T3.Vector3(),SL:new T3.Vector3(),C:new T3.Vector3(),a:new T3.Vector3(),b:new T3.Vector3(),c:new T3.Vector3(),q:new T3.Quaternion(),r:new T3.Quaternion(),s:new T3.Quaternion(),e:new T3.Euler(),m:new T3.Matrix4(),X:new T3.Vector3(1,0,0),Y:new T3.Vector3(0,1,0),Q:new T3.Vector3(0,0,1)}:null;
const _F37a=new Float32Array(59),_F37b=new Float32Array(59),kl37=(v,a,b)=>v<a?a:v>b?b:v,wk37=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a;},ss37=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x);};
// ---------- Schritt-Zyklen: Phase 0 = rechter Fuß ganz vorn (setzt gerade auf) ----------
function zyk37(n){let z=K37.z[n];if(z)return z;const c=m35Load()[n],N=c.n-1;let b=0,bv=-9;for(let i=0;i<N;i++){const v=c.a[i*59+15]-c.a[i*59+18];if(v>bv){bv=v;b=i;}}return K37.z[n]={c,N,p:b/N,v:c.v,d:c.d,L:c.v*c.d};}
function zy37(n,ph,o){const z=zyk37(n),N=z.N,a=z.c.a,q=(((ph+z.p)%1)+1)%1*N,i=q|0,u=q-i,I=k=>((k%N)+N)%N*59,i0=I(i-1),i1=I(i),i2=I(i+1),i3=I(i+2),u2=u*u,u3=u2*u,b0=-.5*u3+u2-.5*u,b1=1.5*u3-2.5*u2+1,b2=-1.5*u3+2*u2+.5*u,b3=.5*u3-.5*u2;for(let k=0;k<59;k++)o[k]=a[i0+k]*b0+a[i1+k]*b1+a[i2+k]*b2+a[i3+k]*b3;return o;}
// ---------- Haltungen verändern ----------
const _v37=T3?new T3.Vector3():null,_p37=T3?new T3.Quaternion():null;
function dv37(F,i,q){_v37.set(F[i],F[i+1],F[i+2]).applyQuaternion(q);F[i]=_v37.x;F[i+1]=_v37.y;F[i+2]=_v37.z;}
function dq37(F,i,q){_p37.set(F[i],F[i+1],F[i+2],F[i+3]).premultiply(q);F[i]=_p37.x;F[i+1]=_p37.y;F[i+2]=_p37.z;F[i+3]=_p37.w;}
// ganze Figur um die Hochachse (Winkel wie rotation.y)
function dreh37(F,a){if(!a)return F;const q=_k.q.setFromAxisAngle(_k.Y,a);for(const i of M35.V)dv37(F,i,q);dv37(F,0,q);for(const i of M35.Q)dq37(F,i,q);F[21]+=a;F[23]+=a;return F;}
// Unterkörper allein (Hüfte zeigt in Laufrichtung, Oberkörper bleibt am Ziel)
function huft37(F,a){if(!a)return F;const q=_k.q.setFromAxisAngle(_k.Y,a);for(const i of[0,15,18,25,28])dv37(F,i,q);dq37(F,3,q);F[21]+=a;F[23]+=a;return F;}
// Oberkörper beugen/drehen/neigen: vor (+ = nach vorn), dr (+ = nach links), sei (+ = zur rechten Seite); kopf = wie weit der Kopf mitgeht
function rumpf37(F,vor,dr,sei,kopf){_k.e.set(sei||0,dr||0,-(vor||0),'YZX');const q=_k.q.setFromEuler(_k.e);dq37(F,7,q);dq37(F,55,q);for(let i=31;i<55;i+=3)dv37(F,i,q);
  _k.r.set(0,0,0,1);_k.r.slerp(q,kopf===undefined?.5:kopf);dq37(F,11,_k.r);_k.r.set(0,0,0,1);_k.r.slerp(q,.3);dq37(F,3,_k.r);return F;}
// Überschlag um die Körpermitte (z-Achse; negativ = nach vorn)
function salto37(F,a){if(!a)return F;const q=_k.q.setFromAxisAngle(_k.Q,a),px=F[0],py=F[1]+.12;for(const i of[0,15,18]){F[i]-=px;F[i+1]-=py;dv37(F,i,q);F[i]+=px;F[i+1]+=py;}for(const i of M35.V)if(i!==15&&i!==18)dv37(F,i,q);for(const i of M35.Q)dq37(F,i,q);F[22]-=a;F[24]-=a;return F;}
// Haltung aus den gesetzten Knochen zurücklesen (alte Schlüsselposen, Griffe, Würfe)
function lies37(o,F){const D=r35Dim(o),b=o.bones,G=o.c32.G.loc,lg=D.leg,P=o.P,H=b[1].position;F[0]=H.x/lg;F[1]=(H.y-D.ank)/lg;F[2]=H.z/lg;const qc=b[1].quaternion;qc.toArray(F,7);qc.toArray(F,55);b[2].quaternion.toArray(F,11);
  _k.q.copy(G[17].q).invert();_k.r.copy(qc).multiply(b[17].quaternion).multiply(_k.q).toArray(F,3);
  for(const s of[1,-1]){const i=s>0?3:6,f=s>0?15:18,k=s>0?25:28,A=b[i+2].position,K=b[i+1].position,S=b[i].position;F[f]=A.x/lg;F[f+1]=(A.y-D.ank)/lg;F[f+2]=A.z/lg;_k.a.copy(A).sub(S);const L=_k.a.length()||1;_k.a.multiplyScalar(1/L);_k.b.copy(K).sub(S);_k.b.addScaledVector(_k.a,-_k.b.dot(_k.a));if(_k.b.lengthSq()<.04)_k.b.set(1,.2,0).applyQuaternion(b[i].quaternion);_k.b.normalize().toArray(F,k);
    _k.e.setFromQuaternion(b[i+2].quaternion,'YZX');F[s>0?21:23]=_k.e.y;F[s>0?22:24]=-_k.e.z-(P.heel||0);
    const j=s>0?9:12,u=s>0?31:43;_k.a.copy(b[j+1].position).sub(b[j].position).normalize().toArray(F,u);_k.b.copy(b[j+2].position).sub(b[j+1].position).normalize().toArray(F,u+3);_k.c.set(0,-1,0).applyQuaternion(b[j+2].quaternion).toArray(F,u+6);_k.c.set(0,0,-s).applyQuaternion(b[j+2].quaternion).toArray(F,u+9);}
  return F;}
// ---------- Weicher Übergang: Der Unterschied zur letzten gezeigten Haltung klingt aus ----------
function ueb37(K,F,T){const d=K.off||(K.off=new Float32Array(59));for(const q of M35.Q){let s=0;for(let i=0;i<4;i++)s+=K.D[q+i]*F[q+i];s=s<0?-1:1;for(let i=0;i<4;i++)d[q+i]=K.D[q+i]*s-F[q+i];}
  for(let i=0;i<59;i++)if((i<3||i>=15)&&i<55)d[i]=i===21||i===23?wk37(K.D[i]-F[i]):K.D[i]-F[i];K.ot=0;K.oT=T;}
function ausk37(K,F,dt){if(!K.off||K.ot===undefined||K.ot>K.oT*3.2)return;K.ot+=dt;const w=4.2/K.oT,k=(1+w*K.ot)*Math.exp(-w*K.ot),d=K.off;for(const q of M35.Q){let s=0;for(let i=0;i<4;i++)s+=(F[q+i]+d[q+i])*F[q+i];}for(let i=0;i<59;i++)F[i]+=d[i]*k;
  // Füße heben ab, statt über den Boden zu rutschen
  const h=4*k*(1-k);for(const f of[15,18]){const l=Math.hypot(d[f],d[f+2]);if(l>.08&&F[f+1]<.12)F[f+1]+=Math.min(.16,l*.45)*h;}}
// Feder: s = {x,v}
function fed37(s,ziel,w,z,dt){const n=Math.max(1,Math.ceil(dt*90)),h=dt/n;for(let i=0;i<n;i++){s.v+=(-w*w*(s.x-ziel)-2*z*w*s.v)*h;s.x+=s.v*h;}return s.x;}
// ---------- Waffen: c = Art (pp zwei Pistolen · p Pistole · l lang · s Schulter · h Hüfte · z Zwille), g Griff-Mitte, l zweite Hand (x,y), o = zweite Hand greift von oben, v = Abstand vor der Schulter, t = tiefer ----------
const W37={jess:{c:'pp',g:[-1,-2]},andi:{c:'l',g:[-2.2,-3.2],l:[7.4,-1.2],v:16.5,t:8},dimitri:{c:'l',g:[-.9,-2.6],l:[8.6,-.4],v:18,t:2.2},gio:{c:'z',g:[0,-2.6]},cop:{c:'p',g:[-1,-2]},
  L_SCHROTFLINTE:{c:'l',g:[-5,-2.8],l:[4.6,-.8],v:17,t:4.5},L_UZI:{c:'l',g:[0,-2.6],l:[6,.2],v:14,t:3.5},L_FLAMMENWERFER:{c:'h',g:[-1,-.4],l:[8,.2],v:8,t:13},'L_TASER-GEWEHR':{c:'l',g:[-1,-2.7],l:[8,0],v:12,t:5},
  L_GRANATWERFER:{c:'l',g:[.2,-2.7],l:[8.4,.2],v:11,t:5.5},L_RAKETENWERFER:{c:'s',g:[0,-1.8],l:[7,0],v:9},L_MINIGUN:{c:'h',g:[-1,-2.2],l:[-4,8.4],o:1,v:7,t:16},'L_INFRASCHALL-WUMME':{c:'h',g:[-1,-2.6],l:[6,-.6],v:9,t:11},
  'L_HÄCKSLER':{c:'h',g:[-.6,-2.4],l:[5.8,6.4],o:1,v:7,t:14},'L_BASS-BAZOOKA':{c:'s',g:[-.6,-2.6],l:[7,-4.4],v:9},'L_DISCO-GRANATE':{c:'l',g:[-.6,-2.6],l:[10.4,-.4],v:11,t:5.5},'L_PFEFFER-KANONE':{c:'l',g:[-.8,-2.2],l:[9,-5],v:11,t:5},
  'L_RAKETEN-EINKAUFSWAGEN':{c:'l',g:[-1,-2.6],l:[10.6,0],v:12,t:5},'L_ELEKTRO-KLOBÜRSTE':{c:'l',g:[-.8,-2.6],l:[9,.8],v:11,t:6}};
const G37=()=>({O:new T3.Vector3(),A:new T3.Vector3(1,0,0),U:new T3.Vector3(0,1,0)});
const H37=()=>({T:new T3.Vector3(),D:new T3.Vector3(),N:new T3.Vector3(),pole:new T3.Vector3(),w:0,wT:0,g:.3,th:.3,sh:0});
const NEI37=.17;// so weit ist der Pistolengriff gegen den Lauf geneigt
// Zustand je Figur
function zu37(o,ent){let K=o.k37;if(K&&K.ent===ent)return K;return o.k37={ent,D:new Float32Array(59),F:new Float32Array(59),t:undefined,ph:Math.random(),src:'',yaw:null,az:0,th:0,hy:0,ruhe:0,p0:Math.random()*400,le:{x:0,v:0},sq:{x:0,v:0},rk:{x:0,v:0},ra:{x:0,v:0},rl:{x:0,v:0},hv:{x:0,v:0},hr:{x:0,v:0},hd:{x:0,v:0},yf:{x:0,v:0},hR:H37(),hL:H37(),gA:G37(),gT:G37(),gW:G37(),gq:new T3.Quaternion(),W:null,wk:'',lv:0,air:0,lz:0,vp:0,f:-1,on:false};}
// ---------- Ziele für die Hände (wird von r35Pose gerufen, wenn Rumpf und Beine stehen) ----------
function arme37(o,K,hd,s,D){const b=o.bones,H=b[1].position,q=b[1].quaternion,W=K.W,L=D.ua+D.fa,A=_k.A,U=_k.U,Z=_k.Z;if(s>0){
    _k.SR.set(D.sx,D.sy,D.sz).applyQuaternion(q).add(H);_k.SL.set(D.sx,D.sy,-D.sz).applyQuaternion(q).add(H);_k.C.copy(_k.SR).add(_k.SL).multiplyScalar(.5);
    A.copy(K.ziel);const ra=K.ra.x;if(ra){_k.a.set(0,1,0).addScaledVector(A,-A.y).normalize();A.multiplyScalar(Math.cos(ra)).addScaledVector(_k.a,Math.sin(ra)).normalize();}
    U.set(0,1,0).addScaledVector(A,-A.y).normalize();if(U.lengthSq()<.5)U.set(-1,0,0);Z.crossVectors(A,U).normalize();
    if(W&&(W.c==='l'||W.c==='h'||W.c==='s')){const g=K.gA,t=K.gT;g.A.copy(A);g.U.copy(U);if(W.c==='s')g.O.copy(_k.SR).addScaledVector(A,W.v).addScaledVector(U,3.4).addScaledVector(Z,1.9);else g.O.copy(_k.SR).addScaledVector(A,W.v).addScaledVector(U,-(W.t||5)).addScaledVector(Z,W.c==='h'?1.5:-1.2);g.O.addScaledVector(A,-K.rk.x);
      // Trage-Haltung (Brust-Koordinaten): Stehen = Mündung schräg nach unten, Laufen = quer vor der Brust
      const r=K.lk;if(W.c==='s'){t.A.set(1,.10,-.05);t.U.set(0,1,0);t.O.set(D.sx+W.v,D.sy+3.4,D.sz+1.9);}else if(W.c==='h'){t.A.set(.93,-.30,-.2);t.U.set(.3,.95,0);t.O.set(D.sx+8,D.sy-(W.t||13)-1,D.sz*.9);}
      else{t.A.set(.70+(.42-.70)*r,-.50+(.62+.50)*r,-.50-.12*r);t.U.set(.45-.9*r,.85-.1*r,-.05);t.O.set(8.6+.6*r,D.sy-12.5+1.2*r,4.2+.6*r);}
      t.A.normalize();t.U.addScaledVector(t.A,-t.U.dot(t.A)).normalize();for(const v of[t.A,t.U,t.O])v.applyQuaternion(q);t.O.add(H);const w=ss37(K.az),G=K.gW;G.A.copy(t.A).lerp(g.A,w).normalize();G.U.copy(t.U).lerp(g.U,w);G.U.addScaledVector(G.A,-G.U.dot(G.A)).normalize();G.O.copy(t.O).lerp(g.O,w);
      _k.a.crossVectors(G.A,G.U);_k.m.makeBasis(G.A,G.U,_k.a);K.gq.setFromRotationMatrix(_k.m);}}
  if(!W){hd.w=0;return;}
  if(W.c==='p'||W.c==='pp'){const w=K.az;hd.w=hd.wT=w;if(w<=0){hd.g=.82;hd.th=.55;return;}
    const O=_k.O,two=W.c==='pp';if(two)O.copy(s>0?_k.SR:_k.SL).addScaledVector(A,L*(s>0?.93:.86)+3.9).addScaledVector(U,s>0?1.8:.6).addScaledVector(Z,-s*2.6);else O.copy(_k.C).lerp(_k.SR,.45).addScaledVector(A,L*.80+3.9).addScaledVector(U,2.8);
    if(s>0||two)O.addScaledVector(A,-(two&&s<0?K.rl.x:K.rk.x));
    if(s>0||two){hd.D.copy(A).multiplyScalar(Math.cos(NEI37)).addScaledVector(U,-Math.sin(NEI37));hd.N.copy(Z).multiplyScalar(-s);_k.a.copy(U).multiplyScalar(Math.cos(NEI37)).addScaledVector(A,Math.sin(NEI37));
      hd.T.copy(O).addScaledVector(hd.D,-3.9).addScaledVector(hd.N,-.95).addScaledVector(_k.a,-1.7);hd.g=.86;hd.th=.5;hd.pole.copy(U).multiplyScalar(-1).addScaledVector(Z,s*.55).addScaledVector(A,-.25);}
    else{// Stützhand: umfasst Griff und Finger von vorn links
      hd.D.copy(A).multiplyScalar(.74).addScaledVector(U,-.22).addScaledVector(Z,.52).normalize();hd.N.copy(Z).multiplyScalar(.9).addScaledVector(A,-.55);hd.N.addScaledVector(hd.D,-hd.N.dot(hd.D)).normalize();
      hd.T.copy(O).addScaledVector(A,.2).addScaledVector(U,-2.4).addScaledVector(Z,-1.6).addScaledVector(hd.D,-3.1).addScaledVector(hd.N,-.9);hd.g=.78;hd.th=.2;hd.pole.copy(U).multiplyScalar(-1).addScaledVector(Z,-.35);}
    return;}
  if(W.c==='z'){// Zwille: vordere Hand hält die Gabel, hintere zieht das Band bis zur Wange
    const vorn=K.zs||-1,w=K.az;hd.w=hd.wT=w;if(w<=0){hd.g=s===vorn?.85:.5;return;}const zug=K.zug===undefined?1:K.zug,S=vorn>0?_k.SR:_k.SL;
    if(s===vorn){hd.D.copy(A);hd.N.copy(Z).multiplyScalar(-s);hd.T.copy(S).addScaledVector(A,L*.93-4).addScaledVector(U,1.5);hd.g=.86;hd.th=.5;hd.pole.copy(U).multiplyScalar(-1).addScaledVector(Z,s*.4);}
    else{const M=_k.O.copy(b[2].position).addScaledVector(_k.Y,1.4).addScaledVector(A,2.2+(1-zug)*9).addScaledVector(Z,s*4.2);hd.D.copy(A).multiplyScalar(.95).addScaledVector(Z,-s*.3).normalize();hd.N.copy(Z).multiplyScalar(-s);hd.N.addScaledVector(hd.D,-hd.N.dot(hd.D)).normalize();hd.T.copy(M).addScaledVector(hd.D,-3.4);hd.g=.8;hd.th=.8;hd.pole.copy(A).multiplyScalar(-1).addScaledVector(U,-.2).addScaledVector(Z,s*.9);}
    return;}
  // lange Waffen: beide Hände folgen der Waffe
  const G=K.gW,Zg=_k.Z.crossVectors(G.A,G.U);hd.w=hd.wT=K.gh===undefined?1:K.gh;if(s>0){const n=.30;hd.D.copy(G.A).multiplyScalar(Math.cos(n)).addScaledVector(G.U,-Math.sin(n));hd.N.copy(Zg).multiplyScalar(-1);
      hd.T.copy(G.O).addScaledVector(G.A,W.g[0]).addScaledVector(G.U,W.g[1]).addScaledVector(hd.D,-3.7).addScaledVector(hd.N,-.95);hd.g=.86;hd.th=.5;hd.pole.copy(_k.Y).multiplyScalar(-.75).addScaledVector(Zg,.75).addScaledVector(G.A,-.35);}
  else{if(W.o){hd.N.copy(G.U).multiplyScalar(-1);hd.D.copy(G.A).multiplyScalar(.45).addScaledVector(Zg,.9).normalize();}else{hd.N.copy(G.U).multiplyScalar(.9).addScaledVector(Zg,.35);hd.D.copy(G.A).multiplyScalar(.62).addScaledVector(Zg,.70).addScaledVector(G.U,.12).normalize();}
    hd.N.addScaledVector(hd.D,-hd.N.dot(hd.D)).normalize();hd.T.copy(G.O).addScaledVector(G.A,W.l[0]).addScaledVector(G.U,W.l[1]).addScaledVector(hd.D,-3.3).addScaledVector(hd.N,-1.0);hd.g=.74;hd.th=.25;hd.pole.copy(_k.Y).multiplyScalar(-1).addScaledVector(Zg,-.45);}}
// Waffe in der Hand ausrichten (statt in der Bildebene)
{const _fi=fig3Item;fig3Item=function(o,slot,k,bone,ang,dx,dy){const K=o&&o.k37,an=K&&K.on&&K.f===G3.frame&&o.c32;if(an&&slot==='gF'&&k==='gio'&&K.zs<0)bone='hdB';
  if(an&&slot==='gF'&&k==='gio'){const it0=o.items[slot],B=o.bones[FB[bone]];if(it0&&it0.parent!==B)B.add(it0);}
  const it=_fi.apply(this,arguments.length>4?[o,slot,k,bone,ang,dx,dy]:arguments);if(!it||!an)return it;const W=W37[k];if(!W||(slot!=='gF'&&slot!=='gB'&&slot!=='gn'&&slot!=='gFn'&&slot[1]!==':'))return it;const s=bone==='hdF'?1:-1,B=o.bones[FB[bone]];
  if(W.c==='p'||W.c==='pp'){it.quaternion.setFromAxisAngle(_k.Q,-Math.PI/2+NEI37);it.position.set(1.7,-3.9,-s*.95);}
  else if(W.c==='z'){it.quaternion.setFromAxisAngle(_k.Q,-.12);it.position.set(1.2,-3.7,-s*.95);}
  else if(K.W===W){_k.q.copy(B.quaternion).invert();it.quaternion.copy(_k.q).multiply(K.gq);it.position.copy(K.gW.O).sub(B.position).applyQuaternion(_k.q);
    const h=ss37(K.gh===undefined?1:K.gh);if(h<1){// nur in der rechten Hand (Rolle, Rutschen, Angriffe): Griff fest in der Faust
      _k.r.setFromAxisAngle(_k.Q,-Math.PI/2+.30);it.quaternion.slerp(_k.r,1-h);_k.a.set(-W.g[0],-W.g[1],0).applyQuaternion(_k.r);_k.a.x+=.2;_k.a.y-=3.7;_k.a.z-=s*.95;it.position.lerp(_k.a,1-h);}}
  return it;};}
// ---------- Held: Gangart, Stand, Sprung, Ausweichen ----------
// l Schritt-Aufnahmen nach Tempo · r Stand (Aufnahme, Abschnitt) · d Ausweichen · br Standbreite · sp Doppelsprung (salto oder strampeln) · ar Armschwung beim Laufen
const SG37={jess:[11,3],andi:[2,11],dimitri:[11,0],gio:[2,1]};// Jubel nach dem Sieg (Tanzstile)
const ST37={jess:{l:['wlkB','jog','run','spr'],r:['idB'],d:'blitz',br:.05,ti:.035,sp:1,of:.40},andi:{l:['wlk','jogB'],r:['idA'],d:'ramme',br:.12,ti:.05,sp:0,of:.42},dimitri:{l:['wlk','jog','run'],r:['idD',[2,30]],d:'rolle',br:.09,ti:.05,sp:1,of:.42},gio:{l:['wlkC','jogB','runB'],r:['idC',[4,40]],d:'rolle',br:.08,ti:.045,sp:0,of:.44}};
// Lauf-Haltung für Tempo u (Beinlängen je Sekunde), rueck = rückwärts
function lauf37(K,S,u,dt,rueck,F){const C=S.l;let i=0;while(i<C.length-2&&u>zyk37(C[i+1]).v)i++;const a=zyk37(C[i]),b=C[i+1]?zyk37(C[i+1]):a,w=b===a?0:kl37((u-a.v)/(b.v-a.v),0,1),L=a.L+(b.L-a.L)*w,r=kl37(u/L,.35,2.5);
  K.ph=(K.ph+(rueck?-1:1)*r*dt+1)%1;zy37(C[i],K.ph,F);if(w>0){zy37(C[i+1],K.ph,_F37b);m35Mix(F,_F37b,w);}
  if(u<a.v*.8){// langsamer als der langsamste Schritt: kleinere Schritte
    const k=1-Math.max(.25,u/(a.v*.8));m35At(S.r[0],K.p0+K.uhr,_F37b,S.r[1]);m35Mix(F,_F37b,k*.8);}
  m35Norm(F);return F;}
function steh37(K,S,F){m35At(S.r[0],K.p0+K.uhr,F,S.r[1]);const b=K.be,B=S.br*(.35+.65*b);// be = bereit (Knie gebeugt, breiter Stand, linker Fuß vorn)
  F[15]-=.11*b;F[17]+=B;F[18]+=.13*b;F[20]-=B;F[1]-=S.ti*(.2+.8*b);F[0]+=.01*b;m35Norm(F);if(b>.01)rumpf37(F,.10*b,0,0,.35);return F;}
function luft37(K,S,F,vy,u,dt){const st=u<1.2,n=st?'sprS':u>3.6?'sprB':'sprA',c=m35Load()[n],p=vy<0?.5*(1-kl37(-vy/9,0,1)):.5+.5*kl37(vy/8.6,0,1);m35Cat(c,c.s0+(c.s1-c.s0)*(.06+.88*p),F);
  const h=Math.sin(Math.PI*kl37(p,0,1))*(st?.16:.10);F[16]+=h*.8;F[19]+=h;F[15]+=h*.35;F[18]+=h*.25;if(vy>2)F[1]+=0;m35Norm(F);return F;}
// zusammengerollt (Doppelsprung-Salto)
function huell37(F,k){if(k<=0)return F;const x=F[0],y=F[1];for(const[f,z]of[[15,.13],[18,-.13]]){F[f]+=(x+.30-F[f])*k;F[f+1]+=(y-.40-F[f+1])*k;F[f+2]+=(z-F[f+2])*k;F[f+7-(f===18?1:0)]=F[f+7-(f===18?1:0)];}
  for(const q of[25,28]){F[q]+=(.75-F[q])*k;F[q+1]+=(.65-F[q+1])*k;}
  for(const[u,s]of[[31,1],[43,-1]]){const T=[.55,-.80,.18*s,.62,-.55,-.35*s];for(let i=0;i<6;i++)F[u+i]+=(T[i]-F[u+i])*k*.85;}m35Norm(F);rumpf37(F,.75*k,0,0,1.25);return F;}
const RO37=[[0,.20],[3,.44],[7,.72],[11,.96],[15,1.16],[19,1.34]];// Bild → Sekunde der Aufnahme
function dash37(K,S,F,t,air,u){// t = Bilder seit Beginn
  if(air){m35Cat(m35Load().sprB,.42,F);const k=ss37(t/4)*(1-ss37((t-11)/9));m35Norm(F);rumpf37(F,.55*k,0,0,.2);F[16]+=.05;F[19]+=.18*k;F[18]-=.25*k;m35Norm(F);return 18;}
  if(S.d==='rolle'){const c=m35Load().roll,k=RO37;let x=k[k.length-1][1];for(let i=0;i<k.length-1;i++)if(t<=k[i+1][0]){x=k[i][1]+(k[i+1][1]-k[i][1])*Math.max(0,(t-k[i][0])/(k[i+1][0]-k[i][0]));break;}m35Cat(c,x,F);return 18;}
  if(S.d==='blitz'){// Blitz-Sprint: ganz flach nach vorn, Arme (und Waffen) fliegen hinterher
    zy37('spr',K.ph=(K.ph+2.7/60*K.df)%1,F);m35Norm(F);const k=ss37(t/3.2)*(1-ss37((t-12)/8));F[1]-=.12*k;F[15]*=1+.12*k;F[18]*=1+.12*k;rumpf37(F,.62*k,0,.04*k,-.12);
    const w=K.az>.3?0:k;for(const[u,s]of[[31,1],[43,-1]]){const A=[-.86,-.30,.42*s,-.90,-.16,.30*s,-.95,-.10,.16*s,.05,-.35,-s];for(let i=0;i<12;i++)F[u+i]+=(A[i]-F[u+i])*w*.92;}m35Norm(F);return 20;}
  // Ramme: tief laufen, rechte Schulter voran
  zy37('run',K.ph=(K.ph+2.4/60*K.df)%1,F);m35Norm(F);const k=ss37(t/3)*(1-ss37((t-13)/8));F[1]-=.13*k;rumpf37(F,.42*k,.75*k,.05,.1);m35Norm(F);return 21;}
function held37(o,K,C,pp){const D=r35Dim(o),S=ST37[hero]||ST37.dimitri,lg=D.leg,rs=rsAct(),site=!rs&&typeof tsfOn==='function'&&tsfOn(),F=K.F;
  // Zeit (Zwischenbilder in Zeitlupe, Treffer-Stopp friert ein)
  const tt=T+(hitstop>0?0:G3.sub||0);let df=K.t===undefined?0:tt-K.t;if(df<0||df>40){df=0;K.src='';}df=Math.min(df,8);K.t=tt;const dt=df/60;K.df=df;K.uhr=(K.uhr||0)+dt;
  let vx=P.vx,vz=0,psi=P.face<0?Math.PI:0;if(rs){vx=RS.vx;vz=RS.vz;psi=RS.yaw;}else if(site){vx=TSF.vx;vz=TSF.vz;psi=TSF.yaw;}
  const hurt=P.hurtT>0,cs=Math.cos(psi),sn=Math.sin(psi),fwd=vx*cs-vz*sn,sei=vx*sn+vz*cs,u0=Math.hypot(fwd,sei)*60/lg;K.u=(K.u||0)+(u0-(K.u||0))*Math.min(1,df*.45);
  const u=K.u;let be=Math.atan2(sei,fwd),rueck=false;if(Math.abs(be)>1.75){rueck=true;be=wk37(be+Math.PI);}
  // ---- Kampf-Bereitschaft: Gegner in der Nähe oder gerade geschossen
  const feuer=P.aimLock>0||P.muzzle>0||(keys.fire&&!site);if(feuer&&!P.mv)K.fz=46;else if(K.fz>0)K.fz-=df;let nah=false;if(!site)for(const e of enemies)if(!e.dead&&Math.abs(e.x-P.x)<420){nah=true;break;}if(boss&&boss.on&&!boss.dead)nah=true;
  K.be=(K.be===undefined?0:K.be)+((nah||K.fz>0?1:0)-(K.be||0))*Math.min(1,df*.10);
  // ---- Welche Bewegung?
  const sg=rs?(ev.ph==='win'&&RS.jub>0?{t:RS.jub}:null):typeof UI11!=='undefined'&&!site&&UI11.sieg?UI11.sieg:null,hf=K37.hf,alt=!sg&&!!(P.grab||P.nade||P.grabT>0||(P.dance&&site)||(hf&&(hf.melee!==undefined||hf.grabI!==undefined||hf.nade||hf.orkan)));
  if(P.dashT>0&&!K.dA){K.dA=1;K.dt=0;K.dn=1;K.dl=!P.onG;let a=0;if(rs)a=wk37(Math.atan2(-RS.dz,RS.dx)-psi);K.dy=a;}if(!(P.dashT>0))K.dA=0;
  let src;if(alt)src='alt';else if(K.dn&&(P.onG||K.dl)&&!hurt)src='dash';else if(!P.onG)src='luft';else if(sg&&sg.t>20)src='sieg';else if(u>.42)src='lauf';else src='steh';
  if(K.dn&&src!=='dash'){K.dn=0;}
  const st0=K.src;
  if(src==='alt')lies37(o,F);
  else if(src==='sieg'){const L=SG37[hero]||SG37.andi;tanz37(K,F,L[Math.floor(Math.max(0,sg.t-20)/190)%L.length],0,1.1);}
  else if(src==='dash'){K.dt+=df;const E=dash37(K,S,F,K.dt,K.dl,u);if(K.dt>=E||(K.dl&&P.onG&&K.dt>3)){K.dn=0;}if(K.dy)dreh37(F,K.dy*(1-ss37((K.dt-14)/10)));}
  else if(src==='luft')luft37(K,S,F,P.vy,u,dt);
  else if(src==='lauf')lauf37(K,S,u,dt,rueck,F);
  else{// beim Anhalten die Fußstellung nehmen, die näher liegt
    steh37(K,S,F);if(st0!=='steh'&&st0){let a=0,b=0;for(const f of[15,18]){const g=f===15?18:15;a+=Math.hypot(K.D[f]-F[f],K.D[f+2]-F[f+2]);b+=Math.hypot(K.D[f]-F[g],K.D[f+2]+F[g+2]);}K.sp=b<a-.05&&!(K.fz>0)?1:0;}if(K.sp&&K.be>.6&&K.fz>0){K.sp=0;K.src='x';}if(K.sp){m35Mir(F);}}
  if(st0&&(st0!==src||K.src==='x'))ueb37(K,F,src==='dash'?.09:src==='luft'?.10:src==='alt'?.10:st0==='dash'?.24:st0==='luft'?.13:src==='steh'?.24:.17);
  if(!st0)K.off=null;K.src=src;ausk37(K,F,dt);m35Norm(F);K.D.set(F);
  // ---- Doppelsprung
  if(src==='luft'){if(K.djv===true&&!P.dj&&P.vy<0){K.sl=0;}K.djv=P.dj;if(K.sl!==undefined&&K.sl>=0){K.sl+=df;const E=S.sp?25:22,k=K.sl/E;if(k>=1)K.sl=-1;else if(S.sp){const h=ss37(k/.22)*(1-ss37((k-.72)/.28));huell37(F,h*(K.fz>0?.7:1));salto37(F,-TAU*ss37(k*.94+.03));}else{// strampelt in der Luft weiter
        zy37('run',(K.sl/16)%1,_F37b);const h=Math.sin(Math.PI*k);for(const i of[15,16,17,18,19,20])F[i]+=((_F37b[i]+(i===16||i===19?.12:0))-F[i])*h;}}}else{K.djv=P.dj;K.sl=-1;}
  // ---- Federn: Anlehnen, Landung, Treffer
  const bes=df>0?(fwd-(K.vf||0))/df:0;if(df>0){K.vf=fwd;}fed37(K.le,src==='lauf'||src==='steh'?kl37(bes*(rs?.35:.42)*(rueck?.6:1),-.30,.34):0,17,.8,dt);
  if(P.onG&&!K.lv&&st0){K.sq.v+=Math.min(3.4,Math.max(0,K.vp)*.30);}K.lv=P.onG?1:0;if(!P.onG)K.vp=P.vy;fed37(K.sq,0,19,.62,dt);
  if(hurt&&!(K.hA>0)){const s=(P.vx*(P.face||1)<0||rs)?-1:1,r=Math.random()-.5;K.hv.v+=s*7.5;K.hr.v+=r*9;K.hd.v+=(Math.random()<.5?-1:1)*6;K.sq.v+=1.2;}K.hA=hurt?1:0;fed37(K.hv,0,15,.42,dt);fed37(K.hr,0,14,.45,dt);fed37(K.hd,0,16,.42,dt);
  if(src!=='alt'&&src!=='dash'){const sq=kl37(K.sq.x,-.05,.34);F[1]-=sq*.95;rumpf37(F,K.le.x+sq*.75+K.hv.x*.55,K.hd.x*.45,K.hr.x*.35,.35);if(Math.abs(K.hv.x)>.01||Math.abs(K.hr.x)>.01){const a=kl37(Math.abs(K.hv.x)*1.3,0,.7);for(const[i,s]of[[31,1],[43,-1]]){F[i]+=-K.hv.x*.5*a;F[i+1]+=a*.9;F[i+2]+=s*a*.8;F[i+3]+=a*.3;F[i+4]+=a*.5;F[i+5]+=s*a*.5;}_k.q.setFromAxisAngle(_k.Q,-K.hv.x*.8);dq37(F,11,_k.q);m35Norm(F);}}
  // ---- Wasserstrahl: dagegenstemmen (mit dem Gesicht zum Strahl nach vorn, sonst stolpernd), bebend unter dem Druck
  {const wn=typeof NASS8!=='undefined'&&T-NASS8.t<4&&T>=NASS8.t&&!rs?1:0;K.na=(K.na||0)+(wn-(K.na||0))*Math.min(1,df*(wn?.16:.09));if(K.na>.01&&src!=='alt'&&src!=='dash'){const vo=NASS8.d*(P.face||1)<0?1:-1,bb=Math.sin(K.uhr*37)*.022+Math.sin(K.uhr*23)*.02;F[1]-=.075*K.na;rumpf37(F,K.na*((vo>0?.40:-.10)+bb),K.na*(vo>0?-.30:.25),K.na*bb,K.na*(vo>0?-.10:.25));m35Norm(F);}}
  // ---- Hüfte zeigt in Laufrichtung
  const hz=src==='lauf'&&u>.6?kl37(be,-1.25,1.25):0;K.hy+=wk37(hz-K.hy)*Math.min(1,df*.16);if(Math.abs(K.hy)>.01)huft37(F,-K.hy);
  // ---- Waffe, Zielen
  const wk=site?'':WPN[P.weapon]?'L_'+P.weapon:hero;if(K.wk!==wk){K.wk=wk;K.W=W37[wk]||null;K.gh=0;}const W=K.W,frei=src==='alt'||src==='sieg'||P.mv,ziel=!frei&&!site&&(K.fz>0)&&!hurt&&!(src==='dash'&&!K.dl);
  K.az=kl37(K.az+(ziel?df*.22:-df*(frei||hurt?.3:.065)),0,1);const th=rlAimTh(P.aimLock>0||K.fz>0?P.aimTh:0);K.th+=(th-K.th)*Math.min(1,df*.55);
  K.gh=kl37((K.gh||0)+(W&&!frei&&!(src==='dash'&&!K.dl&&S.d!=='ramme')&&!(K.sl>0&&S.sp&&K.az<.4)?df*.14:-df*.25),0,1);K.lk=(K.lk||0)+((src==='dash'?1:src==='lauf'?ss37((u-1)/1.6):0)-(K.lk||0))*Math.min(1,df*.12);
  // Rückstoß je Schuss (Mündungsfeuer springt hoch)
  if(P.muzzle>(K.mu||0)&&P.muzzle>=3||(feuer&&P.recoil>(K.rc||0)+1)){const h=W&&(W.c==='l'||W.c==='h'||W.c==='s')?1:.55,g=P.weapon==='MINIGUN'||P.weapon==='UZI'||P.weapon==='FLAMMENWERFER'||P.weapon==='LASER-STRAHL'?.35:P.weapon==='PUMPGUN'||P.weapon==='SCHROTFLINTE'?1.5:1;
    if(W&&W.c==='pp'&&P.alt)K.rl.v+=95*g;else K.rk.v+=(h>.9?115:120)*g;K.ra.v+=5.2*g*(h>.9?.8:1);K.zug=0;K.sr=(K.sr||0);K.rs=(K.rs||{x:0,v:0});K.rs.v+=1.5*g*h;}
  K.mu=P.muzzle;K.rc=P.recoil;fed37(K.rk,0,24,.72,dt);fed37(K.rl,0,24,.72,dt);fed37(K.ra,0,20,.75,dt);if(K.rs)fed37(K.rs,0,18,.7,dt);if(K.zug!==undefined)K.zug=Math.min(1,K.zug+df*.05);
  // ---- Drehung (echte Drehung statt Spiegelung): offen zur Kamera
  let yg;if(rs||site){yg=psi;K.yaw=psi;K.yv=0;}else{const lang=W&&W.c==='l',of=S.of*(P.face<0&&lang&&K.az>.3?.45:1)+(src==='dash'?-.1:0);yg=P.face<0?-(Math.PI-of):-of;if(sg&&sg.t>14)yg=P.face<0?-(Math.PI-1.28):-1.28;if(K.yaw===null||K.yaw<-Math.PI-.4||K.yaw>.6||df>12){K.yaw=yg;K.yv=0;}const f={x:K.yaw,v:K.yv||0};fed37(f,yg,sg?8:24,.86,dt);K.yaw=kl37(f.x,-Math.PI-.25,.25);K.yv=f.v;}
  // Ziel-Richtung in Figur-Koordinaten
  const ct=Math.cos(K.th),wx=sg?.20*(P.face||1):cs*ct,wy=sg?.05:-Math.sin(K.th),wz=sg?.98:-sn*ct,yc=Math.cos(K.yaw),ys=Math.sin(K.yaw),ox=(rs||site)&&W&&W.c==='l'?.42*K.az:0;K.ziel=K.ziel||new T3.Vector3();K.ziel.set(wx*yc-wz*ys,wy,wx*ys+wz*yc).normalize();
  if(ox){dreh37(F,-ox);}
  // Oberkörper zum Ziel
  if(K.az>0&&W){const w=ss37(K.az),az=Math.atan2(K.ziel.z,K.ziel.x),el=Math.asin(kl37(K.ziel.y,-1,1)),off=W.c==='l'?.50:W.c==='z'?(K.zs>0?-.75:.75):W.c==='s'?.25:.06,rest=-(az+off)+(ox?ox:0);// + = nach links drehen
    rumpf37(F,(-el*.30+.05)*w-(K.rs?K.rs.x*.8:0),kl37(rest,-.85,.85)*w*.75,0,.2);}
  if(W&&W.c==='z')K.zs=P.face<0&&!rs?1:-1;
  // ---- Füße auf dem unebenen Boden (Krater)
  if(!rs&&!site&&P.onG&&typeof terr!=='undefined'&&terr){for(const f of[15,18]){const fx=P.x+(F[f]*yc+F[f+2]*ys)*lg,d=(P.y-groundAt(fx))/lg;F[f+1]+=kl37(d,-.22,.22);}}
  if(P.onG||src==='dash'){let mi=Math.min(F[16],F[19]);if(mi<-.02&&(rs||site)){F[16]-=mi;F[19]-=mi;F[1]-=mi;}}
  // ---- Blick
  const X=K.X||(K.X={hands:{R:K.hR,L:K.hL},look:[0,0],lw:0,res:(h,s,D)=>arme37(o,K,h,s,D),g:.42});const la=Math.atan2(K.ziel.z,K.ziel.x);X.look[0]=kl37(la,-1.1,1.1);X.look[1]=kl37(Math.asin(kl37(K.ziel.y,-1,1))*.7,-.5,.7);X.lw=src==='sieg'?.55:src==='alt'||(K.sl>0&&S.sp)||src==='dash'?0:Math.max(.35*(site?.3:1),ss37(K.az)*.9)*(1-kl37(Math.abs(K.hv.x)*2,0,.8));
  const hw=W&&!frei?1:0;K.hR.w=hw?.01:0;K.hL.w=hw?.01:0;K.hR.T.set(0,0,0);if(!hw){K.hR.g=undefined;K.hL.g=undefined;}X.hands.R=hw?K.hR:null;X.hands.L=hw?K.hL:null;X.g=src==='lauf'?.62:src==='luft'?.35:.40;
  if(src==='alt'){X.g=undefined;if(o.c32){const g=o.c32;X.g=undefined;}}
  X.gR=X.gL=undefined;if(src==='alt')griff37(o,X);else if(src==='sieg'){X.gR=W?.9:K.gR;X.gL=K.gL;}pose37(o,F,X);schwung37(o,K,dt,K.yaw);
  K.f=G3.frame;K.on=true;}
// Haare und Stoff (Zusatzknochen 15/16): Pendel an Kopf und Rumpf – Schwerkraft, Beschleunigung und Fahrtwind
const _h37=T3?{p:new T3.Vector3(),v:new T3.Vector3(),a:new T3.Vector3(),g:new T3.Vector3(),q:new T3.Quaternion(),w:new T3.Quaternion(),e:new T3.Euler()}:null;
function pendel37(o,K,Z,bi,zi,piv,w,z,mx,wind,dt,gk){const b=o.bones,B=b[bi],h=_h37,Q=h.w.setFromAxisAngle(_k.Y,Z.yw);h.p.copy(B.position).applyQuaternion(Q);h.p.x+=o.grp.position.x;h.p.y+=o.grp.position.y;h.p.z+=o.grp.position.z;
  if(!Z.p){Z.p=h.p.clone();Z.v=new T3.Vector3();Z.x=0;Z.z=0;Z.vx=0;Z.vz=0;}if(dt>0){h.v.copy(h.p).sub(Z.p).divideScalar(dt);if(h.v.length()>1400){h.v.copy(Z.v);}h.a.copy(h.v).sub(Z.v).divideScalar(dt);const l=h.a.length();if(l>1600)h.a.multiplyScalar(1600/l);Z.a=Z.a||new T3.Vector3();Z.a.lerp(h.a,.5);Z.v.copy(h.v);Z.p.copy(h.p);
    h.g.set(0,-490,0).sub(h.a.copy(Z.a).multiplyScalar(.55)).addScaledVector(Z.v,-wind);h.q.copy(Q).multiply(B.quaternion).invert();h.g.applyQuaternion(h.q);const L=Math.max(120,Math.hypot(h.g.x,h.g.y,h.g.z)),tx=kl37(Math.atan2(h.g.x,Math.max(60,-h.g.y+L*.25))*gk,-mx,mx),tz=kl37(Math.atan2(h.g.z,Math.max(60,-h.g.y+L*.25))*gk,-mx,mx);
    const n=Math.max(1,Math.ceil(dt*90)),d=dt/n;for(let i=0;i<n;i++){Z.vx+=(-w*w*(Z.x-tx)-2*z*w*Z.vx)*d;Z.x+=Z.vx*d;Z.vz+=(-w*w*(Z.z-tz)-2*z*w*Z.vz)*d;Z.z+=Z.vz*d;}Z.x=kl37(Z.x,-mx*1.3,mx*1.3);Z.z=kl37(Z.z,-mx*1.3,mx*1.3);}
  h.e.set(-Z.z,0,Z.x);h.q.setFromEuler(h.e);b[zi].quaternion.copy(B.quaternion).multiply(h.q);h.p.set(piv[0],piv[1],0);h.v.copy(h.p).applyQuaternion(h.q);h.p.sub(h.v).applyQuaternion(B.quaternion);b[zi].position.copy(B.position).add(h.p);b[zi].scale.copy(B.scale);}
function schwung37(o,K,dt,yaw){const Z=K.ph1||(K.ph1={h:{},c:{}});Z.h.yw=Z.c.yw=yaw;pendel37(o,K,Z.h,2,15,o.piv.hair||[0,8],13,.32,.62,.45,dt,.85);pendel37(o,K,Z.c,1,16,o.piv.cloth||[0,2],15,.42,.42,.50,dt,.60);}
// Griff im laufenden Spiel: Finger schließen sich wirklich um Waffe, Schlagstock und Becher, Faust im Nahkampf, offene Hand beim Jubeln
const GRF37={an:0};function pose37(o,F,X){const a=GRF37.an;GRF37.an=1;try{r35Pose(o,F,X);}finally{GRF37.an=a;}}
{const _rh=r35Hand;r35Hand=function(o,s,g){const c=o.c32;if(!GRF37.an||!c||!c.G.f36)return _rh.apply(this,arguments);const f=c.frei36;c.frei36=g===undefined?.30:Math.max(.01,Math.min(1,g));try{return _rh.apply(this,arguments);}finally{c.frei36=f;}};}
// Gegenstand in der Hand: Faust darum, sonst locker
function griff37(o,X){const b=o.bones;let r=.34,l=.34;for(const s in o.items){const it=o.items[s];if(!it.visible)continue;if(it.parent===b[11])r=.88;else if(it.parent===b[14])l=.88;}X.gR=r;X.gL=l;}
// ---------- Nahkampf: Aufnahme statt Schlüsselposen, wo es eine gibt (Teil 4 füllt MV37) ----------
const MV37={b1:{n:'box',K:[[0,1.01],[4,1.20],[7,1.35],[10,1.44],[20,1.86]]},b2:{n:'boxB',K:[[0,.30],[4,.44],[9,.70],[13,.84],[24,1.30]]},
  k1:{n:'kikF',K:[[0,.14],[3,.29],[6,.40],[9,.46],[12,.54],[18,.70]]},k2:{n:'kikR',K:[[0,.28],[5,.54],[9,.70],[12,.76],[22,1.13]],yaw:t=>.87*ss37((t-1)/7)*(1-ss37((t-13)/8))},
  // Drehsprung: eine volle Drehung in der Luft, der hohe Tritt trifft am Ende
  k3:{n:'kikS',K:[[0,.26],[8,.42],[16,.69],[21,.77],[30,.98],[40,1.22]],yaw:t=>(t<2?0:-TAU*(1-ss37((t-2)/14)))+1.02*ss37((t-7)/8)*(1-ss37((t-25)/13)),f:(F,t)=>{const h=Math.sin(Math.PI*kl37((t-3)/17,0,1));F[1]+=h*.26;F[16]+=h*.22;F[19]+=h*.30;const c=ss37((t-3)/6)*(1-ss37((t-11)/5));huell37(F,c*.55);}}};
function schlag37(o,K,mv){const D=r35Dim(o),F=K.F,tt=T+(hitstop>0?0:G3.sub||0);let df=K.t===undefined?0:tt-K.t;if(df<0||df>40)df=0;df=Math.min(df,8);K.t=tt;const dt=df/60;K.uhr=(K.uhr||0)+dt;K.df=df;const id=mv.k+':'+mv.n,m=MV37[mv.k];
  if(m&&!K.mvAlt){const t=Math.min(mv.m.dur,mv.t+(hitstop>0?0:G3.sub||0)),k=m.K;let c=k[k.length-1][1];if(t<=k[0][0])c=k[0][1];else for(let i=0;i<k.length-1;i++)if(t<=k[i+1][0]){const v=(t-k[i][0])/Math.max(1e-6,k[i+1][0]-k[i][0]);c=k[i][1]+(k[i+1][1]-k[i][1])*v;break;}
    m35Cat(m35Load()[m.n],c,F);m35Norm(F);if(m.mir)m35Mir(F);if(m.f)m.f(F,t,mv,K);}else lies37(o,F);
  if(K.src!==id){if(K.src)ueb37(K,F,.085);else K.off=null;K.src=id;}ausk37(K,F,dt);m35Norm(F);K.D.set(F);
  K.az=Math.max(0,K.az-df*.3);K.gh=Math.max(0,(K.gh||0)-df*.25);fed37(K.le,0,17,.8,dt);fed37(K.sq,0,19,.62,dt);fed37(K.hv,0,15,.42,dt);fed37(K.hr,0,14,.45,dt);fed37(K.hd,0,16,.42,dt);fed37(K.rk,0,24,.72,dt);K.lv=P.onG?1:0;K.vp=P.vy;K.vf=0;K.u=0;K.dn=0;
  const X=K.Xm||(K.Xm={g:.9});if(m)X.gR=X.gL=.96;else griff37(o,X);pose37(o,F,X);
  if(!rsAct()){const S=ST37[hero]||ST37.dimitri,yg=P.face<0?-(Math.PI-S.of):-S.of;if(K.yaw===null)K.yaw=yg;const f={x:K.yaw,v:K.yv||0};fed37(f,yg,24,.86,dt);K.yaw=f.x;K.yv=f.v;}else K.yaw=RS.yaw;schwung37(o,K,dt,K.yaw+(o._mvYaw||0));
  K.f=G3.frame;K.on=true;}
{const _mp=mvPose3;mvPose3=function(o,k,tt,onG,key){const r=_mp.apply(this,arguments),K=o.k37;if(K&&K.on&&K.f===G3.frame&&MV37[k]){o.grp.rotation.y-=o._mvYaw*(o.face<0?-1:1);o._mvYaw=0;if(MV37[k].yaw){const y=MV37[k].yaw(tt);o.grp.rotation.y+=y;}}return r;};}
// ---------- Einhängen ----------
{const _hf=heroFrame;heroFrame=function(){return K37.hf=_hf.apply(this,arguments);};}
{const _g=g3Player;g3Player=function(){const c0=K37.ctx;K37.ctx=K37.an?{k:'held',e:P}:null;try{return _g.apply(this,arguments);}finally{K37.ctx=c0;}};}
const mvAn37=()=>!!(P.mv&&!P.grab&&!P.nade&&!(P.hurtT>0)&&P.hp>0&&!(ev&&ev.type==='down'));
{const _fp=fig3Pose;fig3Pose=function(o,pp,gnd,aim,opt){_fp.apply(this,arguments);if(K37.drin||!o||!o.c32||o.c32.rigid)return;const C=K37.ctx;if(!C){if(o.k37)o.k37.on=false;return;}if(g3E.map.get(C.e)!==o)return;
  K37.drin=true;try{const K=zu37(o,C.e);if(C.k==='held'){if(mvAn37()){if(!C.mv){C.mv=1;K.on=false;K.f=G3.frame;/* erster Aufruf: Grundpose, der Angriff folgt gleich */const S=ST37[hero]||ST37.dimitri;if(K.yaw===null)K.yaw=P.face<0?-(Math.PI-S.of):-S.of;K.on=true;}else schlag37(o,K,P.mv);}else held37(o,K,C,pp);}
    else if(C.f)C.f(o,K,C,pp,gnd,aim,opt);}
  catch(e){if(!K37.err++)console.error('Bewegung 3D-37',e);if(o.k37)o.k37.on=false;}finally{K37.drin=false;}};}
{const _pl=fig3Place;fig3Place=function(o,x,y,z,face,sc,rot){_pl.apply(this,arguments);const K=o&&o.k37;if(!K||!K.on||K.f!==G3.frame||K.yaw===null)return;const s=sc||1;o.grp.scale.set(s,s,s);o.grp.rotation.set(0,K.yaw,(rot||0)*(Math.cos(K.yaw)<0?-1:1));o.face=1;};}
// Haar- und Stoff-Federn der alten Schicht rechnen mit Bildebenen-Winkeln: bei echter Drehung mit dem Weg nach vorn versorgen
// Nachbilder (Dash, Angriffe): exakte Kopie der gezeigten Haltung, dezenter
function kopie37(g,o){const a=g.bones,b=o.bones;for(let i=1;i<b.length;i++){if(!a[i])continue;a[i].position.copy(b[i].position);a[i].quaternion.copy(b[i].quaternion);a[i].scale.copy(b[i].scale);}g.grp.position.copy(o.grp.position);g.grp.position.z-=4;g.grp.rotation.copy(o.grp.rotation);g.grp.scale.copy(o.grp.scale);}
{const _gh=g3Ghosts;g3Ghosts=function(){const o=g3E.map.get(P),n0=GHOST.t;_gh.apply(this,arguments);const K=o&&o.k37;if(!K||!K.on)return;for(const g of GHOST.list){if(g.life===13&&g._k!==T){g._k=T;kopie37(g.o,o);}if(g.life>0){g.o.mat.opacity*=.42;}}};}
{const _mg=mvGhost3;mvGhost3=function(o,mv){const L=GHOST.list.map(g=>g.life);_mg.apply(this,arguments);const K=o&&o.k37;if(K&&K.on)GHOST.list.forEach((g,i)=>{if(g.life===13&&L[i]!==13){g._k=T;kopie37(g.o,o);}});};}
// Nachladen: Held dreht sich zur Kamera (echte Drehung)
{const _sh=sgHold;sgHold=function(o,it,k,tilt,yaw){const K=o.k37;if(!K||!K.on||rsAct())return _sh.apply(this,arguments);const r=o.grp.rotation.y;_sh.apply(this,arguments);o.grp.rotation.y=r+(P.face<0?.6:-.6)*k;};}
