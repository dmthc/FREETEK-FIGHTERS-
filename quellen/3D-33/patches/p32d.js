// ================= Stand 3D-32 · Teil D: HÄRTERE MUSIK AM EIGENEN SOUNDSYSTEM =================
// Am eigenen Rig läuft in jedem Land nur noch Hardcore ab 200 BPM: Early Terror (PL 220, FR 230), Terror (DE 250, CZ 260), Speedcore (NL 280, IT 320).
// Die fremden Soundsysteme behalten ihre Freetekno-Tracks. Die Takt-Uhr des Spiels (AU.bpm) läuft mit halbem Tempo, die Kick liegt auf jeder
// Achtel der Uhr; u = 0…31 zählt die echten Sechzehntel eines Uhr-Takts (= zwei echte Takte). Alle Klänge sind selbst berechnet, keine fremden Samples.
const hcT=TAU;
function hcSat(x){return x/Math.sqrt(1+x*x);}
// Kick: Tonhöhen-Sturz, drei Verzerrer-Stufen mit Filtern dazwischen, Knack, fallender Schwanz, sauberer Tiefbass dazu
function gKickX(sr,o){const OS=4,R=sr*OS,n=Math.floor(o.dur*R),x=new Float32Array(n),nz=mRng(o.seed||3),H1=new MSVF(R),P1=new MSVF(R),P2=new MSVF(R),L1=new MSVF(R),H2=new MSVF(R);
  H1.set(28,.7);P1.set(o.m1,o.q1||1.1);P2.set(o.m2||420,.9);L1.set(o.lp,.7);H2.set(o.hp||34,.7);
  let ph=0,e1=1,e2=1,ea=1,en=1;const d1=Math.exp(-1/(o.pd*R)),d2=Math.exp(-1/(.0022*R)),da=Math.exp(-1/(o.dec*R)),dn=Math.exp(-1/((o.nt||.01)*R)),rel=o.rel||.018,t1=o.dur-rel,rs=Math.floor(.0008*R);
  for(let i=0;i<n;i++){const t=i/R,f=o.f1*(1-(o.fall||0)*t/o.dur)+(o.f0-o.f1)*e1+(o.fx||900)*e2;e1*=d1;e2*=d2;ph+=f/R;if(ph>=1)ph-=1;
    let s=Math.sin(hcT*ph);if(t>=o.hold){s*=ea;ea*=da;}
    let v=s+nz()*(o.nz||0)*en;en*=dn;
    v=Math.tanh(v*o.d1+.14*o.d1*.2);H1.run(v);v=H1.hp;P1.run(v);v+=P1.bp*o.g1;v=hcSat(v*o.d2);P2.run(v);v-=P2.bp*o.g2;v=hcSat(v*o.d3);
    v=L1.run(v);H2.run(v);v=H2.hp+(o.sub||0)*s;if(i<rs)v*=i/rs;if(t>t1)v*=Math.max(0,1-(t-t1)/rel);x[i]=v;}
  return mPeak(mDecim(x,OS),.95);}
const KICKX={
  et:{f0:330,f1:52,pd:.036,fx:560,hold:.16,dec:.09,d1:8,d2:3,d3:1.7,m1:1500,g1:1.5,m2:360,g2:.3,lp:6400,nz:.5,nt:.008,fall:.2,sub:.4,dur:.262},      // Early Terror: überfahrene 909 mit langem, fallendem Ton
  ft:{f0:480,f1:55,pd:.02,fx:800,hold:.15,dec:.08,d1:10,d2:3.4,d3:2,m1:1900,g1:1.5,m2:380,g2:.32,lp:7000,nz:.6,nt:.008,fall:.04,sub:.35,dur:.25},     // Early Terror (tonal, folgt dem Grundton)
  te:{f0:640,f1:57,pd:.017,fx:1200,hold:.13,dec:.07,d1:13,d2:4.2,d3:2.4,m1:2600,g1:1.9,m2:440,g2:.4,lp:8800,nz:.9,nt:.007,fall:.28,sub:.3,dur:.23},   // Terror: Peitsche vorne, Säge hinten
  tz:{f0:560,f1:55,pd:.015,fx:1000,hold:.1,dec:.05,d1:12,d2:4,d3:2.2,m1:2200,g1:1.6,m2:420,g2:.38,lp:8000,nz:.8,nt:.007,fall:.18,sub:.34,dur:.2},      // Terror, etwas trockener (Platz für die 303)
  sp:{f0:520,f1:60,pd:.014,fx:1100,hold:.09,dec:.05,d1:14,d2:4.4,d3:2.4,m1:2400,g1:1.8,m2:460,g2:.4,lp:9000,nz:.9,nt:.006,fall:.24,sub:.3,dur:.195},  // Speedcore 280
  sx:{f0:700,f1:63,pd:.011,fx:1500,hold:.075,dec:.04,d1:16,d2:5,d3:2.8,m1:3000,g1:2,m2:480,g2:.42,lp:10000,nz:1,nt:.006,fall:.26,sub:.28,dur:.168}};// Speedcore 320
