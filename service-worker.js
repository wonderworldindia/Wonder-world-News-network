/* Shared PWA worker for Wonder World News Network and Motivational Thoughts */
const CACHE='wonder-world-network-v1';
const SHELL=['./','./index.html','./NEWS_NETWORK.html','./MOTIVATIONAL_THOUGHTS.html',
'./news-network/manifest.json','./news-network/icon-192.svg','./news-network/icon-512.svg',
'./motivational-thoughts/manifest.json','./motivational-thoughts/icon-192.svg','./motivational-thoughts/icon-512.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL).catch(()=>{})).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy)).catch(()=>{});}return res;}).catch(()=>caches.match('./index.html'))));});
