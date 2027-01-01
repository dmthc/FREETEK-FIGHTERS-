// ================= Stand 3D-37 · Spiel-Figuren, Teil 3: BULLEN (Gangart, Zielen, Knüppel, Schild, Taumeln, Aufstehen, Umfallen mit Körperphysik) =================
// Lebende Bullen bewegen sich wie die Helden mit Aufnahmen echter Menschen; wer stirbt, fällt als Gelenkpuppe mit dem Schwung des Treffers.
// Spielregeln (Zeiten, Reichweiten, Schaden) bleiben unverändert.
const B37={typ:{cop:1,shield:1,gren:1,brute:1,laerm:1},fall:[],falt:[]};
Object.assign(W37,{baton:{c:'b'},gren:{c:'d'},x32meter:{c:'d'},shield:{c:'sch'}});
const SB37={cop:{l:['wlk','jog','run'],r:['idA'],br:.08,ti:.05,of:.46},copw:{l:['wlkB','jog','run'],r:['idB'],br:.06,ti:.045,of:.44},shield:{l:['wlkC','jogB'],r:['idA'],br:.10,ti:.08,of:.55},gren:{l:['wlk','jog'],r:['idC',[4,40]],br:.08,ti:.04,of:.46},brute:{l:['wlkC','jogB','run'],r:['idA'],br:.15,ti:.06,of:.42},laerm:{l:['wlkC','jogB'],r:['idC',[4,40]],br:.07,ti:.02,of:.46}};
// Zwischenwert aus einer Zeittafel [[t,a,b,…],…] (weich)
function taf37(L,t,o){let i=0;while(i<L.length-2&&t>L[i+1][0])i++;const a=L[i],b=L[Math.min(L.length-1,i+1)],u=ss37((t-a[0])/Math.max(1e-6,b[0]-a[0]));for(let k=1;k<a.length;k++)o[k-1]=a[k]+(b[k]-a[k])*u;return o;}
const _t37=new Float32Array(16);
// Handziel in Brust-Koordinaten: z = {w, T:[x,y,z], D:[Finger], N:[Handfläche], p:[Ellbogen], g}
function brust37(o,hd,z){const b=o.bones,H=b[1].position,q=b[1].quaternion;if(z.fig){hd.T.set(z.T[0],z.T[1],z.T[2]);hd.D.set(z.D[0],z.D[1],z.D[2]).normalize();hd.N.set(z.N[0],z.N[1],z.N[2]).normalize();const p=z.p||[-.4,-1,0];hd.pole.set(p[0],p[1],p[2]);hd.w=hd.wT=z.w;hd.g=z.g===undefined?.8:z.g;hd.th=z.th===undefined?.5:z.th;return;}hd.T.set(z.T[0],z.T[1],z.T[2]).applyQuaternion(q).add(H);hd.D.set(z.D[0],z.D[1],z.D[2]).normalize().applyQuaternion(q);hd.N.set(z.N[0],z.N[1],z.N[2]).normalize().applyQuaternion(q);const p=z.p||[-.4,-1,0];hd.pole.set(p[0],p[1],p[2]).applyQuaternion(q);hd.w=hd.wT=z.w;hd.g=z.g===undefined?.8:z.g;hd.th=z.th===undefined?.5:z.th;}
const _ub37=T3?{T:new T3.Vector3(),D:new T3.Vector3(),N:new T3.Vector3(),p:new T3.Vector3()}:null;
function armB37(o,K,hd,s,D){const b=o.bones,z=s>0?K.zR:K.zL;
  if(K.sch&&s>0){// Schild: steht aufrecht vor dem Körper, linke Hand am Griff
    const H=b[1].position,f=_k.a.set(1,0,0).applyQuaternion(b[1].quaternion);f.y=0;f.multiplyScalar(.35);f.x+=.65;f.normalize();const st=K.sch;K.sO=K.sO||new T3.Vector3();K.sQ=K.sQ||new T3.Quaternion();_k.b.set(-f.z,0,f.x);
    K.sO.copy(H).addScaledVector(f,15.5+st.v).addScaledVector(_k.b,-4.5+st.s);K.sO.y=H.y-2.5+st.h;const ti=.10+st.k;_k.c.copy(f).multiplyScalar(-Math.sin(ti));_k.c.y=Math.cos(ti);_k.A.crossVectors(_k.c,_k.b).normalize();_k.m.makeBasis(_k.A,_k.c,_k.b);K.sQ.setFromRotationMatrix(_k.m);}
  if(K.sch&&s<0){_k.A.set(1,0,0).applyQuaternion(K.sQ);_k.U.set(0,1,0).applyQuaternion(K.sQ);_k.Z.set(0,0,1).applyQuaternion(K.sQ);hd.D.copy(_k.Z).addScaledVector(_k.U,.22).normalize();hd.N.copy(_k.A);hd.T.copy(K.sO).addScaledVector(_k.A,-3.2).addScaledVector(_k.U,1).addScaledVector(hd.D,-3.4);hd.w=hd.wT=1;hd.g=.92;hd.th=.7;hd.pole.copy(_k.Y).multiplyScalar(-.8).addScaledVector(_k.Z,-.6);return;}
  if(z&&z.w>0){if(z.ub&&K.W&&K.W.c==='p'&&K.az>0){/* weich aus dem Pistolengriff heraus */arme37(o,K,hd,s,D);const u=z.w,w0=hd.w,g0=hd.g;_ub37.T.copy(hd.T);_ub37.D.copy(hd.D);_ub37.N.copy(hd.N);_ub37.p.copy(hd.pole);brust37(o,hd,z);if(w0>.01){hd.T.lerpVectors(_ub37.T,hd.T,u);hd.D.lerpVectors(_ub37.D,hd.D,u).normalize();hd.N.lerpVectors(_ub37.N,hd.N,u).normalize();hd.pole.lerpVectors(_ub37.p,hd.pole,u);hd.g=g0+(hd.g-g0)*u;hd.w=hd.wT=w0+(1-w0)*u;}return;}brust37(o,hd,z);return;}
  if(K.W&&(K.W.c==='l'||K.W.c==='p'&&K.az>0)){arme37(o,K,hd,s,D);return;}
  hd.w=0;hd.g=z&&z.g!==undefined?z.g:K.W&&s>0?.85:K.gX===undefined?.35:K.gX;hd.th=.4;}
// Schild liegt in der linken Hand, Ausrichtung nach dem Körper
{const _fi=fig3Item;fig3Item=function(o,slot,k,bone,ang,dx,dy){const K=o&&o.k37,an=K&&K.on&&K.bul&&K.f===G3.frame&&o.c32;if(!an)return _fi.apply(this,arguments);
  if(slot==='sh'){bone='hdB';const it0=o.items.sh,B=o.bones[14];if(it0&&it0.parent!==B)B.add(it0);const it=_fi.call(this,o,slot,k,bone,ang,dx,dy);if(it&&K.sch&&K.sQ){const B=o.bones[14];_k.q.copy(B.quaternion).invert();it.quaternion.copy(_k.q).multiply(K.sQ);it.position.copy(K.sO).sub(B.position).applyQuaternion(_k.q);}return it;}
  const it=_fi.apply(this,arguments);if(!it)return it;const s=bone==='hdB'?-1:1;
  if(slot==='bt'){it.quaternion.setFromAxisAngle(_k.Q,-.42);it.position.set(-1.2,-3.6,-s*.95);}else if(slot==='gr'){it.quaternion.identity();it.position.set(.6,-4.6,-s*2.2);}else if(slot==='mt'){it.quaternion.setFromAxisAngle(_k.Q,-.9);it.position.set(.6,-3.8,-s*1.2);}
  return it;};}
