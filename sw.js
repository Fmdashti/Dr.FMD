/* keeps a copy of the site on the phone, so that it opens without internet; what you write is not kept here */
const C='fatima-day-site';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const page=e.request.mode==='navigate',font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(page)e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(C).then(c=>c.match('./'))));
  else if(font)e.respondWith(caches.open(C).then(c=>c.match(e.request).then(h=>h||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r}))));
});
