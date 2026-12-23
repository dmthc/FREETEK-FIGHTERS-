// ================= Stand 3D-32 · Balance: MÜNZEN, PREISE, CREW-RUF (O2) =================
// Nachgerechnet mit einem einfachen Spiel-Automaten und mit den echten Zufallsfunktionen. Der Automat hat Polen, Frankreich,
// Deutschland und Italien mindestens einmal bis zum Ende gespielt; in Tschechien und den Niederlanden blieb er hängen (dort nur geschätzt):
//   vorher: rund 250 € (Polen) bis 550 € (Italien) je Land, das ganze Händler-Angebot je Geländebesuch kostet im Schnitt 171 € – Geld war egal.
//   jetzt:  gleich viele Münzen, aber kleinere (normaler Bulle im Schnitt 0,30 € statt 0,52 €), Preise verdoppelt, Bremse gegen endloses Sammeln.
//   Crew-Ruf: alle Punkte zählen 2,5-fach, sonst bräuchte Stufe 50 weit über 20 ganze Touren.
//   Vorglühen-Risiko passt: 1 Substanz 91 % grün, 2 mit Pause 62–70 %, 3 mit Pause 29–43 %, hastig deutlich schlechter – unverändert.
Object.assign(EUR30_W,{cop:[50,32,14,4,0],big:[42,32,18,7,1],elite:[10,30,34,20,6],veh:[0,20,40,30,10]});
for(const k in TR30_G)TR30_G[k].p*=2;for(const k in TQ32_P)TQ32_P[k]*=2;
// Bremse: ab 150 € (Polen) bis 275 € (Italien) je Land lässt nur noch jeder vierte Bulle Münzen fallen
const EUR32={lv:0};function eur32Cap(){return 15000+2500*(typeof lvl==='number'?lvl:0);}
{const f=eur30Kill;eur30Kill=function(e){if(EUR32.lv>eur32Cap()&&Math.random()<.75)return;return f.apply(this,arguments);};}
{const f=eur30Take;eur30Take=function(c){EUR32.lv+=c.v;return f.apply(this,arguments);};}
{const f=setupLevel;setupLevel=function(){const r=f.apply(this,arguments);EUR32.lv=0;return r;};}
// Crew-Ruf: Faktor 2,5 (Bruchteile werden aufgehoben, damit auch 1-Punkt-Kills genau zählen)
const XP32_F=2.5;{let rest=0;const f=xp26Add;xp26Add=function(n){rest+=(+n||0)*XP32_F;const k=Math.floor(rest+1e-9);rest-=k;return k>0?f.call(this,k):undefined;};}
// ---------- Bombenkrater: wer gegen die steile Wand läuft, bekommt den Hinweis zum Springen ----------
{let n=0;const f=terrMoveX;terrMoveX=function(){const ok=f.apply(this,arguments);if(ok){if(n>0)n--;}else if(P.onG&&++n>=36&&thr('krat32',2600)){n=0;popup('SPRING RAUS!',P.x,P.y-112,'#00e5ff',9);}return ok;};}
// ---------- Grafik-Automatik ohne Standbild ----------
// Der Schritt MITTEL → NIEDRIG nahm die Schatten aus allen Materialien und wechselte das Bildformat; dafür musste die Grafikkarte knapp 30 Programme
// in einem einzigen Bild neu übersetzen, mitten im Kampf. Jetzt bleiben Programme und Bildformat, die Automatik lässt nur Arbeit weg: keine
// Schattenberechnung (die Schattenkoordinate liegt außerhalb des Schattenbildes, das Nachschlagen entfällt), keine Tiefenunschärfe, weniger Bildpunkte.
// Wer NIEDRIG selbst im Menü wählt, bekommt weiter die ganz schlanke Fassung.
function sh32Hook(){const R=G3.R;if(!R||R._sh32)return;R._sh32=1;const sm=R.shadowMap,f=sm.render;
  sm.render=function(){if(!C32.sanft)return f.apply(this,arguments);const M=G3.moon&&G3.moon.shadow&&G3.moon.shadow.matrix;if(M){M.elements.fill(0);M.elements[12]=M.elements[13]=M.elements[14]=9;M.elements[15]=1;}};}
Object.defineProperty(Q3.niedrig,'hdr',{configurable:true,enumerable:true,get(){return C32.sanft?Q3.mittel.hdr:0;}});
{const f=figMat16,als=fn=>function(){if(!C32.sanft||G3.q!=='niedrig')return fn.apply(this,arguments);G3.q='mittel';try{return fn.apply(this,arguments);}finally{G3.q='niedrig';}};
  figMat16=function(){const m=f.apply(this,arguments);m.customProgramCacheKey=als(m.customProgramCacheKey);m.onBeforeCompile=als(m.onBeforeCompile);return m;};}
{const f=ppBuild;ppBuild=function(){const N=Q3.niedrig;if(!C32.sanft||G3.q!=='niedrig')return f.apply(this,arguments);/* Tiefenbild behalten, Unschärfe trotzdem aus */
  const d=N.dof;N.dof=1;try{return f.apply(this,arguments);}finally{N.dof=d;PP.useDof=false;}};}
{const f=g3SetQ;g3SetQ=function(q){if(!Q3[q]||q===G3.q)return f.apply(this,arguments);const auto=!!(AQ26.busy&&q==='niedrig'&&G3.ok&&G3.moon&&G3.moon.castShadow&&G3.R.shadowMap.enabled);
  C32.sanft=auto;if(auto)sh32Hook();const r=f.apply(this,arguments);if(auto){G3.R.shadowMap.enabled=true;G3.moon.castShadow=true;}return r;};}
// ---------- Länderkarte: Logo links frei (Lebensanzeige so lange aus), „LEVEL x / 6“ steht nicht mehr halb hinter dem Ländernamen ----------
{const st=document.createElement('style');st.textContent='#hud.k32 #hL{visibility:hidden}';document.head.appendChild(st);let an=false;
  const f=render;render=function(){const k=state==='PLAY'&&!!ev&&ev.type==='card';if(k!==an){an=k;const h=$('hud');if(h)h.classList.toggle('k32',k);}return f.apply(this,arguments);};
  const g=drawCardHUD;drawCardHUD=function(){if(!ev||ev.kind!=='intro')return g.apply(this,arguments);const t0=txt;txt=function(s,x,y){if(x===640&&y===320)arguments[2]=301;return t0.apply(this,arguments);};try{return g.apply(this,arguments);}finally{txt=t0;}};}
