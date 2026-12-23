// ================= Stand 3D-32 · Teil E: CREW-RUF BIS STUFE 50, ERFOLGE, SPIELSTAND-SICHERUNG =================
// Bis Stufe 25 bleibt alles wie in Stand 3D-26. Neu: zu jeder Stufe bis 50 gibt es etwas (Outfits aus Teil I, Titel, Lackierungen für
// das eigene Rig, Leucht-Farben, Schallplatten-Ring), 26 neue Erfolge mit Fortschritt und eine Sicherung des Spielstands auf drei Wegen:
// online (nur im Artefakt, privat je Konto), als Code zum Kopieren und als Datei (beides auch ohne Artefakt).
// ---------- 1) Lackierungen für das eigene Rig ----------
// rig3Build baut wie bisher, danach bekommen Holzteile, Gehäuse, Membranen und LED-Kanten den gewählten Look (rl32Apply). Banner und
// sha-kaal-Wand bleiben unverändert. Schlüssel steht in rig3Key, damit alle Zwischenspeicher den Look kennen.
const RL32=[{k:'std',n:'HOLZ PUR',lv:0,c:['#ae5a36','#17171c']},{k:'tarn',n:'TARN-RIG',lv:16,c:['#6b7a3c','#2c3020']},{k:'uv',n:'SCHWARZLICHT',lv:24,c:['#ff2fd8','#39ff5a']},
  {k:'rost',n:'ROSTFRASS',lv:30,c:['#b4552a','#4a3a34']},{k:'kuh',n:'KUHFLECKEN',lv:35,c:['#f4f0e6','#1a1a1e']},{k:'gold',n:'GOLD-RIG',lv:40,c:['#ffc23a','#8a5a10']},
  {k:'hell',n:'HÖLLENFEUER',lv:44,c:['#ff7a10','#1a0a08']},{k:'spiegel',n:'SPIEGELRIG',lv:50,c:['#e8f0ff','#8a9ad0']}];
// Farben je Look: wood = Farbe über der Textur, em = Eigenleuchten der Textur, box = Gehäusekanten, back = Innenwände, cone/ring = Tieftöner (Faktor), led = LED-Farben, gl = Glanz
const RL32_D={
  tarn:{em:0,box:'#3a4226',back:'#14180c',cone:[.9,1.15,.55],led:['#b6ff3a','#ff9a1a','#b6ff3a']},
  uv:{em:1.15,box:'#2a0a4a',back:'#1a0630',cone:[5.2,.5,4.2],led:['#ff2fd8','#39ff5a','#00e5ff'],cem:.55},
  rost:{em:0,box:'#5a3a2a',back:'#1c100a',cone:[1.7,.95,.6],led:['#ff7a10','#ffb000','#ff4a10']},
  kuh:{em:0,box:'#efeae0',back:'#1a1a1e',cone:[2.6,1.6,1.9],led:['#ff8ac0','#ffffff','#ff8ac0']},
  gold:{em:.10,box:'#b8781a',back:'#2e1a04',cone:[3.6,2.2,.5],led:['#fff2a0','#ffc23a','#fff2a0'],gl:.9},
  hell:{em:.85,box:'#1a0806',back:'#2a0a04',cone:[4.2,1.1,.25],led:['#ff3a10','#ffb000','#ff6a10'],cem:.35},
  spiegel:{em:.4,box:'#7482b4',back:'#10142a',cone:[1.9,2.3,3.6],led:['#ffffff','#8ad8ff','#ff9af0'],gl:1}};
function rl32Tex(k){const key='rl32'+k;if(RIG3.tex[key])return RIG3.tex[key];const S=512,[c,x]=mkCv(S,S);x.imageSmoothingEnabled=true;const r=rigRng(k.length*97+k.charCodeAt(0));
  // Muster nahtlos kachelbar: alles nahe am Rand wird versetzt noch einmal gezeichnet
  const wrap=(cx,cy,R,f)=>{for(const dx of[-S,0,S])for(const dy of[-S,0,S])if(cx+dx+R>0&&cx+dx-R<S&&cy+dy+R>0&&cy+dy-R<S){x.save();x.translate(cx+dx,cy+dy);f();x.restore();}};
  const blob=(R,n,q)=>{x.beginPath();const a0=r()*TAU,P=[];for(let i=0;i<n;i++)P.push(R*(1-q+r()*q*1.6));for(let i=0;i<=n;i++){const a=a0+i/n*TAU,rr=P[i%n],m=a0+(i-.5)/n*TAU,rm=(P[i%n]+P[(i+n-1)%n])/2*1.12;if(!i)x.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);else x.quadraticCurveTo(Math.cos(m)*rm,Math.sin(m)*rm,Math.cos(a)*rr,Math.sin(a)*rr);}x.closePath();};
  if(k==='tarn'){x.fillStyle='#66743c';x.fillRect(0,0,S,S);for(const[col,n,R]of[['#2f3a1c',16,74],['#6e5230',13,58],['#1c2012',11,46],['#8c9a58',9,34]])for(let i=0;i<n;i++){const cx=r()*S,cy=r()*S,rr=R*(.6+r()*.7),sd=[r(),r()];wrap(cx,cy,rr*1.8,()=>{x.rotate(sd[0]*3);x.scale(1.5,.72);const r0=rigRng(i*13+R);const q=r;x.fillStyle=col;x.beginPath();for(let a=0;a<=10;a++){const an=a/10*TAU,l=rr*(.62+.5*Math.abs(Math.sin(an*2+sd[1]*6))+.12*r0());if(!a)x.moveTo(Math.cos(an)*l,Math.sin(an)*l);else x.lineTo(Math.cos(an)*l,Math.sin(an)*l);}x.closePath();x.fill();});}
    for(let i=0;i<5200;i++){x.fillStyle=r()<.5?'rgba(0,0,0,.10)':'rgba(255,255,220,.06)';x.fillRect(r()*S,r()*S,2,2);}}
  else if(k==='uv'){x.fillStyle='#1c0634';x.fillRect(0,0,S,S);const cs=['#ff2fd8','#39ff5a','#00e5ff','#fff200','#ff7a10'];
    for(let i=0;i<16;i++){const cx=r()*S,cy=r()*S,R=16+r()*46,col=cs[i%5],ph=r()*TAU,tu=2+r()*1.4;wrap(cx,cy,R*1.2,()=>{x.strokeStyle=col;x.lineWidth=5+R*.06;x.lineCap='round';x.beginPath();for(let a=0;a<tu*TAU;a+=.2){const q=R*a/(tu*TAU);x.lineTo(Math.cos(a+ph)*q,Math.sin(a+ph)*q);}x.stroke();});}
    for(let i=0;i<120;i++){const cx=r()*S,cy=r()*S,R=2+r()*r()*15,col=cs[Math.floor(r()*5)],dr=r()<.35?20+r()*70:0;wrap(cx,cy,R+dr,()=>{x.fillStyle=col;x.beginPath();x.arc(0,0,R,0,TAU);x.fill();if(dr){x.fillRect(-R*.28,0,R*.56,dr);x.beginPath();x.arc(0,dr,R*.42,0,TAU);x.fill();}});}}
  else if(k==='rost'){const g=x.createLinearGradient(0,0,S,S);g.addColorStop(0,'#4f5a63');g.addColorStop(.5,'#66727a');g.addColorStop(1,'#4f5a63');x.fillStyle=g;x.fillRect(0,0,S,S);
    for(let i=0;i<230;i++){const cx=r()*S,cy=r()*S,big=i<46,R=big?40+r()*46:6+r()*26,col=big?['#7a3a1a','#96481c'][i%2]:['#5a2814','#c06a2c','#3a221a','#d07a34','#8a9aa2'][Math.floor(r()*5)],al=big?.5+r()*.35:.2+r()*.4;wrap(cx,cy,R*1.5,()=>{x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.ellipse(0,0,R,R*(.5+r()*.5),r()*3,0,TAU);x.fill();x.globalAlpha=1;});}
    for(let i=0;i<9000;i++){x.fillStyle=['rgba(40,18,8,.4)','rgba(240,160,90,.3)','rgba(90,90,96,.3)'][i%3];x.fillRect(r()*S,r()*S,1.5+r()*2.5,1.5+r()*2.5);}
    for(let i=0;i<34;i++){const px=r()*S,py=r()*S,l=40+r()*150;const gg=x.createLinearGradient(0,py,0,py+l);gg.addColorStop(0,'rgba(60,24,10,.55)');gg.addColorStop(1,'rgba(60,24,10,0)');x.fillStyle=gg;x.fillRect(px,py,2+r()*5,l);}
    // Blechplatten mit Nieten
    x.strokeStyle='rgba(20,8,4,.75)';x.lineWidth=5;for(const q of[0,256]){x.beginPath();x.moveTo(q,0);x.lineTo(q,S);x.moveTo(0,q);x.lineTo(S,q);x.stroke();}
    for(let a=0;a<2;a++)for(let i=0;i<8;i++)for(const s of[16,240]){const P=[a*256+s,i*64+32],Q=[i*64+32,a*256+s];for(const[px,py]of[P,Q]){x.fillStyle='#2a140c';x.beginPath();x.arc(px+1.5,py+2,8,0,TAU);x.fill();x.fillStyle='#b87a4c';x.beginPath();x.arc(px,py,7,0,TAU);x.fill();x.fillStyle='rgba(255,220,180,.6)';x.beginPath();x.arc(px-2,py-2.5,2.4,0,TAU);x.fill();}}}
  else if(k==='kuh'){x.fillStyle='#f6f2e8';x.fillRect(0,0,S,S);for(let i=0;i<15;i++){const cx=r()*S,cy=r()*S,R=26+r()*64,s1=1+Math.floor(r()*9999);wrap(cx,cy,R*2,()=>{const q=rigRng(s1);x.fillStyle='#17171b';x.beginPath();const n=9,P=[];for(let j=0;j<n;j++)P.push(R*(.62+q()*.75));const pt=j=>[Math.cos(j/n*TAU)*P[(j+n)%n],Math.sin(j/n*TAU)*P[(j+n)%n]*.8];let a=pt(0),b=pt(n-1);x.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);for(let j=0;j<n;j++){const p=pt(j),nx=pt(j+1);x.quadraticCurveTo(p[0],p[1],(p[0]+nx[0])/2,(p[1]+nx[1])/2);}x.closePath();x.fill();});}
    for(let i=0;i<5200;i++){const px=r()*S,py=r()*S;x.strokeStyle='rgba(120,110,100,.10)';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px+1.5,py+5);x.stroke();}}
  else if(k==='gold'){const g=x.createLinearGradient(0,0,0,S);for(let i=0;i<=8;i++)g.addColorStop(i/8,i%2?'#7c4a08':'#d8962a');x.fillStyle=g;x.fillRect(0,0,S,S);
    for(let i=0;i<900;i++){x.fillStyle=r()<.3?'rgba(255,236,150,.26)':'rgba(70,34,0,.16)';x.fillRect(0,r()*S,S,1+r()*1.5);}
    for(let a=0;a<4;a++)for(let b=0;b<4;b++){const cx=a*128+(b%2?64:0)+32,cy=b*128+64;wrap(cx,cy,60,()=>{x.strokeStyle='rgba(60,28,0,.8)';x.lineWidth=5;x.beginPath();x.moveTo(0,-46);x.lineTo(30,0);x.lineTo(0,46);x.lineTo(-30,0);x.closePath();x.stroke();x.strokeStyle='rgba(255,240,170,.95)';x.lineWidth=3;x.beginPath();x.moveTo(-27,0);x.lineTo(0,-42);x.lineTo(27,0);x.stroke();x.fillStyle='rgba(255,226,120,.85)';x.beginPath();x.moveTo(0,-18);x.lineTo(11,0);x.lineTo(0,18);x.lineTo(-11,0);x.closePath();x.fill();});}}
  else if(k==='hell'){x.fillStyle='#120504';x.fillRect(0,0,S,S);const lay=(col,h0,n,al)=>{x.fillStyle=col;x.globalAlpha=al;x.beginPath();x.moveTo(-40,S+4);for(let i=0;i<=n;i++){const px=i/n*S,s1=Math.sin(i%n*2.4+h0)*.5+.5,top=S-h0*(.55+.75*s1),w=S/n;x.bezierCurveTo(px-w*.55,S-h0*.25,px-w*.05,top+h0*.35,px+Math.sin(i%n*1.7)*w*.35,top);x.bezierCurveTo(px+w*.1,top+h0*.4,px+w*.3,S-h0*.42,px+w*.5,S-h0*.12);}x.lineTo(S+40,S+4);x.closePath();x.fill();x.globalAlpha=1;};
    lay('#7a1406',430,5,1);lay('#d8330a',350,6,1);lay('#ff7a10',262,7,1);lay('#ffc21a',176,8,1);lay('#fff2a8',92,9,1);
    for(let i=0;i<70;i++){const px=r()*S,py=r()*S*.8;x.fillStyle=['#ff7a10','#ffc21a','#ff3a10'][i%3];x.globalAlpha=.4+r()*.6;x.beginPath();x.arc(px,py,1.5+r()*3.5,0,TAU);x.fill();}x.globalAlpha=1;}
  else{x.fillStyle='#0c1020';x.fillRect(0,0,S,S);const n=16,w=S/n;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const v=r(),h=r();const g=x.createLinearGradient(a*w,b*w,a*w+w,b*w+w);const L=v<.09?96:v<.34?58+r()*18:20+r()*24,hu=h<.3?190+r()*50:h<.46?292+r()*40:222,sa=h<.46?74:30;g.addColorStop(0,'hsl('+hu+','+sa+'%,'+Math.min(98,L+12)+'%)');g.addColorStop(1,'hsl('+hu+','+sa+'%,'+Math.max(18,L-22)+'%)');x.fillStyle=g;x.fillRect(a*w+1.5,b*w+1.5,w-3,w-3);if(v<.09){x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(a*w+w*.36,b*w+w*.34,w*.2,0,TAU);x.fill();}}}
  const t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.anisotropy=8;return RIG3.tex[key]=t;}
