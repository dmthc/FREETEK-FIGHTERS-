// ================= Stand 3D-37 · Teil 29: ANKUNFT AUF DEM TEK (Ansage der Crew, dann stürmen die Bullen) =================
// Vorher: alte flache Bilder, vier Mal derselbe Held. Jetzt tanzt die ganze Crew als echte Figuren vor dem Rig, die Kamera geht auf den, der spricht,
// danach rollt die Wanne mit Blaulicht an, die Raver rennen, die Crew stellt sich. Texte, Dauer und Überspringen bleiben gleich.
const AN43={ent:{},off:{jess:[-46,-4],andi:[18,4],dimitri:[-110,2],gio:[82,-2]},e:null,a:null,t:0,cut:0,neu:0};
function wer43(){const e=ev,l=e.phase==='party'&&e.L[e.li];return l?l[0]:null;}
const redet43=e=>{const l=e.L[e.li];return!!(l&&e.ch<lineText(l).length);};
// Deckung hoch, Blick zu den Bullen
function front43(F,K,i){const t=K.uhr*2.1+i,b=Math.sin(t)*.03;F[1]-=.07;F[15]+=.12;F[18]-=.16;F[17]+=.04;F[20]-=.05;rumpf37(F,.16+b,.22,0,.5);for(const s of[1,-1])arm37(F,s,[.42,-.72,.42],[.62,.74,-.12],[.4,.9,-.1],[-.4,0,-.9*s],.94);K.gR=K.gL=1;m35Norm(F);}
function held43(h,i,o,e){const M=M12,A=AN43,f=A.off[h]||[0,0],g=o.grp,sp=wer43(),ich=sp===h,ent=A.ent[h],vz=e.phase==='storm'?0:ich?30:sp?-16:0;ent.z=ent.z===undefined?vz:ent.z+(vz-ent.z)*.07;const X=M.X+f[0],Z=M.hz+f[1]+ent.z,tot=TOUR&&TOUR.dead&&TOUR.dead[h],st=e.phase==='storm',E=XCAM.eye;let q;o.face=1;g.visible=true;g.scale.set(1,1,1);g.rotation.order='XYZ';
  const y0=st?-.10+(i%2?.12:0):ich?Math.atan2(-(E.z-Z),E.x-X)*.75-Math.PI/2*.25:-Math.PI/2+(f[0]<0?.22:-.22);ent.y=ent.y===undefined?y0:ent.y+wk37(y0-ent.y)*(st?.16:.10);g.position.set(X,0,Z);g.rotation.set(0,ent.y,0);fig3Flash(o,0);fig3Tint(o,0);const u=o.mat&&o.mat.userData.u;if(u&&u.uRimB)u.uRimB.value=2.0;fig3HideItems(o);
  if(st)q={art:'steh',stil:0,hak:(F,K)=>front43(F,K,i),ue:.22,blick:[X+300,70,Z],bw:.8};else if(tot)q={art:'steh',stil:1,hak:traurig12};else if(ich)q={art:'red',stil:i*2+1,ue:.35,blick:[E.x,E.y+6,E.z],bw:.8};else{const s=sp&&A.off[sp];q={art:'tanz',stil:(SG37[h]||SG37.andi)[Math.floor(M.t/220+i)%2],ph:i*.02,amp:.95,ue:.4,blick:s&&(M.t+i*57)%170<80?[M.X+s[0],74,M.hz+s[1]]:undefined,bw:.55};}
  q.S=ST37[h]||ST37.dimitri;q.yaw=ent.y;npc37(o,ent,q);const r=ich&&redet43(e),m=Math.sin(M.t*.9)+Math.sin(M.t*.53+1);fig3Expr(o,st?{mouth:i%2?'open':'pain',brow:-.8,eyes:.1}:tot?{mouth:'frown',brow:-.4}:r?{mouth:m>.7?'open':m>-.5?'talk':'closed',brow:.15,raise:.25}:{mouth:ich?'grin':'laugh',eyes:ich?.05:.3,raise:.2});}
