// ================= Stand 3D-36 · Zwischensequenzen, Teil 6: LEBEN (Haltungen, Zuhören, Gesten, Teilchen, Foto-Effekt) =================
// ---------- Handhaltungen neu eingestellt ----------
Object.assign(H35.verR,{T:[6.6,15.0,-5.6],D:[-.70,.12,-.72],N:[-.80,0,.60],pole:[-.1,-1,.55],h:'griff'});
Object.assign(H35.verL,{T:[8.8,12.8,-4.8],D:[-.60,.26,-.92],N:[-.88,-.1,.62],pole:[-.05,-1,.55],h:'griff'});
Object.assign(H35.pulli,{T:[4.4,4.6,7.0],D:[.30,-.20,-1],N:[-1,0,0],pole:[-.7,-.4,1],h:'leicht'});
Object.assign(H35.stopp,{T:[15.5,17.5,8.5]});
Object.assign(H35,{
  nase:{sp:'kopf',T:t=>[7.6,-4.4+Math.sin(t*13)*.35,3.0+Math.sin(t*13)*.25],D:[.05,.86,-.52],N:[-.85,-.2,-.45],pole:[.2,-1,.4],h:'zeig'},
  nacken:{sp:'kopf',T:t=>[-3.6,-4.2+Math.sin(t*6)*.7,6.6],D:[-.55,.42,-.72],N:[.35,-.1,-.9],pole:[.5,.35,1],h:'leicht'},
  haar:{sp:'kopf',T:t=>[3.6-Math.min(1,t/.6)*5,8.8,5.2],D:[-.55,.25,-.8],N:[-.1,-1,-.25],pole:[.2,.2,1],h:'leicht'},
  brille:{sp:'kopf',T:[7.6,-1.4,4.6],D:[.02,.92,-.40],N:[-.85,0,-.5],pole:[.2,-1,.5],h:'pinz'},
  bart:{sp:'kopf',T:t=>[8.4,-7.6-Math.abs(Math.sin(t*3.2))*2.2,2.4],D:[-.2,.85,-.5],N:[-1,-.1,-.2],pole:[.2,-1,.4],h:'griff'},
  schweiss:{sp:'kopf',T:t=>{const u=Math.min(1,t/.7);return[6.4,4.6,-1+u*6.5];},D:[.05,.35,-1],N:[-1,-.1,0],pole:[.25,-.25,1],h:'flach'},
  uhr:{sp:'brust',T:[11,17,.5],D:[.25,.05,-1],N:[-.2,-1,0],pole:[-.2,-1,.7],h:'faust'},
  brustklopf:{sp:'brust',T:t=>[8.0+Math.abs(Math.sin(t*8))*1.6,16.6,1.2],D:[-.30,.25,-.95],N:[-.95,0,.1],pole:[-.2,-1,.8],h:'flach'},
  bauch:{sp:'huefte',T:[8.6,8.6,3.0],D:[.05,-.1,-1],N:[-1,0,0],pole:[-.5,-.6,1],h:'flach'},
  heben:{sp:'brust',T:[13,16,4],D:[.75,.35,-.35],N:[0,1,-.1],pole:[-.3,-1,.6],h:'offen'},
  zeigehoch:{sp:'brust',T:t=>[12.5,23+Math.sin(t*7)*.5,6.5],D:t=>[.12+Math.sin(t*8)*.10,1,-.12],N:[-.4,0,-1],pole:[-.1,-1,.6],h:'zeig'},
  oben:{sp:'brust',T:[3,37,11],D:[.05,1,-.05],N:[1,0,0],pole:[0,-.2,1],h:'offen'},
  faust:{sp:'brust',T:[12,17,5.5],D:[.7,.6,-.3],N:[-.4,.2,-1],pole:[-.3,-1,.7],h:'faust'},
  lausch:{sp:'kopf',T:[.6,-2.0,8.0],D:[-.12,.95,-.25],N:[.75,0,-.65],pole:[.1,-.8,1],h:'flach'},
  geld:{sp:'brust',T:[14,17,6],D:[.55,.75,-.2],N:[-.5,.5,-.6],pole:[-.2,-1,.6],h:'pinz'}
});
const tasche36=a=>a.hand('B',h35(a.h==='marvin'||a.h==='urbex'?'pulli':a.h==='jess'?'huefte':'tasche'),.45);
// ---------- benannte Gesten aus den Aufnahmen: [Clip, von, bis, Stärke] ----------
const GE36={achsel:['tkE',.6,2.5],achsel2:['tkE',14.4,16.3],achsel3:['tkE',26.9,28.5],denk:['tkE',3.1,5.7],masse:['tkE',6.6,8.3],visier:['tkE',8.3,10.9],hust:['tkE',11.8,14.2],erkl:['tkE',16.2,19.4],biete:['tkE',19.6,23.2],brust:['tkE',23.5,26.7],hoch:['tkE',29.4,33.2],klein:['tkE',41,47.6],empoert:['tkE',47.7,50.2],pack:['tkE',49.8,52.2],seite:['tkE',52.3,55.2],gross:['tkE',57.9,59.9],jubel:['tkE',60.1,62.4],jubel2:['tkF',6,9.9],links:['tkF',10.4,13.9],kopf:['tkF',14.3,16],stirn:['tkF',17.5,20.9],red1:['tkF',21,24.4],red2:['tkF',24.6,28.8],red3:['tkB',18.4,21.2],red4:['tkB',1,4.2],halt:['tkB',7.9,9.7],hin:['tkB',9.7,11.4],weit:['tkC',13,15.6],heb:['tkC',22,24.7],kopf2:['tkC',16.7,18.6],rechts:['tkD',28,31.9],red5:['tkD',46.9,50.7],red6:['tkD',40.8,44.6],neig:['tkD',15.3,18.6]};
const g36=(a,n,o)=>{const g=GE36[n];return a.ges(g[0],[g[1],g[2]],Object.assign({k:1},o||{}));};
// ---------- Körperhaltungen ----------
Object.assign(P35M,{
  nick:n=>(F,t,k)=>{dreh35(F,11,0,0,-(.06+Math.sin(t*9.5)*.13*Math.exp(-t*(n||1.4)))*k);},
  schuettel:()=>(F,t,k)=>{dreh35(F,11,0,Math.sin(t*10.5)*.26*Math.exp(-t*.7)*k,0);},
  seufz:()=>(F,t,k)=>{const u=t<.7?t/.7:Math.max(0,1-(t-.7)/.8);F[1]+=.018*u*k;dreh35(F,7,0,0,(.10*u-.10*(1-u))*k);dreh35(F,11,0,0,(.10*u-.16*(1-u))*k);},
  // Knie hochziehen (etwas darüber zerbrechen)
  knie:(s)=>(F,t,k)=>{const i=s==='L'?18:15;lin35(F,i,[.34,.52,s==='L'?-.10:.10],k);F[i===15?22:24]+=(.5-F[i===15?22:24])*k;dreh35(F,7,0,0,-.30*k);F[0]-=.05*k;},
  // auf Zehenspitzen schleichen, lauschen
  zeh:()=>(F,t,k)=>{F[1]-=.03*k;dreh35(F,7,0,0,-.16*k);dreh35(F,11,0,0,.10*k);},
  tanz:(f,a)=>(F,t,k)=>{const w=Math.sin(t*(f||8)),A=(a||1)*k;F[1]-=Math.abs(w)*.035*A;F[2]+=Math.sin(t*(f||8)*.5)*.05*A;dreh35(F,7,Math.sin(t*(f||8)*.5)*.07*A,Math.sin(t*(f||8)*.5)*.10*A,0);dreh35(F,11,0,0,-Math.abs(w)*.10*A);},
  ducken:a=>(F,t,k)=>{const z=Math.sin(t*2.4)*.008;lin35(F,0,[-.10+z,.86-.30*(a||1),0],k*.9);dreh35(F,7,0,0,-.55*(a||1)*k);dreh35(F,11,0,0,.36*(a||1)*k);},
  // auf dem Boden oder einer Stufe sitzen; h = Sitzhöhe in Beinlängen
  hock:(h,la)=>(F,t,k)=>{const b=Math.sin(t*1.6)*.006;lin35(F,0,[-.30,h,0],k);set35(F,3,0,0,.06,k);set35(F,7,0,0,-(la===undefined?.34:la)+b,k);lin35(F,15,[.30,0,.20],k);lin35(F,18,[.36,0,-.17],k);F[22]+=(0-F[22])*k;F[24]+=(0-F[24])*k;lin35(F,25,[.75,.75,.16],k);lin35(F,28,[.75,.75,-.13],k);},
  // Schritt zur Seite geneigt, z. B. um die Ecke spähen
  spaeh:s=>(F,t,k)=>{F[2]+=.16*s*k;dreh35(F,7,-.26*s*k,0,-.10*k);dreh35(F,11,.16*s*k,0,0);},
  taumel:()=>(F,t,k)=>{F[2]+=Math.sin(t*2.1)*.05*k;dreh35(F,7,Math.sin(t*2.1)*.10*k,0,-.14*k);}
});
// ---------- Leben: wer nichts Bestimmtes tut, tut etwas Menschliches (umschauen, nicken, Gewicht verlagern, sich kratzen …) ----------
let _lb36=0;
// Ruhehaltungen: niemand steht mit hängenden Armen herum (Arme verschränkt, Hände in Taschen, in die Hüfte gestemmt …)
const rh36=(k,o)=>Object.assign(h35(k,o),{ruhe:1});
Object.assign(H35,{hosenbund:{sp:'huefte',T:[5.6,1.6,7.2],D:[.35,-.9,-.35],N:[-.8,-.1,-.6],pole:[-.8,-.2,1],h:'leicht'},kragen:{sp:'brust',T:[7.6,15.6,4.6],D:[-.12,.86,-.45],N:[-.75,0,-.65],pole:[-.1,-1,.55],h:'griff'},gurt:{sp:'brust',T:[7.0,14.6,7.4],D:[-.30,.85,-.4],N:[-.6,0,-.8],pole:[-.2,-1,.6],h:'griff'},ellbogen:{sp:'brust',T:[6.0,6.4,-5.2],D:[-.55,.2,-.8],N:[-.7,.3,.6],pole:[-.2,-1,.6],h:'griff'},zigi:{sp:'kopf',T:[9.2,-6.2,3.0],D:[-.05,.88,-.42],N:[-.7,.1,-.7],pole:[.1,-1,.5],h:'kippe'},haengL:{sp:'huefte',T:[1.8,-6.4,9.6],D:[.12,-1,.02],N:[-.15,0,-1],pole:[-1,0,.5],h:'ruhe'}});
const RUHE36={verschr:a=>{a.hand('R',rh36('verR'),a.rd);a.hand('L',rh36('verL'),a.rd);},huefte:a=>{a.hand('R',rh36('huefte'),a.rd);a.hand('L',rh36('huefte'),a.rd);},huefteR:a=>{a.hand('R',rh36('huefte'),a.rd);a.hand('L',null,a.rd);},huefteL:a=>{a.hand('L',rh36('huefte'),a.rd);a.hand('R',null,a.rd);},
  taschen:a=>{a.hand('R',rh36('tasche'),a.rd);a.hand('L',rh36('tasche'),a.rd);},tascheL:a=>{a.hand('L',rh36('tasche'),a.rd);a.hand('R',null,a.rd);},tascheR:a=>{a.hand('R',rh36('tasche'),a.rd);a.hand('L',null,a.rd);},pulli:a=>{a.hand('R',rh36('pulli'),a.rd);a.hand('L',rh36('pulli'),a.rd);},
  bund:a=>{a.hand('R',rh36('hosenbund'),a.rd);a.hand('L',rh36('hosenbund'),a.rd);},gurte:a=>{a.hand('R',rh36('gurt'),a.rd);a.hand('L',rh36('gurt'),a.rd);},raucht:a=>{a.hand('L',rh36('tasche'),a.rd);a.hand('R',rh36('zigi'),a.rd);}};
