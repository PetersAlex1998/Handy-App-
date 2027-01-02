'use strict';
const $=id=>document.getElementById(id);
/* ---------- Icons ---------- */
const P={
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.2 1.2L6.5 5M3.5 12l1.2 1.2L6.5 11M3.5 18l1.2 1.2L6.5 17"/>',
cal:'<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 3v3M16 3v3"/>',
repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 014-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 01-4 4H4"/>',
more:'<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
bell:'<path d="M6 16v-5a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
cam:'<path d="M4 8h3.2l1.6-2.5h6.4L16.8 8H20a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9.5A1.5 1.5 0 0 1 4 8z"/><circle cx="12" cy="13.3" r="3.7"/>',
chevL:'<path d="M15 5l-7 7 7 7"/>',
chevR:'<path d="M9 5l7 7-7 7"/>',
flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 01-10 0c0-2 1-3.2 2-4.2.3 1.5 1 2.2 2 2.2 0-3-1-5 1-8z"/>',
cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2.5l2 11h11l2-8H6.5"/>',
note:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
down:'<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>',
up:'<path d="M12 16V4M7 8l5-5 5 5M4 20h16"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
abc:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 17l4-10 4 10M9.4 13.5h5.2"/>',
grid:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
line:'<path d="M6 4v16M11 6h9M11 12h9M11 18h9"/><circle cx="6" cy="6" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="6" cy="18" r="1.6"/>',
game:'<path d="M7.5 7h9a5 5 0 014.9 4l.9 4.6a2.6 2.6 0 01-4.6 2L16 15H8l-1.7 2.6a2.6 2.6 0 01-4.6-2L2.6 11a5 5 0 014.9-4z"/><path d="M8.5 9.5v3M7 11h3M15 11h.01M17.5 11h.01"/>',
dumb:'<path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
edit:'<path d="M4 20l1-4.5L16 4.5a2 2 0 013 0l.5.5a2 2 0 010 3L8.5 19z"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
drop:'<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',
cola:'<path d="M6 8h12M7 8l1 13h8l1-13M12 8l1.5-5.5H16"/>',
candy:'<circle cx="12" cy="12" r="4"/><path d="M8.4 10L4 7.5v9L8.4 14M15.6 10L20 7.5v9L15.6 14"/>',
play:'<path d="M8 5l11 7-11 7z"/>',
sliders:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
plate:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',
home:'<path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z"/>',
folder:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
chart:'<path d="M5 20v-7M12 20V5M19 20v-11"/>',
moon:'<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
book:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h11"/>',
coin:'<circle cx="12" cy="12" r="8.5"/><path d="M14.7 9.5a3.7 3.7 0 100 5"/>',
gift:'<rect x="4.5" y="11" width="15" height="9" rx="1.5"/><path d="M3.5 7.5h17V11h-17zM12 7.5V20M12 7.5C11 4 7.500 3 7 5.200 6.700 7 9 7.500 12 7.500zM12 7.500c1-3.500 4.500-4.500 5-2.300.3 1.800-2 2.300-5 2.300z"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>'
};
function ic(n,s=22,w=1.8){return `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`}


/* ---------- Daten ---------- */
const K={s:'alltag.shop.v1',x:'alltag.recipes.v1',m:'alltag.meals.v1',c:'alltag.settings.v1',nu:'alltag.nudge.v1',bk:'alltag.books.v1',b:'alltag.backup.v1'};
// Aufgaben, Gewohnheiten, Notizen, Projekte, Rückblicke und Rituale sind ausgeblendet.
// Ihre Daten bleiben unverändert im Speicher und werden in jeder Sicherung mitgenommen.
const LEGACY={tasks:'alltag.tasks.v1',habits:'alltag.habits.v1',notes:'alltag.notes.v1',reviews:'alltag.reviews.v1',projects:'alltag.projects.v1',rituals:'alltag.rituals.v1'};
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
// Speichern: schlägt es fehl (Speicher voll), merkt sich die App das und warnt, statt still zu verlieren
let storeFail=false;const failedKeys=new Set();

/* Fotos und Cover liegen im großen Browser-Speicher (IndexedDB), nur ein Platzhalter bleibt im kleinen Speicher.
   Erst wenn ein Bild sicher in der Datenbank liegt, wird es aus dem kleinen Speicher entfernt. */
const imgDB=(()=>{
  let db=null;
  const open=()=>new Promise(res=>{
    try{
      if(!window.indexedDB)return res(false);
      const rq=indexedDB.open('alltag-images',1);
      rq.onupgradeneeded=()=>rq.result.createObjectStore('img');
      rq.onsuccess=()=>{db=rq.result;res(true)};
      rq.onerror=()=>res(false);rq.onblocked=()=>res(false);
    }catch(e){res(false)}
  });
  const tx=(mode,fn)=>new Promise(res=>{
    try{const t=db.transaction('img',mode),r=fn(t.objectStore('img'));t.oncomplete=()=>res(r&&r.result!==undefined?r.result:true);t.onerror=t.onabort=()=>res(null)}catch(e){res(null)}
  });
  return{open,
    get:k=>tx('readonly',s=>s.get(k)).then(v=>v===true?null:v),
    set:(k,v)=>tx('readwrite',s=>s.put(v,k)).then(r=>r!==null),
    del:k=>tx('readwrite',s=>s.delete(k)),
    keys:()=>tx('readonly',s=>s.getAllKeys()).then(r=>Array.isArray(r)?r:[])};
})();
let imagesReady=false,idbAvail=false,imgTimer=null;
const imgConf=new Map(),pendKeys=new Set();
function stripItems(a,prefix,field){
  return a.map(it=>{
    const k=prefix+it.id,v=it[field];
    if(pendKeys.has(k))return Object.assign({},it,{[field]:'idb'});
    if(v&&v.length>20&&imgConf.get(k)===v)return Object.assign({},it,{[field]:'idb'});
    return it;
  });
}
function syncImages(){clearTimeout(imgTimer);imgTimer=setTimeout(doSyncImages,60)}
async function doSyncImages(){
  if(!imagesReady||!idbAvail)return;
  const want=new Map();
  recipes.forEach(r=>{if(r.img&&r.img.startsWith('data:'))want.set('r:'+r.id,r.img)});
  books.forEach(b=>{if(b.cover&&b.cover.startsWith('data:'))want.set('b:'+b.id,b.cover)});
  let changed=false;
  for(const [k,v] of want){if(imgConf.get(k)!==v&&await imgDB.set(k,v)){imgConf.set(k,v);changed=true}}
  for(const k of await imgDB.keys()){if(!want.has(k)&&!pendKeys.has(k)&&!String(k).startsWith('f:')){await imgDB.del(k);imgConf.delete(k)}}
  if(changed){put(K.x,recipes);put(K.bk,books)}      // jetzt ohne die großen Bilder
}
const put=(k,v)=>{
  let out=v;
  if(k===K.x)out=stripItems(v,'r:','img');else if(k===K.bk)out=stripItems(v,'b:','cover');
  let ok=false;
  try{localStorage.setItem(k,JSON.stringify(out));failedKeys.delete(k);ok=true}catch(e){failedKeys.add(k)}
  storeFail=failedKeys.size>0;
  if(k===K.x||k===K.bk)syncImages();
  return ok;
};
const usedChars=()=>{let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);n+=k.length+(localStorage.getItem(k)||'').length}}catch(e){}return n};
const usedMB=()=>usedChars()*2/1048576;
const day=(v,def)=>Number.isInteger(v)&&v>=0&&v<=6?v:def;
const persN=v=>{v=parseInt(v,10);return Number.isFinite(v)?Math.max(1,Math.min(20,v)):2};
const cleanCats=o=>{const r={};if(o&&typeof o==='object')Object.keys(o).slice(0,400).forEach(k=>{if(k.length<80&&/^[A-Z]$/.test(String(o[k])))r[k]=o[k]});return r};
// Von Hand ergänzte Nährwerte pro Zutat: [kcal, Eiweiß, Kohlenhydrate, Fett je 100 g, Gramm je Stück]
const cleanNut=o=>{const r={};if(o&&typeof o==='object')Object.keys(o).slice(0,400).forEach(k=>{const v=o[k];if(k.length<100&&Array.isArray(v)&&v.length===5&&v.every(x=>typeof x==='number'&&isFinite(x)&&x>=0))r[k]=v});return r};
const cleanOrd=o=>typeof o==='string'&&/^[A-Z]{1,20}$/.test(o)&&new Set(o).size===o.length?o:'';
const cleanOft=o=>{const r={};if(o&&typeof o==='object')Object.keys(o).slice(0,200).forEach(k=>{const v=o[k];if(k.length<80&&Array.isArray(v)&&typeof v[0]==='string'&&v[0].length<80&&Number.isInteger(v[1])&&v[1]>0)r[k]=[v[0],Math.min(9999,v[1])]});return r};
const cleanSettings=o=>{const r=cleanBase(o),d=cleanOrd(o&&o.ord),f=cleanOft(o&&o.oft);if(d)r.ord=d;if(Object.keys(f).length)r.oft=f;const a=cleanOff(o&&o.off);if(a.length)r.off=a;return r};
// Auszeiten, in denen der gemeinsame Essensplan pausiert
function cleanOff(l){const D=/^\d{4}-\d\d-\d\d$/;return Array.isArray(l)?l.filter(x=>x&&D.test(x.f)&&D.test(x.t)&&x.t>=x.f).slice(-40).map(x=>({id:String(x.id),f:x.f,t:x.t,n:String(x.n||'Auszeit').slice(0,20)})):[]}
const cleanBase=o=>({planDay:day(o&&o.planDay,6),shopDay:day(o&&o.shopDay,0),persons:persN(o&&o.persons),sortB:['az','rating','count'].includes(o&&o.sortB)?o.sortB:'az',sortR:['az','rating','new'].includes(o&&o.sortR)?o.sortR:'az',cats:cleanCats(o&&o.cats),nut:cleanNut(o&&o.nut)});
let shop=load(K.s,[]),recipes=load(K.x,[]),meals=load(K.m,[]),books=load(K.bk,[]);
// Ältere Rezepte mit Buchname bekommen ein Kochbuch-Modul
recipes.forEach(r=>{if(r.book&&!r.bid){let b=books.find(x=>x.name===r.book);if(!b){b={id:Date.now()+books.length,name:r.book,cover:''};books.push(b)}r.bid=b.id}delete r.book});
let settings=cleanSettings(load(K.c,{}));
let nstate=Object.assign({date:'',hide:{},snooze:{}},load(K.nu,{}));
const sy=()=>{try{Sync.touch()}catch(e){}};
const saveS=()=>{put(K.s,shop);sy()},saveX=()=>{put(K.x,recipes);sy()},saveM=()=>{put(K.m,meals);sy()},saveC=()=>{put(K.c,settings);sy()},saveNu=()=>put(K.nu,nstate),saveB=()=>{put(K.bk,books);sy()};
const saveAll=()=>{saveS();saveX();saveM();saveC();saveB()};
saveX();saveB();
const lastBackup=()=>{try{return +localStorage.getItem(K.b)||0}catch(e){return 0}};
const markBackup=()=>{try{localStorage.setItem(K.b,String(Date.now()))}catch(e){}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

/* ---------- Hilfen ---------- */
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const today=()=>iso(new Date());
function addDays(d,n){const x=new Date(d+'T00:00');x.setDate(x.getDate()+n);return iso(x)}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dowIdx=d=>(new Date(d+'T00:00').getDay()+6)%7;   // 0 = Montag
const WDSHORT=['Mo','Di','Mi','Do','Fr','Sa','So'];

/* ---------- Rückgängig ---------- */
let undoSnap=null,undoFn=null,toastTimer=null;
const snap=()=>JSON.stringify({shop,recipes,meals,settings,books});
function toast(msg,info){
  undoFn=null;undoSnap=info?null:(snap.last||null);$('tundo').hidden=!!info;
  $('tmsg').textContent=msg;$('toast').hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').hidden=true},6000);
}
// Rückgängig für persönliche Einträge: läuft über eine eigene Funktion statt über den gemeinsamen Schnappschuss
function toastUndo(msg,fn){toast(msg,true);undoFn=fn;$('tundo').hidden=false}
function destructive(msg,fn){snap.last=snap();fn();render();toast(msg)}
$('tundo').addEventListener('click',()=>{
  if(undoFn){const f=undoFn;undoFn=null;$('toast').hidden=true;f();render();return}
  if(!undoSnap)return;
  const o=JSON.parse(undoSnap);shop=o.shop||[];recipes=o.recipes||[];meals=o.meals||[];books=o.books||[];settings=cleanSettings(o.settings);saveAll();
  undoSnap=null;$('toast').hidden=true;render();
});

/* ---------- Sicherung ---------- */
let pendingImport=null,backupMsg='',backupText='';
function legacyData(){const o={};Object.entries(LEGACY).forEach(([k,key])=>{const v=load(key,null);if(v!==null)o[k]=v});return o}
const hasLegacy=()=>Object.keys(legacyData()).length>0;
function backupDue(){const n=shop.length+recipes.length+meals.length,l=lastBackup();return n>=5&&(!l||Date.now()-l>14*864e5)}
function backupJSON(){return JSON.stringify({app:'alltag',version:3,exported:new Date().toISOString(),data:{shop,recipes,meals,books,settings,legacy:legacyData(),fit:Fit.exportData()}},null,1)}
function downloadBackup(){
  if(!imagesReady){toast('Die Bilder werden noch geladen. Versuche es gleich noch einmal.',true);return}
  const json=backupJSON();
  try{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));
    a.download='alltag-sicherung-'+today()+'.json';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    markBackup();backupMsg='Sicherung erstellt. Die Datei liegt in deinen Downloads.';
  }catch(e){backupMsg='Das Herunterladen hat nicht geklappt. Nutze „Als Text kopieren“.'}
  render();
}
function copyBackup(){
  if(!imagesReady){toast('Die Bilder werden noch geladen. Versuche es gleich noch einmal.',true);return}
  const json=backupJSON();
  const fallback=()=>{backupText=json;backupMsg='Kopieren war nicht möglich. Markiere den Text unten und kopiere ihn von Hand.';render()};
  try{navigator.clipboard.writeText(json).then(()=>{markBackup();backupText='';backupMsg='Sicherung in die Zwischenablage kopiert. Füge sie z. B. in eine Notiz oder Mail ein.';render()}).catch(fallback)}catch(e){fallback()}
}
function readBackup(text){
  try{
    const o=JSON.parse(text),d=o&&o.data?o.data:o;
    if(!d||!Array.isArray(d.shop))throw 0;
    const legacy=Object.assign({},d.legacy&&typeof d.legacy==='object'?d.legacy:{});
    Object.keys(LEGACY).forEach(k=>{if(Array.isArray(d[k])&&!(k in legacy))legacy[k]=d[k]});   // ältere Sicherungen
    pendingImport={d:{shop:d.shop,recipes:Array.isArray(d.recipes)?d.recipes:[],meals:Array.isArray(d.meals)?d.meals:[],books:Array.isArray(d.books)?d.books:[],settings:d.settings&&typeof d.settings==='object'?d.settings:null,legacy,fit:d.fit&&typeof d.fit==='object'?d.fit:null},exported:o.exported||''};backupMsg='';
  }catch(e){pendingImport=null;backupMsg='Diese Datei ist keine gültige Sicherung.'}
  render();
}
$('rfile').addEventListener('change',e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=()=>readRecipeFile(String(r.result));r.onerror=()=>{backupMsg='Die Datei konnte nicht gelesen werden.';render()};r.readAsText(f);e.target.value='';
});
$('bfile').addEventListener('change',e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=()=>readBackup(String(r.result));r.onerror=()=>{backupMsg='Die Datei konnte nicht gelesen werden.';render()};r.readAsText(f);e.target.value='';
});
function applyImport(){
  if(!pendingImport)return;
  const d=pendingImport.d;pendingImport=null;snap.last=snap();
  shop=d.shop;recipes=d.recipes;meals=d.meals;books=d.books;recipes.forEach(r=>{if(r.book&&!r.bid){let b=books.find(x=>x.name===r.book);if(!b){b={id:Date.now()+books.length,name:r.book,cover:''};books.push(b)}r.bid=b.id}delete r.book});if(d.settings)settings=cleanSettings(d.settings);
  Object.entries(d.legacy).forEach(([k,v])=>{if(LEGACY[k])put(LEGACY[k],v)});
  const fn=Fit.importData(d.fit);saveAll();backupMsg='Sicherung eingespielt.'+(fn===-1?' Die Fitnessdaten darin gehören zu einem anderen Konto und wurden ausgelassen.':fn>0?' Fehlende Fitnessdaten wurden ergänzt.':'');render();toast('Daten ersetzt');
}

/* ---------- Rezepte aus Datei hinzufügen (ergänzt, ersetzt nichts) ---------- */
let recImport=null;
const normName=t=>String(t||'').toLowerCase().replace(/[^a-z0-9äöüß]/g,'');
function readRecipeFile(text){
  try{
    const o=JSON.parse(text);
    const rs=Array.isArray(o)?o:o&&o.recipes;
    if(!Array.isArray(rs)||!rs.length)throw 0;
    const clean=rs.map(r=>({
      name:String(r.name||'').trim(),portions:Math.max(1,Math.min(50,Math.round(+r.portions)||2)),
      note:String(r.note||''),cuisine:String(r.cuisine||''),course:String(r.course||''),book:String(r.book||'').trim(),page:String(r.page||''),
      ings:(Array.isArray(r.ings)?r.ings:[]).map(i=>({name:String(i.name||'').trim(),q:typeof i.q==='number'&&isFinite(i.q)?i.q:null,u:UNITS.includes(i.u)?i.u:'',p:i.p===true})).filter(i=>i.name)
    })).filter(r=>r.name);
    if(!clean.length)throw 0;
    const names=[...new Set(clean.map(r=>r.book).filter(Boolean))];
    recImport={recipes:clean,bookName:names[0]||'',target:''};
    const m=books.find(b=>normName(b.name)===normName(recImport.bookName));
    recImport.target=m?String(m.id):(recImport.bookName?'new':'');
    backupMsg='';
  }catch(e){recImport=null;backupMsg='Diese Datei enthält keine Rezepte, die ich lesen kann.'}
  render();
}
function applyRecipeImport(){
  if(!recImport)return;
  const ri=recImport;recImport=null;snap.last=snap();
  let bk=null;
  if(ri.target==='new'&&ri.bookName){bk={id:uid(),name:ri.bookName,cover:''};books.push(bk)}
  else if(ri.target&&ri.target!=='new')bk=books.find(b=>String(b.id)===ri.target)||null;
  let added=0,skipped=0;
  ri.recipes.forEach(r=>{
    const bid=bk?bk.id:null;
    if(recipes.some(x=>(x.bid||null)===bid&&normName(x.name)===normName(r.name))){skipped++;return}
    recipes.push({id:uid(),name:r.name,portions:r.portions,note:r.note,cuisine:r.cuisine,course:r.course,bid,page:r.page,img:'',ings:r.ings.map(i=>({id:uid(),name:i.name,q:i.q,u:i.u,p:i.p}))});
    added++;
  });
  saveX();saveB();
  backupMsg=added+' '+(added===1?'Rezept':'Rezepte')+' hinzugefügt'+(skipped?', '+skipped+' schon vorhanden und übersprungen':'')+'.';
  render();toast(backupMsg);
}