// Kick-Wirbel: n Schläge in „len“ Sekunden, Tonhöhe gleitet von p0 nach p1
function gRollX(sr,id,n,len,p0,p1){const K=KICKX[id],g=len/n,b=gKickX(sr,Object.assign({},K,{hold:Math.min(K.hold,g*.5),dec:Math.min(K.dec,g*.4),dur:Math.min(K.dur,Math.max(.05,g*1.6))})),N=Math.floor((len+.02)*sr),x=new Float32Array(N);
  for(let k=0;k<n;k++){const r=p0*Math.pow(p1/p0,k/Math.max(1,n-1)),s0=Math.floor(k*g*sr),L=Math.floor(Math.min((b.length-2)/r,g*sr*.97)),v=.78+.22*(k+1)/n,F=Math.floor(.003*sr);
    for(let i=0;i<L&&s0+i<N;i++){const q=i*r,j=q|0;let a=b[j]+(b[j+1]-b[j])*(q-j);if(i>L-F)a*=(L-i)/F;x[s0+i]+=a*v;}}
  return mPeak(x,.95);}
// Breakbeat: ein echter Takt aus selbst berechneten Trommeln, durch einen groben Sampler gezogen (Abtastrate runter, Bits weg, übersteuert)
const BRK32={ // k Bassdrum · s Snare · g leise Snare · h Hat · o offene Hat (16 Sechzehntel)
  a:{k:'x.x.......x..x..',s:'....x..5.4..x..6',h:'x.x.x.x.x.x.x...',o:'..............7.'},
  b:{k:'x..x..x...x.....',s:'..4.x..x.x4.x.x5',h:'x.x.x...x.x.x.x.',o:'......7.........'},
  c:{k:'x.....x.x.x.....',s:'.5x.x..5.x..xxxx',h:'x.x.x.x.x.x.....',o:''}};
function gBreakX(sr,id,bpm){const B=BRK32[id],g=60/bpm/4,N=Math.floor(g*16*sr),x=new Float32Array(N+Math.floor(.1*sr)),nz=mRng(41+id.charCodeAt(0)),bd=[],sd=[],hh=[],oh=[];
  {const n=Math.floor(.16*sr);let p=0;for(let i=0;i<n;i++){const t=i/sr,f=56+120*Math.exp(-t/.016);p+=f/sr;bd.push(Math.tanh(2.2*Math.sin(hcT*p)*Math.exp(-t/.05))+(i<.003*sr?nz()*.6:0));}}
  {const n=Math.floor(.2*sr),b1=new MSVF(sr),b2=new MSVF(sr);b1.set(2300,.6);b2.set(5200,.7);let p1=0,p2=0,p3=0;for(let i=0;i<n;i++){const t=i/sr,k=1+.25*Math.exp(-t/.006);p1+=192*k/sr;p2+=289*k/sr;p3+=341*k/sr;const w=nz();b1.run(w);b2.run(w);
      sd.push(Math.tanh(1.7*((Math.sin(hcT*p1)*.8+Math.sin(hcT*p2)*.4+Math.sin(hcT*p3)*.3)*Math.exp(-t/.045)+b1.bp*1.5*Math.exp(-t/.055)+b2.hp*.7*Math.exp(-t/.03))));}}
  for(const[a,d,n]of[[hh,.016,.06],[oh,.06,.16]]){const h=new MSVF(sr);h.set(7600,.8);for(let i=0;i<n*sr;i++){h.run(nz());a.push(h.hp*Math.exp(-i/sr/d));}}
  const add=(s,q,v)=>{const s0=Math.floor(q*sr);for(let i=0;i<s.length&&s0+i<x.length;i++)x[s0+i]+=s[i]*v;},on=(p,i)=>{const c=(p||'').charCodeAt(i)||46;return c===46?0:c===120?1:(c-48)/9;};
  for(let i=0;i<16;i++){const q=i*g+(i%2?g*.05:0);let v;if(v=on(B.k,i))add(bd,q,v*.95);if(v=on(B.s,i))add(sd,q,v);if(v=on(B.h,i))add(hh,q,v*.5);if(v=on(B.o,i))add(oh,q,v*.5);}
  const L=new MSVF(sr),H=new MSVF(sr),y=new Float32Array(N),dl=Math.floor(.011*sr);L.set(7800,.7);H.set(95,.7);let hold=0,c=0;const st=sr/15000;for(let i=0;i<N;i++){c++;if(c>=st){c-=st;hold=Math.round(hcSat((x[i]+(i>dl?x[i-dl]*.22:0))*2.2)*220)/220;}const v=L.run(hold);H.run(v);y[i]=H.hp;}
  return mPeak(mFade(y,Math.floor(.004*sr)),.9);}
// Mentasm-Hoover: verstimmte Pulse mit wandernder Breite, Oktave tiefer dazu, Tonhöhe gleitet hinein, verzerrt (stereo)
function gMent(sr,n,len,from){const N=Math.floor((len+.05)*sr),L=new Float32Array(N),R=new Float32Array(N),V=[-29,-13,-4,6,15,31],f0=mf(n),A=[new MSVF(sr),new MSVF(sr)],H=[new MSVF(sr),new MSVF(sr)],P=[new MSVF(sr),new MSVF(sr)],ph=V.map((v,j)=>j*.217%1),det=V.map(v=>f0*Math.pow(2,v/1200));let sb=0;
  for(const c of[0,1]){A[c].set(5200,.7);H[c].set(170,.7);P[c].set(1900,1);}
  for(let i=0;i<N;i++){const t=i/sr,b=(from||-5)*Math.exp(-t/.028)-(t>len-.05?1.6*Math.min(1,(t-len+.05)/.09):0),fb=Math.pow(2,b/12),w=.5+.34*Math.sin(hcT*(t*4.7+.1));let l=0,r=0;
    for(let j=0;j<6;j++){const dt=det[j]*fb/sr;ph[j]+=dt;if(ph[j]>=1)ph[j]-=1;let q=ph[j]+w;if(q>=1)q-=1;const s=mSaw(ph[j],dt)-.8*mSaw(q,dt),pr=j/5;l+=s*(1-pr);r+=s*pr;}
    sb+=f0*fb*.5/sr;if(sb>=1)sb-=1;const u=sb<.5?.55:-.55,a=Math.min(1,t/.004)*(t>len?Math.max(0,1-(t-len)/.05):1);
    [l,r]=[l,r].map((s,c)=>{let v=Math.tanh((s*.42+u)*2.4);P[c].run(v);v=Math.tanh((v+P[c].bp*.8)*1.5);v=A[c].run(v);H[c].run(v);return H[c].hp*a;});L[i]=l;R[i]=r;}
  return mPeak2(L,R,.9);}
