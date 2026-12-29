// ================= Stand 3D-37 · Spiel-Figuren, Teil 4: RAVER, GÄSTE, HELFER (Tanzstile im Takt, reden, laufen, zuschauen) =================
// Die Menge steht jetzt fest in der Welt: Wer vorbeiläuft, trifft immer dieselben Leute – allein, zu zweit, in Grüppchen, mit Becher oder Handy.
// Jeder tanzt anders und wechselt alle paar Takte den Stil. Der Takt kommt von der Musik.
Object.assign(WEAP3,{
  becher37:F=>{F.add(0,gCyl(2.3,1.7,5.6,12),'#f2f2f4',{p:[0,2.2,0]});F.add(0,gCyl(2.05,2.05,.5,12),'#d99a2a',{p:[0,4.7,0]});F.add(0,gCyl(2.42,2.42,.35,12),'#ffffff',{p:[0,5.05,0]});},
  flasche37:F=>{F.add(0,gCyl(1.5,1.5,6.4,10),'#4a2a10',{p:[0,1.6,0],g:.6});F.add(0,gCyl(.62,1.35,2.2,10),'#4a2a10',{p:[0,5.9,0],g:.6});F.add(0,gCyl(.6,.6,1.8,8),'#3c220c',{p:[0,7.8,0],g:.6});F.add(0,gCyl(1.55,1.55,2.8,10),'#e8dcb8',{p:[0,1.6,0]});},
  handy37:F=>{F.add(0,gRBox(.8,8.2,4.2,.5),'#101014',{p:[0,3.4,0]});F.add(0,gBox(.2,7.2,3.6),'#a8d8ff',{p:[-.42,3.4,0],e:1.1});},
  knick37:F=>{F.add(0,gCyl(.5,.5,11,8),'#39ff6a',{p:[0,2.4,0],e:2.2});}});