/* ---------- Navigation und Darstellung ---------- */
let view='fit';
const TABS=[['fit','Heute','flame'],['meals','Essen','plate'],['recipes','Rezepte','book'],['shop','Einkauf','cart'],['more','Mehr','more']];
const GROUPS={meals:'meals',recipes:'recipes',rcol:'recipes',recipe:'recipes',shop:'shop',fit:'fit',train:'fit'};
const group=v=>v==='cook'?(cookFrom==='meals'||cookFrom==='fit'?cookFrom:'recipes'):(GROUPS[v]||'more');
let wl=null;
const needLock=()=>Koch.on()||view==='cook'||view==='train'||(view==='shop'&&shopMode==='store');
async function wakeLock(on){try{if(on&&'wakeLock' in navigator&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}else if(!on&&wl){await wl.release();wl=null}}catch(e){wl=null}}
function setTop(title,sub,o={}){
  $('crumb').innerHTML=o.back?`<button class="back" data-back="1">${ic('chevL',18,2)}${o.back}</button>`:'';
  $('h1').textContent=title;$('sub').textContent=sub||'';$('sub').hidden=!sub;
}
const mustCount=()=>shop.filter(x=>!x.done&&x.p!==true).length;
function renderBar(){
  const mc=mustCount();document.body.dataset.g=group(view);$('bar').style.setProperty('--i',TABS.findIndex(x=>x[0]===group(view)));
  document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).getPropertyValue('--tint').trim()||'#F7DCD8';   // Statusleiste passend zur Seite
  $('bar').innerHTML=TABS.map(([k,n,i])=>`<button data-nav="${k}" class="${group(view)===k?'on':''}" ${group(view)===k?'aria-current="page"':''}>${ic(i,24,group(view)===k?2.1:1.8)}<span>${n}</span>${k==='more'&&backupDue()?'<i class="dot" title="Sicherung fällig"></i>':''}${k==='shop'&&mc?`<i class="cnt" aria-label="${mc} zu kaufen">${Math.min(99,mc)}</i>`:''}</button>`).join('');
}
function fabInfo(){
  if(view==='rcol'&&recCol!=='own'&&!/^c[uo]:/.test(String(recCol)))return['recipe','Rezept hinzufügen'];
  if((view==='rcol'&&recCol==='own')||(view==='recipes'&&(recipes.length||books.length)))return['recipe','Neues Rezept'];
  return null;
}
function render(){
  $('view').className='wrap'+(view==='shop'&&shopMode==='store'?' store':'');document.body.classList.toggle('intrain',view==='train');
  wakeLock(needLock());
  const f=fabInfo();$('fab').hidden=!f;if(f){$('fab').innerHTML=ic('plus',28,2.2);$('fab').setAttribute('aria-label',f[1])}
  ({meals:renderMeals,recipes:renderRecipes,rcol:renderCollection,recipe:renderRecipe,cook:renderCook,shop:renderShop,fit:Fit.render,train:Train.renderRun,games:Learn.page,more:renderMore})[view]();
  const g=typeof Sync!=='undefined'?Sync.guard():null;
  let top='';
  if(storeFail)top+=`<div class="card warnbox"><b>Speicher voll: Änderungen werden nicht gespeichert</b><p>Der Speicher dieses Handys für die App ist voll. Lade jetzt unter „Mehr“ eine Sicherung herunter und verkleinere die Fotos. Der Abgleich ist angehalten, damit nichts verloren geht.</p><button class="btn main" data-go="more">Zu „Mehr“</button></div>`;
  if(g&&g.type==='push')top+=`<div class="card warnbox"><b>Abgleich angehalten</b><p>Dieses Handy würde ${g.n} von ${g.total} Einträgen auf dem Server löschen. Das sieht nach einem Fehler aus. Hole die fehlenden Einträge zurück, wenn du sie nicht gelöscht hast.</p><button class="btn main" data-syrestore="1">Fehlende Einträge vom Server zurückholen</button><button class="btn danger" data-syconfirm="1">Ja, wirklich löschen</button></div>`;
  if(g&&g.type==='pull')top+=`<div class="card warnbox"><b>Abgleich angehalten</b><p>Ein anderes Handy hat ${g.n} Einträge gelöscht, die hier noch vorhanden sind. Das sieht nach einem Fehler aus.</p><button class="btn main" data-sykeep="1">Meine Einträge behalten</button><button class="btn danger" data-syconfirm="1">Löschungen übernehmen</button></div>`;
  top+=Koch.banner();
  if(top)$('view').insertAdjacentHTML('afterbegin',top);
  renderBar();
}
function go(v){view=v;window.scrollTo(0,0);render()}

/* ---------- Startseite ---------- */
const NUDGE_SOURCES=[];   // Einhängepunkt für spätere Module
let nudgeActs={};
function syncCard(){return Sync.loggedIn()?[]:[{id:'sync-login',icon:'shield',title:'Gemeinsam nutzen',text:'Melde dich an, dann sehen du und deine Frau dieselben Rezepte, Pläne und Einkaufslisten.',acts:[{l:'Anmelden',run:()=>go('more')}]}]}
function backupCard(){return backupDue()?[{id:'backup',icon:'shield',title:'Zeit für eine Sicherung',text:'Sichere deine Daten, damit nichts verloren geht.',acts:[{l:'Zur Sicherung',run:()=>go('more')}]}]:[]}
function nsync(){const t=today();if(nstate.date!==t){nstate.date=t;nstate.hide={};saveNu()}}
function nHidden(id){nsync();return !!nstate.hide[id]||(nstate.snooze[id]||0)>Date.now()}
function nHide(id){nsync();nstate.hide[id]=true;saveNu()}
function nLater(id,ms){nstate.snooze[id]=Date.now()+(ms||2*36e5);saveNu()}
function nudgeHTML(c){
  nudgeActs[c.id]=c.acts||[];
  const acts=(c.acts||[]).map((a,k)=>`<button class="nbtn main" data-nact="${esc(c.id)}|${k}">${esc(a.l)}</button>`).join('');
  return `<div class="nudge ${c.cls||''}" data-nid="${esc(c.id)}"><div class="nh"><span class="ni">${ic(c.icon||'bell',18,2)}</span><b>${esc(c.title)}</b><button class="nx" data-nx="${esc(c.id)}" aria-label="Heute ausblenden">${ic('x',16,2)}</button></div>${c.text?`<p>${esc(c.text)}</p>`:''}<div class="na">${acts}<button class="nbtn" data-nlater="${esc(c.id)}" data-nms="${c.later||''}">Später</button></div></div>`;
}
function planWeekOff(){return dowIdx(today())>=settings.planDay?1:0}
/* ---------- Mehr: Wochenrhythmus, Sicherung ---------- */
function setSetting(k,v){settings[k]=k==='persons'?persN(v):day(+v,settings[k]);saveC();render()}
function renderMore(){
  setTop('Mehr','');
  const l=lastBackup();
  const lastTxt=l?'Letzte Sicherung: '+new Date(l).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'}):'Noch keine Sicherung gemacht';
  const wd=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
  const sel=k=>`<select id="set-${k}" data-set="${k}">${wd.map((n,i)=>`<option value="${i}" ${settings[k]===i?'selected':''}>${n}</option>`).join('')}</select>`;
  let h=Learn.moreRow()+Coins.moreHTML()+Fit.moreHTML()+`<div class="sec"><h2>Wochenrhythmus</h2></div><div class="card"><div class="setrow"><label for="set-planDay">Ich plane die nächste Woche ab</label>${sel('planDay')}</div><div class="setrow"><label for="set-shopDay">Mein Einkaufstag</label>${sel('shopDay')}</div><p class="hint" style="margin:10px 0 0">Ab dem Planungstag fragt die Startseite nach der nächsten Woche. Am Einkaufstag erinnert sie dich ans Einkaufen.</p></div>`;
  h+=`<div class="sec" style="margin-top:6px"><h2>Gemeinsame Sicht</h2></div><div class="card">`;
  if(Sync.loggedIn())h+=`<div class="bk"><span class="bki">${ic('shield',24)}</span><div><b>Angemeldet als ${esc(Sync.mail()||'Benutzer')}</b><div class="meta" style="font-size:13px;margin-top:2px">${esc(Sync.status())}. Rezepte, Essensplan und Einkaufsliste seht ihr gemeinsam. Deine Fitnessdaten siehst nur du.</div></div></div><button class="btn" data-sysync="1">Jetzt abgleichen</button><button class="btn" data-sylogout="1">Abmelden</button>`;
  else h+=`<p class="hint" style="margin:0 0 8px">Melde dich mit deiner eigenen E-Mail an. Danach seht ihr dieselben Rezepte, Pläne und Einkaufslisten. Deine Fitnessdaten bleiben privat. Ohne Anmeldung bleibt alles nur auf diesem Handy.</p><form id="syform" autocomplete="on"><input id="sy-mail" type="email" placeholder="E-Mail" autocomplete="username" aria-label="E-Mail"><input id="sy-pw" type="password" placeholder="Passwort" autocomplete="current-password" aria-label="Passwort" style="margin-top:8px"><button type="submit" class="btn main" style="margin-top:10px">Anmelden</button></form><p class="hint" id="sy-msg" style="margin:8px 0 0">${esc(Sync.err())}</p>`;
  h+=`</div>`;
  const mb=usedMB(),pct=Math.min(100,Math.round(mb/5*100));
  h+=`<div class="sec"><h2>Speicher</h2></div><div class="card"><b>${mb.toFixed(1).replace('.',',')} MB von etwa 5 MB belegt</b><div class="bar5"><i style="width:${pct}%" class="${pct>70?'hi':''}"></i></div><p class="hint" style="margin:8px 0 0">${pct>70?'Der Speicher wird knapp. Verkleinere die Fotos, sonst kann die App bald nichts mehr speichern.':'Hier zählen die Texte. Die Fotos und Cover liegen im großen Browser-Speicher und belegen diesen Platz nicht.'}</p><button class="btn" data-shrink="1" style="margin-top:8px">Fotos verkleinern</button></div>`;
  h+=`<div class="sec"><h2>Haushalt</h2></div><div class="card"><div class="meta" style="justify-content:center">Für wie viele Personen kochst du normalerweise?</div><div class="stepper"><button data-pers="-1" aria-label="Weniger">${ic('chevL',20,2)}</button><b>${settings.persons} ${settings.persons===1?'Person':'Personen'}</b><button data-pers="1" aria-label="Mehr">${ic('chevR',20,2)}</button></div><p class="hint" style="margin:6px 0 0;text-align:center">Wochenplan, Kochansicht und Einkaufsliste rechnen Rezepte automatisch auf diese Zahl um. Im Rezept selbst trägst du ein, für wie viele Personen es im Kochbuch steht.</p></div>`;
  h+=`<div class="sec"><h2>Datensicherung</h2></div><div class="card">
    <div class="bk"><span class="bki">${ic('shield',24)}</span><div><b>${backupDue()?'Zeit für eine Sicherung':'Deine Daten sind auf diesem Handy'}</b><div class="meta" style="font-size:13px;margin-top:2px">${lastTxt}. Sichere regelmäßig, damit nichts verloren geht, wenn du das Handy wechselst oder den Browser-Speicher löschst.${Shots.days().length?' Die Datei enthält auch deine Fortschrittsbilder, gib sie also nicht weiter.':''}</div></div></div>
    <button class="btn main" data-bdl="1">${ic('down',18)} Sicherung herunterladen</button>
    <button class="btn" data-bcopy="1">${ic('copy',18)} Als Text kopieren</button>
    <button class="btn" data-bfile="1">${ic('up',18)} Sicherung einspielen</button>`;
  h+=`<button class="btn" data-rfile="1">${ic('up',18)} Rezepte aus Datei hinzufügen</button>`;
  if(recImport){
    const n=recImport.recipes.length;
    h+=`<div class="note-msg"><b style="color:var(--text)">${n} ${n===1?'Rezept':'Rezepte'} hinzufügen?</b><br>Sie werden zu deinen Rezepten ergänzt. Vorhandene bleiben unverändert. Ins Kochbuch:<select id="ri-target" style="width:100%;margin-top:8px" aria-label="Kochbuch">${recImport.bookName?`<option value="new" ${recImport.target==='new'?'selected':''}>Neues Kochbuch „${esc(recImport.bookName)}“</option>`:''}${books.map(b=>`<option value="${b.id}" ${recImport.target===String(b.id)?'selected':''}>${esc(b.name)}</option>`).join('')}<option value="" ${recImport.target===''?'selected':''}>Eigene Rezepte (kein Kochbuch)</option></select></div>
      <button class="btn main" data-rapply="1">Hinzufügen</button><button class="btn" data-rcancel="1">Abbrechen</button>`;
  }
  if(pendingImport){
    const d=pendingImport.d,lg=Object.keys(d.legacy).length;
    h+=`<div class="note-msg"><b style="color:var(--text)">Aktuelle Daten ersetzen?</b><br>Die Sicherung enthält ${d.shop.length} Einkaufsartikel, ${d.recipes.length} Rezepte und ${d.meals.length} geplante Gerichte${lg?' sowie früher gespeicherte Aufgaben und Notizen (bleiben nur aufbewahrt)':''}${pendingImport.exported?' (vom '+new Date(pendingImport.exported).toLocaleDateString('de-DE')+')':''}. Du kannst danach „Rückgängig“ tippen.</div>
      <button class="btn danger" data-bapply="1">Ja, ersetzen</button><button class="btn" data-bcancel="1">Abbrechen</button>`;
  }
  if(backupMsg)h+=`<div class="note-msg" role="status">${esc(backupMsg)}</div>`;
  if(backupText)h+=`<textarea id="btext" readonly aria-label="Sicherung als Text">${esc(backupText)}</textarea>`;
  h+=`</div>`;
  if(hasLegacy())h+=`<div class="sec"><h2>Ausgeblendet</h2></div><div class="card"><p class="hint" style="margin:0">Aufgaben, Gewohnheiten, Notizen, Projekte und Rückblicke sind ausgeblendet. Deine früheren Einträge bleiben erhalten und stecken in jeder Sicherung.</p></div>`;
  h+=`<p class="meta" style="justify-content:center;margin-top:26px">Mein Alltag · Essen, Einkauf und Fitness · Version 76</p>`;
  $('view').innerHTML=h;
}

