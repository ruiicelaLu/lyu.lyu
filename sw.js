const PREFIX = 'ehon-pwa:' + self.registration.scope + ':';
const CACHE = PREFIX + 'fca6f30da2fa';
const FILES = ['./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-512-maskable.png','./icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
 if (r.mode === 'navigate') e.respondWith(fetch(r).then(async res => { if (res.ok) { const c = await caches.open(CACHE); await c.put('./index.html',res.clone()); } return res; }).catch(() => caches.open(CACHE).then(c => c.match('./index.html'))));
 else if (FILES.some(f => new URL(f,self.registration.scope).href === r.url)) e.respondWith(caches.open(CACHE).then(c => c.match(r)).then(hit => hit || fetch(r)));
});
