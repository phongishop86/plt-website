// PLT Logic – service worker: lưu toàn bộ app (kể cả font) để chơi offline
const CACHE = 'plt-logic-v1.11-20261231-1627';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './peerjs.min.js', './logo.png',
  './bimo/index.html', './bimo/manifest.json', './bimo/icon-192.png', './bimo/icon-512.png',
  './dua/index.html', './dua/manifest.json', './dua/icon-192.png', './dua/icon-512.png'];
const FONT = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  const same = new URL(url).origin === location.origin;
  if (!same && !FONT.test(url)) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: same }).then(r => r || fetch(e.request).then(res => {
      if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
      return res;
    }).catch(() => same ? caches.match('./index.html') : undefined))
  );
});
