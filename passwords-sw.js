// Lets Steadfast Keys open without internet. It stores only the app page, never your vault.
const C='steadfast-keys-page';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  const page=new URL(e.request.url);page.search='';page.hash='';
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(page.href,c)))}return r})
    .catch(async()=>(await caches.match(page.href))||Response.error()));
});