const _zR37={w:0,T:[0,0,0],D:[1,0,0],N:[0,0,-1],g:.9},_zL37={w:0,T:[0,0,0],D:[1,0,0],N:[0,0,1],g:.6};
// ---------- lebende Bullen ----------
function bulle37(o,K,C,pp,gnd,aim,opt){const e=C.e,D=r35Dim(o),lg=D.leg,rs=!!e.rs,typ=e.type,big=typ==='brute',S=SB37[typ==='cop'&&/:w$/.test(o.k||'')?'copw':typ]||SB37.cop,F=K.F;K.bul=1;
  const tt=T+(hitstop>0?0:G3.sub||0);let df=K.t===undefined?0:tt-K.t;if(df<0||df>40){df=0;K.src='';K.off=null;K.pT=undefined;}df=Math.min(df,8);K.t=tt;const dt=df/60;K.df=df;K.uhr=(K.uhr||0)+dt;K.eig=0;
  if(e.dead){tot37(o,K,e,dt,!(opt&&opt.noHead));K.f=G3.frame;K.on=true;return;}K.rd=null;
  // Tempo aus dem Weg
  const px=e.x,pz=rs?(e.rz||0):0,py=GROUND-e.y;if(K.pT===undefined||T-K.pT>24||T<K.pT){K.pT=T;K.px=px;K.pz=pz;K.py=py;K.vx=K.vz=K.vy=0;}
  else if(T>K.pT){const n=T-K.pT;let vx=(px-K.px)/n,vz=(pz-K.pz)/n;if(Math.abs(vx)>15||Math.abs(vz)>15)vx=vz=0;const a=1-Math.pow(.62,n);K.vx+=(vx-K.vx)*a;K.vz+=(vz-K.vz)*a;K.vy=(py-K.py)/n;K.pT=T;K.px=px;K.pz=pz;K.py=py;}
  const psi=rs?(e.yaw||0):(e.face<0?Math.PI:0),cs=Math.cos(psi),sn=Math.sin(psi),fwd=K.vx*cs-K.vz*sn,sei=K.vx*sn+K.vz*cs,hurt=e.hurt>0,u0=Math.hypot(fwd,sei)*60/lg/(e.sk37||1);K.u=(K.u||0)+(u0-(K.u||0))*Math.min(1,df*.4);const u=Math.min(K.u,hurt?3.2:9);
  let be=Math.atan2(sei,fwd),rueck=false;if(Math.abs(be)>1.75){rueck=true;be=wk37(be+Math.PI);}
  const exe=typeof X32!=='undefined'&&X32.run&&X32.run.e===e,st=e.st,sub=hitstop>0?0:G3.sub||0;
  const luft=rs?!!(e.air||(e.ry||0)>3&&!e.roof&&!(e.climb>0)):e.mvVy!==undefined&&py>3;
  let src;
  if(exe||e.grabbed||e.inBrawl||st==='grab'||e.poss>0||e.dogT||e.climb>0||st==='meas')src='alt';
  else if(rs&&e.down>0&&e.downT)src='liegt';else if(luft)src='luft';
  else if(e.laugh>0)src=(e.laugh+(e.laughPh||0))%120<60?'lach':'kuller';else if(e.disco>0)src='disko';else if(e.cough>0)src='hust';else if(e.burn>0)src='brenn';
  else if(e.seil8)src='seil';else if(st==='rolle'||st==='ruf'||st==='zielt')src=st;else if(st==='melee'&&!hurt)src='hieb';else if(st==='throw'&&!hurt)src='wurf';else if(st==='tell'&&!hurt)src='droh';
  else if((e.stun>0||e.daze>0||st==='stun')&&!hurt&&u<.6)src='benom';else src=u>.42?'lauf':'steh';
  const waffe=typ==='cop'&&!e.ohne37,sch=(typ==='shield'||e.turm37)&&e.shield>0&&src!=='alt'&&src!=='kuller'&&src!=='liegt';
  K.W=waffe?(e.waffe37?W37[e.waffe37]:W37.cop):null;if(e.waffe37){K.lk=src==='lauf'?1:0;K.gh=src==='rolle'||src==='wurf'||src==='ruf'?0:1;}K.zR=null;K.zL=null;let zR=null,zL=null,hold=waffe&&(src==='lauf'||src==='steh'||src==='hieb'||(e.waffe37&&src==='zielt')),bew=src==='lauf';
  K.be=(K.be===undefined?1:K.be)+((src==='steh'||src==='hieb'?1:.6)-(K.be||0))*Math.min(1,df*.1);const st0=K.src;
  if(src==='alt')lies37(o,F);
  else if(src==='lauf'){lauf37(K,S,u,dt,rueck,F);
    if(st==='charge'){rumpf37(F,.42,.35,0,-.1);F[1]-=.05;}else if(sch)rumpf37(F,.10,0,0,.2);
    if(waffe&&u<2.6&&!hurt){F[1]-=.035;rumpf37(F,.07,0,0,0);}}
  else if(src==='steh')steh37(K,S,F);
  else if(src==='hieb'){const t=26-(e.stT-sub);
    if(typ==='shield'||typ==='laerm'){// Knüppel von oben
      steh37(K,S,F);const L=taf37([[0,0,0,0],[8,-.10,-.42,-.05],[14,.30,.48,.16],[18,.28,.42,.14],[26,0,0,0]],t,_t37);F[0]+=L[2];F[1]-=Math.max(0,L[2])*.5;F[15]+=L[2]*1.6;rumpf37(F,L[0],L[1],0,.2);
      const H=taf37([[0,9,D.sy-6,D.sz+2,.95,-.1,0],[8,-3,D.sy+13,D.sz+7,-.30,.92,.15],[12,14,D.sy+12,D.sz-1,.75,.60,-.1],[15,24,D.sy-5,-1,.90,-.42,-.1],[19,17,D.sy-15,-5,.70,-.68,-.15],[26,9,D.sy-6,D.sz+2,.95,-.1,0]],t,_t37);
      zR=_zR37;zR.w=ss37(t/4)*(1-ss37((t-21)/5));zR.T=[H[0]*D.ua/11.5,H[1],H[2]];zR.D=[H[3],H[4],H[5]];zR.N=[0,.05,-1];zR.p=[-.3,-.7,.8];zR.g=.95;}
    else{// Tritt gegen den Helden, Pistole bleibt in den Händen
      const T9=[[0,.14],[6,.24],[11,.36],[14,.45],[17,.50],[26,.68]];m35Cat(m35Load().kikF,taf37(T9,t,_t37)[0],F);m35Norm(F);K.zK=1;}}
  else if(src==='wurf'){const t=38-(e.stT-sub);steh37(K,S,F);const L=taf37([[0,0,0,0,0],[12,-.16,-.62,-.05,.02],[20,.26,.42,.14,-.02],[27,.38,.62,.16,-.05],[38,0,0,0,0]],t,_t37);F[0]+=L[2];F[1]+=L[3];F[18]+=L[2]*1.7;F[15]-=.10*ss37(t/10);rumpf37(F,L[0],L[1],0,.1);
    const H=taf37([[0,8,D.sy-14,D.sz,.7,-.6,0],[12,-9,D.sy+9,D.sz+5,-.55,.80,.1],[17,4,D.sy+17,D.sz+2,.35,.93,0],[20,17,D.sy+13,D.sz-3,.92,.35,-.1],[27,15,D.sy-13,-7,.55,-.80,-.2],[38,8,D.sy-14,D.sz,.7,-.6,0]],t,_t37);zR=_zR37;zR.w=ss37(t/5)*(1-ss37((t-32)/6));zR.T=[H[0],H[1],H[2]];zR.D=[H[3],H[4],H[5]];zR.N=[0,0,-1];zR.p=[-.4,-.4,.9];zR.g=t<20?.85:.25;
    zL=_zL37;zL.w=ss37(t/6)*(1-ss37((t-20)/8));zL.T=[18,D.sy+1,-D.sz-1];zL.D=[.95,.1,0];zL.N=[0,-.8,.3];zL.p=[-.2,-1,-.4];zL.g=.15;}
  else if(src==='droh'){const t=34-(e.stT-sub);steh37(K,S,F);const L=taf37([[0,0,0,0,0],[7,-.20,.0,.10,.02],[15,-.24,.0,.12,.03],[22,.46,-.16,-.05,-.12],[34,.62,-.24,-.02,-.16]],t,_t37);const zi=Math.sin(K.uhr*38)*.02*(t<17?1:.4);F[1]+=L[1]*.6;F[15]-=ss37((t-15)/6)*.30;F[17]+=L[2];F[20]-=L[2];rumpf37(F,L[0]+zi,zi,0,t<16?1.15:.1);
    const a=ss37(t/6)*(1-ss37((t-14)/7)),c=ss37((t-15)/6);for(const[i,s]of[[31,1],[43,-1]]){const A=[.15,-.10,.95*s,.30,.92,.10*s,.25,.95,0,.2,-.1,-s],B=[-.35,-.62,.70*s,.55,-.70,-.10*s,.6,-.75,0,0,-.1,-s];for(let q=0;q<12;q++)F[i+q]+=(A[q]-F[i+q])*a+(B[q]-F[i+q]-(A[q]-F[i+q])*a)*c;}m35Norm(F);K.gH=.95;}
  else if(src==='seil'){// rutscht am Seil herunter
    steh37(K,S,F);const w=Math.sin(K.uhr*7+K.p0);F[0]+=.02*w;F[1]+=.02;F[15]=F[0]+.24;F[16]=.30+.02*w;F[17]=F[2]+.05;F[18]=F[0]+.20;F[19]=.17-.02*w;F[20]=F[2]-.06;F[25]=.7;F[26]=.6;F[27]=.35;F[28]=.7;F[29]=.6;F[30]=-.35;rumpf37(F,.06,.10*w,0,-.6);m35Norm(F);
    zR=_zR37;zR.w=1;zR.T=[9,D.sy+17,2.4];zR.D=[.25,.55,-.8];zR.N=[-.9,.2,-.3];zR.p=[.4,-.4,1];zR.g=.95;zL=_zL37;zL.w=1;zL.T=[9.4,D.sy+3,-2];zL.D=[.25,.35,.9];zL.N=[-.9,.2,.3];zL.p=[.2,-1,-.8];zL.g=.95;}
  else if(src==='zielt'){steh37(K,S,F);rumpf37(F,-.10,.10,0,.2);}
  else if(src==='rolle'){const c=m35Load().roll;m35Cat(c,kl37(e.stT/26,0,1)*(e.rl37||1.15)+(e.r037||.12),F);m35Norm(F);}
  else if(src==='ruf'){steh37(K,S,F);const w=K.uhr*5;rumpf37(F,.05,.12*Math.sin(w),0,.3);zL=_zL37;zL.w=1;zL.T=[11.5,D.sy+3,-2.5];zL.D=[-.35,.75,.55];zL.N=[-1,0,.2];zL.p=[-.1,-1,-.5];zL.g=.8;zR=_zR37;zR.w=1;zR.T=[16+2*Math.sin(w*1.7),D.sy+4+2*Math.sin(w*2.3),D.sz+7];zR.D=[.9,.35,.25];zR.N=[0,-.6,-.8];zR.p=[-.2,-1,.5];zR.g=.3;}
  else if(src==='benom'){m35At(S.r[0],K.p0+K.uhr,F,S.r[1]);const w=K.uhr*2.3+K.p0;F[17]+=.07;F[20]-=.07;F[1]-=.06+.02*Math.sin(w*1.7);F[0]+=.05*Math.sin(w);F[2]+=.05*Math.cos(w*.8);rumpf37(F,.16+.10*Math.sin(w*.9),.12*Math.sin(w*.7),.15*Math.sin(w),1.5);m35Norm(F);}
  else if(src==='lach'){steh37(K,S,F);const w=K.uhr*25,p=.5+.5*Math.sin(K.uhr*2.1+K.p0);F[1]-=.07+.006*Math.sin(w);rumpf37(F,.30+.38*p+.045*Math.sin(w),.12*Math.sin(K.uhr*1.3),0,.6-p*.9);m35Norm(F);
    zR=_zR37;zR.w=1;zR.T=[10.5,7,3];zR.D=[.25,-.25,-.9];zR.N=[-1,0,-.2];zR.p=[-.2,-.5,1];zR.g=.35;zL=_zL37;zL.w=1;zL.T=[11,3,-4];zL.D=[.25,-.2,.9];zL.N=[-1,0,.2];zL.p=[-.2,-.5,-1];zL.g=.35;}
  else if(src==='kuller'){// liegt auf dem Rücken, strampelt vor Lachen
    m35Cat(m35Load().aufR,.05,F);m35Norm(F);const w=K.uhr*9,z=Math.sin(K.uhr*25)*.012;F[1]+=z;for(const[f,s]of[[15,1],[18,-1]]){F[f]=F[0]+.42+.16*Math.cos(w+(s>0?0:Math.PI));F[f+1]=.38+.20*Math.sin(w+(s>0?0:Math.PI));F[f+2]=F[2]+s*.14;}F[22]=F[24]=.9;F[25]=F[28]=.4;F[26]=F[29]=1;rumpf37(F,.10+z*3,.1*Math.sin(K.uhr*3),0,.8);m35Norm(F);
    zR=_zR37;zR.w=1;zR.T=[10,6,3];zR.D=[.25,-.25,-.9];zR.N=[-1,0,-.2];zR.p=[-.2,-.5,1];zR.g=.35;zL=_zL37;zL.w=1;zL.T=[10.5,2,-4];zL.D=[.25,-.2,.9];zL.N=[-1,0,.2];zL.p=[-.2,-.5,-1];zL.g=.35;K.eig=1;}
  else if(src==='disko'){if(typeof tanz37==='function')tanz37(K,F,1+((e.id||0)%3),(e.discoPh||0)*.3,1.15);else steh37(K,S,F);}
  else if(src==='hust'){steh37(K,S,F);const c=Math.pow(Math.max(0,Math.sin(K.uhr*8.2)),3);F[1]-=.08;rumpf37(F,.48+.16*c,0,.05,.8);m35Norm(F);zR=_zR37;zR.w=1;zR.T=[12.5,D.sy+3+c,2];zR.D=[-.25,.75,-.6];zR.N=[-1,-.1,.2];zR.p=[.2,-1,.6];zR.g=.8;}
  else if(src==='brenn'){lauf37(K,S,Math.max(3.2,u*1.3),dt,false,F);const w=K.uhr*17;for(const[i,s,p]of[[31,1,0],[43,-1,2.1]]){const a=.55+.35*Math.sin(w*.7+p),A=[.25*Math.sin(w+p),a,.55*s,.35*Math.cos(w*1.1+p),.80,.25*Math.sin(w*1.3+p)];for(let q=0;q<6;q++)F[i+q]+=(A[q]-F[i+q])*.9;}rumpf37(F,-.12,.25*Math.sin(w*.35),0,.9);m35Norm(F);K.gH=.1;}
  else if(src==='luft'){m35Cat(m35Load().sprB,.42,F);const w=K.uhr*13+K.p0;F[15]=F[0]+.32+.12*Math.sin(w);F[16]=.42+.10*Math.cos(w);F[18]=F[0]-.10-.12*Math.sin(w*.9);F[19]=.22+.1*Math.sin(w*.8);F[17]=F[2]+.14;F[20]=F[2]-.14;for(const[i,s,p]of[[31,1,0],[43,-1,1.7]]){const A=[-.20+.25*Math.sin(w+p),.35+.3*Math.cos(w*.8+p),.80*s,.10,.65,.45*s];for(let q=0;q<6;q++)F[i+q]+=(A[q]-F[i+q])*.85;}rumpf37(F,-.22,.1*Math.sin(w*.6),0,1.2);m35Norm(F);K.gH=.15;}
  else if(src==='liegt'){const r=e.down-sub,c=m35Load().aufR;m35Cat(c,r>28?.02:.02+ss37((28-r)/34)*3.9,F);m35Norm(F);if(r>28){F[17]+=.05;F[20]-=.05;}K.eig=1;}
  if(K.zK&&src!=='hieb')K.zK=0;if(e.hak37)e.hak37(F,K,src);else if(src==='steh'&&!hurt&&!exe){const w=wart38(e,F,K,D,dt,rs);if(w[0])zR=w[0];if(w[1])zL=w[1];}else if(K.sr>0)K.sr=Math.max(0,K.sr-dt*3);
  if(st0&&st0!==src)ueb37(K,F,src==='alt'?.10:src==='luft'?.09:src==='liegt'?.13:src==='hieb'||src==='wurf'?.10:st0==='liegt'||st0==='kuller'||src==='kuller'?.34:src==='steh'?.26:.18);if(!st0)K.off=null;K.src=src;ausk37(K,F,dt);m35Norm(F);K.D.set(F);
  // ---- Treffer: Stoß in Richtung des Rückstoßes, taumeln
  if(hurt&&!(K.hA>=e.hurt)){const kx=e.kb||0,kz=rs?(e.kbz||0):0,l=Math.hypot(kx,kz),kf=l>.05?(kx*cs-kz*sn)/l:-1,m=Math.min(1.9,.75+l*.13+(e.hurt>14?.35:0))*(big?.5:1)*(sch?.45:1),r=Math.random()-.5;K.hv.v+=(kf<0?-1:1)*8.5*m;K.hr.v+=r*10*m;K.hd.v+=(Math.random()<.5?-1:1)*8*m;K.sq.v+=1.1*m;K.hs={x:0,v:0};if(sch)K.schS={x:0,v:-120*m};}
  K.hA=hurt?e.hurt:0;fed37(K.hv,0,13,.36,dt);fed37(K.hr,0,12,.42,dt);fed37(K.hd,0,14,.40,dt);fed37(K.sq,0,18,.6,dt);if(K.schS)fed37(K.schS,0,20,.55,dt);
  const bes=df>0?(fwd-(K.vf||0))/df:0;if(df>0)K.vf=fwd;fed37(K.le,src==='lauf'&&!hurt?kl37(bes*.5,-.25,.25):0,15,.8,dt);
  if(src!=='alt'&&src!=='kuller'&&src!=='liegt'){const sq=kl37(K.sq.x,-.05,.30);F[1]-=sq*.9;rumpf37(F,K.le.x+sq*.6+K.hv.x*.62,K.hd.x*.5,K.hr.x*.40,.3);const hv=K.hv.x;if(Math.abs(hv)>.01){const a=kl37(Math.abs(hv)*1.35,0,.75);for(const[i,s]of[[31,1],[43,-1]]){F[i]-=hv*.55*a;F[i+1]+=a*.85;F[i+2]+=s*a*.8;F[i+3]+=a*.3;F[i+4]+=a*.55;F[i+5]+=s*a*.5;}_k.q.setFromAxisAngle(_k.Q,-hv*.85);dq37(F,11,_k.q);m35Norm(F);}}
  // ---- Hüfte in Laufrichtung
  const hz=bew&&u>.6?kl37(be,-1.25,1.25):0;K.hy+=wk37(hz-K.hy)*Math.min(1,df*.16);if(Math.abs(K.hy)>.01)huft37(F,-K.hy);
  // ---- Drehung
  if(rs){K.yaw=psi;K.yv=0;}else{const yg=e.face<0?-(Math.PI-S.of):-S.of;if(K.yaw===null||K.yaw<-Math.PI-.4||K.yaw>.6||df>12){K.yaw=yg;K.yv=0;}const f={x:K.yaw,v:K.yv||0};fed37(f,yg,17,.88,dt);K.yaw=kl37(f.x,-Math.PI-.25,.25);K.yv=f.v;}
  // ---- Ziel: der Held (Pistole: tief gehalten, zum Schießen hoch)
  const zi=st==='aim'||st==='recoil',yc=Math.cos(K.yaw),ys=Math.sin(K.yaw);K.sen=(K.sen===undefined?1:K.sen)+((zi&&!hurt?0:1)-(K.sen||0))*Math.min(1,df*(zi?.16:.07));let zx=P.x-e.x,zy=(GROUND-P.y+47)-(GROUND-e.y+D.ank+lg+D.sy),zz=(rs?RS.hz:6)-(rs?e.rz||0:0);const zl=Math.hypot(zx,zy,zz)||1;zx/=zl;zy/=zl;zz/=zl;if(!(zx*cs-zz*sn>.15)){zx=cs;zy=0;zz=-sn;}
  K.blk=K.blk||new T3.Vector3();K.blk.set(zx*yc-zz*ys,zy,zx*ys+zz*yc);const se=ss37(K.sen),sw=bew&&u>1.9?1.05:.80;K.ziel=K.ziel||new T3.Vector3();K.ziel.copy(K.blk);{const x=cs*Math.cos(sw),y=-Math.sin(sw),z=-sn*Math.cos(sw);K.ziel.x+=(x*yc-z*ys-K.ziel.x)*se;K.ziel.y+=(y-K.ziel.y)*se;K.ziel.z+=(x*ys+z*yc-K.ziel.z)*se;}K.ziel.normalize();
  if(st==='recoil'&&K.stA==='aim'){K.rk.v+=120;K.ra.v+=5.5;K.hv.v-=.8;}K.stA=st;fed37(K.rk,0,24,.72,dt);fed37(K.ra,0,20,.75,dt);K.az=kl37((K.az||0)+(hold&&!hurt?df*.12:-df*.12),0,1);
  if(K.az>0&&K.W){const w=ss37(K.az),az=Math.atan2(K.ziel.z,K.ziel.x);rumpf37(F,.04*w,kl37(-(az+.10),-.8,.8)*w*(1-se*.4),0,.2);}
  // ---- Schild und Arme
  K.sch=sch?(K.schO||(K.schO={v:0,s:0,h:0,k:0})):null;if(sch){const s=K.schS?K.schS.x:0,h=src==='hieb'?1:0,b=K.schO;b.v=kl37(s,-7,3)+(bew?Math.sin(K.ph*TAU*2)*.5:0);b.k+=((src==='benom'?-.35:0)+Math.abs(kl37(s,-7,7))*.03-b.k)*Math.min(1,df*.3);b.s+=((h?-5:0)-b.s)*Math.min(1,df*.2);b.h+=((src==='benom'||src==='hust'?-9:src==='steh'?(K.sr||0)*7:0)-b.h)*Math.min(1,df*.12);}
  if(!zR&&typ==='shield'&&src!=='alt'&&src!=='kuller'&&src!=='liegt'&&src!=='luft'&&src!=='brenn'){zR=_zR37;zR.w=bew?.75:1;zR.T=[bew?5:7,D.sy-9,D.sz+5];zR.D=[.55,.72,.05];zR.N=[0,.1,-1];zR.p=[-.5,-.8,.6];zR.g=.95;}
  if(!zR&&typ==='gren'&&(src==='lauf'||src==='steh')){zR=_zR37;zR.w=bew?.5:.9;zR.T=[9.5,D.sy-13,D.sz-1];zR.D=[.85,.10,-.35];zR.N=[0,.1,-1];zR.p=[-.4,-1,.5];zR.g=.85;}
  if(!rs&&typeof terr!=='undefined'&&terr&&!luft)for(const f of[15,18]){const fx=e.x+(F[f]*yc+F[f+2]*ys)*lg,d=(e.y-groundAt(fx))/lg;F[f+1]+=kl37(d,-.22,.22);}
  // ---- Blick zum Helden
  const X=K.Xb||(K.Xb={hands:{R:K.hR,L:K.hL},look:[0,0],lw:0,res:(h,s,D)=>armB37(o,K,h,s,D)});const la=Math.atan2(K.blk.z,K.blk.x);X.look[0]=kl37(la,-1.1,1.1);X.look[1]=kl37(Math.asin(kl37(K.blk.y,-1,1))*.8,-.5,.6);X.lw=(src==='lauf'||src==='steh'||src==='hieb'||src==='wurf'?.8:src==='droh'?.45:0)*(1-kl37(Math.abs(K.hv.x)*2,0,.85));
  if(e.bl37!==undefined)X.lw=e.bl37;else if(K.sr>.02)X.lw*=1-.8*K.sr*(K.sv===2?1:.15);if(e.zR37)zR=e.zR37;if(e.zL37)zL=e.zL37;K.zR=zR;K.zL=zL;X.g=K.gH!==undefined?K.gH:big?.72:.38;K.gH=undefined;const frei=src==='alt';X.hands.R=frei?null:K.hR;X.hands.L=frei?null:K.hL;K.hR.w=K.hL.w=.01;K.hR.T.set(0,0,0);
  K.gX=X.g;X.gR=X.gL=undefined;if(frei)griff37(o,X);const h2=o.bones[2].scale.x;pose37(o,F,X);o.bones[2].scale.setScalar(h2);schwung37(o,K,dt,K.yaw);
  K.ja=K.ja||new Float32Array(45);K.jb=K.jb||new Float32Array(45);if(T!==K.jT){const q=K.ja;K.ja=K.jb;K.jb=q;K.jN=T-(K.jT===undefined?T-1:K.jT);K.jT=T;}gel37(o,K.jb);K.gx=e.x;K.gy=rs?GROUND-e.y:GROUND-e.y;K.gz=rs?(e.rz||0):z37(e);K.gw=K.yaw;K.jg=K.jg||[0,0,0,0];
  K.f=G3.frame;K.on=true;}
