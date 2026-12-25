const V="thusa-v8",PH="thusa-photos",SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"],
CDN=["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.31/jspdf.plugin.autotable.min.js"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(SHELL);await Promise.all(CDN.map(u=>c.add(u).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==PH).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const timed=(r,ms)=>new Promise((ok,no)=>{const t=setTimeout(no,ms);fetch(r).then(x=>{clearTimeout(t);ok(x)},e=>{clearTimeout(t);no(e)})});
async function cacheFirst(r,name,max){const c=await caches.open(name),m=await c.match(r);if(m)return m;const x=await fetch(r);if(x.ok||x.type==="opaque"){c.put(r,x.clone());if(max)c.keys().then(k=>{if(k.length>max)c.delete(k[0])})}return x}
async function swr(r){const c=await caches.open(V),m=await c.match(r),n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>m);return m||n}
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
if(u.origin===location.origin){
 if(r.mode==="navigate")return e.respondWith(timed(r,4000).then(x=>{if(x.ok){const k=x.clone();caches.open(V).then(c=>c.put(r,k))}return x}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))));
 return e.respondWith(swr(r))}
if(u.hostname==="cdnjs.cloudflare.com")return e.respondWith(cacheFirst(r,V));
if(u.pathname.includes("/storage/v1/object/public/"))return e.respondWith(cacheFirst(r,PH,100).catch(()=>fetch(r)))});