const RL32S={k:ls26('ff32Rig','std')};
function rl32Open(q){return !q.lv||xp26L().lv>=q.lv;}
function rl32Cur(){const q=RL32.find(q=>q.k===RL32S.k)||RL32[0];return rl32Open(q)?q.k:'std';}
{const _wm=r3WoodMat;r3WoodMat=function(k){const m=_wm.apply(this,arguments);m.userData.wk=k;return m;};}
{const _cf=rig3Cfg;rig3Cfg=function(){const c=_cf.apply(this,arguments);c.look=rl32Cur();return c;};}
{const _ky=rig3Key;rig3Key=function(cfg){return _ky.apply(this,arguments)+(cfg&&cfg.look&&cfg.look!=='std'?'|'+cfg.look:'');};}
function rl32Apply(G,look){const L=RL32_D[look];if(!L||!G)return;const tex=rl32Tex(look),shk=G.userData.parts&&G.userData.parts.shk,cw=new T3.Color(),box=new T3.Color(L.box),back=new T3.Color(L.back),led=L.led.map(c=>new T3.Color(c)),ref=['#17171c','#0c0c10','#2c1008','#140604'].map(c=>new T3.Color(c)),lr=['#00e5ff','#ff00c8','#fff200'].map(c=>new T3.Color(c)),near=(a,b)=>Math.abs(a.r-b.r)+Math.abs(a.g-b.g)+Math.abs(a.b-b.b)<.006,glow=[];
  const go=o=>{if(o===shk)return;if(o.isMesh&&o.material&&o.material.userData){const m=o.material,u=m.userData.u,wk=m.userData.wk,g=o.geometry;
      if(wk&&wk!=='pal'&&wk!=='board'){m.map=tex;m.needsUpdate=true;if(u&&u.uEm){u.uEm.value=L.em;if(L.em)glow.push([u.uEm,L.em]);}if(look==='hell')rl32Up(g);if(L.gl&&!g.attributes.gloss)g.setAttribute('gloss',new T3.BufferAttribute(new Float32Array(g.attributes.position.count).fill(L.gl),1));}
      else if(g===RIG3.geo.cone){m.color.setRGB(L.cone[0],L.cone[1],L.cone[2]);if(L.cem&&u&&u.uEm){u.uEm.value=L.cem;glow.push([u.uEm,L.cem]);}}
      else if(g&&g!==RIG3.geo.ring&&m.vertexColors&&g.attributes.color){const a=g.attributes.color,gl=g.attributes.gloss;let ch=0;for(let i=0;i<a.count;i++){cw.setRGB(a.getX(i),a.getY(i),a.getZ(i));let t=null;if(near(cw,ref[0]))t=box;else if(near(cw,ref[1])||near(cw,ref[2])||near(cw,ref[3]))t=back;else for(let j=0;j<3;j++)if(near(cw,lr[j]))t=led[j];if(t){a.setXYZ(i,t.r,t.g,t.b);if(L.gl&&gl&&t===box)gl.setX(i,L.gl);ch=1;}}if(ch){a.needsUpdate=true;if(gl)gl.needsUpdate=true;}}}
    for(const q of o.children)go(q);};go(G);G.userData.rl32=glow;}
// Flammen: Bildkoordinaten neu, damit sie an jeder Kiste unten beginnen und nach oben schlagen
function rl32Up(g){const p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;if(!uv)return;g.computeBoundingBox();const y0=g.boundingBox.min.y,H=Math.max(20,g.boundingBox.max.y-y0);
  for(let i=0;i<p.count;i++)uv.setXY(i,(Math.abs(n.getX(i))>.7?p.getZ(i):p.getX(i))/34,Math.min(.995,(p.getY(i)-y0)/(H*1.12)));uv.needsUpdate=true;}
// Leuchtende Looks gehen mit dem Beat; am beschlagnahmten Rig glimmen sie nur
{const _st=rig3State;rig3State=function(G,mode,bp){const r=_st.apply(this,arguments),L=G&&G.userData.rl32;if(L){const k=mode==='dark'?.12:mode==='pump'?1.25:.8+.45*Math.max(0,bp||0);for(const q of L)q[0].value=q[1]*k;}return r;};}
{const _rb=rig3Build;rig3Build=function(cfg){const G=_rb.apply(this,arguments);try{if(cfg&&cfg.look&&cfg.look!=='std')rl32Apply(G,cfg.look);}catch(e){console.warn('Rig-Look',e);}return G;};}
function rl32Wear(k){const q=RL32.find(q=>q.k===k);if(!q||!rl32Open(q))return false;RL32S.k=k;ss26('ff32Rig',k);rl32Free();return true;}
// Zwischenspeicher leeren, damit alle Bilder des Rigs neu entstehen
function rl32Free(){try{_crewKey=null;_rigHQKey=null;SPR.rigHQ=null;for(const q in RIG3S)delete RIG3S[q];if(state==='MENU')bakeRig();}catch(e){console.warn('Rig-Look',e);}}
// ---------- 2) Belohnungen bis Stufe 50: Titel, Leuchtfarben, Schallplatten-Ring ----------
const TI32=[{k:'frisch',n:'FRISCHLING',lv:1},{k:'staub',n:'STAUBFRESSER',lv:5},{k:'bass',n:'BASSJUNKIE',lv:10},{k:'kabel',n:'KABELTRÄGER',lv:15},{k:'box',n:'BOXENKLETTERER',lv:20},{k:'agg',n:'AGGREGAT-FLÜSTERER',lv:23},
  {k:'frueh',n:'FRÜHSCHICHT-RAVER',lv:27},{k:'matsch',n:'SCHLAMMKÖNIG',lv:32},{k:'nebel',n:'NEBELMASCHINIST',lv:37},{k:'rig',n:'RIG-GENERAL',lv:41},{k:'wach',n:'LEGENDE OHNE SCHLAF',lv:46},{k:'ur',n:'TEK-URGESTEIN',lv:48},{k:'schakal',n:'SCHAKAL-KÖNIG',lv:50}];
const GL32={gift:['GIFTGRÜN','#7dff3a',29],eis:['EISBLAU','#7adcff',34],blut:['BLUTROT','#ff1a34',43]};
{const R=XPR26;for(const h in FIT32)for(const f of FIT32[h])if(f.lv)R.push([f.lv,'fit',h+':'+f.k,'OUTFIT: '+HERO[h].name+' · '+f.n]);
  for(const q of RL32)if(q.lv)R.push([q.lv,'rig',q.k,'RIG-LACK: '+q.n]);for(const t of TI32)if(t.lv>1)R.push([t.lv,'ti',t.k,'TITEL: '+t.n]);
  for(const g in GL32)R.push([GL32[g][2],'glow',g,'LEUCHTEN: '+GL32[g][0]]);R.push([38,'ring',4,'SCHALLPLATTE UNTER DEM HELDEN']);R.sort((a,b)=>a[0]-b[0]);XP26.B=null;}
const TI32S={k:ls26('ff32Ti','')};
function ti32Cur(){const lv=xp26L().lv,c=TI32.find(t=>t.k===TI32S.k);if(c&&lv>=c.lv)return c;let b=TI32[0];for(const t of TI32)if(lv>=t.lv)b=t;return b;}
function lv32Rows(a,b){return XPR26.filter(r=>r[0]>a&&r[0]<=b);}
function lv32Next(lv){return XPR26.find(r=>r[0]>lv)||null;}
const n32=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,{en:',',fr:' ',pl:' ',cs:' '}[LANG]||'.');
// Meldungen: im Spiel wie bisher, bei offenem Fenster und im Menü oben in der Mitte über allem
{const d=document.createElement('div');d.id='toast32';document.body.appendChild(d);const st=document.createElement('style');st.textContent='#toast32{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;z-index:95;font-size:clamp(10px,1.15vw,14px);width:min(92vw,34em)}#toast32 .t26{transform:translateY(-14px);text-align:center;background:rgba(14,5,30,.96)}#toast32 .t26.on{transform:none}';document.head.appendChild(st);
  toast26=function(title,sub,col){const win=state==='MENU'||document.body.classList.contains('ws28on')||(typeof PZ26!=='undefined'&&PZ26.on),c=(win?$('toast32'):null)||$('toast26')||$('toast32');const d=document.createElement('div');d.className='t26';d.style.setProperty('--tc',col||'#ffe600');
    const b=document.createElement('b');b.textContent=tr(title);d.appendChild(b);if(sub){const s=document.createElement('span');s.textContent=tr(sub);d.appendChild(s);}
    c.appendChild(d);while(c.children.length>3)c.firstChild.remove();requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('on')));
    setTimeout(()=>{d.classList.remove('on');setTimeout(()=>d.remove(),450);},win?4600:3600);};}
xp26Add=function(n){n=Math.round(n||0);if(n<=0)return;const a=xp26L().lv;XP26.xp+=n;XP26.lvGain+=n;XP26.c=null;XP26.B=null;st26Dirty=true;const b=xp26L().lv;
  if(b>a){for(let l=Math.max(a+1,b-2);l<=b;l++)toast26('CREW-RUF STUFE '+l+'!',XPR26.filter(x=>x[0]===l).map(r=>tr(r[3])).join(' · '),'#28e07a');try{SFX.good();}catch(e){}if(b>=10)ach26('xp10');if(b>=25)ach26('xp25');if(b>=50)ach26('xp50');}};
// Leuchtfarbe: das bestehende Leuchten nimmt die Heldenfarbe – für die neuen Farben wird sie kurz ausgetauscht. Ring 4: drehende Schallplatte
function vin32(){if(HL26.vin)return HL26.vin;const S=512,[c,x]=mkCv(S,S);x.imageSmoothingEnabled=true;const m=S/2;x.fillStyle='#0b0a10';x.beginPath();x.arc(m,m,m-3,0,TAU);x.fill();
  for(let r=m-10;r>m*.40;r-=3.1){x.strokeStyle='rgba(255,255,255,'+(.05+.09*Math.abs(Math.sin(r*.31)))+')';x.lineWidth=1.1;x.beginPath();x.arc(m,m,r,0,TAU);x.stroke();}
  for(const a of[.6,.6+Math.PI]){const g=x.createConicGradient?x.createConicGradient(a-.35,m,m):null;if(!g)break;g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.055,'rgba(210,225,255,.42)');g.addColorStop(.11,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(m,m,m-8,0,TAU);x.arc(m,m,m*.38,0,TAU,true);x.fill();}
  x.fillStyle='#ffffff';x.beginPath();x.arc(m,m,m*.36,0,TAU);x.fill();x.fillStyle='rgba(10,4,20,.82)';for(let i=0;i<8;i++){x.save();x.translate(m,m);x.rotate(i*TAU/8);x.beginPath();x.moveTo(0,-m*.10);x.lineTo(m*.045,-m*.33);x.lineTo(-m*.045,-m*.33);x.closePath();x.fill();x.restore();}x.fillStyle='#0b0a10';x.beginPath();x.arc(m,m,m*.055,0,TAU);x.fill();
  const t=new T3.CanvasTexture(c);t.anisotropy=8;const ge=new T3.PlaneGeometry(66,66);ge.rotateX(-Math.PI/2);const ma=new T3.MeshBasicMaterial({map:t,transparent:true,opacity:.9,depthWrite:false,fog:false}),me=new T3.Mesh(ge,ma);me.position.y=-.12;me.frustumCulled=false;me.renderOrder=2;return HL26.vin=me;}
{const _h=hl26Hero;hl26Hero=function(){const cs=xp26Cos(),G=GL32[cs.glow],H=HERO[hero],c0=H&&H.col;if(G&&H)H.col=G[1];try{_h.apply(this,arguments);}finally{if(G&&H)H.col=c0;}
  if(!HL26.ring||!HL26.on)return;const v=cs.ring>=4;if(v&&!HL26.vin)HL26.ring.add(vin32());if(HL26.vin){HL26.vin.visible=v;if(v){HL26.vin.rotation.y=-T*.058;HL26.vin.material.color.copy(HL26.r1.material.color).lerp(_m32c.set('#ffffff'),.35);HL26.star.visible=false;HL26.r2.scale.setScalar(1.09);}else HL26.r2.scale.setScalar(1);}};}
