/* Meletra service worker: makes the app installable, works offline,
   and gives the installed app an icon that matches your theme.
   Bump VERSION whenever you upload a new index.html so everyone gets the update. */
const VERSION = 'meletra-v16';
const SHELL = ['./', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
const THEMES = ['notebook','matcha','ocean','rose','mono','dawn','lagoon','citrus','sky','blossom',
  'graphite','forest','plum','nord','espresso','midnight','aurora','ember','nebula','abyss'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* manifest.webmanifest?t=ocean -> the same manifest, with that theme's icons */
async function themedManifest(url) {
  const t = url.searchParams.get('t');
  let res;
  try { res = await fetch('manifest.webmanifest', { cache: 'no-cache' }); caches.open(VERSION).then(c => c.put('manifest.webmanifest', res.clone())); }
  catch (e) { res = await caches.match('manifest.webmanifest'); }
  if (!res) return new Response('{}', { headers: { 'Content-Type': 'application/manifest+json' } });
  const m = await res.clone().json().catch(() => null);
  if (!m || !THEMES.includes(t)) return res;
  m.icons = [
    { src: 'icons/themes/' + t + '-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/themes/' + t + '-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/themes/' + t + '-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ];
  return new Response(JSON.stringify(m), { headers: { 'Content-Type': 'application/manifest+json' } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin && url.pathname.endsWith('/manifest.webmanifest') && url.searchParams.has('t')) {
    e.respondWith(themedManifest(url));
    return;
  }

  // The app page: try the network first so updates arrive, fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return res;
    }).catch(() => caches.match('index.html')));
    return;
  }

  // Icons and other files from this site: use the saved copy, fetch if missing.
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
    })));
    return;
  }

  // Fonts and other outside files: show the saved copy straight away, refresh it in the background.
  e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
