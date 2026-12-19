const PREFIX='easy-list-'+self.registration.scope+'-';
const CACHE=PREFIX+'v1-19';
const ASSETS=["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"];
const OPTIONAL=["./manifest-blue-dark.webmanifest", "./manifest-blue-light.webmanifest", "./manifest-graphite-dark.webmanifest", "./manifest-graphite-light.webmanifest", "./manifest-olive-dark.webmanifest", "./manifest-olive-light.webmanifest", "./manifest-rose-dark.webmanifest", "./manifest-rose-light.webmanifest", "./icon-blue-dark-180.png", "./icon-blue-dark-192.png", "./icon-blue-dark-512.png", "./icon-blue-light-180.png", "./icon-blue-light-192.png", "./icon-blue-light-512.png", "./icon-graphite-dark-180.png", "./icon-graphite-dark-192.png", "./icon-graphite-dark-512.png", "./icon-graphite-light-180.png", "./icon-graphite-light-192.png", "./icon-graphite-light-512.png", "./icon-olive-dark-180.png", "./icon-olive-dark-192.png", "./icon-olive-dark-512.png", "./icon-olive-light-180.png", "./icon-olive-light-192.png", "./icon-olive-light-512.png", "./icon-rose-dark-180.png", "./icon-rose-dark-192.png", "./icon-rose-dark-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(ASSETS);await Promise.allSettled(OPTIONAL.map(path=>c.add(path)))}).then(()=>self.skipWaiting())));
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