// ---------- 3) Neue Erfolge ----------
for(const k of['ex','chk','pdog','reiter','laerm','zivi','buy','eur','vg','vgOk','vgNo','bake'])if(typeof ST32[k]!=='number')ST32[k]=0;for(const k of['mx','wp'])if(!ST32[k]||typeof ST32[k]!=='object')ST32[k]={};
ACH26_L.push(['mix1','KÜCHENHEXE','DIE ERSTE MISCHUNG IN DER HEXENKÜCHE GEBRAUT'],['mix7','KESSELPROFESSOR','ALLE 7 MISCHUNGEN DER HEXENKÜCHE GEBRAUT'],['bake1','BACKSTUBE','ETWAS IN DER HEXENKÜCHE GEBACKEN'],
  ['wpn1','BASTELSTUNDE','DIE ERSTE EIGENBAU-WAFFE GEBAUT'],['wpn6','SCHROTT-INGENIEUR','ALLE 6 EIGENBAU-WAFFEN GEBAUT'],['buy10','STAMMKUNDSCHAFT','10 SACHEN BEI HÄNDLERN GEKAUFT'],['tq1','BOTENGANG','DEN ERSTEN HÄNDLER-AUFTRAG ERLEDIGT'],
  ['tq10','VERLASS AUF DICH','10 HÄNDLER-AUFTRÄGE ERLEDIGT'],['eur50','KLEINGELD','50 € IN MÜNZEN EINGESAMMELT'],['eur500','DICKE HOSE','500 € IN MÜNZEN EINGESAMMELT'],['vg1','GUT ABGESTIMMT','VORGEGLÜHT, OHNE DASS JEMAND ABSCHMIERT'],
  ['vgno','KLARER KOPF','TROTZ VOLLEM BEUTEL NÜCHTERN ZUM TEK'],['ex10','SCHLUSSAKKORD','10 EXEKUTIONEN IM RIG-STURM'],['ex100','DAS GROSSE FINALE','100 EXEKUTIONEN IM RIG-STURM'],['chk5','ARMES SCHWEIN','5-MAL MIT DIMITRI POLIZISTENARME ALS CHAKO BENUTZT'],
  ['dog10','HUNDEFLÜSTERER','10 POLIZEIHUNDE VERJAGT – KEINEM WURDE WEHGETAN'],['rei5','ABGESATTELT','5 REITERBULLEN AUS DEM SATTEL GEHOLT'],['lae5','RUHESTÖRUNG','5 LÄRMSCHUTZ-BEAMTE ERLEDIGT'],['ziv1','ENTTARNT','DEN ERSTEN ZIVILFAHNDER ENTTARNT'],
  ['ziv10','SPITZELJÄGER','10 ZIVILFAHNDER VOM TEK GEJAGT'],['dj5','RESIDENT-DJ','5-MAL AM EIGENEN RIG AUFGELEGT'],['djp','BEATMASCHINE','ALLE 8 PLATTEN PERFEKT GETROFFEN'],['mode4','MODENSCHAU','ALLEN VIER HELDEN EIN ANDERES OUTFIT ANGEZOGEN'],
  ['rigl','FRISCH LACKIERT','DEM EIGENEN RIG EINE NEUE LACKIERUNG VERPASST'],['xp25','SZENE-GRÖSSE','CREW-RUF STUFE 25 ERREICHT'],['xp50','UNSTERBLICH','CREW-RUF STUFE 50 ERREICHT']);
// Fortschritt je Erfolg: [Zähler, Ziel] (nur dort, wo gezählt wird)
const _a32=(o,k,n)=>()=>[o[k]||0,n],_k32=(o,k,n)=>()=>[Object.keys(o[k]||{}).length,n];
const ACH32_P={k1:_a32(ST26,'kills',1),k100:_a32(ST26,'kills',100),k1000:_a32(ST26,'kills',1000),k5000:_a32(ST26,'kills',5000),hs50:_a32(ST26,'heads',50),hs500:_a32(ST26,'heads',500),gib:_a32(ST26,'gib',100),veh:_a32(ST26,'veh',1),veh10:_a32(ST26,'veh',10),burn:_a32(ST26,'burn',25),
  dildo:_a32(ST26,'dildo',10),rip:_a32(ST26,'rip',10),el1:_a32(ST26,'elite',1),el50:_a32(ST26,'elite',50),rig1:_a32(ST26,'rigs',1),rig50:_a32(ST26,'rigs',50),boss10:_a32(ST26,'boss',10),sup10:_a32(ST26,'sup',10),crew4:_k32(ST26,'heroes',4),day7:()=>[(ST26.days||[]).length,7],
  gS6:()=>{const B=ls26('ffLvB26',{});return[COUNTRIES.filter(C=>B[C.k]&&B[C.k].g>=3).length,6];},xp10:()=>[xp26L().lv,10],xp25:()=>[xp26L().lv,25],xp50:()=>[xp26L().lv,50],mix1:_k32(ST32,'mx',1),mix7:_k32(ST32,'mx',7),bake1:_a32(ST32,'bake',1),wpn1:_k32(ST32,'wp',1),wpn6:_k32(ST32,'wp',6),buy10:_a32(ST32,'buy',10),
  tq1:_a32(ST32,'tq',1),tq10:_a32(ST32,'tq',10),eur50:()=>[Math.floor(ST32.eur/100),50],eur500:()=>[Math.floor(ST32.eur/100),500],vg1:_a32(ST32,'vgOk',1),vgno:_a32(ST32,'vgNo',1),ex10:_a32(ST32,'ex',10),ex100:_a32(ST32,'ex',100),chk5:_a32(ST32,'chk',5),dog10:_a32(ST32,'pdog',10),rei5:_a32(ST32,'reiter',5),
  lae5:_a32(ST32,'laerm',5),ziv1:_a32(ST32,'zivi',1),ziv10:_a32(ST32,'zivi',10),dj5:_a32(ST32,'dj',5),djp:_a32(ST32,'djFull',1),mode4:()=>[Object.keys(FIT32).filter(h=>FIT32S[h]!=='std').length,4]};
