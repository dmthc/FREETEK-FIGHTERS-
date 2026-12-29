// ================= Stand 3D-35 · Zwischensequenzen, Teil 3: ABLAUF (Zeilen, Schnitte, Kamera, Bild, Untertitel) =================
class Q35{constructor(){this.ev=[];this.sh=[];this.dur=0;this.n=0;}
  at(t,fn){this.ev.push({t,fn});this.dur=Math.max(this.dur,t);return this;}
  // Kamera: {p:[x,y,z], l:Ziel, f:Winkel, p2,l2,f2,d (Fahrt in s), hh (Handkamera), foc (Schärfe auf)} oder Nahaufnahme {cu:Figur, a:Grad von vorn (+ = rechte Seite), d:Abstand, h:Höhe zum Kopf, y,x:Bildausschnitt, f, zu:Heranfahren}
  shot(t,s){this.sh.push({t,s});this.sh.sort((a,b)=>a.t-b.t);return this;}
  end(t){this.dur=Math.max(this.dur,t);return this;}}
let _s35fast=false;
function snd35(k,...a){if(_s35fast)return;try{if(typeof k==='function')k();else if(SFX[k])SFX[k](...a);}catch(e){}}
// kleine Geräusche, die es im Spiel noch nicht gab (selbst berechnet)
const S35S={knock:()=>{sOsc('sine',210,120,.09,.5);sNoise(.05,.28,900,'lowpass',300);},step:()=>sNoise(.05,.07,500,'lowpass',160),shutter:()=>{sNoise(.03,.22,5200,'highpass');setTimeout(()=>sNoise(.04,.16,3600,'highpass'),70);},
  leaf:()=>{sNoise(.22,.16,3400,'bandpass',2200,.7);setTimeout(()=>sNoise(.18,.11,4200,'bandpass',2600,.7),120);},door:()=>{sOsc('sawtooth',90,140,.45,.03);sNoise(.4,.05,700,'bandpass',500,2);},coin:()=>sNoise(.09,.12,2600,'bandpass',1800,1.4),
  drill:()=>{sOsc('sawtooth',160,430,.5,.05,true);sNoise(.5,.05,2400,'bandpass',3000,2);},wood:()=>{sOsc('triangle',240,110,.14,.35);sNoise(.1,.3,700,'lowpass',240);},metal:()=>{sOsc('square',1500,900,.12,.09);sNoise(.1,.22,3200,'bandpass',1800,1.6);},engine:()=>{sOsc('sawtooth',48,82,1.1,.16,true);sNoise(.9,.10,220,'lowpass',420);},puff:()=>sNoise(.35,.09,900,'bandpass',500,.8),glass:()=>{sOsc('sine',2600,2500,.22,.07);sOsc('sine',3900,3800,.16,.04);},siren:()=>{sOsc('square',740,980,.34,.045);setTimeout(()=>sOsc('square',980,740,.34,.045),350);}};