// Arm frei setzen: u Oberarm, l Unterarm, d Finger, n Handfläche (z = nach außen), k = Anteil
function arm37(F,s,u,l,d,n,k){const i=s>0?31:43;k=k===undefined?1:k;F[i]+=(u[0]-F[i])*k;F[i+1]+=(u[1]-F[i+1])*k;F[i+2]+=(u[2]*s-F[i+2])*k;F[i+3]+=(l[0]-F[i+3])*k;F[i+4]+=(l[1]-F[i+4])*k;F[i+5]+=(l[2]*s-F[i+5])*k;F[i+6]+=(d[0]-F[i+6])*k;F[i+7]+=(d[1]-F[i+7])*k;F[i+8]+=(d[2]*s-F[i+8])*k;F[i+9]+=(n[0]-F[i+9])*k;F[i+10]+=(n[1]-F[i+10])*k;F[i+11]+=(n[2]*s-F[i+11])*k;}
function kopf37(F,vor,dr,sei){_k.e.set(sei||0,dr||0,-(vor||0),'YZX');dq37(F,11,_k.q.setFromEuler(_k.e));}
function huefte37(F,sei,dr){_k.e.set(sei||0,dr||0,0,'YZX');dq37(F,3,_k.q.setFromEuler(_k.e));}
// Schritt-Takt: so geteilt, dass 1,3 bis 2,3 Schritte je Sekunde herauskommen
function takt37(){let b=(AU&&AU.bpm)||170,m=1;while(b*m>138)m/=2;return beatPos()*m;}
const TANZ37=14;
function tanz37(K,F,stil,ph,amp){amp=amp||1;stil=((stil%TANZ37)+TANZ37)%TANZ37;const p=takt37()+(ph||0),i=Math.floor(p),f=p-i,sd=(i&1)?-1:1,dn=Math.pow(.5+.5*Math.cos(TAU*p),1.4),w=Math.cos(Math.PI*p),L=m35Load();
  const fuss=(s)=>s>0?15:18,pit=(s)=>s>0?22:24;K.gR=.5;K.gL=.5;
  if(stil===4||stil===9||stil===12){// echte Tänzer (Aufnahmen), Grundtempo der Aufnahme bleibt, Knie federn im Takt
    m35At(stil===4?'tzA':stil===9?'tzB':'tzC',K.p0*7+p*.43,F);F[1]-=(.02+.045*dn)*amp;rumpf37(F,.05*dn,0,0,1.4);K.gR=K.gL=.35;return m35Norm(F);}
  if(stil===6){// Laufschritt auf der Stelle
    zy37('jogB',p/2,F);F[1]-=.02;rumpf37(F,.05+.05*dn,.10*w,0,.8);for(const s of[1,-1]){const q=s*w;arm37(F,s,[-.30-.34*q,-.92,.26],[.88,.30-.30*q,-.20],[.9,.35,-.2],[0,0,-1],.8);}K.gR=K.gL=.85;return m35Norm(F);}
  m35At(['idA','idB','idC','idD'][stil%4],K.p0+K.uhr,F);
  if(stil===0||stil===10){// Stampfen: abwechselnd fest auf den Boden, Fäuste pumpen
    F[17]+=.06;F[20]-=.06;F[1]-=(.05+.08*dn)*amp;F[2]+=.065*w;const h=Math.sin(Math.PI*Math.pow(f,1.35)),k=fuss(-sd);F[k+1]+=.28*h*amp;F[k]+=.12*h;F[pit(-sd)]+=.40*h;
    rumpf37(F,.14+.08*dn,.17*w,.05*w,.9);kopf37(F,.16*dn,0,0);for(const s of[1,-1]){const q=s*w;arm37(F,s,[-.24+.34*q,-.90,.30],[.90,.26+.34*q-.22*dn,-.24],[.92,.30,-.2],[0,0,-1],.9);}K.gR=K.gL=.95;}
  else if(stil===1||stil===8){// Zweischritt zur Seite, Arme schwingen mit
    const c=((p%4)+4)%4,q=x=>ss37(x/.78),R=c<1?q(c):c<3?1:1-q(c-3),Lk=c<1?0:c<2?q(c-1):c<3?1-q(c-2):0,B=.30*amp,lr=c<1?Math.sin(Math.PI*Math.min(1,c/.78)):c>=3?Math.sin(Math.PI*Math.min(1,(c-3)/.78)):0,ll=c>=1&&c<2?Math.sin(Math.PI*Math.min(1,(c-1)/.78)):c>=2&&c<3?Math.sin(Math.PI*Math.min(1,(c-2)/.78)):0,ri=c<2?1:-1;
    F[17]+=R*B-B*.5;F[20]+=Lk*B-B*.5;F[2]+=(R+Lk)*.5*B-B*.5;F[16]+=.08*lr;F[19]+=.08*ll;F[22]+=.3*lr;F[24]+=.3*ll;F[1]-=(.045+.055*dn)*amp;huefte37(F,-.06*ri*Math.sin(Math.PI*f),0);rumpf37(F,.07+.06*dn,.20*Math.cos(Math.PI*p/2),-.07*ri*(1-dn),.7);kopf37(F,.08*dn,0,0);
    for(const s of[1,-1]){const g=Math.sin(Math.PI*p/2)*s;arm37(F,s,[-.10+.34*g,-.90,.34],[.78,-.10+.30*g+.12*dn,-.30],[.85,.05+.2*g,-.3],[0,-.35,-.9],.88);}K.gR=K.gL=.35;}
  else if(stil===2||stil===11){// Springen, eine Faust (oder beide Arme) hoch
    const h=Math.pow(Math.abs(Math.sin(Math.PI*p)),.8);F[1]+=(.20*h-.09*dn)*amp;for(const s of[1,-1]){F[fuss(s)+1]+=.17*h*amp;F[pit(s)]+=.55*h;F[fuss(s)+2]+=s*.03;}
    rumpf37(F,.05+.12*dn,.06*w,0,.7);kopf37(F,.10*dn,0,0);if(stil===2){arm37(F,1,[.26-.12*dn,.86-.20*dn,.32],[.12+.25*dn,.97-.18*dn,-.06],[.1,1,0],[1,0,-.2],.95);arm37(F,-1,[-.15,-.93,.30],[.86,.30+.2*h,-.25],[.9,.3,-.2],[0,0,-1],.9);K.gR=.95;K.gL=.8;}
    else{for(const s of[1,-1])arm37(F,s,[.18,.70-.18*dn,.60],[.10+.2*dn,.98,.10-.2*dn],[.1,1,.1],[1,0,-.1],.95);K.gR=K.gL=.18;}}
  else if(stil===3||stil===13){// Wiegen, Hände oben, Kopf im Nacken
    const q=Math.sin(Math.PI*p/2),q2=Math.cos(Math.PI*p/2);F[2]+=.085*q*amp;F[1]-=.035+.03*dn;huefte37(F,-.10*q,.12*q2);F[17]+=.05;F[20]-=.05;const u=q>0?-1:1;F[fuss(u)+1]+=.05*Math.abs(q);F[pit(u)]+=.42*Math.abs(q);rumpf37(F,.02,.18*q2,.08*q,.5);kopf37(F,-.24+.08*dn,.1*q2,.10*q);
    if(stil===3){for(const s of[1,-1])arm37(F,s,[.14+.10*q2*s,.58+.14*q*s,.70],[.12+.16*Math.sin(Math.PI*p/2+s),.95,-.22+.34*q*s],[.05+.3*Math.cos(Math.PI*p/2+s),.9,-.2+.5*q2*s],[.9,0,-.35],.95);K.gR=K.gL=.12;}
    else{arm37(F,1,[.35,.10+.12*q,.85],[.20,.92,-.30],[.1,.9,-.3+.4*q],[.9,0,-.3],.95);arm37(F,-1,[-.10,-.88,.40],[.55,-.35,-.62],[.4,-.2,-.8],[-.3,-.6,-.6],.9);K.gR=.12;K.gL=.35;}}
  else if(stil===5){// Kicks nach vorn, Oberkörper leicht zurück
    const h=Math.sin(Math.PI*Math.pow(f,.85)),k=fuss(-sd),t=fuss(sd);F[k]+=.50*h*amp;F[k+1]+=.20*h*amp;F[pit(-sd)]-=.35*h;F[t]-=.05;F[t+1]+=.05*h;F[1]+=(.045*h-.075*dn)*amp;F[0]-=.03*h;F[2]+=.05*w;rumpf37(F,-.04+.06*dn,-.22*w*(1-f*.3),0,.4);kopf37(F,.10*dn,0,0);
    for(const s of[1,-1]){const q=-s*sd*h;arm37(F,s,[-.12+.40*q,-.86,.34],[.84,.36+.24*q,-.38],[.86,.4,-.3],[0,0,-1],.9);}K.gR=K.gL=.9;}
  else{// 7: Nicken, ein Fuß wippt, Schultern federn
    F[1]-=.012+.032*dn;F[2]+=.045;F[22]-=.26*dn;F[16]+=.004;huefte37(F,.05,0);rumpf37(F,.05*dn,.05*Math.sin(Math.PI*p/4),.02,1.1);kopf37(F,.20*dn,.06*Math.sin(Math.PI*p/8),0);arm37(F,-1,[-.24,-.90,.34],[.40,-.82,-.32],[.35,-.9,-.2],[-.2,0,-.95],.8);arm37(F,1,[.02,-.95,.24],[.84,.20+.10*dn,-.34],[.8,.3,-.4],[-.1,-.2,-.95],.75);K.gR=.5;K.gL=.6;}
  return m35Norm(F);}
