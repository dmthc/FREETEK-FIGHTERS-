// ================= Stand 3D-32 · Teil J: REGIE – STORY-KAMERA, SPRECHENDE PORTRÄTS, AUSWAHL IM FELD =================
// Vorher: In den Dialogen standen die Figuren klein im Bild, das Porträt war ein weit entferntes Standbild, die Auswahl-Knöpfe
// lagen über den Figuren. Jetzt: Kamera fährt an den Sprecher heran (mit leichter Parallaxe und Tiefenunschärfe), das Porträt ist
// eine lebende 3D-Großaufnahme mit Lippenbewegung und Mimik, die Auswahl sitzt unten im Feld – bei der Heldenwahl kann man die
// Figur direkt antippen.
const J32={on:true,sc:null,cam:null,rt:null,bg:null,figs:{},who:null,key:'',t:0,sh:0,par:0,cx:0,cy:0,cz:0,SZ:384,st:{}};
// ---------- Kamera ----------
{const _uc=updDlgCam;updDlgCam=function(e){let s3=false;try{s3=J32.on&&G3.on&&e.S&&st3Has(e.S.bg);}catch(_){}if(!s3)return _uc(e);
  if(!e.cam)e.cam={f:2,x:W/2};const l=e.S.L[e.li],sp=l&&l[0],see=h=>DLGA[h].vis&&!((e.t||0)>4&&STA.curS===e&&STA.figs[h]&&!STA.figs[h].grp.visible),V=Object.keys(DLGA).filter(see),a=sp&&DLGA[sp]&&see(sp)?DLGA[sp]:null;
  const fit=(hs,m,hi)=>{let x0=1e9,x1=-1e9;for(const h of hs){x0=Math.min(x0,DLGA[h].x);x1=Math.max(x1,DLGA[h].x);}return{f:clamp(1280/Math.max(80,x1-x0+m*2),2,hi),x:(x0+x1)/2};};
  let tf=2,tx=W/2,par=0;const pick=l&&(l.c||l.fx||l.fxShow);
  if(e.act){const M=V.filter(h=>DLGA[h].mv),q=M.length&&M.length<4?fit(M,120,2.9):null;if(q){tf=q.f;tx=q.x;}}
  else if(a&&!pick){let mx=a.x,near=null;for(const h of V)if(h!==sp){const d=Math.abs(DLGA[h].x-a.x);if(d<120&&(near===null||d<Math.abs(near-a.x)))near=DLGA[h].x;}
    if(near!==null)mx=(a.x*2+near)/3;tf=a.mv?3.6:4.9+Math.min(.55,(e.t||0)/900);tx=mx;par=(a.face<0?-1:1)*(34+Math.min(40,(e.t||0)*.08));}
  else if(V.length&&(pick||e.li>0)){const q=fit(V,62,pick?3.7:3.1);tf=q.f;tx=q.x;par=Math.sin((e.t||0)*.008)*22;}
  else{par=Math.sin((e.t||0)*.006)*26;tf=2+Math.min(.18,(e.t||0)/1400);}
  const k=e.camCut?1:.085;e.camCut=0;e.cam.f+=(tf-e.cam.f)*k;e.cam.x+=(tx-e.cam.x)*k;J32.par+=(par-J32.par)*.05;};}
{const _dr=dlgCamRect;dlgCamRect=function(){const e=ev;let s3=false;try{s3=J32.on&&G3.on&&st3Has(e.S.bg);}catch(_){}if(!s3)return _dr();const l=e.S.L[e.li],top=dlg32Top(e,l);
  const f=e.cam.f,sw=1280/f,sh=720/f,k=clamp((f-2)/.5,0,1);let sx=e.cam.x-sw/2;if(sw>=W)sx=(W-sw)/2;else sx=clamp(sx,-20*k,W-sw+20*k);
  // Füße sitzen auf der Feldkante; ganz nah: Kopf bekommt Luft, die Füße dürfen hinter das Feld
  const y0=236-Math.max((top+8)/f,top<440?84:96),y1=clamp(236-470/f,0,H-sh);J32.ty=J32.ty===undefined?y0:J32.ty+(y0-J32.ty)*.12;return{sx,sy:y1+(J32.ty-y1)*k,sw,sh};};}
