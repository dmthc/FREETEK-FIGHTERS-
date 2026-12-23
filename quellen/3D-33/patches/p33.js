// ================= Stand 3D-33 · GESICHTER NACH VORLAGE, SONNENBRILLE =================
// ---------- Sonnenbrille: Dimitri und Jess zeigen ihr Gesicht; Brille auf der Nase wählbar in der Garderobe (Einstellung bleibt auf dem Gerät) ----------
const BR32=Object.assign({},ls26('ff32Br',{})),BR32H={jess:'jess',jessA:'jess',jessC:'jess',dimitri:'dimitri'};
function br32Hide(n){const on=!!BR32[BR32H[n]];return q=>/^(lens[FB]|rim)_n$/.test(q)?!on:on&&/^(lens[FB]|rim)$/.test(q);}
function br32G(G,n){return G&&BR32H[n]?c32Var(G,BR32[BR32H[n]]?'|b':'|',br32Hide(n)):G;}
{const f=c32Dress;c32Dress=function(o,key,hide){const n=o.c32.n;if(!BR32H[n])return f.apply(this,arguments);const b=br32Hide(n);return f.call(this,o,key+(BR32[BR32H[n]]?'|b':'|'),q=>hide(q)||b(q));};}
function br32Set(h,v){BR32[h]=v?1:0;ss26('ff32Br',BR32);fit32Refresh(h);for(const k in GD32.figs)if(BR32H[k]===h){const o=GD32.figs[k];o._f32='';c32Dress(o,'',()=>false);}GD32.grin=90;gd32Btn();}
{const f=gd32Btn;gd32Btn=function(){const r=f.apply(this,arguments),v=document.querySelector('#gd32 .g32v');if(!v)return r;let b=v.querySelector('[data-k="br"]');if(!b){b=document.createElement('button');b.type='button';b.className='tb';b.dataset.k='br';b.addEventListener('click',()=>{br32Set(GD32.h,!BR32[GD32.h]);GD32.zT=1;GD32.idle=0;gd32Btn();});v.appendChild(b);}
  b.textContent=tr('SONNENBRILLE');b.hidden=!(GD32.h==='jess'||GD32.h==='dimitri');b.setAttribute('aria-pressed',String(!!BR32[GD32.h]));return r;};}

const K33_NEWS="NEUE GESICHTER FÜR DIE GANZE CREW: JESS, ANDI, DIMITRI, GEO UND DER SCHAKAL SIND NEU MODELLIERT, DAZU NEUE HAARE · DIMITRI UND JESS ZEIGEN IHR GESICHT, DIE SONNENBRILLE SETZT DU IN DER GARDEROBE AUF ODER AB";
{const f=howTexts;let d=false;howTexts=function(){if(!d&&typeof HOW!=='undefined'){f.apply(this,arguments);d=true;HOW.unshift(['NEU IN 3D-33',K33_NEWS]);}return f.apply(this,arguments);};}
{const T={
en:['NEW IN 3D-33','SUNGLASSES','NEW FACES FOR THE WHOLE CREW: JESS, ANDI, DIMITRI, GEO AND THE JACKAL HAVE BEEN REMODELLED, WITH NEW HAIR · DIMITRI AND JESS NOW SHOW THEIR FACES, PUT THE SUNGLASSES ON OR OFF IN THE WARDROBE'],
pl:['NOWE W 3D-33','OKULARY','NOWE TWARZE CAŁEJ EKIPY: JESS, ANDI, DIMITRI, GEO I SZAKAL WYMODELOWANI OD NOWA, DO TEGO NOWE WŁOSY · DIMITRI I JESS POKAZUJĄ TWARZE, OKULARY ZAKŁADASZ LUB ZDEJMUJESZ W GARDEROBIE'],
fr:['NOUVEAU EN 3D-33','LUNETTES DE SOLEIL','NOUVEAUX VISAGES POUR TOUT LE CREW : JESS, ANDI, DIMITRI, GEO ET LE CHACAL REMODELÉS, AVEC DE NOUVEAUX CHEVEUX · DIMITRI ET JESS MONTRENT LEUR VISAGE, LES LUNETTES SE METTENT OU S’ENLÈVENT DANS LA GARDE-ROBE'],
cs:['NOVÉ V 3D-33','BRÝLE','NOVÉ OBLIČEJE PRO CELOU PARTU: JESS, ANDI, DIMITRI, GEO A ŠAKAL VYMODELOVANÍ ZNOVU, K TOMU NOVÉ VLASY · DIMITRI A JESS UKAZUJÍ TVÁŘ, BRÝLE SI NASADÍŠ NEBO SUNDÁŠ V ŠATNÍKU'],
nl:['NIEUW IN 3D-33','ZONNEBRIL','NIEUWE GEZICHTEN VOOR DE HELE CREW: JESS, ANDI, DIMITRI, GEO EN DE JAKHALS OPNIEUW GEMODELLEERD, MET NIEUW HAAR · DIMITRI EN JESS LATEN HUN GEZICHT ZIEN, DE ZONNEBRIL ZET JE OP OF AF IN DE GARDEROBE'],
it:['NOVITÀ IN 3D-33','OCCHIALI DA SOLE','NUOVI VOLTI PER TUTTA LA CREW: JESS, ANDI, DIMITRI, GEO E LO SCIACALLO RIMODELLATI, CON NUOVI CAPELLI · DIMITRI E JESS MOSTRANO IL VISO, GLI OCCHIALI SI METTONO O SI TOLGONO NEL GUARDAROBA']};
 for(const l in T)if(I18N[l])Object.assign(I18N[l],{'NEU IN 3D-33':T[l][0],SONNENBRILLE:T[l][1],[K33_NEWS]:T[l][2]});_trC={};_trT=null;}
