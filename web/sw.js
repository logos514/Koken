// Köken service worker: çevrimdışı önbellek + günlük kelime bildirimleri
const CACHE = 'koken-v6';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Önce ağ, olmazsa önbellek (kelime verisi dahil)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          const key = e.request.url.split('?')[0];
          caches.open(CACHE).then((c) => c.put(key, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request.url.split('?')[0]).then((r) => r || caches.match('index.html'))),
  );
});

self.addEventListener('push', (e) => {
  let data = {};
  try {
    data = e.data ? e.data.json() : {};
  } catch {
    data = { title: 'Köken', body: e.data ? e.data.text() : '' };
  }
  e.waitUntil(
    self.registration.showNotification(data.title || 'Köken: günün kelimeleri', {
      body: data.body || 'Yeni kelimelerin hazır.',
      icon: 'icons/icon-192.png',
      badge: 'icons/icon-192.png',
      tag: 'daily-word',
      data: { date: data.date },
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const date = e.notification.data && e.notification.data.date;
  const url = new URL(date ? `./?d=${date}` : './', self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if ('focus' in w) {
          w.postMessage({ type: 'open-date', date });
          return w.focus();
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
