const NAME='pitchora-211',file=new URL('./index.html',self.location).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
let res=await fetch(file,{cache:'reload'})
if(!res.ok||!(await res.clone().text()).includes('0.21.1</div>'))throw Error('wrong build')
await (await caches.open(NAME)).put(file,res)
await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
await self.clients.claim()
let old=await caches.open('pitchora-21')
await old.delete(file)
})()))
self.addEventListener('fetch',e=>{
let url=new URL(e.request.url)
if(e.request.mode!=='navigate'||![file,self.registration.scope].includes(url.origin+url.pathname))return
e.respondWith(fetch(e.request).then(async r=>{if(!r.ok)throw Error();return r}).catch(async()=>await (await caches.open(NAME)).match(file)||Response.error()))
})
