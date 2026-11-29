/* Shared PWA worker — Wonder World Learning Network V3: fresh HTML + offline fallback */
const CACHE='wonder-world-network-v3';
const SHELL=['./','./index.html','./manifest.json','./NEWS_NETWORK.html','./MOTIVATIONAL_THOUGHTS.html',
'./news-network/manifest.json','./news-network/icon-192.svg','./news-network/icon-512.svg',
'./motivational-thoughts/manifest.json','./motivational-thoughts/icon-192.svg','./motivational-thoughts/icon-512.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL).catch(()=>{})).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const isHTML=req.mode==='navigate'||req.destination==='document'||new URL(req.url).pathname.endsWith('.html')||new URL(req.url).pathname.endsWith('/');
 if(isHTML){
  event.respondWith(fetch(req).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy)).catch(()=>{});}
   return response;
  }).catch(()=>caches.match(req).then(hit=>hit||caches.match('./index.html'))));
  return;
 }
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{
  if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy)).catch(()=>{});}
  return response;
 }).catch(()=>caches.match('./index.html'))));
});
