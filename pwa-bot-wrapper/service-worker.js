self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { return self.clients.claim(); });
// Pass-through fetch (no caching); keeps it simple & installable.
self.addEventListener('fetch', () => {});
