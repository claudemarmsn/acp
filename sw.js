const CACHE = 'galeria-acp-aa0d51936e';
const BASE = ['./', './manifest.json', './icone-192.png', './icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(BASE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('galeria-acp-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// sempre a cópia guardada; a versão nova baixa por trás e vale na próxima abertura (não recarrega no meio da fala)
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