const RW36={jess:['huefteR','verschr','huefte','huefteL'],dimitri:['taschen','verschr','tascheL'],andi:['tascheL','raucht','taschen'],marvin:['pulli','pulli','tascheR'],bassmann:['verschr','huefte','tascheL'],kalle:['bund','huefte','verschr'],urbex:['gurte','tascheL']};
function ruhe36(a,n,d){a.rd=d===undefined?.6:d;const L=RW36[a.h]||['tascheL'];if(n===undefined){a.rn=(a.rn===undefined?Math.floor(L36.r(a,L.length)):a.rn+1)%L.length;n=L[a.rn];}else if(typeof n==='number')n=L[n%L.length];const l=_lb36;_lb36=1;RUHE36[n](a);_lb36=l;a.rT=S35.t;}
const los36R=(a,d)=>{const l=_lb36;_lb36=1;for(const s of['R','L']){const h=a.H[s];if(h&&h.wT>0&&h.src.ruhe)a.hand(s,null,d||.4);}_lb36=l;};
const L36={frei:['red1','red2','red3','red4','red5','red6','erkl','biete','heb'],
  hand:{jess:['haar','brille','nacken'],dimitri:['brille','nase','nacken'],andi:['nacken','nase','schweiss'],marvin:['nacken','haar','nase'],bassmann:['nacken','brustklopf'],kalle:['bart','bart','nacken'],urbex:['nase','nacken']},r:(a,n)=>{a.lz=((a.lz||(a.h.length*7919+a.h.charCodeAt(1)*131))*16807+11)%2147483647;return a.lz/2147483647*(n===undefined?1:n);}};

