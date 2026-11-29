/* Shared PWA worker — Wonder World Learning Network V2 */
const CACHE='wonder-world-network-v2';
const SHELL=['./','./index.html','./manifest.json','./NEWS_NETWORK.html','./MOTIVATIONAL_THOUGHTS.html',
'./news-network/manifest.json','./news-network/icon-192.svg','./news-network/icon-512.svg',
'./motivational-thoughts/manifest.json','./motivational-thoughts/icon-192.svg','./motivational-thoughts/icon-512.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL).catch(()=>{})).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(cache=>cache.put(req,copy)).catch(()=>{});}return res;}).catch(()=>caches.match('./index.html'))));});