function ach32Go(...L){for(const id of L){if(ACH26.got[id])continue;const p=ACH32_P[id]&&ACH32_P[id]();if(p&&p[0]>=p[1])ach26(id);}}
function ach32Add(k,n,...L){ST32[k]=(ST32[k]||0)+n;st26Dirty=true;ach32Go(...L);}
{const f=st26Save;st26Save=function(){const r=f.apply(this,arguments);st32Save();return r;};}
{const f=lab28Mix;lab28Mix=function(){const b=k=>{let n=0;for(const q in VG31.bag)n+=VG31.bag[q]|0;return n;},l0=Object.assign({},C28.lv),b0=b(),p0=C28.prof,r=f.apply(this,arguments);
  try{if(C28.prof===p0)for(const k in C28.lv)if((C28.lv[k]|0)>(l0[k]|0)){ST32.mx[k]=1;st26Dirty=true;xp26Add(40);ach32Go('mix1','mix7');}if(b()>b0){xp26Add(20);ach32Add('bake',1,'bake1');}}catch(e){console.error('3D-32 Erfolge',e);}return r;};}
{const f=ws28Build;ws28Build=function(w){const n0=C28.built.length,r=f.apply(this,arguments);try{if(C28.built.length>n0){ST32.wp[w]=1;xp26Add(80);ach32Go('wpn1','wpn6');}}catch(e){console.error('3D-32 Erfolge',e);}return r;};}
{const f=tr30Buy;tr30Buy=function(){const c0=EUR30.c,r=f.apply(this,arguments);try{if(EUR30.c<c0){xp26Add(10);ach32Add('buy',1,'buy10');}}catch(e){console.error('3D-32 Erfolge',e);}return r;};}
{const f=eur30Got;eur30Got=function(v){const r=f.apply(this,arguments);try{if(v>0)ach32Add('eur',v,'eur50','eur500');}catch(e){}return r;};}
{const f=tq32Give;tq32Give=function(){const n=ST32.tq,r=f.apply(this,arguments);try{if(ST32.tq>n)ach32Go('tq1','tq10');}catch(e){}return r;};}
{const f=vg31Finish;vg31Finish=function(){const was=VG31.open&&!VG31.spin,L=Object.values(VG31.hs||{}).filter(s=>s&&s.taken&&Object.keys(s.taken).length),full=was&&vg31Subs().reduce((a,q)=>a+q.n,0)>=3,r=f.apply(this,arguments);
  try{if(was&&!VG31.open){if(L.length){ST32.vg++;if(L.every(s=>s.res==='ok'))ach32Add('vgOk',1,'vg1');}else if(full)ach32Add('vgNo',1,'vgno');st26Dirty=true;}}catch(e){console.error('3D-32 Erfolge',e);}return r;};}
{const f=x32Count;x32Count=function(){f.apply(this,arguments);xp26Add(2);ach32Add('ex',1,'ex10','ex100');};}
{const f=x32RipArms;x32RipArms=function(){const c0=X32.chaku,r=f.apply(this,arguments);try{if(X32.chaku&&X32.chaku!==c0)ach32Add('chk',1,'chk5');}catch(e){}return r;};}
{const f=x32bCount;x32bCount=function(k){f.apply(this,arguments);if(k==='pdog'||k==='reiter'||k==='laerm'||k==='zivi')ach32Add(k,1,{pdog:'dog10',reiter:'rei5',laerm:'lae5',zivi:'ziv1'}[k],k==='zivi'?'ziv10':'ziv1');};}
function dj32Ach(){xp26Add(20);ach32Go('dj5','djp');}
{const f=fit32Wear;fit32Wear=function(){const r=f.apply(this,arguments);setTimeout(()=>{try{ach32Go('mode4');}catch(e){}},60);return r;};}
{const f=rl32Wear;rl32Wear=function(k){const r=f.apply(this,arguments);if(r&&k!=='std')ach26('rigl');return r;};}
// Was vor diesem Stand schon gebraut und gebaut wurde, zählt mit; verdiente Erfolge kommen beim nächsten Spielstart nach
function ach32Old(){for(const K of['ff28S','ff28A']){const o=ls26(K,null);if(!o||typeof o!=='object')continue;for(const k in o.lv||{})if((o.lv[k]|0)>0)ST32.mx[k]=1;for(const w of Array.isArray(o.built)?o.built:[])ST32.wp[w]=1;}
  for(const id in ACH32_P)if(id!=='gS6'||ACH32_P.gS6()[0]>=6)ach32Go(id);}
{let once=0;const f=setupLevel;setupLevel=function(){const r=f.apply(this,arguments);if(!once){once=1;setTimeout(()=>{try{ach32Old();}catch(e){console.error('3D-32 Erfolge',e);}},1500);}return r;};}
// ---------- 4) Fenster „Erfolge & Crew“ neu: Stufe mit Fortschritt, vier Reiter ----------
const LV32={tab:'rew',seen:Object.assign({p:0,g:0},ls26('ff32Seen',{})),th:{},q:[],busy:0};
{const st=document.createElement('style');st.id='st32e';st.textContent=`
#mp26.lv32 .p26i{width:min(940px,100%)}#mp26.lv32 .mpBody{gap:clamp(7px,1.6vh,12px);font-size:clamp(10px,1.15vw,13px)}
.l32t{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr);gap:6px 14px;align-items:center;padding:10px 14px;border-radius:14px;background:linear-gradient(120deg,rgba(40,224,122,.16),rgba(0,229,255,.07) 60%,rgba(255,47,122,.12));border:1px solid rgba(40,224,122,.45)}
.l32n{width:clamp(48px,6.4vw,74px);aspect-ratio:1;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:conic-gradient(#28e07a var(--p),rgba(255,255,255,.13) 0);position:relative}
.l32n::before{content:"";position:absolute;inset:5px;border-radius:50%;background:#12071f}.l32n b{position:relative;font-family:var(--fd);font-weight:400;font-size:clamp(21px,3vw,34px);line-height:1;color:#fff}.l32n small{position:relative;font-family:var(--fm);font-size:8px;letter-spacing:.1em;color:#9ff0c0}
.l32m b{display:block;font-family:var(--fd);font-weight:400;font-size:clamp(18px,2.5vw,29px);letter-spacing:.05em;line-height:1.1;color:#fff;text-shadow:0 0 16px rgba(40,224,122,.6)}.l32m small{color:#bfe9d0}.l32m .xpbar{margin:.35em 0 .25em}
.l32x{border-left:1px solid rgba(255,255,255,.14);padding-left:14px}.l32x small{display:block;color:#ffcf5a;letter-spacing:.08em}.l32x div{display:flex;align-items:center;gap:9px;margin-top:4px;color:#fff;font-family:var(--f);line-height:1.25}.l32x canvas{width:34px;height:34px;flex:0 0 auto}
.l32tb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) auto;gap:6px;position:sticky;top:-16px;z-index:4;margin:0 -6px;padding:8px 6px;background:linear-gradient(180deg,rgba(20,8,42,.98) 82%,rgba(20,8,42,0))}.l32tb .tb{margin:0;padding:.6em .3em;min-height:34px;font-size:clamp(10px,1.15vw,13px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.l32g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,14.5em),1fr));gap:6px}
.l32c{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:9px;padding:.42em .7em .42em .5em;border-radius:12px;background:rgba(0,0,0,.26);border:1px solid rgba(255,255,255,.1);color:#a99bc6;text-align:left;line-height:1.25}
.l32c canvas{width:32px;height:32px;filter:saturate(.75) brightness(.7)}.l32c b{display:block;font-family:var(--f);font-size:.82em;letter-spacing:.06em;color:#cfc3ea;font-weight:700}.l32c i{font-style:normal;font-family:var(--fd);font-size:1.5em;color:rgba(255,255,255,.38)}
.l32c.ok{background:rgba(40,224,122,.11);border-color:rgba(40,224,122,.42);color:#eafff2}.l32c.ok canvas{filter:none}.l32c.ok b{color:#8ff5b8}.l32c.ok i{color:#28e07a}
.l32c.nx{border-color:#ffcf5a;box-shadow:0 0 16px rgba(255,207,90,.28);color:#fff}.l32c.nx canvas{filter:none}.l32c.nx i{color:#ffcf5a}.l32c.nx b{color:#ffcf5a}
.l32s{display:flex;flex-direction:column;gap:6px}.l32s h3{margin:.3em 0 0;text-align:left}.l32k{display:flex;flex-wrap:wrap;gap:6px}.l32k .tb{margin:0;min-height:34px;padding:.55em .95em}.l32k .tb:disabled{opacity:.42}
.l32r{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,11.5em),1fr));gap:8px}.l32r button{display:flex;flex-direction:column;gap:5px;padding:6px 6px 8px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:linear-gradient(180deg,rgba(60,26,110,.5),rgba(8,3,20,.8));color:#fff;font-family:var(--f);font-size:1em;letter-spacing:.03em;cursor:pointer;text-align:center}
.l32r canvas{width:100%;aspect-ratio:1.12;border-radius:8px;background:radial-gradient(circle at 50% 75%,rgba(255,47,122,.28),rgba(0,0,0,.25) 70%)}.l32r small{font-family:var(--fm);font-size:.78em;color:#ffcf5a}.l32r button[aria-pressed="true"]{border-color:var(--cyan);box-shadow:0 0 18px rgba(0,229,255,.38)}.l32r button[aria-pressed="true"] small{color:#28e07a}.l32r button:disabled{cursor:default;color:#a99bc6}.l32r button:disabled canvas{filter:brightness(.66)}
#mp26.lv32 .ach{display:flex;flex-direction:column;gap:.2em;color:#b3a5d0;padding:.55em .75em .6em}#mp26.lv32 .ach.ok{color:#f4ecff}#mp26.lv32 .ach u{display:block;height:5px;border-radius:5px;background:rgba(255,255,255,.12);overflow:hidden;text-decoration:none;margin-top:auto}#mp26.lv32 .ach u i{display:block;height:100%;background:linear-gradient(90deg,#ff2f7a,#ffcf5a)}#mp26.lv32 .ach em{font-style:normal;color:#ffcf5a;font-size:.9em}#mp26.lv32 .achg{grid-template-columns:repeat(auto-fill,minmax(min(100%,14em),1fr))}
#mp26.lv32 .gpf{outline:3px solid #fff200;outline-offset:2px}.n32{position:absolute;top:-6px;right:-4px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#ff2f7a;color:#fff;font:700 11px/18px var(--f);text-align:center;font-style:normal;box-shadow:0 0 12px rgba(255,47,122,.8);letter-spacing:0}.m26b,#bGd32{position:relative}.m32b #bGd32{overflow:visible}
.m32t{position:absolute;top:0;right:0;z-index:3;display:flex;gap:7px;align-items:stretch}.m32t button{cursor:pointer;border-radius:14px;border:1px solid rgba(40,224,122,.55);background:linear-gradient(180deg,rgba(20,9,42,.78),rgba(8,3,20,.86));color:#fff;padding:6px 12px 7px;text-align:right;font-family:var(--f)}
.m32t b{display:block;font-family:var(--fd);font-weight:400;font-size:clamp(13px,2.5vh,20px);letter-spacing:.05em;line-height:1.1}.m32t small{display:block;font-family:var(--fm);font-size:clamp(8.5px,1.35vh,11px);color:#9ff0c0;letter-spacing:.04em}.m32t .xpbar{height:4px;margin:4px 0 0;min-width:9em}
.m32t #bSv32{padding:0;width:clamp(38px,6.4vh,50px);display:flex;align-items:center;justify-content:center;position:relative;border-color:rgba(0,229,255,.5)}.m32t #bSv32 svg{width:55%;height:auto;fill:none;stroke:#e6dcff;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.m32t #bSv32 i{position:absolute;right:5px;bottom:5px;width:9px;height:9px;border-radius:50%;background:#8a7aa8;border:1.5px solid #12071f}.m32t #bSv32 i.on{background:#28e07a}.m32t #bSv32 i.wa{background:#ffcf5a}.m32t #bSv32 i.er{background:#ff4a5a}
@media (max-width:640px){.l32t{grid-template-columns:auto minmax(0,1fr)}.l32x{grid-column:1/-1;border-left:0;border-top:1px solid rgba(255,255,255,.14);padding:6px 0 0}.l32tb{grid-template-columns:repeat(2,minmax(0,1fr)) 46px}.l32tb .tb:last-child{grid-column:3;grid-row:1/3}}
@media (max-height:460px){#mp26.lv32 .p26h{display:none}.l32tb{top:-10px}.l32t{padding:6px 12px}.l32n{width:44px}.l32n b{font-size:19px}.l32n small{font-size:6.5px}.l32c{padding:.25em .6em}.l32c canvas{width:26px;height:26px}.m32t button{padding:4px 10px 5px}}
/* Hinweise tiefer: verdecken sonst die Münzanzeige */#toast26{top:24.5%}
`;document.head.appendChild(st);}
// kleines Bild je Belohnung (Hemd, Boxenturm mit Lack, Urkunde, Ring, Leuchten, Herz, Blitz, Faust)
function lv32Icon(r){const[c,x]=mkCv(96,96);x.imageSmoothingEnabled=true;x.lineJoin='round';x.lineCap='round';x.translate(48,48);const ty=r[1],v=r[2],P=p=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();};
  const glow=(col,R)=>{const g=x.createRadialGradient(0,0,2,0,0,R);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,R,0,TAU);x.fill();};
  if(ty==='fit'){const[h,k]=String(v).split(':'),f=fit32Find(h,k),C=(f&&f.c)||['#888'];const g=x.createLinearGradient(0,-34,0,36);C.forEach((q,i)=>{g.addColorStop(i/C.length,q);g.addColorStop((i+1)/C.length-.001,q);});P([[-15,-34],[-38,-22],[-32,-2],[-21,-7],[-21,34],[21,34],[21,-7],[32,-2],[38,-22],[15,-34],[8,-26],[-8,-26]]);x.fillStyle=g;x.fill();x.lineWidth=5;x.strokeStyle=M32C[h]||'#fff';x.stroke();}
  else if(ty==='rig'){x.fillStyle='#0a0612';x.fillRect(-34,-40,68,80);const t=rl32Tex(v).image;for(const[a,b,w,h]of[[-32,-38,30,36],[2,-38,30,36],[-32,2,30,36],[2,2,30,36]]){x.drawImage(t,40+a*2,60+b*2,230,270,a,b,w,h);x.fillStyle='#08060c';x.beginPath();x.arc(a+w/2,b+h/2,11,0,TAU);x.fill();x.fillStyle='#8a86a0';x.beginPath();x.arc(a+w/2,b+h/2,4,0,TAU);x.fill();}}
  else if(ty==='ti'){P([[-40,-16],[40,-16],[40,16],[-40,16]]);x.fillStyle='#ffcf5a';x.fill();x.fillStyle='#b8821a';P([[-40,16],[-26,16],[-26,32],[-33,25],[-40,32]]);x.fill();P([[40,16],[26,16],[26,32],[33,25],[40,32]]);x.fill();star26(x,0,-1,13,'#7a1f4a');}
  else if(ty==='ring'){if(v===4){const g=vin32().material.map.image;x.drawImage(g,-42,-42,84,84);}else{x.strokeStyle='#00e5ff';x.lineWidth=6;x.beginPath();x.arc(0,0,22,0,TAU);x.stroke();x.lineWidth=3;x.beginPath();x.arc(0,0,33,0,TAU);x.stroke();if(v===3)for(let i=0;i<4;i++){x.save();x.rotate(i*TAU/4);x.fillStyle='#00e5ff';x.fillRect(-4,-46,8,14);x.restore();}}}
  else if(ty==='glow'){const C=GL32[v]?GL32[v][1]:v==='gold'?'#ffd23a':'#ff5fd8';glow(C,44);if(v==='rainbow'){const q=['#ff3a4a','#ffb000','#fff200','#28e07a','#00a8ff','#b040ff'];q.forEach((k,i)=>{x.strokeStyle=k;x.lineWidth=5;x.beginPath();x.arc(0,14,36-i*5,Math.PI,0);x.stroke();});}else{x.fillStyle='#fff';x.beginPath();x.arc(0,0,10,0,TAU);x.fill();}}
  else if(ty==='hp'){x.fillStyle='#ff2f5a';x.beginPath();x.moveTo(0,34);x.bezierCurveTo(-52,-2,-34,-42,0,-16);x.bezierCurveTo(34,-42,52,-2,0,34);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(-17,-13,8,5,-.7,0,TAU);x.fill();}
  else if(ty==='sup'){P([[8,-42],[-24,8],[-3,8],[-10,42],[25,-10],[4,-10]]);x.fillStyle='#ffe600';x.fill();x.lineWidth=4;x.strokeStyle='#a86a00';x.stroke();}
  else{x.fillStyle='#ff7a1a';x.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,q=i%2?24:43;x.lineTo(Math.cos(a)*q,Math.sin(a)*q);}x.closePath();x.fill();x.fillStyle='#fff200';x.beginPath();x.arc(0,0,17,0,TAU);x.fill();}
  return c;}
function lv32Split(r){const s=tr(r[3]),i=s.indexOf(':');return i>0&&i<22&&r[1]!=='ring'?[s.slice(0,i).trim(),s.slice(i+1).trim()]:[tr({hp:'BONUS',sup:'BONUS',dmg:'BONUS',ring:'BODENRING',glow:'LEUCHTEN'}[r[1]]||'BONUS'),s];}
const el32=(t,c,p,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!==undefined)e.textContent=s;if(p)p.appendChild(e);if(t==='button')e.type='button';return e;};
function lv32Page(){const d=$('mp26'),H=d.querySelector('.p26h'),B=d.querySelector('.mpBody'),G=d.querySelector('.mpGo');d.classList.add('lv32');H.textContent=tr('ERFOLGE & CREW');G.hidden=true;d.querySelector('.mpBack').textContent=tr('ZURÜCK');
  const X=xp26L(),lv=X.lv,sc=d.querySelector('.p26i'),y0=LV32.last===LV32.tab?sc.scrollTop:0;LV32.last=LV32.tab;B.textContent='';
  const T0=el32('div','l32t',B),N=el32('div','l32n',T0);N.style.setProperty('--p',(lv>=50?100:X.cur/X.need*100).toFixed(1)+'%');el32('b','',N,String(lv));el32('small','',N,tr('STUFE'));
  const M=el32('div','l32m',T0);el32('b','',M,tr(ti32Cur().n));const bar=el32('div','xpbar',M),bi=el32('i','',bar);bi.style.width=(lv>=50?100:X.cur/X.need*100).toFixed(1)+'%';el32('small','',M,(lv>=50?'':n32(X.cur)+' / '+n32(X.need)+' XP · ')+tr('GESAMT')+' '+n32(XP26.xp)+' XP');
  const nx=lv32Next(lv),Q=el32('div','l32x',T0);if(nx){el32('small','',Q,tr('ALS NÄCHSTES')+' · '+tr('STUFE')+' '+nx[0]);const q=el32('div','',Q);q.appendChild(lv32Icon(nx));const s=lv32Split(nx);el32('span','',q,s[0]+': '+s[1]);}else{el32('small','',Q,tr('ALLES FREIGESCHALTET'));el32('div','',Q,tr('MEHR GEHT NICHT – RESPEKT!'));}
  const tb=el32('div','l32tb',B),na=Object.keys(ACH26.got).filter(k=>ACH26_L.some(a=>a[0]===k)).length;for(const[k,t]of[['rew',tr('BELOHNUNGEN')],['sty',tr('AUSSEHEN')],['ach',tr('ERFOLGE')+' '+na+'/'+ACH26_L.length],['sta',tr('STATISTIK')]]){const b=el32('button','tb',tb,t);b.dataset.t=k;b.setAttribute('aria-pressed',String(LV32.tab===k));b.addEventListener('click',()=>{LV32.tab=k;lv32Page();const n=$('mp26').querySelector('.l32tb [data-t="'+k+'"]');if(n&&typeof GPD!=='undefined'&&GPD.seen)gpFocus(n);});}
  const xb=el32('button','tb',tb,'✕');xb.setAttribute('aria-label',tr('ZURÜCK'));xb.addEventListener('click',()=>mp26Close());const C=el32('div','l32b',B);({rew:lv32Rew,sty:lv32Sty,ach:lv32Ach,sta:lv32Sta}[LV32.tab]||lv32Rew)(C,lv);sc.scrollTop=y0;
  LV32.seen.p=lv;ss26('ff32Seen',LV32.seen);lv32Dots();}
function lv32Rew(C,lv){const g=el32('div','l32g',C),nx=lv32Next(lv);for(const r of XPR26){const ok=lv>=r[0],c=el32('div','l32c'+(ok?' ok':nx&&r[0]===nx[0]?' nx':''),g);c.appendChild(lv32Icon(r));const s=lv32Split(r),t=el32('span','',c);el32('b','',t,s[0]);t.appendChild(document.createTextNode(s[1]));el32('i','',c,ok?'✔':String(r[0]));}
  const p=el32('p','p26s',C,tr('XP GIBT ES FÜR KILLS, RIGS, LÄNDER, NOTEN, ERFOLGE – AUCH WENN DIE TOUR VERLOREN GEHT'));p.style.marginTop='10px';}