const SN37={m:{l:['wlk','jog','runB'],r:['idA'],br:.03,ti:.01},w:{l:['wlkB','jog','runB'],r:['idB'],br:.03,ti:.01}};
const RED37=['tkA','tkB','tkC','tkD','tkE','tkF','tkG'],STEH37=['idA','idB','idC','idD'];
// eine beliebige Nebenfigur bewegen. q = {art: tanz|steh|red|geh|flucht|jubel|liegt|alt, stil, ph, amp, v (Einheiten je Sekunde), yaw, blick [x,y,z], becher, handy, hand, w (Frau), mir}
function npc37(o,ent,q){if(!o||!o.c32||o.c32.rigid)return null;const K=zu37(o,ent),D=r35Dim(o),F=K.F,tt=T+(hitstop>0?0:G3.sub||0);let df=K.t===undefined?0:tt-K.t;if(df<0||df>40){df=0;K.src='';K.off=null;}df=Math.min(df,8);K.t=tt;const dt=df/60;K.uhr=(K.uhr||0)+dt;K.df=df;K.gR=K.gL=.38;
  const S=q.S||(q.w?SN37.w:SN37.m),a=q.art;
  if(a==='tanz')tanz37(K,F,q.stil||0,q.ph||0,q.amp||1);else if(a==='jubel')tanz37(K,F,(q.stil||0)%2?2:11,(q.ph||0)*.3,1.1);else if(a==='geh')lauf37(K,S,q.v/D.leg,dt,false,F);
  else if(a==='flucht'){lauf37(K,S,Math.max(3.4,q.v/D.leg),dt,false,F);const w=K.uhr*15;for(const[s,p]of[[1,0],[-1,2.1]])arm37(F,s,[.25*Math.sin(w+p),.62+.3*Math.sin(w*.7+p),.6],[.3*Math.cos(w*1.1+p),.86,.25*Math.sin(w*1.3+p)],[0,1,.2],[1,0,0],.85);rumpf37(F,-.08,.2*Math.sin(w*.4),0,.8);m35Norm(F);K.gR=K.gL=.08;}
  else if(a==='liegt'){m35Cat(m35Load().aufR,q.auf?kl37(q.auf,0,4.4):.03,F);m35Norm(F);if(!q.auf){F[17]+=.04;F[20]-=.05;}}
  else if(a==='red')m35At(RED37[(q.stil||0)%7],K.p0+K.uhr,F);else if(a==='alt')lies37(o,F);else m35At(STEH37[(q.stil||0)%4],K.p0+K.uhr,F);
  if(q.mir)m35Mir(F);if(q.hak)q.hak(F,K);const src=a+(q.stil||0);if(K.src!==src){if(K.src)ueb37(K,F,q.ue||(a==='liegt'?.22:.42));else K.off=null;K.src=src;}ausk37(K,F,dt);m35Norm(F);K.D.set(F);
  const X=K.Xn||(K.Xn={hands:{R:null,L:null},look:[0,0],lw:0,res:(h,s)=>{if(s>0&&K.nR)brust37(o,h,K.nR);else if(s<0&&K.nL)brust37(o,h,K.nL);else h.w=0;}});K.nR=null;K.nL=null;X.g=undefined;
  if(q.becher&&a!=='jubel'){const t=K.uhr+K.p0,d=((t*.11)%1),tr=ss37((d-.80)/.05)*(1-ss37((d-.95)/.05));K.nR={w:.92,T:[13+tr*-4.5,D.sy-13+tr*15.5+Math.sin(t*1.3)*.5,D.sz-2-tr*5],D:[.35-tr*.5,.12+tr*.25,-.95],N:[-.55,-.05,-.4],p:[-.35,-1,.5],g:.62,th:.6};K.tr=tr;}
  else if(q.handy){K.nR={w:.95,T:[17,D.sy+6,3],D:[.1,.92,-.35],N:[-1,.1,0],p:[.1,-1,.6],g:.55,th:.7};K.nL={w:.9,T:[16,D.sy+3,-1],D:[.1,.75,.6],N:[-1,.1,0],p:[.1,-1,-.6],g:.4,th:.6};}
  if(q.zR)K.nR=q.zR;if(q.zL)K.nL=q.zL;X.hands.R=K.nR?K.hR:null;X.hands.L=K.nL?K.hL:null;K.hR.w=K.hL.w=.01;K.hR.T.set(0,0,0);K.hL.T.set(0,0,0);
  if(q.blick){const y=o.grp.rotation.y,dx=q.blick[0]-o.grp.position.x,dz=q.blick[2]-o.grp.position.z,dy=q.blick[1]-(o.grp.position.y+76),lx=dx*Math.cos(y)-dz*Math.sin(y),lz=dx*Math.sin(y)+dz*Math.cos(y),an=Math.atan2(lz,lx);X.lw=(Math.abs(an)<1.9?.85:0)*(q.bw===undefined?1:q.bw);X.look[0]=kl37(an,-1.15,1.15);X.look[1]=kl37(Math.atan2(dy,Math.hypot(dx,dz)),-.4,.5);}else X.lw=0;
  const h2=o.bones[2].scale.x,d0=K37.drin;K37.drin=true;try{r35Pose(o,F,X);if(!K.nR)r35Hand(o,1,K.gR,.5);if(!K.nL)r35Hand(o,-1,K.gL,.5);}finally{K37.drin=d0;}o.bones[2].scale.setScalar(h2);schwung37(o,K,dt,q.yaw===undefined?o.grp.rotation.y:q.yaw);
  if(q.ding!==undefined){if(!q.ding)fig3HideItems(o);else{const it=fig3Item(o,'n37',q.ding,'hdF',q.ding==='becher37'||q.ding==='flasche37'?(K.tr||0)*1.0:0);if(it&&o.items.n37k!==undefined);}}
  K.f=G3.frame;K.on=false;return K;}
