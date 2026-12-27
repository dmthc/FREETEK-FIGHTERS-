// ================= Stand 3D-36 · Zwischensequenzen, Teil 9: SCHWUNG IN HAAR UND STOFF =================
// Lose Strähnen, Wuschelkopf, Bart, offener Blazer, Shirtsaum, Kapuze und Bänder hinken der Bewegung hinterher: eine gedämpfte Feder je Körperteil,
// die Verschiebung rechnet die Grafikkarte im Punkt-Programm der Figuren (Gewicht je Punkt in s36: x Kopf, y Rocksaum/Hüfte, z Brust).
// Ohne dieses Attribut (übriges Spiel) ist das Gewicht 0, dort ändert sich nichts.
function s36Gew(n,wer,pt,pos,si,sw){const nv=pos.length/3,A=new Uint8Array(nv*4),H=pos.s36||[],da=new Uint8Array(nv),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
  const arm=v=>{let w=0;for(let c=0;c<4;c++){const b=si[v*4+c],m=b>=44?11:C32.MAIN[b];if(m>=9&&m<=14)w+=sw[v*4+c];}return Math.min(1,w);},setz=(v,k,w)=>{const q=Math.round(Math.max(0,Math.min(1,w))*255);if(q>A[v*4+k])A[v*4+k]=q;};
  for(const q of pt)for(const L of q.L)for(const v of L){if(da[v])continue;da[v]=1;const x=pos[v*3],y=pos[v*3+1],z=pos[v*3+2];if(H[v])setz(v,0,H[v]);
    if(n==='jessA'){if(q.n==='strandsF')setz(v,0,Math.pow(ss(74.4,67.6,y),1.2));if(/^(bun|strands|haar36)$/.test(q.n)&&x<-1.4&&Math.hypot(x+3.1,y-73.6,z)<2.4)setz(v,0,.20*ss(-1.4,-3.3,x));}
    else if(n==='dimitri'){if(q.n==='hair'||q.n==='strands')setz(v,0,.34*ss(82.4,86.2,y));}
    else if(n==='andi'){const a=Math.pow(1-arm(v),2);if(q.n==='blazer'||q.n==='flap')setz(v,1,ss(50,35,y)*a);if(q.n==='blazer'||q.n==='lapel')setz(v,1,.55*ss(2.5,8.5,x)*ss(64,47,y)*a);if(q.n==='shirt')setz(v,1,.26*ss(46,38,y)*a);}
    else if(n==='rm'){if(q.n==='k_hood_cord')setz(v,2,ss(66.2,60.4,y));if(q.n==='k_hood_hood')setz(v,2,.34*ss(71.5,65,y)*ss(.5,-3.5,x));if(q.n==='k_tee'||q.n==='k_tbk')setz(v,1,.36*ss(47,39.6,y)*Math.pow(1-arm(v),2));}}
  return A;}
{const _c=c32Mat;c32Mat=function(n,o){const m=_c.apply(this,arguments),V=()=>({value:new T3.Vector3()});Object.assign(m.userData.u,{uSwH:V(),uSwW:V(),uSwK:V(),uSwC:V(),uSwB:V(),uSwF:{value:new T3.Vector2()}});const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,R){ob.call(this,sh,R);const a='vZ=uZ[int(c32x.y+.5)];';if(sh.vertexShader.indexOf(a)<0)return;sh.vertexShader=sh.vertexShader.replace('attribute vec4 c32x;','attribute vec4 c32x;attribute vec4 s36;uniform vec3 uSwH,uSwW,uSwK,uSwC,uSwB;uniform vec2 uSwF;')
    .replace(a,a+`
if(s36.x+s36.y+s36.z>.002){vec3 k36=position-uSwK,h36=uSwH+cross(uSwW,k36),n36=normalize(k36+vec3(1e-4));
  h36-=n36*min(dot(n36,h36),0.0)*.75;vec3 d36=h36*s36.x+uSwB*s36.z;
  if(s36.y>0.0){vec3 m36=normalize(vec3(position.x+1e-4,0.0,position.z));d36+=s36.y*(uSwC-m36*min(dot(m36,uSwC),0.0)*.85+m36*sin(uSwF.x+position.z*.42+position.y*.31)*uSwF.y);}
  transformed+=d36;}`);};
  m.customProgramCacheKey=()=>ck.call(m)+'|s36';return m;};}
// f Eigenfrequenz (Hz), z Dämpfung, g Nachgeben gegenüber der Schwerkraft, m größter Weg, w größte Verdrehung, dr Fahrtwind, fl Flattern
const SW36={K:{jess:{f:2.1,z:.20,g:2.4,m:3.4,w:.55},marvin:{f:2.7,z:.22,g:1.1,m:2.0,w:.42},dimitri:{f:3.4,z:.26,g:.5,m:1.0,w:.25},kalle:{f:3.0,z:.26,g:1.2,m:1.5,w:.3}},
  S:{andi:{f:1.55,z:.24,g:4.5,m:4.2,dr:.021,fl:.75}},k0:{f:3,z:.3,g:.6,m:1,w:.25},s0:{f:2.3,z:.28,g:2,m:1.6,dr:.007,fl:.25},b0:{f:2.0,z:.18,g:3.2,m:2.6,dr:.006,fl:0}};
