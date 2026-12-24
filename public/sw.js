const cacheName='civil-desk-shell-9.1'
const shell=['index.html','mark.svg','icon-192.png','icon-512.png','manifest.webmanifest','desk.css','practice.css','hall.svg','applied.js','language.js','civics.js','starter.js','engine.js','config.js','pack.js','cloud.js','desk.js']
const origin=self.location.origin
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('civil-desk-shell-')&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request,url=new URL(r.url)
 if(r.method!=='GET'||url.origin!==origin||r.headers.has('authorization'))return
 const target=r.mode==='navigate'?'index.html':shell.find(x=>new URL(x,self.registration.scope).href===url.href)
 if(!target)return
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(target))||fetch(r)))
})
