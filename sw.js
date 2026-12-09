'use strict';
const name='moriken-photobook-v0.1.2';
const paths=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(name).then(cache=>cache.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const older=(await caches.keys()).filter(key=>key.startsWith('moriken-photobook-')&&key!==name);
 await Promise.all(older.map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!paths.some(path=>new URL(path,self.registration.scope).href===event.request.url)) return;
 event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
});
