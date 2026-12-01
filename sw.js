// MotorLog Pro service worker: the app opens offline after the first visit.
const VERSION = 'motorlog-v5.1.2';
const SHELL = ['./', './index.html', './manifest.json', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const SCOPE_PATH = new URL('./', self.location).pathname;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('motorlog-v') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  // The beta (/beta/) and previous versions (/v4/, /v5/) look after themselves.
  if (own && /\/(beta|v4|v5)\//.test(url.pathname)) return;

  if (req.mode === 'navigate') {
    const isApp = own && (url.pathname === SCOPE_PATH || url.pathname === SCOPE_PATH + 'index.html');
    if (!isApp) return;
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); }
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // App files and the Firebase SDK: cached first, refreshed in the background.
  // Sign-in and Firestore traffic is never cached.
  if (own || url.hostname === 'www.gstatic.com') {
    e.respondWith(caches.match(req).then(cached => {
      const net = fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || net;
    }));
  }
});