/* ---------- Essensplan und Rezepte (Tab "Essen") ---------- */
const SLOTL={F:'Frühstück',M:'Mittag',A:'Abend'};
let mealStart=null,mealSel={rid:null,title:'',portions:2};
const persDef=()=>settings.persons||2;
function monOf(off){const t=today();return addDays(t,-dowIdx(t)+7*off)}
function mealFrom(){return mealStart||today()}
function focusMeal(date){const t=today();mealStart=(date>=t&&date<=addDays(t,6))?null:date}
function weekOffsetOf(date){const m=addDays(date,-dowIdx(date));return Math.round((new Date(m+'T00:00')-new Date(monOf(0)+'T00:00'))/(7*864e5))}
function pendingMeals(){
  const t=today(),mon=mealFrom(),end=addDays(mon,6);
  return meals.filter(m=>m.date>=mon&&m.date<=end&&m.date>=t&&m.rid&&!m.listed&&recOf(m.rid));
}
function mealsToShop(){
  const l=pendingMeals();
  if(!l.length){toast('Es gibt nichts Neues für die Einkaufsliste.',true);return}
  snap.last=snap();let n=0,mm=0;
  l.forEach(m=>{const r=recOf(m.rid),res=addRecipeIngs(r,m.portions||r.portions,m.id);n+=res.n;mm+=res.m;m.listed=true});
  saveS();saveM();render();
  toast(`${l.length} ${l.length===1?'Gericht':'Gerichte'} auf der Liste: ${n} neue Zutaten, ${mm} zusammengefasst`);
}
let recCol='own';
const bookOf=r=>r&&r.bid?books.find(b=>b.id===r.bid):null;
function srcLine(r){const bk=bookOf(r),b=bk?('📖 '+esc(bk.name)+(r.page?', S. '+esc(r.page):'')):'';return [r.course?esc(r.course):'',r.cuisine?esc(r.cuisine):'',b].filter(Boolean).join(' · ')}
const recCount=n=>n+' '+(n===1?'Rezept':'Rezepte');
const rateOk=r=>typeof r.rating==='number'&&r.rating>=1&&r.rating<=10;
const rateTxt=n=>n.toFixed(1).replace('.',',');
const rateBadge=r=>rateOk(r)?`<span class="rbadge">${ic('star',12,2.4)} ${rateTxt(r.rating)}</span>`:'';
let ratingTmp=null,ratingKey='';
function ratingBox(r,title){
  const rk=view+':'+r.id;if(rk!==ratingKey){ratingKey=rk;ratingTmp=null}
  const cur=rateOk(r)?r.rating:null,v=ratingTmp!==null?ratingTmp:cur;
  return `<div class="card ratebox"><b>${title||'Deine Bewertung'}</b><div class="rval" id="rt-val">${v!==null?rateTxt(v)+' <small>von 10</small>':'<small>Noch nicht bewertet</small>'}</div><input type="range" id="rt-range" min="1" max="10" step="0.1" value="${v!==null?v:7}" aria-label="Bewertung von 1 bis 10"><div class="rscale"><span>1</span><span>5</span><span>10</span></div><div class="acts"><button type="button" class="del" data-rtclear="${r.id}" ${cur===null?'hidden':''}>Entfernen</button><button type="button" class="ok" id="rt-save" data-rtsave="${r.id}" ${ratingTmp===null?'disabled':''}>Bewertung speichern</button></div></div>`;
}
/* Rezeptkachel: Bild, Name, Kalorien, Bewertung */
const COTINT={Vorspeise:'olive',Hauptspeise:'peach',Beilage:'blue',Nachspeise:'rose',Backen:'rose','Frühstück':'peach',Snack:'olive'};
const recPic=(r,cls)=>r.img?`<img class="${cls}" src="${r.img}" alt="">`:`<span class="${cls} np t-${COTINT[r.course]||'blue'}">${ic('plate',38,1.3)}</span>`;
const recCard=r=>{const k=Fit.kcalTxt(r);return `<button class="rtile" data-ropen="${r.id}"><span class="rph">${recPic(r,'rpi')}${rateOk(r)?`<span class="rst">${ic('star',12,2.4)} ${rateTxt(r.rating)}</span>`:''}</span><b>${esc(r.name)}</b><small>${k||(r.course?esc(r.course):'')}</small>${canSug(r)?'':'<small>Nicht in Vorschlägen</small>'}</button>`};
let recQ='';
function updateRecSearch(){
  const q=recQ.trim().toLowerCase(),main=$('rmain'),res=$('rres');if(!main||!res)return;
  main.hidden=!!q;res.hidden=!q;if(!q){res.innerHTML='';return}
  const bl=books.filter(b=>b.name.toLowerCase().includes(q));
  const rl=recipes.filter(r=>[r.name,(bookOf(r)||{}).name||'',r.cuisine||'',courseTxt(r),r.ings.map(i=>i.name).join(' ')].join(' ').toLowerCase().includes(q));
  const row=(act,ic_,title,sub,tag,img)=>`<button class="srow" ${act}>${img?`<img class="sthumb" src="${img}" alt="">`:`<span class="si">${ic(ic_,20,1.8)}</span>`}<span class="st"><b>${esc(title)}</b>${sub?`<small>${sub}</small>`:''}</span><span class="stag">${tag}</span></button>`;
  const items=bl.map(b=>({n:b.name,h:row(`data-rcol="${b.id}"`,'book',b.name,recCount(recipes.filter(r=>r.bid===b.id).length),'Buch',b.cover)}))
    .concat(rl.map(r=>({n:r.name,h:row(`data-ropen="${r.id}"`,'plate',r.name,srcLine(r),'Rezept',r.img)})))
    .sort((a,b)=>a.n.toLowerCase().startsWith(q)===b.n.toLowerCase().startsWith(q)?a.n.localeCompare(b.n,'de'):a.n.toLowerCase().startsWith(q)?-1:1);
  let h=items.length?`<div class="slist">${items.map(x=>x.h).join('')}</div>`:`<div class="empty"><b>Nichts gefunden</b>Versuche einen anderen Suchbegriff.</div>`;
  res.innerHTML=h;
}
const byName=(a,b)=>String(a.name).localeCompare(String(b.name),'de');
const bookAvg=b=>{const l=recipes.filter(r=>r.bid===b.id&&rateOk(r));return l.length?l.reduce((s,r)=>s+r.rating,0)/l.length:null};
function sortBooks(l){
  const m=settings.sortB;
  return l.slice().sort((a,b)=>{
    if(m==='rating'){const x=bookAvg(a),y=bookAvg(b);if(x===null&&y!==null)return 1;if(y===null&&x!==null)return -1;if(x!==y&&x!==null)return y-x}
    if(m==='count'){const d=recipes.filter(r=>r.bid===b.id).length-recipes.filter(r=>r.bid===a.id).length;if(d)return d}
    return byName(a,b);
  });
}
function sortRecipes(l){
  const m=settings.sortR;
  return l.slice().sort((a,b)=>{
    if(m==='rating'){const x=rateOk(a)?a.rating:null,y=rateOk(b)?b.rating:null;if(x===null&&y!==null)return 1;if(y===null&&x!==null)return -1;if(x!==y&&x!==null)return y-x}
    if(m==='new'){const d=(+b.id||0)-(+a.id||0);if(d)return d}
    return byName(a,b);
  });
}
const sortSel=(key,opts)=>`<label class="sortl"><span>Sortieren</span><select data-sortsel="${key}" aria-label="Sortieren">${opts.map(([k,n])=>`<option value="${k}" ${settings[key]===k?'selected':''}>${n}</option>`).join('')}</select></label>`;
/* Karte oben: heutiges Gericht, sonst ein Vorschlag, der den Tag über gleich bleibt */
let ideaN=0;
function ideaPool(){
  const t=today(),near=new Set(meals.filter(m=>m.rid&&m.date>=addDays(t,-7)&&m.date<=addDays(t,7)).map(m=>m.rid)),l=sugPool(null,0,true),p=l.length?l:sugPool(null,0,false),f=p.filter(r=>!near.has(r.id));
  const d=Math.round(new Date(t+'T12:00').getTime()/864e5),key=r=>{let x=(+r.id%99991)*7919+d*104729;x=(x^(x>>>13))>>>0;return x%99991};
  return(f.length?f:p).slice().sort((a,b)=>key(a)-key(b)||a.id-b.id);
}
function todayRec(){
  const t=today(),h=new Date().getHours(),ord=h<10?['F','M','A']:h<14?['M','A']:['A'],l=meals.filter(m=>m.date===t&&m.rid&&recOf(m.rid)),m=ord.map(k=>l.find(x=>x.slot===k)).find(Boolean);
  const pool=m?[]:ideaPool(),r=m?recOf(m.rid):pool.length?pool[ideaN%pool.length]:null;if(!r)return'';
  const k=Fit.kcalTxt(r);
  return `<section class="rday"><button class="rdm" data-ropen="${r.id}">${recPic(r,'rdi')}<span class="rdt"><small>${m?'Heute geplant: '+{F:'Frühstück',M:'Mittagessen',A:'Abendessen'}[m.slot]:'Idee für heute'}</small><b>${esc(r.name)}</b><small>${[k?k+' pro Portion':'',rateOk(r)?'★ '+rateTxt(r.rating):''].filter(Boolean).join(' · ')}</small></span></button><div class="rda">${m?`<button class="d0b" data-cook="${r.id}|${m.portions||r.portions}">${ic('plate',18,2)} Jetzt kochen</button>`:`<button class="d0b" data-rplan="${r.id}">${ic('cal',18,2)} Einplanen</button>${pool.length>1?`<button class="rdn" data-ridea="1">Andere Idee</button>`:''}`}</div></section>`;
}
function renderRecipes(){
  setTop('Rezepte',recipes.length?recCount(recipes.length)+(books.length?' · '+books.length+' '+(books.length===1?'Kochbuch':'Kochbücher'):''):'');
  if(!recipes.length&&!books.length){$('view').innerHTML=`<section class="rday rempty"><span class="rdt"><b>Deine Rezeptsammlung</b><small>Sammle hier Rezepte aus Kochbüchern und eigene Ideen. Daraus entstehen Essensplan und Einkaufsliste.</small></span><div class="rda"><button class="d0b" data-newr="1">${ic('plus',18,2.2)} Erstes Rezept anlegen</button></div></section><div class="frow2"><button class="btn" data-tplopen="1">Rezeptideen</button><button class="btn" data-bnew="1">Kochbuch anlegen</button></div>`;return}
  const own=recipes.filter(r=>!bookOf(r)),cos=COURSES.filter(c=>recipes.some(r=>r.course===c)),cus=[...new Set(recipes.map(r=>r.cuisine).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'de'));
  let h=`<div class="sform rsr">${ic('search',20,2)}<input id="rsearch" type="search" value="${esc(recQ)}" placeholder="Rezept, Zutat oder Buch" aria-label="Rezept, Zutat oder Kochbuch suchen" enterkeyhint="search" autocomplete="off"></div><div id="rmain">`+todayRec();
  if(recipes.length){
    // Bild je Speisenart: das bestbewertete Rezept mit Foto
    const best=l=>l.filter(r=>r.img).sort((a,b)=>(rateOk(b)?b.rating:0)-(rateOk(a)?a.rating:0))[0],cat=(key,n,l)=>`<button data-rcol="${esc(key)}">${recPic(best(l)||{course:n},'rci')}<b>${esc(n)}</b><small>${l.length}</small></button>`;
    h+=`<div class="sec"><h2>Stöbern</h2></div><div class="rcats">${cat('all','Alle',recipes)}${cos.map(c=>cat('co:'+c,c,recipes.filter(r=>r.course===c))).join('')}</div>`;
    if(cus.length>1)h+=`<div class="frow rcus">${cus.map(c=>`<button class="chip" data-rcol="cu:${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
  }
  const bk=(act,pic,n,sub)=>`<button class="rbook" ${act}>${pic}<b>${esc(n)}</b>${sub?`<small>${sub}</small>`:''}</button>`;
  h+=`<div class="sec"><h2>Kochbücher</h2>${books.length>2?sortSel('sortB',[['az','A–Z'],['rating','Beste Bewertung'],['count','Meiste Rezepte']]):''}</div><div class="rbooks">${bk('data-rcol="own"',`<span class="rbi t-peach">${ic('plate',34,1.4)}</span>`,'Eigene Rezepte',recCount(own.length))}${sortBooks(books).map((b,i)=>{const a=bookAvg(b);return bk(`data-rcol="${b.id}"`,b.cover?`<img class="rbi" src="${b.cover}" alt="">`:`<span class="rbi t-${['olive','blue','rose'][i%3]}">${ic('book',34,1.4)}</span>`,b.name,recCount(recipes.filter(r=>r.bid===b.id).length)+(a!==null?' · ★\u00a0'+rateTxt(a):''))}).join('')}${bk('data-bnew="1"',`<span class="rbi add">${ic('plus',30,1.8)}</span>`,'Kochbuch hinzufügen','')}</div>`;
  if(recipes.length>4)h+=`<div class="sec"><h2>Zuletzt hinzugefügt</h2><button class="link" data-rcol="all">Alle ansehen</button></div><div class="rgrid">${recipes.slice().sort((a,b)=>(+b.id||0)-(+a.id||0)).slice(0,4).map(recCard).join('')}</div>`;
  $('view').innerHTML=h+`</div><div id="rres" hidden></div>`;updateRecSearch();
}
let recGang='',recCui='',filtOpen=false,sugEdit=false;
function renderCollection(){
  const key=String(recCol),pre=key.slice(0,3),isCo=pre==='co:',isCu=pre==='cu:',all=key==='all',own=key==='own',bk=isCo||isCu||all||own?null:books.find(b=>b.id===+key);
  if(!isCo&&!isCu&&!all&&!own&&!bk){view='recipes';return renderRecipes()}
  const list=all?recipes.slice():isCo?recipes.filter(r=>r.course===key.slice(3)):isCu?recipes.filter(r=>r.cuisine===key.slice(3)):bk?recipes.filter(r=>r.bid===bk.id):recipes.filter(r=>!bookOf(r));
  const gangs=isCo?[]:COURSES.filter(c=>list.some(r=>r.course===c)),cus=isCu?[]:[...new Set(list.map(r=>r.cuisine).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'de'));
  if(!gangs.includes(recGang))recGang='';if(!cus.includes(recCui))recCui='';
  const shown=sortRecipes(list.filter(r=>(!recGang||r.course===recGang)&&(!recCui||r.cuisine===recCui))),act=[recGang,recCui].filter(Boolean);
  setTop(all?'Alle Rezepte':bk?bk.name:own?'Eigene Rezepte':key.slice(3),act.length?`${shown.length} von ${recCount(list.length)}`:recCount(list.length)+(bk&&bookAvg(bk)!==null?' · ★ '+rateTxt(bookAvg(bk)):''),{back:'Rezepte'});
  let h='';
  if(!list.length){
    h=`<div class="empty"><b>${bk?'Noch keine Rezepte aus diesem Buch':own?'Noch keine eigenen Rezepte':'Keine Rezepte'}</b>${bk?'Trage ein Rezept mit Seitenzahl ein, dann findest du es hier wieder.':own?'Lege ein Rezept an oder such dir fertige Ideen aus.':''}</div>${bk||own?`<button class="btn main" data-newr="1">${ic('plus',18,2)} Rezept hinzufügen</button>`:''}${own?`<button class="btn" data-tplopen="1">Rezeptideen ansehen</button><button class="btn" data-rsample="1">6 Beispielrezepte laden</button>`:''}`;
  }else if(sugEdit){
    h=`<button class="btn main" data-sugedit="1" aria-pressed="true">${ic('check',18,2.4)} Fertig</button><p class="hint" style="margin:12px 2px 8px">Angehakte Rezepte dürfen im Essensplan vorgeschlagen werden. Tippe zum Ändern.</p>`+shown.map(r=>`<button class="crow" role="checkbox" aria-checked="${canSug(r)}" data-sugr="${r.id}"><span class="cb ${canSug(r)?'on':''}">${canSug(r)?ic('check',14,3):''}</span><span class="rn">${esc(r.name)}${r.course?`<small class="meta" style="display:block">${esc(r.course)}</small>`:''}</span></button>`).join('');
  }else{
    const ch=(k,v,l,cur)=>`<button class="chip ${cur===v?'on':''}" data-${k}="${esc(v)}" aria-pressed="${cur===v}">${l}</button>`,cnt=(f,v)=>` <small>${list.filter(r=>r[f]===v).length}</small>`,can=gangs.length>1||cus.length>1;
    if(list.length>1)h+=`<div class="rtool">${can?`<button class="chip filtbtn ${act.length?'on':''}" data-filt="1" aria-expanded="${filtOpen}">${ic('sliders',15,2)} ${act.length?esc(act.join(', ')):'Filter'}</button>`:'<span></span>'}${sortSel('sortR',[['az','A–Z'],['rating','Beste Bewertung'],['new','Neueste']])}</div>`;
    if(filtOpen&&can)h+=`<div class="card filtpanel">${gangs.length>1?`<div class="lbl" style="margin-top:0">Speisenart</div><div class="mpick">${ch('gang','','Alle',recGang)}${gangs.map(g=>ch('gang',g,esc(g)+cnt('course',g),recGang)).join('')}</div>`:''}${cus.length>1?`<div class="lbl">Küche</div><div class="mpick">${ch('cui','','Alle',recCui)}${cus.map(c=>ch('cui',c,esc(c)+cnt('cuisine',c),recCui)).join('')}</div>`:''}</div>`;
    h+=shown.length?`<div class="rgrid">${shown.map(recCard).join('')}</div>`:`<div class="empty"><b>Nichts gefunden</b>Zu dieser Auswahl gibt es hier kein Rezept.</div>`;
  }
  if(!sugEdit){
    const n=list.filter(canSug).length;
    if(list.length||bk)h+=`<div class="sec"><h2>Vorschläge im Essensplan</h2></div>`;
    if(bk)h+=swRow(`data-sugb="${bk.id}"`,bookSug(bk),'Für Vorschläge nutzen',bookSug(bk)?'Der Essensplan darf Rezepte aus diesem Buch vorschlagen.':'Aus diesem Buch wird nichts vorgeschlagen, außer du erlaubst einzelne Rezepte.');
    if(list.length)h+=`<button class="btn" data-sugedit="1" aria-pressed="false">Einzeln auswählen <small class="meta">${n} von ${list.length}</small></button>`;
    if(own&&list.length)h+=`<button class="btn" data-tplopen="1">Rezeptideen ansehen</button>`;
    if(bk)h+=`<button class="btn" data-bedit="${bk.id}">Kochbuch bearbeiten</button>`;
  }
  $('view').innerHTML=h;
}
const SLOTN={F:'Frühstück',M:'Mittagessen',A:'Abendessen'},SLOTO='FMA';
const mealRec=m=>m.rid?recOf(m.rid):null;
const mealSub=m=>{const r=mealRec(m);return r?[Fit.kcalTxt(r)||'',m.portions?'für '+m.portions:'',rateOk(r)?'★ '+rateTxt(r.rating):''].filter(Boolean).join(' · '):'Eigenes Gericht'};
const dayName=(d,f)=>d===today()?'Heute':d===addDays(today(),1)?'Morgen':new Date(d+'T00:00').toLocaleDateString('de-DE',{weekday:f||'long'});
const dayDate=d=>new Date(d+'T00:00').toLocaleDateString('de-DE',{day:'numeric',month:'short'});
const dishRow=m=>{const r=mealRec(m);return `<button class="mdish" data-mact="${m.id}">${recPic(r||{},'mth')}<span>${m.slot==='A'?'':`<small class="msl">${SLOTN[m.slot]||''}</small>`}<b>${esc(r?r.name:m.title)}</b><small>${mealSub(m)}</small></span>${ic('chevR',17,2)}</button>`};
function renderMeals(){
  const t=today(),from=mealFrom(),days=[...Array(7)].map((_,i)=>addDays(from,i)),cur=from===t;
  const wm=meals.filter(m=>m.date>=from&&m.date<=days[6]),on=(d,s)=>wm.filter(m=>m.date===d&&(!s||m.slot===s)).sort((a,b)=>SLOTO.indexOf(a.slot)-SLOTO.indexOf(b.slot)||a.id-b.id);
  const free=sugEmpty().length,pend=pendingMeals(),buy=mustCount(),dow=dowIdx(t);
  setTop('Essensplan','');nudgeActs={};
  let h='';
  // Heute groß, der Rest als ruhige Liste
  if(cur){
    const m=on(t,'A')[0],r=m&&mealRec(m),more=on(t).filter(x=>x!==m);
    if(m)h+=`<section class="rday"><button class="rdm" data-mact="${m.id}">${recPic(r||{},'rdi')}<span class="rdt"><small>Heute Abend</small><b>${esc(r?r.name:m.title)}</b><small>${mealSub(m)}</small></span></button><div class="rda">${r?`<button class="d0b" data-cook="${r.id}|${m.portions||r.portions}">${ic('plate',18,2)} Jetzt kochen</button>`:''}<button class="rdn" data-ma="swap|${m.id}">Etwas anderes</button></div></section>`;
    else if(Coins.mealOff(t))h+=`<section class="rday"><div class="rdt" style="padding-top:10px"><small>${esc(Coins.mealOff(t).n)} bis ${Coins.dt(Coins.mealOff(t).t)}</small><b>Der Essensplan hat Pause</b></div><div class="rda"><button class="rdn" data-madd="${t}|A">Trotzdem planen</button></div></section>`;
    else h+=`<section class="rday"><div class="rdt" style="padding-top:10px"><small>Heute Abend</small><b>Was gibt es heute?</b><small>Noch nichts geplant</small></div><div class="rda">${recipes.length?`<button class="d0b" data-ma="idea|${t}">Vorschlag</button>`:''}<button class="${recipes.length?'rdn':'d0b'}" data-madd="${t}|A">Selbst wählen</button></div></section>`;
    if(more.length)h+=`<div class="card mday">${more.map(dishRow).join('')}</div>`;
    if(m||more.length)h+=`<button class="link sord" data-madd="${t}|M">Weiteres Gericht für heute</button>`;
  }
  // Nächster Schritt: freie Abende füllen, dann einkaufen
  const row=(attr,cls,icon,title,sub)=>`<button class="card spend ${cls}" ${attr}><span class="si">${ic(icon,20,2)}</span><span><b>${title}</b><small>${sub}</small></span>${ic('chevR',18,2)}</button>`;
  if(!recipes.length)h+=row('data-mtpl="1"','','book','Rezepte aussuchen','Dann kann ich dir Gerichte vorschlagen');
  else if(free)h+=row('data-msuggest="1"','','cal',`${free} ${free===1?'Abend ist':'Abende sind'} noch frei`,(dow===settings.planDay?'Heute ist dein Planungstag. ':'')+'Vorschläge machen lassen');
  if(pend.length)h+=row('data-mtoshop="1"','blue','cart',`${pend.length} ${pend.length===1?'Gericht':'Gerichte'} einkaufen`,'Zutaten auf die Liste setzen');
  else if(buy)h+=row('data-go="shop"','blue','cart',`${buy} Artikel auf der Einkaufsliste`,dow===settings.shopDay?'Heute ist dein Einkaufstag':'Liste ansehen');
  h+=`<div class="wk-nav mnav"><button data-mwk="-1" aria-label="7 Tage zurück">${ic('chevL',20,2)}</button><b>${dayDate(days[0])} – ${dayDate(days[6])}</b><button data-mwk="1" aria-label="7 Tage weiter">${ic('chevR',20,2)}</button></div>`;
  if(!cur)h+=`<button class="link sord" data-mwk="reset" style="margin-top:0">Zurück zu heute</button>`;
  const prev=meals.filter(m=>m.date>=addDays(from,-7)&&m.date<from);
  if(!wm.length&&prev.length)h+=`<button class="btn" data-mcopy="1" style="margin:0 0 10px">${prev.length} ${prev.length===1?'Gericht':'Gerichte'} der 7 Tage davor übernehmen</button>`;
  h+=days.filter(d=>!cur||d!==t).map(d=>{
    const l=on(d),A=l.some(m=>m.slot==='A');
    return `<section class="card mday ${d===t?'now':''}"><div class="mdh"><b>${dayName(d)}</b><small>${dayDate(d)}</small>${l.length?`<button data-madd="${d}|${A?(l.some(m=>m.slot==='M')?'F':'M'):'A'}" aria-label="Weiteres Gericht für ${dayName(d)}">${ic('plus',18,2.2)}</button>`:Coins.mealOff(d)?`<span class="moff">${ic('sun',15,2)} ${esc(Coins.mealOff(d).n)}</span><button data-madd="${d}|A" aria-label="Trotzdem planen für ${dayName(d)}">${ic('plus',18,2.2)}</button>`:`<button class="madd" data-madd="${d}|A" aria-label="Abendessen planen für ${dayName(d)}">${ic('plus',16,2.2)} Planen</button>`}</div>${l.map(dishRow).join('')}</section>`;
  }).join('');
  h+=syncCard().concat(backupCard()).filter(c=>!nHidden(c.id)).map(nudgeHTML).join('');
  $('view').innerHTML=h;
}
/* Gericht antippen: kochen, tauschen, verschieben, Personen */
function renderMealAct(){
  const m=meals.find(x=>x.id==sheet.id);if(!m)return;
  const r=mealRec(m),f=mealFrom(),days=[...Array(7)].map((_,i)=>addDays(f,i)).filter(d=>d>=today()&&d!==m.date);
  $('sh-title').textContent=dayName(m.date)+', '+(SLOTN[m.slot]||'');
  $('it-body').innerHTML=`${r&&r.img?`<img class="rdi mai" src="${r.img}" alt="">`:''}<h3 class="mah">${esc(r?r.name:m.title)}</h3><p class="hint" style="margin:0">${mealSub(m)}${m.listed?' · Zutaten stehen auf der Liste':''}</p>${r?`<button type="button" class="link mnut" data-f="nut|${r.id}">Nährwerte ansehen</button>`:''}
    ${r?`<button type="button" class="d0b" data-cook="${r.id}|${m.portions||r.portions}">${ic('plate',18,2)} Jetzt kochen</button>`:''}<div class="frow2">${r?`<button type="button" class="btn" data-ma="open|${m.id}">Rezept ansehen</button>`:''}<button type="button" class="btn" data-ma="swap|${m.id}">Etwas anderes</button></div>
    ${r?`<div class="rport map"><span><b>Für ${m.portions||r.portions} ${(m.portions||r.portions)===1?'Person':'Personen'}</b></span><button type="button" data-ma="por|${m.id}|-1" aria-label="Weniger Personen">${ic('chevL',20,2)}</button><button type="button" data-ma="por|${m.id}|1" aria-label="Mehr Personen">${ic('chevR',20,2)}</button></div>`:''}
    ${days.length?`<div class="lbl">Verschieben auf</div><div class="mpick">${days.map(d=>{const b=meals.some(x=>x.date===d&&x.slot===m.slot);return `<button type="button" class="chip" data-ma="mv|${m.id}|${d}">${dayName(d,'short')}${d>addDays(today(),1)?' '+new Date(d+'T00:00').getDate()+'.':''}${b?' ⇄':''}</button>`}).join('')}</div>${days.some(d=>meals.some(x=>x.date===d&&x.slot===m.slot))?`<p class="hint" style="margin:8px 0 0">⇄ tauscht mit dem Gericht an diesem Tag.</p>`:''}`:''}
    <div class="acts"><button type="button" class="del" data-mdel="1">Löschen</button><button type="button" data-medit="${m.id}">Selbst ändern</button></div>`;
}
// Ein anderes Rezept vorschlagen, das in diesen 7 Tagen noch nicht vorkommt
const sugSeen=new Set();
function nextIdea(slot,not){
  const f=mealFrom(),used=new Set(meals.filter(m=>m.date>=f&&m.date<=addDays(f,6)&&m.rid).map(m=>m.rid));used.add(not);
  const all=recipes.filter(canSug),fit=slot==='F'?all.filter(r=>r.course==='Frühstück'):all.filter(r=>r.course==='Hauptspeise'),base=(fit.length?fit:slot==='F'?[]:all).filter(r=>!used.has(r.id));
  let l=base.filter(r=>!sugSeen.has(r.id));if(!l.length){base.forEach(r=>sugSeen.delete(r.id));l=base}
  const r=l[Math.floor(Math.random()*l.length)];if(r)sugSeen.add(r.id);return r||null;
}
function mealAct(v){
  const[a,i,w]=v.split('|'),m=meals.find(x=>x.id==i);
  if(a==='idea'){const r=nextIdea('A');if(!r){toast('Dazu passt gerade kein Rezept.',true);return}destructive('Vorschlag übernommen',()=>{meals.push({id:uid(),date:i,slot:'A',rid:r.id,title:r.name,portions:persDef(),listed:false});Coins.did('plan');saveM()});return}
  if(!m){if(sheet.mode)closeSheet();render();return}
  if(a==='open'){closeSheet();recId=m.rid;recPort=m.portions||0;recTab='ing';recBack='meals';recY=window.scrollY;go('recipe');return}
  if(a==='por'){const r=mealRec(m),n=Math.max(1,Math.min(50,(m.portions||r.portions)+ +w));if(n!==m.portions){const was=Object.assign({},m);m.portions=n;const t=adjustList(was,m);saveM();renderMealAct();render();if(t)toast(t,true)}return}
  if(a==='swap'){const r=nextIdea(m.slot,m.rid);if(!r){toast('Ich habe gerade keinen anderen Vorschlag. Wähle selbst ein Gericht aus.',true);return}if(sheet.mode)closeSheet();let t='';destructive('',()=>{const was=Object.assign({},m);m.rid=r.id;m.title=r.name;m.portions=m.portions||persDef();t=adjustList(was,m);saveM()});toast('Neu: '+r.name+(t?'. '+t:''));return}
  if(a==='mv'){closeSheet();const o=meals.filter(x=>x.date===w&&x.slot===m.slot),d=m.date;destructive(o.length?'Gerichte getauscht':'Verschoben auf '+dayName(w),()=>{o.forEach(x=>x.date=d);m.date=w;saveM()})}
}
let mealFilt=false;
const mealF={bk:'',cu:'',co:'',rt:''};
function renderMealPick(){
  const raw=$('m-q').value.trim(),q=raw.toLowerCase();
  let h='';
  if(!recipes.length)h+=`<p class="hint" style="margin-top:8px">Noch keine Rezepte vorhanden. Tippe oben ein Gericht ein oder lege Rezepte unter „Rezepte“ an.</p>`;
  else{
    const cus=[...new Set(recipes.map(r=>r.cuisine).filter(Boolean))];
    const usedBooks=books.filter(b=>recipes.some(r=>r.bid===b.id)),hasOwn=recipes.some(r=>!bookOf(r));
    if(mealF.bk&&mealF.bk!=='own'&&!usedBooks.some(b=>String(b.id)===mealF.bk))mealF.bk='';
    if(mealF.cu&&!cus.includes(mealF.cu))mealF.cu='';
    const cos=COURSES.filter(c=>recipes.some(r=>r.course===c));if(mealF.co&&!cos.includes(mealF.co))mealF.co='';
    const anyRated=recipes.some(rateOk);if(!anyRated)mealF.rt='';
    const fc=(k,v,l)=>`<button type="button" class="chip ${mealF[k]===v?'on':''}" data-mf="${k}|${esc(v)}">${esc(l)}</button>`;
    let f='';
    if(usedBooks.length)f+=`<div class="lbl">Kochbuch</div><div class="frow">${fc('bk','','Alle')}${hasOwn?fc('bk','own','Eigene'):''}${usedBooks.map(b=>fc('bk',String(b.id),b.name)).join('')}</div>`;
    if(anyRated)f+=`<div class="lbl">Bewertung</div><div class="frow">${fc('rt','','Alle')}${[6,7,8,9].map(n=>fc('rt',String(n),'ab '+n)).join('')}</div>`;
    if(cos.length)f+=`<div class="lbl">Gang</div><div class="frow">${fc('co','','Alle')}${cos.map(c=>fc('co',c,c)).join('')}</div>`;
    if(cus.length)f+=`<div class="lbl">Küche</div><div class="frow">${fc('cu','','Alle')}${cus.map(c=>fc('cu',c,c)).join('')}</div>`;
    const act=[mealF.bk&&(mealF.bk==='own'?'Eigene':(usedBooks.find(b=>String(b.id)===mealF.bk)||{}).name),mealF.rt&&'ab '+mealF.rt,mealF.co,mealF.cu].filter(Boolean);
    if(f)h+=`<button type="button" class="chip filtbtn mfilt ${act.length?'on':''}" data-mfilt="1" aria-expanded="${mealFilt}">${ic('sliders',15,2)} ${act.length?esc(act.join(', ')):'Filter'}</button>${mealFilt?`<div class="card filtpanel">${f}</div>`:''}`;
    const l=recipes.filter(r=>(!q||(r.name+' '+((bookOf(r)||{}).name||'')+' '+(r.cuisine||'')+' '+courseTxt(r)).toLowerCase().includes(q))
      &&(!mealF.bk||(mealF.bk==='own'?!bookOf(r):String(r.bid)===mealF.bk))&&(!mealF.cu||r.cuisine===mealF.cu)&&(!mealF.co||r.course===mealF.co)&&(!mealF.rt||(rateOk(r)&&r.rating>=+mealF.rt)))
      .sort((a,b)=>a.name.localeCompare(b.name,'de'));
    h+=`<div class="lbl">${l.length} ${l.length===1?'Rezept':'Rezepte'}</div>`;
    h+=l.length?`<div class="plist">${l.map(r=>`<button type="button" class="srow ${mealSel.rid===r.id?'sel':''}" data-mrec="${r.id}">${r.img?`<img class="sthumb" src="${r.img}" alt="">`:`<span class="si">${ic('plate',20,1.8)}</span>`}<span class="st"><b>${esc(r.name)}</b>${srcLine(r)||rateOk(r)?`<small>${[rateOk(r)?'★ '+rateTxt(r.rating):'',srcLine(r)].filter(Boolean).join(' · ')}</small>`:''}</span>${mealSel.rid===r.id?`<span class="stag">${ic('check',18,3)}</span>`:''}</button>`).join('')}</div>`:`<p class="hint">Kein Rezept passt zu dieser Auswahl.</p>`;
  }
  if(q&&!recipes.some(r=>r.name.toLowerCase()===q))h+=`<button type="button" class="btn" data-mfree="1" style="margin-top:10px">Als eigenes Gericht: „${esc(raw)}“</button>`;
  if(mealSel.rid&&recOf(mealSel.rid)&&recOf(mealSel.rid).portions!==mealSel.portions)h+=`<p class="hint" style="margin:10px 0 0">Im Rezept: ${recOf(mealSel.rid).portions} ${recOf(mealSel.rid).portions===1?'Portion':'Portionen'}. Die Mengen werden umgerechnet.</p>`;
  if(mealSel.rid)h+=`<div class="lbl">Portionen</div><div class="stepper" style="margin:0"><button type="button" data-mport="-1" aria-label="Weniger">${ic('chevL',20,2)}</button><b>${mealSel.portions} ${mealSel.portions===1?'Portion':'Portionen'}</b><button type="button" data-mport="1" aria-label="Mehr">${ic('chevR',20,2)}</button></div>`;
  else if(mealSel.title)h+=`<p class="hint" style="margin-top:10px">Eigenes Gericht: ${esc(mealSel.title)}</p>`;
  $('m-pick').innerHTML=h;
  $('m-q').required=!mealSel.rid&&!mealSel.title;
}