for(const m of['hand','ges','mod','go','look','face','base','at']){const _f=Akt35.prototype[m];Akt35.prototype[m]=function(){if(!_lb36){this.rg=S35.t;if((m==='ges'&&arguments[0])||m==='go')los36R(this);}return _f.apply(this,arguments);};}
{const _r=Akt35.prototype.reset;Akt35.prototype.reset=function(){_r.apply(this,arguments);this.rg=-9;this.lbN=0;this.lbG=0;this.lbL=null;this.lbH=null;this.ruhig=0;this.puste=0;this.rT=0;this.rZ=4;};}
function leben36(a){if(!a.vis||a.ruhig)return;const t=S35.t,red=a.talk>0&&S35.lsp===a.h,fest=k=>{const h=a.H[k];return h&&h.wT>0&&!h.src.ruhe;},frei=!a.path&&!fest('R')&&!fest('L'),boden=a.mods.stk||a.mods.hal,ruh=(a.H.R&&a.H.R.wT>0&&a.H.R.src.ruhe)||(a.H.L&&a.H.L.wT>0&&a.H.L.src.ruhe);_lb36=1;try{
    // Reden: echte Sprechgesten, solange die Regie nichts anderes vorgibt
    if(red){if(frei&&!boden&&!a.up&&t-a.rg>.35){const n=L36.frei[Math.floor(L36.r(a,L36.frei.length))],g=GE36[n];if(n!==a.lbV){a.lbV=n;a.lbG=1;los36R(a);a.ges(g[0],[g[1],g[2]],{k:.9,head:.2,mir:L36.r(a)<.4,d:.5});}}return;}
    if(a.lbG){a.lbG=0;if(a.up)a.ges(null);}
    // Zuhören: nach einer Geste wieder in eine lockere Haltung, alle paar Sekunden eine andere
    if(frei&&!boden&&!a.up&&!a.lbH&&t-a.rg>.7&&(!ruh||t-(a.rT||0)>(a.rZ||4))){a.rZ=3.2+L36.r(a,3.4);ruhe36(a,undefined,.75);}
    // kurzer Seitenblick zurücknehmen
    if(a.lbL&&t>a.lbL.t){if(a.lk===a.lbL.z)a.look(a.lbL.alt,a.lbL.w);a.lbL=null;}
    if(a.lbH&&t>a.lbH.t){const h=a.H[a.lbH.s];if(h&&h.src===a.lbH.q){if(a.lbH.alt)a.hand(a.lbH.s,a.lbH.alt,.6);else a.hand(a.lbH.s,null,.5);}a.lbH=null;}
    if(!a.lbN)a.lbN=t+.4+L36.r(a,1.4);if(t<a.lbN||a.path)return;a.lbN=t+1.1+L36.r(a,1.7);const w=L36.r(a);
    const V=Object.keys(S35.A).filter(h=>h!==a.h&&S35.A[h].vis&&Math.hypot(S35.A[h].x-a.x,S35.A[h].z-a.z)<260);
    if(w<.36&&V.length&&!a.lbL){let z=V[Math.floor(L36.r(a,V.length))];if(z===a.lk)z=V[(V.indexOf(z)+1)%V.length];if(z!==a.lk){a.lbL={z,alt:a.lk,w:a.lw,t:t+.6+L36.r(a,.8)};a.look(z,.8);return;}}
    if(w<.58){a.mod('nick',P35M.nick(1.3),{d:.22});a.lbK=t+.9;return;}
    if(boden||!frei||a.up)return;
    if(w<.80&&t-a.rg>1.2&&!a.lbH){const L=L36.hand[a.h]||['nacken'],q=h35(L[Math.floor(L36.r(a,L.length))]),k=L36.r(a)<.5?'R':'L',h=a.H[k];a.lbH={s:k,q,t:t+1.0+L36.r(a,.6),alt:h&&h.wT>0&&h.src.ruhe?h.src:null};a.hand(k,q,.45);return;}
    a.base(a.b.c,{t0:a.b.t+4+L36.r(a,6),mir:a.b.mir,d:1.0});}finally{_lb36=0;}}
{const _tk=Akt35.prototype.tick;Akt35.prototype.tick=function(dt){_tk.call(this,dt);if(this.lbK&&S35.t>this.lbK){this.lbK=0;_lb36=1;this.mod('nick',null,{d:.3});_lb36=0;}leben36(this);};}
// ---------- Teilchen: Atem, Rauch, Staub, Laub, Tropfen, Funken – ein einziger Zeichenvorgang ----------
const P36={n:260,L:[],i:0,m:null};
function p36Bau(){if(P36.m)return;const n=P36.n,[c,x]=mkCv(256,64);x.imageSmoothingEnabled=true;const r=rigRng(7);
  for(let i=0;i<22;i++){const a=r()*TAU,q=r()*13,s=9+r()*9,X=32+Math.cos(a)*q,Y=32+Math.sin(a)*q,g=x.createRadialGradient(X,Y,0,X,Y,s);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);}
  x.fillStyle='#fff';x.beginPath();x.moveTo(96,8);x.quadraticCurveTo(118,28,96,56);x.quadraticCurveTo(74,28,96,8);x.fill();x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=2;x.beginPath();x.moveTo(96,10);x.lineTo(96,54);x.stroke();
  {const g=x.createRadialGradient(160,32,0,160,32,14);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(130,2,60,60);}
  {const g=x.createRadialGradient(224,32,0,224,32,28);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(194,2,60,60);}
  const g=new T3.BufferGeometry(),A=(k,s)=>g.setAttribute(k,new T3.BufferAttribute(new Float32Array(n*s),s).setUsage(T3.DynamicDrawUsage));A('position',3);A('fa',4);A('pa',4);
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor,uniforms:Object.assign({t:{value:new T3.CanvasTexture(c)},h:{value:720},uWz:{value:9},uNz:{value:26}},U36Z),
    vertexShader:'attribute vec4 fa,pa;varying vec4 vF,vP;varying float vTz;uniform float h;void main(){vF=fa;vP=pa;vec4 p=modelViewMatrix*vec4(position,1.0);vTz=-p.z;gl_Position=projectionMatrix*p;gl_PointSize=min(420.0,pa.x*h*projectionMatrix[1][1]/max(1.0,-p.z)*.5);}',
    fragmentShader:WEI36+'uniform sampler2D t;varying vec4 vF,vP;void main(){vec2 q=gl_PointCoord-.5;float c=cos(vP.y),s=sin(vP.y);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);if(abs(q.x)>.5||abs(q.y)>.5)discard;vec4 a=texture2D(t,vec2((q.x*.94+.5+floor(vP.z+.5))*.25,1.0-(q.y+.5)));float k=a.a*vF.a;if(vP.z<.5)k*=weich(vTz);if(k<.004)discard;gl_FragColor=vec4(vF.rgb*a.rgb*k,k*(1.0-vP.w));}'});
  const p=P36.m=new T3.Points(g,m);p.frustumCulled=false;p.userData.ppFx=1;p.renderOrder=6;}