const SPN37=[-6,6,-12,12,0],SPF37=[-6,14,-15,24,4];
function spur37(e){const i=Math.floor(e.id||0)%5;if(e.dead)return e.zt37===undefined?SPN37[i]:e.zt37;const k=ss37((Math.abs(e.x-P.x)-46)/120);return e.zt37=SPN37[i]+(SPF37[i]-SPN37[i])*k;}
function z37(e){return e.z37!==undefined?(e.zt37=e.z37):spur37(e);}
// ---------- Tod: Gelenkpuppe (15 Punkte, feste Knochenlängen, Gelenkgrenzen, Boden) ----------
// 0 Hüfte · 1 Hals · 2 Kopf · 3–5 rechter Arm · 6–8 linker Arm · 9–11 rechtes Bein · 12–14 linkes Bein
const RR37=[5.4,5.4,5.8,4.6,2.6,2.2,4.6,2.6,2.2,5.2,3.4,3.0,5.2,3.4,3.0];
function gel37(o,A){const b=o.bones,D=o.d35,q=b[1].quaternion,H=b[1].position,p=(i,v)=>{A[i*3]=v.x;A[i*3+1]=v.y;A[i*3+2]=v.z;};p(0,H);p(1,_k.a.set(0,D.to,0).applyQuaternion(q).add(H));p(2,_k.b.set(.6,6.6,0).applyQuaternion(b[2].quaternion).add(b[2].position));for(let i=0;i<6;i++){p(3+i,b[9+i].position);p(9+i,b[3+i].position);}return A;}
function rd37(o,K,e){const D=r35Dim(o),P0=o.P,rs=!!e.rs,R={p:new Float32Array(45),q:new Float32Array(45),ox:e.x,oy:0,oz:rs?(e.rz||0):z37(e),yaw:0,t:0,ak:0,ruh:0,C:[],rs,b:null,r:RR37.map(v=>v*(e.type==='brute'?1.25:1))};
  const kn=K.jb&&K.gx!==undefined&&K.jT!==undefined&&T-K.jT<8;if(!kn)gel37(o,K.jb=K.jb||new Float32Array(45));R.yaw=kn?K.gw:(K.yaw===null?(e.face<0?-Math.PI+.4:-.4):K.yaw);if(rs&&!kn)R.yaw=e.yaw||0;
  if(kn){R.ox=K.gx;R.oz=K.gz;R.oy=K.gy;}else R.oy=GROUND-e.y;const yc=Math.cos(R.yaw),ys=Math.sin(R.yaw),p=R.p;p.set(K.jb);
  // Schwung: eigene Bewegung + Treffer. Welt → Figur-Koordinaten
  const lok=(x,z)=>[x*yc-z*ys,x*ys+z*yc],V=new Float32Array(45),dn=Math.max(1,K.jN||1)/60;if(kn&&K.ja&&K.jN<4)for(let i=0;i<45;i++)V[i]=kl37((p[i]-K.ja[i])/dn,-160,160)*.6;
  const [ex,ez]=lok((K.vx||0)*60,(K.vz||0)*60),dir=e.kdir||1;let dx=dir,dz=0;if(e.ri37){dx=e.ri37[0];dz=e.ri37[1];}else if(!rs){const w=(((e.id||0)*7919%13)/12-.5)*1.5+(Math.random()-.5)*.5;dx=dir*Math.cos(w);dz=Math.sin(w);}// nicht alle in einer Reihe: jeder kippt etwas anders in die Tiefe
  else if(rs){const l=Math.hypot(e.kb||0,e.kbz||0);if(l>.3){dx=(e.kb||0)/l;dz=(e.kbz||0)/l;}else{const a=Math.atan2((e.rz||0)-RS.hz,e.x-P.x);dx=Math.cos(a);dz=Math.sin(a);}}
  const hw=e.how,pw={fall:1,head:.85,rip:.9,half:1.05,burn:.12,gas:.10,dildo:.85,trip:.35,x32:.35}[hw],kraft=(pw===undefined?1:pw)*(e.type==='brute'?.62:1),kb=Math.min(9,Math.hypot(e.kb||0,rs?e.kbz||0:0)),[lx,lz]=lok(dx,dz),r=()=>Math.random()-.5;let hoch=0,weit=kraft*(95+kb*26);
  if(e.mvVy!==undefined&&e.mvVy<0){hoch=-e.mvVy*46;weit+=60;}if(rs&&(e.avy||0)>0)hoch=e.avy*46;if(hw==='blown'){weit=Math.abs(e.bvx||9)*34;hoch=-(e.bvy||-8)*46;}
  // Nicht jeder kippt gleich: nach hinten geworfen / sackt in sich zusammen / dreht sich weg / fällt nach vorn auf den Bauch
  const art=!rs&&hoch<60&&kraft>.5&&(hw===undefined||hw==='fall')?(R.art=e.art37!==undefined?e.art37:(rd37.n=((rd37.n||0)+1+(Math.random()<.4?1:0))%4)):0;let knick=0,spin=0;if(art===1){weit*=.30;knick=1;}else if(art===2){weit*=.62;spin=(Math.random()<.5?-1:1)*(5+Math.random()*3);}else if(art===3){weit*=-.22;knick=1.25;}
  const G=[.62,1.25,1.45,1.25,1.05,.9,1.25,1.05,.9,.5,.28,.10,.5,.28,.10],dreh=r()*170*kraft,tw=r();
  for(let i=0;i<15;i++){const g=hoch>60?.75+.35*G[i]:G[i],k=weit*g;V[i*3]+=ex*.8+lx*k+r()*22*kraft;V[i*3+1]+=hoch+(i<9?26:4)*kraft+r()*16*kraft;V[i*3+2]+=ez*.8+lz*k+r()*26*kraft;}
  for(const i of[3,4,5]){V[i*3]+=dreh*.8;V[i*3+2]+=tw*40;}for(const i of[6,7,8]){V[i*3]-=dreh*.8;V[i*3+2]+=tw*40;}
  if(knick){const s=r()*30;for(const i of[10,13])V[i*3]+=70*knick;V[1]-=70*knick;V[2]+=s;V[28]-=60*knick;V[37]-=60*knick;for(const i of[1,2,3,6])V[i*3]+=(art===3?74:22)*knick;V[5]+=s*2;V[8]+=s*2.4;}
  if(kraft>.2){const w=spin||r()*7*(rs?.6:1),ox=p[0],oz=p[2];for(let i=0;i<15;i++){const x=p[i*3]-ox,z=p[i*3+2]-oz;V[i*3]+=w*z;V[i*3+2]-=w*x;}}// Drall um die Hochachse
  if(hoch<60){for(const i of[10,13])V[i*3]+=70+40*Math.random();V[1]-=36;V[9*3+1]-=36;V[12*3+1]-=36;if(kraft<.2){V[3]+=34;V[6]+=46;}}
  const h=1/120;for(let i=0;i<45;i++)R.q[i]=p[i]-V[i]*h;
  // feste Längen und Grenzen
  const c=(a,b,l,lo,hi)=>R.C.push([a,b,l*(lo||1),l*(hi||1)]),L1=P0.thigh,L2=P0.shin,to=D.to,hy=(x1,y1,z1,x2,y2,z2)=>Math.hypot(x1-x2,y1-y2,z1-z2),sx=D.sx,sy=D.sy,sz=D.sz,hz=D.hz;
  c(0,1,to,.97,1.01);c(1,2,hy(0,0,0,.6,6.6,0));c(3,4,D.ua);c(4,5,D.fa);c(6,7,D.ua);c(7,8,D.fa);c(9,10,L1);c(10,11,L2);c(12,13,L1);c(13,14,L2);c(9,12,2*hz);c(0,9,hz);c(0,12,hz);c(3,6,2*sz);c(1,3,hy(0,to,0,sx,sy,sz),.96,1.06);c(1,6,hy(0,to,0,sx,sy,sz),.96,1.06);
  c(3,12,hy(sx,sy,sz,0,0,-hz),.86,1.05);c(6,9,hy(sx,sy,sz,0,0,-hz),.86,1.05);c(3,9,hy(sx,sy,sz,0,0,hz),.80,1.05);c(6,12,hy(sx,sy,sz,0,0,hz),.80,1.05);c(2,3,hy(.6,to+6.6,0,sx,sy,sz),.80,1.22);c(2,6,hy(.6,to+6.6,0,sx,sy,sz),.80,1.22);c(0,2,to+6.6,.88,1.02);
  R.C.push([3,5,.42*(D.ua+D.fa),1e3],[6,8,.42*(D.ua+D.fa),1e3],[9,11,.42*(L1+L2),1e3],[12,14,.42*(L1+L2),1e3],[1,10,.46*(to+L1),1e3],[1,13,.46*(to+L1),1e3],[11,14,5,1e3],[10,13,6,1e3],[5,0,8.5,1e3],[8,0,8.5,1e3],[4,0,9,1e3],[7,0,9,1e3],[5,2,7,1e3],[8,2,7,1e3]);
  return R;}
