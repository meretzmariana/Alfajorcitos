/* Alfajorcitos: guarda la app para que abra sin internet */
const CACHE = 'alfajorcitos-nuevo-v2';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-180.png', 'icono-1024.png', 'icono-m-192.png', 'icono-m-512.png',
  'fondo-cuadros.jpg', 'fondo-polillas.jpg', 'logo6.webp', 'logo7.webp', 'mate-solo.webp', 'mate-termo-sinpiso.webp',
  'mochis/duerme.webp', 'mochis/pancito.webp', 'mochis/pato-acostado.webp', 'mochis/pato-saluda.webp', 'gatitos2/mochi-pato.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const page = r.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('index.html');
  if (page) { // primero internet, así ves los cambios; sin internet, la copia guardada
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok && (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })));
});