// ---------- Auswahl im Feld ----------
function dlg32Top(e,l){if(!l||!l.c)return DLG_P.y;const n=l.c.length,rows=n>3?Math.ceil(n/2):n;return Math.min(DLG_P.y,708-(60+rows*86));}
{const _dh=drawDlgHUD;drawDlgHUD=function(){const e=ev,l=e&&e.S&&e.S.L[e.li];if(!J32.on||!l)return _dh();
  if(l.c&&!e.act){const n=l.c.length,two=n>3,rows=two?Math.ceil(n/2):n,y=dlg32Top(e,l),hh=708-y,pick=!!(l.c[0]&&l.c[0].pick);uiPanel(DLG_P.x,y,DLG_P.w,hh,'#ff2f7a');
    txt(tr(pick?'WER GEHT VORNE RAUS?':'WAS MACHT IHR?'),640,y+32,20,'#fff200');e.btns=[];const x0=DLG_P.x+24,bw=two?(DLG_P.w-48-16)/2:DLG_P.w-48,bh=74,y1=y+58,on=e.t>=24;
    l.c.forEach((o,i)=>{const c=two?i%2:0,r=two?i>>1:i,b={x:x0+c*(bw+16),y:y1+r*(bh+12),w:bw,h:bh,o};e.btns.push(b);const col=pick?(HERO[o.pick]&&HERO[o.pick].col)||'#ffe600':'#ffe600',sel=pick&&o.pick===hero;
      ctx.save();ctx.globalAlpha=on?1:.55+.45*e.t/24;uiPanel(b.x,b.y,b.w,b.h,col);
      if(sel){ctx.save();ctx.globalAlpha=.16+.08*beatPulse();ctx.fillStyle=col;rrPath(ctx,b.x+2,b.y+2,b.w-4,b.h-4,14);ctx.fill();ctx.restore();}
      if(pick){const ps=bh-12;ctx.save();rrPath(ctx,b.x+7,b.y+6,ps,ps,12);ctx.clip();drawPortrait(ctx,o.pick,b.x+7,b.y+6,ps);ctx.restore();txt(HERO[o.pick].name,b.x+ps+22,b.y+24,17,col,'left');
        const s=tr(attStr(o.pick));let fs=11;ctx.font=fs+'px '+FONT;while(fs>7&&ctx.measureText(s).width>b.w-ps-40){fs--;ctx.font=fs+'px '+FONT;}txt(s,b.x+ps+22,b.y+52,fs,'#ffffff','left');}
      else{const F=fitText(tr(o.t),b.w-50,bh-14,19,11);F.ls.forEach((q,k)=>txt(q,b.x+b.w/2,b.y+bh/2+(k-(F.ls.length-1)/2)*F.lh,F.sz,'#ffffff'));}ctx.restore();});
    if(pick){try{dlg32Tags(e,l);}catch(_){}}return;}
  const who=l[0],live=J32.live===who&&who&&who!=='n'&&!e.act&&!l.fx&&!l.fxShow&&!l.c;if(!live)return _dh();
  // Porträtfeld: das 2D-Bild bekommt ein Loch, darunter liegt die 3D-Großaufnahme
  const dp=drawPortrait;drawPortrait=function(c,w2,x,y,s){if(c===ctx&&w2===who){c.save();c.clearRect(x,y,s,s);if(TOUR.dead[w2])portraitKO(c,x,y,s);c.restore();}else dp.apply(this,arguments);};try{_dh();}finally{drawPortrait=dp;}};}