ART12.tekin={
  rig(){let r=null;for(const q of rigs)if(!r||q.x<r.x)r=q;return r;},
  start(e){const M=M12,A=AN43,X=M.X,z=M.hz;A.e=null;A.cut=0;A.van=0;A.ent={};A.neu=0;for(const h of HEROES)A.ent[h]={h};P.x=X;M.f1=560;
    raver12([[-34,-100],[44,-90],[-92,-112],[112,-104],[10,-130],[-168,-70],[168,-60],[-206,-34],[130,-20],[-176,10],[214,-90],[-146,-128]].map(q=>({x:X+q[0],z:z+q[1],d:.06,yaw:-Math.PI/2+clamp(-q[0]/260,-.6,.6)})),lvl*13+4);},
  ende(){const w=M12.wanne;if(w){w.g.visible=false;w.g.rotation.y=w.yaw;}},
  tick(e){const M=M12,A=AN43,X=M.X,z=M.hz;if(e.phase!=='storm')return;const t=e.t2||0;
    if(!A.van){A.van=1;A.cut=1;const w=wanne12();w.x=X+760;w.z=z-64;w.zu=1;w.g.rotation.y=Math.PI+.42;A.c=[];for(let i=0;i<7;i++){const k=i===2||i===5?'shield':'cop',q=cop12(k,X+900+i*26,z+[-64,40,-26,70,-46,54,-84][i],Math.PI,{ohne37:0,bl37:.6});q.v43=rnd(3.0,3.7);q.w43=24+i*6;q.z43=X+[172,166,196,186,222,214,206][i];A.c.push(q);}
      const n=enemies.length;spawnEnemy('heli');A.h=enemies[n];if(A.h){A.h.x=X+560;A.h.y=A.h.baseY=118;A.h.face=-1;}}
    const w=M.wanne,u=clamp(t/58,0,1),x1=X+352,q0=Math.pow(1-u,2.2);w.x=x1+430*q0;w.z=z-64-150*q0;if(t<56&&t%2===0)for(let i=0;i<2;i++)rauch8(w.x+rnd(60,120),rnd(2,8),w.z+rnd(-34,34),{r:rnd(4,7),r1:rnd(16,26),L:ri(30,58),a:.30,vx:rnd(.3,1.6),vy:rnd(.2,.7),br:.95,c:pick(['#5a5050','#6a5e54','#4a4240'])});
    for(const q of A.c){if(q.dead)continue;if(t<q.w43)continue;if(!q.a43){q.a43=1;q.x=Math.max(w.x+96,X+430);}const d=q.x-q.z43;if(d>2)q.x-=Math.min(q.v43,1+d*.07);else{q.st=q.type==='cop'&&(q.id%3===0)?'aim':'walk';}q.yaw=Math.PI;}
    if(A.h){A.h.x=Math.max(X+150,X+560-t*3.0);A.h.y=118+Math.sin(t*.05)*6;}
    if(t%26===4)SFX.alarm&&t<30&&SFX.alarm();},
  kam(C,e){const M=M12,A=AN43,X=M.X,z=M.hz,t=M.t+(hitstop>0?0:G3.sub||0),s=Math.sin(t*.0095),s2=Math.sin(t*.0063+1),sp=wer43(),st=e.phase==='storm',E=NAH12.e,T_=NAH12.a;let fov=36;
    if(!A.e){A.e=new T3.Vector3(X+150,96,z+330);A.a=new T3.Vector3(X+10,62,z-30);A.fov=42;A.t=t;}
    if(st){const k=ss37((e.t2||0)/70);E.set(X+176-44*k+s*6,62+14*k,z+246+56*k);T_.set(X+138-42*k,60,z-30);fov=46;}
    else if(sp){const f=AN43.off[sp]||[0,0];E.set(X+f[0]+(f[0]<0?30:-30)+s*12,65+s2*3,z+f[1]+30+142);T_.set(X+f[0]+(f[0]<0?15:-15),59,z+f[1]+24);fov=36;}
    else{E.set(X+40*s,74,z+290);T_.set(X,54,z-20);fov=40;}
    const df=clamp(t-A.t,0,4),a=A.cut?1:1-Math.exp(-df*(t<90?.045:.060));A.t=t;A.cut=0;A.e.lerp(E,a);A.a.lerp(T_,a);A.fov+=(fov-A.fov)*a;C.eye.copy(A.e);C.at.copy(A.a);C.fov=A.fov;C.roll=s*.006;C.near=4;M.foc=C.eye.distanceTo(NAH12.a.set(A.a.x,60,z));M.f1=st?900:440;},
  held(o,e){const M=M12;held43(hero,HEROES.indexOf(hero),o,e);M.yaw=AN43.ent[hero].y;},
  bild(e){const M=M12,A=AN43,X=M.X,z=M.hz,st=e.phase==='storm',t=e.t2||0;if(M.grp)M.grp.visible=true;let neu=0;
    HEROES.forEach((h,i)=>{if(h===hero)return;const E=A.ent[h];if(!g3E.map.has(E)&&neu++)return;const o=g3Fig(E,DES[h],h,{face:1});if(!o.c32){o.grp.visible=false;return;}held43(h,i,o,e);});
    raverBild12(r=>{if(!st)return{mund:'laugh'};if(t<8+r.p*3)return{art:'jubel',stil:1,mund:'o',augen:0};const v=2.3+(r.p%4)*.28;if(r.t43!==T){r.t43=T;r.x-=v;r.z-=.32+(r.p%3)*.12;}r.yaw+=wk37(Math.PI-.12-r.yaw)*.18;return{art:'flucht',v:v*60,mund:'open'};});
    const b=((Math.floor(beatPos())%4)+4)%4,L=['#ff2f7a','#00e5ff','#b040ff','#ffb020'],bp=beatPulse();
    if(!st){g3Light(X-90,GROUND-104,z-64,L[b],1.1+bp*1.6,290,4,'a43a');g3Light(X+90,GROUND-104,z-64,L[(b+1)%4],1.1+bp*1.6,290,4,'a43b');g3Light(A.e?A.e.x+30:X,GROUND-118,z+120,'#ffe6cc',.95,320,4,'a43k');}
    else{const w=M.wanne;if(w){w.g.visible=true;w.g.position.set(w.x,Math.sin(t*.9)*.3*(t<56?1:0),w.z);w.g.rotation.y=Math.PI+.42-.10*Math.pow(1-clamp(t/58,0,1),2);const uh=t%28;for(const l of w.bl){const p=l.s>0?uh:(uh+14)%28,an=p<4||p>7&&p<11?1:Math.max(0,1-(p-11)/5)*.6;l.m.material.color.set(LV.light||'#2a6aff').multiplyScalar(.10+an*1.1);l.h.material.opacity=an*.9;if(an>.5)g3Light(w.x-60,GROUND-126,w.z+40+l.s*20,LV.light||'#2a6aff',2.4,430,5,'w12'+l.s);}for(const s of[-1,1])g3Light(w.x-150,GROUND-34,w.z+s*26,'#fff0d0',1.3,240,4,'a43s'+s);}
      g3Light(X-40,GROUND-118,z+130,'#dfe6ff',.9,330,4,'a43k');}}};
{const _s=startTekIntro;startTekIntro=function(){const r=_s.apply(this,arguments);los12();return r;};const _u=updTekIntro;updTekIntro=function(){const r=_u.apply(this,arguments);if(ev&&ev.type==='tekin')tick12();return r;};
 const _d=drawTekIntroScene;drawTekIntroScene=function(){if(an12())try{bild12();G3.drew=true;return;}catch(err){fehler12(err);}return _d.apply(this,arguments);};}