/* ---------- Einkauf: Katalog, Mengen zusammenfassen, Rezepte ---------- */
const ING_LIST=[],ING_MAP=new Map();
const ING_SEEN=new Set();
const ING_ROWS=ING_DATA.split('\n').map(l=>l.split('|')).concat((ING_MORE+'\n'+ING_PLAIN).split('\n').flatMap(l=>{
  const[c,u,v,x]=l.split('|');
  // Nur andere Schreibweisen (Nektarine/Nektarinen) bleiben Alias. Sorten und Marken werden eigene Artikel, damit auf der Liste steht, was gemeint ist.
  const nz=t=>t.toLowerCase().replace(/[ -]/g,'').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').replace(/[éèê]/g,'e');
  const near=(a,b)=>{a=nz(a);b=nz(b);let i=0;while(i<a.length&&a[i]===b[i])i++;return i>=Math.min(a.length,b.length)-3&&i>=3&&Math.abs(a.length-b.length)<=3&&Math.max(a.length,b.length)-i<=4};
  return x.split(';').flatMap(nm=>{const[m,al]=nm.split('~'),l=al?al.split(','):[],s=l.filter(a=>near(m,a)),o=l.filter(a=>!near(m,a));return[[s.length?m+'~'+s.join(','):m,u,c,v]].concat(o.map(a=>[a,u,c,v]))});
})).filter((r,i,a)=>{const k=r[0].split('~')[0].toLowerCase();return ING_SEEN.has(k)?false:(ING_SEEN.add(k),true)});
const ING_MAIN=new Set(ING_ROWS.map(r=>r[0].split('~')[0].toLowerCase()));
ING_ROWS.forEach(([nm,u,c,v])=>{
  const parts=nm.split('~');
  const e={n:parts[0],u,c,v:v==='1'?1:0,names:[parts[0].toLowerCase()].concat(parts[1]?parts[1].split(',').map(x=>x.toLowerCase()).filter(x=>!ING_MAIN.has(x)):[])};
  ING_LIST.push(e);e.names.forEach(k=>{if(!ING_MAP.has(k))ING_MAP.set(k,e)});
});
const UNITS=['Stk','g','kg','ml','l','EL','TL','Bund','Dose','Pck','Prise','Zehe','Scheibe','Becher','Glas','Flasche'];
const UNIT_ALIAS={kg:'kg',g:'g',gr:'g',l:'l',ml:'ml',stk:'Stk',stück:'Stk',st:'Stk',el:'EL',tl:'TL',bund:'Bund',dose:'Dose',dosen:'Dose',pck:'Pck',packung:'Pck',packungen:'Pck',pkg:'Pck',prise:'Prise',prisen:'Prise',zehe:'Zehe',zehen:'Zehe',scheibe:'Scheibe',scheiben:'Scheibe',becher:'Becher',glas:'Glas',gläser:'Glas',flasche:'Flasche',flaschen:'Flasche'};
const CATO=['O','M','F','B','T','C','G','D','K','N','H','P','L','Z','S'];
const CATL={O:'Obst & Gemüse',M:'Milch & Kühlregal',F:'Fleisch & Fisch',B:'Brot & Backwaren',T:'Nudeln, Reis & Backzutaten',C:'Konserven & Saucen',G:'Gewürze & Öle',D:'Getränke',K:'Tiefkühl',N:'Nüsse & Snacks',H:'Haushalt & Reinigung',P:'Drogerie & Körperpflege',L:'Baby & Kind',Z:'Tierbedarf',S:'Sonstiges'};
let uidc=0;const uid=()=>Date.now()+(++uidc);
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const ingFlat=t=>t.replace(/[ -]/g,'').replace(/so(ß|ss)e/g,'sauce');
const ING_FLAT=new Map();ING_MAP.forEach((e,k)=>{const f=ingFlat(k);if(!ING_FLAT.has(f))ING_FLAT.set(f,e)});
function ingFind(name){
  const k=String(name).toLowerCase().trim().replace(/\s+/g,' ');if(!k)return null;
  if(ING_MAP.has(k))return ING_MAP.get(k);
  // nur echte Beugung: „Salbeitee“ ist kein Salbei
  for(const x of ['n','e','s','en','er','es','ern']){if(k.length>x.length+3&&k.endsWith(x)){const w=k.slice(0,-x.length);if(ING_MAP.has(w))return ING_MAP.get(w)}}
  if(k.length>3)for(const x of ['n','e','en','s'])if(ING_MAP.has(k+x))return ING_MAP.get(k+x);
  // „Slip Einlagen“, „Energy Drink“, „WC-Steine“, „Tomatensoße“
  const z=ING_FLAT.get(ingFlat(k));if(z)return z;
  return null;
}
/* Bereich für Unbekanntes: Das letzte Wort oder dessen Ende entscheidet („Balea Shampoo“, „Kirschjoghurt“) */
const ING_ENDS=[...ING_MAP.keys()].filter(k=>(k.length>=5||/^(brot|käse|saft|mehl|bier|wein|reis|obst|tofu|salz|deo|dip|seife)$/.test(k))&&!/[ .,]/.test(k)).sort((a,b)=>b.length-a.length);
const ING_BR=ING_BRANDS.split('\n').flatMap(l=>{const[c,x]=l.split('|');return x.split(',').map(b=>[' '+b+' ',c])}).sort((a,b)=>b[0].length-a[0].length);
function catGuess(name){
  const s=' '+String(name).toLowerCase().replace(/\s+/g,' ').trim()+' ',br=ING_BR.find(b=>s.includes(b[0]));if(br)return br[1];
  const w=String(name).toLowerCase().replace(/[^a-zäöüßéèç0-9-]+/g,' ').trim().split(/\s+/).reverse();
  if(w.some(x=>/^(tk|tiefgekühlt.*|tiefkühl.*|gefroren.*)$/.test(x)))return'K';
  if(w.length>1){if(w.some(x=>/^(baby|babys|pre)$/.test(x)))return'L';if(w.some(x=>/^(katzen|katze|hunde|hund)$/.test(x)))return'Z'}
  const wh=ING_WHOLE.find(p=>p[0].test(s.trim()));if(w.length>1&&wh)return wh[1];
  // Bei „Reiswaffeln Schoko“ zählt das erste Wort, bei „Paprika Chips“ das letzte: Geschmacksrichtungen hinten zählen nicht
  while(w.length>1&&(/^\d|^(schoko|vanille|natur|bio|light|frisch|klein|groß|gemischt|basilikum|zitrone|kräuter|erdbeere?|kirsche?|pfirsich|kokos|gesalzen|geräuchert|gerieben|gemahlen|geröstet|zart|mild|scharf|xxl|mini|kg|g|l|ml|er|rot|weiß|grün|gelb|blond|braun|trüb|alkoholfrei|vegan|glutenfrei|laktosefrei|für|mit|ohne|größe)$/.test(w[0])))w.shift();
  for(const x of w){const e=ingFind(x);if(e)return e.c}
  for(const x of w){const p=ING_STARTS.find(p=>p[0].test(x));if(p)return p[1]}
  for(const x of w){const p=ING_TAIL.find(p=>p[0].test(x));if(p)return p[1]}
  for(const x of w){const k=ING_ENDS.find(k=>x.length>k.length&&(x.endsWith(k)||x.replace(/(en|n|e|s)$/,'').endsWith(k)));if(k)return ING_MAP.get(k).c}
  return 'S';
}
function ingKey(name){
  const e=ingFind(name);if(e)return e.n.toLowerCase();
  const k=String(name).toLowerCase().trim().replace(/\s+/g,' ');
  return k.length>5?k.replace(/(en|n|e|s)$/,''):k;
}
function ingSuggest(q,limit=6){
  const t=String(q).toLowerCase().trim();if(!t)return[];
  // Reihenfolge: genau, Name beginnt so, anderer Name beginnt so, ein Wort beginnt so, kommt irgendwo vor
  const rank=e=>{const n=e.names;return n.includes(t)?0:n[0].startsWith(t)?1:n.some(x=>x.startsWith(t))?2:n.some(x=>x.includes(' '+t)||x.includes('-'+t))?3:n.some(x=>x.includes(t))?4:9};
  return ING_LIST.map((e,i)=>[rank(e),i,e]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,limit).map(x=>x[2]);
}
function toBase(q,u){if(q==null)return{q:null,u};if(u==='kg')return{q:q*1000,u:'g'};if(u==='l')return{q:q*1000,u:'ml'};return{q,u}}
const fmtNum=n=>String(Math.round(n*100)/100).replace('.',',');
function fmtAmt(q,u){
  if(q==null)return '';
  if(u==='g'&&q>=1000)return fmtNum(q/1000)+' kg';
  if(u==='ml'&&q>=1000)return fmtNum(q/1000)+' l';
  return fmtNum(q)+(u?' '+u:'');
}
function parseShopText(t){
  const txt=String(t).trim();
  const m=txt.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
  if(!m||!m[2])return{q:null,u:'',name:txt};
  const q=parseFloat(m[1].replace(',','.')),rest=m[2];
  const w=rest.split(/\s+/),first=w[0].toLowerCase().replace(/[.,]$/,'');
  if(UNIT_ALIAS[first]&&w.length>1)return{q,u:UNIT_ALIAS[first],name:w.slice(1).join(' ')};
  return{q,u:'',name:rest};
}
// „2 Milch“ meint beim Einkaufen zwei Packungen, nicht 2 ml
function shopUnit(ps){
  if(ps.u||ps.q==null)return ps.u;const e=ingFind(ps.name);if(!e||!['g','ml','EL','TL','Prise','Zehe'].includes(e.u)||(ps.q>=20&&['g','ml'].includes(e.u)))return ps.u;
  return['O','G','C'].includes(e.c)?'Stk':'Pck';
}
function mkShop(name,q,u,p,rec){
  const e=ingFind(name),unit=u||(q!=null&&e?e.u:''),b=toBase(q==null?null:Math.round(q*100)/100,unit);
  return{id:uid(),name:e?e.n:cap(String(name).trim()),key:ingKey(name),q:b.q,u:b.u||'',p:!!p,cat:(settings.cats&&settings.cats[ingKey(name)])||(e?e.c:catGuess(name)),r:rec?[rec]:[],done:false};
}
/* Jeder Artikel merkt sich, welches geplante Gericht wie viel davon braucht: f = {Gericht-ID: [Menge, Rezeptname, Einheit]}.
   own = 1: auch von Hand oder direkt aus einem Rezept dazugeschrieben, bleibt also stehen, wenn ein Gericht wegfällt. */
