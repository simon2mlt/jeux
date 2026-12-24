// Hors connexion : réseau d'abord (sans passer par le cache de 10 min de GitHub), copie locale sinon. Musiques : copie locale d'abord.
const C='silmoblast-4',F=['./','jeu.js','jeu.css','manifest.json','icone.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>r.ok&&c.put(f,r))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const v=(await caches.keys()).filter(k=>k.startsWith('silmo')&&k!==C);
  const n=await caches.open(C);for(const k of v){const o=await caches.open(k);for(const q of await o.keys())if(q.url.includes('/musique/'))await n.put(q,await o.match(q));await caches.delete(k)}
  await self.clients.claim();if(v.length)for(const c of await self.clients.matchAll({type:'window'}))if(c.url.startsWith(self.registration.scope))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
  const net=c=>fetch(e.request.mode==='navigate'?new Request(e.request.url,{cache:c}):new Request(e.request,{cache:c})).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(x=>x.put(e.request,k))}return r});
  e.respondWith(u.pathname.includes('/musique/')?caches.match(e.request).then(r=>r||net('default')):net('no-cache').catch(()=>caches.match(e.request,{ignoreSearch:true})))});
