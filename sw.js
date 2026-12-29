// L'app marche sans réseau : la copie gardée s'affiche, la nouvelle version est prise en arrière-plan pour l'ouverture suivante.
const C='joutes-1',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('joutes-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
  const k=e.request.mode==='navigate'?'./':e.request;
  const neuf=caches.open(C).then(async c=>{const r=await fetch(e.request.mode==='navigate'?new Request('./',{cache:'no-cache'}):e.request);if(r.ok)await c.put(k,r.clone());return r});
  e.waitUntil(neuf.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(k)).then(r=>r||neuf));
});