const r2=n=>Math.round(n*100)/100;
const sameItem=(x,it)=>(x.key||ingKey(x.name))===it.key&&(x.q==null||it.q==null||(x.u||'')===(it.u||''));
function addToShop(name,q,u,p,rec,mid){
  const it=mkShop(name,q,u,p,rec);
  let ex=shop.find(x=>!x.done&&sameItem(x,it)),res='merged';
  if(!ex){shop.push(it);ex=it;res='new'}
  else{
    if(mid&&!ex.f&&!(ex.r||[]).length)ex.own=1;
    if(ex.q!=null&&it.q!=null)ex.q=r2(ex.q+it.q);
    else if(it.q!=null){ex.q=it.q;ex.u=it.u}
    ex.p=ex.p===true&&it.p===true;
    ex.key=it.key;ex.r=ex.r||[];
    (it.r||[]).forEach(n=>{if(!ex.r.includes(n))ex.r.push(n)});
  }
  if(!mid)ex.own=1;
  else{const o=(ex.f||{})[mid];ex.f=Object.assign({},ex.f,{[mid]:[o&&o[0]!=null?r2(o[0]+(it.q||0)):it.q,rec||'',it.u]})}
  return res;
}
function addRecipeIngs(r,portions,mid){
  const f=portions/(r.portions||1);let n=0,m=0;
  r.ings.forEach(i=>{const res=addToShop(i.name,i.q==null?null:i.q*f,i.u,i.p,r.name,mid);if(res==='new')n++;else m++});
  return{n,m};
}
// Was ein Gericht braucht, gleiche Zutaten zusammengezählt
function mealNeeds(r,portions){
  const l=[];r.ings.forEach(i=>{const it=mkShop(i.name,i.q==null?null:i.q*portions/(r.portions||1),i.u,i.p,r.name),e=l.find(x=>sameItem(x,it));if(!e)l.push(it);else if(it.q!=null){e.q=r2((e.q||0)+it.q);e.u=it.u}});return l;
}
// Listen aus früheren Versionen kennen nur den Rezeptnamen: Anteil einmalig aus dem Rezept ableiten
function claimMeal(m,r,portions){
  if(!r||shop.some(x=>x.f&&x.f[m.id]))return;
  const o=meals.some(x=>x!==m&&x.listed&&x.rid===m.rid&&!shop.some(y=>y.f&&y.f[x.id]));
  mealNeeds(r,portions).forEach(it=>{const x=shop.find(y=>!y.f&&(y.r||[]).includes(r.name)&&sameItem(y,it));if(!x)return;
    if(x.q!=null&&it.q!=null&&x.r.length===1&&(o||x.q>it.q+.02))x.own=1;
    x.f={[m.id]:[x.q==null?null:it.q==null?null:Math.min(it.q,x.q),r.name,it.u]}});
}
// Anteil eines Gerichts von der Liste nehmen. Was schon im Wagen liegt, bleibt.
function dropMeal(m,r,portions){
  claimMeal(m,r,portions);let n=0,cart=0;
  shop=shop.filter(x=>{
    const c=x.f&&x.f[m.id];if(!c)return true;
    if(x.done){cart++;return true}
    n++;const f=Object.assign({},x.f);delete f[m.id];const left=Object.values(f);
    if(left.length)x.f=f;else delete x.f;
    if(!x.own&&!left.some(v=>v[1]===c[1]))x.r=(x.r||[]).filter(y=>y!==c[1]);
    if(!left.length&&!x.own&&!(x.r||[]).length)return false;
    if(c[0]!=null&&x.q!=null&&c[2]===x.u){const min=left.reduce((s,v)=>s+(v[2]===x.u&&v[0]||0),0),v=r2(Math.max(min,x.q-c[0]));x.q=v>0?v:null;if(x.q==null)x.u=''}
    return true;
  });
  return{n,cart};
}
// Personenzahl geändert: nur Mengen anpassen, die noch offen sind. Gelöschtes oder „Da“ kommt nicht zurück.
function scaleMeal(m,r,was){
  claimMeal(m,r,was);let n=0;
  mealNeeds(r,m.portions).forEach(it=>{
    if(it.q==null)return;
    const l=shop.filter(x=>x.f&&x.f[m.id]&&x.f[m.id][2]===it.u&&(x.key||ingKey(x.name))===it.key);if(!l.length)return;
    const inCart=l.filter(x=>x.done).reduce((s,x)=>s+(x.f[m.id][0]||0),0),x=l.find(y=>!y.done),want=r2(Math.max(0,it.q-inCart));
    if(x){
      const c=x.f[m.id],d=want-(c[0]||0);if(!d)return;n++;
      if(x.u===it.u||x.q==null){x.q=r2(Math.max(0,(x.q||0)+d));x.u=it.u}
      x.f=Object.assign({},x.f,{[m.id]:[want,c[1],c[2]]});
      if(!(x.q>0))shop=shop.filter(y=>y!==x);
    }else if(want>0){n++;addToShop(it.name,want,it.u,false,r.name,m.id)}
  });
  return n;
}
// Nach Tauschen, Löschen oder Ändern eines Gerichts aufrufen. was = Gericht vorher, now = nachher oder null
function adjustList(was,now){
  if(!was.listed)return'';
  const ro=was.rid?recOf(was.rid):null,rn=now&&now.rid?recOf(now.rid):null,po=was.portions||(ro&&ro.portions)||1;let t='';
  if(ro&&rn===ro){if((now.portions||rn.portions)===po)return'';t=scaleMeal(now,rn,po)?'Einkaufsliste angepasst.':'Die Zutaten stehen nicht mehr auf der Liste. Prüf selbst, ob die Menge reicht.'}
  else{
    const d=dropMeal(was,ro,po);let add=0;
    if(now){now.listed=!!rn;if(rn){const a=addRecipeIngs(rn,now.portions||rn.portions,now.id);add=a.n+a.m}}
    t=d.n||add?'Einkaufsliste angepasst.':'';if(d.cart)t+=(t?' ':'')+(d.cart===1?'Eine Zutat liegt':d.cart+' Zutaten liegen')+' schon im Wagen.';
  }
  saveS();return t;
}
function recipeToShop(r,portions){
  snap.last=snap();
  const res=addRecipeIngs(r,portions);saveS();
  shopMode='plan';view='shop';render();
  toast(`„${r.name}“ auf der Liste: ${res.n} neu${res.m?', '+res.m+' zusammengefasst':''}`);
}
function makeSamples(){
  return SAMPLES.map(([name,portions,ings])=>({id:uid(),name,portions,note:'',cuisine:guessCuisine(name),course:guessCourse(name),bid:null,page:'',ings:ings.map(([n,q,u])=>{const e=ingFind(n);return{id:uid(),name:e?e.n:n,q,u,p:e?e.v===1:false}})}));
}
function recOf(id){return recipes.find(r=>r.id===id)}
function sugEmpty(){
  const t=today(),mon=mealFrom(),days=[...Array(7)].map((_,i)=>addDays(mon,i)).filter(d=>d>=t&&!Coins.mealOff(d));
  const wm=meals.filter(m=>m.date>=mon&&m.date<=addDays(mon,6));
  return days.filter(d=>!wm.some(m=>m.date===d&&m.slot==='A'));
}
/* Für Vorschläge nutzbar? Standard: ja. Buch: nosug=true schließt alle Rezepte darin aus.
   Rezept: sug=true/false gilt vor der Einstellung des Buchs, ohne Angabe zählt das Buch. */