// ---------- Die Menge ----------
const MG37={W:104,fig:{m:[],w:[]},N:-1,leute:new Map(),wer:new Map(),hin:[]};// hin = Hindernisse [x,z,r] (füllt der Weltbau)
function leute37(n){let L=MG37.leute.get(n);if(L&&L.lv===lvl)return L;const r=rigRng(((n%9973)+9973)*7919+lvl*1009+77);for(let i=0;i<5;i++)r();L=[];L.lv=lvl;const mk=(x,z,q)=>{const w=r()<.45,v=1+Math.floor(r()*1900);L.push(Object.assign({id:n*10+L.length,x,z,w,v,ph:r()*.10-.05,amp:.8+r()*.4,p0:r()*40,yaw:-Math.PI/2+(r()-.5)*2.2,s0:Math.floor(r()*TANZ37),art:'tanz',gr:.95+r()*.09},q||{}));return L[L.length-1];};
  const x0=n*MG37.W+r()*60-30,q=r(),z=-(112+Math.pow(r(),1.25)*235);
  if(q<.40){const m=1+Math.floor(r()*2.6);for(let i=0;i<m;i++){const a=i/m*TAU+r();const p=mk(x0+Math.cos(a)*(m>1?30:0)+r()*8,z+Math.sin(a)*(m>1?24:0),{});if(m>1)p.yaw=Math.atan2(Math.sin(a)*24,-Math.cos(a)*30)+(r()-.5)*.6;if(r()<.22)p.becher=1;}}
  else if(q<.60){const b=mk(x0-15,z,{art:'red',yaw:-.35,stil:Math.floor(r()*7)}),c=mk(x0+17,z+4,{art:'red',yaw:Math.PI+.35,stil:Math.floor(r()*7)});b.becher=r()<.6;c.becher=r()<.4;b.zu=c;c.zu=b;if(r()<.4){const d=mk(x0+2,z-24,{art:'steh',yaw:-Math.PI/2,stil:Math.floor(r()*4)});d.becher=r()<.5;}}
  else if(q<.72){const g=mk(x0,-(96+r()*70),{art:'geh',v:46+r()*18,l:180+r()*160,dir:r()<.5?1:-1});g.becher=r()<.3;if(r()<.5){const h=mk(x0-20,g.z-17,{art:'geh',v:g.v,l:g.l,dir:g.dir});h.p0=g.p0;}}
  else if(q<.84){const g=mk(x0,z,{art:'steh',stil:Math.floor(r()*4)});if(r()<.35)g.handy=1;else g.becher=r()<.7;}
  MG37.leute.set(n,L);if(MG37.leute.size>400)MG37.leute.clear();return L;}