// Namen über den Figuren bei der Heldenwahl; Antippen einer Figur wählt sie
function dlg32Scr(e,x){const r=e.cam.f>2.001?dlgCamRect():{sx:0,sy:0,sw:640,sh:360};return{x:(x-r.sx)*1280/r.sw,y:h=>(h-r.sy)*720/r.sh,k:1280/r.sw};}
function dlg32Tags(e,l){for(const o of l.c){const a=DLGA[o.pick];if(!a||!a.vis)continue;const q=dlg32Scr(e,a.x),y=q.y(a.headY||150)-12;txt(HERO[o.pick].name,q.x,y,12,o.pick===hero?HERO[o.pick].col:'#ffffff');if(o.pick===hero&&Math.floor(T/20)%2)txt('▼',q.x,y+15,9,HERO[o.pick].col);}}
{const _dt=dlgTap;dlgTap=function(bx,by){const e=ev,l=e&&e.S&&e.S.L[e.li];if(J32.on&&G3.on&&l&&l.c&&l.c[0]&&l.c[0].pick&&!e.act&&e.t>=24&&by*2<dlg32Top(e,l)){let best=null,bd=70;for(const o of l.c){const a=DLGA[o.pick];if(!a||!a.vis)continue;const d=Math.abs(dlg32Scr(e,a.x).x-bx*2);if(d<bd){bd=d;best=o;}}if(best){chooseOpt(best);return;}}return _dt(bx,by);};}
// ---------- Bühne für die Großaufnahme ----------
const J32BG=`varying vec2 vUv;uniform vec3 uA;uniform float uT,uP;
void main(){vec2 p=vUv-vec2(.5,.56);float r=length(p*vec2(1.0,.92));vec3 d=vec3(.030,.016,.062);
 vec3 c=mix(uA*.46+d,d,smoothstep(.04,.66,r));
 float a=atan(p.y,p.x);float ray=pow(max(0.0,sin(a*7.0+uT*.35)),6.0)*smoothstep(.10,.5,r)*.10;c+=uA*ray*(0.6+uP);
 float ring=smoothstep(.012,.0,abs(r-(.30+uP*.03)))*.16;c+=uA*ring;
 c*=1.0-.55*smoothstep(.42,.74,length(vUv-.5));gl_FragColor=vec4(c,1.0);}`;
