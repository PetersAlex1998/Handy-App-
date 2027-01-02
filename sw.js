const C='alltag-v76',F=['./','index.html','style.css','app.js','catalog.js','catalog2.js','sync.js','nutrition.js','workout.js','coach.js','koch.js','fit.js','train.js','gym.js','guide.js','mix.js','quiz.js','quiz2.js','quiz3.js','learn.js','words.js','games.js','shots.js','forecast.js','coins.js','manifest.json','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','fonts/poppins-400.woff2','fonts/poppins-500.woff2','fonts/poppins-600.woff2','fonts/poppins-600i.woff2','fonts/poppins-700.woff2','fonts/poppins-700i.woff2'];
// Bilder der Übungen ändern sich selten: eigener Speicher, der neue Versionen überlebt
const B='alltag-bilder-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==B).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;   // Datenabgleich nie abfangen
  if(u.pathname.includes('/img/')){e.respondWith(caches.open(B).then(c=>c.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r&&r.status===200)c.put(e.request,r.clone()).catch(()=>{});return r}))));return}
  e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{})}return r}).catch(()=>caches.match(e.request)));
});
