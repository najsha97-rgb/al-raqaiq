const CACHE_NAME = 'alraqaiq-v92-translit-tablet';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './images/hero-bg.jpg',
  './images/hero-bg-dark.jpg',
  './css/style.css?v=20261210_v92_translit',
  './js/app.js?v=20261210_v92_translit',
  './data/alraqaiq_data.js?v=20261210_v92_translit',
  './data/alraqaiq_quiz.js?v=20261210_v92_translit',
  './data/alraqaiq_quotes.js',
  './images/epigraf_penjara_harapan.svg',
  './images/epigraf_penjara_harapan.png',
  './icons/favicon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './js/baqarah-player.js?v=1',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.headers.has('range') || /\.mp3(\?|$)/i.test(event.request.url)) return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