function frei37(x,z){for(const h of MG37.hin)if(Math.hypot(x-h[0],(z-h[1])*1.1)<h[2]+9)return false;if(typeof rigs!=='undefined')for(const r of rigs)if(Math.abs(x-r.x)<175&&z>-175)return false;return true;}
function wo37(p){if(p.art!=='geh')return p.x;const s=T/60*p.v+p.p0*20,L=p.l*2,q=((s%L)+L)%L;p.ri=(q<p.l?1:-1)*p.dir;return p.x+(q<p.l?q-p.l/2:p.l*1.5-q)*p.dir;}
g3UpdDancers=function(){const W3=g3World.grp;if(!W3)return;const Q=q3(),N=Math.min(Q.dancers,16);if(MG37.grp!==W3||g3World.dancersN!==N||MG37.lv!==lvl){for(const k of['m','w'])for(const f of MG37.fig[k])if(f.o.grp.parent)f.o.grp.parent.remove(f.o.grp);MG37.fig={m:[],w:[]};MG37.wer.clear();MG37.grp=W3;MG37.lv=lvl;for(const d of g3World.dancers)W3.remove(d.o.grp);g3World.dancers=[];g3World.dancersN=N;}
  const V=G3.view,D0=Math.max(120,G3.cam.position.z),cx=V.x0+V.w/2,hb=z=>V.w*.5*(D0-z)/D0+70,W=MG37.W,far=hb(-350);const K=[];const L0=G3.yaw||(ev&&ev.type==='teksite')?1.6:1;
  for(let n=Math.floor((cx-far*L0)/W)-1;n<=Math.ceil((cx+far*L0)/W)+1;n++)for(const p of leute37(n)){const x=wo37(p),h=hb(p.z)*L0;if(Math.abs(x-cx)>h||!frei37(x,p.z))continue;p.wx=x;p.rang=Math.abs(x-cx)/h+(-p.z-100)/900-(MG37.wer.has(p.id)?.18:0);K.push(p);}
  K.sort((a,b)=>a.rang-b.rang);const an=new Set();for(const p of K){if(an.size>=N)break;an.add(p.id);}
  for(const[id,f]of MG37.wer)if(!an.has(id)){f.p=null;f.o.grp.visible=false;MG37.wer.delete(id);}
  const jubel=g3World.cheerT>0,drop=DROP.on,bp=takt37();let i=0;g3World.dancers.length=0;
  for(const p of K){if(!an.has(p.id))continue;let f=MG37.wer.get(p.id);if(!f){const l=MG37.fig[p.w?'w':'m'];f=l.find(q=>!q.p);if(!f){const o=fig3New(tekDes(p.w?1:0),undefined,{lod:1});W3.add(o.grp);f={o};l.push(f);}f.p=p;MG37.wer.set(p.id,f);const o=f.o;if(o.k37)o.k37=null;
      if(o.c32&&(o.c32.n==='rm'||o.c32.n==='rw')){o.c32.lv=p.v;c32Rave(o,c32Crowd(o.c32.n,p.v));}const t=kl37((-p.z-130)/420,0,.5);fig3Tint(o,t,[.24,.18,.44]);o.mesh.castShadow=p.z>-230&&Q.shadow>0;try{fig3Expr(o,{mouth:p.id%3?'grin':'laugh',eyes:p.s0===3?.8:0});}catch(e){}}
    const o=f.o,g=o.grp;g.visible=true;let art=p.art,stil=p.stil,yaw=p.yaw,amp=p.amp;
    if(art==='tanz'){const w=Math.floor(bp/24+p.p0);stil=(p.s0+w*5)%TANZ37;if(p.becher&&(stil===3||stil===2||stil===11||stil===5))stil=7;}
    if(art==='geh')yaw=p.ri>0?0:Math.PI;else if(!p.zu){let R=null,rd=460;if(typeof rigs!=='undefined')for(const r of rigs){const d=Math.abs(r.x-p.wx);if(r.cap&&d<rd){rd=d;R=r;}}if(R)yaw=Math.atan2(-(-10-p.z),R.x-p.wx)+(p.yaw+Math.PI/2)*.3;}
    if(drop&&art!=='geh'){art='tanz';stil=p.id%3?2:11;amp=1.25;}else if(jubel&&p.id%3!==0&&art!=='geh'){art='jubel';stil=p.id;}
    if(p.yw===undefined||!p.ye)p.yw=yaw;p.ye=1;p.yw+=wk37(yaw-p.yw)*.09;const s=p.gr;g.position.set(p.wx,-terrD(p.wx)*0+3*0,p.z);g.scale.set(s,s,s);g.rotation.set(0,p.yw,0);o.face=1;
    // weit weg reicht jedes zweite Bild
    if((-p.z>210||N<8)&&(G3.frame+p.id)%2&&f.da===p.id){i++;g3World.dancers.push({o,v:p.v,z:p.z});continue;}f.da=p.id;
    const nah=Math.abs(P.x-p.wx)<260&&!p.zu&&p.art!=='tanz';npc37(o,p,{art,stil,ph:p.ph,amp,v:p.v,w:p.w,becher:p.becher,handy:p.handy,ding:p.becher?(p.id%2?'becher37':'flasche37'):p.handy?'handy37':'',blick:p.zu?[p.zu.x,74,p.zu.z]:nah?[P.x,GROUND-P.y+70,6]:null,bw:nah?.7:1});
    if(drop&&Math.random()<.05)parts.push({x:p.wx+rnd(-10,10),y:GROUND-70,vx:rnd(-.6,.6),vy:-rnd(2,4),g:.04,life:ri(40,70),max:70,c:pick(['#ff2f7a','#00e5ff','#fff200','#28e07a']),s:2,_z:p.z});i++;g3World.dancers.push({o,v:p.v,z:p.z});}
  if(g3World.cheerT>0)g3World.cheerT--;};
