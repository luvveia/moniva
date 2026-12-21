// Change the version number each time you upload a new build.
const V='moniva-v23';
const G='https://www.gstatic.com/firebasejs/10.14.1/firebase-';
const SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/favicon-32.png','icons/apple-touch-icon.png','emoji.js',G+'app.js',G+'auth.js',G+'firestore.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('moniva-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!='GET')return;
  const own=u.origin==location.origin&&u.pathname.startsWith(new URL('./',location).pathname)&&!u.pathname.includes('/__/');
  const lib=r.url.startsWith(G)||u.hostname=='fonts.googleapis.com'||u.hostname=='fonts.gstatic.com';
  if(!own&&!lib)return; // Firebase data and sign-in go straight to the network
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:r.mode=='navigate'});
    const net=(own?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(n=>{if(n.ok&&!(own&&u.search))c.put(r,n.clone());return n});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net.catch(async x=>{if(r.mode=='navigate'){const p=await c.match('./');if(p)return p}throw x});
  }));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('./')))});