function lv32Sty(C,lv){const S=el32('div','l32s',C),cs=xp26Cos(),head=t=>el32('h3','',S,tr(t)),chip=(R,t,on,lk,f)=>{const b=el32('button','tb',R,tr(t)+(lk?' · '+tr('STUFE')+' '+lk:''));b.disabled=!!lk;b.setAttribute('aria-pressed',String(on));b.addEventListener('click',()=>{f();try{SFX.tick();}catch(e){}lv32Page();});return b;};
  head('TITEL');let R=el32('div','l32k',S);const tc=ti32Cur();for(const t of TI32)chip(R,t.n,tc===t,lv<t.lv?t.lv:0,()=>{TI32S.k=t.k;ss26('ff32Ti',t.k);});
  head('RIG-LACK');R=el32('div','l32r',S);const rc=rl32Cur();for(const q of RL32){const ok=rl32Open(q),b=el32('button','',R);b.disabled=!ok;b.setAttribute('aria-pressed',String(rc===q.k));const c=el32('canvas','',b);c.width=300;c.height=268;lv32Thumb(q.k,c);el32('span','',b,tr(q.n));el32('small','',b,rc===q.k?tr('GEWÄHLT'):ok?tr('FREI'):tr('STUFE')+' '+q.lv);b.addEventListener('click',()=>{if(rl32Wear(q.k)){try{SFX.capture();}catch(e){}lv32Page();}});}
  head('BODENRING');R=el32('div','l32k',S);for(const[l,t]of[[1,'EINFACH'],[2,'DOPPELT'],[3,'STERN'],[4,'SCHALLPLATTE']]){const r=XPR26.find(x=>x[1]==='ring'&&x[2]===l);chip(R,t,cs.ring===l,r&&lv<r[0]?r[0]:0,()=>{COS26.ring=l;ss26('ffCos26',COS26);});}
  head('LEUCHTEN');R=el32('div','l32k',S);for(const[g,t]of[['hero','HELDENFARBE'],['rainbow','REGENBOGEN'],['gold','GOLD']].concat(Object.keys(GL32).map(k=>[k,GL32[k][0]]))){const r=XPR26.find(x=>x[1]==='glow'&&x[2]===g);chip(R,t,cs.glow===g,r&&lv<r[0]?r[0]:0,()=>{COS26.glow=g;ss26('ffCos26',COS26);});}
  if(G3.ok&&typeof gd32Open==='function'){head('OUTFITS');R=el32('div','l32k',S);const b=el32('button','tb',R,tr('GARDEROBE'));b.addEventListener('click',()=>{mp26Close();gd32Open(hero);});}}
// Vorschaubilder der Lackierungen: nacheinander gerendert, damit das Fenster sofort aufgeht
function lv32Thumb(k,c){const put=()=>{const t=LV32.th[k];if(!t)return;const x=c.getContext('2d'),s=Math.min(c.width/t.width,c.height/t.height)*.96;x.clearRect(0,0,c.width,c.height);x.drawImage(t,(c.width-t.width*s)/2,(c.height-t.height*s)/2,t.width*s,t.height*s);};if(LV32.th[k])return put();
  LV32.q.push(()=>{if(!LV32.th[k]&&G3.ok&&c.isConnected){const f=rig3Frames(1.6,-.3,.05,Object.assign(rig3Cfg(),{bins:RIG_FULL,miss:null,sch:false,look:k}));if(f){const s=f.lit.c,n=document.createElement('canvas');n.width=s.width;n.height=s.height;n.getContext('2d').drawImage(s,0,0);LV32.th[k]=n;}delete RIG3S['1.6|-0.3'];}put();});
  if(!LV32.busy){LV32.busy=1;const go=()=>{const j=LV32.q.shift();if(!j){LV32.busy=0;return;}try{j();}catch(e){console.warn('Rig-Look',e);}setTimeout(go,30);};setTimeout(go,60);}}
function lv32Ach(C){const card=(a,g)=>{const ok=!!ACH26.got[a[0]],p=ACH32_P[a[0]]&&ACH32_P[a[0]](),c=el32('div','ach'+(ok?' ok':''),g);el32('b','',c,tr(a[1]));el32('span','',c,tr(a[2]));if(!ok&&p&&p[1]>1){el32('em','',c,n32(Math.min(p[0],p[1]))+' / '+n32(p[1]));const u=el32('u','',c),i=el32('i','',u);i.style.width=Math.min(100,p[0]/p[1]*100)+'%';}};
  const open=ACH26_L.filter(a=>!ACH26.got[a[0]]),fr=a=>{const p=ACH32_P[a[0]]&&ACH32_P[a[0]]();return p&&p[1]>1?Math.min(.999,p[0]/p[1]):0;},near=open.filter(a=>fr(a)>=.3).sort((a,b)=>fr(b)-fr(a)).slice(0,3);
  if(near.length){el32('h3','',C,tr('FAST GESCHAFFT'));const g=el32('div','achg',C);for(const a of near)card(a,g);}el32('h3','',C,tr('ALLE ERFOLGE'));const g=el32('div','achg',C);for(const a of ACH26_L)card(a,g);}
function lv32Sta(C){const g=el32('div','stats26',C);for(const[t,v]of[['BULLEN',ST26.kills],['KOPFSCHÜSSE',ST26.heads],['ELITE',ST26.elite],['SOUNDRIGS',ST26.rigs],['ENDGEGNER',ST26.boss],['SUPERS',ST26.sup],['EXEKUTIONEN',ST32.ex],['HUNDE VERJAGT',ST32.pdog],['REITER',ST32.reiter],['LÄRMSCHUTZ',ST32.laerm],['ZIVIS ENTTARNT',ST32.zivi],['DJ-SETS',ST32.dj],['EINKÄUFE',ST32.buy],['AUFTRÄGE',ST32.tq]]){const e=el32('div','',g);el32('b','',e,n32(v||0));e.appendChild(document.createTextNode(tr(t)));}
  const e=el32('div','',g);el32('b','',e,eur30Fmt(ST32.eur));e.appendChild(document.createTextNode(tr('MÜNZEN')));}
{const f=mp26Open;mp26Open=function(k){LV32.last=null;const r=f.apply(this,arguments);if(k==='ach')$('mp26').querySelector('.p26i').scrollTop=0;return r;};}
{const _mf=mp26Fill;mp26Fill=function(){const d=$('mp26');if(MP26.open==='ach'&&d){try{lv32Page();return;}catch(e){console.error('3D-32 Crew',e);}}if(d)d.classList.remove('lv32');return _mf.apply(this,arguments);};}
// Controller: hoch/runter blättert in den Listen, wenn dort nichts zum Auswählen steht
{const _gd=gpMenuDir;gpMenuDir=function(k){if(state==='MENU'&&MP26.open==='ach'&&LV32.tab!=='sty'&&(k==='ArrowUp'||k==='ArrowDown')){const s=$('mp26').querySelector('.p26i'),y=s.scrollTop,cur=document.activeElement;if(cur&&cur.closest&&cur.closest('.l32tb')){s.scrollTop=y+(k==='ArrowDown'?130:-130);if(Math.abs(s.scrollTop-y)>4)return;}}return _gd.apply(this,arguments);};}
// Zahl an Kachel und Garderobe: neu freigeschaltet, noch nicht angesehen
function lv32Dots(){const lv=xp26L().lv,set=(b,n)=>{if(!b)return;let i=b.querySelector('.n32');if(!n){if(i)i.remove();return;}if(!i)i=el32('i','n32',b);i.textContent=String(n);};set(document.querySelector('#modes26 [data-m="ach"]'),lv32Rows(Math.max(1,LV32.seen.p),lv).length);set($('bGd32'),lv32Rows(Math.max(1,LV32.seen.g),lv).filter(r=>r[1]==='fit').length);}
{const f=gd32Open;gd32Open=function(){const r=f.apply(this,arguments);LV32.seen.g=xp26L().lv;ss26('ff32Seen',LV32.seen);lv32Dots();return r;};}
// Startbild: Titel, Stufe und Fortschritt oben rechts, daneben der Spielstand-Knopf
{const R=document.querySelector('.m32R');if(R&&!$('m32t')){const t=el32('div','m32t',R);t.id='m32t';const s=el32('button','',t);s.id='bSv32';s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h13l3 3v13H4z"/><path d="M8 4v5h8V4"/><path d="M7 20v-7h10v7"/></svg><i></i>';s.addEventListener('click',()=>{if(typeof sv32Open==='function')sv32Open();});
  const b=el32('button','',t);b.id='bLv32';el32('b','',b);el32('small','',b);el32('i','',el32('div','xpbar',b));b.addEventListener('click',()=>{LV32.tab='rew';mp26Open('ach');});}}
function lv32Chip(){const b=$('bLv32');if(!b)return;const X=xp26L();b.querySelector('b').textContent=tr(ti32Cur().n);b.querySelector('small').textContent=tr('CREW-RUF')+' · '+tr('STUFE')+' '+X.lv;b.querySelector('.xpbar i').style.width=(X.lv>=50?100:X.cur/X.need*100).toFixed(1)+'%';lv32Dots();}
{const f=m26MenuSync;m26MenuSync=function(){const r=f.apply(this,arguments);try{lv32Chip();}catch(e){console.error('3D-32 Crew',e);}return r;};}
{const f=m32Text;m32Text=function(){const r=f.apply(this,arguments);try{lv32Chip();}catch(e){}return r;};}
// Nach jedem Land: Crew-Ruf zählt sichtbar hoch, Stufen und Freischaltungen erscheinen direkt unter der Wertung
{const _gp=gr26Panel;gr26Panel=function(x,y){_gp.apply(this,arguments);const e=ev,c=LS26.res;if(!e||!c)return;const t=e.t-62;if(t<=0)return;const x1=XP26.xp,x0=Math.max(0,x1-XP26.lvGain),k=Math.min(1,t/85),q=1-Math.pow(1-k,2.2),L0=xp26Lv(x0),L=xp26Lv(x0+(x1-x0)*q),a=Math.min(1,t/10),Y=y+314,un=lv32Rows(L0.lv,L.lv);
  if(e._l32!==undefined&&L.lv>e._l32){e._l32f=T;try{SFX.good();}catch(_){}}e._l32=L.lv;const fl=e._l32f?Math.max(0,1-(T-e._l32f)/40):0,h=un.length?Math.min(3,un.length)*17+72:92;
  ctx.save();ctx.globalAlpha*=a;uiPanel(x,Y,290,h,fl>0&&Math.floor(T/4)%2?'#fff200':'#28e07a');txt(tr('STUFE')+' '+L.lv,x+18,Y+22,12+fl*3,'#28e07a','left');fit32T(tr(ti32Cur().n),x+272,Y+22,150,9,'#ffffff','right');uiBar(x+18,Y+36,254,8,L.lv>=50?1:L.cur/L.need,'#28e07a');
  if(un.length){txt('FREIGESCHALTET',x+18,Y+60,8,'#ffcf5a','left');un.slice(-3).forEach((r,i)=>fit32T(tr(r[3]),x+18,Y+78+i*17,254,8,'#ffffff','left'));}else{const n=lv32Next(L.lv);if(n){txt(tr('ALS NÄCHSTES')+' · '+tr('STUFE')+' '+n[0],x+18,Y+60,7,'#ffcf5a','left');fit32T(tr(n[3]),x+18,Y+78,254,8,'#ffffff','left');}}
  ctx.restore();};}
function fit32T(s,x,y,max,sz,col,al){let fs=sz;ctx.font=fs+'px '+FONT;while(fs>5&&ctx.measureText(s).width>max){fs--;ctx.font=fs+'px '+FONT;}txt(s,x,y,fs,col,al);}
// ---------- 5) Spielstand sichern: auf dem Gerät, online (privat je Konto), als Code und als Datei ----------
// Ein Spielstand ist die Liste der Speicher-Einträge SV32_K (Geräte-Einstellungen wie Grafik, Ton und Touch bleiben auf dem Gerät).
// Online: ein Dokument data/users/<Konto>/save in der Artefakt-Datenbank, nur für das eigene Konto lesbar. Geschrieben wird nur, wenn sich der
// Inhalt geändert hat (Prüfsumme); hat sich hier UND online etwas geändert, entscheidet der Spieler. Der ersetzte Stand bleibt in ff32Bak.
// Code: Text aus „Schlüssel=Wert“-Zeilen, gepackt mit einem kleinen lernenden Kodierer (nur ganze Zahlen, auf jedem Gerät gleich), dann Base64.
const SV32_K=['ffTour','ffXP26','ffSt26','ffAch26','ffCos26','ffLvB26','ffLib26','ffDB26','ffHSA26','ffHSD26','ffHS','ffHSName','ffDiff','ffProlog','ffSchakal','ffSchakalOn','ff28S','ff28A','ff28Met','ff30Eur','ff30Sp','ff31Bag','ff32Fit','ff32St','ff32Tq','ff32Rig','ff32Ti','ff32Seen','ffHN26'];
const SV32={mode:'dev',ref:null,on:null,got:0,busy:0,lastW:0,gap:10000,ok:0,err:'',pend:0,conf:null,dl:null,open:false,view:'main',msg:'',msgC:'#c8b8e8',arm:null,lh:'',ls:true};
// Speicher gesperrt (z. B. streng abgeschotteter Browser): Ersatz im Arbeitsspeicher, damit Online-Sicherung, Code und Datei trotzdem gehen
{let ok=false;try{localStorage.setItem('ff32T','1');ok=localStorage.getItem('ff32T')==='1';localStorage.removeItem('ff32T');}catch(e){}SV32.ls=ok;
  if(!ok){const m=new Map(),S={getItem:k=>m.has(String(k))?m.get(String(k)):null,setItem:(k,v)=>{m.set(String(k),String(v));},removeItem:k=>{m.delete(String(k));},key:i=>[...m.keys()][i]||null,clear:()=>m.clear(),get length(){return m.size;}};try{Object.defineProperty(window,'localStorage',{configurable:true,value:S});}catch(e){}}}
