/* Al Haj Phone tracker service worker — scope: ./ (alhaj-phone/ only).
   Unique cache namespace: never deletes Noor or other apps' caches. */
const C='alhaj-v6';
const SCOPE=new URL('./',self.location.href).pathname;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./','index.html','manifest.json','icon.svg'].map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r)})))) )});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('alhaj-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  if(!u.pathname.startsWith(SCOPE))return; /* outside alhaj-phone/: not ours */
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html',{ignoreSearch:true}))));
});