const _s36=T3?{p:new T3.Vector3(),v:new T3.Vector3(),a:new T3.Vector3(),e:new T3.Vector3(),q:new T3.Quaternion(),r:new T3.Quaternion(),g:new T3.Vector3(0,-1,0)}:null;
function feder36(Z,E,T,bone,qi,P,dreh,frisch){const _=_s36,dt=T-(Z.T===undefined?-9:Z.T);bone.getWorldPosition(_.p);bone.getWorldQuaternion(_.q);const Q=_.q.clone().multiply(qi);
  if(frisch||dt>.2||dt<0||(dt>0&&_.p.distanceTo(Z.p||_.p)>13+dt*650))Z.n=0;
  if(!Z.p){Z.p=new T3.Vector3();Z.v=new T3.Vector3();Z.x=new T3.Vector3();Z.xv=new T3.Vector3();Z.q=new T3.Quaternion();Z.w=new T3.Vector3();Z.o=new T3.Vector3();Z.ov=new T3.Vector3();Z.n=0;}
  // Ruhelage: Strähnen und Saum hängen nach unten, auch wenn Kopf oder Becken sich neigen; Fahrtwind drückt nach hinten
  const eq=_.e.copy(_.g).applyQuaternion(Q).multiplyScalar(-1).add(_.g).multiplyScalar(E.g);
  if(Z.n===0){Z.T=T;Z.p.copy(_.p);Z.q.copy(_.q);Z.v.set(0,0,0);Z.xv.set(0,0,0);Z.w.set(0,0,0);Z.o.set(0,0,0);Z.ov.set(0,0,0);Z.x.copy(eq);Z.n=1;}
  else if(dt>0){const v=_.v.subVectors(_.p,Z.p).divideScalar(dt);if(E.dr)eq.addScaledVector(v,-E.dr);
    const al=_.a.subVectors(v,Z.v).divideScalar(dt);if(Z.n<3){al.set(0,0,0);Z.x.copy(eq);}const l=al.length();if(l>2600)al.multiplyScalar(2600/l);
    const w=E.f*TAU,k=w*w,c=2*E.z*w,n=Math.max(1,Math.ceil(dt*100)),h=dt/n;for(let i=0;i<n;i++){for(const d of['x','y','z']){Z.xv[d]+=(-k*(Z.x[d]-eq[d])-c*Z.xv[d]-al[d])*h;Z.x[d]+=Z.xv[d]*h;}}
    const L=Z.x.length();if(L>E.m){Z.x.multiplyScalar(E.m/L);Z.xv.multiplyScalar(.8);}
    if(dreh){const r=_.r.copy(Z.q).invert().premultiply(_.q),s=(r.w<0?-2:2)/dt;let ox=r.x*s,oy=r.y*s,oz=r.z*s;const O=[ox,oy,oz],D=['x','y','z'];for(let i=0;i<3;i++){const a=Z.n<3?0:Math.max(-160,Math.min(160,(O[i]-Z.w[D[i]])/dt));Z.w[D[i]]=O[i];for(let j=0;j<n;j++){Z.ov[D[i]]+=(-k*Z.o[D[i]]-c*Z.ov[D[i]]-a)*h;Z.o[D[i]]+=Z.ov[D[i]]*h;}}const M=Z.o.length();if(M>E.w){Z.o.multiplyScalar(E.w/M);Z.ov.multiplyScalar(.8);}}
    Z.v.copy(v);Z.p.copy(_.p);Z.q.copy(_.q);Z.T=T;Z.n++;}
  Q.invert();P[0].value.copy(Z.x).applyQuaternion(Q);if(dreh)P[1].value.copy(Z.o).applyQuaternion(Q);}
function schwing36(a,frisch){const o=a.o,u=o&&o.mat&&o.mat.userData.u,G=o&&o.c32&&o.c32.G;if(!u||!u.uSwH||!G||!G.at.s36||!o.grp.visible)return;const T=S35.t,Z=a.sw36&&a.sw36.o===o?a.sw36:(a.sw36={o,k:{},s:{},b:{},qi:[0,1,2].map(i=>new T3.Quaternion().setFromRotationMatrix(new T3.Matrix4().extractRotation(G.inv[i])))}),h=a.h;
  if(!u.uSwK.value.y)u.uSwK.value.setFromMatrixPosition(G.M[2]).add(new T3.Vector3(1,4.5,0));
  feder36(Z.k,SW36.K[h]||SW36.k0,T,o.bones[2],Z.qi[2],[u.uSwH,u.uSwW],1,frisch);const S=SW36.S[h]||SW36.s0;feder36(Z.s,S,T,o.bones[0],Z.qi[0],[u.uSwC],0,frisch);feder36(Z.b,SW36.b0,T,o.bones[1],Z.qi[1],[u.uSwB],0,frisch);
  const v=Z.s.v?Math.min(1,Math.hypot(Z.s.v.x,Z.s.v.z)/170):0;u.uSwF.value.set(T*(9+v*9),S.fl*v);
  // Rucksack des Urbexers wippt mit
  const R=S35.P&&S35.P.rucksack;if(h==='urbex'&&R&&R.parent===o.bones[1]&&Z.b.x){if(R.userData.y0===undefined)R.userData.y0=R.position.y;R.position.y=R.userData.y0+Math.max(-1.6,Math.min(1.6,Z.b.x.y*.7));R.rotation.x=Math.max(-.12,Math.min(.12,Z.b.x.z*.05));}}
{const _f=Akt35.prototype.frame;Akt35.prototype.frame=function(dt){const n=!!this.fresh;_f.apply(this,arguments);if(this.vis&&this.o)try{schwing36(this,n);}catch(e){if(!this.swF){this.swF=1;console.warn('Schwung',e);}}};}
