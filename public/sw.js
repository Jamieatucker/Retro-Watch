/* Retro Watch service worker — relative paths for GitHub Pages subfolders */
const CACHE_NAME = 'retro-watch-shell-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './logo.svg',
  './icon-192.png',
  './icon-512.png',
];

const PRECACHE_MESSAGE_TYPE = 'RETRO_WATCH_PRECACHE_FFMPEG';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (
    !data ||
    data.type !== PRECACHE_MESSAGE_TYPE ||
    !Array.isArray(data.urls)
  ) {
    return;
  }

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        data.urls.map((url) =>
          cache.add(url).catch(() => {
            /* CDN may fail offline; ignore */
          }),
        ),
      ),
    ),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          const cacheable =
            response &&
            response.status === 200 &&
            (response.type === 'basic' || response.type === 'cors');
          if (cacheable) {
            const clone = response.clone();
            void caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
