// Minimal PWA Service Worker for THE 덕 · The 德 (thethek.com)
// Safe pass-through: skips cross-origin, Range (MP4 video streaming), and /admin requests.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/admin')) return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => Response.error()));
  }
});
