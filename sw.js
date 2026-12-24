// Cache only the files needed to launch SpeakEasy. A directory index is optional.
const PREFIX = 'speakeasy-august-gpt-';
const CACHE = PREFIX + encodeURIComponent(self.registration.scope) + '-v3';
const ASSETS = ['./august-gpt.html', './speakeasy.html', './manifest.webmanifest', './icon.svg']
  .map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Only the original, unscoped cache is obsolete.
    await caches.delete(PREFIX + 'v1');
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !ASSETS.includes(request.url)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok && !response.redirected) {
        // A failed cache write must not prevent online use.
        await cache.put(request, response.clone()).catch(() => {});
      }
      if (response.status < 500) return response;
      return (await cache.match(request)) || response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;
      throw error;
    }
  })());
});
