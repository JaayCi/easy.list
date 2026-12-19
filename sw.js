const PREFIX='easy-list-'+self.registration.scope+'-';
const CACHE=PREFIX+'v1-16';
const ASSETS=["./", "./index.html", "./manifest-blue-dark.webmanifest", "./manifest-blue-light.webmanifest", "./manifest-graphite-dark.webmanifest", "./manifest-graphite-light.webmanifest", "./manifest-olive-dark.webmanifest", "./manifest-olive-light.webmanifest", "./manifest-rose-dark.webmanifest", "./manifest-rose-light.webmanifest", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icons/blue-dark/icon-180.png", "./icons/blue-dark/icon-192.png", "./icons/blue-dark/icon-512.png", "./icons/blue-light/icon-180.png", "./icons/blue-light/icon-192.png", "./icons/blue-light/icon-512.png", "./icons/graphite-dark/icon-180.png", "./icons/graphite-dark/icon-192.png", "./icons/graphite-dark/icon-512.png", "./icons/graphite-light/icon-180.png", "./icons/graphite-light/icon-192.png", "./icons/graphite-light/icon-512.png", "./icons/olive-dark/icon-180.png", "./icons/olive-dark/icon-192.png", "./icons/olive-dark/icon-512.png", "./icons/olive-light/icon-180.png", "./icons/olive-light/icon-192.png", "./icons/olive-light/icon-512.png", "./icons/rose-dark/icon-180.png", "./icons/rose-dark/icon-192.png", "./icons/rose-dark/icon-512.png", "./icons/rose-light/icon-180.png", "./icons/rose-light/icon-192.png", "./icons/rose-light/icon-512.png"];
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
