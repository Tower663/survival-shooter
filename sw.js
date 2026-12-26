// Survival Shooter: offline service worker.
// It keeps every file of the game on the device so the game opens and plays with no connection.
// It never sends anything anywhere: it only serves this game's own files, and any request to another site is refused.
const VERSION = '1.53.0';                       // keep in step with VERSION in index.html and manifest.webmanifest
const CACHE = 'survival-shooter-v' + VERSION;
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];
// The sound effects, each a file in sounds/ (the same names as SOUNDS in index.html). One that's missing doesn't stop the rest: the game installs without it.
const SOUNDS = [
  'banner', 'beam', 'beamcharge', 'blorp', 'boom', 'boss', 'bossdie', 'charge', 'clank', 'crackle', 'ebolt', 'flame', 'gift',
  'grab', 'gwhoosh', 'hit', 'hose', 'hurt', 'kill', 'level', 'needle', 'poof', 'rail', 'roar', 'scharge', 'servo', 'sflame',
  'shadesplit', 'shadowhose', 'shatter', 'shoot', 'srail', 'sshoot', 'sswing', 'swing', 'thud', 'thunder', 'toss', 'ui', 'wail',
  'whoosh', 'wsplash', 'xp', 'zap'
].map(name => './sounds/' + name + '.wav');
const fresh = url => new Request(url, { cache: 'reload' });

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(fresh)).then(() => Promise.all(SOUNDS.map(url => cache.add(fresh(url)).catch(() => {})))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('survival-shooter-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  // Anything not from this game's own site is refused: nothing leaves the device.
  if (url.origin !== self.location.origin) { event.respondWith(Response.error()); return; }
  if (req.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Opening the app (or any page of it) always gets the cached game.
    if (req.mode === 'navigate') {
      const page = await cache.match('./index.html');
      if (page) return page;
    }
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    // Not cached yet (first visit, before install finished): get it from the game's own site and keep a copy.
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    } catch (_) {
      return (req.mode === 'navigate' && await cache.match('./index.html')) || Response.error();
    }
  })());
});
