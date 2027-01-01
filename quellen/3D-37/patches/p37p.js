// ================= Stand 3D-37 · Teil 16: SCHUTZSCHILD AUS KUNSTGLAS =================
// Vorher: leuchtend blaues Brett. Jetzt: gewölbte, zerkratzte Scheibe, durch die man den Bullen sieht, Gummirand, Griffrahmen, Landes-Aufschrift; Treffer reißen Sternrisse hinein, beim Bruch fliegen Scherben.
const SH16={R:27,w:11.4,h:23.4,r:4.4,g:null,b:null,mb:null,n:0};
const wo16=z=>-(z*z)/(2*SH16.R);
function flaeche16(w,h,nx,ny,dx,y0){const g=new T3.PlaneGeometry(w*2,h*2,nx,ny),p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const z=-p.getX(i),y=p.getY(i)+(y0||0);p.setXYZ(i,wo16(z)+dx,y,z);const nz=z/SH16.R,l=Math.hypot(1,nz);n.setXYZ(i,1/l,0,nz/l);}return g;}
WEAP3.shield=F=>{const{w,h,r}=SH16,P=[],ec=(cz,cy,a0)=>{for(let i=0;i<=5;i++){const a=a0+i/5*Math.PI/2,z=cz+Math.cos(a)*r;P.push(new T3.Vector3(wo16(z),cy+Math.sin(a)*r,z));}},ge=(z0,y0,z1,y1)=>{for(let i=1;i<5;i++){const z=z0+(z1-z0)*i/5;P.push(new T3.Vector3(wo16(z),y0+(y1-y0)*i/5,z));}};
  ec(w-r,h-r,0);ge(w-r,h,-(w-r),h);ec(-(w-r),h-r,Math.PI/2);ge(-w,h-r,-w,-(h-r));ec(-(w-r),-(h-r),Math.PI);ge(-(w-r),-h,w-r,-h);ec(w-r,-(h-r),1.5*Math.PI);ge(w,-(h-r),w,h-r);
  F.add(0,new T3.TubeGeometry(new T3.CatmullRomCurve3(P,true,'catmullrom',.3),84,.62,6,true),'#15171d');
  // Griffrahmen hinter der Scheibe: Holme, Unterarmbügel, Griff, Polster, Schrauben
  for(const s of[-1,1]){F.add(0,gRBox(.9,23,1.3,.35),'#3b404c',{p:[-1.6,0,s*4.6]});for(const y of[-10.6,10.6]){F.add(0,gCyl(.55,.55,2.6,8),'#8a909c',{p:[-.5,y,s*4.6],r:[0,0,Math.PI/2]});F.add(0,gCyl(1,1,.5,10),'#23262e',{p:[wo16(4.6)+.75,y,s*4.6],r:[0,0,Math.PI/2]});}}
  F.add(0,gRBox(.9,1.4,10.4,.4),'#3b404c',{p:[-1.8,8.6,0]});F.add(0,gRBox(1.3,6.4,8.2,.6),'#1d2027',{p:[-1.5,3.4,0]});F.add(0,gCyl(.75,.75,9.4,10),'#17191f',{p:[-3.2,-1,0],r:[Math.PI/2,0,0]});for(const s of[-1,1])F.add(0,gRBox(2.4,1,.9,.3),'#3b404c',{p:[-2.3,-1,s*4.6]});};
