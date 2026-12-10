const CACHE_NAME = 'ilphotex-app-v3';
const APP_SHELL = [
  '/',
  '/index.html',
  '/logo.jpg',
  '/manifest.webmanifest',
  '/pwa-precache.json',
  '/pwa-192.png',
  '/pwa-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const precacheResponse = await fetch('/pwa-precache.json');
    if (!precacheResponse.ok) throw new Error('Unable to load the PWA precache manifest.');
    const builtAssets = await precacheResponse.json();
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...APP_SHELL, ...builtAssets]);
  })());
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith('ilphotex-') && name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin || requestUrl.pathname.startsWith('/api/')) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(async () => (await caches.match('/index.html')) || Response.error())
    );
    return;
  }

  const isCacheableAsset = /\.(?:avif|css|gif|ico|jpe?g|js|png|svg|webp|woff2?)$/i.test(requestUrl.pathname);
  if (!isCacheableAsset) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(event.request);
    if (cachedResponse) return cachedResponse;

    try {
      const response = await fetch(event.request);
      if (response.ok && response.type === 'basic') {
        await cache.put(event.request, response.clone());
      }
      return response;
    } catch {
      return Response.error();
    }
  })());
});
