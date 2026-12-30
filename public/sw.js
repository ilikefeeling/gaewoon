// Minimal PWA Service Worker for 더 덕 · The 德 (thethek.com)
// Enables native "앱으로 저장하기 (Add to Home Screen)" install prompt without stale-cache issues.
const CACHE_NAME = 'thethek-pwa-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Network-first pass-through so updates are always fresh
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

