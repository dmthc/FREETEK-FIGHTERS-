// ================= Stand 3D-37 · Teil 11: ANZEIGE – ruhig, scharf, in den Ecken – und der SIEGMOMENT =================
// Vorher: Kästen mitten im Bild, Balken hinter Kästen, bis zu acht Texte übereinander, unscharfe Schrift auf Handys.
// Jetzt: Leben und Geld links oben, Waffe und Pause rechts oben, Punkte mit schmaler Strecke in der Mitte, höchstens ein Hinweis auf einmal, Treffer-Zähler am Rand.
const UI11={xl:0,xr:1280,py:92,cy:72,t:-99,k:0,res:1,sieg:null,beat:0,feuer:0};
{const s=document.createElement('style');s.textContent=`
#sf11{position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px)}
#hud #hL{background:linear-gradient(90deg,rgba(8,3,18,.80),rgba(8,3,18,.50) 62%,rgba(8,3,18,0));backdrop-filter:none;-webkit-backdrop-filter:none;border:0;box-shadow:none;border-radius:999px 0 0 999px;padding:.3em 2.4em .3em .35em;gap:.6em}
#hud #face{width:3.3em;height:3.3em;box-shadow:0 0 0 2px rgba(0,0,0,.45)}
#hud #hL .hb{gap:.28em}#hud .nm{font-size:1.12em;text-shadow:0 1px 3px rgba(0,0,0,.8)}
#hud .bar{height:.72em;transform:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),0 1px 5px rgba(0,0,0,.5);background:rgba(12,3,12,.82)}
#hud #hpF{box-shadow:none}
#hud #hC{background:none;border:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;padding:.1em 1em 0}
#hud .sc{font-size:1.72em;text-shadow:0 0 7px rgba(6,2,14,.95),0 2px 2px rgba(0,0,0,.7)}
#hud .sub{color:#d8ceee;font-size:.7em;margin-top:.1em;text-shadow:0 0 4px rgba(6,2,14,1),0 1px 2px rgba(0,0,0,.9)}
#hud #weap{background:rgba(8,3,18,.66);border:1px solid rgba(0,229,255,.42);box-shadow:none;font-size:.8em}
#hud #hR .tb.ic{background:rgba(8,3,18,.58);border-color:rgba(255,255,255,.26);backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none}
#hud.t11 #bMus,#hud.t11 #bSfx{display:none}
#hud #vm14{background:rgba(8,3,18,.50);backdrop-filter:none;-webkit-backdrop-filter:none;border-color:rgba(255,255,255,.10);box-shadow:none;transition:opacity .5s}
#hud #vm14.ruh11{opacity:0}
#hud #msg{top:28%;font-size:2.7em;text-shadow:0 0 14px rgba(255,47,122,.75),0 3px 0 rgba(0,0,0,.55),0 0 3px #000}
#hud #style26{top:25%}#hud #style26 .rk{font-size:2.9em}
#hud.sieg11 #hL,#hud.sieg11 #style26{display:none}`;document.head.appendChild(s);
 const d=document.createElement('div');d.id='sf11';document.body.appendChild(d);}
// ---------- Maße: sichtbarer Rand in Anzeige-Einheiten, Notch-Abstand, Schärfe ----------
function ui11Mess(){const k=V37.map?V37.k:1;if(k===UI11.k&&UI11.t<=T&&T-UI11.t<30)return;UI11.k=k;UI11.t=T;try{const st=$('stage'),h=$('hud'),w=st.clientWidth,H_=st.clientHeight;if(!w||!H_)return;const c=getComputedStyle($('sf11')),si=Math.max(parseFloat(c.paddingLeft)||0,parseFloat(c.paddingRight)||0),rand=Math.max(0,(innerWidth-k*w)/2),s=Math.max(0,si-rand),x=(k-1)/2*w-s;
  const l=(-x).toFixed(1)+'px';if(h.style.left!==l){h.style.left=l;h.style.right=l;}UI11.xl=-x/H_*720;UI11.xr=1280+x/H_*720;h.classList.toggle('t11',!!isTouch);
  const R0=st.getBoundingClientRect(),q=(id,a)=>{const e=$(id);if(!e)return a;const b=e.getBoundingClientRect();return b.height>0?(b.bottom-R0.top)/H_*720:a;};UI11.py=clamp(q('hL',88)+8,60,140);UI11.cy=clamp(q('hC',70)+4,40,120);
  // Schrift und Zeichen in voller Bildschirm-Auflösung statt hochgezogen
  const dpr=Math.min(3,window.devicePixelRatio||1),ziel=H_*k*dpr/720,r=G3.q==='hoch'?Math.min(1.5,ziel):G3.q==='mittel'?Math.min(1.25,ziel):1,rr=r>1.12?(r>1.3?1.5:1.25):1;if(rr!==UI11.res&&!V37.hud){UI11.res=rr;cv.width=1280*rr;cv.height=720*rr;ctx.scale(rr,rr);}}catch(e){}}
{const _r=render;render=function(){ui11Mess();const h=$('hud');if(h)h.classList.toggle('sieg11',!!(ev&&ev.type==='card'&&G3.on));return _r.apply(this,arguments);};}
// ---------- Kästen und Balken: dunkles Glas mit feiner Linie statt dicker Rahmen ----------
uiPanel=function(x,y,w,h,acc,a){const r=Math.min(13,h/2.3),c=ctx;c.save();if(a!==undefined)c.globalAlpha*=a;const A=c.globalAlpha;rrPath(c,x+2,y+4,w,h,r);c.fillStyle='rgba(0,0,0,.28)';c.fill();
  rrPath(c,x,y,w,h,r);const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(30,16,54,.90)');g.addColorStop(1,'rgba(10,4,22,.92)');c.fillStyle=g;c.fill();c.lineWidth=1.2;c.strokeStyle='rgba(255,255,255,.16)';c.stroke();
  c.save();rrPath(c,x,y,w,h,r);c.clip();const q=c.createLinearGradient(x,0,x+w,0);acc=acc||'#ff2f7a';q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.22,acc);q.addColorStop(.78,acc);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(x,y,w,2.4);c.globalAlpha=A*.13;const u=c.createLinearGradient(0,y,0,y+Math.min(h,44));u.addColorStop(0,acc);u.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=u;c.fillRect(x,y,w,Math.min(h,44));c.restore();c.restore();};
