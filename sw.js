const V='2027-v4',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','icon-mask.png','img/hoop-w.jpg','img/hoop-p.jpg','img/palm-w.jpg','img/palm-p.jpg','img/court-w.jpg','img/court-p.jpg'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('2027-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('./',c))}return r}).catch(()=>caches.match('./')));return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
