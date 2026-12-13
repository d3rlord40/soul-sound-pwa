"use strict";
const CACHE = "soul-sound-static-v2-acesso-visitante";
const SAFE = new Set(["manifest.webmanifest", "icons/soul-sound.svg", "icons/soul-sound-192.png", "icons/soul-sound-512.png", "assets/anime-themes.css", "assets/player-search-redesign.css", "assets/anime-themes.js"]);
self.addEventListener("install", event => event.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll([...SAFE].map(p => new URL(p, self.registration.scope).href));
  await self.skipWaiting();
})()));
self.addEventListener("activate", event => event.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("soul-sound-static-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
  const r = event.request, u = new URL(r.url), scope = new URL(self.registration.scope);
  if (r.method !== "GET" || u.origin !== scope.origin || u.search || u.username || u.password ||
      r.headers.has("authorization") || r.headers.has("proxy-authorization") ||
      !u.pathname.startsWith(scope.pathname)) return;
  const rel = decodeURIComponent(u.pathname.slice(scope.pathname.length));
  // Exact allowlist only. Never cache navigations/HTML, auth, API, playlist or media/stream traffic.
  if (!SAFE.has(rel) || /auth|api|playlist|stream|audio|media|token|user/i.test(rel)) return;
  event.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(r, {ignoreSearch:false});
    if (hit) return hit;
    const response = await fetch(r);
    if (response.ok && response.type === "basic") await c.put(r, response.clone());
    return response;
  })());
});