// Art: 0 Schwaden, 1 Blatt, 2 Tropfen, 3 Funke. o: {p,v,s:[von,bis],d,a,c,g,z(Bremse),dr,add}
function p36(k,o){if(_s35fast)return;p36Bau();if(P36.m.parent!==S35.sc)S35.sc.add(P36.m);const c=new T3.Color(o.c||'#ffffff');P36.L.push({k,p:o.p.slice(),v:(o.v||[0,0,0]).slice(),s:o.s||[2,6],d:o.d||1,a:o.a===undefined?1:o.a,r:c.r*(o.hell||1),gg:c.g*(o.hell||1),b:c.b*(o.hell||1),g:o.g||0,z:o.z||0,dr:o.dr||0,w:Math.random()*6.28,t:0,add:o.add||0,fl:o.fl||0});if(P36.L.length>P36.n)P36.L.shift();}
function p36Tick(dt){if(!P36.m)return;const L=P36.L,G=P36.m.geometry.attributes,a=G.position.array,f=G.fa.array,q=G.pa.array;for(let i=L.length-1;i>=0;i--){const e=L[i];e.t+=dt;if(e.t>=e.d){L.splice(i,1);continue;}const z=Math.exp(-e.z*dt);e.v[0]*=z;e.v[1]=e.v[1]*z-e.g*dt;e.v[2]*=z;for(let c=0;c<3;c++)e.p[c]+=e.v[c]*dt;if(e.fl){e.p[0]+=Math.sin(e.t*7+e.w)*e.fl*dt;e.p[2]+=Math.cos(e.t*6+e.w)*e.fl*dt;}if(e.p[1]<.4&&e.g){e.p[1]=.4;e.v=[e.v[0]*.5,0,e.v[2]*.5];e.dr*=.4;e.fl=0;}e.w+=e.dr*dt;}
  L.forEach((e,i)=>{const u=e.t/e.d;a[i*3]=e.p[0];a[i*3+1]=e.p[1];a[i*3+2]=e.p[2];f[i*4]=e.r;f[i*4+1]=e.gg;f[i*4+2]=e.b;f[i*4+3]=e.a*(e.k===1||e.k===2?Math.min(1,(1-u)*4):Math.min(1,u*7)*(1-u)*(1-u*.3));q[i*4]=e.s[0]+(e.s[1]-e.s[0])*(e.k===0?Math.sqrt(u):u);q[i*4+1]=e.w;q[i*4+2]=e.k;q[i*4+3]=e.add;});P36.m.geometry.setDrawRange(0,L.length);for(const k in G)G[k].needsUpdate=true;P36.m.visible=L.length>0;const cv=G3.R.domElement;P36.m.material.uniforms.h.value=cv.height;}
