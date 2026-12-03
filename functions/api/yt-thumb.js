// GET /api/yt-thumb?id=<11-character YouTube id>: the thumbnail of a video shown in a team's guide, served from this site.
// The visitor's browser never talks to YouTube (the page's CSP allows no outside images, and nothing loads from YouTube until
// play is pressed): this function fetches the small picture (480x360, about 20 KB) once, and the Cloudflare cache of each data
// center and the visitor's browser keep it for a week. Only ids written in a published team's guide ("[video:id]") are served,
// so this is not an open proxy for YouTube pictures.
const ID = /^[A-Za-z0-9_-]{11}$/;
const WEEK = 7 * 24 * 3600;

export async function onRequestGet({ request, env, waitUntil }) {
  const url = new URL(request.url), id = url.searchParams.get("id") || "";
  if (!ID.test(id)) return new Response("Bad id", { status: 400 });
  const cache = caches.default, key = new Request(`${url.origin}${url.pathname}?id=${id}`);
  const hit = await cache.match(key);
  if (hit) return hit;
  // "_" is a wildcard in LIKE: harmless here, it only matches one more character of the same line
  const used = await env.DB.prepare("SELECT 1 FROM teams WHERE status = 'approved' AND team LIKE ? LIMIT 1").bind(`%[video:${id}]%`).first();
  // A miss is cached for a minute too, so repeated requests for an unused id don't each scan the teams table
  const miss = () => {
    const res = new Response("Not found", { status: 404, headers: { "cache-control": "public, max-age=60" } });
    waitUntil(cache.put(key, res.clone()));
    return res;
  };
  if (!used) return miss();
  const origin = await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
  if (!origin.ok) return miss();
  const response = new Response(origin.body, { headers: {
    "content-type": "image/jpeg", "x-content-type-options": "nosniff", "cache-control": `public, max-age=${WEEK}`
  } });
  waitUntil(cache.put(key, response.clone()));
  return response;
}
