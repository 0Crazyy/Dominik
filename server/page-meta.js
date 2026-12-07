// Pages served by functions/ (a team's page, a user's page) are the file of another page with their own title, description
// and link-preview card, for Discord and search engines, which don't run app.js. app.js then draws the page itself.
// They are not cached: each answer reads the database, so a team taken down or erased, or an account erased, is gone at once.
// _headers doesn't reach these answers, so they carry its security headers themselves (server/security-headers.js)
import { secured } from "./security-headers.js";

export const SITE = "https://dominiko.app";

const html = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clip = (s, max) => s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
export const moved = (url, path) => Response.redirect(new URL(path, url).href, 301);
// file: the response of the page to copy. summary: lines of text. card: a shorter text for the link preview (summary when none).
// search: the sentence of search results (summary when none)
// back: [text, path] of a link under them
// image: the full address of the card's picture, or none to keep the one of the copied page
export function pageWithMeta({ file }, { path, title, summary, card = summary, search = summary, image, back }) {
  const description = clip(search, 300);
  const set = value => ({ element: el => el.setAttribute("content", value) });
  const response = new HTMLRewriter()
    .on("title", { element: el => el.setInnerContent(`${title} | Dominik PGR`) })
    .on('link[rel="canonical"]', { element: el => el.setAttribute("href", `${SITE}${path}`) })
    .on('meta[name="description"]', set(description.replace(/\n/g, " / ")))
    .on('meta[property="og:title"]', set(title))
    .on('meta[property="og:description"]', set(clip(card, 300)))
    .on('meta[property="og:url"]', set(`${SITE}${path}`))
    .on('meta[property="og:image"]', image ? set(image) : {})
    .on('meta[property="og:image:alt"]', set(title))
    // What the page says before app.js runs, for crawlers that read only the HTML
    .on("main#main", { element: el => el.setInnerContent(`<div class="page"><h1>${html(title)}</h1>${
      summary.split("\n").map(line => `<p>${html(line)}</p>`).join("")}${back ? `<p><a href="${html(back[1])}">${html(back[0])}</a></p>` : ""}</div>`, { html: true }) })
    .transform(new Response(file.body, file));
  const headers = secured(response.headers);
  headers.delete("content-length");
  headers.delete("etag");
  headers.set("cache-control", "no-cache");
  return new Response(response.body, { status: 200, headers });
}
// The page as it is, with a 404 for search engines: app.js says what is missing
export const notFound = file => new Response(file.body, { status: 404, headers: secured(file.headers) });