const zf36=a=>(Math.random()-.5)*2*a;
const staub36=(x,y,z,n,o)=>{o=o||{};for(let i=0;i<n;i++)p36(0,{p:[x+zf36(o.b||10),y+zf36(o.h||4),z+zf36(o.b2||o.b||6)],v:[zf36(o.v||16),Math.random()*(o.vy||14),zf36(o.v||14)+(o.vz||0)],s:[5+Math.random()*4,(o.s||26)+Math.random()*14],d:.9+Math.random()*1.1,a:(o.a||.34),c:o.c||'#b8a488',z:1.7});};
const HK36={};
const laub36=(x,y,z,n,o)=>{o=o||{};if(HK36.laub)HK36.laub(x,y,z,n);for(let i=0;i<n;i++)p36(1,{p:[x+zf36(20),y+zf36(16),z+zf36(12)],v:[zf36(o.v||55),20+Math.random()*(o.vy||70),zf36(o.v||45)+(o.vz||20)],s:[3+Math.random()*2.4,3+Math.random()*2.4],d:1.7+Math.random()*1.4,a:1,c:['#4a6a2c','#38541f','#6a7a34','#7a5a2a'][i%4],g:75,z:1.6,dr:zf36(9),fl:22});};
const spritz36=(x,z,n,k)=>{if(HK36.spritz)HK36.spritz(x,z,n,k);for(let i=0;i<n;i++)p36(2,{p:[x+zf36(4),1.2,z+zf36(4)],v:[zf36(46)*(k||1),(28+Math.random()*62)*(k||1),zf36(46)*(k||1)],s:[1.3+Math.random()*1.3,.9],d:.45+Math.random()*.3,a:.75,c:'#a8bce8',g:330});};
const funken36=(x,y,z,n)=>{for(let i=0;i<n;i++)p36(3,{p:[x,y,z],v:[zf36(90),20+Math.random()*90,zf36(70)+20],s:[2.6,.6],d:.25+Math.random()*.35,a:1,c:'#ffc060',hell:2.6,g:300,add:1});};
const span36=(x,y,z,n,c)=>{for(let i=0;i<n;i++)p36(1,{p:[x+zf36(9),y+zf36(4),z+zf36(5)],v:[zf36(80),20+Math.random()*90,zf36(60)+20],s:[1.6+Math.random()*2,1.6+Math.random()*1.6],d:.8+Math.random()*.6,a:1,c:c||['#c8a468','#a8844c','#d8bc84'][i%3],g:330,dr:zf36(16)});};
// Atem in der kalten Nacht, Rauch der Kippen
const mund36P=a=>{const o=a.fig(),D=r35Dim(o),k=D.to/24,v=s35V(8.6*k,-2.4*k,0).applyQuaternion(o.bones[2].quaternion);const b=o.bones[2].getWorldPosition(s35V(0,0,0)),c=Math.cos(a.yaw),s=Math.sin(a.yaw);return[b.x+v.x*c+v.z*s,b.y+v.y,b.z-v.x*s+v.z*c,c*Math.cos(a.la[0])-s*Math.sin(a.la[0]),-s*Math.cos(a.la[0])-c*Math.sin(a.la[0])];};
const KALT36={hof:1,zaun:1,haus:1,hinter:1};
function luft36(dt){const n=S35.set&&Object.keys(S35.sets).find(k=>S35.sets[k]===S35.set),kalt=KALT36[n];for(const h in S35.A){const a=S35.A[h];if(!a.vis||!a.o||a.mods.stk)continue;const red=a._tk>0||a.talk>0;a.atT=(a.atT===undefined?Math.random()*2:a.atT)-dt;if(kalt&&a.atT<=0){a.atT=a.puste?.55:red?.34+Math.random()*.2:2.3+Math.random()*.9;const m=mund36P(a),q=a.puste?1.5:red?.8:1;for(let i=0;i<(a.puste?3:2);i++)p36(0,{p:[m[0]+zf36(.8),m[1]+zf36(.6),m[2]+zf36(.8)],v:[m[3]*(20+Math.random()*16)*q,2+Math.random()*5,m[4]*(20+Math.random()*16)*q],s:[2.4,11+Math.random()*8],d:1.0+Math.random()*.7,a:.105*q,c:'#c8d4f4',z:1.7,dr:zf36(.6)});}
    if((h==='andi'||h==='dimitri')&&!a.ohneR){a.rkT=(a.rkT||0)-dt;if(a.rkT<=0){a.rkT=.17;const m=mund36P(a);p36(0,{p:[m[0]+m[3]*4,m[1]-1.2,m[2]+m[4]*4],v:[zf36(2),9+Math.random()*4,zf36(2)],s:[.8,5+Math.random()*4],d:1.7+Math.random()*.8,a:.13,c:'#c0c4d8',z:.35,fl:4,dr:zf36(.8)});}}}}
{const _d=s35Draw;s35Draw=function(){const n=S35.t,dt=Math.max(0,Math.min(.1,n-(P36.lt===undefined?n:P36.lt)));P36.lt=n;if(S35.set&&dt>0){luft36(dt);p36Tick(dt);}return _d.apply(this,arguments);};}
{const _b=s35Begin;s35Begin=function(e){if(S35.cur!==e){P36.L.length=0;S35.fo=null;S35.leise=0;}return _b.apply(this,arguments);};}
{const _s=s35Set;s35Set=function(n){if(S35.set!==S35.sets[n])P36.L.length=0;return _s.apply(this,arguments);};}
// ---------- Schnappschuss: Blitz, das Bild friert als Foto mit weißem Rand ein ----------
function knips36(o){o=o||{};s35Do('shutter');if(_s35fast)return;S35.fo={t:S35.t,r:o.r===undefined?zf36(.05):o.r,d:o.d||.85,cv:null,txt:o.txt};S35.flash=1;}
{const _h=s35HUD;s35HUD=function(){const F=S35.fo;if(F){const u=(S35.t-F.t)/F.d;if(!F.cv){const q=mkCv(960,540);q[1].imageSmoothingEnabled=true;try{q[1].drawImage($('g3d'),0,0,960,540);}catch(e){}F.cv=q[0];}
    if(u>=1)S35.fo=null;else{const c=ctx,k=.73+.27*Math.pow(1-Math.min(1,u*3.2),3),al=u>.86?(1-u)/.14:1,W=1010*k,H=568*k;c.save();c.globalAlpha=al;c.fillStyle='rgba(4,3,10,.62)';c.fillRect(0,0,1280,720);c.translate(640,320);c.rotate(F.r*Math.min(1,u*3.2));c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=26;c.shadowOffsetY=10;c.fillStyle='#f4f2ea';c.fillRect(-W/2-16,-H/2-16,W+32,H+32+(F.txt?38:0));c.shadowColor='transparent';c.drawImage(F.cv,-W/2,-H/2,W,H);if(F.txt){c.font='italic 700 27px '+TXTR_F;c.fillStyle='#2a2a38';c.textAlign='center';c.textBaseline='middle';c.fillText(F.txt,0,H/2+23);}c.restore();}}
  return _h.apply(this,arguments);};}
