const C='1ac-v2',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))};
self.onnotificationclick=e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(a=>a[0]?a[0].focus():clients.openWindow('./')))};
