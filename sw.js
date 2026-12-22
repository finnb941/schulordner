// Hülle der App offline halten. Die verschlüsselten Inhalte liegen in IndexedDB (siehe index.html).
const V="schulordner-639dece97c",F=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("schulordner-")&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||/version\.json|\/x\//.test(u.pathname))return;
  e.respondWith(caches.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request)))});