// ---------- Füße: Wer steht, steht fest. Verschiebt oder dreht sich der Körper, folgt ein richtiger kleiner Schritt ----------
// Schwung: beim Anlaufen nach vorn, beim Bremsen zurück, in der Kurve hinein, im Stand etwas Gewicht über dem Standbein
Akt35.prototype.schwung36=function(F,dt){const T=S35.t,n=this.fresh||this.swT===undefined||T-this.swT>.2||T<this.swT;if(n){this.swT=T;this.swV=this.path?this.v:0;this.swW=this.yaw;this.swA=this.swR=0;return;}if(dt>0){const v=this.path?this.v*(this.path.back?-1:1):0,a=(v-this.swV)/dt,w=s35Ang(this.yaw-this.swW)/dt;this.swV=v;this.swW=this.yaw;this.swT=T;const k=Math.min(1,dt*7);this.swA+=(Math.max(-1,Math.min(1,a/420))-this.swA)*k;this.swR+=(Math.max(-1,Math.min(1,w*Math.abs(v)/260))-this.swR)*k;}
  if(Math.abs(this.swA)>.01)P35M.beuge(this.swA*(this.swA>0?.13:.10))(F,0,1);if(Math.abs(this.swR)>.01){dreh35(F,7,-this.swR*.12,0,0);dreh35(F,11,-this.swR*.05,0,0);}};