function rdSchritt37(R,h){const p=R.p,q=R.q,g=1150*h*h,r=R.r,yc=Math.cos(R.yaw),ys=Math.sin(R.yaw),li=R.t<.45?1:Math.max(.12,1-(R.t-.45)*1.6);let E0=0;
  for(let i=0;i<45;i+=3){E0+=p[i+1]*g;for(let k=0;k<3;k++){const v=(p[i+k]-q[i+k])*.9965;E0+=v*v*.5;q[i+k]=p[i+k];p[i+k]+=v;}p[i+1]-=g;}
  for(let it=0;it<7;it++){for(const c of R.C){const a=c[0]*3,b=c[1]*3;let x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];const d=Math.sqrt(x*x+y*y+z*z)||1e-4,l=d<c[2]?c[2]:d>c[3]?c[3]:d;if(l===d)continue;const k=.5*(d-l)/d*(c[3]>900?.6*li:1);x*=k;y*=k;z*=k;p[a]+=x;p[a+1]+=y;p[a+2]+=z;p[b]-=x;p[b+1]-=y;p[b+2]-=z;}
    // Knie nur nach vorn, Ellbogen nur nach hinten
    const ux=p[3]-p[0],uy=p[4]-p[1],uz=p[5]-p[2],rx=p[27]-p[36],ry=p[28]-p[37],rz=p[29]-p[38];let fx=uy*rz-uz*ry,fy=uz*rx-ux*rz,fz=ux*ry-uy*rx,fl=Math.hypot(fx,fy,fz)||1;fx/=fl;fy/=fl;fz/=fl;
    for(const a of[27,36]){const b=a+3,c=a+6,d=(p[b]-(p[a]+p[c])*.5)*fx+(p[b+1]-(p[a+1]+p[c+1])*.5)*fy+(p[b+2]-(p[a+2]+p[c+2])*.5)*fz;if(d<.8){const k=(.8-d)*.5*li;p[b]+=fx*k;p[b+1]+=fy*k;p[b+2]+=fz*k;for(const e of[a,c]){p[e]-=fx*k*.5;p[e+1]-=fy*k*.5;p[e+2]-=fz*k*.5;}}}
    const sx=p[9]-p[18],sy=p[10]-p[19],sz=p[11]-p[20];fx=uy*sz-uz*sy;fy=uz*sx-ux*sz;fz=ux*sy-uy*sx;fl=Math.hypot(fx,fy,fz)||1;fx/=fl;fy/=fl;fz/=fl;
    for(const a of[9,18]){const b=a+3,c=a+6,d=(p[b]-(p[a]+p[c])*.5)*fx+(p[b+1]-(p[a+1]+p[c+1])*.5)*fy+(p[b+2]-(p[a+2]+p[c+2])*.5)*fz;if(d>-.3){const k=(d+.3)*.4*li;p[b]-=fx*k;p[b+1]-=fy*k;p[b+2]-=fz*k;}}
    // Boden
    for(let i=0,n=0;i<45;i+=3,n++){const wx=R.ox+p[i]*yc+p[i+2]*ys,gy=(R.rs?0:GROUND-groundAt(wx))-R.oy+r[n];if(p[i+1]<gy){const t=gy-p[i+1];p[i+1]=gy;const f=it?.10:n<3||n===9||n===12?.34:.24;q[i]+=(p[i]-q[i])*f;q[i+2]+=(p[i+2]-q[i+2])*f;if(!it){const vy=p[i+1]-q[i+1];q[i+1]=p[i+1]-(vy<-.02?-vy*.10:Math.min(vy,t*.2));}}}}
  let Ek=0,Ep=0;for(let i=0;i<45;i+=3){Ep+=p[i+1]*g;for(let k=0;k<3;k++){const v=p[i+k]-q[i+k];Ek+=v*v*.5;}}
  if(Ek+Ep>E0){const s=Math.sqrt(Math.max(0,E0-Ep)/Math.max(1e-9,Ek)),f=Math.max(.3,Math.min(1,s));for(let i=0;i<45;i++)q[i]=p[i]-(p[i]-q[i])*f;}
  if(R.t>1.1){const f=Math.max(.90,1-(R.t-1.1)*.05);for(let i=0;i<45;i++)q[i]=p[i]-(p[i]-q[i])*f;}}
