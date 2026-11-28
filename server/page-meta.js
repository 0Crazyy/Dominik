// Pages served by functions/ (a team's page, a user's page) are the file of another page with their own title, description
// and link-preview card, for Discord and search engines, which don't run app.js. app.js then draws the page itself.
export const SITE = "https://dominiko.pages.dev";
const TTL = 60; // seconds such a page is kept in the Cloudflare cache of each data center

const html = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clip = (s, max) => s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
export const moved = (url, path) => Response.redirect(new URL(path, url).href, 301);
// Markdown marks would show as they are in a preview
export const plainText = s => String(s || "").replace(/[*_~`#>]+/g, "").trim();

// The copy of a page kept in the data center's cache, by address without the query
const cacheKey = url => new Request(`${url.origin}${url.pathname}`);
export const cached = url => caches.default.match(cacheKey(url));

// file: the response of the page to copy. summary: lines of text. back: [text, path] of a link under them.
// Answers the page and keeps it in the cache
export function pageWithMeta({ url, file, waitUntil }, { path, title, summary, back }) {
  const card = clip(summary, 300);
  const set = value => ({ element: el => el.setAttribute("content", value) });
  const response = new HTMLRewriter()
    .on("title", { element: el => el.setInnerContent(`${title} - Dominik`) })
    .on('link[rel="canonical"]', { element: el => el.setAttribute("href", `${SITE}${path}`) })
    .on('meta[name="description"]', set(card.replace(/\n/g, " / ")))
    .on('meta[property="og:title"]', set(title))
    .on('meta[property="og:description"]', set(card))
    .on('meta[property="og:url"]', set(`${SITE}${path}`))
    .on('meta[property="og:image:alt"]', set(title))
    // What the page says before app.js runs, for crawlers that read only the HTML
    .on("main#main", { element: el => el.setInnerContent(`<div class="page"><h1>${html(title)}</h1>${
      summary.split("\n").map(line => `<p>${html(line)}</p>`).join("")}${back ? `<p><a href="${html(back[1])}">${html(back[0])}</a></p>` : ""}</div>`, { html: true }) })
    .transform(new Response(file.body, file));
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("etag");
  const out = new Response(response.body, { status: 200, headers });
  const copy = out.clone();
  copy.headers.set("cache-control", `public, max-age=${TTL}`);
  waitUntil(caches.default.put(cacheKey(url), copy));
  return out;
}
// The page as it is, with a 404 for search engines: app.js says what is missing
export const notFound = file => new Response(file.body, { status: 404, headers: file.headers });