const bookSug=b=>!b||b.nosug!==true;
const canSug=r=>typeof r.sug==='boolean'?r.sug:bookSug(bookOf(r));
function toggleSug(r){const v=!canSug(r);if(v===bookSug(bookOf(r)))delete r.sug;else r.sug=v;saveX()}
const swRow=(act,on,t,sub)=>`<button type="button" class="card swrow" role="switch" aria-checked="${on}" ${act}><span><b>${t}</b><small>${sub}</small></span><i class="sw"></i></button>`;
let sugN=1,sugCu=new Set(),sugMin=0,sugMain=true;
const sugPool=(cus,minR,main)=>recipes.filter(r=>canSug(r)&&(!main||r.course==='Hauptspeise')&&(!cus||!cus.size||cus.has(r.cuisine))&&(!minR||(rateOk(r)&&r.rating>=minR)));
function openSuggest(){
  if(!recipes.length){toast('Lege zuerst Rezepte an, dann kann ich etwas vorschlagen.',true);return}
  if(!sugEmpty().length){toast('Alle Abende sind schon geplant.',true);return}
  sugN=sugEmpty().length;sugCu=new Set();sugMin=0;sugMain=true;openSheet('sug');
}
function renderSug(){
  const max=sugEmpty().length,al=recipes.filter(canSug),off=recipes.length-al.length,cus=[...new Set(al.map(r=>r.cuisine).filter(Boolean))];
  sugN=Math.max(1,Math.min(max,sugN));
  const pool=sugPool(sugCu,sugMin,sugMain),noCo=al.filter(r=>!r.course).length;
  let h=`<div class="lbl" style="margin-top:4px">Wie viele Abendessen?</div><div class="stepper" style="margin:0"><button type="button" data-sugn="-1" aria-label="Weniger">${ic('chevL',20,2)}</button><b>${sugN} ${sugN===1?'Vorschlag':'Vorschläge'}</b><button type="button" data-sugn="1" aria-label="Mehr">${ic('chevR',20,2)}</button></div><p class="hint" style="text-align:center;margin:4px 0 0">${max} ${max===1?'Abend ist':'Abende sind'} noch frei</p>`;
  h+=`<div class="lbl">Speisenart</div><div class="mpick" style="margin-top:0">${[[1,'Nur Hauptgerichte'],[0,'Alle Rezepte']].map(([v,n])=>`<button type="button" class="chip ${sugMain===!!v?'on':''}" aria-pressed="${sugMain===!!v}" data-sugmain="${v}">${n}</button>`).join('')}</div>${sugMain?`<p class="hint" style="margin:8px 0 0">${recCount(al.filter(r=>r.course==='Hauptspeise').length)} als Hauptspeise eingetragen${noCo?'. '+recCount(noCo)+' ohne Angabe beim Gang '+(noCo===1?'wird':'werden')+' übersprungen':''}.</p>`:''}`;
  if(cus.length)h+=`<div class="lbl">Besondere Vorlieben (optional)</div><div class="mpick" style="margin-top:0">${cus.map(c=>`<button type="button" class="chip ${sugCu.has(c)?'on':''}" data-sugcu="${esc(c)}">${esc(c)}</button>`).join('')}</div><p class="hint" style="margin:8px 0 0">${sugCu.size?pool.length+' passende '+(pool.length===1?'Rezept':'Rezepte'):'Nichts gewählt: Alle Küchen kommen infrage.'}</p>`;
  else h+=`<p class="hint" style="margin-top:12px">Ich wähle zufällig aus deinen Rezepten. Mit einer Küche pro Rezept kannst du Vorlieben wählen.</p>`;
  if(recipes.some(rateOk))h+=`<div class="lbl">Mindestbewertung (optional)</div><div class="mpick" style="margin-top:0">${[0,6,7,8,9].map(n=>`<button type="button" class="chip ${sugMin===n?'on':''}" data-sugmin="${n}">${n?'ab '+n:'Egal'}</button>`).join('')}</div><p class="hint" style="margin:8px 0 0">${sugMin||sugCu.size?pool.length+' passende '+(pool.length===1?'Rezept':'Rezepte')+(sugMin?'. Nicht bewertete Rezepte werden dann übersprungen.':''):'Auch nicht bewertete Rezepte kommen infrage.'}</p>`;
  if(off)h+=`<p class="hint" style="margin:14px 0 0">${recCount(off)} hast du von Vorschlägen ausgenommen.</p>`;
  if(!pool.length)h+=`<p class="hint" style="margin:14px 0 0"><b>Dazu passt gerade kein Rezept.</b> ${al.length?'Ändere die Auswahl oben.':'Erlaube unter „Rezepte“ wieder ein Buch oder einzelne Rezepte.'}</p>`;
  h+=`<div class="acts"><button type="submit" class="ok" ${pool.length?'':'disabled'}>${ic('plate',18,2)} Vorschlagen</button></div>`;
  $('sug-body').innerHTML=h;
}
function suggestWeek(n,cus,minR,main){
  const empty=sugEmpty();
  if(!recipes.length||!empty.length){toast('Es gibt nichts zu füllen.',true);return}
  const wm=meals.filter(m=>m.date>=mealFrom()&&m.date<=addDays(mealFrom(),6));
  const used=new Set(wm.filter(m=>m.rid).map(m=>m.rid));
  const base=sugPool(cus,minR,main);
  if(!base.length){toast('Dazu gibt es noch keine Rezepte.',true);return}
  const shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const pool=shuffle(base.filter(r=>!used.has(r.id))),spare=shuffle(base);
  snap.last=snap();let last=null,cnt=0;
  empty.slice(0,n||empty.length).forEach(d=>{
    let r=pool.shift();
    if(!r){r=spare.find(x=>x.id!==last)||spare[0]}
    last=r.id;meals.push({id:uid(),date:d,slot:'A',rid:r.id,title:r.name,portions:persDef(),listed:false});cnt++;
  });
  Coins.did('plan');saveM();render();toast(cnt+' '+(cnt===1?'Abendessen':'Abendessen')+' vorgeschlagen. Tippe ein Gericht an, um es zu ändern.');
}
const ALL_TPL=()=>SAMPLES.concat(MORE_TPL);
const COURSES=['Vorspeise','Hauptspeise','Beilage','Nachspeise','Backen','Frühstück','Snack'];
const courseTxt=r=>r.course?(r.course==='Nachspeise'?'Nachspeise Dessert':r.course==='Backen'?'Backen Kuchen Gebäck':r.course):'';
const guessCourse=n=>/salat|bruschetta/i.test(n)?'Vorspeise':/haferflocken|rührei/i.test(n)?'Frühstück':/abendbrot/i.test(n)?'Snack':'Hauptspeise';
const CUISINES=['Deutsch','Italienisch','Asiatisch','Mediterran','Griechisch','Indisch','Österreichisch','Orientalisch','Mexikanisch','Amerikanisch','Französisch','Sonstige'];
const guessCuisine=n=>/spaghetti|lasagne|carbonara|pesto|bruschetta|penne/i.test(n)?'Italienisch':/curry/i.test(n)?'Asiatisch':/chili|wrap/i.test(n)?'Mexikanisch':/griech/i.test(n)?'Griechisch':/burger/i.test(n)?'Amerikanisch':/quiche/i.test(n)?'Französisch':/suppe|kartoffel|schnitzel|fischst|rahm|pfannkuchen|abendbrot|rührei|haferflocken|nudelsalat|gemüsepfanne/i.test(n)?'Deutsch':'';
const mkRecipe=([name,portions,ings])=>({id:uid(),name,portions,note:'',cuisine:guessCuisine(name),course:guessCourse(name),bid:null,page:'',ings:ings.map(([n,q,u])=>{const e=ingFind(n);return{id:uid(),name:e?e.n:n,q,u,p:e?e.v===1:false}})});
let tplSel=new Set();
function renderTpl(){
  const have=new Set(recipes.map(r=>r.name)),l=ALL_TPL().filter(t=>!have.has(t[0]));
  $('tpl-list').innerHTML=l.length?l.map(t=>`<button type="button" class="tpl ${tplSel.has(t[0])?'on':''}" data-tpl="${esc(t[0])}"><span class="tb">${tplSel.has(t[0])?ic('check',14,3):''}</span><span class="tn">${esc(t[0])}<small>${t[2].length} Zutaten · ${t[1]} Portionen</small></span></button>`).join(''):`<div class="empty"><b>Alles hinzugefügt</b>Du hast schon alle Ideen.</div>`;
  const n=[...tplSel].filter(x=>l.some(t=>t[0]===x)).length;
  $('tpl-ok').textContent=n?`${n} hinzufügen`:'Hinzufügen';$('tpl-ok').disabled=!n;
  $('tpl-all').textContent=n===l.length&&l.length?'Keine auswählen':'Alle auswählen';$('tpl-all').hidden=!l.length;
}
const catOf=x=>x.cat||((ingFind(x.name)||{}).c)||'S';

let shopMode='plan',recId=null,recPort=0;
let panOpen=false;
const catOrder=()=>{const o=[...(settings.ord||'')].filter(c=>CATO.includes(c));return o.concat(CATO.filter(c=>!o.includes(c)))};
const shopFor=x=>x.r&&x.r.length?'für '+x.r.map(esc).join(', '):'';
const nArt=n=>n+' Artikel';
function shopRow(x,store){
  const amt=x.q!=null?`<span class="sa">${esc(fmtAmt(x.q,x.u))}</span>`:'',src=shopFor(x),txt=`<span class="sn"><b>${esc(x.name)}</b>${src?`<small>${src}</small>`:''}</span>${amt}`;
  const box=`<span class="scb">${x.done?ic('check',16,2.8):''}</span>`;
  if(store||x.done)return `<button class="sline${x.done?' done':''}" data-sdone="${x.id}" role="checkbox" aria-checked="${!!x.done}">${box}${txt}</button>`;
  return `<div class="sline"><button class="scx" data-sdone="${x.id}" aria-label="${esc(x.name)} abhaken">${box}</button><button class="sed" data-sedit="${x.id}" aria-label="${esc(x.name)} ändern">${txt}</button></div>`;
}
function panCard(pan){
  if(!pan.length)return'';
  return `<details class="card span" data-pan="1" ${panOpen?'open':''}><summary><span><b>${pan.length} ${pan.length===1?'Zutat':'Zutaten'} noch zu Hause?</b><small>${pan.slice(0,4).map(x=>esc(x.name)).join(', ')}${pan.length>4?' …':''}</small></span>${ic('chevR',18,2)}</summary>${pan.sort((x,y)=>x.name.localeCompare(y.name,'de')).map(x=>`<div class="pline"><span class="sn"><b>${esc(x.name)}</b><small>${[x.q!=null?esc(fmtAmt(x.q,x.u)):'',shopFor(x)].filter(Boolean).join(' ')}</small></span><button data-shave="${x.id}" aria-label="${esc(x.name)} ist da">Da</button><button class="miss" data-smiss="${x.id}" aria-label="${esc(x.name)} fehlt">Fehlt</button></div>`).join('')}${pan.length>1?`<button class="link" data-shaveall="1">Alles da</button>`:''}</details>`;
}
const shopForm=ph=>`<form class="sform" id="sform" autocomplete="off"><input id="sname" type="text" enterkeyhint="done" placeholder="${ph}" aria-label="Artikel"><button aria-label="Hinzufügen">${ic('plus',22,2.2)}</button></form><div class="sug" id="ssug"></div>`;
function oftList(){
  const on=new Set(shop.filter(x=>!x.done).map(x=>x.key||ingKey(x.name)));
  return Object.entries(settings.oft||{}).filter(([k,v])=>v[1]>1&&!on.has(k)).sort((x,y)=>y[1][1]-x[1][1]||x[1][0].localeCompare(y[1][0],'de')).slice(0,8).map(x=>x[1][0]);
}
// Beim Abschließen merken, was gekauft wurde, daraus entsteht „Oft gekauft“
function countBought(l){
  const o=Object.assign({},settings.oft);l.forEach(x=>{const k=x.key||ingKey(x.name);if(k.length<80&&x.name.length<80)o[k]=[x.name,(o[k]?o[k][1]:0)+1]});
  settings.oft=Object.fromEntries(Object.entries(o).sort((x,y)=>y[1][1]-x[1][1]).slice(0,150));saveC();
}
function renderShop(){
  const open=shop.filter(x=>!x.done),done=shop.filter(x=>x.done).sort((x,y)=>(y.at||0)-(x.at||0));
  const must=open.filter(x=>x.p!==true),pan=open.filter(x=>x.p===true),store=shopMode==='store',tot=must.length+done.length;
  const groups=(l,st)=>catOrder().map(c=>{const g=l.filter(x=>catOf(x)===c).sort((x,y)=>x.name.localeCompare(y.name,'de'));return g.length?`<section class="card scat c${c}"><h2><i></i>${CATL[c]}${g.length>1?`<small>${g.length}</small>`:''}</h2>${g.map(x=>shopRow(x,st)).join('')}</section>`:''}).join('');
  let h='';
  if(store){
    setTop('Im Laden','',{back:'Liste'});
    if(!tot)h+=`<div class="empty"><b>Nichts zu kaufen</b>Die Liste ist leer.</div>`;
    else if(!must.length)h+=`<section class="rday sfin"><div class="rdt"><b>Alles im Wagen</b><small>${nArt(done.length)} abgehakt</small></div><div class="rda"><button class="d0b" data-sclear="1">Einkauf abschließen</button></div></section>`;
    else h+=`<div class="sprog"><div><b>Noch ${must.length}</b><span>${done.length} von ${tot}${done.length?'':' im Wagen'}</span>${done.length?'<button data-sclear="1">Abschließen</button>':''}</div><div class="prog" role="progressbar" aria-label="Im Wagen" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${done.length}"><i style="width:${Math.round(done.length/tot*100)}%"></i></div></div>`;
    h+=groups(must,true)+panCard(pan)+shopForm('Noch etwas vergessen?');
    if(done.length)h+=`<div class="sec"><h2>Im Wagen</h2><span class="meta">${done.length}</span></div><div class="card scat">${done.map(x=>shopRow(x,true)).join('')}</div>`;
    if(done.length&&must.length)h+=`<button class="btn" data-sclear="1" style="margin-top:14px">Einkauf abschließen</button><p class="hint" style="text-align:center">Was noch fehlt, bleibt auf der Liste.</p>`;
    if(tot)h+=`<button class="link sord" data-sord="1">Reihenfolge der Bereiche ändern</button>`;
    $('view').innerHTML=h;return;
  }
  setTop('Einkauf','');
  const pend=pendingMeals(),oft=oftList();
  if(must.length)h+=`<section class="rday shero"><div class="rdt"><b>${nArt(must.length)}</b><small>${done.length?`${done.length} schon abgehakt`:'auf deiner Liste'}</small></div><button class="d0b" data-shmode="store">${ic('cart',19,2)} Im Laden starten</button></section>`;
  // Abgehaktes gleich oben löschen, ohne bis ans Ende der Liste zu scrollen
  if(done.length)h+=`<button class="btn" data-sclear="1" style="margin:12px 0 0">${ic('trash',18,2)} ${done.length} ${done.length===1?'abgehakten':'abgehakte'} Artikel löschen</button>`;
  h+=shopForm('Artikel, z. B. 2 Tomaten');
  if(oft.length)h+=`<div class="soft"><small>Oft gekauft</small><div class="frow">${oft.map(n=>`<button type="button" class="chip" data-soft="${esc(n)}">${ic('plus',14,2.4)} ${esc(n)}</button>`).join('')}</div></div>`;
  if(pend.length)h+=`<button class="card spend" data-mtoshop="1"><span class="si">${ic('plate',20,2)}</span><span><b>${pend.length} ${pend.length===1?'Gericht':'Gerichte'} aus dem Essensplan</b><small>Zutaten auf die Liste setzen</small></span>${ic('plus',20,2.2)}</button>`;
  h+=panCard(pan);
  if(!shop.length)h+=`<div class="empty"><b>Die Liste ist leer</b>Schreib oben einen Artikel auf${pend.length?' oder übernimm die Zutaten aus dem Essensplan':''}.</div>${pend.length?'':`<button class="btn" data-nav="meals">${ic('plate',18,2)} Zum Essensplan</button>`}`;
  h+=groups(must,false);
  if(done.length)h+=`<div class="sec"><h2>Abgehakt</h2><span class="meta">${done.length}</span></div><div class="card scat">${done.map(x=>shopRow(x,false)).join('')}</div>`;
  $('view').innerHTML=h;
}
/* Artikel ändern und Reihenfolge der Bereiche (Fenster) */
function renderItem(){
  const x=shop.find(t=>t.id==sheet.id);if(!x)return;
  const big=x.q!=null&&x.q>=1000&&(x.u==='g'||x.u==='ml'),n=x.q==null?'':fmtNum(big?x.q/1000:x.q),u=big?(x.u==='g'?'kg':'l'):x.u||'';
  $('it-body').innerHTML=`<label class="lbl" for="i-name">Artikel</label><input id="i-name" type="text" maxlength="79" value="${esc(x.name)}"><div class="irow"><div><label class="lbl" for="i-q">Menge</label><input id="i-q" type="text" inputmode="decimal" value="${n}" placeholder="–"></div><div><label class="lbl" for="i-u">Einheit</label><select id="i-u"><option value="">Keine</option>${UNITS.map(k=>`<option ${k===u?'selected':''}>${k}</option>`).join('')}</select></div></div><label class="lbl" for="i-cat">Bereich im Laden</label><select id="i-cat">${catOrder().map(c=>`<option value="${c}" ${c===catOf(x)?'selected':''}>${CATL[c]}</option>`).join('')}</select>${x.r&&x.r.length?`<p class="hint">Gebraucht für ${x.r.map(esc).join(', ')}.</p>`:''}<div class="acts"><button type="button" data-sdel="${x.id}">Löschen</button><button type="submit" class="ok">Speichern</button></div>`;
}
function renderOrd(){
  const l=catOrder();
  $('it-body').innerHTML=`<p class="hint" style="margin:0 0 6px">Sortiere die Bereiche so, wie du durch deinen Laden gehst.</p>${l.map((c,i)=>`<div class="oline c${c}"><i></i><span>${CATL[c]}</span><button type="button" data-omv="${c}|-1" ${i?'':'disabled'} aria-label="${CATL[c]} nach oben">${ic('chevL',18,2.2)}</button><button type="button" data-omv="${c}|1" ${i<l.length-1?'':'disabled'} aria-label="${CATL[c]} nach unten">${ic('chevR',18,2.2)}</button></div>`).join('')}<div class="acts"><button type="submit" class="ok">Fertig</button></div>`;
}
$('itform').addEventListener('submit',e=>{
  e.preventDefault();
  if(sheet.mode==='ord'||sheet.mode==='mact'){closeSheet();render();return}
  const x=shop.find(t=>t.id==sheet.id),name=$('i-name').value.trim();if(!x){closeSheet();render();return}
  if(!name){toast('Gib dem Artikel einen Namen.',true);return}
  const t=$('i-q').value.trim(),v=parseFloat(t.replace(',','.'));if(t&&!(v>0)){toast('Die Menge muss eine Zahl sein.',true);return}
  const b=toBase(t?Math.round(v*100)/100:null,$('i-u').value);
  if(name!==x.name){x.name=cap(name);x.key=ingKey(name)}
  x.q=b.q;x.u=b.q==null?'':b.u||'';
  const ct=$('i-cat').value;if(ct!==catOf(x)){x.cat=ct;settings.cats=Object.assign({},settings.cats,{[x.key||ingKey(x.name)]:ct});saveC()}   // gilt künftig für diesen Artikel
  saveS();closeSheet();render();
});
document.addEventListener('toggle',e=>{if(e.target.dataset&&e.target.dataset.pan)panOpen=e.target.open},true);
let recTab='ing',recBack='rcol',recY=0;
function renderRecipe(){
  const r=recOf(recId);
  if(!r){view='recipes';return renderRecipes()}
  if(!recPort)recPort=persDef();
  const f=recPort/(r.portions||1),bkr=bookOf(r),k=Fit.kcalTxt(r),must=r.ings.filter(i=>!i.p),pan=r.ings.filter(i=>i.p),P=n=>n+' '+(n===1?'Portion':'Portionen');
  setTop(r.name,[r.course,r.cuisine].filter(Boolean).join(' · '),{back:{recipes:'Rezepte',meals:'Essensplan'}[recBack]||'Zurück'});
  const row=i=>`<div class="rrow"><span class="rn">${esc(i.name)}</span><span class="ra">${i.q!=null?esc(fmtAmt(Math.round(i.q*f*100)/100,i.u)):'nach Bedarf'}</span></div>`;
  let h=r.img?`<img class="rhero" src="${r.img}" alt="${esc(r.name)}">`:'';
  h+=`<div class="rfacts"><div><b>${k?k.replace(/ kcal$/,'').replace(/^(\S+\.) /,'<i>$1</i> '):'–'}</b><small>kcal pro Portion</small></div><div><b>${rateOk(r)?'★ '+rateTxt(r.rating):'–'}</b><small>Bewertung</small></div><div><b>${r.ings.length}</b><small>${r.ings.length===1?'Zutat':'Zutaten'}</small></div></div>`;
  h+=`<button class="d0b" data-cook="${r.id}|${recPort}">${ic('plate',18,2)} Jetzt kochen</button><div class="frow2"><button class="btn" data-rplan="${r.id}">${ic('cal',17,2)} Einplanen</button><button class="btn" data-rtoshop="1" aria-label="Zutaten auf die Einkaufsliste">${ic('cart',17,2)} Einkaufsliste</button></div>`;
  h+=`<div class="seg" style="margin-top:20px">${[['ing','Zutaten'],['prep','Zubereitung'],['nut','Nährwerte']].map(([t,n])=>`<button data-rtab="${t}" class="${recTab===t?'on':''}" aria-pressed="${recTab===t}">${n}</button>`).join('')}</div>`;
  if(recTab==='ing'){
    h+=`<div class="card"><div class="rport"><span><b>${P(recPort)}</b><small>${recPort===r.portions?'wie im Rezept':'umgerechnet, im Rezept '+r.portions}</small></span><button data-rport="-1" aria-label="Weniger Portionen">${ic('chevL',20,2)}</button><button data-rport="1" aria-label="Mehr Portionen">${ic('chevR',20,2)}</button></div>`;
    if(must.length)h+=`<h3 class="rsub">Zum Einkaufen</h3>`+must.map(row).join('');
    if(pan.length)h+=`<h3 class="rsub">Wahrscheinlich vorrätig</h3>`+pan.map(row).join('');
    h+=(r.ings.length?'':`<p class="hint">Noch keine Zutaten eingetragen.</p>`)+`</div>`;
  }else if(recTab==='prep'){
    const {st,hint}=Koch.lines(r.note);
    h+=st.length?`<div class="card">${st.length>1?`<ol class="rsteps">${st.map((t,i)=>`<li><i>${i+1}</i><span>${esc(t)}</span></li>`).join('')}</ol>`:`<p class="pnote" style="margin:0">${esc(st[0])}</p>`}</div>`:`<div class="card"><p class="hint" style="margin:0">${bkr?`Die Zubereitung steht im Kochbuch${r.page?' auf Seite '+esc(r.page):''}.`:'Noch keine Zubereitung eingetragen. Du kannst sie unter „Rezept bearbeiten“ ergänzen.'}</p></div>`;
    if(hint.length)h+=`<div class="card khint">${hint.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`;
  }else h+=Fit.nutCard(r);
  if(bkr)h+=`<button class="card rsrc" data-rcol="${bkr.id}">${bkr.cover?`<img src="${bkr.cover}" alt="">`:`<span class="si">${ic('book',20,1.8)}</span>`}<span><small>Aus dem Kochbuch</small><b>${esc(bkr.name)}</b><small>${r.page?'Seite '+esc(r.page):'Seite nicht angegeben'}</small></span>${ic('chevR',18,2)}</button>`;
  h+=`<details class="rrate"${ratingKey==='recipe:'+r.id&&ratingTmp!==null?' open':''}><summary class="card"><b>Deine Bewertung</b><span>${rateOk(r)?'★ '+rateTxt(r.rating):'Bewerten'}</span></summary>${ratingBox(r,'Wie hat es geschmeckt?')}</details>`;
  h+=swRow(`data-sugr="${r.id}"`,canSug(r),'Für Vorschläge nutzen',(typeof r.sug!=='boolean'&&!bookSug(bkr)?'Das ganze Buch ist ausgenommen. Hier kannst du dieses Rezept trotzdem erlauben.':canSug(r)?'Der Essensplan darf dieses Rezept vorschlagen.':'Du kannst es weiterhin selbst einplanen.'));
  h+=`<button class="btn" data-redit="${r.id}" style="margin-top:18px">${ic('edit',17,2)} Rezept bearbeiten</button>`;
  $('view').innerHTML=h;
}
let cookId=null,cookPort=2,cookFrom='recipe',cookDone=new Set();
function renderCook(){
  const r=recOf(cookId);
  if(!r){view='recipes';return renderRecipes()}
  const f=cookPort/(r.portions||1);
  setTop(r.name,cookPort+' '+(cookPort===1?'Portion':'Portionen')+(r.cuisine?' · '+r.cuisine:''),{back:{meals:'Essensplan',recipes:'Rezepte',recipe:'Rezept',fit:'Heute'}[cookFrom]});
  const ck=k=>cookDone.has(k);
  let h=r.img?`<img class="rhero small" src="${r.img}" alt="${esc(r.name)}">`:'';
  const bkr=bookOf(r);
  if(bkr)h+=`<div class="card srcbox">${ic('book',18,2)}<div><b>${esc(bkr.name)}</b><small>${r.page?'Seite '+esc(r.page):'Seite nicht angegeben'}${r.note?'':' · Zubereitung steht im Kochbuch'}</small></div></div>`;
  const {st:steps,hint}=Koch.lines(r.note),run=Koch.mine(r);
  h=(run?'':h)+Koch.html(r);
  if(run)h+=`<details class="kdet" data-kd="full" ${Koch.op('full')}><summary class="card">Zutaten und Zubereitung</summary>`;
  h+=`<div class="sec"><h2>Zutaten</h2><span class="meta">${r.ings.filter(i=>ck('i'+i.id)).length}/${r.ings.length}</span></div>`;
  h+=r.ings.map(i=>`<button class="crow ${ck('i'+i.id)?'done':''}" data-cdone="i${i.id}"><span class="cb">${ck('i'+i.id)?ic('check',14,3):''}</span><span class="rn">${esc(i.name)}</span><span class="ra">${i.q!=null?esc(fmtAmt(Math.round(i.q*f*100)/100,i.u)):'nach Bedarf'}</span></button>`).join('');
  if(steps.length){h+=`<div class="sec"><h2>Zubereitung</h2></div>`+steps.map((t,k)=>`<button class="crow step ${ck('s'+k)?'done':''}" data-cdone="s${k}"><span class="cb">${ck('s'+k)?ic('check',14,3):k+1}</span><span class="rn">${esc(t)}</span></button>`).join('')}
  else if(!bkr)h+=`<div class="empty" style="padding:12px">Noch keine Zubereitung hinterlegt. Du kannst sie beim Bearbeiten des Rezepts eintragen.</div>`;
  if(hint.length)h+=`<div class="card khint">${hint.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`;
  h+=`<div class="sec"><h2>Nährwerte</h2></div>`+Fit.nutCard(r);
  if(run)h+='</details>';
  h+=ratingBox(r,'Wie hat es geschmeckt?');
  h+=`<button class="btn" data-redit="${r.id}" style="margin-top:18px">Rezept bearbeiten</button>`;
  $('view').innerHTML=h;
}
function updateShopSug(){
  const el=$('ssug'),inp=$('sname');if(!el||!inp)return;
  const p=parseShopText(inp.value);
  const l=p.name.length>=1?ingSuggest(p.name):[];
  el.innerHTML=l.map(e=>`<button type="button" data-ssug="${esc(e.n)}">${esc(e.n)}<small>${e.u}</small></button>`).join('');
}