Akt35.prototype.fuss36=function(F,D,dt){this.schwung36(F,dt);if((this.sc||1)!==1)return;const L=D.leg,c=Math.cos(this.yaw),s=Math.sin(this.yaw),Q=this.fu36||(this.fu36=[{t:-1},{t:-1}]),g=!!this.path,Y=this.y+this.yOff;
  // Körper ohne eigenen Gang schnell bewegt (Fahrzeug, Sprung, Sturz): Füße frei
  const T=S35.t,neu=this.fresh||this.fuT===undefined||T-this.fuT>.2||T<this.fuT;let frei=false;if(!neu&&dt>0){const v=Math.hypot(this.x-this.fuX,this.z-this.fuZ)/dt,w=Math.abs(Y-this.fuY)/dt;this.fuV=(this.fuV||0)+(Math.min(400,v)-(this.fuV||0))*Math.min(1,dt*12);this.fuW=(this.fuW||0)+(Math.min(400,w)-(this.fuW||0))*Math.min(1,dt*14);frei=this.fuW>9||(!g&&this.fuV>75);}else{this.fuV=0;this.fuW=0;}
  this.fuT=T;this.fuX=this.x;this.fuZ=this.z;this.fuY=Y;
  for(let i=0;i<2;i++){const q=Q[i],o=Q[1-i],a=15+i*3,yi=21+i*2,ki=25+i*3,fx=F[a]*L,fz=F[a+2]*L,h=F[a+1],X=this.x+fx*c+fz*s,Z=this.z-fx*s+fz*c,W=this.yaw+F[yi];
    const v=neu||!dt?0:Math.hypot(X-q.X,Z-q.Z)/dt;q.X=X;q.Z=Z;let px=X,pz=Z,pw=W,lift=0;const hoch=h>.05||frei||(g&&this.path.back&&v>Math.max(45,this.v*1.2));/* rückwärts hebt der Fuß in der Aufnahme kaum ab: am Tempo erkennen */
    if(neu){q.t=-1;q.oh=0;q.l=!hoch&&!g;q.x=X;q.z=Z;q.w=W;q.ox=q.oz=q.ow=0;}
    else if(q.t>=0){q.t+=dt/q.d;const u=Math.min(1,q.t),e=s35Ez(u);px=q.sx+(X-q.sx)*e;pz=q.sz+(Z-q.sz)*e;pw=q.sw+s35Ang(W-q.sw)*e;lift=q.h*Math.sin(Math.PI*Math.pow(u,.85));if(u>=1){q.t=-1;q.l=1;q.x=X;q.z=Z;q.w=W;}else if(hoch){q.t=-1;q.l=0;q.ox=px-X;q.oz=pz-Z;q.ow=s35Ang(pw-W);q.oh=lift;}}
    else if(q.l){const ex=q.x-X,ez=q.z-Z,er=Math.hypot(ex,ez)/L,ew=s35Ang(q.w-W);
      if(er>.95){q.x=X;q.z=Z;q.w=W;}
      else if(hoch||(g&&(er>.42||Math.abs(ew)>.9))){q.l=0;q.ox=ex;q.oz=ez;q.ow=ew;px=q.x;pz=q.z;pw=q.w;}
      else{px=q.x;pz=q.z;pw=q.w;if(!g&&(er>.12||Math.abs(ew)>.42)&&(o.t<0||o.t>.62)&&(er+Math.abs(ew)*.25>=(o.l?Math.hypot(o.x-o.X,o.z-o.Z)/L*.8:0))){const k=Math.min(1,er/.5+Math.abs(ew)/2.4);q.t=0;q.d=.30-.09*k;q.h=.055+.085*k;q.sx=q.x;q.sz=q.z;q.sw=q.w;}}}
    else{const k=Math.exp(-dt/.10);q.ox*=k;q.oz*=k;q.ow*=k;q.oh=(q.oh||0)*k;lift=q.oh<.002?0:q.oh;px=X+q.ox;pz=Z+q.oz;pw=W+q.ow;if(!frei&&h<.032&&v<(g?Math.max(26,this.v*.42):44)){q.l=1;q.x=px;q.z=pz;q.w=pw;}}
    let lx=((px-this.x)*c-(pz-this.z)*s)/L,lz=((px-this.x)*s+(pz-this.z)*c)/L;F[a+1]+=lift;
    // Beinlänge: Bleibt der Fuß hinter dem Körper zurück, hebt sich erst die Ferse, dann löst er sich
    {const hx=F[0],hz=F[2]+(i?-1:1)*D.hz/L,dx=lx-hx,dz=lz-hz,d=Math.hypot(dx,dz),R=.985,v=F[1]-F[a+1];if(d*d+v*v>R*R&&!frei){let r=d;const hi=dx<.05,bk=g&&this.path.back,hm=hi||bk?.17:.03,nat=Math.hypot(F[a]-hx,F[a+2]-hz);
      const ho=F[1]-Math.sqrt(Math.max(0,R*R-d*d)),up=Math.max(0,Math.min(hm,ho-F[a+1]));if(ho-F[a+1]>hm){const w=Math.max(.05,v-hm);r=Math.max(Math.sqrt(Math.max(0,R*R-w*w)),Math.min(d,nat));}
      if(up>0&&(hi||bk)){F[a+1]+=up;F[yi+1]+=Math.min(.75,up*3.3)*(hi?1:-.6);}
      if(d>r+1e-4&&(px!==X||pz!==Z)){lx=hx+dx*r/d;lz=hz+dz*r/d;px=this.x+(lx*c+lz*s)*L;pz=this.z+(-lx*s+lz*c)*L;if(q.l){if(g){q.l=0;q.ox=px-X;q.oz=pz-Z;q.ow=s35Ang(pw-W);}else{q.x=px;q.z=pz;}}else if(q.t<0){q.ox=px-X;q.oz=pz-Z;}}}}
    if(!frei&&F[a+1]<0&&F[a+1]>-.4)F[a+1]=0;F[a]=lx;F[a+2]=lz;const dw=s35Ang(pw-W);F[yi]+=dw;if(lift)F[yi+1]-=lift*1.6;if(dw){const k=dw*.6,ck=Math.cos(k),sk=Math.sin(k),x=F[ki],z=F[ki+2];F[ki]=x*ck+z*sk;F[ki+2]=-x*sk+z*ck;}}};
