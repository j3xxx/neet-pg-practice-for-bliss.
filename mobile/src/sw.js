/* Explicit mobile preview assets only. Never intercept private-site root, auth or API requests. */
const names=["index.html","style.css","app.mjs","catalog.mjs","practice.mjs","demo.mjs","navigation.mjs","revision.mjs","manifest.webmanifest","icon.svg","offline.mjs"];
const scope=self.registration.scope;
const cacheName="bliss-preview-v1:"+scope;
const urls=new Set(names.map(name=>new URL(name,scope).href));
const expected=name=>name.endsWith(".html")?/text\/html/i:name.endsWith(".css")?/text\/css/i:name.endsWith(".mjs")?/(javascript|ecmascript)/i:name.endsWith(".svg")?/image\/svg\+xml/i:/json/i;
async function checked(url){const response=await fetch(url,{cache:"no-store",redirect:"error"});const type=response.headers.get("content-type")||"";if(!response.ok||response.redirected||!expected(new URL(url).pathname).test(type))throw Error("Unexpected preview asset");return response;}
self.addEventListener("install",event=>event.waitUntil((async()=>{const cache=await caches.open(cacheName);const downloaded=await Promise.all([...urls].map(async url=>[url,await checked(url)]));for(const [url,response] of downloaded)await cache.put(url,response);})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("bliss-preview-")&&key.endsWith(":"+scope)&&key!==cacheName)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener("fetch",event=>{if(event.request.method!=="GET"||!urls.has(event.request.url))return;event.respondWith((async()=>{const cache=await caches.open(cacheName);try{const response=await checked(event.request.url);try{await cache.put(event.request.url,response.clone());}catch{}return response;}catch{const stored=await cache.match(event.request.url);if(stored)return stored;return new Response("Preview unavailable offline. Reconnect and reopen the app.",{status:503,headers:{"Content-Type":"text/plain"}});}})());});
