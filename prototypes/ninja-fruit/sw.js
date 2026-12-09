const CACHE_NAME = 'ninja-fruit-v1';
const ASSETS = [
  './',
  './index.html',
  './game-rules.js',
  './qr-code.js',
  './manifest.json',
  './assets/sfx/chunky_explosion.mp3',
  './assets/sfx/swish_2.wav',
  './assets/sfx/swish_3.wav',
  './assets/sfx/swish_4.wav',
  './assets/sfx/bamboo/swosh-01.flac',
  './assets/sfx/bamboo/swosh-02.flac',
  './assets/sfx/bamboo/swosh-03.flac',
  './assets/sfx/bamboo/swosh-04.flac',
  './assets/sfx/bamboo/swosh-05.flac',
  './assets/sfx/bamboo/swosh-06.flac',
  './assets/sfx/ui/MENU A_Select.wav',
  './assets/sfx/ui/MENU A - Back.wav',
  './assets/sfx/ui/MESSAGE-B_Accept.wav'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
