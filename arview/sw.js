// SRM Realtà Aumentata: la pagina resta disponibile anche con poco campo (rete prima, copia salvata se manca).
const NOME = 'srmar-v4';
self.addEventListener('install', e => { e.waitUntil(caches.open(NOME).then(c => c.addAll(['./', 'dati.json'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('srmar-') && n !== NOME).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); caches.open(NOME).then(c => c.put(e.request, copia)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
