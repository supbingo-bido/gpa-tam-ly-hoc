// Mở được khi mất mạng: trang luôn lấy bản mới trước, mất mạng thì dùng bản đã lưu
const KHO='gpa-tlh-1',TEP=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(TEP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('gpa-tlh-')&&k!==KHO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(q=>{if(q.ok){const b=q.clone();e.waitUntil(caches.open(KHO).then(c=>c.put('./',b)))}return q}).catch(()=>caches.match('./')));return}
 const chu=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!chu&&u.origin!==location.origin)return;
 e.respondWith(caches.match(r).then(c=>c||fetch(r).then(q=>{if(q.ok||q.type==='opaque'){const b=q.clone();e.waitUntil(caches.open(KHO).then(k=>k.put(r,b)))}return q})))});