// ---------- Tänzer am befreiten Rig ----------
{const _r=g3Rig;g3Rig=function(r){const z=_r.apply(this,arguments),R=g3E.rigs.get(r);if(!R||!R.grp.visible)return z;try{const bp=takt37();R.dancers.forEach((o,i)=>{if(!o.grp.visible||!o.c32)return;const w=o.c32.n==='rw',s=((r.id||0)*3+i*5+Math.floor(bp/24+i*.37)*5)%TANZ37;o.grp.scale.set(1,1,1);o.grp.rotation.set(0,-Math.PI/2+(i===1?-.7:i===0?.7:(i%3-1)*.5),0);o.face=1;npc37(o,o,{art:'tanz',stil:s,ph:i*.02,amp:1.05,w});});}catch(e){if(!K37.err++)console.warn('Rig-Tänzer',e);}return z;};}
// ---------- Feiernde und fliehende Bullen, Helfer, niedergeschlagener Held ----------
{const _p=g3Partier;g3Partier=function(p){_p.apply(this,arguments);const o=g3E.map.get(p);if(!o||o.used!==G3.frame||!o.c32)return;try{const K=o.k37,px=K&&K.ent===p&&K.pX!==undefined?K.pX:p.x,n=Math.max(1,T-(K&&K.pT||T-1)),v=Math.min(500,Math.abs(p.x-px)/n*60);let q;
  if(p.flee)q=p.t<=0?{art:'jubel',stil:1}:{art:'flucht',v:Math.max(140,v)};else if(p.st!==0&&p.walk)q={art:'geh',v:Math.max(30,v)};else q={art:'tanz',stil:Math.floor((p.ph||0)*3)+Math.floor(takt37()/24)*5,ph:(p.ph||0)%.1,amp:1.1};q.w=!!p.fem;
  const re=o.face>=0,gz=q.art==='geh'||q.art==='flucht'?(re?-.30:-Math.PI+.30):-Math.PI/2+Math.sin((p.ph||0)*5)*.8;p.y37=p.y37===undefined?gz:p.y37+wk37(gz-p.y37)*.14;const s=Math.abs(o.grp.scale.y);o.grp.scale.set(s,s,s);o.grp.rotation.set(0,p.y37,0);o.face=1;const L=npc37(o,p,q);if(L){L.pX=p.x;L.pT=T;}}catch(e){if(!K37.err++)console.warn('Gast',e);}};}
{const _a=g3Assist;g3Assist=function(){_a.apply(this,arguments);const a=assist;if(!a)return;const o=g3E.map.get(assist);if(!o||!o.c32||o.used!==G3.frame)return;try{const S=ST37[a.who]||ST37.dimitri,rein=a.t<50,raus=a.t>=112;let q;if(rein||raus)q={art:'geh',v:raus?420:400,S};else q={art:'alt',ue:.16};q.w=a.who==='jess';
  const gz=rein?(a.side<0?-.2:-Math.PI+.2):raus?(a.side<0?-Math.PI+.2:-.2):-.45;a.y37=a.y37===undefined?gz:a.y37+wk37(gz-a.y37)*.25;const s=Math.abs(o.grp.scale.y);if(rein||raus){o.grp.scale.set(s,s,s);o.grp.rotation.set(0,a.y37,0);o.face=1;npc37(o,a,q);}}catch(e){if(!K37.err++)console.warn('Helfer',e);}};}
{const _d=g3DownHero;g3DownHero=function(){const e=ev,o0=e&&e.type==='down'?g3E.map.get('down'):null;_d.apply(this,arguments);if(!e||e.type!=='down')return;const o=g3E.map.get('down');if(!o||!o.c32||o.used!==G3.frame)return;try{let K=o.k37;const E=e.w37||(e.w37={});if(!E.k){E.k=1;// so fallen, wie der Held zuletzt stand
      const h=g3E.map.get(P),k=h&&h.k37;K=zu37(o,E);K.jb=k&&k.F?gel37(h,new Float32Array(45)):gel37(o,new Float32Array(45));K.ja=null;K.jT=T;K.jN=1;K.gx=e.x;K.gy=GROUND-groundAt(e.x);K.gz=G3HZ;K.gw=k&&k.yaw!==null&&k.yaw!==undefined?k.yaw:(e.face||1)<0?-Math.PI+.4:-.4;K.vx=0;K.vz=0;E.q={x:e.x,y:groundAt(e.x),type:'held',how:'gas',kdir:-(e.face||1),kb:2,dead:true};}
    K=zu37(o,E);const tt=T;let df=K.t===undefined?1:tt-K.t;if(df<0||df>40)df=0;K.t=tt;const d0=K37.drin;K37.drin=true;try{tot37(o,K,E.q,Math.min(df,8)/60,true);}finally{K37.drin=d0;}if(K.rd){o.grp.rotation.order='XYZ';o.grp.scale.set(1,1,1);o.grp.position.set(K.rd.ox,K.rd.oy,K.rd.oz);o.grp.rotation.set(0,K.rd.yaw,0);}K.on=false;}catch(err){if(!K37.err++)console.warn('K.o.',err);}};}
