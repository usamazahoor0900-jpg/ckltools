/* CKL Tools service worker — offline fallback + fast repeat visits.
   HTML pages are NETWORK-FIRST so visitors always see the latest version
   (cache is only an offline fallback). Static assets are
   stale-while-revalidate. Bump CACHE when the shell list changes. */
var CACHE = 'ckl-tools-shell-v17';
var SHELL = [
  '/',
  '/index.html',
  '/shop.html',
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
  '/checkout.js',
  '/app.js',
  '/app.css',
  '/logo-small.svg'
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

function isHtmlRequest(event, url) {
  if (event.request.mode === 'navigate') return true;
  var accept = event.request.headers.get('accept') || '';
  if (accept.indexOf('text/html') !== -1) return true;
  return /\.html?$/i.test(url.pathname) || url.pathname.endsWith('/');
}

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  // Only handle same-origin requests; leave API calls (live rates, crypto,
  // weather) to the network so they stay fresh.
  if (url.origin !== self.location.origin) return;

  if (isHtmlRequest(event, url)) {
    // Network-first: always try the live page, cache only as offline fallback.
    event.respondWith(
      fetch(event.request).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(event.request, copy);
          });
        }
        return res;
      }).catch(function () {
        return caches.match(event.request, { ignoreSearch: true })
          .then(function (hit) { return hit || caches.match('/index.html'); });
      })
    );
    return;
  }

  // Static assets (images, icons, JS, manifest): stale-while-revalidate.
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
      return hit || network;
    })
  );
});
