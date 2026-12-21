const CACHE='nightx-store-v5';
const CORE=['./','index.html','catalogo.json','manifest.webmanifest','assets/img/img-da257230b3d7.webp','assets/img/img-47949f9b143a.webp','assets/img/img-c16a7399971a.webp','assets/img/img-af2c3a967b34.webp','assets/og-nightx.jpg','assets/icon-192.png','assets/icon-512.png','assets/icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(!req.url.startsWith(self.registration.scope))return;
  if(req.mode==='navigate'||url.pathname.endsWith('/catalogo.json')){
    e.respondWith(fetch(req).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy));return r}).catch(()=>caches.match(req).then(r=>r||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return r})));
});