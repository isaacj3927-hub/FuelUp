// FuelUp service worker. Bump CACHE (and core.js?v= in index.html) on every release.
const CACHE='fuelup-v1.1.2';
const OCR_CACHE='fuelup-ocr-5.1.1';           // kept across app updates so the 7 MB scanner isn't re-downloaded
const SHELL=['./','./index.html','./core.js?v=1.1.2','./manifest.json','./icon.png','./icon512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL.map(p=>new Request(p,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('fuelup-')&&name!==CACHE&&name!==OCR_CACHE)await caches.delete(name);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 const scope=new URL(self.registration.scope).pathname;
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(scope))return;
 if(url.pathname.startsWith(scope+'vendor/tesseract/')){            // OCR engine: cache-first, stored on first use
  event.respondWith((async()=>{const cache=await caches.open(OCR_CACHE);const hit=await cache.match(req,{ignoreSearch:true});if(hit)return hit;const r=await fetch(req);if(r.ok&&r.status===200){try{await cache.put(req,r.clone())}catch{}}return r;})());return;
 }
 if(req.mode==='navigate'){                                         // pages: network-first, offline fallback
  event.respondWith((async()=>{try{const r=await fetch(req,{cache:'no-cache'});if(r.ok){const cache=await caches.open(CACHE);try{await cache.put('./index.html',r.clone())}catch{}return r;}}catch{}return (await caches.open(CACHE)).match('./index.html');})());return;
 }
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(req);if(hit)return hit;return fetch(req);})());   // versioned shell assets: cache-first
});
