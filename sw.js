/* Family Games — service worker
 * - Precaches the app shell + the three games so they work offline.
 * - Pages: network-first (new versions show up when online), cache fallback offline.
 * - Static files (scripts, icons, bundled fonts): stale-while-revalidate.
 * - Self-updating: every time the app is opened online, pwa.js sends REFRESH and the
 *   precache is revalidated in the background, so no manual version bump is needed.
 *   Only change VERSION when the PRECACHE list itself changes (files added/removed).
 */
const VERSION = 'v1.1.0';
const CACHE = 'family-games-' + VERSION;

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './js/pwa.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './fonts/fonts.css',
  './fonts/cairo-arabic-wght-normal.woff2',
  './fonts/cairo-latin-wght-normal.woff2',
  './fonts/nunito-latin-wght-normal.woff2',
  './fonts/baloo-2-latin-wght-normal.woff2',
  './fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2',
  './fonts/baloo-bhaijaan-2-latin-wght-normal.woff2',
  './games/spot-the-five/',
  './games/spot-the-five/index.html',
  './games/family-buzzle/',
  './games/family-buzzle/index.html',
  './games/math-exam/',
  './games/math-exam/index.html'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('family-games-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Re-download anything that changed on the server. 'no-cache' makes the browser revalidate
 * with the server (cheap 304 responses when nothing changed). Failures are ignored (offline). */
function refreshPrecache() {
  return caches.open(CACHE).then((c) =>
    Promise.all(PRECACHE.map((u) =>
      fetch(new Request(u, { cache: 'no-cache' }))
        .then((res) => { if (res && res.ok) return c.put(u, res); })
        .catch(() => {})
    ))
  );
}

self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
  if (e.data === 'REFRESH') e.waitUntil(refreshPrecache());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML pages: network first, fall back to cache when offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Everything else: stale-while-revalidate
  e.respondWith(
    caches.open(CACHE).then((c) =>
      c.match(req).then((cached) => {
        const net = fetch(req).then((res) => {
          if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    )
  );
});
