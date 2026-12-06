// The site moved from dominiko.pages.dev to dominiko.app (December 2026). What a browser saves (Planner, checklist,
// Team Builder, menu...) belongs to one address, so the old one hands it to the new one in the link's #, which never
// reaches a server. The new address only fills keys it doesn't have yet: what was saved there already wins.
// Anyone can write such a link, so only the keys in KEYS move. dominik-sync never does: with a forged one, a link could make the
// sync send planted data to the visitor's account without asking. Without it, the moved data counts as an edit of this browser,
// and the sync asks before replacing a different copy in the account.
// Loaded first, in <head>, so the old address leaves before drawing anything. Each deploy's own copy
// (<hash>.dominiko.pages.dev) doesn't move. Once few visits come from the old address, swap this for a Bulk Redirect
// (301) in Cloudflare and remove this file, its <script> in index.html and its entries in tools/deploy.mjs and eslint.config.mjs.
(() => {
  const OLD = "dominiko.pages.dev", NEW = "https://dominiko.app", TAG = "#dominik-move=";
  const KEYS = ["calculator", "one-time", "editor", "editor-draft", "editor-help", "menu-pinned", "seen", "splash-deck", "splash-deck-last", "splash-recent", "splash-count",
    "site-notice", "cpk", "lang"].map(key => "dominik-" + key);
  if (location.hostname === OLD) {
    const saved = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (KEYS.includes(key)) saved[key] = localStorage.getItem(key);
      }
    } catch { /* storage blocked: nothing to hand over, the visitor still moves */ }
    const hash = Object.keys(saved).length ? TAG + encodeURIComponent(JSON.stringify({ saved, hash: location.hash })) : location.hash;
    location.replace(NEW + location.pathname + location.search + hash);
    return;
  }
  if (!location.hash.startsWith(TAG)) return;
  let hash = "";
  try {
    const moved = JSON.parse(decodeURIComponent(location.hash.slice(TAG.length)));
    if (typeof moved.hash === "string" && !moved.hash.startsWith(TAG)) hash = moved.hash;
    for (const [key, value] of Object.entries(moved.saved || {})) {
      if (KEYS.includes(key) && typeof value === "string" && localStorage.getItem(key) === null) localStorage.setItem(key, value);
    }
  } catch { /* a broken link or storage blocked: the page opens without the old copy */ }
  // The page's own # (like #cn on Patch History) comes back, without the data
  history.replaceState(history.state, "", location.pathname + location.search + hash);
})();