const _B37={X:T3?new T3.Vector3():null,Y:T3?new T3.Vector3():null,Z:T3?new T3.Vector3():null};
function rdHaltung37(o,K,R){const F=K.F,p=R.p,D=r35Dim(o),lg=D.leg,B=_B37,V=(i,v)=>v.set(p[i*3],p[i*3+1],p[i*3+2]),bas=(k)=>{B.Z.addScaledVector(B.Y,-B.Z.dot(B.Y)).normalize();B.X.crossVectors(B.Y,B.Z);_k.m.makeBasis(B.X,B.Y,B.Z);_k.q.setFromRotationMatrix(_k.m).toArray(F,k);};
  const H=V(0,_k.a);F[0]=H.x/lg;F[1]=(H.y-D.ank)/lg;F[2]=H.z/lg;V(1,B.Y).sub(H).normalize();const up=_k.b.copy(B.Y);
  V(9,B.Z).sub(V(12,_k.c));bas(3);B.Y.copy(up);V(3,B.Z).sub(V(6,_k.c));bas(7);for(let i=0;i<4;i++)F[55+i]=F[7+i];const zc=_k.O.copy(B.Z);
  V(2,B.Y).sub(V(1,_k.c)).normalize();B.Z.copy(zc);bas(11);
  for(const[f,k,h]of[[15,25,9],[18,28,12]]){V(h+2,_k.c);F[f]=_k.c.x/lg;F[f+1]=(_k.c.y-D.ank)/lg;F[f+2]=_k.c.z/lg;V(h+1,_k.A).multiplyScalar(2).sub(V(h,_k.U)).sub(_k.c);if(_k.A.lengthSq()<1e-3)_k.A.set(1,0,0);_k.A.normalize().toArray(F,k);}
  F[21]=F[23]=0;F[22]=F[24]=0;
  for(const[u,a,s]of[[31,3,1],[43,6,-1]]){V(a+1,_k.A).sub(V(a,_k.U)).normalize().toArray(F,u);V(a+2,_k.Z).sub(V(a+1,_k.U)).normalize().toArray(F,u+3);_k.Z.toArray(F,u+6);_k.U.copy(zc).multiplyScalar(-s);_k.U.addScaledVector(_k.Z,-_k.U.dot(_k.Z));if(_k.U.lengthSq()<.01)_k.U.set(0,-1,0);_k.U.normalize().toArray(F,u+9);}}
