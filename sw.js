/* página de inicio: guarda solo sus propios archivos. Cada juego tiene su propia copia sin conexión. */
const CACHE='inicio-v2',FILES=['./','index.html','ideas.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png'];
const MINE=new Set(FILES.map(f=>new URL(f,self.registration.scope).pathname));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('inicio-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!MINE.has(u.pathname))return; // lo demás (los juegos) no se toca
  e.respondWith((async()=>{try{const r=await fetch(e.request);if(r.ok){const c=await caches.open(CACHE);c.put(e.request,r.clone());}return r;}catch(x){return (await caches.match(e.request,{ignoreSearch:true}))||(await caches.match('index.html'))||Response.error();}})());});
