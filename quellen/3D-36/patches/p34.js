// ================= Stand 3D-34 · STARTBILD: DIE GESICHTER DER CREW IN DEN KNÖPFEN =================
// Auf dem Handy sind die Köpfe der 3D-Bühne klein. Jeder Helden-Knopf zeigt deshalb das Porträt (gleiche Großaufnahme wie in den Dialogen);
// Outfit und Sonnenbrille wechseln mit, weil port3() dabei neu aufgenommen wird.
{const st=document.createElement('style');st.id='st34';st.textContent=`
.m32h{position:relative;display:flex;align-items:center;justify-content:center;gap:.45em;padding:4px 8px 4px 5px;overflow:hidden}
.m32h canvas{flex:0 0 auto;width:min(clamp(46px,13.5vh,92px),6.2vw);height:auto;aspect-ratio:1;border-radius:9px;background:rgba(8,3,20,.6);box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.m32h span{min-width:0;overflow:hidden;text-overflow:ellipsis}
#bGd32{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.m32h[aria-pressed="true"] canvas{box-shadow:0 0 0 2px rgba(8,2,15,.55)}
@media (orientation:portrait),(max-width:700px){.m32h{flex-direction:column;gap:3px;padding:5px 5px 6px}.m32h canvas{width:min(100%,92px);height:auto;aspect-ratio:1}}
/* Hochkant: Rang und Speichern schmal an den rechten Rand, damit sie keine Köpfe auf der Bühne verdecken */
@media (orientation:portrait){.m32t{flex-direction:column;align-items:flex-end;gap:6px}.m32t #bLv32 b{display:none}.m32t #bLv32{width:64px;padding:6px 6px 7px;text-align:center}.m32t #bLv32 small{font-size:9px;line-height:1.25;white-space:normal}.m32t .xpbar{min-width:0}.m32t #bSv32{width:44px;height:44px}}
`;document.head.appendChild(st);}
const K34={t:0,n:0};
for(const b of document.querySelectorAll('.m32h')){const n=b.textContent;b.textContent='';const c=document.createElement('canvas');c.width=c.height=4;c.setAttribute('aria-hidden','true');b.appendChild(c);const s=document.createElement('span');s.textContent=n;b.appendChild(s);}
// ohne 3D-Grafik (WebGL aus) gibt es keine Porträts: dann keine leeren Kästchen zeigen
setTimeout(()=>{if(!G3.ok)for(const c of document.querySelectorAll('.m32h canvas'))c.hidden=true;},1500);
// höchstens ein Porträt je Durchgang aufnehmen, damit das Menü nicht ruckelt
function k34Face(){if(++K34.t%12)return;for(const b of document.querySelectorAll('.m32h')){const h=b.dataset.h,c=b.firstChild;if(!c||!c.getContext||c._p&&c._p===_port3[h])continue;const o=M32.figs[h];if(!o||!o.c32)continue;const p=port3(h);if(!p||p.width!==p.height)continue;
  if(c.width!==p.width)c.width=c.height=p.width;c.getContext('2d').drawImage(p,0,0);c._p=p;K34.n++;return;}}
{const f=m32Draw;m32Draw=function(){const r=f.apply(this,arguments);try{k34Face();}catch(e){if(!K34.er){K34.er=1;console.warn('Porträt-Knopf',e);}}return r;};}