// ---------- Keine Sprünge mitten im Bild: kleines Umstellen gleitet mit Schritten, Haltungswechsel blenden über ----------
{const _a=Akt35.prototype.at;Akt35.prototype.at=function(x,z,t,y){const alt=this.vis&&this.o&&!this.fresh&&!_s35fast&&S35.t-(this.atZ||-9)>.12?[this.x,this.z,this.y,this.yaw]:null;this.atZ=S35.t;_a.apply(this,arguments);this.gl36=null;
  if(alt){const dx=alt[0]-this.x,dz=alt[1]-this.z,dy=alt[2]-this.y,d=Math.hypot(dx,dz,dy),w=s35Ang(alt[3]-this.yaw);if(d<62&&(d>2||Math.abs(w)>.2)){this.gl36={x:dx,z:dz,y:dy,w,t:0,d:Math.max(.2,Math.min(.5,d/80+Math.abs(w)*.12))};this.cut(.35);}}return this;};}
{const _f=Akt35.prototype.frame;Akt35.prototype.frame=function(dt){const g=this.gl36;if(g){g.t+=dt||0;const u=g.t/g.d;if(u>=1||this.fresh)this.gl36=null;else{const k=1-s35Ez(u),x=this.x,z=this.z,y=this.y,w=this.yaw;this.x+=g.x*k;this.z+=g.z*k;this.y+=g.y*k;this.yaw+=g.w*k;try{return _f.call(this,dt);}finally{this.x=x;this.z=z;this.y=y;this.yaw=w;}}}return _f.call(this,dt);};}
{const _m=Akt35.prototype.mod;Akt35.prototype.mod=function(n,fn,o){const m=this.mods[n],w=fn&&m&&m.fn&&m.fn!==fn&&m.k>.06&&(m.t||0)>.1&&!this.fresh&&!_s35fast,d=o&&o.d;const r=_m.apply(this,arguments);if(w)this.cut(Math.max(.14,Math.min(.6,d||.4)));return r;};}
{const _t=Akt35.prototype.tick;Akt35.prototype.tick=function(dt){if(this.pg36&&!this.path&&!this.fresh&&this.offT>.03)this.cut(.32);const r=_t.call(this,dt);this.pg36=!!this.path;return r;};}
