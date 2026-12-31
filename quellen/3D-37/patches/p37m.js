// ================= Stand 3D-37 · Teil 13: FEINE HELDEN IM GANZEN SPIEL =================
// Die feine Fassung der Figuren (jeder Finger einzeln beweglich, gerundete Stoffkanten, echte Haarsträhnen, Hände im Hautton des Gesichts) gab es bisher nur in den
// Story-Szenen. Jetzt tragen sie auch Kampf, Kill-Kamera, Siegerbild, Startbühne, Garderobe und Minispiele. Der Umbau (einmal je Outfit) läuft nacheinander nebenher auf dem Startbild, nie mitten im Kampf.
const FE13={q:[],n:0,r35:0};
function fein13(o,h){const c=o&&o.c32;if(!c||c.rigid||c.fix||c.G.f36||!F36.on)return;const g=c.G;f36Fein(o,h);if(!c.G.f36)return;o.fe13={g,h};o.ton36=0;f36Ton(o,h);}
function feinAn13(o,h){const c=o&&o.c32;if(!c||c.rigid||c.fix||c.G.f36||o.fw13||!F36.on||!F36.J[c.G.n]||G3.q==='niedrig'||G3.q==='test')return;if(state!=='MENU'||F36.C[c.G.n+(c.G.vk||'')+'@'])return fein13(o,h);o.fw13=1;FE13.q.push([o,h]);}
{const _cn=c32New;c32New=function(n,D,k,opt){const o=_cn.apply(this,arguments),h=o&&k&&opt&&opt.face&&!opt.lod&&!opt.rigid?fit32Hero(k):null;if(h)try{feinAn13(o,h);}catch(e){console.warn('Feine Figur',e);}return o;};}
{const _r=render;render=function(){if(FE13.q.length&&state==='MENU'&&++FE13.n%16===0){const[o,h]=FE13.q.shift();o.fw13=0;try{fein13(o,h);}catch(e){console.warn('Feine Figur',e);}}return _r.apply(this,arguments);};}
// Outfit-Wechsel: erst die einfache Fassung umziehen, dann dafür die feine bauen (oder aus dem Vorrat nehmen)
{const _d=c32Dress;c32Dress=function(o){const c=o&&o.c32,E=o&&o.fe13;if(!E)return _d.apply(this,arguments);const F=c.G,geo=o.mesh.geometry;c.G=E.g;_d.apply(this,arguments);if(c.G===E.g){c.G=F;o.mesh.geometry=geo;return;}E.g=c.G;const V=f36Bau(E.g,E.h);if(V){c.G=V;o.mesh.geometry=c32Geo(V,c.lod);}};}
{const _f=c32Fit;c32Fit=function(o){const r=_f.apply(this,arguments);if(o&&o.fe13){o.ton36=0;f36Ton(o,o.fe13.h);}return r;};}
// Hände außerhalb der neuen Bewegungen (Startbühne, Garderobe, alte Haltungen): gleicher Griff, aber mit einzelnen Fingern
{const _p=r35Pose;r35Pose=function(){FE13.r35++;try{return _p.apply(this,arguments);}finally{FE13.r35--;}};}
{const _h=c32Hands;c32Hands=function(o){_h.apply(this,arguments);if(FE13.r35||!o.fe13||!o.c32.G.f36)return;const a=GRF37.an;GRF37.an=1;try{r35Hand(o,1,o.c32.gF);r35Hand(o,-1,o.c32.gB);}finally{GRF37.an=a;}};}
