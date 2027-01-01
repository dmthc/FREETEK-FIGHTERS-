// ================= Stand 3D-37 · Teil 21: FEINSCHLIFF (Euro-Münzen geprägt aus Metall, Nachbilder als Kantenglühen) =================
// Münzen: vorher zwei flache Zylinder, so groß wie ein Kopf. Jetzt geprägt (Randwulst, Perlkreis, €-Zeichen auf beiden Seiten), kleiner, mit
// Metall-Spiegelung. Regeln, Werte und Magnet unverändert.
const Z21={err:0};function fehl21(e,wo){if(Z21.err++<6)console.error('Feinschliff 3D-37 '+wo,e);}
function dreh21(P,n){const g=new T3.LatheGeometry(P.map(p=>new T3.Vector2(p[0],p[1])),n);g.rotateX(Math.PI/2);return g;}
function euro21(){const A=[];const bog=[];for(let i=0;i<=16;i++){const a=(48+264*i/16)*Math.PI/180;bog.push([.07+Math.cos(a)*.42,Math.sin(a)*.44]);}for(let i=16;i>=0;i--){const a=(48+264*i/16)*Math.PI/180;bog.push([.07+Math.cos(a)*.29,Math.sin(a)*.31]);}
  A.push(v35Ext(bog,.07,.012));for(const y of[-.085,.085])A.push(v35Ext([[-.50,y-.036],[.13,y-.036],[.16,y+.036],[-.50,y+.036]],.07,.010));return A;}
function muenz21(teil){const F=new FigGeo(),n=30;
  if(teil===0){F.add(0,dreh21([[.655,-.070],[.80,-.070],[.855,-.070],[.885,-.100],[.950,-.104],[.985,-.086],[1,-.055],[1,.055],[.985,.086],[.950,.104],[.885,.100],[.855,.070],[.80,.070],[.655,.070]],n),'#ffffff');
    for(let i=0;i<12;i++){const a=i/12*TAU;for(const s of[-1,1])F.add(0,gEll(.042,.042,.030,6,4),'#ffffff',{p:[Math.cos(a)*.752,Math.sin(a)*.752,s*.070]});}}
  else{F.add(0,dreh21([[.0005,-.082],[.30,-.082],[.60,-.082],[.640,-.066],[.658,-.030],[.658,.030],[.640,.066],[.60,.082],[.30,.082],[.0005,.082]],n),'#ffffff');
    for(const g of euro21()){F.add(0,g.clone(),'#fff6dc',{p:[0,0,.090]});F.add(0,g,'#fff6dc',{p:[0,0,-.090],r:[0,Math.PI,0]});}}
  return F.build();}
let _me21=null;function metall21(){if(_me21)return _me21;const m=new T3.MeshLambertMaterial({vertexColors:true,color:0xffffff});
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uRc1:U3.uRc1,uRc2:U3.uRc2,uRd1:U3.uRd1,uRd2:U3.uRd2,uKeyD:U3.uKeyD,uLdr:U3.uLdr,uRimG:U3.uRimG,uRcH:{value:new T3.Vector4(1,1,1,0)}});
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+F22GLSL).replace('#include <output_fragment>',`{vec3 nV=normalize(normal),vV=normalize(vViewPosition);float NdV=clamp(abs(dot(nV,vV)),0.0,1.0);vec3 nW=inverseTransformDirection(nV,viewMatrix),vW=inverseTransformDirection(vV,viewMatrix),gc=diffuseColor.rgb;
  outgoingLight=outgoingLight*.45+gc*(.14+.34*NdV)+env22(reflect(-vW,nW),.20)*mix(gc,vec3(1.0),pow(1.0-NdV,4.0)*.7)*2.2+vec3(1.0,.95,.82)*pow(max(dot(nW,normalize(uKeyD+vW)),0.0),70.0)*1.1;
  if(uLdr>.5)outgoingLight=film22(outgoingLight);}
#include <output_fragment>`);};
  m.customProgramCacheKey=()=>'metall21';return _me21=m;}
{const _em=eur30Mesh;eur30Mesh=function(){if(EUR30.im||!G3.scene)return;try{const mk=t=>{const im=new T3.InstancedMesh(muenz21(t),metall21(),160);im.instanceMatrix.setUsage(T3.DynamicDrawUsage);im.frustumCulled=false;im.count=0;im.castShadow=true;return im;};
    const A=mk(0),B=mk(1);for(let i=0;i<160;i++){A.setColorAt(i,_e30C.set('#d9a93a'));B.setColorAt(i,_e30C.set('#d9a93a'));}G3.scene.add(A);G3.scene.add(B);EUR30.im=A;EUR30.im2=B;Object.assign(EUR30_R,{10:4.1,20:4.5,50:4.9,100:5.3,200:5.7});
    Object.assign(EUR30_COL,{10:['#c98f2c','#c98f2c'],20:['#d6a138','#d6a138'],50:['#dfae42','#dfae42'],100:['#e2b045','#c4cad6'],200:['#c4cad6','#e2b045']});}
  catch(e){fehl21(e,'Münzen');return _em.apply(this,arguments);}};}
