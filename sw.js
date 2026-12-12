/* CKL Tools service worker — caches the static UI shell for instant repeat
   visits and offline calculator / text-tool use. All tools run client-side;
   no user file or input is ever uploaded. Versioned cache: bump CACHE when
   the shell changes. */
var CACHE = 'ckl-tools-shell-v5';
var SHELL = [
  '/',
 '/index.html',
  '/blog/',
  '/about/',
  '/contact/',
  '/privacy-policy/',
  '/terms/',
  '/disclaimer/',
  '/refund-policy/',
  '/robots.txt',
  '/sitemap.xml',
  '/manifest.json',
  '/checkout.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  // Only handle same-origin requests; leave API calls (live rates, crypto,
  // weather) to the network so they stay fresh.
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
      var network = fetch(event.request).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(event.request, copy);
          });
        }
        return res;
      }).catch(function () { return hit; });
      // Navigation requests: serve the cached shell instantly, refresh behind.
      // Other same-origin requests: cache-first, network fallback.
      if (event.request.mode === 'navigate') {
        return hit || network;
      }
      return hit || network;
    })
  );
});