// Sync-Lead (Terror): hart synchronisierter Sägezahn mit Filter- und Tonhöhen-Sturz, zweistufig verzerrt
function gSyncX(sr,n,len,bend){const OS=3,R=sr*OS,N=Math.floor((len+.02)*R),x=new Float32Array(N),f0=mf(n),P=new MSVF(R),L=new MSVF(R),H=new MSVF(R);let p=0,q=0,d=0;H.set(260,.7);
  for(let i=0;i<N;i++){const t=i/R,k=t/len,b=bend*(1-Math.exp(-t/(len*.5)))+.35*Math.sin(hcT*7.3*t)*Math.min(1,k*2),f=f0*Math.pow(2,b/12),ra=1.35+2.9*Math.exp(-t/(len*.42));
    p+=f/R;d+=f*1.006/R;if(d>=1)d-=1;if(p>=1){p-=1;q=0;}q+=f*ra/R;q-=Math.floor(q);let v=Math.tanh((1-2*q+.5*(1-2*d))*2.6);if((i&7)===0){P.set(900+3600*Math.exp(-t/(len*.5)),1.6);L.set(7600,.7);}P.run(v);v=hcSat((v*.6+P.bp*1.7)*2.2);v=L.run(v);H.run(v);
    x[i]=H.hp*Math.min(1,t/.0015)*(t>len?Math.max(0,1-(t-len)/.02):1-.35*k);}
  return mPeak(mDecim(x,OS),.9);}
// Verzerrte Gitarre: Saitenmodell (Grundton, Quinte, Oktave), Verstärker, Box; zwei Aufnahmen links/rechts. mute = abgedämpft
function gGuitX(sr,n,len,mute){const OS=2,R=sr*OS,N=Math.floor((len+.03)*R),out=[];
  for(const take of[0,1]){const x=new Float32Array(N),nz=mRng(97+take*31+n);
    for(const[st,g]of[[0,1],[7,.8],[12,.55]]){const f=mf(n+st)*(1+(take?.0017:-.0015)),D=R/f,B=Math.ceil(D)+2,b=new Float32Array(B);let lp=0,w=0,pv=0;for(let i=0;i<B;i++){lp+=(nz()-lp)*(mute?.35:.6);b[i]=lp;}
      const a=mute?.5:.24,fb=mute?.955:.9975;for(let i=0;i<N;i++){let rd=w-D;while(rd<0)rd+=B;const j=rd|0,fr=rd-j,y=b[j]+(b[(j+1)%B]-b[j])*fr,z=(y*(1-a)+pv*a)*fb;pv=y;b[w]=z;w++;if(w>=B)w=0;x[i]+=y*g;}}
    const H=new MSVF(R),P=new MSVF(R),L1=new MSVF(R),L2=new MSVF(R),H2=new MSVF(R);H.set(130,.7);P.set(2300,1);L1.set(4300,.8);L2.set(5200,.7);H2.set(92,.8);
    for(let i=0;i<N;i++){const t=i/R;H.run(x[i]);let v=Math.tanh(H.hp*26);v=Math.tanh((v+.08)*2.2);P.run(v);v=v*.75+P.bp*.8;v=L2.run(L1.run(v));H2.run(v);x[i]=H2.hp*(t>len?Math.max(0,1-(t-len)/.03):1);}
    out.push(mDecim(x,OS));}
  return mPeak2(out[0],out[1],.9);}
// Schrei: raue Stimme aus Sägezahn und Rauschen durch wandernde Formanten, verzerrt
function gScreamX(sr,len,sd){const N=Math.floor((len+.06)*sr),out=[];for(const c of[0,1]){const x=new Float32Array(N),nz=mRng(sd*13+c*7+3),F=[[820,7,1],[1280,8,.8],[2700,9,.7],[3700,8,.45]].map(m=>{const s=new MSVF(sr);s.set(m[0]*(c?1.03:.98),m[1]*.55);return[s,m[2]];}),H=new MSVF(sr);H.set(320,.7);let p=0,p2=0,j=0,jt=0;
    for(let i=0;i<N;i++){const t=i/sr,u=Math.min(1,t/len);if(i>=jt){j=nz();jt=i+(sr*(.0035+.003*Math.abs(nz())))|0;}const f=(sd%2?430:355)*(1+.4*Math.sin(Math.PI*Math.min(1,u*1.25)))*(1+j*.07)*(c?1.012:.99);p+=f/sr;if(p>=1)p-=1;p2+=f*.5/sr;
      const s=(2*p-1)*(.62+.38*Math.sin(hcT*p2))+nz()*.85;let v=0;for(const[q,g]of F){q.run(s);v+=q.bp*g;}v=Math.tanh(v*3.2);H.run(v);x[i]=H.hp*Math.min(1,t/.02)*(t>len?Math.max(0,1-(t-len)/.06):1-.3*u);}
    out.push(x);}return mPeak2(out[0],out[1],.9);}