function tot37(o,K,e,dt,kopf){let R=K.rd;if(!R||R.e!==e){R=K.rd=rd37(o,K,e);R.e=e;abwurf37(o,K,e,R);}
  const b=o.bones,h2=b[2].scale.x,h15=b[15].scale.x;
  if(!R.b){R.ak=Math.min(R.ak+dt,.1);const h=1/120;let n=0;while(R.ak>=h&&n<12){rdSchritt37(R,h);R.ak-=h;R.t+=h;n++;}
    if(n){let v=0;for(let i=0;i<45;i++)v=Math.max(v,Math.abs(R.p[i]-R.q[i]));R.ruh=v*120<9?R.ruh+n*h:0;}
    if(!K.Fz)K.Fz=new Float32Array(59);rdHaltung37(o,K,R);m35Norm(K.F);const X=K.Xt||(K.Xt={g:.24});pose37(o,K.F,X);
    // Füße hängen locker am Unterschenkel, Zehen zeigen weg vom Schienbein
    for(const i of[5,8]){_k.r.setFromAxisAngle(_k.Q,-.30);b[i].quaternion.copy(b[i-1].quaternion).multiply(_k.r);const f=_k.a.set(8,0,0).applyQuaternion(b[i].quaternion).add(b[i].position),gy=-R.oy+1.2;if(f.y<gy){_k.r.setFromAxisAngle(_k.Q,-.30+Math.min(1.1,(gy-f.y)/8));b[i].quaternion.copy(b[i-1].quaternion).multiply(_k.r);}}
    schwung37(o,K,dt,R.yaw);
    if(R.ruh>.35||R.t>4.5){R.b=new Float32Array(b.length*7);for(let i=1;i<b.length;i++){b[i].position.toArray(R.b,i*7);b[i].quaternion.toArray(R.b,i*7+3);}}}
  else for(let i=1;i<b.length;i++){b[i].position.fromArray(R.b,i*7);b[i].quaternion.fromArray(R.b,i*7+3);}
  b[2].scale.setScalar(h2);b[15].scale.setScalar(h15);if(!kopf&&!o.st37)try{stumpf37(o);}catch(err){o.st37=1;}if(o.stump)o.stump.visible=!kopf;K.yaw=R.yaw;}
