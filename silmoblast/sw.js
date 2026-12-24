// Hors connexion : réseau d'abord, copie locale sinon. Musiques : copie locale d'abord.
const C='silmoblast-3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','jeu.js','jeu.css','manifest.json','icone.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('silmo')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  e.respondWith(u.pathname.includes('/musique/')?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