uiBar=function(x,y,w,h,f,col,lbl){f=clamp(f,0,1);const c=ctx,r=h/2;c.save();rrPath(c,x-1.5,y-1.5,w+3,h+3,r+1.5);c.fillStyle='rgba(4,1,10,.78)';c.fill();c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.20)';c.stroke();
  if(f>0){const b=Math.max(h,w*f);c.save();rrPath(c,x,y,w,h,r);c.clip();rrPath(c,x,y,b,h,r);c.fillStyle=col;c.fill();const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(255,255,255,.42)');g.addColorStop(.45,'rgba(255,255,255,.06)');g.addColorStop(1,'rgba(0,0,0,.30)');c.fillStyle=g;c.fill();c.restore();}c.restore();if(lbl)txt(lbl,x+w/2,y+h/2+1,Math.max(8,Math.min(12,h-6)),'#fff');};
// ---------- Crew-Leiste: die anderen drei als runde Bilder, daneben das Geld ----------
function crew11(){const y=UI11.py+15,x0=UI11.xl+33;let n=0;for(const h of HEROES){if(h===hero)continue;const x=x0+n*33,d=TOUR.dead[h],r=13;n++;ctx.save();ctx.globalAlpha*=d?.55:.92;ctx.beginPath();ctx.arc(x,y,r+1.5,0,TAU);ctx.fillStyle='rgba(8,3,18,.8)';ctx.fill();ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.clip();drawPortrait(ctx,h,x-r,y-r,r*2);ctx.restore();
  ctx.lineWidth=1.6;ctx.strokeStyle=d?'#c0283c':'rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();if(d){ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(x-8,y-8);ctx.lineTo(x+8,y+8);ctx.moveTo(x+8,y-8);ctx.lineTo(x-8,y+8);ctx.stroke();}ctx.restore();}}
drawLivesHUD=function(){if(!kcHudOff())crew11();};
eur30Pos=function(){const t=ev&&ev.type;if(t==='teksite')return{x:UI11.xl+18,y:20};if(typeof rsAct==='function'&&rsAct())return{x:UI11.xl+18,y:UI11.py+66};if(t==='brawl')return{x:24,y:112};return{x:UI11.xl+122,y:UI11.py-1};};
{const _e=eur30HUD;eur30HUD=function(){const p=uiPanel;uiPanel=function(x,y,w,h,a){ctx.save();rrPath(ctx,x,y+3,136,h-6,(h-6)/2);ctx.fillStyle='rgba(8,3,18,.62)';ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle=a==='#fff2a0'?'#ffe88a':'rgba(255,210,60,.45)';ctx.stroke();ctx.restore();};try{return _e.apply(this,arguments);}finally{uiPanel=p;}};}
// ---------- Strecke bis zum Endgegner: schmale Linie unter den Punkten ----------
drawProgress=function(){if(kcHudOff()||KC.on)return;if(boss&&boss.on&&!boss.dead)return;const c=ctx,w=300,x0=640-w/2,y=UI11.cy+9,p=clamp(P.x/LV_LEN,0,1);c.save();rrPath(c,x0-2,y-3.5,w+4,7,3.5);c.fillStyle='rgba(6,2,14,.72)';c.fill();rrPath(c,x0,y-2,Math.max(4,w*p),4,2);c.fillStyle='#ff2f7a';c.fill();
  for(const le of lvEvents){const x=x0+w*le.x/LV_LEN;c.beginPath();c.arc(x,y,2.6,0,TAU);c.fillStyle=le.done?'#6a5a8a':'#ff6af0';c.fill();}
  for(const r of rigs){const x=x0+w*r.x/LV_LEN;c.beginPath();c.arc(x,y,5.4,0,TAU);c.fillStyle=r.cap?'#00d0ea':'#160a28';c.fill();c.lineWidth=2;c.strokeStyle=r.cap?'#d8fbff':'#ffe600';c.stroke();}
  {const x=x0+w;c.beginPath();c.arc(x,y,7,0,TAU);c.fillStyle='#e0152f';c.fill();c.lineWidth=1.5;c.strokeStyle='#ffd0d6';c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x,y-1,3.1,0,TAU);c.fill();c.fillRect(x-1.9,y+1,3.8,2.7);c.fillStyle='#e0152f';c.beginPath();c.arc(x-1.2,y-.9,.8,0,TAU);c.arc(x+1.2,y-.9,.8,0,TAU);c.fill();}
  {const x=x0+w*p;c.beginPath();c.arc(x,y,4.6,0,TAU);c.fillStyle='#fff';c.fill();c.lineWidth=1.6;c.strokeStyle='#ff2f7a';c.stroke();}
  drawFlag(c,LV.k,x0-32,y-7,21,14);c.restore();if(!rigs.some(r=>r.siege&&!r.cap)){const ll=lveLine();if(ll){txt(ll,640,y+21,10,LVE.cops>0?'#ff9a7a':'#9affc0');HN26.lz=T;}}};
{const _s=drawSiegeHUD;drawSiegeHUD=function(){ctx.save();ctx.translate(0,UI11.cy-80);try{return _s.apply(this,arguments);}finally{ctx.restore();}};}
// ---------- Endgegner-Leiste: ein schlanker Balken unter den Punkten ----------
drawBossHUD=function(){const b=boss;if(!b||!b.on||b.dead||kcHudOff())return;const t=BT[b.k],nm=t.dieName?t.dieName(b):LV.boss,w=430,x=640-w/2,y=UI11.cy+22,c=ctx;c.save();const g=c.createLinearGradient(x-60,0,x+w+60,0);g.addColorStop(0,'rgba(8,3,18,0)');g.addColorStop(.16,'rgba(8,3,18,.62)');g.addColorStop(.84,'rgba(8,3,18,.62)');g.addColorStop(1,'rgba(8,3,18,0)');c.fillStyle=g;c.fillRect(x-60,y-20,w+120,38);c.restore();
  UI11.bh=UI11.bb===b?UI11.bh+(b.hp/b.maxHp-UI11.bh)*.06:b.hp/b.maxHp;UI11.bb=b;txt(nm+(b.ph>1?' · '+tr('PHASE 2'):''),640,y-9,10,'#ffffff');uiBar(x,y+3,w,8,UI11.bh,'#ffd0d6');const f=clamp(b.hp/b.maxHp,0,1);if(f>0){c.save();rrPath(c,x,y+3,w,8,4);c.clip();const q=c.createLinearGradient(0,y+3,0,y+11);q.addColorStop(0,b.ph>1?'#ff7af2':'#ff6a80');q.addColorStop(1,b.ph>1?'#c000ae':'#c8102e');c.fillStyle=q;c.fillRect(x,y+3,w*f,8);c.restore();}
  c.save();c.translate(640,y+7);c.rotate(Math.PI/4);c.fillStyle=b.ph>1?'#ff7af2':'#ffffff';c.fillRect(-3.4,-3.4,6.8,6.8);c.restore();};
// ---------- Kurze Texte an den Figuren: höchstens vier, nie übereinander; „IM BEAT!“ nur zum Kennenlernen ----------
const PO11=[];function po11(t,x,y,s,col,a){t=tr(t);ctx.font=s+'px '+FONT;const w=ctx.measureText(t).width/2+5,h=s*.62+2;for(let n=0;n<6;n++){const q=PO11.find(r=>Math.abs(r.x-x)<r.w+w&&Math.abs(r.y-y)<r.h+h);if(!q)break;y=q.y-q.h-h-1;}if(y<96)return;PO11.push({x,y,w,h});ctx.globalAlpha=a;txt(t,x,y,s,col);ctx.globalAlpha=1;}
drawPopups=function(cx){PO11.length=0;if(typeof X32!=='undefined'&&X32.ban)PO11.push({x:640,y:isTouch?134:116,w:190,h:44});const frei=KCF.k>.02&&G3.cam,L=popups.slice(-4),f=()=>{for(let i=L.length-1;i>=0;i--){const p=L[i],a=Math.min(1,p.life/18),gr=Math.min(1,(60-p.life)/5+.35);if(frei){const c=G3.cam.position,z=p._z!==undefined?p._z:0,q=kcProj(p.x,GROUND-p.y,z);if(!q.ok||q.x<-240||q.x>1520)continue;const d=Math.hypot(p.x-c.x,GROUND-p.y-c.y,z-c.z);po11(p.t,q.x,q.y,Math.max(9,Math.round(p.sz*1.7*clamp(330/Math.max(60,d),.6,1.15)*gr)),p.c,a);}else po11(p.t,(p.x-cx)*2,p.y*2,Math.max(9,Math.round(p.sz*1.75*gr)),p.c,a);}};if(frei)f();else welt37(f)();};
kcPopups=function(){drawPopups(Math.round(cam));};
beatHitFx=function(x,y){if(T-_beatPopT>40){UI11.beat++;popup(UI11.beat<6?'IM BEAT!':'♪',x,y-18,'#00e5ff',UI11.beat<6?6:7);_beatPopT=T;}g3Light(x,y,30,'#00e5ff',1.4,260,8);camPunch(.6);};
kb26Y=function(){const b=UI11.cy+(boss&&boss.on?112:96),t=kb26MsgOn()?b+104:b;if(!KB26.y||(KS.show&&KS.show.t<=1))KB26.y=t;KB26.y+=(t-KB26.y)*.25;return Math.round(KB26.y);};
// ---------- Treffer-Zähler, Kombo-Stand und Kombo-Zahl am rechten Rand ----------
m24HUD=function(){const H=M24;if(H.hits<2||H.hitT<=0)return;const a=Math.min(1,H.hitT/24),k=1+H.pop*.30,col=H.hits>=20?'#ff00e5':H.hits>=10?'#ff7a1a':H.hits>=5?'#ffe600':'#ffffff',x=UI11.xr-26,y=330;H.hy=y;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(k,k);txt('TREFFER',0,3,11,col,'right');ctx.font='11px '+FONT;const w=ctx.measureText(tr('TREFFER')).width;txt(String(H.hits),-w-9,0,H.hits>=20?34:30,col,'right');
  if(H.msT>0){ctx.globalAlpha=a*Math.min(1,H.msT/20);txt(tr('BONUS')+' +'+H.msP,0,25,9,'#28e07a','right');}ctx.restore();};
k27HUD=function(){const S=K27.show;if(!S||!rsAct()||!ev||ev.ph!=='fight'&&ev.ph!=='roof')return;const age=T-K27.showT;if(age>110)return;const C=K27_C[hero];if(!C)return;const L=S.b==='B'?[C.B[0]]:S.b==='P'?[C.P]:C[S.b];if(!L)return;
  const a=Math.min(1,(110-age)/24),x1=UI11.xr-26,y=330+48,col=K27_COL[S.b]||'#ffffff',n=L.length,w=17,x0=x1-7-(n-1)*w;ctx.save();ctx.globalAlpha=a;txt(K27_N[S.b],x1,y,8,col,'right');
  for(let i=0;i<n;i++){const cur=i===S.i,done=i<S.i||(cur&&S.hit),s=cur&&!S.hit?7+Math.sin(T*.35):6;ctx.save();ctx.translate(x0+i*w,y+15);ctx.rotate(Math.PI/4);ctx.fillStyle='rgba(6,2,14,.8)';ctx.fillRect(-s/2-1.5,-s/2-1.5,s+3,s+3);ctx.fillStyle=done?col:cur?'#ffffff':'rgba(255,255,255,.25)';ctx.fillRect(-s/2,-s/2,s,s);ctx.restore();}
  const dt=T-K27.doneT;if(K27.doneT&&dt<70){const k=Math.min(1,dt/6),f=Math.max(0,Math.min(1,1-(dt-44)/26));ctx.globalAlpha=a*f;ctx.translate(x1,y+34);const sc=1+(1-k)*.6;ctx.scale(sc,sc);txt('KOMBO KOMPLETT!',0,0,11,'#fff200','right');}ctx.restore();};
{const _t=txt;txt=function(s,x,y,sz,col,al,ol){if(V37.hud&&al==='right'&&x===1250){x=UI11.xr-26;if(typeof s==='string'&&s.startsWith('KOMBO x')){y=y+128;sz=Math.min(18,sz);if(M24.hits>1&&M24.hitT>0)return;}}return _t.call(this,s,x,y,sz,col,al,ol);};}
// ---------- Rig-Sturm: ein Block links (Bullen, Trigger), Mitte frei für das Geschehen ----------
drawRigStormHUD=function(){if(DJ32.on&&ev&&ev.ph==='dj'){dj32HUD();return;}const e=ev;if(!e)return;const x=UI11.xl+18,y=UI11.py,w=250;
  if(e.ph!=='in'){if(G3.cam)kcPopups();rsMarks();const roof=e.ph==='roof'||e.ph==='win',nR=enemies.filter(o=>o.roof&&!o.dead).length;
    if(e.ph!=='win'){const g=ctx.createLinearGradient(x-6,0,x+w+50,0);g.addColorStop(0,'rgba(8,3,18,.70)');g.addColorStop(.7,'rgba(8,3,18,.46)');g.addColorStop(1,'rgba(8,3,18,0)');ctx.save();ctx.fillStyle=g;rrPath(ctx,x-6,y-4,w+56,62,10);ctx.fill();ctx.restore();
      if(!roof){const done=Math.max(0,e.spawned-enemies.filter(o=>o.rs&&!o.dead&&!o.roof).length);txt('RIG-STURM',x+4,y+9,10,'#ffffff','left');txt(done+' / '+e.need,x+w,y+9,11,'#ff9ac0','right');uiBar(x+4,y+19,w-4,6,done/Math.max(1,e.need),'#ff2f7a');}
      else{txt('OBEN AUF DEM RIG',x+4,y+9,10,'#ff8a8a','left');txt(String(nR),x+w,y+9,12,'#ffffff','right');uiBar(x+4,y+19,w-4,6,1-nR/Math.max(1,e.roofUp||1),'#ff1744');}
      const act=DMC.trg,rdy=DMC.trgV>=30,sw=(w-4)/10;txt(act?'TRIGGER AKTIV':'TEKKNO-TRIGGER',x+4,y+36,7,act?'#ffffff':rdy?'#ff9af0':'#a88ac0','left');for(let i=0;i<10;i++){const f=clamp((DMC.trgV-i*10)/10,0,1),a=x+4+i*sw;ctx.fillStyle='rgba(4,1,10,.75)';ctx.fillRect(a,y+44,sw-2,6);if(f>0){ctx.fillStyle=act?(Math.floor(T/4+i)%2?'#ff9af6':'#ff00e5'):rdy?'#ff2ae8':'#8a4aaa';ctx.fillRect(a,y+44,(sw-2)*f,6);}}ctx.fillStyle='#fff200';ctx.fillRect(x+4+3*sw-2,y+42,1.6,10);}
    if(!isTouch&&typeof drawPackMeter==='function')drawPackMeter();
    if(combo>=2&&!(M24.hits>1&&M24.hitT>0)){ctx.globalAlpha=Math.min(1,comboT/40);txt('KOMBO x'+combo,UI11.xr-26,300,Math.min(18,11+combo),combo>=8?'#ff00e5':'#fff200','right');ctx.globalAlpha=1;}
    if(e.ph==='go'||e.ph==='fight'&&RS.hintT<62){const t=RS.hintT,a=Math.min(1,t/10)*Math.max(0,Math.min(1,(62-t)/16));if(a>0){const sc=1+Math.max(0,1-t/10)*.8;ctx.save();ctx.globalAlpha=a;ctx.translate(640,236);ctx.scale(sc,sc);txt('RIG STÜRMEN!',0,0,40,'#ff2f7a');ctx.restore();}}
    if(e.ph==='roof'&&e.t>50&&e.t<200){ctx.globalAlpha=Math.min(1,(e.t-50)/10,(200-e.t)/20);txt('RUNTERSCHIESSEN!',640,UI11.cy+34,14,'#ff5a6a');ctx.globalAlpha=1;}
    if(e.ph==='win'){const a=Math.min(1,e.t/10);ctx.save();ctx.globalAlpha=a;const sc=1+Math.max(0,1-e.t/12)*.9;ctx.translate(640,DMC.res?232:250);ctx.scale(sc,sc);txt('RIG BEFREIT!',0,0,50,'#28e07a');ctx.restore();}}
  let f=0;if(e.ph==='in')f=Math.min(1,e.t/14);else if(e.ph==='go')f=Math.max(0,1-e.t/18);else if(e.ph==='win'&&e.t>100)f=Math.min(1,(e.t-100)/16);if(f>0){ctx.fillStyle='rgba(0,0,0,'+f+')';ctx.fillRect(0,0,1280,720);}
  // Warnblitze der Bullen und die Sturm-Wertung (alter Trigger-Kasten und alte Kurzanleitung bleiben draußen)
  if(e.ph!=='in'){const h=RS.hintT,pan=uiPanel,ph=e.ph;if(ph!=='win'){ctx.save();ctx.beginPath();ctx.rect(-400,-200,2080,1120);const py=rsPanelY()+8;ctx.rect(326,py-6,296,50);ctx.clip('evenodd');}RS.hintT=Math.max(h,760);try{dmcHUD(e);}catch(q){console.error('DMC-HUD',q);}finally{RS.hintT=h;if(ph!=='win')ctx.restore();}}};
// ---------- Hinweise zum Mitmachen: auf dem Handy immer nur einer, oben in der Mitte ----------
hn26Draw=function(){const rs=rsAct(),dev=hn26Dev(),th=dev==='touch',max=th?1:2;const side=state==='PLAY'&&!ev&&!PZ26.on&&P.hp>0&&!(typeof kcHudOff==='function'&&kcHudOff())&&!(assist&&assist.intro>0);const rsOk=state==='PLAY'&&rs&&!PZ26.on&&ev&&(ev.ph==='fight'||ev.ph==='roof');if(!side&&!rsOk){hn26Btn(null);return;}
  const L=rs?HN26_RS:HN26_SIDE,act=[];let n=0;for(const id of L){const v=HN26.vis[id];if(v&&v.doneT!==undefined){if(T-v.doneT<45){if(!th||!act.length)act.push(id);n+=th?1:0;}else delete HN26.vis[id];continue;}if(id!=='rsgoal'&&hn26Is(id)){delete HN26.vis[id];continue;}if(n>=max){if(v)delete HN26.vis[id];continue;}
    const want=hn26Want(id);if(want||(v&&T-v.last<90)){if(!v)HN26.vis[id]={t0:T,last:T};else if(want)v.last=T;act.push(id);n++;if(id!=='rsgoal'){HN26.shown[id]=(HN26.shown[id]||0)+1;if(HN26.shown[id]>2600)hn26Mark(id);}}else if(v)delete HN26.vis[id];}
  let bt=null;const ws=act.map(id=>hn26ChipW(id,dev));if(th){const voll=fatal||KC.on||KS.show||kb26MsgOn()||X32.ban||(LS27.act&&LS27.act.length)||boss&&boss.st==='enter',yt=voll?0:1;HN26.yk=(HN26.yk===undefined?1:HN26.yk)+(yt-(HN26.yk===undefined?1:HN26.yk))*.2;const y=UI11.cy+(boss&&boss.on&&!boss.dead?62:T-(HN26.lz===undefined?-99:HN26.lz)<3&&T>=HN26.lz?66:44);
    act.forEach((id,i)=>{const v=HN26.vis[id],dn=v&&v.doneT!==undefined,a=HN26.yk*(dn?Math.max(0,1-(T-v.doneT)/45):Math.min(1,(T-v.t0)/14));if(a>.02)hn26Chip(id,640-ws[i]/2,y,dev,a,dn);if(!dn&&HN26_D[id].btn)bt=HN26_D[id].btn;});}
  else act.forEach((id,i)=>{const v=HN26.vis[id],dn=v&&v.doneT!==undefined,a=dn?Math.max(0,1-(T-v.doneT)/45):Math.min(1,(T-v.t0)/14);hn26Chip(id,UI11.xl+20,688-i*38,dev,a,dn);});hn26Btn(th?bt:null);};
// Vormarsch-Anzeige nur, wenn sich etwas tut
{const _r=render;let alt='',seit=0;render=function(){const r=_r.apply(this,arguments);try{const e=$('uVMt');if(e&&state==='PLAY'&&!ev){const s=e.textContent;if(s!==alt){alt=s;seit=T;}if(T<seit)seit=T;$('vm14').classList.toggle('ruh11',T-seit>200&&!$('vm14').classList.contains('lo'));}}catch(q){}return r;};}
// ================= Siegmoment: Held jubelt vor dem Wrack, Kamera fährt heran, Feuerwerk über dem Tek, die letzten Bullen hauen ab =================
function feuer11(x,y,z,c){const n=G3.q==='niedrig'?36:70,h=Math.random()<.4;for(let i=0;i<n;i++){const a=Math.random()*TAU,b=Math.acos(2*Math.random()-1),v=h?3.1:rnd(1.6,3.5),s=Math.sin(b);rauch8(x,y,z,{k:3,g:-.035,br:.955,vx:Math.cos(a)*s*v,vy:Math.cos(b)*v+.5,vz:Math.sin(a)*s*v,r:rnd(.8,1.3),dr:0,L:ri(44,80),a:1,c:i%5?c:'#fff6dc'});}g3Light(x,GROUND-y,z+40,c,2.4,560,16,'fw11');}
{const _l=levelDone;levelDone=function(){const r=_l.apply(this,arguments);try{P.beam=null;P.whip=null;P.muzzle=0;P.mv=null;P.dashT=0;P.hurtT=0;P.flash=0;P.inv=0;P.aimLock=0;P.recoil=0;P.vx=0;keys.fire=false;bullets=[];popups.length=0;if(typeof g3World!=='undefined')g3World.cheerT=1200;for(const e of enemies)e.f11=0;}catch(e){}return r;};}
{const _u=updCard;updCard=function(){const r=_u.apply(this,arguments),e=ev;if(!e||e.type!=='card'||e.kind==='intro')return r;P.vx=0;const g=groundAt(P.x);if(P.y<g-1){P.vy=Math.min(12,(P.vy||0)+.55);P.y=Math.min(g,P.y+P.vy);if(P.y>=g-1){P.y=g;P.vy=0;P.onG=true;}}else{P.onG=true;P.vy=0;}
  if(G3.on)try{updParticles();const t=e.t;
    for(const q of enemies){if(q.dead){updEnemy(q);continue;}if(!q.f11){q.f11=1;q.st='walk';q.stT=0;for(const k of['stun','hurt','daze','burn','laugh','disco','cough','kb','spray','flash'])q[k]=0;q.fd=q.x>=P.x?1:-1;q.fs=rnd(2.7,3.7);q.sayT=0;}q.animT+=2;q.face=q.fd;q.x+=q.fd*(q.type==='wasser'?2:q.fs);if(q.type==='heli'){q.y-=1.3;q.baseY=q.y;}else if(q.type!=='wasser')terrFollow(q);}
    enemies=enemies.filter(q=>!q.gone&&Math.abs(q.x-P.x)<760);
    if(t>26&&t<700&&t%31===2){const k=pick(['#ff4aa8','#ffd23a','#46e6ff','#8aff6a','#ff7a2a','#c08aff']);feuer11(P.x+rnd(-210,250),rnd(150,208),rnd(-190,-90),k);if(t%62===2)SFX.boom();else if(SFX.hit)SFX.hit();}}catch(q){}return r;};}
// Kamera: erst Held und Wrack zusammen, dann rückt der Held nach rechts und macht der Wertung Platz
{const _d=drawSide3D;drawSide3D=function(){const e=ev,an=!!(e&&e.type==='card'&&e.kind!=='intro'&&G3.ok);UI11.sieg=an?e:null;V8.sieg=an?e.kind:null;if(!an)return _d.apply(this,arguments);const u=ss37(Math.min(1,e.t/70)),b=ss37(clamp((e.t-84)/70,0,1)),z=1+.66*u+.10*b,w=640/z,h=360/z,c=(1-1/V37.k)/2*h,x1=P.x-w*(.36+.34*b),y1=GROUND+15-h+c,x0=cam+(clamp(x1,cam-58,cam+698-w)-cam)*u,y0=clamp(y1,0,360-h)*u,s=CAM3.slow;
  ev=null;CAM3.slow=3;CAM3.punch=0;CAM3.zoom=CAM3.zT=z;if(z>1.004){CAM3.fx=(x0*z-cam)/(z-1);CAM3.fy=y0/(1-1/z);}CAM3.orb={t:0,dur:2,amp:(-.16*u+.20*Math.sin(e.t*.0052-.4)*u)*(1-.4*b)};try{return _d.apply(this,arguments);}finally{ev=e;CAM3.slow=s;CAM3.orb=null;}};}
// Tafeln: Bild bleibt sichtbar, Text links wie im Vorspann
function tafel11(a,b){const x=UI11.xl-40,g=ctx.createLinearGradient(x,0,x+b,0);g.addColorStop(0,'rgba(8,3,20,.93)');g.addColorStop(.55,'rgba(8,3,20,.76)');g.addColorStop(1,'rgba(8,3,20,0)');ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=g;ctx.fillRect(x,-300,b,1320);ctx.restore();}
const zeil11=(s,x,y,z,c,w)=>{s=tr(s);ctx.font=z+'px '+FONT;while(z>7&&ctx.measureText(s).width>w){z--;ctx.font=z+'px '+FONT;}txt(s,x,y,z,c,'left');return z;};
const fahne11=(k,x,y,w,h)=>{ctx.save();rrPath(ctx,x,y,w,h,Math.min(8,h/5));ctx.clip();drawFlag(ctx,k,x,y,w,h);ctx.restore();};
const tour11=()=>typeof M26==='undefined'||M26.k==='tour';
function start11(e){const t=e.t,C=LV,a=Math.min(1,t/14),x=UI11.xl+46,tour=tour11();ctx.save();tafel11(a,920);ctx.globalAlpha=a;const zl=(i,f)=>{const k=ss37(clamp((t-8-i*6)/14,0,1));if(k<=0)return;ctx.save();ctx.globalAlpha=a*k;ctx.translate(-34*(1-k),0);f();ctx.restore();};
  zl(0,()=>{fahne11(C.k,x,140,108,68);txt(tour?'LEVEL '+(lvl+1)+' / '+COUNTRIES.length:m26Label(),x+128,174,tour?15:13,tour?'#c8b8e8':'#ff8ae0','left');});zl(1,()=>zeil11(C.name,x,262,60,'#fff200',600));
  zl(2,()=>zeil11(tr('GEGNER')+': '+tr(C.force),x,324,14,'#00e5ff',580));zl(3,()=>zeil11(tr('BOSS')+': '+tr(C.boss),x,354,14,'#ff6a7c',580));zl(4,()=>zeil11('3 SOUNDRIGS BEFREIEN · AM ENDE WARTET DER BOSS',x,390,11,'#ffffff',560));
  let y=438;const L=[];if(tour){const B=LVB||sysBonus(),nb=activeBins().filter(Boolean).length,sp=storyLine();L.push([(B.c?tr('ANLAGE KOMPLETT!')+' ':tr('SOUNDSYSTEM')+' '+nb+'/4 W-BINS · ')+tr('SCHADEN')+' +'+Math.round(B.dmg*100)+'% · '+tr('LEBEN')+' +'+B.hp+' · '+tr('SUPER')+' +'+Math.round(B.sup*100)+'%',B.c?'#fff200':'#ff9ad8']);L.push(['SO LAUT, DASS '+Math.round(B.cops*100)+'% MEHR BULLEN KOMMEN · PUNKTE +'+Math.round(B.score*100)+'%','#9adcff']);if(sp)L.push([sp,'#ffd27a']);if(lvl===0&&STORY.left&&STORY.left.names.length)L.push([tr('ZU HAUSE GEBLIEBEN')+': '+STORY.left.names.join(', '),'#ff9a50']);}else for(const l of m26IntroLines())L.push(l);
  L.forEach((l,i)=>zl(5+i,()=>zeil11(l[0],x,y+i*24,10,l[1],560)));if(t>35&&Math.floor(t/20)%2)txt('TIPPEN ZUM START',x,606,15,'#28e07a','left');ctx.restore();}
function sieg11(e){const t=e.t,win=e.kind==='win',C=LV,x=UI11.xl+46,k=ss37(clamp(t/12,0,1)),s=1+(1-k)*.9,p=ss37(clamp((t-90)/26,0,1)),tour=tour11(),w=540;
  const nm=win&&tour?tr('EUROPA-TOUR GESCHAFFT!'):tr(C.name)+' '+tr('BEFREIT!');
  if(p<1){ctx.save();ctx.globalAlpha=k*(1-p);const g=ctx.createLinearGradient(0,70,0,250);g.addColorStop(0,'rgba(8,3,20,0)');g.addColorStop(.5,'rgba(8,3,20,.5)');g.addColorStop(1,'rgba(8,3,20,0)');ctx.fillStyle=g;ctx.fillRect(-400,70,2080,180);ctx.translate(640,160);ctx.scale(s,s);let z=54;ctx.font=z+'px '+FONT;while(z>20&&ctx.measureText(nm).width>1080){z--;ctx.font=z+'px '+FONT;}txt(nm,0,0,z,win?'#fff200':'#3dffb0');ctx.restore();}
  if(p<=0)return;ctx.save();tafel11(p,880);ctx.globalAlpha=p;ctx.translate(-60*(1-p),0);const q=ss37(clamp((t-104)/46,0,1)),zahl=v=>String(Math.floor(v*q)),L=[];let y=128;
  if(win&&tour){COUNTRIES.forEach((c,i)=>fahne11(c.k,x+i*78,y-22,66,42));y+=66;zeil11(nm,x,y,38,'#fff200',620);y+=42;zeil11('ALLE 6 LÄNDER VON DER POLIZEI BEFREIT',x,y,13,'#00e5ff',560);y+=48;L.push(['ENDSTAND',zahl(score),'#ffffff'],['SOUNDRIGS GESAMT',String(rigsCaptured),'#ffffff']);}
  else{fahne11(C.k,x,y-30,92,58);txt(tour?'LEVEL '+(lvl+1)+' / '+COUNTRIES.length:m26Label(),x+110,y,13,tour?'#c8b8e8':'#ff8ae0','left');y+=68;zeil11(nm,x,y,42,'#3dffb0',620);y+=54;}
  if(!(win&&tour)){L.push(['BULLEN ERLEDIGT',zahl(lvKills),'#ffffff'],['SOUNDRIGS',lvRigs+' / 3','#ffffff'],['PUNKTE IM LEVEL',zahl(score-lvScore0),'#fff200']);if(!tour)L.push(['ENDSTAND',zahl(score),'#ffffff']);if(typeof VMW!=='undefined'&&VMW.n>0)L.push(['VORMARSCH IM SCHNITT','×'+vmFmt(VMW.sum/VMW.n),'#ff9ad8']);const nb=activeBins().filter(Boolean).length;L.push(['SOUNDSYSTEM',nb+' / 4 W-BINS · BASS '+Math.round(rigPower()*100)+' %','#ff8ae0']);if(typeof DMC!=='undefined'&&DMC.lvRanks&&DMC.lvRanks.length)L.push(['RIG-STURM-RÄNGE',DMC.lvRanks.map(i=>STY_R[i][0]).join(' · '),'#ff5ae8']);}
  for(const[n,v,c]of L){txt(n,x,y,11,'#c8b8e8','left');txt(String(v),x+w,y,String(v).length>16?11:15,c,'right');ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(x,y+14,w,1);y+=33;}
  const nx=COUNTRIES[lvl+1];y+=16;if(tour&&!win&&nx){fahne11(nx.k,x,y-17,54,34);zeil11(tr('NÄCHSTES ZIEL')+': '+tr(nx.name),x+70,y-8,14,'#00e5ff',460);zeil11(lvl===0?'ERST MAL HEIM MIT DEM MIETWAGEN':'ALLE IN DEN CAMPER!',x+70,y+13,9,'#9adcff',460);}
  else if(!tour)zeil11(M26.k==='arcade'?tr('WEITER')+': '+tr('WELLE')+' '+(ARC26.stage+2)+' · '+tr(COUNTRIES[(ARC26.stage+1)%COUNTRIES.length].name):M26.k==='daily'?tr('WEITER ZUR BESTENLISTE'):tr('WEITER ZUM MENÜ'),x,y-4,13,'#00e5ff',w);
  if(t>110&&Math.floor(t/20)%2)txt(win&&tour?'TIPPEN ZUM MENÜ':'TIPPEN FÜR WEITER',x,Math.min(652,y+52),14,'#28e07a','left');ctx.restore();
  if(typeof gr26Panel==='function'&&t>100){const T0=e.t;e.t=T0-100;try{gr26Panel(UI11.xr-326,206);}finally{e.t=T0;}}}
{const _d=drawCardHUD;drawCardHUD=function(){const e=ev;if(!G3.on||!G3.ok||!e)return _d.apply(this,arguments);if(e.kind==='intro')start11(e);else sieg11(e);};}

// ---------- Große Titel (Endgegner zerlegt, Finisher): schmal im oberen Drittel statt als schwarzer Balken quer durchs Bild ----------
function titel11(f){const t=f.t,k=ss37(clamp(t/10,0,1)),a=Math.max(0,Math.min(1,(f.dur-t)/16)),y=UI11.cy+(boss&&boss.on&&!boss.dead?126:112),c=ctx,w=760*k;c.save();c.globalAlpha=a;const g=c.createLinearGradient(0,y-72,0,y+70);g.addColorStop(0,'rgba(8,3,18,0)');g.addColorStop(.5,'rgba(8,3,18,.44)');g.addColorStop(1,'rgba(8,3,18,0)');c.fillStyle=g;c.fillRect(-400,y-72,2080,142);
  const q=c.createLinearGradient(640-w/2,0,640+w/2,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.3,f.col);q.addColorStop(.7,f.col);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(640-w/2,y+40,w,2.5);
  const s=1+(1-k)*1.3,jx=t<16?rnd(-3,3):0;c.translate(640+jx,y);c.scale(s,s);txt(f.sub,0,-46,15,f.col);const n=tr(f.n);let z=Math.min(50,Math.floor(1000/Math.max(8,n.length)));c.font=z+'px '+FONT;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.shadowColor=f.col;c.shadowBlur=18;c.lineWidth=Math.max(4,z/7);c.strokeStyle='#0a0412';c.strokeText(n,0,10);c.shadowBlur=0;c.fillStyle='#fff';c.fillText(n,0,10);c.restore();}
{const _d=drawFatal;drawFatal=function(){const f=fatal;fatal=null;try{_d.apply(this,arguments);}finally{fatal=f;}if(f&&!f.x32)titel11(f);};}
// Kill-Ansagen und Beute warten, bis der große Titel und die Kill-Kamera durch sind
{const _k=kb26Y;kb26Y=function(){const y=_k.apply(this,arguments);return y+(fatal?Math.round(112*Math.min(1,(fatal.dur-fatal.t)/12)):0);};}
{const _l=ls27Frame;ls27Frame=function(){if(!(fatal||KC.on||(LEAD22.on&&!LEAD22.on.out)))return _l.apply(this,arguments);for(const o of LS27.act)if(LS27.clk-o.t0<o.hold)o.hold=Math.max(LS27_RISE,LS27.clk-o.t0);const q=LS27.q,sh=LS27.shown;LS27.q=[];try{return _l.apply(this,arguments);}finally{LS27.q=q.concat(LS27.q);if(q.length&&LS27.shown>sh)LS27.shown=sh;}};}
// Schildchen „KILLCAM“ mittig unter den Punkten
kcBadge=function(){const rt=kcRT(),a=Math.min(1,rt/10)*(KC.ph==='out'?Math.max(0,1-kcPt()/14):1);if(a<=.01)return;const s=tr('KILLCAM')+(KC.sub?' · '+tr(KC.sub):'');ctx.save();ctx.globalAlpha=a*.92;ctx.font='9px '+FONT;const w=Math.ceil(ctx.measureText(s).width)+34,x=640-w/2,y=UI11.cy+4;rrPath(ctx,x,y,w,19,9.5);ctx.fillStyle='rgba(8,3,18,.72)';ctx.fill();if(Math.floor(rt/22)%2===0){ctx.fillStyle='#ff1744';ctx.beginPath();ctx.arc(x+13,y+9.5,3.6,0,TAU);ctx.fill();}txt(s,x+23,y+10,9,'#ffffff','left');ctx.restore();};
// ================= Blut: kleine dunkle Tropfen in Flugrichtung statt großer roter Zapfen =================
{const _b=blood3Upd;blood3Upd=function(){const L=blood;for(const b of L){if(b._s11)continue;b._s11=b.s||1;b.s=b._s11*(b.k==='m'?.36:b.k==='b'?.5:.34);}try{return _b.apply(this,arguments);}finally{const D=BL3.drop;if(D&&D.count){const M=D.instanceMatrix.array,C=D.instanceColor.array;for(let i=0;i<D.count;i++){const o=i*16,l=Math.hypot(M[o],M[o+1]),q=Math.hypot(M[o+4],M[o+5]);if(l>8.5){const k=8.5/l;M[o]*=k;M[o+1]*=k;}if(q>2){const k=2/q;M[o+4]*=k;M[o+5]*=k;}C[i*3]*=.72;C[i*3+1]*=.66;C[i*3+2]*=.66;}}}};}

// Lichtring am Boden des Helden: im Siegmoment aus
{const _h=hl26Hero;hl26Hero=function(){if(UI11.sieg)return;return _h.apply(this,arguments);};}

// ================= Tek-Gelände: Aufgaben schmal am rechten Rand, Hinweise als Schildchen =================
function hin37(t,a){const s=tr(t);ctx.save();ctx.globalAlpha*=a;let z=11;ctx.font=z+'px '+FONT;while(z>8&&ctx.measureText(s).width>560){z--;ctx.font=z+'px '+FONT;}const w=Math.ceil(ctx.measureText(s).width)+44,x=640-w/2,y=112;
  rrPath(ctx,x,y,w,32,16);ctx.fillStyle='rgba(8,3,18,.78)';ctx.fill();ctx.lineWidth=1.3;ctx.strokeStyle='rgba(255,242,0,.55)';ctx.stroke();txt(s,640,y+17,z,'#fff200');ctx.restore();}
const AUF37={R:null,f:0};
// Namensschilder der Stände laufen nicht über die Tafel und den Startknopf
{const _t=txt;txt=function(s,x,y){const R=AUF37.R;if(R&&AUF37.f===T&&x>R[0]&&y<R[1]&&y>80&&ev&&ev.type==='teksite')return;return _t.apply(this,arguments);};}
function aufg37(e,busy){AUF37.R=null;if(busy)return;const w=300,x=UI11.xr-w-14,n=e.qs.length,qh=28,y=92,h=38+n*qh,c=ctx;let ok=0;for(const q of e.qs)if(q.st==='done')ok++;
  c.save();rrPath(c,x,y,w,h,13);c.fillStyle='rgba(8,3,18,.56)';c.fill();c.lineWidth=1.2;c.strokeStyle='rgba(0,229,255,.34)';c.stroke();c.restore();
  txt('AUFGABEN',x+18,y+19,9,'#00e5ff','left');txt(ok+'/'+n,x+w-18,y+19,9,ok===n?'#28e07a':'#c8b8e8','right');
  e.qs.forEach((q,i)=>{const d=q.d,Y=y+46+i*qh,st=q.st,m=d.type==='fetch'?(d.item.n||1):d.type==='flyer'?d.n:0,X=x+26;let s=tr(d.t);if(st==='active'&&m>1)s+=' ('+q.got+'/'+m+')';
    c.save();c.beginPath();c.arc(X,Y,6.5,0,TAU);if(st==='done'){c.fillStyle='#28e07a';c.fill();c.strokeStyle='#06210f';c.lineWidth=2;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(X-3,Y+.2);c.lineTo(X-.8,Y+2.6);c.lineTo(X+3.2,Y-2.4);c.stroke();}
    else if(st==='active'){c.fillStyle='rgba(255,242,0,.18)';c.fill();c.strokeStyle='#fff200';c.lineWidth=1.6;c.stroke();c.beginPath();c.arc(X,Y,2.7+Math.sin(T*.12)*.6,0,TAU);c.fillStyle='#fff200';c.fill();}
    else{c.strokeStyle='rgba(200,184,232,.55)';c.lineWidth=1.4;c.stroke();}c.restore();fit22(s,x+42,Y+1,w-58,9,st==='done'?'#8fe8b4':st==='active'?'#fff200':'#d6caf0','left');});
  let yy=y+h+10;const pk=Object.keys(TS_PERK).filter(k=>tsPerk(k));if(pk.length){const s=tr('BONI DER TOUR:')+' '+pk.map(k=>tr(TS_PERK[k])+(tsPerk(k)>1?' ×'+tsPerk(k):'')).join(' · ');c.save();c.globalAlpha=.9;txt(s.length>90?s.slice(0,88)+'…':s,x+w,yy+4,7,'#ffd27a','right');c.restore();yy+=18;}
  const b={x:x+w-218,y:yy,w:218,h:60,f:()=>{if(e.phase==='roam'){e.why='skip';e.phase='out';e.pT=0;SFX.alarm();}}};e.btns.push(b);uiPanel(b.x,b.y,b.w,b.h,'#ff2fd8');txt('▶ TEK STARTEN',b.x+b.w/2,b.y+23,11,'#ffffff');txt(isTouch?'TIPPEN':'ENTER / START',b.x+b.w/2,b.y+43,8,'#c8b8e8');AUF37.R=[x-34,b.y+b.h+14];AUF37.f=T;}
// Held unter dem Vordach eines Campers: der Wagen wird durchsichtig, damit man ihn sieht
function dach37(p,hx,hz){return hz>p.z+34&&hz<p.z+114&&hx>p.x-132&&hx<p.x+6;}