// Halsstumpf: zerfetzter Kragen, Fleisch, Wirbelknochen (statt eines glatten roten Zylinders)
function stumpf37(o){const F=new FigGeo(),r=rigRng(17),a0=o.stump;F.add(0,gEll(3.1,1.5,2.9,14,8),'#5c0810',{p:[0,.5,0],g:.9});for(let i=0;i<9;i++){const a=i/9*TAU+r()*.4,q=1.2+r()*1.2;F.add(0,gEll(.7+r()*.7,.5+r()*.6,.7+r()*.6,7,5),['#8a0f1a','#6a0a12','#a81c28','#47060c'][i%4],{p:[Math.cos(a)*q,1.5+r()*.6,Math.sin(a)*q],g:.9});}
  F.add(0,gCyl(.95,1.05,2.6,10),'#e6d8bc',{p:[-.5,1.9,0],r:[.12,0,.16]});F.add(0,gCyl(.42,.42,.2,8),'#4a0a10',{p:[-.72,3.2,.16],r:[.12,0,.16]});
  for(let i=0;i<13;i++){const a=i/13*TAU+r()*.2,l=.9+r()*1.9,b=.7+r()*.5,g=new T3.BufferGeometry(),c=Math.cos(a),n=Math.sin(a);g.setAttribute('position',new T3.Float32BufferAttribute([c*3.1-n*b,-.6,n*3+c*b,c*3.1+n*b,-.6,n*3-c*b,c*(3.4+r()*.7),l,n*(3.3+r()*.7)],3));g.setIndex([0,1,2]);g.computeVertexNormals();F.add(0,g,i%3?'#7a1018':'#b98468');}
  const m=new T3.Mesh(F.build(),toonMat({vc:true,side:T3.DoubleSide})),G=new T3.Group();m.frustumCulled=false;G.add(m);if(a0){G.position.copy(a0.position);if(a0.parent)a0.parent.add(G);a0.parent&&a0.parent.remove(a0);}else{G.position.set(.3,o.P.torso+1.2,0);o.bones[1].add(G);}o.stump=G;o.st37=1;}