function j32Init(){if(J32.sc)return true;if(!G3.ok||!T3)return false;const S=J32.sc=new T3.Scene();
  S.add(new T3.HemisphereLight(0x8f94e8,0x3a2230,.52));
  const k=J32.k=new T3.DirectionalLight(0xfff0e0,1.02);k.position.set(-150,190,330);S.add(k);S.add(k.target);
  const f=J32.f=new T3.DirectionalLight(0xa8b4ff,.26);f.position.set(300,40,260);S.add(f);
  const r1=J32.r1=new T3.DirectionalLight(0xff2f7a,.7);r1.position.set(-320,150,-260);S.add(r1);const r2=J32.r2=new T3.DirectionalLight(0x00e5ff,.55);r2.position.set(320,130,-260);S.add(r2);
  J32.cam=new T3.PerspectiveCamera(20,1,10,2000);J32.cam.layers.enableAll();
  const m=J32.bg=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.ShaderMaterial({uniforms:{uA:{value:new T3.Color(0xff2f7a)},uT:{value:0},uP:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy*2.0,.9999,1.0);}',fragmentShader:J32BG,depthWrite:false,depthTest:false}));m.frustumCulled=false;m.renderOrder=-50;S.add(m);
  J32.blit=new T3.ShaderMaterial({uniforms:{tD:{value:null}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}',fragmentShader:'uniform sampler2D tD;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(tD,vUv).rgb,1.0);}',depthWrite:false,depthTest:false});return true;}
function j32Rt(n){const R=G3.R;if(!J32.rt||J32.rt.width!==n){if(J32.rt)J32.rt.dispose();J32.rt=new T3.WebGLRenderTarget(n,n,{samples:R.capabilities.isWebGL2?4:0,minFilter:T3.LinearFilter,magFilter:T3.LinearFilter,generateMipmaps:false});}return J32.rt;}
function j32Fig(h){let o=J32.figs[h];if(o)return o;const D=act3Des(h);if(!D)return null;o=fig3New(D,undefined,{face:1});o.mesh.castShadow=false;return J32.figs[h]=o;}
const _j32v=T3?new T3.Vector3():null,_j32w=T3?new T3.Vector3():null;
// Figur für die Großaufnahme aufstellen: Körper dreiviertel zum Text gedreht, Kamera folgt dem Kopf weich
function j32Set(o,h,pose,turn,tight){fig3Pose(o,pose,false);fig3HideItems(o);fig3Place(o,0,GROUND,0,1,1);o.grp.rotation.set(0,0,0);o.grp.rotation.y=-Math.PI/2+turn;o.grp.scale.set(1,1,1);o.grp.visible=true;if(o.c32)c32SetLod(o,0);fig3Flash(o,0);fig3Tint(o,0);
  o.grp.updateMatrixWorld(true);const hb=o.bones[2];hb.getWorldPosition(_j32v);const hs=o.hs||1,hh=o.c32?((o.P.neckL||0)+2*(o.P.headRy||6))*.5:((o.P.neckL||0)+(o.P.headRy||6));_j32w.set(0,hh*hs,0).applyQuaternion(hb.getWorldQuaternion(_c32q));_j32w.add(_j32v);
  const kj=h==='jess',sz=(tight||11.8)*hs*(kj?1.20:1);/* Jess etwas weiter und tiefer: das Oberteil bleibt im Bild */return{x:_j32w.x,y:_j32w.y-sz*(kj?.43:.20),z:_j32w.z,s:sz};}
function j32Render(o,q,col,n,snap){const R=G3.R,rt=j32Rt(n),S=J32.sc,c=J32.cam;const k=snap||J32.fresh?1:.14;J32.fresh=0;J32.cx+=(q.x-J32.cx)*k;J32.cy+=(q.y-J32.cy)*k;J32.cz+=(q.z-J32.cz)*k;
  const d=q.s/Math.tan(10*Math.PI/180);c.position.set(J32.cx,J32.cy+1.2,J32.cz+d);c.lookAt(J32.cx,J32.cy,J32.cz);c.near=Math.max(5,d-60);c.far=d+120;c.updateProjectionMatrix();c.updateMatrixWorld();
  const u=J32.bg.material.uniforms;u.uA.value.set(col);u.uT.value=G3.t||0;u.uP.value=snap?.2:beatPulse();J32.r1.color.set(col);
  const par=o.grp.parent,c1=U3.uRc1.value.getHex(),c2=U3.uRc2.value.getHex(),rk=U3.uRimK.value,sh=R.shadowMap.enabled,ac=R.autoClear;S.add(o.grp);U3.uLdr.value=1;U3.uRc1.value.set(col);U3.uRc2.value.setHex(0x00e5ff);U3.uRimK.value=.55;R.shadowMap.enabled=false;
  const rb=o.mat.userData&&o.mat.userData.u&&o.mat.userData.u.uRimB,rb0=rb?rb.value:0;if(rb)rb.value=1;
  try{R.setRenderTarget(rt);R.autoClear=true;R.render(S,c);}finally{S.remove(o.grp);if(par)par.add(o.grp);U3.uLdr.value=0;U3.uRc1.value.setHex(c1);U3.uRc2.value.setHex(c2);U3.uRimK.value=rk;R.shadowMap.enabled=sh;R.autoClear=ac;if(rb)rb.value=rb0;R.setRenderTarget(null);}
  return rt;}
// Bild an eine Stelle der 3D-Leinwand legen (Koordinaten wie im 1280×720-Bild)
function j32Blit(rt,x,y,w,h){const R=G3.R,ac=R.autoClear;J32.blit.uniforms.tD.value=rt.texture;R.autoClear=false;R.setRenderTarget(null);R.setViewport(x,720-y-h,w,h);R.setScissor(x,720-y-h,w,h);R.setScissorTest(true);try{ppDraw(J32.blit,null);}finally{R.setScissorTest(false);R.setViewport(0,0,1280,720);R.setScissor(0,0,1280,720);R.autoClear=ac;}}
// lebende Großaufnahme des Sprechers
function j32Live(){J32.live=null;const e=ev;if(!J32.on||!e||e.type!=='dlg'||e.act)return;const l=e.S.L[e.li],who=l&&l[0];if(!Array.isArray(l)||!who||who==='n'||!l[1])return;if(!j32Init())return;const o=j32Fig(who);if(!o||!o.face3)return;
  if(J32.who!==who){J32.who=who;J32.fresh=1;J32.sh=0;}J32.sh++;
  const s=(who.charCodeAt(0)%7)*.37,typing=e.ch<lineText(l).length,pp=g3SmoothPose(o,(ACT3.talk||ACT3.listen)(J32.sh,s,{}),.2),A=STA.figs[who],ex=Object.assign({},A&&A.ex32||{});
  const ph=Math.floor((T+s*10)/5)%6;ex.mouth=typing?(ex.mouth==='laugh'?(ph%2?'laugh':'open'):['talk','open','closed','talk','o','open'][ph]):(ex.mouth&&ex.mouth!=='talk'&&ex.mouth!=='open'&&ex.mouth!=='o'?ex.mouth:'closed');
  fig3Expr(o,ex);if(o.c32){const t=J32.sh*.017,b=J32.cam?c32Blick(o,J32.cam.position,.34,.62):[0,0];o.c32.look=[b[0]+Math.sin(t*1.7+s)*.04+(Math.floor(t*.6+s)%5===0?.16:0),b[1]+Math.sin(t*1.1)*.03];}
  const q=j32Set(o,who,pp,.44+Math.sin(J32.sh*.013+s)*.05);const D=DLG_P,ps=186,px=D.x+20,py=D.y+(D.h-ps)/2;
  const n=Math.max(192,Math.min(512,Math.round(ps*(G3.pr||1)*1.35/32)*32));j32Blit(j32Render(o,q,SAY_COL[who]||'#ff2f7a',n),px,py,ps,ps);J32.live=who;}
{const _fe=fig3Expr;fig3Expr=function(o,ex){if(o)o.ex32=ex;return _fe(o,ex);};}
// ---------- Kulisse: Parallaxe, Tiefenunschärfe, Licht auf den Sprecher ----------
function j32Lamp(st){const S=ST3.scene;if(!S)return;if(!J32.lamp){const l=J32.lamp=new T3.PointLight(0xffe2c4,0,260,1.5);S.add(l);const b=J32.lampB=new T3.PointLight(0xff2f7a,0,240,1.5);S.add(b);}const e=ev,l=e&&e.type==='dlg'&&e.S.L[e.li],sp=l&&l[0],a=sp&&st&&st.actors&&st.actors.find(q=>q.h===sp);
  const k=a?1:0;J32.lk=(J32.lk||0)+(k-(J32.lk||0))*.1;if(a){J32.lx=J32.lx===undefined?a.x:J32.lx+(a.x-J32.lx)*.2;J32.lf=a.face||1;J32.lampB.color.set(SAY_COL[sp]||'#ff2f7a');}
  J32.lamp.position.set((J32.lx||0)+(J32.lf||1)*46,118,96);J32.lamp.intensity=J32.lk*1.25;J32.lampB.position.set((J32.lx||0)-(J32.lf||1)*44,96,-52);J32.lampB.intensity=J32.lk*(1.1+beatPulse()*.5);}
{const _ds=drawStory3D;drawStory3D=function(st,rect){const dx=G3.camDX,d=J32.on&&ev&&ev.type==='dlg';if(d&&G3.ok){st3Init();G3.camDX=J32.par*(rect?rect.sh/180:1);try{j32Lamp(st);}catch(_){}PP.j32=rect?clamp((1280/rect.sw-2.2)/1.6,0,1):0;}else{PP.j32=0;if(J32.lamp){J32.lk=0;J32.lamp.intensity=J32.lampB.intensity=0;}}
  try{return _ds.apply(this,arguments);}finally{G3.camDX=dx;PP.j32=0;if(d&&G3.ok){try{j32Live();}catch(e){if(!J32._e){J32._e=1;console.warn('Großaufnahme',e);}J32.live=null;G3.R.setRenderTarget(null);}}}};}
{const _pd=ppDofState;ppDofState=function(scene,cam){const D=PP.dof;if(PP.useDof&&PP.j32>.02&&scene!==G3.scene){const G=ST3.curG;if(G&&!G.userData.pp32){G.userData.pp32=1;G.traverse(o=>{o.userData.ppBg=1;});}D.focus=cam.position.z;D.f0=D.focus+44;D.f1=D.focus+300;D.k=PP.j32;return;}
  D.f1=D.f1===undefined?1000:D.f1;return _pd(scene,cam);};}
// ---------- Standbilder (Leben-Anzeige, Auswahl, Abspann): gleiche Bühne, gleiche Nähe ----------
{const _p3=port3;port3=function(h){if(_port3[h])return _port3[h];try{if(j32Init()&&DES[h]){const D=act3Des(h)||DES[h],o=spr3Fig(DES[h],h);if(o&&o.c32){fig3Expr(o,{mouth:'closed'});const pq=ACT3.listen(0,0,{}),q=j32Set(o,h,pq,.40,10.6),n=320;_j32v.set(q.x,q.y+1.2,q.z+q.s/Math.tan(10*Math.PI/180));o.c32.look=c32Blick(o,_j32v,.34,.62);for(let i=0;i<14;i++){o.c32.bl=0;o.c32.blT=99;c32Face(o);}const rt=j32Render(o,q,(HERO[h]&&HERO[h].col)||SAY_COL[h]||'#ff2f7a',n,true),buf=new Uint8Array(n*n*4);J32.fresh=1;
    G3.R.readRenderTargetPixels(rt,0,0,n,n,buf);const cv2=document.createElement('canvas');cv2.width=cv2.height=n;const x=cv2.getContext('2d'),im=x.createImageData(n,n);for(let y=0;y<n;y++)im.data.set(buf.subarray((n-1-y)*n*4,(n-y)*n*4),y*n*4);x.putImageData(im,0,0);o.grp.rotation.set(0,0,0);return _port3[h]=cv2;}}}catch(e){if(!J32._p){J32._p=1;console.warn('Porträt',e);}}return _p3(h);};}
{const _dp=drawPortrait;drawPortrait=function(c,who,x,y,s){if(G3.ok&&(HERO[who]||who==='gio')){const pc=port3(who);if(pc&&pc.width===pc.height){c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(pc,x,y,s,s);if(TOUR.dead[who])portraitKO(c,x,y,s);c.restore();return;}}return _dp(c,who,x,y,s);};}
// Outfitwechsel: auch die Großaufnahme neu anziehen
{const _fr=fit32Refresh;fit32Refresh=function(h){const r=_fr.apply(this,arguments);for(const k of Object.keys(J32.figs))if(k===h||k===h+'A'){const o=J32.figs[k];if(o.grp.parent)o.grp.parent.remove(o.grp);delete J32.figs[k];}J32.who=null;return r;};}
// Figuren auf der Story-Bühne drehen sich weiter zum Zuschauer (Dreiviertel statt Profil): Gesichter sind zu sehen
{const _af=act3Frame;act3Frame=function(){J32.stage=J32.on?1:0;try{return _af.apply(this,arguments);}finally{J32.stage=0;}};
 const _pl=fig3Place;fig3Place=function(o){if(J32.stage&&o&&o.c32&&o.turn3!==undefined&&o.turn3>.45&&o.turn3<.7)o.turn3+=.36;return _pl.apply(this,arguments);};}
// ---------- Boden der freien Kamera: gleiches Material wie die Spielspur (vorher harte Linie bei z = 40) ----------
{const _ff=kcFrontFill;kcFrontFill=function(){const G=_ff();if(G&&!G.userData.g32){G.userData.g32=1;for(const o of G.children)if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.material&&o.material.map){const old=o.material;o.material=ground22(old.map,0xd8cce4);old.dispose();o.position.y=.04;o.position.z-=3;}}return G;};}
// ---------- Ausholen (Brutalo und Co.): pulsierendes rotes Kantenlicht statt flacher roter Fläche ----------
{const _ge=g3Enemy;g3Enemy=function(e){_ge(e);const o=e&&g3E.map.get(e);if(!o||!o.c32)return;const u=o.mat.userData.u;if(!(e.flash>0)&&e.st==='tell'&&!e.dead){const k=.5+.5*Math.sin(T*.42);fig3Flash(o,0);fig3Tint(o,.34+.44*k,[2.1,.16,.22]);if(u.uRimB)u.uRimB.value=1.6+2.4*k;if(u.uRcH)u.uRcH.value.set(1,.12,.18,1);o._tl32=1;}else if(o._tl32){o._tl32=0;if(u.uRimB)u.uRimB.value=1;if(u.uRcH)u.uRcH.value.w=0;}};}
// Treffer-Blitz: die Figur leuchtet hell auf, bleibt aber erkennbar (vorher weiße Schablone)
{const _ff=fig3Flash;fig3Flash=function(o,a,c){if(o&&o.c32&&a>.5&&!(c&&(c[0]<.9||c[1]<.9||c[2]<.9)))a*=.62;return _ff(o,a,c);};}