// ---------- Leute auf dem Tek-Gelände (Techies, Händler, Zivi) ----------
{const _t=ts3Upd;ts3Upd=function(){const r=_t.apply(this,arguments),e=ev;if(!e||e.type!=='teksite'||!TS3.grp)return r;try{const cur=e.phase==='talk'&&e.talk?e.talk.lines[e.talk.i]:null,spk=cur?cur[0]:null,hz=typeof TSF!=='undefined'&&tsfOn()?TSF.hz:G3HZ;let i=0;
  const tu=(n,z,q,yz)=>{const o=g3E.map.get(n);if(!o||!o.c32||o.used!==G3.frame||!o.grp.visible)return;const s=Math.abs(o.grp.scale.y);n.y37=n.y37===undefined?yz:n.y37+wk37(yz-n.y37)*.12;o.grp.scale.set(s,s,s);o.grp.rotation.order='XYZ';o.grp.rotation.set(0,n.y37,0);o.face=1;q.w=o.c32.n==='rw';npc37(o,n,q);};
  for(const n of e.npcs){i++;const dx=P.x-n.x,dz=hz-n.z,nah=Math.hypot(dx,dz)<240,zu=Math.atan2(-dz,dx),re=spk&&spk===n.n;let q,yz=nah||re?zu:n.face<0?Math.PI+.5:-.5;if(n.dancer){q={art:n.gotFlyer&&Math.floor(T/40+n.t)%5===0?'jubel':'tanz',stil:i*3+Math.floor(takt37()/24)*5,ph:i*.013};if(!re)yz=-Math.PI/2+Math.sin(i*2.1)*.9;}else q={art:re?'red':'steh',stil:i};if(nah||re)q.blick=[P.x,GROUND-P.y+72,hz];tu(n,n.z,q,yz);}
  for(const t of e.tr30||[]){if(t.gone)continue;const o=g3E.map.get(t);if(!o)continue;tu(t,t.z,{art:spk===t.n?'red':t.v>.4?'geh':'steh',v:Math.max(34,(t.v||0)*60),stil:2,blick:t.v>.4?null:[P.x,GROUND-P.y+72,hz]},t.yaw);}
  for(const z of e.zv32||[]){if(z.gone||!z.on||z.st==='photo')continue;tu(z,z.z,{art:z.st==='talk'&&spk===ZV32_N?'red':z.v>.4?(z.st==='flee'?'flucht':'geh'):'steh',v:Math.max(34,(z.v||0)*60),stil:1},z.yaw);}}catch(err){if(!K37.err++)console.warn('Gelände-Leute',err);}return r;};}