const sv32Ls=k=>{try{return localStorage.getItem(k);}catch(e){return null;}},sv32J=(s,d)=>{try{const v=JSON.parse(s);return v===null||v===undefined?d:v;}catch(e){return d;}};
function sv32Get(){try{st26Save();}catch(e){}try{if(EUR30.dirty)eur30Save();}catch(e){}const d={};for(const k of SV32_K){const v=sv32Ls(k);if(v!==null&&v!==''&&v.length<120000)d[k]=v;}return d;}
function sv32Empty(d){return!d||(!(+d.ffXP26>0)&&!d.ffTour&&!d.ffProlog&&!sv32J(d.ffHS,[]).length&&!(sv32J(d.ffSt26,{}).kills>0));}
// Prüfsumme: ohne Zeitstempel der Tour, ohne „gesehen“-Merker (die allein lösen keine Sicherung aus)
function sv32Hash(d){let s='';for(const k of SV32_K)if(d[k]!==undefined&&k!=='ffHN26'&&k!=='ff28Met'&&k!=='ff32Seen')s+=k+'='+(k==='ffTour'?d[k].replace(/"t":\d+,/,''):d[k])+'\n';return d26Hash(s).toString(36)+'.'+s.length;}
// nur bekannte Einträge, nur Text, keine HTML-Zeichen
function sv32Ok(d){if(!d||typeof d!=='object')return null;const o={};let n=0;for(const k of SV32_K){const v=d[k];if(v===undefined)continue;if(typeof v!=='string'||v.length>120000||/[<>]/.test(v))return null;if(!/^(ffHSName|ffDiff|ffProlog|ffSchakal|ffSchakalOn)$/.test(k)&&sv32J(v,undefined)===undefined&&v!=='null')return null;o[k]=v;n++;}return n?o:null;}
const SV32_LO={de:'de-DE',en:'en-GB',pl:'pl-PL',fr:'fr-FR',cs:'cs-CZ',nl:'nl-NL',it:'it-IT'};
function sv32Time(t){try{return new Date(t).toLocaleString(SV32_LO[LANG]||'de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});}catch(e){return'';}}
function sv32Sum(d){const lv=xp26Lv(+d.ffXP26||0).lv,T1=sv32J(d.ffTour,null);let tour='';try{if(T1&&T1.v===2&&T1.STORY&&T1.TOUR)tour=tourLabel(T1);}catch(e){}return{lv,tour:tour||tr('KEINE LAUFENDE TOUR'),ach:Object.keys(sv32J(d.ffAch26,{})).length,eur:eur30Fmt(+d.ff30Eur||0)};}
function sv32LocT(){const h=sv32Hash(sv32Get()),q=ls26('ff32LT',null);if(q&&q.h===h)return q.t;const T1=sv32J(sv32Ls('ffTour'),null),t=!q&&T1&&T1.t?T1.t:Date.now();ss26('ff32LT',{h,t});return t;}
// Spielstand einsetzen (nur im Menü): alles, was das Spiel im Speicher hält, wird neu eingelesen
function sv32Put(d){const cur=sv32Get(),h=sv32Hash(cur),bk=!sv32Empty(cur)&&h!==sv32Hash(d);if(bk)ss26('ff32Bak',{v:1,t:sv32LocT(),d:cur});
  for(const k of SV32_K){try{if(d[k]!==undefined)localStorage.setItem(k,d[k]);else localStorage.removeItem(k);}catch(e){}}
  const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},fill=(o,def,k)=>{for(const q in o)delete o[q];Object.assign(o,def,obj(ls26(k,{})));};
  XP26.xp=Math.max(0,+ls26('ffXP26',0)||0);XP26.lvGain=0;XP26.c=null;XP26.B=null;fill(COS26,{ring:0,glow:'hero'},'ffCos26');
  fill(ST26,{kills:0,heads:0,gib:0,veh:0,burn:0,dildo:0,rip:0,elite:0,rigs:0,boss:0,sup:0,heroes:{},days:[]},'ffSt26');ST26.heroes=obj(ST26.heroes);if(!Array.isArray(ST26.days))ST26.days=[];ACH26.got=obj(ls26('ffAch26',{}));st26Dirty=false;
  C28P.story=null;C28P.arc=null;C28.prof=null;c28Use(c28Ctx());EUR30.c=EUR30.shown=Math.max(0,ls26('ff30Eur',0)|0);EUR30.dirty=0;SP30.pend=obj(ls26('ff30Sp',{}));VG31.bag=obj(ls26('ff31Bag',{}));
  fill(ST32,{dj:0,djFull:0,djP:0,tq:0,ex:0,chk:0,pdog:0,reiter:0,laerm:0,zivi:0,buy:0,eur:0,vg:0,vgOk:0,vgNo:0,bake:0,mx:{},wp:{}},'ff32St');ST32.mx=obj(ST32.mx);ST32.wp=obj(ST32.wp);
  const q=obj(ls26('ff32Tq',{}));TQ32.o=obj(q.o);TQ32.rep=obj(q.rep);fill(FIT32S,{jess:'std',andi:'std',dimitri:'std',gio:'std'},'ff32Fit');HN26.done=obj(ls26('ffHN26',{}));RL32S.k=String(ls26('ff32Rig','std'));TI32S.k=String(ls26('ff32Ti',''));LV32.seen=Object.assign({p:0,g:0},obj(ls26('ff32Seen',{})));
  prologSeen=sv32Ls('ffProlog')==='1';const df=sv32Ls('ffDiff');setDiff(DIFFS[df]?df:'normal');_newConfirm=0;hsLoadLocal();
  for(const s of['jess','andi','dimitri','gio'])try{const f=fit32Cur(s);if(f&&f.f&&!fit32Rdy(f.f)){const I=c32Img(f.f);if(I)I.p.then(()=>{if(fit32Rdy(f.f))fit32Refresh(s);});}fit32Refresh(s);}catch(e){}
  rl32Free();try{menuTexts();m26MenuSync();renderAtt();}catch(e){console.error('3D-32 Spielstand',e);}return bk;}
// ---------- Online ----------
function sv32Dev(){return isTouch?'HANDY / TABLET':'PC';}
async function sv32Init(){if(!(window.claude&&typeof window.claude.use==='function')){SV32.mode='file';sv32Ui();return;}
  SV32.mode='wait';sv32Ui();window.claude.use('downloads').then(d=>{SV32.dl=d||null;sv32Ui();},()=>{});
  try{const db=HS_DB||await window.claude.use('db'),us=db?await window.claude.use('user'):null,id=us?await us.id():null;if(!db||!id){SV32.mode='off';sv32Ui();return;}
    SV32.ref=db.doc('data/users/'+id+'/save');SV32.ref.onSnapshot(s=>{SV32.on=s.exists?s.data():null;SV32.got=1;SV32.mode='on';SV32.err='';sv32Sync(true);},e=>{SV32.mode='err';SV32.err=(e&&e.code)||'?';sv32Ui();});}
  catch(e){SV32.mode='err';SV32.err=(e&&e.code)||'?';sv32Ui();}}
{const f=hsInitDb;hsInitDb=async function(){const r=await f.apply(this,arguments);try{await sv32Init();}catch(e){console.warn('Spielstand online',e);}return r;};}
// Laden und Nachfragen nur im Hauptmenü, wenn kein anderes Fenster offen ist
function sv32Free(){const D=$('m32set');return state==='MENU'&&!MP26.open&&!GD32.on&&!(D&&!D.hidden);}
function sv32Sync(now){if(SV32.mode!=='on'||!SV32.got||SV32.busy||SV32.conf)return;const loc=sv32Get(),lh=sv32Hash(loc),on=SV32.on,sy=ls26('ff32Sy',null),oh=on?String(on.h):null;sv32LocT();
  if(on&&on.v>1){SV32.mode='neu';sv32Ui();return;}
  if(on&&oh===lh){if(!sy||sy.h!==lh||sy.oh!==oh)ss26('ff32Sy',{h:lh,oh});SV32.ok=on.t;SV32.pend=0;sv32Ui();return;}
  const od=on?sv32Ok(on.d):null,mine=!sy||sy.h!==lh,theirs=!!od&&(!sy||sy.oh!==oh);
  if(!theirs){if(!mine||(sv32Empty(loc)&&!on)){if(on)SV32.ok=on.t;sv32Ui();return;}sv32Push(loc,lh,now);return;}
  if(!sv32Free()){SV32.pend=1;return;}
  if(!mine||sv32Empty(loc)){sv32Take(on,od);return;}
  SV32.conf={loc:{t:sv32LocT(),d:loc},on:{t:on.t,d:od,dev:on.dev,h:oh}};sv32Open('conf');}
function sv32Take(on,od){sv32Put(od);const h=sv32Hash(sv32Get());ss26('ff32Sy',{h,oh:String(on.h)});ss26('ff32LT',{h,t:on.t});SV32.ok=on.t;SV32.pend=0;const s=sv32Sum(od);toast26('SPIELSTAND GELADEN',tr('ONLINE GESICHERT')+' · '+sv32Time(on.t)+' · '+tr('STUFE')+' '+s.lv,'#28e07a');sv32Ui();}
async function sv32Push(loc,lh,now){const t=Date.now(),gap=state==='PLAY'&&!now?180000:SV32.gap;if(t-SV32.lastW<gap){SV32.pend=1;sv32Ui();clearTimeout(SV32.tm);SV32.tm=setTimeout(()=>sv32Sync(now),Math.max(1000,gap-(t-SV32.lastW)+200));return;}
  SV32.busy=1;SV32.lastW=t;let d=loc;if(JSON.stringify(d).length>235000){d=Object.assign({},d);delete d.ffHS;delete d.ffHSA26;delete d.ffHSD26;}
  try{await SV32.ref.set({v:1,t,h:lh,dev:sv32Dev(),d});ss26('ff32Sy',{h:lh,oh:lh});SV32.ok=t;SV32.err='';SV32.gap=10000;SV32.pend=0;SV32.on={v:1,t,h:lh,dev:sv32Dev(),d};}
  catch(e){SV32.err=(e&&e.code)||'?';SV32.gap=Math.min(600000,SV32.gap*3);SV32.pend=1;if(/invalid|granted|revoked/.test(SV32.err))SV32.mode='err';}
  SV32.busy=0;sv32Ui();}
function sv32Pick(w){const c=SV32.conf;if(!c)return;SV32.conf=null;
  if(w==='on'){sv32Take({t:c.on.t,h:c.on.h},c.on.d);}else{ss26('ff32Bak',{v:1,t:c.on.t,d:c.on.d});ss26('ff32Sy',{h:'-',oh:c.on.h});SV32.lastW=0;sv32Sync(true);}
  SV32.view='main';SV32.msg=tr('ALLES KLAR · DER ANDERE STAND LIEGT NOCH ALS SICHERUNG HIER');SV32.msgC='#28e07a';sv32Ui();}
setInterval(()=>{if(!document.hidden)sv32Sync();},30000);
document.addEventListener('visibilitychange',()=>{try{sv32Sync(true);}catch(e){}});
{const f=showMenu;showMenu=function(){const r=f.apply(this,arguments);setTimeout(()=>sv32Sync(true),500);return r;};}
{const f=gr26Done;gr26Done=function(){const r=f.apply(this,arguments);setTimeout(()=>sv32Sync(true),1500);return r;};}
// ---------- Kodierer für den Code (Wörterbuch und Rechenweg nie ändern, sonst passen alte Codes nicht mehr – dann neuer Vorspann statt „FF32.“) ----------
const SV32_D=`1797964926272
ffTour={"v":2,"t":1797964926272,"STORY":{"stage":3,"boards":11,"bins":[{"q":1}],"flags":{"dhelp":1,"olle":1,"geoDa":1,"ballerWon":1,"andiWach":1,"alarm":1,"sauber":1,"flawless":1},"node":"bunker","g":{},"n":{}},"MODS":{"jess":{"spd":1,"dmg":1.05,"hp":1,"mot":1.1},"andi":{"spd":1,"dmg":1,"hp":1,"mot":1},"dimitri":{"spd":1,"dmg":1,"hp":1,"mot":1},"gio":{"spd":1,"dmg":1,"hp":1,"mot":1}},"TOUR":{"dead":{"gio":1},"diff":"normal","id":1797964924918},"score":184220,"rigs":3,"lvU":1,"lvl":1,"hero":"jess"}
ffXP26=31050
ffSt26={"kills":211,"heads":102,"gib":30,"veh":4,"burn":12,"dildo":10,"rip":10,"elite":60,"rigs":20,"boss":10,"sup":10,"heroes":{"jess":1,"andi":1,"dimitri":1,"gio":1},"days":["2026-12-19","2026-12-20","2026-12-21"]}
ffAch26={"k1":1,"k100":1,"rig1":1,"hstr":1,"el1":1,"gib":1,"hs50":1,"combo":1,"veh":1,"sup10":1,"burn":1,"lv1":1,"k1000":1,"mk":1,"xp10":1,"gS":1,"boss10":1,"rig50":1,"rip":1,"dildo":1,"veh10":1,"el50":1,"holy":1,"god":1,"sss":1,"tour":1,"hard":1,"nohit":1,"gS6":1,"fast":1,"crew4":1,"arc3":1,"arc6":1,"arc12":1,"day1":1,"day7":1,"mix1":1,"mix7":1,"bake1":1,"wpn1":1,"wpn6":1,"buy10":1,"tq1":1,"tq10":1,"eur50":1,"eur500":1,"vg1":1,"vgno":1,"ex10":1,"ex100":1,"chk5":1,"dog10":1,"rei5":1,"lae5":1,"ziv1":1,"ziv10":1,"dj5":1,"djp":1,"mode4":1,"rigl":1,"xp25":1,"xp50":1,"hs500":1,"k5000":1}
ffCos26={"ring":3,"glow":"hero"}
ffLvB26={"PL":{"g":3,"s":22000},"FR":{"g":2,"s":31000},"DE":{"g":1,"s":28000},"CZ":{"g":2,"s":30000},"NL":{"g":0,"s":24000},"IT":{"g":2,"s":41000}}
ffLib26=["PL","FR","DE","CZ","NL","IT"]
ffDB26={"2026-12-20":18000,"2026-12-21":24000}
ffHSA26=[{"id":"mxz1w7y9e9bat","n":"AAA","s":41944,"d":"normal","t":1797964926279,"w":0,"wv":4,"hr":"jess"}]
ffHSD26=[{"id":"mxz1w7y9e9bat","n":"AAA","s":21944,"d":"normal","t":1797964926279,"w":1,"dt":"2026-12-21","hr":"andi"}]
ffHS=[{"id":"mxz1w7y9e9bat","n":"AAA","s":829336,"lv":6,"w":1,"d":"normal","h":3,"t":1797619326273},{"id":"mxz1w7ydx84wi","n":"AAA","s":123142,"lv":3,"w":0,"d":"hardcore","h":0,"t":1797409726277},{"id":"mxz1w7ydx84wi","n":"AAA","s":93142,"lv":1,"w":0,"d":"leicht","h":0,"t":1797409726277}]
ffHSName=AAA
ffDiff=normal
ffProlog=1
ffSchakal=1
ffSchakalOn=1
ff28S={"lab":{"mdma":1,"koks":1,"keta":2,"lsd":1,"pilze":2,"speed":3,"2cb":0,"gras":2,"hasch":1,"opium":0,"schokolade":1,"honig":1,"backmix":1,"kakao":1},"lv":{"ck":1,"pc":0,"cf":1,"hf":0,"sc":0,"nx":0,"jf":0},"scr":{"trimmer":0,"messer":2,"sub":0,"batt":1,"disco":0,"boeller":1,"loescher":0,"pfeffer":1,"wagen":0,"buerste":0},"built":["HÄCKSLER","BASS-BAZOOKA","DISCO-GRANATE","PFEFFER-KANONE"],"rausch":null,"sel":null}
ff28A={"lab":{"mdma":0,"koks":0,"keta":0,"lsd":0,"pilze":0,"speed":0,"2cb":0,"gras":0,"hasch":0,"opium":0,"schokolade":0,"honig":0,"backmix":0,"kakao":0},"lv":{"ck":0,"pc":0,"cf":0,"hf":0,"sc":0,"nx":0,"jf":0},"scr":{"trimmer":0,"messer":0,"sub":0,"batt":0,"disco":0,"boeller":0,"loescher":0,"pfeffer":0,"wagen":0,"buerste":0},"built":[],"rausch":null,"sel":null}
ff28Met={"lab":1,"shop":1}
ff30Eur=8740
ff30Sp={}
ff31Bag={"spacecake":2,"pilzschoko":1,"pilzhonig":1,"hashcookie":1,"opiumkeks":1,"peacekakao":1}
ff32Fit={"jess":"std","andi":"std","dimitri":"std","gio":"std"}
ff32St={"dj":2,"djFull":0,"djP":9,"tq":1,"ex":12,"chk":2,"pdog":4,"reiter":2,"laerm":2,"zivi":3,"buy":4,"eur":12040,"vg":2,"vgOk":1,"vgNo":0,"bake":1,"mx":{"ck":1},"wp":{"HÄCKSLER":1}}
ff32Tq={"o":{"helga":{"k":"honig","n":2,"rw":{"c":600},"acc":1}},"rep":{"helga":1,"toni":1,"sven":1,"sanne":1,"chem":1}}
ff32Rig="std"
ff32Ti=""
ff32Seen={"p":12,"g":12}
ffHN26={"touch:mv":1,"touch:fire":1,"touch:head":1,"touch:mel":1,"rsN":3}`;
function sv32Pack(inp,dec,outLen){const TQ=[1,2,3,6,10,16,27,45,73,120,194,310,488,747,1101,1546,2047,2549,2994,3348,3607,3785,3901,3975,4022,4050,4068,4079,4085,4089,4092,4093,4094],sq=d=>{if(d>2047)return 4095;if(d<-2047)return 0;const w=d&127;d=(d>>7)+16;return(TQ[d]*(128-w)+TQ[d+1]*w+64)>>7;},ST=new Int16Array(4096);
  {let pi=0;for(let x=-2047;x<=2047;x++){const v=sq(x);for(let i=pi;i<=v;i++)ST[i]=x;pi=v+1;}for(let i=pi;i<4096;i++)ST[i]=2047;}
  const dict=new TextEncoder().encode(SV32_D),N=7,M=(1<<18)-1,P=[],Q=[],W=new Float64Array(64).fill(19661),X=new Int32Array(8),H=new Int32Array(7),I=new Int32Array(7),RT=[],hs=[],mt=new Map(),out=[];
  for(let i=0;i<N;i++){P.push(new Uint16Array(M+1).fill(32768));Q.push(new Uint8Array(M+1));}for(let n=0;n<=20;n++)RT.push(Math.floor(65536/(n+1.5)));
  let mp=0,ml=0,x1=0,x2=0xffffffff,x=0,ip=0;const nb=()=>ip<inp.length?inp[ip++]:0;if(dec)for(let i=0;i<4;i++)x=((x<<8)|nb())>>>0;const D=dict.length,total=D+(dec?outLen:inp.length);
  for(let pos=0;pos<total;pos++){const cd=pos>=D,src=cd?(dec?0:inp[pos-D]):dict[pos],n=hs.length,h=k=>n>=k?hs[n-k]:0;let a=0;const cx=[0];for(let k=1;k<=4;k++){a=Math.imul(a+h(k)+1,0x2F0B4C47);a^=a>>>15;cx.push(a);}
    a=Math.imul(a+h(5)+1,0x2F0B4C47);a=Math.imul((a^a>>>15)+h(6)+1,0x2F0B4C47);cx.push(a^a>>>13);let w=0,j=n-1;while(j>=0&&n-j<20&&((hs[j]>=97&&hs[j]<=122)||(hs[j]>=65&&hs[j]<=90)||(hs[j]>=48&&hs[j]<=57))){w=Math.imul(w+hs[j]+1,0x3D4D51CB);w^=w>>>14;j--;}
    cx.push(Math.imul(w+h(n-j)+77,0x1E35A7BD));for(let i=0;i<N;i++)H[i]=Math.imul(cx[i]+i*0x9E3779,0x2545F491)|0;
    if(ml===0&&n>=5){const q=mt.get(h(1)+h(2)*256+h(3)*65536+h(4)*16777216+h(5)*4294967296);if(q!==undefined){mp=q;ml=1;while(ml<32&&mp-ml-1>=0&&hs[mp-ml-1]===hs[n-ml-1])ml++;}}if(n>=5)mt.set(h(1)+h(2)*256+h(3)*65536+h(4)*16777216+h(5)*4294967296,n);
    const pb=ml>0?hs[mp]:-1;let c0=1;
    for(let b=7;b>=0;b--){for(let i=0;i<N;i++){let k=Math.imul(H[i]+c0*0x9E3779B1,0x85EBCA6B);k^=k>>>15;I[i]=k&M;X[i]=Q[i][I[i]]?ST[P[i][I[i]]>>>4]:0;}
      X[N]=pb>=0&&((pb|256)>>>(b+1))===c0?(((pb>>>b)&1)?1:-1)*Math.min(ml,32)*60:0;let dot=0;const ws=(7-b)*(N+1);for(let i=0;i<=N;i++)dot+=X[i]*W[ws+i];let p=sq(Math.max(-2047,Math.min(2047,Math.floor(dot/65536))));p=p<1?1:p>4094?4094:p;let y=(src>>>b)&1;
      if(cd){const r=(x2-x1)>>>0,xm=(x1+Math.floor(r/4096)*p+Math.floor((r%4096)*p/4096))>>>0;if(dec)y=x<=xm?1:0;if(y)x2=xm;else x1=(xm+1)>>>0;while(((x1^x2)&0xff000000)===0){if(!dec)out.push(x2>>>24);x1=(x1<<8)>>>0;x2=((x2<<8)|255)>>>0;if(dec)x=((x<<8)|nb())>>>0;}}
      const err=((y<<12)-p)*20;for(let i=0;i<=N;i++)if(X[i])W[ws+i]+=Math.floor((X[i]*err+32768)/65536);for(let i=0;i<N;i++){const k=I[i],n1=Q[i][k];P[i][k]+=Math.floor(((y?65535:0)-P[i][k])*RT[n1]/65536);if(n1<20)Q[i][k]=n1+1;}c0=c0*2+y;}
    const c=c0&255;hs.push(c);if(dec&&cd)out.push(c);if(ml>0){if(hs[mp]===c){mp++;if(ml<32)ml++;}else ml=0;}}
  if(!dec){out.push(x1>>>24,(x1>>>16)&255,(x1>>>8)&255,x1&255);while(out.length&&out[out.length-1]===0)out.pop();}return out;}
// schlanke Fassung für Code und Datei: Erfolge ohne Zeitpunkt, Bestenlisten auf die besten zehn gekürzt
function sv32Slim(d){const o=Object.assign({},d),J=k=>o[k]===undefined?null:sv32J(o[k],null);let a=J('ffAch26');if(a){for(const k in a)a[k]=1;o.ffAch26=JSON.stringify(a);}for(const k of['ffHS','ffHSA26','ffHSD26']){a=J(k);if(Array.isArray(a))o[k]=JSON.stringify(a.slice(0,10));}a=J('ffSt26');if(a&&Array.isArray(a.days)){a.days=a.days.slice(-7);o.ffSt26=JSON.stringify(a);}return o;}
function sv32Code(){const d=sv32Slim(sv32Get()),s=Date.now()+'\n'+SV32_K.filter(k=>d[k]!==undefined).map(k=>k+'='+d[k]).join('\n'),b=new TextEncoder().encode(s),z=sv32Pack(b,false,0),h=d26Hash(s),u=[(b.length>>>16)&255,(b.length>>>8)&255,b.length&255,h>>>24,(h>>>16)&255,(h>>>8)&255,h&255].concat(z);let q='';for(const c of u)q+=String.fromCharCode(c);return'FF32.'+btoa(q).replace(/=+$/,'');}
function sv32Read(txt0){const m=String(txt0||'').replace(/[\s\u200b-\u200f\u2060\ufeff]+/g,'').match(/FF32\.([A-Za-z0-9+/]{12,})/);if(!m)return null;try{const q=atob(m[1].slice(0,m[1].length-(m[1].length%4===1?1:0))),u=Array.from(q,c=>c.charCodeAt(0)),n=u[0]*65536+u[1]*256+u[2],h=((u[3]<<24)|(u[4]<<16)|(u[5]<<8)|u[6])>>>0;if(n<10||n>400000)return null;
    const s=new TextDecoder().decode(new Uint8Array(sv32Pack(u.slice(7),true,n)));if(d26Hash(s)!==h)return null;const L=s.split('\n'),t=+L[0]||0,d={};for(const l of L.slice(1)){const i=l.indexOf('=');if(i>0)d[l.slice(0,i)]=l.slice(i+1);}const o=sv32Ok(d);return o?{t,d:o}:null;}catch(e){return null;}}
// ---------- Fenster „Spielstand“ ----------
{const st=document.createElement('style');st.id='st32v';st.textContent=`
#sv32{position:fixed;inset:0;z-index:46;display:flex;align-items:center;justify-content:center;padding:calc(10px + env(safe-area-inset-top,0px)) 14px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(5,1,14,.8);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);font-family:var(--f);color:var(--txt)}#sv32[hidden]{display:none}
.v32{width:min(780px,100%);max-height:100%;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:clamp(7px,1.7vh,13px);padding:clamp(10px,2.4vh,20px) clamp(14px,2vw,22px);border-radius:20px;background:linear-gradient(180deg,rgba(26,11,52,.98),rgba(9,3,22,.99));border:1px solid rgba(0,229,255,.5);box-shadow:0 26px 80px rgba(0,0,0,.6)}
.v32 h2{margin:0;font-family:var(--fd);font-weight:400;font-size:clamp(20px,4.4vh,34px);letter-spacing:.05em;line-height:1;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px}.v32 h3{margin:.2em 0 -.2em;font-family:var(--f);font-size:clamp(10px,1.6vh,13px);letter-spacing:.1em;color:#00e5ff;text-align:left}
.v32g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.v32k{display:flex;flex-direction:column;gap:.35em;padding:.75em .95em;border-radius:14px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.28);text-align:left;font-family:var(--fm);font-size:clamp(10px,1.55vh,13px);line-height:1.4;color:#cfc3ea}
.v32k b{font-family:var(--f);font-size:1.08em;letter-spacing:.06em;color:#fff}.v32k .s{color:#28e07a}.v32k .s.wa{color:#ffcf5a}.v32k .s.er{color:#ff6a7a}.v32k .tb{margin:auto 0 0;min-height:36px}.v32k.nw{border-color:#ffcf5a}.v32k em{font-style:normal;color:#ffcf5a}
.v32r{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.v32r .tb,.v32 .un{margin:0;min-height:38px;font-size:clamp(10.5px,1.65vh,14px)}.v32r .go,.v32k .go{background:linear-gradient(135deg,#ffe600,#ff9a1a);color:#07020f;border:0}.v32 textarea{width:100%;box-sizing:border-box;height:clamp(44px,11vh,84px);resize:none;border-radius:12px;border:1px solid rgba(0,229,255,.4);background:rgba(0,0,0,.42);color:#e8e0ff;font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;padding:.6em .7em;word-break:break-all;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default}
.v32 textarea:focus{outline:2px solid #00e5ff}.v32 p{margin:0;font-family:var(--fm);font-size:clamp(10px,1.5vh,12.5px);line-height:1.45;color:#b9aadb;text-align:left}.v32 .ms{min-height:1.4em;font-size:clamp(11px,1.7vh,14px);color:var(--mc,#c8b8e8)}#sv32 .gpf{outline:3px solid #fff200;outline-offset:2px}
.sv32b{display:flex;align-items:center;gap:.9em;flex-wrap:wrap}.sv32b .tb{margin:0}.sv32b span{font-family:var(--fm);font-size:clamp(9.5px,1.5vh,12px);color:#b9aadb}
@media (max-width:560px){.v32g{grid-template-columns:minmax(0,1fr)}}@media (max-height:460px){.v32{gap:6px;padding:9px 16px}.v32k{padding:.45em .8em;gap:.15em}.v32r .tb,.v32 .un{min-height:32px;padding:.4em .8em}.v32 textarea{height:40px}}
`;document.head.appendChild(st);}
{const d=el32('div');d.id='sv32';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d&&SV32.view==='main')sv32Close();});
  const fi=el32('input','',d);fi.type='file';fi.accept='.txt,.json,text/plain,application/json';fi.style.display='none';fi.id='sv32f';fi.addEventListener('change',()=>{const F=fi.files&&fi.files[0];fi.value='';if(!F)return;if(F.size>2e6)return sv32Say('DIESE DATEI IST KEIN SPIELSTAND','#ff6a7a');const r=new FileReader();r.onload=()=>{const s=sv32Read(r.result);if(!s)return sv32Say('DIESE DATEI IST KEIN SPIELSTAND','#ff6a7a');SV32.arm=s;SV32.src='';sv32Ui();};r.onerror=()=>sv32Say('DATEI LIESS SICH NICHT LESEN','#ff6a7a');r.readAsText(F);});
  const C=document.querySelector('#m32set .m32c');if(C){const l=el32('div','m32l',C);l.dataset.t='SPIELSTAND';const w=el32('div','sv32b',C),b=el32('button','tb',w);b.id='bSv32b';b.addEventListener('click',()=>{m32Set(false);sv32Open();});el32('span','',w);}}
