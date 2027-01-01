// ================= Stand 3D-37 · Teil F: VOLLE HANDYBREITE UND LEBENDIGE KAMERA =================
// Auf breiten Schirmen (Handy quer) füllt die Spielwelt die ganze Breite, oben und unten wird wie im Kino etwas beschnitten.
// Die Anzeige (Punkte, Balken, Texte) bleibt im sicheren mittleren Bereich in Originalgröße; Schrift an Figuren wandert mit der Welt mit.
const V37={k:1,map:false,hud:false,U:null,dx:0,eye:.52,px:null,vx:0,roll:0};
function voll37(){const t=ev&&ev.type;return state==='PLAY'&&G3.on&&G3.ok&&(!ev||t==='rigsturm'||t==='teksite'||t==='card'||t==='down'||t==='tekin');}
{const P0=CanvasRenderingContext2D.prototype,di=P0.drawImage,fr=P0.fillRect,cr=P0.clearRect;
  ctx.drawImage=function(img,a,b,c,d,e,f,g,h){const n=arguments.length;if(V37.hud){const x=n>5?e:a,w=n>5?g:n>3?c:img.width;if(img===wb||(x<=0&&x+w>=1280)){const M=this.getTransform();this.setTransform(V37.U.multiply(M));if(n>5)di.call(this,img,a,b,c,d,e,f,g,h);else if(n>3)di.call(this,img,a,b,c,d);else di.call(this,img,a,b);this.setTransform(M);return;}}
    if(n>5)di.call(this,img,a,b,c,d,e,f,g,h);else if(n>3)di.call(this,img,a,b,c,d);else di.call(this,img,a,b);};
  const breit=f=>function(x,y,w,h){if(V37.hud&&x<=0&&x+w>=1280){const v=y<=0&&y+h>=720;f.call(this,-1280,v?-720:y,3840,v?2160:h);}else f.call(this,x,y,w,h);};ctx.fillRect=breit(fr);ctx.clearRect=breit(cr);}
// Zeichnen mit Weltbezug: ohne die Verkleinerung der Anzeige
const welt37=f=>function(){if(!V37.hud)return f.apply(this,arguments);const m=ctx.getTransform(),mp=V37.map;ctx.setTransform(V37.U.multiply(m));V37.hud=V37.map=false;try{return f.apply(this,arguments);}finally{V37.hud=true;V37.map=mp;ctx.setTransform(m);}};
drawPopups=welt37(drawPopups);drawFleeBubbles=welt37(drawFleeBubbles);
{const _t=txt,w=welt37(_t);txt=function(s){return(V37.hud&&s==='▼ RIG BEFREIEN'?w:_t).apply(this,arguments);};}
{const an=r=>{if(V37.map&&r){r.x=640+(r.x-640)*V37.k;r.y=360+(r.y-360)*V37.k;}return r;};const _k=kcProj;kcProj=function(){return an(_k.apply(this,arguments));};const _g=g3Proj;g3Proj=function(){return an(_g.apply(this,arguments));};
  const _w=tw32Ground;tw32Ground=function(X,Y){return V37.map?_w.call(this,640+(X-640)/V37.k,360+(Y-360)/V37.k):_w.apply(this,arguments);};}
// Tippen: Punkte zählen in der Anzeige (ungestreckte Bühne), beim Zielen mit der Maus in der gestreckten Welt
{const g=cv.getBoundingClientRect;cv.getBoundingClientRect=function(){return V37.map?$('stage').getBoundingClientRect():g.call(cv);};
  const _t=toBuf;toBuf=function(){const p=_t.apply(this,arguments);if(V37.map&&!ev){p.x=W/2+(p.x-W/2)/V37.k;p.y=H/2+(p.y-H/2)/V37.k;}return p;};}
{const _r=render;render=function(){const on=voll37()&&!s35Is(ev);if(on)s35Fit(true);const k=on&&F35.k>1.002?F35.k:1;V37.k=k;V37.map=k>1;if(!V37.map)return _r.apply(this,arguments);
  const B=ctx.getTransform();ctx.save();ctx.translate(640,360);ctx.scale(1/k,1/k);ctx.translate(-640,-360);V37.U=B.multiply(ctx.getTransform().inverse());V37.hud=true;try{return _r.apply(this,arguments);}finally{V37.hud=false;ctx.restore();}};}
// ---------- Kamera: schaut in Laufrichtung voraus, hebt sich beim Springen, atmet leicht ----------
{const _d=drawSide3D;drawSide3D=function(){const a=G3.camDX,b=G3.eyeRel,t=ev&&ev.type,akt=state==='PLAY'&&(!ev||t==='card')&&!(KCF.k>.02);if(akt){
    if(V37.px===null||Math.abs(P.x-V37.px)>40)V37.px=P.x;const v=clamp(P.x-V37.px,-9,9);V37.px=P.x;V37.vx+=(v-V37.vx)*.08;
    const hoch=clamp((GROUND-P.y)/120,0,1.4),zx=clamp(V37.vx*13,-62,62)+(P.face||1)*14,zy=.50+hoch*.13;V37.dx+=(zx-V37.dx)*.045;V37.eye+=(zy-V37.eye)*(zy>V37.eye?.10:.05);const q=G3.t;
    G3.camDX=V37.dx+Math.sin(q*.53)*3.2+Math.sin(q*.91+2)*1.8;G3.eyeRel=V37.eye+Math.sin(q*.41+1)*.004+Math.sin(q*.77)*.003;}
  try{return _d.apply(this,arguments);}finally{G3.camDX=a;G3.eyeRel=b;}};}
{const _s=setupLevel;setupLevel=function(){V37.px=null;V37.vx=V37.dx=0;return _s.apply(this,arguments);};}
