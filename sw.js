/* NOOR v49 service worker (DJI products part71 + DJI fixes part72, 2026-12-29).
   v21 fix: the old worker installed with cache.addAll(), which fails the
   WHOLE install if any single part is still 404 while GitHub Pages is
   deploying — so phones stayed on the old version. Now each asset is
   cached individually (failures ignored), skipWaiting always runs, and
   same-origin requests are network-first with HTTP revalidation
   (cache:'no-cache') so a stale index/parts are never served while
   online. Only successful (ok) responses are cached. */
const C='noor-v49';
const A=['./','./index.html','./manifest.json','./icon.svg','./icon-maskable.svg',
'./part1.txt?v=49','./part2.txt?v=49','./part3.txt?v=49','./part4.txt?v=49','./part5.txt?v=49','./part6.txt?v=49','./part7.txt?v=49','./part8.txt?v=49','./part9.txt?v=49','./part10.txt?v=49','./part11.txt?v=49','./part12.txt?v=49','./part13.txt?v=49','./part14.txt?v=49','./part15.txt?v=49','./part16.txt?v=49','./part17.txt?v=49','./part18.txt?v=49','./part19.txt?v=49','./part20.txt?v=49','./part21.txt?v=49','./part22.txt?v=49','./part23.txt?v=49','./part24.txt?v=49','./part25.txt?v=49','./part26.txt?v=49','./part27.txt?v=49','./part28.txt?v=49','./part29.txt?v=49','./part30.txt?v=49','./part31.txt?v=49','./part32.txt?v=49','./part33.txt?v=49','./part34.txt?v=49','./part35.txt?v=49','./part36.txt?v=49','./part37.txt?v=49','./part38.txt?v=49','./part39.txt?v=49','./part40.txt?v=49','./part41.txt?v=49','./part42.txt?v=49','./part43.txt?v=49','./part44.txt?v=49','./part45.txt?v=49','./part46.txt?v=49','./part47.txt?v=49','./part48.txt?v=49','./part49.txt?v=49','./part50.txt?v=49','./part51.txt?v=49','./part52.txt?v=49','./part53.txt?v=49','./part54.txt?v=49','./part55.txt?v=49','./part56.txt?v=49','./part57.txt?v=49','./part58.txt?v=49','./part59.txt?v=49','./part60.txt?v=49','./part61.txt?v=49','./part62.txt?v=49','./part63.txt?v=49','./part64.txt?v=49','./part65.txt?v=49','./part66.txt?v=49','./part68.txt?v=49','./part69.txt?v=49','./part70.txt?v=49','./part71.txt?v=49','./part72.txt?v=49','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(
  caches.open(C).then(c=>Promise.allSettled(A.map(u=>
    fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})
  ))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('noor-')&&x!==C).map(x=>caches.delete(x))))
  .then(()=>self.clients.claim())
));
async function iconPng(size){try{const cv=new OffscreenCanvas(size,size),x=cv.getContext('2d');x.fillStyle='#101C35';x.fillRect(0,0,size,size);x.strokeStyle='#2878E5';x.lineWidth=size*0.045;x.beginPath();x.arc(size/2,size*0.42,size*0.23,0,7);x.stroke();x.fillStyle='#fff';x.textAlign='center';x.font='bold '+(size*0.23)+'px Arial';x.fillText('نور',size/2,size*0.51);x.fillStyle='#DCE3ED';x.font='bold '+(size*0.12)+'px Arial';x.fillText('NOOR',size/2,size*0.81);const b=await cv.convertToBlob({type:'image/png'});return new Response(b,{headers:{'Content-Type':'image/png'}})}catch(err){return fetch('./icon.svg')}}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  const m=u.pathname.match(/icon-(192|512)\.png$|icon-maskable-512\.png$|apple-touch-icon\.png$/);
  if(m){e.respondWith(iconPng(u.pathname.includes('192')?192:u.pathname.includes('apple')?180:512));return}
  if(u.origin!==self.location.origin)return; /* cross-origin: browser default */
  if(u.pathname.includes('/alhaj-phone/'))return; /* Al Haj app: its own SW/scope, never Noor */
  e.respondWith(
    fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'})
    .then(r=>{
      if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{})}
      return r;
    })
    .catch(()=>caches.match(e.request,{ignoreSearch:true})
      .then(r=>r||caches.match('./index.html',{ignoreSearch:true})))
  );
});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'./';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return clients.openWindow(url)}))});
