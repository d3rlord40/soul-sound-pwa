"use strict";
const CACHE = "soul-sound-static-v10-v27";
const SAFE = new Set(["index.html", "manifest.webmanifest", "icons/soul-sound.svg", "icons/soul-sound-192.png", "icons/soul-sound-512.png", "assets/anime-themes.css", "assets/player-search-redesign.css", "assets/anime-themes.js", "assets/exclusive-playlist-client.js", "supabase-config.js"]);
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
  if (r.method !== "GET" || u.origin !== scope.origin || u.username || u.password ||
      r.headers.has("authorization") || r.headers.has("proxy-authorization") ||
      !u.pathname.startsWith(scope.pathname)) return;
  const rel = decodeURIComponent(u.pathname.slice(scope.pathname.length));
  const isNavigation = r.mode === "navigate" || rel === "" || rel === "index.html";
  // Nunca cachear auth, API, playlist, midia/stream ou tokens.
  if (/auth|api|playlist|stream|audio|media|token|user/i.test(rel)) return;
  if (isNavigation) {
    // Rede primeiro; sem rede, serve o index.html guardado (offline).
    event.respondWith((async () => {
      const c = await caches.open(CACHE);
      const indexUrl = new URL("index.html", scope).href;
      try {
        const response = await fetch(r);
        if (response.ok && response.type === "basic") await c.put(indexUrl, response.clone());
        return response;
      } catch (e) {
        const hit = await c.match(indexUrl);
        if (hit) return hit;
        throw e;
      }
    })());
    return;
  }
  if (u.search || !SAFE.has(rel)) return;
  event.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(r, {ignoreSearch: false});
    if (hit) return hit;
    const response = await fetch(r);
    if (response.ok && response.type === "basic") await c.put(r, response.clone());
    return response;
  })());
});
