// HC Nefro — service worker. Sube la versión al actualizar la app.
// Primero internet (siempre la versión más nueva); sin conexión usa la copia guardada.
const PREFIX='hc-nefro-',CACHE=PREFIX+'v11';
const SHELL=['./','./index.html','./app.js','./labs.js','./hcimport.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const LIB=['./lib/jszip.min.js','./lib/pdf.min.js','./lib/pdf.worker.min.js','./lib/tesseract.min.js','./lib/worker.min.js','./lib/core/tesseract-core-simd-lstm.wasm.js','./lib/core/tesseract-core-lstm.wasm.js','./lib/lang/spa.traineddata.gz'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'}))).then(()=>{c.addAll(LIB).catch(()=>{})})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const lib=new URL(e.request.url).pathname.includes('/lib/');
  if(lib){e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}))));return}
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>hit||(e.request.mode==='navigate'?c.match('./index.html'):undefined)))));
});