// Meute ruft „HEY!“: sechs Stimmen, Hauch davor, Vokal gleitet von E nach I
function gHeyX(sr){const len=.21,N=Math.floor((len+.09)*sr),L=new Float32Array(N),R=new Float32Array(N),nz=mRng(77);
  for(let k=0;k<6;k++){const f0=128+k*21+nz()*7,o=Math.floor((.004+.016*Math.abs(nz()))*sr),pr=k/5,F=[new MSVF(sr),new MSVF(sr),new MSVF(sr)];let p=k*.17;
    for(let i=0;i<N-o;i++){const t=i/sr,g=Math.min(1,Math.max(0,(t-.03)/.13));if((i&15)===0){F[0].set(590-230*g,4);F[1].set(1780+440*g,6);F[2].set(2650+300*g,6);}const f=f0*(1.18-.36*Math.min(1,t/len));p+=f/sr;if(p>=1)p-=1;
      const s=t<.026?nz()*.7:(2*p-1)*.9+nz()*.22;F[0].run(s);F[1].run(s);F[2].run(s);const v=(F[0].bp+F[1].bp*.75+F[2].bp*.45)*Math.min(1,t/.01)*(t>len?Math.max(0,1-(t-len)/.09):1);L[i+o]+=v*(1-pr*.7);R[i+o]+=v*(.3+pr*.7);}}
  for(let i=0;i<N;i++){L[i]=Math.tanh(L[i]*1.5);R[i]=Math.tanh(R[i]*1.5);}return mPeak2(L,R,.9);}
// Grusel-Glocke für die Breaks: FM mit schiefem Verhältnis
function gBellX(sr,n){const N=Math.floor(1.3*sr),L=new Float32Array(N),R=new Float32Array(N),f=mf(n);let a=0,b=0,c=0,d=0;for(let i=0;i<N;i++){const t=i/sr;b+=f*3.52/sr;d+=f*1.41/sr;const m=Math.sin(hcT*b)*2.6*Math.exp(-t/.22)+Math.sin(hcT*d)*.9*Math.exp(-t/.5);a+=f/sr;c+=f*1.004/sr;const e=Math.exp(-t/.42)*Math.min(1,t/.002);L[i]=Math.sin(hcT*a+m)*e;R[i]=Math.sin(hcT*c+m*.93)*e;}
  mFade(L,900);mFade(R,900);return mPeak2(L,R,.9);}
// Sirene für den Drop
function gSirenX(sr,len){const N=Math.floor((len+.08)*sr),x=new Float32Array(N),B=new MSVF(sr);let p=0;for(let i=0;i<N;i++){const t=i/sr,tr=Math.abs(((t/len*3)%1)*2-1),f=560*Math.pow(2,1.35*(1-tr));p+=f/sr;if(p>=1)p-=1;let v=Math.tanh((2*p-1+(p<.5?.5:-.5))*2.4);B.set(f*2.2,1.3);B.run(v);x[i]=Math.tanh(B.bp*2.4)*Math.min(1,t/.02)*(t>len?Math.max(0,1-(t-len)/.08):1);}return mPeak(x,.9);}
// 303 durch den Verzerrer (Acid-Terror): ein echter Takt am Stück, cut = Filter-Grundstellung
const AC32={n:[38,38,50,38,41,38,39,50,38,45,38,50,44,43,41,39],a:[1,0,0,1,0,0,1,0,1,0,1,0,0,1,0,1],s:[0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0],
  n2:[38,50,38,38,51,50,38,41,38,38,53,50,38,44,43,41],a2:[1,1,0,0,1,0,0,1,0,1,1,0,0,1,0,0],s2:[0,1,0,0,1,0,0,0,1,0,1,0,0,1,0,1]};
function gAcidX(sr,ph,bpm,cut){const OS=2,R=sr*OS,g=60/bpm/4,N=Math.floor(g*16*R),x=new Float32Array(N),n=ph==='2'?AC32.n2:AC32.n,ac=ph==='2'?AC32.a2:AC32.a,sl=ph==='2'?AC32.s2:AC32.s,F1=new MSVF(R),F2=new MSVF(R),P=new MSVF(R),L=new MSVF(R),H=new MSVF(R);P.set(1700,.9);L.set(8200,.7);H.set(120,.7);
  let p=0,f=mf(n[0]),e=1,am=0;const kf=1-Math.exp(-1/(.012*R)),ka=1-Math.exp(-1/(.0018*R));
  for(let i=0;i<N;i++){const t=i/R,k=Math.min(15,(t/g)|0),u=t-k*g,A=ac[k],S=sl[k],nx=mf(n[k]);if(S)f+=(nx-f)*kf;else f=nx;if(u<1/R&&!S)e=1;e*=Math.exp(-1/((A?.05:.1)*R));
    const on=(u<g*.6||sl[(k+1)&15])?(A?1:.72):0;am+=(on-am)*ka;p+=f/R;if(p>=1)p-=1;const c=Math.min(9000,cut*(1+(A?4.6:2.2)*e));if((i&3)===0){F1.set(c,5.5);F2.set(c*1.25,1.1);}
    let v=F2.run(F1.run(mSaw(p,f/R)))*am;v=Math.tanh(v*3.4);P.run(v);v=hcSat((v+P.bp*1.1)*2.6);v=L.run(v);H.run(v);x[i]=H.hp;}
  return mPeak(mFade(mDecim(x,OS),Math.floor(.003*sr)),.9);}