// Anzeige-Münze: Metallverlauf und Randwulst statt flacher Scheibe
{const _i=eur30Icon;eur30Icon=function(x,y,r,v){try{const c=ctx,gold=v!==200,ge=(r0,g)=>{const q=c.createLinearGradient(x-r0,y-r0,x+r0,y+r0);if(g){q.addColorStop(0,'#fff0b4');q.addColorStop(.42,'#e6b244');q.addColorStop(1,'#a06f1c');}else{q.addColorStop(0,'#ffffff');q.addColorStop(.42,'#c6ccd8');q.addColorStop(1,'#858c9c');}return q;};
    c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=ge(r,gold);c.fill();c.lineWidth=Math.max(1,r*.10);c.strokeStyle='rgba(70,44,6,.9)';c.stroke();c.beginPath();c.arc(x,y,r*.80,0,TAU);c.lineWidth=Math.max(.8,r*.07);c.strokeStyle='rgba(80,52,8,.42)';c.stroke();
    if(v===100||v===200){c.beginPath();c.arc(x,y,r*.66,0,TAU);c.fillStyle=ge(r*.66,!gold);c.fill();c.strokeStyle='rgba(80,52,8,.35)';c.stroke();}
    c.font='bold '+Math.round(r*1.15)+'px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillStyle='rgba(255,250,225,.75)';c.fillText('€',x+r*.05,y+r*.12);c.fillStyle='#4e340a';c.fillText('€',x,y+r*.06);c.restore();}catch(e){fehl21(e,'Symbol');return _i.apply(this,arguments);}};}
// (uWa = Warnung beim Anlauf: schmale rote Kante, die Figur behält ihre Farben; negativ = schmale helle Kante, solange der Held unverwundbar ist)
// ---------- Nachbilder: nur noch glühende Kanten hinter der Figur (vorher volle, helle Kopie über der Figur) ----------
{const _c=c32Mat;c32Mat=function(){const m=_c.apply(this,arguments),ob=m.onBeforeCompile,ck=m.customProgramCacheKey,G=m.userData.u.uGh={value:0},W=m.userData.u.uWa={value:0};
  m.onBeforeCompile=function(sh,R){ob.call(this,sh,R);const z='outgoingLight=mix(outgoingLight,uTint.rgb*max(dot(outgoingLight,vec3(.3,.55,.15)),.25)*1.6,uTint.a);';sh.uniforms.uGh=G;sh.uniforms.uWa=W;if(sh.fragmentShader.indexOf(z)<0||sh.fragmentShader.indexOf('NdV')<0)return;
    sh.fragmentShader='uniform float uGh;uniform float uWa;\n'+sh.fragmentShader.replace(z,z+'\n  if(uGh>.5)outgoingLight=uTint.rgb*(.035+1.25*pow(clamp(1.0-NdV,0.0,1.0),2.1));\n  if(uWa>.0)outgoingLight=outgoingLight*mix(vec3(1.0),vec3(1.08,.84,.84),uWa)+vec3(1.55,.05,.09)*uWa*pow(clamp(1.0-NdV,0.0,1.0),3.4);\n  if(uWa<.0)outgoingLight+=vec3(.52,.84,1.20)*(-uWa)*pow(clamp(1.0-NdV,0.0,1.0),3.8);');};
  m.customProgramCacheKey=()=>ck.call(m)+'|gh21';return m;};}
{const _g=g3Ghosts;g3Ghosts=function(){_g.apply(this,arguments);try{const o=g3E.map.get(P);for(const g of GHOST.list){const u=g.o.mat&&g.o.mat.userData.u;if(!u||!u.uGh)continue;u.uGh.value=1;if(!(g.life>0)||!o){g.l21=0;continue;}
    if(g.life>(g.l21||0))g.o.grp.position.z-=9;g.l21=g.life;
    const d=Math.hypot(g.o.grp.position.x-o.grp.position.x,g.o.grp.position.y-o.grp.position.y,(g.o.grp.position.z-o.grp.position.z)*.4);g.o.mat.opacity=g.life/14*(.34+.46*Math.min(1,d/30));}}catch(e){fehl21(e,'Nachbilder');}};}
