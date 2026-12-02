const V='kampo148-8ad4393701';
const FILES=['./','index.html','yogo_map.html','chiho_explorer.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// つながるときは新しい版を取りに行き、つながらないときは保存した版を出す
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((new URL(e.request.url).origin===location.origin?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