Object.assign(SGEN,{kx:(sr,p)=>gKickX(sr,p[2]?Object.assign({},KICKX[p[1]],{f1:mf(+p[2])}):KICKX[p[1]]),kr:(sr,p)=>gRollX(sr,p[1],+p[2],+p[3],+p[4],+p[5]),brk:(sr,p)=>gBreakX(sr,p[1],+p[2]),hx:(sr,p)=>gMent(sr,+p[1],+p[2],+p[3]||-5),sy:(sr,p)=>gSyncX(sr,+p[1],+p[2],+p[3]||0),
  gt:(sr,p)=>gGuitX(sr,+p[1],+p[2],p[3]==='1'),vx:(sr,p)=>gScreamX(sr,+p[2],+p[1]),hey:sr=>gHeyX(sr),bl:(sr,p)=>gBellX(sr,+p[1]),si:(sr,p)=>gSirenX(sr,+p[1]),ax:(sr,p)=>gAcidX(sr,p[1],+p[2],+p[3])});
Object.assign(MCH,{brk:[.42,'d',.04],gt:[.29,'s',.05],vx:[.16,'s',.25,.16],hey:[.2,'d',.16],sy:[.34,'s',.08,.14],bell:[.28,'s',.4,.32],ax:[.33,'s',.06,.1]});
// ---------- Tracks ----------
// kick32: Muster aus 32 Zeichen je Uhr-Takt: x Kick · r Wirbel (1 echter Schlag) · . Pause
function hcKick(T,t,u,pat,g){const c=pat[u];if(c==='x')pKick(t,T.K,T,g);else if(c==='r')pKick(t,T.RO,T,g);else if(c==='q')pKick(t,T.RO2||T.RO,T,g);}
const HC_K={a:'x...x...x...x...x...x...x...x...',b:'x...x...x...x...x...x...x...r...',c:'x...x...x...x.x.x...x...x.x.r...',d:'x...x...x...r...x...x.x.x...q...',f:'x...x...r...x...x...r...x.x.q...',g:'x.x.x.x.x.x.r...x.x.x.x.r...q...',s:'x...............x...x...r...q...'};
// welches Muster läuft in diesem Takt?
function hcPat(X,bar){const S=X.sec,q=bar&3;return S==='F'?HC_K.g:S==='D'?(X.c===0?HC_K.d:HC_K.f):S==='B'?(q===3?HC_K.c:q===1?HC_K.b:HC_K.a):q===3?HC_K.b:HC_K.a;}
// Grundgerüst: Kick, Hats, Snares; jeder Track hängt seine eigenen Stimmen dran (T.v)
function hcPlay(T,t,st,bar,I,X){const hs=X.sd*.5,S=X.sec,P=hcPat(X,bar),cut=X.build&&st>=12;
  for(let h=0;h<2;h++){const tt=t+h*hs,u=st*2+h,q=u&3;
    if(S==='K'){if(X.c===7&&u>=24&&u%2===0)pS(tt,'snr:r','snr',.25+(u-24)*.07,1+(u-24)*.04);}else if(!cut)hcKick(T,tt,u,P,I<.5?.86:1);
    if(S!=='K'&&!cut){if(I>=.5&&q===2)pS(tt,'m:oh','oh',S==='A'?.7:.95);if(I>=1&&(u&1)===0&&q===0)pS(tt,'m:ch','hat',.35);if(I>=1&&q===3&&(S==='B'||S==='D'))pS(tt,'m:tick','hat',.5);}
    T.v(tt,u,bar,I,X,S,cut);}}
const HC_BASE=['m:oh','m:ch','m:tick','snr:r','snr:h','clap','crash','rev','imp','hey'];
function hcRo(T){const b=60/(T.bpm*2);T.RO='kr:'+T.kid+':4:'+b.toFixed(3)+':1:1.45';T.RO2='kr:'+T.kid+':8:'+b.toFixed(3)+':1.7:.9';return T;}
// Noten eines Riffs [Sechzehntel, Ton, Länge, …]
function hcRiff(R,u,fn){for(const q of R)if(q[0]===u)fn(q);}
// --- Polen: EARLY TERROR, 220 BPM – überfahrene 909, Mentasm-Hoover, Breakbeat, die Meute brüllt (f-Moll) ---
TRACKS.PLH=hcRo({trim:1,bpm:110,form:'play',duck:.3,drel:.05,K:'kx:et',kid:'et',mix:{hv:.43,stab:.4},
  HV:[[[0,65,6],[6,65,2],[8,68,6],[14,67,2],[16,65,6],[22,63,2],[24,60,8]],[[0,65,6],[6,65,2],[8,72,6],[14,70,2],[16,68,7],[24,67,8]],[[0,65,6],[6,65,2],[8,68,6],[14,67,2],[16,65,6],[22,68,2],[24,72,8]],[[0,73,8],[8,72,6],[14,70,2],[16,68,6],[22,67,2],[24,65,8]]],
  L(n){return (n*60/220/4*.94).toFixed(3);},
  keys(){const T=this,ks=['kx:et',T.RO,T.RO2,'brk:a:220','brk:b:220','stab:65,68,72','stab:61,65,68','vx:1:.6','bl:77','bl:76','bl:72','bl:80'].concat(HC_BASE),s=new Set();for(const b of T.HV)for(const q of b)s.add('hx:'+q[1]+':'+T.L(q[2])+':-5');return ks.concat([...s]);},
  play(t,st,bar,I,X){hcPlay(this,t,st,bar,I,X);},
  v(t,u,bar,I,X,S,cut){const T=this,b=bar&3;
    if(I>=1&&!cut&&S!=='K'&&(u===0||u===16)&&(S!=='A'||bar%2))pS(t,(u?bar%4===3:0)?'brk:b:220':'brk:a:220','brk',S==='D'?1:.8);
    if(I>=1&&S==='A'&&(u===6||u===14||u===22||u===27))pS(t,b<2?'stab:65,68,72':'stab:61,65,68','stab',u===6?1:.8);
    if(I>=1&&(S==='B'||S==='D')&&!cut)hcRiff(T.HV[b],u,q=>pS(t,'hx:'+q[1]+':'+T.L(q[2])+':-5','hv',S==='D'?1:.88));
    if(I>=1&&((S==='D'&&u%8===4)||(S==='B'&&b===3&&(u===20||u===28))))pS(t,'hey','hey',S==='D'?1:.8);
    if(S==='D'&&X.c===0&&u===0)pS(t,'vx:1:.6','vx');
    if(S==='K'){if(u===0&&X.c===6)padChord(t,[53,56,60],X.bar*2,.07,600);if(u===0||u===16)pS(t,'brk:a:220','brk',.4);hcRiff(X.c===6?[[0,77,0],[6,76,0],[12,77,0],[16,72,0],[24,80,0]]:[[0,77,0],[6,76,0],[12,72,0]],u,q=>pS(t,'bl:'+q[1],'bell'));if(X.c===7&&u===16)riser(t,X.bar/2,.35);}}});
