// Офлайн-режим: оболочка кэшируется при установке, фото — по мере просмотра.
const CACHE = 'metr-v1';
const SHELL = ['./', 'index.html', 'fonts.css', 'app.css', 'data.js', 'app.js', 'manifest.webmanifest', 'icons-192.png',
  ...['GolosText', 'Jura', 'SofiaSansCondensed'].flatMap(f => [`fonts-${f}-cyrillic.woff2`, `fonts-${f}-latin.woff2`])];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('metr-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/media-')) return; // видео грузит сам браузер
  const save = r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; };
  // фото не меняются — сначала кэш; остальное — сначала сеть, чтобы обновления приходили сразу
  e.respondWith(u.pathname.includes('/img-') || u.pathname.includes('/fonts-')
    ? caches.match(e.request).then(hit => hit || fetch(e.request).then(save))
    : fetch(e.request).then(save).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
});
