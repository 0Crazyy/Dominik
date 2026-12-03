// GET /api/teams: every team on the site, with its author, likes and last edit (updated, null if never edited), read from the database.
// Newest first, as the page lists them. Each page asks once per visit. The answer is kept 30 s in the Cloudflare cache of each data center, so busy hours
// don't read the database on every visit. After publishing, liking or deleting, the page asks with ?fresh=<time>, which skips that cache,
// so the person sees the change at once. Only a logged-in account can skip it (those actions all need one): for anyone else, ?fresh= and any
// other query are ignored and the cached copy answers, so a loop of made-up queries can't read the whole table on every request.
import { currentUser } from "../../server/session.js";

const TTL = 30;

export async function onRequestGet({ request, env, waitUntil }) {
  const url = new URL(request.url), cache = caches.default;
  // One cache entry for every query: the address without its query string
  const key = new Request(`${url.origin}${url.pathname}`);
  const fresh = url.searchParams.has("fresh") && Boolean(await currentUser(request, env));
  if (!fresh) {
    const hit = await cache.match(key);
    if (hit) return hit;
  }
  const { results } = await env.DB.prepare(`SELECT t.id, t.team, t.created, t.updated, t.user_id, COALESCE(u.name, t.author) AS author,
      (SELECT COUNT(*) FROM likes l WHERE l.team_id = t.id) AS likes
      FROM teams t LEFT JOIN users u ON u.id = t.user_id WHERE t.status = 'approved' ORDER BY t.created DESC`).all();
  const body = JSON.stringify(results.map(row => ({ id: row.id, author: row.author, user: row.user_id || "", created: row.created, updated: row.updated || null, likes: row.likes, team: JSON.parse(row.team) })));
  const headers = { "content-type": "application/json; charset=utf-8", "x-content-type-options": "nosniff" };
  // A fresh read also refreshes the cache, so other visitors see the change at once too
  waitUntil(cache.put(key, new Response(body, { headers: { ...headers, "cache-control": `public, max-age=${TTL}` } })));
  // The browser itself keeps nothing: the next page asks again, and gets the data center's copy
  return new Response(body, { headers: { ...headers, "cache-control": "no-store" } });
}
