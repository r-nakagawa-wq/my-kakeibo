const CACHE = "my-kakeibo-pwa-v17-shared-progress";
const CORE = ["./", "./index.html", "./budget-settings.js", "./csv-import.js", "./home-chart.js", "./icon-192.png?v=9", "./icon-512.png?v=9", "./manifest.webmanifest", "./master-settings.css", "./master-settings.js", "./money-format.js", "./monthly-chart.js", "./notifications.js", "./operation-messages.js", "./pwa.css", "./pwa.js", "./script.js", "./style.css", "./transactions.js"];
const OPTIONAL = ['./images/hero-flower.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map(url => new Request(new URL(url, self.registration.scope), {cache: "reload"})));
    await Promise.allSettled(OPTIONAL.map(url => cache.add(url)));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('my-kakeibo-pwa-') && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (req.mode === 'navigate') return (await cache.match('./index.html')) || fetch(req);
    const cached = await cache.match(req);
    if (cached) return cached;
    const response = await fetch(req);
    if (response.ok && response.type === 'basic') await cache.put(req,response.clone());
    return response;
  })());
});
