// Hors connexion : réseau d'abord pour le jeu, copie locale d'abord pour les sons et les polices, qui ne changent pas.
const C='silmotiles-1',F=['./','jeu.css','etat.js','partitions.js','charte.js','audio.js','morceaux.js','importer.js','rendu.js','jeu.js','ecrans.js','manifest.json','icone.png','sons/piano.js','sons/orchestre.js','polices/montserrat-latin-900-normal.woff2','polices/montserrat-latin-800-normal.woff2','polices/poppins-latin-500-normal.woff2','polices/poppins-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('silmotiles-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}),loc=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(/\/(sons|polices)\//.test(u.pathname)?loc().then(r=>r||net()):net().catch(loc))});