/* Rezept bearbeiten (Sheet) */
let sheetIngs=[];
function renderIngs(){
  $('r-ings').innerHTML=sheetIngs.length?sheetIngs.map((i,k)=>`<div class="ing"><input type="number" step="any" inputmode="decimal" data-iq="${k}" value="${i.q==null?'':i.q}" placeholder="–" aria-label="Menge ${esc(i.name)}"><select data-iu="${k}" aria-label="Einheit ${esc(i.name)}"><option value="">–</option>${UNITS.map(u=>`<option ${u===i.u?'selected':''}>${u}</option>`).join('')}</select><span class="iname">${esc(i.name)}</span><button type="button" class="pv ${i.p?'on':''}" data-ip="${k}" aria-pressed="${i.p}" title="Umschalten">${i.p?'Vorrat':'Kaufen'}</button><button type="button" class="ix" data-ix="${k}" aria-label="Entfernen">${ic('x',16,2)}</button></div>`).join(''):`<div class="hint">Noch keine Zutaten.</div>`;
}
function updateIngSug(){
  const el=$('r-sug');if(!el)return;
  const q=parseShopText($('r-iname').value).name;
  el.innerHTML=(q.length>=1?ingSuggest(q):[]).map(e=>`<button type="button" data-rsug="${esc(e.n)}">${esc(e.n)}<small>${e.u}</small></button>`).join('');
}
const FRAC={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125};
function parseIngLine(line){
  let t=String(line).replace(/^[\s\-–•*·\u2022]+/,'').trim();if(!t)return null;
  t=t.replace(/(\d)\s*([½¼¾⅓⅔⅛])/g,(m,a,f)=>String(+a+FRAC[f])).replace(/([½¼¾⅓⅔⅛])/g,(m,f)=>String(FRAC[f]));
  t=t.replace(/(\d+)\s+(\d+)\/(\d+)/g,(m,a,b,c)=>String(+a+b/c)).replace(/(\d+)\/(\d+)/g,(m,b,c)=>String(+b/+c));
  t=t.replace(/^(\d+(?:[.,]\d+)?)\s*[-–]\s*\d+(?:[.,]\d+)?/,'$1');          // „2-3“ zählt als 2
  t=t.replace(/\([^)]*\)/g,' ').split(/[,;]/)[0].replace(/\s+/g,' ').trim();    // Klammern und Zusätze nach dem Komma weglassen
  if(!t)return null;
  const ps=parseShopText(t);if(!ps.name)return null;
  const e=ingFind(ps.name);let u=ps.u;if(!u&&ps.q!=null&&e)u=e.u;
  return{id:uid(),name:e?e.n:cap(ps.name),q:ps.q==null?null:Math.round(ps.q*100)/100,u:u||'',p:e?e.v===1:false};
}
function addIngLines(text){
  const l=String(text).split(/\n+/).map(parseIngLine).filter(Boolean);
  l.forEach(i=>sheetIngs.push(i));if(l.length){renderIngs();updateIngSug()}return l.length;
}
function addIngFromInputs(){
  const raw=$('r-iname').value.trim();if(!raw)return false;
  const ps=parseShopText(raw);let q=null,u=$('r-iu').value;
  const qv=$('r-iq').value.trim().replace(',','.');
  if(qv!==''&&!isNaN(parseFloat(qv)))q=parseFloat(qv);
  else if(ps.q!=null){q=ps.q;if(ps.u)u=ps.u}
  const e=ingFind(ps.name);
  if(!u&&q!=null&&e)u=e.u;
  sheetIngs.push({id:uid(),name:e?e.n:cap(ps.name),q,u:u||'',p:e?e.v===1:false});
  $('r-iname').value='';$('r-iq').value='';$('r-iu').value='';
  renderIngs();updateIngSug();return true;
}

/* ---------- Fenster von unten (Gericht, Rezept, Rezeptideen) ---------- */
let sheet={mode:null,id:null},sheetCover='',sheetImg='';
function renderRImg(){
  $('r-prev').innerHTML=sheetImg?`<img src="${sheetImg}" alt="Foto">`:`<span>${ic('plate',30,1.6)}<small>Noch kein Foto</small></span>`;
  $('r-rm').hidden=!sheetImg;$('r-pick').textContent=sheetImg?'Anderes Foto wählen':'Foto wählen';
}
$('r-file').addEventListener('change',async e=>{
  const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
  try{sheetImg=await coverFromFile(f,560,0.7);renderRImg()}catch(err){toast('Das Bild konnte nicht geladen werden.',true)}
});
function renderCover(){
  $('b-prev').innerHTML=sheetCover?`<img src="${sheetCover}" alt="Cover">`:`<span>${ic('book',34,1.6)}<small>Noch kein Cover</small></span>`;
  $('b-rm').hidden=!sheetCover;$('b-pick').textContent=sheetCover?'Anderes Bild wählen':'Cover-Bild wählen';
}
function shrinkData(url,S,q){
  return new Promise(res=>{
    const im=new Image();im.onerror=()=>res(url);
    im.onload=()=>{const sc=Math.min(1,S/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const n=c.toDataURL('image/jpeg',q);res(n.length<url.length?n:url)};
    im.src=url;
  });
}
async function shrinkImages(){
  const before=usedMB();let n=0;
  for(const r of recipes){if(r.img&&r.img.length>40000){r.img=await shrinkData(r.img,480,0.6);n++}}
  for(const b of books){if(b.cover&&b.cover.length>30000){b.cover=await shrinkData(b.cover,320,0.6);n++}}
  saveX();saveB();render();
  toast(n?`Fotos verkleinert: ${before.toFixed(1).replace('.',',')} MB → ${usedMB().toFixed(1).replace('.',',')} MB`:'Es gab nichts zu verkleinern.',true);
}
function coverFromFile(f,S=360,q=0.7){
  return new Promise((res,rej)=>{
    const fr=new FileReader();
    fr.onerror=rej;
    fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
      const sc=Math.min(1,S/Math.max(im.width,im.height)),c=document.createElement('canvas');
      c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
      c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',q))};im.src=fr.result};
    fr.readAsDataURL(f);
  });
}
$('b-file').addEventListener('change',async e=>{
  const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
  try{sheetCover=await coverFromFile(f,360,0.7);renderCover()}catch(err){toast('Das Bild konnte nicht geladen werden.',true)}
});
$('fitform').addEventListener('change',e=>Train.change(e.target));
$('fitform').addEventListener('submit',e=>{e.preventDefault();Fit.submit()});
$('view').addEventListener('pointermove',Fit.hover);$('view').addEventListener('pointerdown',Fit.hover);$('fitform').addEventListener('pointermove',Fit.hover);$('fitform').addEventListener('pointerdown',Fit.hover);
$('sugform').addEventListener('submit',e=>{e.preventDefault();const n=sugN,c=new Set(sugCu),mr=sugMin,mn=sugMain;closeSheet();suggestWeek(n,c,mr,mn)});
document.addEventListener('submit',async e=>{
  if(e.target.id!=='syform')return;
  e.preventDefault();
  const m=$('sy-mail').value.trim(),p=$('sy-pw').value;if(!m||!p)return;
  $('sy-msg').textContent='Anmeldung läuft …';
  const err=await Sync.login(m,p);
  if(err){const el=$('sy-msg');if(el)el.textContent=err;return}
  render();toast('Angemeldet. Die Daten werden abgeglichen.',true);
});
$('bform').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('b-name').value.trim();if(!name)return;
  if(sheet.id){const x=books.find(q=>q.id==sheet.id);if(x){x.name=name;x.cover=sheetCover}}
  else{const n={id:uid(),name,cover:sheetCover};books.push(n);recCol=String(n.id)}
  saveB();const isNew=!sheet.id;closeSheet();if(isNew){view='rcol'}render();
});
function openSheet(mode,id,pre){
  sheet={mode,id:id||null};
  $('tplform').hidden=mode!=='tpl';$('mform').hidden=mode!=='meal';$('rform').hidden=mode!=='recipe';$('bform').hidden=mode!=='book';$('sugform').hidden=mode!=='sug';$('fitform').hidden=mode!=='fit';$('itform').hidden=!['item','ord','mact'].includes(mode);
  if(mode==='item'){$('sh-title').textContent='Artikel ändern';renderItem()}
  else if(mode==='mact')renderMealAct();
  else if(mode==='ord'){$('sh-title').textContent='Reihenfolge im Laden';renderOrd()}
  else if(mode==='sug'){
    $('sh-title').textContent='Abendessen vorschlagen';renderSug();
  }else if(mode==='tpl'){
    $('sh-title').textContent='Rezeptideen';tplSel=new Set();renderTpl();
  }else if(mode==='meal'){
    const x=id?meals.find(q=>q.id==id):null;
    $('sh-title').textContent=x?'Gericht bearbeiten':'Gericht planen';
    $('m-date').value=x?x.date:((pre&&pre.date)||today());
    $('m-slot').value=x?x.slot:((pre&&pre.slot)||'A');
    mealSel=x?{rid:x.rid&&recOf(x.rid)?x.rid:null,title:x.title,portions:x.portions||persDef()}:{rid:null,title:'',portions:persDef()};
    const pr=!x&&pre&&pre.rid?recOf(pre.rid):null;if(pr){mealSel={rid:pr.id,title:pr.name,portions:view==='recipe'&&recPort?recPort:persDef()};Object.keys(mealF).forEach(k=>mealF[k]='')}
    $('m-q').value=x&&!mealSel.rid?x.title:pr?pr.name:'';
    $('m-del').hidden=!x;renderMealPick();
  }else if(mode==='book'){
    const x=id?books.find(q=>q.id==id):null;
    $('sh-title').textContent=x?'Kochbuch bearbeiten':'Kochbuch hinzufügen';
    $('b-name').value=x?x.name:'';sheetCover=x?x.cover||'':'';$('b-del').hidden=!x;renderCover();
  }else if(mode==='recipe'){
    const x=id?recipes.find(q=>q.id==id):null;
    $('sh-title').textContent=x?'Rezept bearbeiten':'Neues Rezept';
    $('r-name').value=x?x.name:'';$('r-port').value=x?x.portions:persDef();$('r-note').value=x?x.note||'':'';sheetImg=x?x.img||'':'';renderRImg();
    $('r-cuisine').innerHTML='<option value="">Keine Angabe</option>'+CUISINES.map(c=>`<option>${c}</option>`).join('');$('r-cuisine').value=x?x.cuisine||'':'';
    $('r-course').innerHTML='<option value="">Keine Angabe</option>'+COURSES.map(c=>`<option>${c}</option>`).join('');$('r-course').value=x?x.course||'':'';
    $('r-book').innerHTML='<option value="">Kein Kochbuch</option>'+books.map(b=>`<option value="${b.id}">${esc(b.name)}</option>`).join('');
    $('r-book').value=x?(x.bid||''):((pre&&pre.bid)||'');$('r-page').value=x?x.page||'':'';
    $('r-paste').value='';$('r-page').placeholder='Seite';
    if(!x&&pre&&pre.bid){const last=recipes.filter(r=>r.bid===pre.bid).pop();if(last){$('r-cuisine').value=last.cuisine||'';$('r-course').value=last.course||'';if(last.page)$('r-page').placeholder='zuletzt S. '+last.page}}
    $('r-iu').innerHTML='<option value="">Einheit</option>'+UNITS.map(u=>`<option>${u}</option>`).join('');
    $('r-iname').value='';$('r-iq').value='';
    sheetIngs=x?x.ings.map(i=>({...i})):[];renderIngs();updateIngSug();
    $('r-del').hidden=!x;
  }
  $('sheet').hidden=false;document.body.classList.add('lock');
  if(!id&&mode!=='fit'&&mode!=='ord'&&!(pre&&pre.rid))setTimeout(()=>{try{if(!$('sheet').hidden&&!$('sheet').contains(document.activeElement))$(mode==='recipe'?'r-name':mode==='meal'?'m-q':'tpl-ok').focus()}catch(e){}},60);
}
function closeSheet(){const wasFit=sheet.mode==='fit';$('sheet').hidden=true;document.body.classList.remove('lock');sheet={mode:null,id:null};if(wasFit)Fit.closed()}
$('sh-x').innerHTML=ic('x',18,2);
$('tplform').addEventListener('submit',e=>{
  e.preventDefault();
  const have=new Set(recipes.map(r=>r.name)),add=ALL_TPL().filter(t=>tplSel.has(t[0])&&!have.has(t[0]));
  if(!add.length)return;
  snap.last=snap();recipes=recipes.concat(add.map(mkRecipe));saveX();closeSheet();recCol='own';view='rcol';render();
  toast(add.length+' '+(add.length===1?'Rezept':'Rezepte')+' hinzugefügt');
});
$('mform').addEventListener('submit',e=>{
  e.preventDefault();
  const date=$('m-date').value;if(!date)return;
  const typed=$('m-q').value.trim();
  const sel=mealSel.rid?mealSel:{rid:null,title:typed||mealSel.title,portions:null};
  if(!sel.rid&&!sel.title)return;
  const f={date,slot:$('m-slot').value,rid:sel.rid||null,title:sel.title,portions:sel.rid?sel.portions:null};
  let note='';
  if(sheet.id){
    const x=meals.find(q=>q.id==sheet.id);
    if(x){const was=Object.assign({},x);Object.assign(x,f);note=adjustList(was,x)}
  }else{meals.push(Object.assign({id:uid(),listed:false},f));Coins.did('plan')}
  saveM();closeSheet();focusMeal(date);render();
  if(note)toast(note,true);
});
$('rform').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('r-name').value.trim();if(!name)return;
  addIngFromInputs();
  const r={name,portions:Math.max(1,Math.min(50,parseInt($('r-port').value,10)||2)),note:$('r-note').value.trim(),cuisine:$('r-cuisine').value,course:$('r-course').value,img:sheetImg,bid:$('r-book').value?+$('r-book').value:null,page:$('r-page').value.trim(),ings:sheetIngs.map(i=>({...i}))};
  if(sheet.id){const x=recipes.find(q=>q.id==sheet.id);if(x)Object.assign(x,r);recPort=0}
  else{const n=Object.assign({id:uid()},r);recipes.push(n);recId=n.id;recPort=0;view='recipe';Coins.did('rec');window.scrollTo(0,0)}
  saveX();closeSheet();render();
});

