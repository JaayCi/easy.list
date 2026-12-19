const PREFIX='easy-list-'+self.registration.scope+'-';
const CACHE=PREFIX+'v1-12';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(k.startsWith(PREFIX)||k==='easy-list-v1-7')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    try{
      const r=await fetch(e.request);
      if(r.ok){try{const cache=await caches.open(CACHE);await cache.put(e.request,r.clone())}catch{}}
      return r;
    }catch{
      const cache=await caches.open(CACHE);
      return (await cache.match(e.request))||(e.request.mode==='navigate'?(await cache.match('./index.html')):undefined)||Response.error();
    }
  })());
});
