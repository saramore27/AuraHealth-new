const RUNTIME_CACHE = 'aura-runtime-v1';

self.addEventListener('install', () => {
    // Keep default lifecycle so users can choose when to apply updates.
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(
            keys
                .filter((key) => key !== RUNTIME_CACHE)
                .map((key) => caches.delete(key))
        );
        await self.clients.claim();
    })());
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('fetch', (event) => {
    const request = event.request;

    if (request.method !== 'GET') return;

    const requestUrl = new URL(request.url);
    if (requestUrl.origin !== self.location.origin) return;

    // Always try network first for navigation so users see latest deployed version.
    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            try {
                const networkResponse = await fetch(request, { cache: 'no-store' });
                const cache = await caches.open(RUNTIME_CACHE);
                cache.put(request, networkResponse.clone());
                return networkResponse;
            } catch (error) {
                const cachedResponse = await caches.match(request);
                if (cachedResponse) return cachedResponse;
                throw error;
            }
        })());
        return;
    }

    // JavaScript and CSS need to update immediately after deployment.
    if (request.destination === 'script' || request.destination === 'style') {
        event.respondWith((async () => {
            try {
                const networkResponse = await fetch(request, { cache: 'no-store' });
                const cache = await caches.open(RUNTIME_CACHE);
                cache.put(request, networkResponse.clone());
                return networkResponse;
            } catch (error) {
                const cachedResponse = await caches.match(request);
                if (cachedResponse) return cachedResponse;
                throw error;
            }
        })());
        return;
    }

    // For static assets, serve cache first for speed, then refresh in background.
    event.respondWith((async () => {
        const cachedResponse = await caches.match(request);
        const fetchPromise = fetch(request)
            .then(async (networkResponse) => {
                const cache = await caches.open(RUNTIME_CACHE);
                cache.put(request, networkResponse.clone());
                return networkResponse;
            })
            .catch(() => null);

        return cachedResponse || fetchPromise || Response.error();
    })());
});
