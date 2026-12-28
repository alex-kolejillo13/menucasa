'use strict';
const base=self.registration.scope;
const name='menu-'+base+'-v2.2';
const paths=['./','index.html','manifest.webmanifest','192.png','512.png'].map(p=>new URL(p,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name);
 await cache.addAll(paths.map(url=>new Request(url,{cache:'reload',redirect:'error'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await caches.delete('menu-'+base+'-1');
 await caches.delete('menu-'+base+'-v2.0');
 await caches.delete('menu-'+base+'-v2.1');
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!paths.includes(req.url))return;
 event.respondWith((async()=>{
  try{
   const response=await fetch(req);
   if(response.ok)return response;
  }catch{}
  return await (await caches.open(name)).match(req)||Response.error();
 })())
});
