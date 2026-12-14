const C='cy-v6';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','kapak.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);
 const u='https://cdn.tailwindcss.com/3.4.17';await c.put(u,await fetch(u,{mode:'no-cors'}));}));});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r;}).catch(()=>caches.match(e.request)));});