const s35Do=k=>snd35(S35S[k]);
// ---------- Text in Untertitel teilen ----------
function s35Chunk(s){const o=[],sen=s.match(/[^.!?…]+(?:[.!?…]+["“”»)*]*\s*|$)/g)||[s],MX=66;let c='';const cut=w=>{while(w.length>96){let i=w.lastIndexOf(', ',88);if(i<34)i=w.lastIndexOf(' ',84);else i++;if(i<20)break;o.push(w.slice(0,i).trim());w=w.slice(i).trim();}return w;};
  for(const q of sen){if(c&&(c+q).trim().length>MX){o.push(c.trim());c='';}c+=q;c=cut(c);}if(c.trim())o.push(c.trim());return o.length?o:[s];}
const s35ChT=s=>1.25+s.length*.06;
// ---------- Zeile beginnen / beenden ----------
function s35Flush(){const q=S35.q;if(!q)return;_s35fast=true;try{for(const e of q.ev)if(!e.x){e.x=1;try{e.fn();}catch(err){console.warn('Regie',err);}}}finally{_s35fast=false;}for(const h in S35.A){const a=S35.A[h];if(a.vis)a.fin();}S35.q=null;}
function s35Shot(s){S35.shot=s;S35.st=0;S35.cutT=S35.t;const c=S35.cam;c.cur=null;if(!s)return;
  if(s.cu){const a=s35A(s.cu);a.frame(1/60);const p=s35Pt(s.cu),w=a.yaw+0,an=w-(s.a||0)*Math.PI/180,d=s.d||80;const dir=s35V(Math.cos(an),0,-Math.sin(an));c.p0=p.clone().addScaledVector(dir,d);c.p0.y+=s.h||0;c.p1=c.p0.clone().addScaledVector(dir,-(s.zu||0));c.off=s35V(0,s.y||0,0);c.sx=s.x||0;}
  else{const P=v=>typeof v==='function'?s35Pt(v()):s35V(v[0],v[1],v[2]);c.p0=P(s.p);c.p1=s.p2?P(s.p2):c.p0.clone();c.off=s35V(0,s.y||0,0);c.sx=s.x||0;}
  c.a=null;}
function s35Cam(dt){const s=S35.shot,c=S35.cam,C=S35.C;if(!s)return;S35.st+=dt;const d=s.d2||s.dur||(s.cu?7:s.d||6),u0=Math.min(1,S35.st/d),u=s.lin?u0:s.cu?u0:s35Ez(u0);
  C.position.lerpVectors(c.p0,c.p1,u);if(s.fol){const a=s35A(s.fol);if(!s._f)s._f=[a.x,a.z];C.position.x+=(a.x-s._f[0])*(s.fk||1);C.position.z+=(a.z-s._f[1])*(s.fk||1);}
  const T=_s35a;T.copy(s35Pt(s.cu||s.l));if(s.l2)T.lerp(s35Pt(s.l2),u);T.add(c.off);if(!c.a){c.a=T.clone();}else c.a.lerp(T,Math.min(1,dt*(s.lag||5)));
  C.up.set(0,1,0);C.lookAt(c.a);const f=s.f2?s.f+(s.f2-s.f)*u:(s.f||30);const pt=S35.zoomP||1;if(Math.abs(C.fov-f*pt)>.001){C.fov=f*pt;}C.updateProjectionMatrix();
  if(c.sx){_s35b.set(1,0,0).applyQuaternion(C.quaternion);C.position.addScaledVector(_s35b,c.sx);}
  const h=(s.hh===undefined?.22:s.hh)*Math.PI/180*Math.min(1.6,f/28),t=S35.t+S35.cutT*3;C.rotateX((Math.sin(t*1.13)+.6*Math.sin(t*2.31+1)+.25*Math.sin(t*5.7))*h*.5);C.rotateY((Math.sin(t*.87+2)+.6*Math.sin(t*1.93)+.25*Math.sin(t*6.3+1))*h*.5);if(S35.shake>0){C.rotateX((Math.random()-.5)*S35.shake*.02);C.rotateZ((Math.random()-.5)*S35.shake*.02);S35.shake*=.9;if(S35.shake<.02)S35.shake=0;}
  if(s.roll)C.rotateZ(s.roll);C.updateMatrixWorld(true);
  // Schärfe: auf die gezeigte Person bzw. den Blickpunkt
  const F=s.foc?s35Pt(s.foc):c.a;_s35b.copy(F).sub(C.position);C.getWorldDirection(_s35c);const z=Math.max(20,_s35b.dot(_s35c));S35.fz=S35.fz&&S35.st>.05?S35.fz+(z-S35.fz)*Math.min(1,dt*4):z;S35.fp=(S35.fp||s35V(0,0,0)).copy(F);}
const _s35a=T3?new T3.Vector3():null,_s35b=T3?new T3.Vector3():null,_s35c=T3?new T3.Vector3():null;
// ---------- Licht folgt dem Geschehen ----------
function s35Lit(){const L=S35.L,c=S35.fp||S35.cam.a,C=S35.C;const sp=Math.max(150,Math.min(420,S35.fz*Math.tan(C.fov*Math.PI/360)*1.78*1.5+60)),k=L.key,q=Math.round;k.target.position.set(q(c.x/6)*6,0,q(c.z/6)*6);k.position.copy(k.target.position).addScaledVector(S35.kd,620);const sc=k.shadow.camera;if(sc.right!==sp){sc.left=-sp;sc.right=sp;sc.top=sp;sc.bottom=-sp;sc.near=20;sc.far=1500;sc.updateProjectionMatrix();}
  L.rim.target.position.copy(c);L.rim.position.copy(c).addScaledVector(S35.rd||s35V(-.4,.6,-1),500);
  const P=S35.pl||[];L.p.forEach((l,i)=>{const p=P[i];if(!p){l.intensity=0;return;}const pos=typeof p[3]==='function'?p[3]():p[3];if(!pos){l.intensity=0;return;}l.color.set(p[0]);l.distance=p[2];let f=1;if(p[4]==='flacker')f=.92+.08*Math.sin(S35.t*31)+(Math.sin(S35.t*2.3)>.985?-.5:0);else if(p[4]==='blink')f=Math.sin(S35.t*8)>0?1:.06;else if(typeof p[4]==='function')f=p[4]();l.intensity=p[1]*f;l.position.set(pos[0]===undefined?pos.x:pos[0],pos[1]===undefined?pos.y:pos[1],pos[2]===undefined?pos.z:pos[2]);});
  if(S35.xl){const x=S35.xl(S35.t);const l=L.p[3];if(x){l.color.set(x[0]);l.intensity=x[1];l.distance=x[2];l.position.set(x[3][0],x[3][1],x[3][2]);}else l.intensity=0;}
  // weiches Aufhell-Licht nahe der Kamera, damit Gesichter lesbar bleiben
  _s35b.copy(C.position).sub(c);const d=_s35b.length();_s35b.normalize();_s35c.set(-_s35b.z,0,_s35b.x).multiplyScalar(S35.fs||1);L.face.position.copy(c).addScaledVector(_s35b,Math.min(105,d*.8)).addScaledVector(_s35c,62);L.face.position.y+=34;L.face.intensity=S35.fk===undefined?.55:S35.fk;}
// ---------- Bild ----------
function s35Draw(){const e=ev,c=wx;s35Init();G3.frame++;G3.t+=1/60;if(!S35.C){S35.C=new T3.PerspectiveCamera(30,16/9,2.5,9000);S35.C.layers.enable(1);}
  const n=S35.t,dt=Math.max(0,Math.min(.1,n-(S35.dT===undefined?n:S35.dT)));S35.dT=n;
  c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,wb.width,wb.height);c.restore();
  const ls=Object.values(S35.A);for(const a of ls)a.frame(dt||1/60);if(S35.upd)S35.upd(S35.t,dt);for(const f of S35.tk||[])f(S35.t,dt);
  s35Cam(dt||1/60);s35Lit();
  // Figuren weit weg: gröberes Modell
  for(const a of ls)if(a.vis&&a.o){const w=C32S35(a);if(a.lo!==w){a.lo=w;c32SetLod(a.o,w);}}
  const f=G3.fx,fx=S35.fx||{};f.hue=0;f.warp=0;f.red=fx.red||0;f.chrom=fx.chrom||0;f.sat=fx.sat===undefined?1.06:fx.sat;f.bloom=fx.bloom===undefined?.42:fx.bloom;f.vign=fx.vign===undefined?.42:fx.vign;
  const u1=U3.uRc1.value.getHex(),u2=U3.uRc2.value.getHex(),rk=U3.uRimK.value,ru=U3.uRim.value.getHex(),gy=G3.gy;U3.uRc1.value.set(fx.r1||'#ffb070');U3.uRc2.value.set(fx.r2||'#6f8fff');U3.uRimK.value=fx.rim===undefined?.42:fx.rim;U3.uRim.value.setHex(0x8fa4ff);
  const cam=G3.rp.camera,cc=G3.R.getClearColor(new T3.Color()),ca=G3.R.getClearAlpha();G3.R.setClearColor(S35.sc.fog.color,1);G3.rp.scene=S35.sc;G3.rp.camera=S35.C;PP.s35=1;try{g3Render();}finally{PP.s35=0;G3.R.setClearColor(cc,ca);G3.rp.scene=G3.scene;G3.rp.camera=cam;U3.uRc1.value.setHex(u1);U3.uRc2.value.setHex(u2);U3.uRimK.value=rk;U3.uRim.value.setHex(ru);G3.gy=gy;}
  S35.drew=1;}
function C32S35(a){_s35b.set(a.x,a.y+60,a.z).sub(S35.C.position);const d=_s35b.length()*Math.tan(S35.C.fov*Math.PI/360);return d<95?0:d<260?1:2;}
{const _pd=ppDofState;ppDofState=function(scene,cam){if(PP.s35){const D=PP.dof,z=S35.fz||300,s=S35.shot||{},w=z*Math.tan(cam.fov*Math.PI/360);D.focus=z;const k=s.dof===undefined?Math.max(0,Math.min(1,(150-w)/110)):s.dof;D.f0=z+26+w*.35;D.f1=D.f0+110+w*3.2;D.k=PP.useDof?k:0;return;}return _pd(scene,cam);};}
// ---------- Ablauf ----------
function s35Begin(e){if(S35.cur===e)return;const l=S35.cur;S35.cur=e;{buildStoryBG();s35Init();S35.q=null;S35.id=e.id;S35.key='';S35.t=S35.t||0;for(const h in S35.A){const a=S35.A[h];for(const m of a.items)s35Hide(m);a.reset();if(a.o)a.o.grp.visible=false;}S35.tk=[];S35.upd=null;S35.xl=null;S35.rec=0;S35.fx={};S35.fk=.55;S35.shot=null;S35.fade=1;S35.fadeV=-1.9;S35.black=0;S35.shake=0;const R=R35S[e.id];if(R.set)s35Set(R.set);if(R.init)R.init();}}
// Umbauten kurz vor einem Schnitt geschehen genau im Schnitt – sonst zucken die Figuren noch im alten Bild
function schnitt36(q){let n=0;for(const s of q.sh)if(s.t>.09)for(const e of q.ev)if(e.t<s.t&&e.t>=s.t-.12){e.t=s.t;n=1;}if(n)q.ev.sort((a,b)=>a.t-b.t);}
// vor dem Schnitt alle Haltungen einmal berechnen, damit die Kamera die neuen Orte kennt
function probe36(){for(const h in S35.A){const a=S35.A[h];a.gl36=null;if(a.vis)a.frame(0);}if(S35.upd)S35.upd(S35.t,0);for(const f of S35.tk||[])if(!f.x)f(S35.t,0);}
function s35Line(e){const l=e.S.L[e.li],k=l&&l.fxShow?'fx':e.id+':'+e.li;if(k===S35.key)return;s35Flush();S35.key=k;S35.lt=0;S35.ci=0;S35.ct=0;S35.ch=null;if(!l)return;if(l[1]){const t=lineText(l);S35.ch=s35Chunk(t);}
  if(k==='fx')return;const R=R35S[e.id],fn=R[e.li];S35.q=new Q35();if(fn)try{fn(S35.q,l,e);}catch(err){console.warn('Regie '+k,err);}S35.q.ev.sort((a,b)=>a.t-b.t);schnitt36(S35.q);}
function s35Tick(){const e=ev,dt=1/60;s35Begin(e);s35Line(e);S35.t+=dt;S35.lt+=dt;e.t++;const l=e.S.L[e.li],q=S35.q;
  if(S35.fade>0||S35.fadeV>0){S35.fade=Math.max(0,Math.min(1,S35.fade+S35.fadeV*dt));}
  if(q){for(const x of q.ev)if(!x.x&&x.t<=S35.lt){x.x=1;try{x.fn();}catch(err){console.warn('Regie',err);}}const neu=q.n<q.sh.length&&q.sh[q.n].t<=S35.lt;if(neu){for(const h in S35.A){const a=S35.A[h];if(a.vis)a.tick(dt);}try{probe36();}catch(err){console.warn('Regie',err);}while(q.n<q.sh.length&&q.sh[q.n].t<=S35.lt){s35Shot(q.sh[q.n].s);q.n++;}q.tk=1;}else q.tk=0;}
  if(!q||!q.tk)for(const h in S35.A){const a=S35.A[h];if(a.vis)a.tick(dt);}
  // Untertitel und Mundbewegung
  let done=true;if(S35.ch){S35.ct+=dt;const c=S35.ch[S35.ci],T0=dauer36(c);const sp=l[0];if(sp!=='n'&&redet36(c)){const a=S35.A[sp];if(a)a.talk=.1;}
    if(S35.ct>T0){if(S35.ci<S35.ch.length-1){S35.ci++;S35.ct=0;}}done=S35.ci===S35.ch.length-1&&S35.ct>T0+.35;e.ch=S35.ci===S35.ch.length-1?9999:0;}
  if(e.act){e.act.t++;if(S35.lt>=Math.max(q?q.dur:0,1)+.05){const A=ACTS[e.act.n];if(A&&A.end)A.end(e);e.act=null;dlgNext();}return;}
  if(l&&!l.c&&!l.fx&&!l.fxShow&&l[1]&&done&&S35.lt>=(q?q.dur:0)&&!S35.halt)dlgNext();
  else if(l&&l.fx&&!l.c&&S35.lt>3.4+(l.note?1.6:0)&&!S35.halt)dlgNext();
  if(l&&l.fxShow&&S35.lt>4.4&&!S35.halt)dlgTapFx();}
{const _u=updDlg;updDlg=function(){if(!s35Is(ev))return _u.apply(this,arguments);try{s35Tick();}catch(err){S35.on=false;console.error('Zwischensequenz',err);}};}
{const _t=dlgTap;dlgTap=function(){const e=ev;if(s35Is(e)&&S35.cur===e){if(S35.lt<.18)return;const l=e.S.L[e.li];if(S35.ch&&!e.act&&l&&!l.c){if(S35.ci<S35.ch.length-1){S35.ci++;S35.ct=0;return;}e.ch=9999;e.t=99;dlgNext();return;}}return _t.apply(this,arguments);};}
{const _d=drawDlgScene;drawDlgScene=function(){if(s35Is(ev)){try{if(S35.cur!==ev)s35Tick();s35Draw();G3.drew=true;return;}catch(err){S35.on=false;PP.s35=0;console.error('Zwischensequenz',err);}}return _d.apply(this,arguments);};}
// ---------- Vollbreite auf dem Handy: das Bild füllt den Schirm, oben und unten wird wie im Kino beschnitten ----------
const F35={k:1,cut:0};
function s35Fit(on){const st=$('stage');if(!st)return;let k=1;if(on){const vw=innerWidth,vh=innerHeight,w=st.clientWidth;if(vw>vh&&w>0)k=Math.max(1,Math.min(1.235,vw/w));}
  if(k!==F35.k){F35.k=k;const o=k>1.002;st.classList.toggle('kino35',o);const g=$('g3d'),c=$('c');for(const q of[g,c])q.style.transform=o?'scale('+k.toFixed(4)+')':'';}F35.cut=(k-1)/2/k*720;}
{const s=document.createElement('style');s.textContent='#stage.kino35{overflow:visible;border-radius:0;box-shadow:none}#stage.kino35 canvas#g3d,#stage.kino35 canvas#c{transform-origin:50% 50%}';document.head.appendChild(s);}
{const _r=render;render=function(){const on=state==='PLAY'&&(s35Is(ev)||(typeof voll37==='function'&&voll37()));if(on||F35.k!==1)s35Fit(on);if(!on&&S35.drew&&!s35Is(ev)){S35.drew=0;S35.cur=null;S35.id=null;S35.q=null;S35.key='';}return _r.apply(this,arguments);};}
window.addEventListener('resize',()=>{F35.k=0;});
// ---------- Untertitel, Balken, Auswahl ----------
function s35HUD(){const e=ev,l=e.S.L[e.li],c=ctx,cut=F35.cut,bar=Math.max(0,58-cut);
  if(S35.fade>0){c.fillStyle='rgba(3,2,8,'+s35Ez(S35.fade).toFixed(3)+')';c.fillRect(0,0,1280,720);}
  if(S35.flash>0){c.fillStyle='rgba(255,255,255,'+(S35.flash*(typeof FLASH_FULL==='undefined'||FLASH_FULL?.75:.25)).toFixed(3)+')';c.fillRect(0,0,1280,720);S35.flash=Math.max(0,S35.flash-.09);}
  if(S35.rec){const y0=cut+Math.max(bar,0)+26;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;for(const[x,y,a,b]of[[80,y0,1,1],[1200,y0,-1,1],[80,690-cut-bar,1,-1],[1200,690-cut-bar,-1,-1]]){c.beginPath();c.moveTo(x+44*a,y);c.lineTo(x,y);c.lineTo(x,y+34*b);c.stroke();}if(Math.floor(S35.t*1.6)%2){c.fillStyle='#ff2030';c.beginPath();c.arc(112,y0+30,9,0,TAU);c.fill();}txt('REC',150,y0+31,14,'#fff');}
  if(bar>0){c.fillStyle='#000';c.fillRect(0,0,1280,bar);c.fillRect(0,720-bar,1280,bar);}
  if(!l)return;const yb=720-Math.max(cut,0)-14;
  if(e.act){if(e.act.t>40)txt(tr('TIPPEN ZUM ÜBERSPRINGEN ▶▶'),1240,yb-18,10,'#c8b8e8','right');return;}
  if(l.fx||l.fxShow){const L=e.fxOut||l.fxShow||[],n=Math.max(1,L.length),h=Math.min(250,52+n*40),y=yb-h-6;c.save();c.globalAlpha=Math.min(1,S35.lt*4);uiPanel(210,y,860,h,'#00e5ff');txt(tr('AUSWIRKUNG'),640,y+27,14,'#00e5ff');const per=(h-50)/n;L.forEach((f,i)=>{const ft=tr(f.t);const F=fitText(ft,810,per-2,17,10);F.ls.forEach((q,k)=>txt(q,640,y+46+per*(i+.5)+(k-(F.ls.length-1)/2)*F.lh,F.sz,f.c));});c.restore();return;}
  if(l.c){const n=l.c.length,bh=n>3?62:72,gap=11,y0=yb-10-n*(bh+gap),a=Math.min(1,e.t/18);e.btns=[];const g=c.createLinearGradient(0,y0-150,0,720);g.addColorStop(0,'rgba(5,2,12,0)');g.addColorStop(1,'rgba(5,2,12,.72)');c.fillStyle=g;c.fillRect(0,y0-150,1280,900);c.save();c.globalAlpha=a;txt(tr('WAS MACHT IHR?'),640,y0-32,22,'#fff200');
    l.c.forEach((o,i)=>{const b={x:150,y:y0+i*(bh+gap),w:980,h:bh,o};e.btns.push(b);uiPanel(b.x,b.y+(1-a)*20,b.w,b.h,'#ffe600');const F=fitText(tr(o.t),b.w-50,bh-12,20,11);F.ls.forEach((q,k)=>txt(q,640,b.y+(1-a)*20+bh/2+(k-(F.ls.length-1)/2)*F.lh,F.sz,'#ffffff'));});c.restore();return;}
  if(!S35.ch)return;const s=S35.ch[S35.ci],who=l[0],nar=who==='n',F=s35Fit2(s),nm=nar?'':SAY_NAME[who],yy=yb-(isTouch?6:4)-F.ls.length*F.lh;
  const g=c.createLinearGradient(0,yy-70,0,720);g.addColorStop(0,'rgba(4,2,10,0)');g.addColorStop(1,'rgba(4,2,10,.62)');c.fillStyle=g;c.fillRect(0,yy-70,1280,800);
  if(nm)txt(nm,640,yy-16,13,SAY_COL[who]);F.ls.forEach((q,i)=>{const o=nar?'italic ':'';c.font=o+'700 '+F.px+'px '+TXTR_F;c.textAlign='center';c.textBaseline='middle';c.lineWidth=Math.max(4,F.px/6);c.strokeStyle='rgba(6,2,14,.85)';c.lineJoin='round';c.strokeText(q,640,yy+F.lh*(i+.5));c.fillStyle=nar?'#e6dcff':'#ffffff';c.fillText(q,640,yy+F.lh*(i+.5));});}
{const _h=drawDlgHUD;drawDlgHUD=function(){if(s35Is(ev)&&S35.cur===ev)return s35HUD();return _h.apply(this,arguments);};}
// Outfitwechsel: Figuren der Zwischensequenz neu anziehen
{const _fr=fit32Refresh;fit32Refresh=function(h){const r=_fr.apply(this,arguments);const o=S35.F[h];if(o){if(o.grp.parent)o.grp.parent.remove(o.grp);delete S35.F[h];if(S35.A[h]){S35.A[h].o=null;S35.A[h].lo=undefined;}}return r;};}

// Zweizeiler ausgewogen umbrechen (kein einzelnes Wort in der zweiten Zeile)
function s35Fit2(s){const b=isTouch?31:28,F=fitTextR(s,1060,84,b,18);if(F.ls.length!==2||F.ls[1].length>F.ls[0].length*.55)return F;for(let w=620;w<1060;w+=60){const G=fitTextR(s,w,84,b,18);if(G.px===F.px&&G.ls.length===2)return G;}return F;}
