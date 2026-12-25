/* Hors ligne : tout est gardé sur l'appareil. En ligne, la page est d'abord demandée au site (3 s au plus) pour recevoir les mises à jour. */
const C="village-bc20e92796",F=["./", "app.webmanifest", "jersey.woff2", "patrick.woff2", "icone-180.png", "icone-192.png", "icone-512.png", "icone-masque.png"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("village-")&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin||r.cache==="no-store"&&r.mode!=="navigate")return;
 if(r.mode==="navigate")e.respondWith((async()=>{const garde=()=>caches.match("./",{ignoreSearch:true});try{const p=await Promise.race([fetch(new Request(r.url,{cache:"no-store"})),new Promise((_,x)=>setTimeout(x,3000))]);if(p.ok){const q=p.clone();e.waitUntil(caches.open(C).then(c=>c.put("./",q)));return p}return await garde()||p}catch{return await garde()||fetch(r)}})());
 else e.respondWith(caches.match(r,{ignoreSearch:true}).then(p=>p||fetch(r)))});
