/* EJDER Likidasyon - uygulama kabuğu önbelleği. Veriler (borsalar) her zaman canlı çekilir, önbelleğe alınmaz. */
const CACHE = 'ejder-lik-v8';
const SHELL = ['./', './index.html', './style.css', './app.enc', './lightweight-charts.js', './logo.png', './icon-192.png', './icon-512.png', './manifest.json'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // borsa verisi: dokunma
  // önce ağ (her zaman en güncel sürüm), ağ yoksa önbellek
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
