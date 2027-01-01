const CACHE = 'productmaker-1.23.0';
const FILES = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-mask.png', 'barlow-latin-500-normal.woff2', 'barlow-latin-600-normal.woff2', 'barlow-latin-700-normal.woff2', 'oswald-latin-600-normal.woff2', 'roboto-slab-latin-700-normal.woff2', 'playfair-display-latin-700-normal.woff2', 'pacifico-latin-400-normal.woff2', 'saira-stencil-one-latin-400-normal.woff2'];
// Versões até a 1.1.0 só avisavam por alguns segundos: quem vem delas é atualizado direto.
const ANTIGA = /^(molda3d-|productmaker-1\.(0\.\d+|1\.0)$)/;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => caches.keys()).then(k => { if (k.some(n => ANTIGA.test(n))) return self.skipWaiting(); })));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^(productmaker|molda3d)-/.test(n) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'atualizar') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/versao.json')) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