function mat16(){const m=new T3.MeshStandardMaterial({color:'#a9cfe2',roughness:.20,metalness:0,transparent:true,depthWrite:false,side:T3.DoubleSide,fog:true});m.userData.u={uRi:{value:[0,1,2].map(()=>new T3.Vector3())},uSa:{value:Math.random()*40}};
  m.onBeforeCompile=function(sh){Object.assign(sh.uniforms,m.userData.u,{uRim:U3.uRim,uSky:gr22Uniforms().uGSky});sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSp=position;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vSp;uniform vec3 uRi[3];uniform float uSa;uniform vec3 uRim,uSky;float gA;
float h16(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float n16(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h16(i),h16(i+vec2(1.0,0.0)),f.x),mix(h16(i+vec2(0.0,1.0)),h16(i+vec2(1.0,1.0)),f.x),f.y);}
float kr16(vec2 q,float a,float s){q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;q.x+=.35*sin(q.y*.23+a*9.0);vec2 c=vec2(q.x*s,q.y*.15);float r=h16(floor(c)+uSa);return step(.86,r)*smoothstep(.13,.02,abs(fract(c.x)-.5))*sin(3.14159*fract(c.y));}`)
    .replace('#include <map_fragment>',`{vec2 p=vSp.zy;vec2 d=abs(p)-vec2(11.4,23.4)+4.4;float rr=length(max(d,0.0))+min(max(d.x,d.y),0.0)-4.4;if(rr>0.0)discard;
 float ka=smoothstep(-2.4,0.0,rr),kz=min(1.0,kr16(p,.5,1.5)+kr16(p+7.0,-.75,1.3)+.7*kr16(p+3.0,1.25,1.7)),sm=smoothstep(.46,.82,n16(p*vec2(.30,.11)+uSa)),dr=smoothstep(-9.0,-24.0,p.y+7.0*n16(p*.42+uSa))*(.45+.55*n16(p*1.3)),ri=0.0;
 for(int i=0;i<3;i++){if(uRi[i].z<.01)continue;vec2 q=p-uRi[i].xy;float l=length(q),a=atan(q.y,q.x)+float(i)*1.7,R=uRi[i].z*13.0,z=a*1.91+.55*n16(vec2(l*.45,float(i)*9.0+uSa)),st=abs(fract(z)-.5);float len=R*(.45+.75*h16(vec2(floor(z),float(i)+uSa)));
  ri=max(ri,smoothstep((.05+.02*l)/(.35+l*.32),.0,st)*smoothstep(len,len*.7,l));float rg=abs(fract(l*.36+.30*n16(vec2(a*2.2,uSa)))-.5);ri=max(ri,.75*smoothstep(.10,.02,rg)*step(.42,h16(vec2(floor(a*1.9+3.0),floor(l*.36)+uSa)))*smoothstep(R*.62,R*.2,l));ri=max(ri,smoothstep(1.5,.7,l));}
 vec3 c=diffuseColor.rgb*.55;c=mix(c,vec3(.80,.88,.93),max(kz*.8,sm*.35));c=mix(c,vec3(.17,.12,.075),dr);c=mix(c,vec3(.92,.97,1.0),ri);diffuseColor.rgb=c;gA=clamp(.13+.34*ka+.26*kz+.15*sm+.62*dr+.80*ri,0.0,.95);}`)
    .replace('#include <output_fragment>',`{vec3 gn=normalize(normal),gv=normalize(vViewPosition);float fr=pow(1.0-abs(dot(gn,gv)),2.6);vec3 rf=reflect(-gv,gn);float st=smoothstep(.36,.46,rf.x)*smoothstep(.70,.58,rf.x)+.55*smoothstep(.80,.84,rf.x)*smoothstep(.93,.89,rf.x);vec3 sp=reflectedLight.directSpecular+uSky*(.35+1.5*fr)+uRim*.10*fr+vec3(.75,.86,1.0)*st*.13;outgoingLight+=uSky*(.5+2.0*fr)*.35+uRim*.10*fr+vec3(.75,.86,1.0)*st*.22;diffuseColor.a=clamp(gA+.42*fr+.5*max(sp.r,max(sp.g,sp.b))*.6+.10*st,0.0,.96);}
#include <output_fragment>`);};m.customProgramCacheKey=()=>'glas16';return m;}
function glas16(m){if(m.userData.glas)return;const g=SH16.g||(SH16.g=flaeche16(SH16.w,SH16.h,12,6,.25)),p=new T3.Mesh(g,mat16()),b=new T3.Mesh(SH16.b||(SH16.b=flaeche16(9,2.25,10,1,.62,14.4)),SH16.mb||(SH16.mb=new T3.MeshBasicMaterial({transparent:true,depthWrite:false,side:T3.DoubleSide,color:'#a8b4c6',map:lblTex()})));p.frustumCulled=b.frustumCulled=false;p.renderOrder=5.4;b.renderOrder=5.5;m.add(p,b);m.userData.glas=p;}
{const _w=weapInst;weapInst=function(k){const m=_w.apply(this,arguments);if(k==='shield'&&m)glas16(m);return m;};}
function riss16(e,z,y,k){const L=e.ri16||(e.ri16=[]);if(L.length>2)L.shift();L.push([Math.max(-8,Math.min(8,z)),Math.max(-17,Math.min(18,y)),k]);}
function scherben16(v,vx){gzRun(v.z+2,()=>{for(let i=0;i<(G3.q==='niedrig'?12:26);i++)parts.push({x:v.x+rnd(-8,8),y:GROUND-v.y+rnd(-20,20),vx:(vx||0)+rnd(-3,3),vy:rnd(-4.6,.4),g:.24,life:ri(26,62),c:pick(['#e6f4fc','#bcdcec','#8fb6cc','#ffffff']),s:rnd(1.1,3.1)});});}
const _v16=T3?new T3.Vector3():null;
{const _d=damageEnemy;damageEnemy=function(e,dmg,head,dir,src,hx,hy){const s0=e&&e.type==='shield'?e.shield:0,r=_d.apply(this,arguments);if(s0>0&&!e.dead&&e.shield<s0)riss16(e,rnd(-6,6),hy===undefined?rnd(-8,12):(e.y-hy)-46,src==='gun'?.75:1);return r;};
 const _g=g3Enemy;g3Enemy=function(e){const r=_g.apply(this,arguments);if(!e||e.type!=='shield')return r;const o=g3E.map.get(e),it=o&&o.items.sh;if(!it||!it.userData.glas)return r;
   if(e.shBlk&&e.shBlk!==e.sb16){if(e.shBlk%4===1)riss16(e,rnd(-7,7),rnd(-12,14),.5);e.sb16=e.shBlk;}
   if(e.sh16>0&&!(e.shield>0)&&!e.dead&&!e.ab16){it.getWorldPosition(_v16);if(Math.abs(_v16.x-e.x)<60)scherben16(_v16,(e.kb||0)*.4);}e.sh16=e.shield;
   if(it.visible){const L=e.ri16||[],u=it.userData.glas.material.userData.u.uRi.value;for(let i=0;i<3;i++)L[i]?u[i].set(L[i][0],L[i][1],L[i][2]):u[i].set(0,0,0);const t=lblTex();if(SH16.mb.map!==t){SH16.mb.map=t;}}return r;};}