// --- Frankreich: EARLY TERROR, 230 BPM – Kick spielt den Grundton, Offbeat-Tok, große Melodie (a-Moll) ---
TRACKS.FRH=hcRo({trim:1,bpm:115,form:'play',duck:.3,drel:.045,kid:'ft',R:[33,29,36,31],mix:{lead:.31},
  ME:[[[0,76,4],[4,77,2],[6,76,2],[8,72,6],[14,74,2],[16,76,4],[20,77,2],[22,79,2],[24,81,8]],[[0,77,4],[4,76,2],[6,74,2],[8,72,6],[14,71,2],[16,69,8],[24,72,4],[28,74,4]],[[0,76,4],[4,77,2],[6,79,2],[8,84,6],[14,83,2],[16,79,6],[22,77,2],[24,76,8]],[[0,74,6],[6,76,2],[8,77,4],[12,74,4],[16,71,8],[24,74,4],[28,80,4]]],
  L(n){return (n*60/230/4*.94).toFixed(3);},
  keys(){const T=this,ks=['brk:b:230','vx:2:.5',T.RO,T.RO2,'m:ride'].concat(HC_BASE),s=new Set();for(const r of T.R)ks.push('kx:ft:'+r,'tok:'+(r+12));for(const b of T.ME)for(const q of b){s.add('lead:'+q[1]+':'+T.L(q[2]));s.add('pl:'+q[1]+':.3');}return ks.concat([...s]);},
  play(t,st,bar,I,X){this.K='kx:ft:'+this.R[bar&3];hcPlay(this,t,st,bar,I,X);},
  v(t,u,bar,I,X,S,cut){const T=this,b=bar&3,q=u&3;
    if(S!=='K'&&!cut&&I>=.5&&q===2)pS(t,'tok:'+(T.R[b]+12),'bass',.66);
    if(I>=.5&&S!=='K'&&!cut&&u%8===4)pS(t,'clap','clap',S==='D'?1:.8);
    if(I>=1&&S==='D'&&q===2)pS(t,'m:ride','ride',.9);
    if(I>=1&&!cut&&(S==='B'||S==='D')&&b===3&&u===16)pS(t,'brk:b:230','brk',.9);
    if(I>=1&&S==='A'&&!cut)hcRiff(T.ME[b],u,m=>pS(t,'pl:'+m[1]+':.3','pl',.75));
    if(I>=1&&(S==='B'||S==='D')&&!cut)hcRiff(T.ME[b],u,m=>pS(t,'lead:'+m[1]+':'+T.L(m[2]),'lead',S==='D'?1:.85));
    if(S==='D'&&u===0&&X.c===0)pS(t,'vx:2:.5','vx',.8);if(S==='D'&&u%16===12)pS(t,'hey','hey',.8);
    if(S==='K'){hcRiff(T.ME[X.c-6],u,m=>pS(t,'pl:'+m[1]+':.3','pl',.95));if(u===0&&X.c===6)padChord(t,[57,60,64],X.bar*2,.08,800);if(X.c===7&&u===16)riser(t,X.bar/2,.35);}}});