// Sieg im Rig-Sturm: Tasten und Steuerknüppel blenden aus, damit die Wertungstafel frei bleibt
{const st=document.createElement('style');st.textContent='#pad{transition:opacity .28s}#pad.weg43{opacity:0;pointer-events:none}';document.head.appendChild(st);let an=null;const _sp=syncPad;syncPad=function(){_sp.apply(this,arguments);const w=!!(ev&&ev.type==='rigsturm'&&ev.ph==='win'&&state==='PLAY');if(w!==an){an=w;$('pad').classList.toggle('weg43',w);}};}
// Minispiel-Ansage: im Endkampf gar nicht (erst recht kein Minispiel mitten hinein), und solange sie läuft, pausiert der Steuerungs-Hinweis an derselben Stelle
const end43=()=>!!(boss&&(boss.on||boss.dead));
{const _v=voll38;voll38=function(){return end43()||_v.apply(this,arguments);};const _s=step;step=function(){const L=LEAD22.on;if(L&&!L.out&&!LEAD22.raw&&state==='PLAY'&&!ev&&end43())L.w=Math.min(L.w||0,700);return _s.apply(this,arguments);};
 const _h=hn26Draw;hn26Draw=function(){const L=LEAD22.on;if(L&&!L.out&&!ev&&(L.v38||0)>.08&&!voll38()){hn26Btn(null);return;}return _h.apply(this,arguments);};
 const _l=lead22Draw;lead22Draw=function(){if(LEAD22.on&&!LEAD22.on.out&&!ev&&end43())return;return _l.apply(this,arguments);};}