function sv32Say(t,c){SV32.msg=tr(t);SV32.msgC=c||'#c8b8e8';sv32Ui();}
function sv32Stat(){const m=SV32.mode;if(m==='on')return SV32.err?['wa',tr('ONLINE GERADE NICHT ERREICHBAR – VERSUCHE ES WEITER')]:SV32.conf?['wa',tr('ZWEI SPIELSTÄNDE – BITTE WÄHLEN')]:SV32.ok&&!SV32.pend?['on',tr('ONLINE GESICHERT')+' · '+sv32Time(SV32.ok)]:SV32.pend||SV32.busy?['wa',tr('WIRD GLEICH ONLINE GESICHERT …')]:['wa',tr('NOCH NICHTS ZU SICHERN')];
  if(m==='wait')return['wa',tr('VERBINDE …')];if(m==='off')return['wa',tr('NICHT ANGEMELDET · MIT CLAUDE-KONTO WIRD AUTOMATISCH ONLINE GESICHERT')];if(m==='neu')return['er',tr('ONLINE LIEGT EIN STAND AUS EINER NEUEREN SPIELVERSION')];if(m==='err')return['er',tr('ONLINE-SICHERUNG HIER NICHT MÖGLICH · NIMM CODE ODER DATEI')];
  return['wa',tr('NUR IM CLAUDE-ARTEFAKT · HIER HELFEN CODE UND DATEI')];}
