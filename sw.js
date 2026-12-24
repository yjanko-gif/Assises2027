const CACHE="afc27-v4";
const ASSETS=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","plans/niveau-moins1.jpg","plans/niveau-3.jpg","plans/palais.jpg","ici.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET"||!r.url.startsWith(self.location.origin))return;
  if(r.mode==="navigate"||r.url.endsWith("index.html")){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(ch=>ch.put("index.html",c));return res;}).catch(()=>caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