// Kleidung der Menge: überwiegend Schwarz, Oliv, Grau, Verwaschenes – Neon nur bei jedem Vierten
const TH37={t:['#1a1a1e','#24262c','#2c3324','#3a3f2c','#2a2f3e','#3c2a2c','#4a4640','#5c5a54','#1e2a2a','#4a3a2c','#6a665c','#2a2030'],h:['#1c1c22','#2a2c34','#3a3c30','#4a4438','#262e3a','#3a2e2a','#30343c','#54503f'],s:['#8a8478','#a49c8a','#6a7080','#7a5a4a','#5a6a58','#8a7a94']};
{const _c=c32Crowd;c32Crowd=function(n,v){const L=_c.apply(this,arguments),r=rigRng(v*53+(n==='rw'?7:0)+3);for(let i=0;i<4;i++)r();const p=a=>a[Math.floor(r()*a.length)],hell=h=>{const c=new T3.Color(h),q={};c.getHSL(q);return q.s>.45&&q.l>.30;};const neon=r()<.26;if(L.c){if(!neon&&hell(L.c.top))L.c.top=p(TH37.t);if((!neon||r()<.6)&&hell(L.c.tee))L.c.tee=r()<.3?p(TH37.s):p(TH37.t);if(hell(L.c.pants)||r()<.4)L.c.pants=p(TH37.h);if(!neon&&hell(L.c.hat)&&r()<.7)L.c.hat=p(TH37.t);}return L;};}
