const CACHE_NAME = 'alraqaiq-v99-pbi-pbi-buku-infaq-v2';
const ASSETS_TO_CACHE = [
  './images/qr-infaq-duitnow.jpg',
  './',
  './index.html',
  './manifest.json',
  './images/hero-bg.jpg',
  './images/hero-bg-dark.jpg',
  './css/style.css?v=20261218_v99_pbi',
  './js/app.js?v=20261218_v98_uiv2r2',
  './data/alraqaiq_data.js?v=20261218_v96_smooth1',
  './data/alraqaiq_quiz.js?v=20261212_v94_fasaD',
  './data/alraqaiq_quotes.js?v=20261212_v94_fasaD',
  './data/alraqaiq_extras.js?v=20261212_v94_fasaD',
  './images/epigraf_penjara_harapan.svg',
  './images/epigraf_penjara_harapan.png',
  './images/infografik-01.svg',
  './images/infografik-02.svg',
  './images/infografik-03.svg',
  './images/infografik-04.svg',
  './images/infografik-05.svg',
  './images/infografik-06.svg',
  './icons/favicon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './pdf/Ringkasan_Al-Raqaiq.pdf',
  './js/baqarah-player.js?v=1'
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
  if (event.request.method !== 'GET') return;
  if (event.request.headers.has('range') || /\.mp3(\?|$)/i.test(event.request.url)) return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-First untuk dokumen HTML, data JS & skrip aplikasi agar kemaskini terus dipaparkan
  const isFreshDocOrScript = event.request.mode === 'navigate'
    || /\.(html|js|css|json)(\?|$)/i.test(url.pathname);

  if (isFreshDocOrScript) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache-First untuk imej, ikon, dan PDF statik
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      });
    })
  );
});