// --- Deutschland: TERROR, 250 BPM – Peitschen-Kick, Sync-Lead mit Tonhöhen-Sturz, Snare-Salven, Sirene (cis-Moll mit Tritonus) ---
TRACKS.DEH=hcRo({trim:1,bpm:125,form:'play',duck:.28,drel:.038,K:'kx:te',kid:'te',mix:{hat:.5},
  SY:[[[0,61,2,0],[2,61,1,0],[4,61,2,0],[6,64,2,0],[8,61,2,0],[10,61,1,0],[12,67,4,-7],[16,61,2,0],[18,61,1,0],[20,61,2,0],[22,62,2,0],[24,68,4,-5],[28,67,4,-12]],[[0,61,2,0],[2,61,1,0],[4,61,2,0],[6,64,2,0],[8,66,2,0],[10,64,2,0],[12,61,4,-7],[16,73,2,0],[18,73,1,0],[20,70,2,0],[22,68,2,0],[24,67,3,0],[27,64,2,0],[29,61,3,-12]]],
  L(n){return (n*60/250/4*.92).toFixed(3);},
  keys(){const T=this,ks=['kx:te',T.RO,T.RO2,'brk:c:250','si:1.4','vx:3:.7','m:clank','bl:73','bl:74','bl:67','bl:79','bl:80'].concat(HC_BASE),s=new Set();for(const b of T.SY)for(const q of b)s.add('sy:'+q[1]+':'+T.L(q[2])+':'+q[3]);return ks.concat([...s]);},
  play(t,st,bar,I,X){hcPlay(this,t,st,bar,I,X);},
  v(t,u,bar,I,X,S,cut){const T=this,b=bar&3;
    if(I>=.5&&S!=='K'&&!cut&&u%8===4)pS(t,'snr:h','snr',S==='D'?1:.8);
    if(I>=1&&S!=='K'&&!cut&&b===3&&u>=28)pS(t,'snr:r','snr',.55+.12*(u-28),1+(u-28)*.06);
    if(I>=2&&S!=='K'&&!cut&&(u===13||u===14||u===15))pS(t,'snr:r','snr',.6,1.1+(u-13)*.08);
    if(I>=1&&(S==='B'||S==='D')&&!cut)hcRiff(T.SY[bar&1],u,q=>pS(t,'sy:'+q[1]+':'+T.L(q[2])+':'+q[3],'sy',S==='D'?1:.9));
    if(I>=1&&S==='A'&&!cut&&(u===12||u===28))pS(t,'sy:'+(u===12?'67:'+T.L(4)+':-7':'67:'+T.L(4)+':-12'),'sy',.8);
    if(I>=1&&S==='A'&&bar%2&&u===22)pS(t,'m:clank','perc',.9);
    if(I>=1&&!cut&&(S==='D'||(S==='B'&&b===3))&&u===16)pS(t,'brk:c:250','brk',.85);
    if(S==='D'&&u===0)pS(t,X.c===0?'si:1.4':'vx:3:.7',X.c===0?'fx':'vx',X.c===0?1.1:1);
    if(S==='K'){if(u===0&&X.c===6)padChord(t,[49,55,61],X.bar*2,.07,520);hcRiff(X.c===6?[[0,73,0],[4,74,0],[8,73,0],[16,67,0],[24,79,0],[28,80,0]]:[[0,73,0],[4,74,0],[8,73,0],[16,67,0]],u,q=>pS(t,'bl:'+q[1],'bell'));if(X.c===7&&u===8)pS(t,'vx:3:.7','vx',.7);if(X.c===7&&u===16)riser(t,X.bar/2,.35);}}});
// --- Tschechien: ACID-TERROR, 260 BPM – 303 durch den Verzerrer, trockene Terror-Kick (d-Moll, phrygisch) ---
TRACKS.CZH=hcRo({trim:1,bpm:130,form:'play',duck:.32,drel:.036,K:'kx:tz',kid:'tz',mix:{ax:.47,stab:.36},CU:[260,420,680,1050,1600],
  keys(){const T=this,ks=['kx:tz',T.RO,T.RO2,'brk:b:260','vx:4:.55','stab:62,65,69','stab:63,67,70'].concat(HC_BASE);for(const c of T.CU)ks.push('ax:1:260:'+c,'ax:2:260:'+c);return ks;},
  play(t,st,bar,I,X){hcPlay(this,t,st,bar,I,X);},
  v(t,u,bar,I,X,S,cut){const T=this,b=bar&3;
    // Filter fährt über acht Takte auf und zu, im Drop ganz offen
    if((u===0||u===16)&&I>=.5&&!(cut)){const w=.5-.5*Math.cos(hcT*((bar%8)+u/32)/8),k=S==='D'?4:S==='K'?(X.c===6?0:u?2:1):S==='A'?Math.round(w*2):1+Math.round(w*3);pS(t,'ax:'+((bar+(u>>4))%2?'2':'1')+':260:'+T.CU[k],'ax',S==='K'?.7:S==='D'?1.1:1);}
    if(I>=.5&&S!=='K'&&!cut&&u%8===4)pS(t,'clap','clap',S==='D'?1:.75);
    if(I>=1&&S!=='K'&&!cut&&(S==='D'||bar%2)&&u%16===14)pS(t,'snr:h','snr',.7);
    if(I>=1&&(S==='B'||S==='D')&&!cut&&(u===3||u===6||u===19||u===22))pS(t,b<3?'stab:62,65,69':'stab:63,67,70','stab',S==='D'?1:.7);
    if(I>=1&&!cut&&S==='D'&&u===16)pS(t,'brk:b:260','brk',.8);
    if(S==='D'&&X.c===0&&u===0)pS(t,'vx:4:.55','vx');if(S==='D'&&X.c===1&&u%8===4)pS(t,'hey','hey',.8);
    if(S==='K'){if(u===0&&X.c===6)padChord(t,[50,53,57],X.bar*2,.06,600);if(X.c===7&&u===16)riser(t,X.bar/2,.35);}}});
