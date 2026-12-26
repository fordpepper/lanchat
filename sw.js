// Answers from the local copy at once, then refreshes that copy in the background when online.
const C = 'lanchat', FILES = ['./', 'qr.js']
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const key = e.request.mode === 'navigate' ? './' : e.request.url
  const fresh = caches.open(C).then(async c => {
    const r = await fetch(key, {cache: 'no-cache'})
    if (r.ok) await c.put(key, r.clone())
    return r
  })
  e.waitUntil(fresh.catch(() => {}))
  e.respondWith(caches.open(C).then(c => c.match(key)).then(r => r || fresh))
})
