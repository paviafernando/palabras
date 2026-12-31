// Palabra secreta sin internet: guarda todo el juego la primera vez. (Generado: V cambia sola cuando cambia algo de piel/)
const V = '9a881fb0e2', C = 'palabras-' + V;
const BASE = ["/", "/pf-lang.js", "/pf-lang-dict.js", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/words.js", "/words-en.js", "https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js", "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"];
const PIEL = ["arte.js", "emoji.ttf", "fonts/LICENSE-fredoka.txt", "fonts/LICENSE-luckiest-guy.txt", "fonts/fredoka-500.woff2", "fonts/fredoka-600.woff2", "fonts/fredoka-700.woff2", "fonts/luckiest-guy.woff2", "img/barro.webp", "img/barrop.webp", "img/cerdo.webp", "img/chanchap.webp", "img/chancho.webp", "img/feria_l.webp", "img/feria_p.webp", "img/feria_pr_l.webp", "img/feria_pr_p.webp", "img/globo0.webp", "img/globo1.webp", "img/globo2.webp", "img/globo3.webp", "img/globo4.webp", "img/globo5.webp", "img/globo6.webp", "img/globo7.webp", "img/globo8.webp", "img/globo9.webp", "img/huesito.webp", "img/oveja.webp", "img/pal1_en.webp", "img/pal1_es.webp", "img/pal2_en.webp", "img/pal2_es.webp", "music/feria.mp3", "music/globos.mp3", "piel.css", "piel.js", "sfx/aplauso.mp3", "sfx/baja.mp3", "sfx/barro.mp3", "sfx/bien.mp3", "sfx/brillo.mp3", "sfx/confeti.mp3", "sfx/gana.mp3", "sfx/globo.mp3", "sfx/magia.mp3", "sfx/mal.mp3", "sfx/moneda.mp3", "sfx/pierde.mp3", "sfx/sobre.mp3", "sfx/sube.mp3", "sfx/tecla.mp3", "sfx/toque.mp3", "sfx/turno.mp3", "voz.js", "voz/en-c1.mp3", "voz/en-c10.mp3", "voz/en-c11.mp3", "voz/en-c12.mp3", "voz/en-c13.mp3", "voz/en-c14.mp3", "voz/en-c15.mp3", "voz/en-c2.mp3", "voz/en-c3.mp3", "voz/en-c4.mp3", "voz/en-c5.mp3", "voz/en-c6.mp3", "voz/en-c7.mp3", "voz/en-c8.mp3", "voz/en-c9.mp3", "voz/en-letras.mp3", "voz/es-c1.mp3", "voz/es-c10.mp3", "voz/es-c11.mp3", "voz/es-c12.mp3", "voz/es-c13.mp3", "voz/es-c14.mp3", "voz/es-c15.mp3", "voz/es-c2.mp3", "voz/es-c3.mp3", "voz/es-c4.mp3", "voz/es-c5.mp3", "voz/es-c6.mp3", "voz/es-c7.mp3", "voz/es-c8.mp3", "voz/es-c9.mp3", "voz/es-letras.mp3"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil((async () => {
  const c = await caches.open(C), una = (u) => c.add(new Request(u, { cache: u[0] === '/' ? 'reload' : 'default' })).catch(() => {});
  await Promise.all(BASE.map(una));
  // de a tandas, para no trabar la conexión mientras se juega
  for (let i = 0; i < PIEL.length; i += 8) await Promise.all(PIEL.slice(i, i + 8).map((u) => una('/piel/' + u)));
})()); });
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== C) await caches.delete(k);
  await self.clients.claim();
})()));
const save = (key, r) => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(C).then((c) => c.put(key, cp)); } return r; };
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) {
    if (!/cdn\.jsdelivr\.net/.test(u.host)) return;
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => save(req, r)))); return;
  }
  // dibujos, voces y música: primero lo guardado (no cambian dentro de una versión)
  if (/^\/piel\/.*\.(webp|png|mp3|ttf|woff2)$/.test(u.pathname)) { e.respondWith(caches.open(C).then((c) => c.match(u.pathname)).then((hit) => hit || fetch(req).then((r) => save(u.pathname, r)))); return; }
  const key = req.mode === 'navigate' ? '/' : req;
  e.respondWith(fetch(req).then((r) => save(key, r)).catch(async () => (await caches.match(key, { ignoreSearch: true })) || Response.error()));
});
