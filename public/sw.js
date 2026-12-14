const CACHE = 'gduck-v5';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const page = r.mode === 'navigate' || r.url.endsWith('.html') || r.url.endsWith('manifest.json');
  const save = (res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((cache) => cache.put(r, c)); } return res; };
  e.respondWith(page
    ? fetch(r, { cache: 'no-cache' }).then(save).catch(() => caches.match(r))
    : caches.match(r).then((hit) => hit || fetch(r).then(save)));
});