/* ---------- Eingaben und Klicks ---------- */
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('sheet').hidden)closeSheet();
  if(e.key==='Enter'&&e.target&&e.target.id==='r-iname'){e.preventDefault();addIngFromInputs()}
});
document.addEventListener('click',e=>{
  if(e.target.classList&&e.target.classList.contains('bd')){closeSheet();return}
  const b=e.target.closest('button');if(!b)return;
  const D=b.dataset;
  if(b.id==='fab'){const f=fabInfo();if(f)openSheet(f[0],null,f[0]==='recipe'&&view==='rcol'&&/^\d+$/.test(String(recCol))?{bid:+recCol}:null);return}
  if(D.f!==undefined){Fit.click(D.f);return}
  // Fenster
  if(D.ip!==undefined){const i=sheetIngs[+D.ip];if(i){i.p=!i.p;renderIngs()}return}
  if(D.ix!==undefined){sheetIngs.splice(+D.ix,1);renderIngs();return}
  if(D.rsug){$('r-iname').value=D.rsug;const g=ingFind(D.rsug);if(g)$('r-iu').value=g.u;$('r-sug').innerHTML='';$('r-iq').focus();return}
  if(D.radd){addIngFromInputs();return}
  if(D.tpl!==undefined){if(tplSel.has(D.tpl))tplSel.delete(D.tpl);else tplSel.add(D.tpl);renderTpl();return}
  if(D.tplall){const have=new Set(recipes.map(r=>r.name)),l=ALL_TPL().filter(t=>!have.has(t[0]));tplSel=tplSel.size>=l.length?new Set():new Set(l.map(t=>t[0]));renderTpl();return}
  if(D.sugmain!==undefined){sugMain=D.sugmain==='1';renderSug();return}
  if(D.sugmin!==undefined){sugMin=+D.sugmin;renderSug();return}
  if(D.rtsave){const r=recOf(+D.rtsave);if(r&&ratingTmp!==null){r.rating=Math.round(Math.max(1,Math.min(10,ratingTmp))*10)/10;saveX();toast('Bewertung gespeichert: '+rateTxt(r.rating),true);ratingTmp=null;render()}return}
  if(D.rtclear){const r=recOf(+D.rtclear);if(r){delete r.rating;saveX();ratingTmp=null;render()}return}
  if(D.sugn){sugN+=+D.sugn;renderSug();return}
  if(D.sugcu){sugCu.has(D.sugcu)?sugCu.delete(D.sugcu):sugCu.add(D.sugcu);renderSug();return}
  if(D.mfilt){mealFilt=!mealFilt;renderMealPick();return}
  if(D.mf){const[k,v]=D.mf.split('|');mealF[k]=v;renderMealPick();return}
  if(D.mrec){const r=recOf(+D.mrec);if(r){mealSel={rid:r.id,title:r.name,portions:persDef()};$('m-q').value=r.name;renderMealPick()}return}
  if(D.mfree){mealSel={rid:null,title:$('m-q').value.trim(),portions:null};renderMealPick();return}
  if(D.mport){mealSel.portions=Math.max(1,Math.min(50,mealSel.portions+(+D.mport)));renderMealPick();return}
  if(D.mdel){const id=+sheet.id;closeSheet();let t='';destructive('',()=>{const m=meals.find(q=>q.id===id);if(m)t=adjustList(m,null);meals=meals.filter(q=>q.id!==id);saveM()});toast('Gericht gelöscht'+(t?'. '+t:''));return}
  if(D.rpaste){const n=addIngLines($('r-paste').value);if(n){$('r-paste').value='';toast(n+' '+(n===1?'Zutat':'Zutaten')+' übernommen. Prüfe Menge und „Kaufen/Vorrat“ unten.',true)}else toast('Keine Zutaten erkannt. Eine Zutat pro Zeile, z. B. „200 g Reis“.',true);return}
  if(D.rpick){$('r-file').click();return}
  if(D.rrm){sheetImg='';renderRImg();return}
  if(D.bpick){$('b-file').click();return}
  if(D.brm){sheetCover='';renderCover();return}
  if(D.bdel){const id=+sheet.id;closeSheet();destructive('Kochbuch gelöscht (die Rezepte bleiben bei „Eigene Rezepte“)',()=>{books=books.filter(q=>q.id!==id);recipes.forEach(r=>{if(r.bid===id)r.bid=null});saveB();saveX();view='recipes'});return}
  if(D.newr){openSheet('recipe',null,view==='rcol'&&/^\d+$/.test(String(recCol))?{bid:+recCol}:null);return}
  if(D.rdel){const id=+sheet.id;closeSheet();destructive('Rezept gelöscht',()=>{recipes=recipes.filter(q=>q.id!==id);saveX();if(view==='recipe')view='rcol'});return}
  if(D.close){closeSheet();return}
  // Navigation
  if(D.nav){if(D.nav==='fit'){if(view==='train')view='fit';Fit.home()}else go(D.nav);return}
  if(D.go){go(D.go);return}
  if(D.back){if(view==='train'||view==='fit')Fit.home();else if(view==='games')go(Learn.from());else if(view==='shop'){shopMode='plan';go('shop')}else if(view==='cook')go(cookFrom);else if(view==='recipe'){const y=recY;go(recBack);window.scrollTo(0,y)}else go('recipes');return}
  if(D.rcol){recCol=D.rcol;recGang='';recCui='';filtOpen=false;sugEdit=false;go('rcol');return}
  if(D.sugb){const b=books.find(q=>String(q.id)===D.sugb);if(b){if(b.nosug)delete b.nosug;else b.nosug=true;saveB();render()}return}
  if(D.sugr){const r=recOf(+D.sugr);if(r){toggleSug(r);render()}return}
  if(D.sugedit){sugEdit=!sugEdit;window.scrollTo(0,0);render();return}
  if(D.rtab){const y=window.scrollY;recTab=D.rtab;render();window.scrollTo(0,y);return}
  if(D.ridea){ideaN++;render();return}
  if(D.rplan){openSheet('meal',null,{rid:+D.rplan});return}
  if(D.bnew){openSheet('book');return}
  if(D.bedit){openSheet('book',D.bedit);return}
  if(D.ma){mealAct(D.ma);return}
  if(D.mact){openSheet('mact',D.mact);return}
  if(D.cook){if(sheet.mode)closeSheet();const[i,p]=D.cook.split('|');cookId=+i;cookPort=+p||2;cookFrom=['meals','recipes','fit'].includes(view)?view:'recipe';cookDone=new Set();Koch.enter();go('cook');return}
  if(D.ko){Koch.click(D.ko);return}
  // Startseite
  if(D.nact){const i=D.nact.lastIndexOf('|'),id=D.nact.slice(0,i),a=(nudgeActs[id]||[])[+D.nact.slice(i+1)];if(a){if(a.done)nHide(id);a.run()}render();return}
  if(D.nx){nHide(D.nx)}
  else if(D.nlater){nLater(D.nlater,+D.nms||0)}
  // Essen
  else if(D.mwk){mealStart=D.mwk==='reset'?null:addDays(mealFrom(),7*(+D.mwk))}
  else if(D.madd){const[d,sl]=D.madd.split('|');openSheet('meal',null,{date:d,slot:sl});return}
  else if(D.medit){openSheet('meal',D.medit);return}
  else if(D.mtoshop){mealsToShop();return}
  else if(D.mcopy){const mon=mealFrom(),pv=meals.filter(m=>m.date>=addDays(mon,-7)&&m.date<mon);snap.last=snap();pv.forEach(m=>meals.push(Object.assign({},m,{id:uid(),date:addDays(m.date,7),listed:false})));if(pv.length)Coins.did('plan');saveM();render();toast('Vorwoche übernommen: '+pv.length+' '+(pv.length===1?'Gericht':'Gerichte'));return}
  else if(D.mgo){focusMeal(D.mgo);go('meals');return}
  else if(D.msuggest){openSuggest();return}
  else if(D.mtpl){openSheet('tpl');return}
  else if(D.tplopen){openSheet('tpl');return}
  else if(D.ropen){recId=+D.ropen;{const rr=recOf(recId);recBack=view==='recipes'?'recipes':'rcol';recY=window.scrollY;if(rr&&view!=='rcol')recCol=rr.bid?String(rr.bid):'own'}recPort=0;recTab='ing';view='recipe';window.scrollTo(0,0)}
  else if(D.rport){recPort=Math.max(1,Math.min(50,recPort+(+D.rport)))}
  else if(D.rtoshop){const r=recOf(recId);if(r)recipeToShop(r,recPort||r.portions);return}
  else if(D.redit){openSheet('recipe',D.redit);return}
  else if(D.rsample){snap.last=snap();recipes=recipes.concat(makeSamples());saveX();render();toast('Beispielrezepte geladen');return}
  // Einkauf
  else if(D.shmode){shopMode=D.shmode;window.scrollTo(0,0)}
  else if(D.sedit){openSheet('item',D.sedit);return}
  else if(D.sord){openSheet('ord');return}
  else if(D.omv){const[c,d]=D.omv.split('|'),l=catOrder(),i=l.indexOf(c),j=i+ +d;if(l[j]){[l[i],l[j]]=[l[j],l[i]];settings.ord=l.join('');saveC();renderOrd();const n=document.querySelector(`[data-omv="${D.omv}"]`);if(n&&!n.disabled)n.focus()}return}
  else if(D.soft){const e=ingFind(D.soft);addToShop(D.soft,null,'',false,'');saveS();render();toast((e?e.n:D.soft)+' steht auf der Liste',true);return}
  else if(D.shgo){shopMode=D.shgo;go('shop');return}
  else if(D.shave){destructive('Als vorhanden abgehakt',()=>{shop=shop.filter(t=>t.id!=D.shave);saveS()});return}
  else if(D.smiss){const x=shop.find(t=>t.id==D.smiss);if(x){x.p=false;saveS()}}
  else if(D.shaveall){destructive('Alle als vorhanden abgehakt',()=>{shop=shop.filter(t=>t.p!==true||t.done);saveS()});return}
  else if(D.filt){filtOpen=!filtOpen}
  else if(D.gang!==undefined){recGang=D.gang}
  else if(D.cui!==undefined){recCui=D.cui}
  else if(D.ssug){const inp=$('sname'),txt=inp.value.trim(),pr=parseShopText(txt);inp.value=txt.slice(0,txt.length-pr.name.length)+D.ssug;updateShopSug();inp.focus();return}
  else if(D.sdone){const x=shop.find(t=>t.id==D.sdone);if(!x){render();return}x.done=!x.done;if(x.done)x.at=Date.now();else delete x.at;saveS()}
  else if(D.sdel){if(sheet.mode)closeSheet();destructive('Artikel entfernt',()=>{shop=shop.filter(t=>t.id!=D.sdel);saveS()});return}
  else if(D.sclear){const l=shop.filter(t=>t.done);destructive(shopMode==='store'?'Einkauf abgeschlossen':'Abgehakte entfernt',()=>{if(l.length)Coins.did('shop');countBought(l);shop=shop.filter(t=>!t.done);saveS();if(shopMode==='store'){shopMode='plan';window.scrollTo(0,0)}});return}
  // Sicherung
  else if(D.bdl){downloadBackup();return}
  else if(D.bcopy){copyBackup();return}
  else if(D.bfile){$('bfile').click();return}
  else if(D.rfile){$('rfile').click();return}
  else if(D.rapply){applyRecipeImport();return}
  else if(D.rcancel){recImport=null}
  else if(D.bapply){applyImport();return}
  else if(D.bcancel){pendingImport=null}
  else if(D.syconfirm){Sync.confirmDeletes();return}
  else if(D.syrestore){Sync.restoreMissing();return}
  else if(D.sykeep){Sync.keepLocal();return}
  else if(D.shrink){shrinkImages();return}
  else if(D.sysync){Sync.sync();toast('Abgleich gestartet.',true);return}
  else if(D.sylogout){Sync.logout();backupMsg='';render();toast('Abgemeldet. Die Daten bleiben auf diesem Handy.',true);return}
  else if(D.pers){setSetting('persons',settings.persons+(+D.pers));return}
  else if(D.cdone){cookDone.has(D.cdone)?cookDone.delete(D.cdone):cookDone.add(D.cdone)}
  else return;
  render();
});
document.addEventListener('submit',e=>{
  if(e.target.id!=='sform')return;
  e.preventDefault();const v=$('sname').value.trim();if(!v)return;
  const ps=parseShopText(v);addToShop(ps.name,ps.q,shopUnit(ps),false,'');saveS();render();$('sname').focus({preventScroll:true});
});
document.addEventListener('change',e=>{
  if(e.target.id==='sh-a'||e.target.id==='sh-b'){Shots.change(e.target);return}
  const t=e.target;if(!t.dataset)return;
  if(t.dataset&&t.dataset.kg){Koch.change(t);return}
  if(t.dataset&&t.dataset.sortsel){const k=t.dataset.sortsel;if(k==='sortB'||k==='sortR'){settings[k]=t.value;saveC();render()}return}
  if(t.dataset.iu!==undefined){const i=sheetIngs[+t.dataset.iu];if(i)i.u=t.value}
  else if(t.dataset.set)setSetting(t.dataset.set,t.value);
  else if(t.id==='ri-target'&&recImport)recImport.target=t.value;
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.closest&&t.closest('#fitform'))Fit.input(t);
  else if(t.dataset&&t.dataset.r!==undefined)Train.input(t);
  else if(t.dataset&&t.dataset.kf)Koch.input(t);
  else if(t.id==='sname')updateShopSug();
  else if(t.id==='r-iname')updateIngSug();
  else if(t.id==='rt-range'){ratingTmp=Math.round(parseFloat(t.value)*10)/10;$('rt-val').innerHTML=rateTxt(ratingTmp)+' <small>von 10</small>';const sb=$('rt-save');if(sb)sb.disabled=false}
  else if(t.id==='rsearch'){recQ=t.value;updateRecSearch()}
  else if(t.id==='m-q')renderMealPick();
  else if(t.dataset&&t.dataset.iq!==undefined){const i=sheetIngs[+t.dataset.iq];if(i){const v=t.value.replace(',','.');i.q=v===''||isNaN(parseFloat(v))?null:parseFloat(v)}}
});

/* ---------- Start ---------- */
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakeLock(needLock());Koch.visible();Guide.visible(document.hidden)});
render();
async function hydrateImages(){
  idbAvail=await imgDB.open();
  const jobs=[];
  recipes.forEach(r=>{if(r.img==='idb'){const k='r:'+r.id;pendKeys.add(k);r.img='';jobs.push([k,r,'img'])}});
  books.forEach(b=>{if(b.cover==='idb'){const k='b:'+b.id;pendKeys.add(k);b.cover='';jobs.push([k,b,'cover'])}});
  const miss=[];
  for(const [k,it,f] of jobs){
    const v=idbAvail?await imgDB.get(k):null;
    if(v){it[f]=v;imgConf.set(k,v)}else miss.push(k);
    pendKeys.delete(k);
  }
  imagesReady=true;Fit.images();
  if(miss.length){try{Sync.markMissing(miss)}catch(e){}}
  render();
  doSyncImages();
  Sync.start();
}
hydrateImages();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
