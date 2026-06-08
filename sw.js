// ══════════════════════════════════════════
// Service Worker — El Palmar Carrusel
//
// Estrategia automática — sin versión manual:
//   HTML  → stale-while-revalidate
//          (sirve caché inmediato + actualiza en fondo)
//   Imágenes → cache-first
//          (descarga una vez, guarda para siempre)
//
// Al desplegar cambios: la próxima carga con
// internet descarga la versión nueva en fondo.
// La siguiente recarga ya la muestra.
// ══════════════════════════════════════════

const CACHE_NAME = 'elpalmar-cache';

// ── Install: pre-cachear el shell ──
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(['./', './index.html', './styles.css']))
            .then(() => self.skipWaiting())
    );
});

// ── Activate: reclamar clientes de inmediato ──
self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim());
});

// ── Fetch ──
self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;

    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    const isHTML = url.pathname.endsWith('.html') || url.pathname === '/' || url.pathname === '';

    event.respondWith(isHTML ? staleWhileRevalidate(event.request) : cacheFirst(event.request));
});

// Sirve caché inmediato y actualiza en segundo plano
async function staleWhileRevalidate(request) {
    const cache  = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);

    // Actualizar en fondo sin bloquear
    const update = fetch(request).then(response => {
        if (response && response.status === 200) {
            cache.put(request, response.clone());
        }
        return response;
    }).catch(() => null);

    // Devolver caché si existe, si no esperar la red
    return cached || update;
}

// Caché primero, red como fallback
async function cacheFirst(request) {
    const cache  = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
        const response = await fetch(request);
        if (response && response.status === 200) {
            cache.put(request, response.clone());
        }
        return response;
    } catch {
        const url = new URL(request.url);
        if (/\.(jpg|jpeg|png|webp|gif)$/i.test(url.pathname)) {
            return new Response(
                `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
                    <rect width="100%" height="100%" fill="#1a1a1a"/>
                    <text x="50%" y="50%" fill="#555" text-anchor="middle"
                          font-size="18" font-family="sans-serif" dy=".35em">El Palmar</text>
                 </svg>`,
                { headers: { 'Content-Type': 'image/svg+xml' } }
            );
        }
        return cache.match('./index.html') || cache.match('./');
    }
}
