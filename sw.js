const CACHE = 'pt-v1';
const HOSTS = [self.location.origin, 'https://cdn.tailwindcss.com', 'https://www.gstatic.com',
  'https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

// Network first, cached copy when offline
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !HOSTS.includes(new URL(req.url).origin)) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req))
  );
});
