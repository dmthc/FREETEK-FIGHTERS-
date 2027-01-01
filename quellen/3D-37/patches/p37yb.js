// ================= Vollbild automatisch: Browser erlauben es nur nach einer Berührung, also beim ersten Tippen oder Tastendruck =================
const VB40={aus:0,lauf:0,war:0,n:0};
function vollAuto40(e){if(VB40.aus||VB40.lauf||VB40.n>3||fsEl()||!fsCan()||e.type==='keydown'&&(e.key==='Escape'||/^F\d/.test(e.key)||e.ctrlKey||e.altKey||e.metaKey))return;const z=e.target;if(z&&z.closest&&z.closest('#mFull,#bFull')){VB40.aus=1;return;}
  VB40.lauf=1;setTimeout(()=>{const zu=()=>{VB40.lauf=0;VB40.n++;};try{if(fsEl()){VB40.lauf=0;return;}const d=document.documentElement,p=(d.requestFullscreen||d.webkitRequestFullscreen).call(d,{navigationUI:'hide'}),ok=()=>{VB40.lauf=0;VB40.n=0;try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});}catch(x){}};if(p&&p.then)p.then(ok,zu);else ok();}catch(x){zu();}},80);}
for(const k of['pointerup','keydown'])window.addEventListener(k,vollAuto40,{capture:true,passive:true});
// Wer das Vollbild selbst verlässt, bleibt draußen (bis zum nächsten Laden); nach einem App-Wechsel kommt es beim nächsten Tippen wieder
const vollWeg40=()=>{if(fsEl())VB40.war=1;else if(VB40.war){VB40.war=0;if(document.visibilityState==='visible')VB40.aus=1;}};
for(const k of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(k,vollWeg40);
