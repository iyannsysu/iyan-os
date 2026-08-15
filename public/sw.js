const CACHE_NAME = 'iyan-os-v4';
const CORE = [
  '/',
  '/manifest.webmanifest',
  '/iyan-wallpaper.jpg',
  '/avatar.webp',
  '/favicon.png',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png',
  '/memory-01.webp',
  '/memory-02.webp',
  '/memory-03.webp',
  '/memory-04.webp',
  '/memory-05.webp',
  '/memory-06.webp',
  '/memory-07.webp',
  '/memory-08.webp'
];

async function preCacheApp() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(CORE);

  // Vite fingerprints JavaScript and CSS. Discover those generated asset URLs
  // from the production document so the complete application works offline.
  const page = await fetch('/');
  const html = await page.clone().text();
  await cache.put('/', page);
  const generatedAssets = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)]
    .map(match => match[1])
    .filter(url => url.startsWith('/') && !CORE.includes(url));
  await cache.addAll([...new Set(generatedAssets)]);
}

self.addEventListener('install', event => {
  event.waitUntil(preCacheApp());
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('/', copy));
          return response;
        })
        .catch(() => caches.match('/'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response.ok && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    }))
  );
});
