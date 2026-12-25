/* offline: the newest page when there is a connection, the saved copy when there is none. Recordings never change, so the saved copy is used first. */
const C="course-v1",V="cba175dc41";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const audio=u.pathname.includes("/a/");
  e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(e.request,{ignoreSearch:true});
    if(audio&&hit)return hit;
    try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),hit?6000:60000);const r=await fetch(e.request,{signal:ctl.signal,cache:"no-cache"});clearTimeout(t);if(r.ok)c.put(e.request,r.clone());return r}
    catch(x){if(hit)return hit;throw x}})());
});