function sv32Open(v){if(state!=='MENU')return;SV32.open=true;SV32.view=SV32.conf?'conf':v||'main';if(!v)SV32.msg='';SV32.arm=null;SV32.src='';$('sv32').hidden=false;sv32Ui();if(typeof GPD!=='undefined'&&GPD.seen)setTimeout(()=>{const b=document.querySelector('#sv32 button');if(b)gpFocus(b);},30);}
function sv32Close(){if(!SV32.open)return;SV32.open=false;SV32.arm=null;$('sv32').hidden=true;const b=$('bSv32');if(b&&typeof GPD!=='undefined'&&GPD.seen)gpFocus(b);sv32Ui();}
function sv32Ui(){const s=sv32Stat(),dot=document.querySelector('#bSv32 i');if(dot)dot.className=!SV32.ls?'er':s[0];const bs=$('bSv32');if(bs)bs.setAttribute('aria-label',tr('SPIELSTAND')+': '+s[1]);const sb=$('bSv32b');if(sb){sb.textContent=tr('SICHERN & LADEN');sb.nextSibling.textContent=s[1];}
  if(!SV32.open)return;const d=$('sv32'),old=d.querySelector('.v32'),y=old?old.scrollTop:0,ta0=d.querySelector('textarea'),foc=document.activeElement===ta0,keep=ta0?ta0.value:'';const fk=!foc&&document.activeElement&&d.contains(document.activeElement)?document.activeElement.dataset.k:'';if(old)old.remove();const V=el32('div','v32',d),H=el32('h2','',V);
  el32('span','',H,tr(SV32.view==='conf'?'ZWEI SPIELSTÄNDE':'SPIELSTAND'));const btn=(p,t,k,f,c)=>{const b=el32('button','tb'+(c?' '+c:''),p,t);b.dataset.k=k;b.addEventListener('click',f);return b;};btn(H,'✕','x',()=>sv32Close()).setAttribute('aria-label',tr('ZURÜCK'));
  const card=(p,t,D,extra)=>{const c=el32('div','v32k',p),q=sv32Sum(D);el32('b','',c,t);if(extra)extra(c);el32('span','',c,tr('CREW-RUF')+' '+tr('STUFE')+' '+q.lv+' · '+q.ach+' / '+ACH26_L.length+' '+tr('ERFOLGE')+' · '+q.eur.replace(' ','\u00a0'));el32('span','',c,q.tour);return c;};
  if(SV32.view==='conf'&&SV32.conf){const c=SV32.conf;el32('p','',V,tr('AUF DIESEM GERÄT UND ONLINE HAT SICH ETWAS GEÄNDERT. WOMIT WILLST DU WEITERSPIELEN?'));const g=el32('div','v32g',V),nw=c.loc.t>=c.on.t;
    const a=card(g,tr('DIESES GERÄT'),c.loc.d,q=>{el32('span','s',q,sv32Time(c.loc.t));if(nw)el32('em','',q,tr('NEUER'));});if(nw)a.classList.add('nw');btn(a,tr('DIESEN NEHMEN'),'cl',()=>sv32Pick('loc'));const b=card(g,tr('ONLINE')+(c.on.dev?' · '+tr(String(c.on.dev).slice(0,20)):''),c.on.d,q=>{el32('span','s',q,sv32Time(c.on.t));if(!nw)el32('em','',q,tr('NEUER'));});if(!nw)b.classList.add('nw');btn(b,tr('DIESEN NEHMEN'),'co',()=>sv32Pick('on'));
    el32('p','',V,tr('DER ANDERE STAND BLEIBT ALS SICHERUNG AUF DIESEM GERÄT'));return;}
  const g=el32('div','v32g',V);card(g,tr('DIESES GERÄT'),sv32Get(),c=>el32('span','s'+(SV32.ls?'':' er'),c,tr(SV32.ls?'WIRD AUTOMATISCH GESPEICHERT':'DIESER BROWSER SPEICHERT NICHTS – NIMM CODE ODER DATEI MIT')));
  const o=el32('div','v32k',g);el32('b','',o,tr('ONLINE'));el32('span','s'+(s[0]==='on'?'':' '+s[0]),o,s[1]);if(SV32.mode==='on'||SV32.mode==='wait'){el32('span','',o,tr('GILT AUF HANDY, TABLET UND PC MIT DEINEM KONTO'));if(SV32.mode==='on'&&SV32.pend)btn(o,tr('JETZT SICHERN'),'on',()=>{SV32.lastW=0;SV32.gap=10000;sv32Sync(true);});}
  el32('h3','',V,tr('MITNEHMEN · GEHT IMMER, AUCH OHNE KONTO'));const r=el32('div','v32r',V);btn(r,tr('CODE KOPIEREN'),'c',sv32Copy,'go');const fok=SV32.mode==='file'||SV32.dl;if(fok)btn(r,tr('ALS DATEI SPEICHERN'),'f',sv32File,'go');
  el32('h3','',V,tr('LADEN'));const ta=el32('textarea','',V);ta.placeholder=tr('CODE HIER EINFÜGEN');ta.spellcheck=false;ta.autocapitalize='off';ta.setAttribute('autocomplete','off');ta.setAttribute('aria-label',tr('CODE HIER EINFÜGEN'));ta.value=SV32.src===undefined?keep:SV32.src;
  ta.addEventListener('input',()=>{SV32.src=ta.value;const q=sv32Read(ta.value),was=!!SV32.arm;SV32.arm=q;if(q||was){SV32.msg='';sv32Ui();}else if(ta.value.trim().length>40){SV32.msg=tr('DER CODE IST UNVOLLSTÄNDIG ODER FALSCH');SV32.msgC='#ff6a7a';const m=V.querySelector('.ms');m.textContent=SV32.msg;m.style.setProperty('--mc',SV32.msgC);}});
  if(SV32.arm){const q=SV32.arm,c=card(V,tr('ERKANNT')+' · '+sv32Time(q.t),q.d);c.classList.add('nw');btn(c,tr('DIESEN STAND LADEN'),'l',()=>{const n=SV32.arm;SV32.arm=null;SV32.src='';if(!n||state!=='MENU')return;SV32.msg=tr(sv32Put(n.d)?'GELADEN · DEIN VORHERIGER STAND LIEGT NOCH ALS SICHERUNG HIER':'SPIELSTAND GELADEN');SV32.msgC='#28e07a';try{SFX.capture();}catch(e){}SV32.lastW=0;sv32Sync(true);sv32Ui();},'go');el32('span','',c,tr('DEIN JETZIGER STAND WIRD VORHER GESICHERT'));}
  else{const r2=el32('div','v32r',V);btn(r2,tr('DATEI ÖFFNEN'),'o',()=>$('sv32f').click());const bk=ls26('ff32Bak',null),bd=bk&&sv32Ok(bk.d);if(bd){const q=sv32Sum(bd);btn(r2,tr('LETZTEN STAND ZURÜCKHOLEN')+' · '+tr('STUFE')+' '+q.lv,'u',()=>{SV32.arm={t:bk.t,d:bd};sv32Ui();});}}
  const m=el32('p','ms',V,SV32.msg);m.setAttribute('aria-live','polite');m.style.setProperty('--mc',SV32.msgC);V.scrollTop=y;if(foc)ta.focus();else if(fk){const b=V.querySelector('[data-k="'+fk+'"]');if(b&&typeof GPD!=='undefined'&&GPD.seen)gpFocus(b);}}
async function sv32Copy(){const c=sv32Code();SV32.src=c;SV32.arm=null;let ok=false;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(c);ok=true;}}catch(e){}
  SV32.msg='';sv32Ui();const ta=document.querySelector('#sv32 textarea');if(ta){ta.focus();ta.select();if(!ok)try{ok=document.execCommand('copy');}catch(e){}}sv32Say(ok?'CODE KOPIERT · IN EINE NACHRICHT ODER NOTIZ EINFÜGEN UND AUFHEBEN':'CODE MARKIERT · BITTE SELBST KOPIEREN',ok?'#28e07a':'#ffcf5a');}
async function sv32File(){const c=sv32Code(),q=sv32Sum(sv32Get()),n='freetek-fighters-spielstand-'+new Date().toISOString().slice(0,10)+'.txt',data='FREETEK FIGHTERS · '+tr('SPIELSTAND')+' · '+sv32Time(Date.now())+' · '+tr('STUFE')+' '+q.lv+'\n'+c+'\n';
  if(SV32.dl){try{await SV32.dl.save({filename:n,data});sv32Say('DATEI GESPEICHERT','#28e07a');}catch(e){sv32Say(e&&e.code==='declined'?'ABGEBROCHEN':'DATEI GEHT HIER NICHT · NIMM DEN CODE','#ffcf5a');}return;}
  try{const u=URL.createObjectURL(new Blob([data],{type:'text/plain'})),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);sv32Say('DATEI GESPEICHERT · SIE LIEGT IN DEINEN DOWNLOADS','#28e07a');}catch(e){sv32Say('DATEI GEHT HIER NICHT · NIMM DEN CODE','#ffcf5a');}}
// Controller und Tasten im Fenster
{const f=gpMenuEls;gpMenuEls=function(){if(!SV32.open)return f.apply(this,arguments);const L=[];$('sv32').querySelectorAll('button').forEach(e=>{const r=e.getBoundingClientRect();if(!e.disabled&&r.width>2&&r.height>2)L.push(e);});return L;};}
{const f=gpMenuBtn;gpMenuBtn=function(i){if(!SV32.open)return f.apply(this,arguments);if(i===1||i===9){sv32Close();return;}if(i===0){const L=gpMenuEls(),c=document.activeElement;if(L.includes(c))c.click();else if(L[0])gpFocus(L[0]);}};}
window.addEventListener('keydown',e=>{if(!SV32.open)return;if(e.key==='Escape'||e.key==='Esc'){e.preventDefault();e.stopImmediatePropagation();sv32Close();}},true);
{const f=m32Text;m32Text=function(){const r=f.apply(this,arguments);try{sv32Ui();}catch(e){}return r;};}
{const f=startTour;startTour=function(){if(SV32.open)sv32Close();return f.apply(this,arguments);};}
