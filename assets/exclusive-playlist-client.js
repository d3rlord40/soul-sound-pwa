(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SoulSoundExclusivePlaylist = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TABLE = "soul_sound_exclusive_playlist_items";
  const COLUMNS = "id,position,title,artist,source_url";
  const MAX_ITEMS = 20;

  function audiusPage(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" ||
          !["audius.co", "www.audius.co"].includes(url.hostname) ||
          url.username || url.password || url.port || url.pathname === "/") return "";
      return "https://audius.co" + url.pathname.replace(/\/$/, "");
    } catch (_) { return ""; }
  }

  function safeRows(data) {
    if (!Array.isArray(data)) return [];
    const rows = [];
    for (const row of data) {
      if (!row || typeof row !== "object" || !Number.isSafeInteger(row.position) || row.position < 0 ||
          typeof row.title !== "string" || typeof row.artist !== "string" ||
          typeof row.source_url !== "string") continue;
      const title = row.title.normalize("NFC").trim();
      const artist = row.artist.normalize("NFC").trim();
      const sourceUrl = audiusPage(row.source_url);
      if (!title || title.length > 300 || !artist || artist.length > 160 ||
          (row.source_url.trim() !== "" && !sourceUrl)) continue;
      // Preserve a missing source link as unplayable so the UI reports it; never substitute another track.
      // Whitelist only display/lookup fields; never leak extra backend columns to the UI.
      rows.push({ position: row.position, title, artist, source_url: sourceUrl });
    }
    rows.sort((a, b) => a.position - b.position);
    return rows.slice(0, MAX_ITEMS);
  }

  function createExclusivePlaylistClient(supabase) {
    const auth = supabase && supabase.auth;
    if (!auth || typeof auth.getSession !== "function" ||
        typeof auth.onAuthStateChange !== "function" ||
        typeof supabase.from !== "function") {
      throw new Error("Exclusive playlist client requires an authenticated Supabase client.");
    }

    let generation = 0;
    let disposed = false;
    const subscriptionResult = auth.onAuthStateChange(function () {
      generation += 1;
    });
    const subscription = subscriptionResult && subscriptionResult.data &&
      subscriptionResult.data.subscription;
    if (!subscription || typeof subscription.unsubscribe !== "function") {
      throw new Error("Exclusive playlist auth subscription is unavailable.");
    }

    async function currentSession() {
      const result = await auth.getSession();
      if (!result || result.error) throw new Error("Could not verify the current session.");
      return result.data && result.data.session;
    }

    async function load() {
      if (disposed) throw new Error("Exclusive playlist client is closed.");
      const startGeneration = generation;
      const session = await currentSession();
      if (disposed || startGeneration !== generation) return [];
      const userId = session && session.user && session.user.id;
      const token = session && session.access_token;
      if (typeof userId !== "string" || !userId || typeof token !== "string" || !token) return [];

      const result = await supabase.from(TABLE).select(COLUMNS)
        .eq("user_id", userId).order("position", { ascending: true });
      if (!result || result.error) throw new Error("Exclusive playlist request failed.");

      // Discard results after logout, account switch, or token refresh/rotation.
      if (disposed || startGeneration !== generation) return [];
      const verified = await currentSession();
      if (disposed || startGeneration !== generation || !verified ||
          !verified.user || verified.user.id !== userId || verified.access_token !== token) return [];
      return safeRows(result.data);
    }

    return {
      load,
      dispose: function () {
        if (disposed) return;
        disposed = true;
        generation += 1;
        subscription.unsubscribe();
      }
    };
  }

  return { createExclusivePlaylistClient };
});
