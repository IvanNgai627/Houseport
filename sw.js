const CACHE="houseport-v2";
const SHELL=["./","./index.html","./assets.js","./manifest.webmanifest","./icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const nav=e.request.mode==="navigate";
  e.respondWith(fetch(e.request).then(r=>{
    const copy=r.clone();
    caches.open(CACHE).then(c=>c.put(nav?"./index.html":e.request,copy)).catch(()=>{});
    return r;
  }).catch(()=>caches.match(nav?"./index.html":e.request).then(r=>r||caches.match("./index.html"))));
});