// ---------- Waffen fallen aus der Hand (kleine Festkörper-Physik) ----------
function abwurf37(o,K,e,R){try{const L=o.items;for(const s of['gn','sh','bt','gr']){const it=L[s];if(!it||!K.sicht||!K.sicht[s])continue;if(s==='gr'&&e.st==='throw')continue;const k=s==='gn'?'cop':s==='sh'?(e.turm37?'turm37':'shield'):s==='bt'?'baton':'gren';let Q=B37.falt.find(q=>q.k===k&&q.t<=0);if(!Q){if(B37.falt.length>=16){Q=B37.falt.reduce((a,b)=>a.t<b.t?a:b);if(Q.k!==k){G3.scene.remove(Q.m);Q.m=weapInst(k);Q.k=k;G3.scene.add(Q.m);}}else{const m=weapInst(k);if(!m)continue;Q={k,m,t:0,p:new T3.Vector3(),v:new T3.Vector3(),w:new T3.Vector3()};G3.scene.add(m);B37.falt.push(Q);}}
    const m=K.sicht[s];Q.p.copy(m.p);Q.m.quaternion.copy(m.q);const d=e.kdir||1;Q.v.set((K.vx||0)*40+d*(60+Math.random()*90),90+Math.random()*110,(K.vz||0)*40+(Math.random()-.5)*110);if(s==='sh'){Q.v.x*=.55;Q.v.y*=.6;}Q.w.set((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*16);Q.t=300;Q.rs=!!e.rs;Q.ruh=0;Q.h=s==='sh'?1.4:s==='gr'?2:1.2;Q.m.visible=true;Q.m.scale.setScalar(e.gr37||1);if(s==='sh'&&Q.m.material&&Q.m.material.color)Q.m.material.color.set('#5a6272');}K.sicht=null;}catch(err){if(!K37.err++)console.warn('Abwurf',err);}}
const _f37q=T3?new T3.Quaternion():null,_f37a=T3?new T3.Vector3():null;
function fallen37(){const n=B37.falt;if(!n.length)return;const tt=T+(hitstop>0?0:G3.sub||0);let df=B37.t===undefined?0:tt-B37.t;B37.t=tt;if(df<0||df>40)df=0;const dt=Math.min(df,8)/60,weg=state!=='PLAY';
  for(const Q of n){if(Q.t<=0||weg){Q.m.visible=false;Q.t=weg?0:Q.t;continue;}Q.t-=df;Q.m.visible=Q.t>0;if(!Q.ruh){Q.v.y-=1000*dt;Q.p.addScaledVector(Q.v,dt);const w=Q.w.length();if(w>.01){_f37q.setFromAxisAngle(_f37a.copy(Q.w).multiplyScalar(1/w),w*dt);Q.m.quaternion.premultiply(_f37q);}
      const g=(Q.rs?0:GROUND-groundAt(Q.p.x))+Q.h;if(Q.p.y<g){Q.p.y=g;if(Q.v.y<-70){Q.v.y*=-.32;Q.v.x*=.55;Q.v.z*=.55;Q.w.multiplyScalar(.5);if(!Q.kl&&typeof SFX!=='undefined'&&SFX.clank&&Q.k!=='gren'){Q.kl=1;}}else{Q.v.set(0,0,0);Q.ruh=1;}}}
    else{// flach auf den Boden legen: dünne Achse nach oben
      _f37a.set(Q.k==='shield'?1:0,Q.k==='gren'?1:0,Q.k==='shield'||Q.k==='gren'?0:1);const ax=_f37a.applyQuaternion(Q.m.quaternion);if(ax.y<0)ax.multiplyScalar(-1);_f37q.setFromUnitVectors(ax,_k.Y);_k.s.set(0,0,0,1).slerp(_f37q,Math.min(1,df*.22));Q.m.quaternion.premultiply(_k.s);}
    Q.m.position.copy(Q.p);if(Q.t<50)Q.m.position.y-=(50-Q.t)*.08;}}
{const _u=g3UpdEnts;g3UpdEnts=function(){_u.apply(this,arguments);try{fallen37();}catch(e){}};}
// ---------- Einhängen ----------
{const _pl=fig3Place;fig3Place=function(o,x,y,z,face,sc,rot){_pl.apply(this,arguments);const K=o&&o.k37,r=o&&o.grp.rotation;if(!r)return;if(!K||!K.on||!K.bul||K.f!==G3.frame){if(r.order!=='XYZ')r.order='XYZ';return;}const C=K37.ctx,e=C&&C.e;if(!e||K.ent!==e)return;if(e.gr37)o.grp.scale.setScalar(e.gr37);
  if(K.rd){r.order='XYZ';o.grp.position.set(K.rd.ox,K.rd.oy,K.rd.oz);r.set(0,K.rd.yaw,0);return;}
  if(e.rs){r.order='XYZ';return;}r.order='ZYX';o.grp.position.z=z37(e);if(K.eig)o.grp.position.set(e.x,GROUND-e.y,z37(e));r.set(0,K.yaw,K.eig?0:(rot||0));};}
{const _ge=g3Enemy;g3Enemy=function(e){if(!e||!K37.an||!B37.typ[e.type])return _ge.apply(this,arguments);const c0=K37.ctx;K37.ctx={k:'bulle',e,f:e.type==='reiter'&&typeof reiter20==='function'?reiter20:bulle37};const d0=e.dT;let r,sink=0;
  // Leichen blinken nicht mehr weg, sondern versinken
  if(e.dead&&e.dT>199){sink=e.dT-199;e.dT=199;}
  try{r=_ge.apply(this,arguments);}finally{K37.ctx=c0;e.dT=d0;}
  const o=g3E.map.get(e),K=o&&o.k37;if(!o||o.used!==G3.frame||!K||!K.on||!K.bul)return r;const g=o.grp;
  if(K.rd){g.rotation.order='XYZ';g.position.set(K.rd.ox,K.rd.oy-sink*.30,K.rd.oz);g.rotation.set(0,K.rd.yaw,0);fig3HideItems(o);}
  else if(K.eig){if(e.rs){g.position.y=GROUND-e.y;g.rotation.set(0,e.yaw||0,e.aRot?dmcNormA(e.aRot):0);}}
  if(!e.dead){const kind=e.type;if(kind==='shield'&&K.src!=='alt'&&!(o.items.bt&&o.items.bt.visible))fig3Item(o,'bt','baton','hdF',0);if(kind==='gren'&&e.st==='throw'&&e.stT>18&&K.src==='wurf')fig3Item(o,'gr','gren','hdF',0);
    // sichtbare Waffen merken (fallen beim Tod aus der Hand)
    if(T!==K.sT){K.sT=T;K.sicht=null;for(const s of['gn','sh','bt','gr']){const it=o.items[s];if(it&&it.visible){if(!K.sicht){K.sicht={};g.updateMatrixWorld(true);}const M=(K.sm||(K.sm={}))[s]||(K.sm[s]={p:new T3.Vector3(),q:new T3.Quaternion()});it.getWorldPosition(M.p);it.getWorldQuaternion(M.q);K.sicht[s]=M;}}}}
  // Treffer: kurzes Aufleuchten statt weißer Schablone · Anlauf: roter Schimmer statt roter Schablone
  if(e.flash>0)fig3Flash(o,Math.min(.42,.12*e.flash),[1,.93,.86]);else if(e.st==='tell'&&!e.dead){const k=.5+.5*Math.sin(T*.42),u=o.mat.userData.u;fig3Tint(o,0);fig3Flash(o,0);if(u.uRimB)u.uRimB.value=.8;if(u.uRcH)u.uRcH.value.set(1,.10,.14,.9);if(u.uWa){u.uWa.value=.45+.55*k;K.wa=1;}}
  if(K.wa&&!(e.st==='tell'&&!e.dead&&!(e.flash>0))){K.wa=0;if(o.mat.userData.u.uWa)o.mat.userData.u.uWa.value=0;}
  return r;};}
// ---------- Helden: Treffer als kurzes Aufleuchten, Unverwundbarkeit als weicher Schimmer statt Blinken ----------
{const _gp=g3Player;g3Player=function(){const i0=P.inv,bl=i0>0&&P.hurtT<=0;if(bl)P.inv=Math.floor(i0/6)*6+3;let r;try{r=_gp.apply(this,arguments);}finally{P.inv=i0;}
  const o=g3E.map.get(P);if(!o||!o.mat)return r;const u=o.mat.userData.u;if(P.flash>0)fig3Flash(o,Math.min(.40,.11*P.flash),[1,.42,.34]);
  // unverwundbar: nur eine schmale helle Kante pulsiert, Haut und Kleidung behalten ihre Farben (vorher wurde die ganze Figur weiß)
  if(u.uWa){const k=.5+.5*Math.sin(T*.30);if(bl)u.uWa.value=-(.28+.62*k)*Math.min(1,i0/20);else if(u.uWa.value<0)u.uWa.value=0;}
  return r;};}
// Farbsäume nur noch angedeutet (Bass-Drop, Zeitlupe); bei Lachgas und Trip bleiben sie sichtbar
{const _ps=g3PostState;g3PostState=function(){_ps.apply(this,arguments);const f=G3.fx;f.chrom=Math.min(f.chrom,P.gasT>0||P.tripT>0?.45:.10);if(DROP.on)f.sat=Math.min(f.sat,1.24);};}
