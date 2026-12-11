const pages = 'pages-v1';
const files = 'files-v1';
const fileLimit = 200;
const blogOrigin = 'https://blog.acidineydias.dev';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== pages && name !== files).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

const kindOf = (request) => {
  const url = new URL(request.url);
  if (request.method !== 'GET') return null;
  if (url.origin === blogOrigin) return url.pathname.startsWith('/assets/') ? 'file' : null;
  if (url.origin !== location.origin) return null;
  if (request.mode === 'navigate') return /^\/(en|pt)\/([^.]*\/)?$/.test(url.pathname) ? 'page' : null;
  if (url.pathname.startsWith('/_astro/')) return 'hashed';
  if (/^\/(logos|icons|favicon|blog-covers)\//.test(url.pathname)) return 'file';
  return null;
};

const trim = async (cache) => {
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - fileLimit)).map((key) => cache.delete(key)));
};

const store = async (cacheName, request) => {
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') {
    const cache = await caches.open(cacheName);
    await cache.put(request.url, response.clone());
    if (cacheName === files) await trim(cache);
  }
  return response;
};

const fromCache = (cacheName, request) => caches.match(request.url, { cacheName });

self.addEventListener('fetch', (event) => {
  const kind = kindOf(event.request);
  if (!kind) return;
  const cacheName = kind === 'page' ? pages : files;
  if (kind === 'hashed') {
    event.respondWith(fromCache(cacheName, event.request).then((cached) => cached ?? store(cacheName, event.request)));
    return;
  }
  const fresh = store(cacheName, event.request);
  event.waitUntil(fresh.catch(() => undefined));
  event.respondWith(fromCache(cacheName, event.request).then((cached) => cached ?? fresh));
});
