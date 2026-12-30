// L'app est mise à jour d'un bloc, jamais un fichier à la fois
const C='zenith-2',F=['./','index.html','data.js','astro.js','textes.js','app.js','manifest.webmanifest','icon-192.png'];
async function maj(){const c=await caches.open(C),r=await Promise.all(F.map(f=>fetch(f,{cache:'no-cache'})));if(r.every(x=>x.ok))await Promise.all(r.map((x,i)=>c.put(F[i],x)))}
self.addEventListener('install',e=>e.waitUntil(maj().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='zenith-dessins'&&x!=='zenith-photos').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),o={ignoreSearch:true};
  if(/\/(illus|photos)\.bin$/.test(u.pathname)){const g=await caches.open(u.pathname.endsWith('/photos.bin')?'zenith-photos':'zenith-dessins'),m=await g.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok)for(const k of await g.keys())await g.delete(k);if(r.ok)await g.put(e.request,r.clone());return r}
  if(e.request.mode==='navigate'){const m=maj().catch(()=>{});e.waitUntil(m);await Promise.race([m,new Promise(r=>setTimeout(r,5000))])}
  else if(u.pathname.includes('/data/')){try{const r=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout(6000)});if(r.ok)c.put(e.request,r.clone());return r}catch(_){return await c.match(e.request,o)||Response.error()}}
  return await c.match(e.request,o)||fetch(e.request)})())});