// --- Holland: SPEEDCORE, 280 BPM – Hoover-Salven, Snare auf jedem Offbeat, die Meute brüllt (g-Moll) ---
TRACKS.NLH=hcRo({trim:1,bpm:140,form:'play',duck:.3,drel:.034,K:'kx:sp',kid:'sp',mix:{hv:.4,hat:.45},
  HV:[[[0,67,3],[3,67,1],[4,67,3],[7,67,1],[8,70,4],[12,67,4],[16,74,4],[20,72,4],[24,70,4],[28,65,4]],[[0,67,3],[3,67,1],[4,67,3],[7,67,1],[8,70,4],[12,67,4],[16,75,4],[20,74,4],[24,70,2],[26,72,2],[28,66,4]]],
  L(n){return (n*60/280/4*.93).toFixed(3);},
  keys(){const T=this,ks=['kx:sp',T.RO,T.RO2,'brk:c:280','vx:5:.6','hx:67:.85:-12'].concat(HC_BASE),s=new Set();for(const b of T.HV)for(const q of b)s.add('hx:'+q[1]+':'+T.L(q[2])+':-7');return ks.concat([...s]);},
  play(t,st,bar,I,X){hcPlay(this,t,st,bar,I,X);},
  v(t,u,bar,I,X,S,cut){const T=this,b=bar&3;
    if(I>=1&&S!=='K'&&!cut&&(S==='D'||S==='F')&&(u&3)===2)pS(t,'snr:h','snr',.8);
    if(I>=.5&&S!=='K'&&!cut&&S!=='D'&&S!=='F'&&u%8===4)pS(t,'clap','clap',.9);
    if(I>=1&&(S==='B'||S==='D')&&!cut)hcRiff(T.HV[bar&1],u,q=>pS(t,'hx:'+q[1]+':'+T.L(q[2])+':-7','hv',S==='D'?1:.88));
    if(I>=1&&S==='A'&&!cut&&(u===0||u===3||u===6)&&bar%2===0)pS(t,'hx:67:'+T.L(3)+':-7','hv',.7);
    if(I>=1&&!cut&&(S==='B'&&b===3||S==='A'&&b===3)&&u===16)pS(t,'brk:c:280','brk',.9);
    if(I>=1&&((S==='D'&&u%8===4)||(S==='A'&&b===1&&u%8===4)))pS(t,'hey','hey',.95);
    if(S==='D'&&X.c===0&&u===0)pS(t,'vx:5:.6','vx');
    if(S==='K'){if(u===0){pS(t,'hx:67:.85:-12','hv',.7);if(X.c===6)padChord(t,[55,58,62],X.bar*2,.07,700);}if(u===16&&X.c===6)pS(t,'hx:67:.85:-12','hv',.55);if(X.c===7&&u===8)pS(t,'hey','hey');if(X.c===7&&u===16)riser(t,X.bar/2,.35);}}});
// --- Italien: SPEEDCORE, 320 BPM – Metal-Gitarren, Blastbeat, Schreie, Maschinengewehr-Kick (e-Moll, chromatisch) ---
TRACKS.ITH=hcRo({trim:1,bpm:160,form:'play',duck:.34,drel:.03,K:'kx:sx',kid:'sx',mix:{hat:.42},
  GT:[[[0,40,2,1],[2,40,2,1],[4,40,2,1],[6,41,2,1],[8,40,2,1],[10,40,2,1],[12,43,4,0],[16,40,2,1],[18,40,2,1],[20,40,2,1],[22,41,2,1],[24,46,4,0],[28,45,4,0]],[[0,40,2,1],[2,40,2,1],[4,40,2,1],[6,41,2,1],[8,40,2,1],[10,40,2,1],[12,43,4,0],[16,42,4,0],[20,41,4,0],[24,40,8,0]],[[0,36,2,1],[2,36,2,1],[4,36,2,1],[6,38,2,1],[8,36,2,1],[10,36,2,1],[12,40,4,0],[16,38,2,1],[18,38,2,1],[20,38,2,1],[22,40,2,1],[24,43,4,0],[28,42,4,0]],[[0,40,2,1],[2,40,2,1],[4,43,4,0],[8,40,2,1],[10,40,2,1],[12,46,4,0],[16,45,4,0],[20,43,4,0],[24,42,4,0],[28,41,4,0]]],
  L(n){return (n*60/320/4*.97).toFixed(3);},
  keys(){const T=this,ks=['kx:sx',T.RO,T.RO2,'vx:6:.8','vx:7:.45','gt:40:.7:0','bl:76','bl:77','bl:70','bl:83'].concat(HC_BASE),s=new Set();for(const b of T.GT)for(const q of b)s.add('gt:'+q[1]+':'+T.L(q[2])+':'+q[3]);return ks.concat([...s]);},
  play(t,st,bar,I,X){hcPlay(this,t,st,bar,I,X);},
  v(t,u,bar,I,X,S,cut){const T=this,b=bar&3;
    if(I>=.5&&S!=='K'&&!cut&&(u&3)===2)pS(t,'snr:h','snr',S==='D'||S==='F'?.85:.62);
    if(I>=1&&S!=='K'&&!cut)hcRiff(T.GT[S==='A'?bar&1:b],u,q=>pS(t,'gt:'+q[1]+':'+T.L(q[2])+':'+q[3],'gt',S==='D'?1.1:S==='A'?.8:1));
    if(I>=1&&!cut&&((S==='D'&&(u===0||u===16))||(S==='B'&&b===3&&u===16)))pS(t,X.c%2&&S==='D'?'vx:7:.45':'vx:6:.8','vx',S==='D'?1:.85);
    if(I>=2&&S==='D'&&u>=16)pS(t,'snr:r','snr',.42,1.1);
    if(I>=1&&S==='F'&&u%8===4)pS(t,'hey','hey',.8);
    if(S==='K'){if(u===0&&X.c===6){pS(t,'gt:40:.7:0','gt',.8);padChord(t,[52,55,59],X.bar*2,.06,600);}hcRiff(X.c===6?[[8,76,0],[12,77,0],[16,76,0],[24,70,0]]:[[0,76,0],[4,77,0],[8,83,0]],u,q=>pS(t,'bl:'+q[1],'bell'));if(X.c===7&&u===12)pS(t,'vx:6:.8','vx',.8);if(X.c===7&&u===16)riser(t,X.bar/2,.35);}}});
