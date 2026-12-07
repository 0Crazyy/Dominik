// A community team's own address: /energy/fire/5/lucia-burn-team. 5 is the team's id in the database, the name part is only
// there to read well. No file exists for it, so this serves the file of its page (/energy/fire, written by tools/make-embeds.mjs)
// with the title, description and link-preview card of the team (server/page-meta.js).
// app.js then reads the id from the address and opens the team. Used by functions/energy, functions/effect and functions/special.
import { MOVED_PAGES, teamFocus, teamSlug } from "./team.js";
import { moved, notFound, pageWithMeta } from "./page-meta.js";

export async function teamPage({ request, params, env, next }) {
  const [page, id] = params.path || [];
  const url = new URL(request.url), kind = url.pathname.split("/")[1];
  // A page that changed address (/effect/disruption is now /special/disruption): on to the new one, team and all
  const movedTo = MOVED_PAGES[`${kind}/${page}`];
  if (movedTo) return moved(url, `/${movedTo}${id ? `/${params.path.slice(1).join("/")}` : ""}`);
  // /energy and /energy/fire are plain pages: the static file answers
  if (!id) return next();
  const base = `/${kind}/${page}`;
  // The builds once written in app.js had a name and no number (/energy/ice/leia-sub-dps): their page lists the teams now
  if (!/^[1-9]\d{0,9}$/.test(id)) return moved(url, base);
  const file = await env.ASSETS.fetch(new URL(base, url));
  if (!file.ok) return file;
  const row = env.DB && await env.DB.prepare(`SELECT t.team, COALESCE(u.name, t.author) AS author
      FROM teams t LEFT JOIN users u ON u.id = t.user_id WHERE t.id = ? AND t.status = 'approved'`).bind(Number(id)).first();
  let team = null;
  try { team = row && JSON.parse(row.team); } catch { /* a broken row reads as a team that is not there */ }
  // Not on the site (deleted, hidden, never existed)
  if (!team) return notFound(file);
  // A team saved before its page moved still says the old page: the new one is its address, or the two would redirect in a loop
  const path = `/${MOVED_PAGES[team.page] || team.page}/${id}/${teamSlug(team.name)}`;
  // On another page, or under an old name: on to the address of today
  if (url.pathname !== path) return moved(url, path);
  // Author and members only: the team's guide stays on the page, out of the preview
  const members = (team.cards || []).map(c => c?.char).filter(Boolean).join(" · ");
  const summary = [`Team by ${row.author || "a Dominik user"}`, members].filter(Boolean).join("\n");
  // The card shows the team's focus character, with the picture of its construct page (embed/characters.json, by make-embeds).
  // Without it the card keeps the picture of the team's page
  const pictures = await env.ASSETS.fetch(new URL("/embed/characters.json", url)).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  const image = pictures[teamFocus(team)];
  const search = `Punishing: Gray Raven team by ${row.author || "a Dominik user"}${members ? `: ${members}` : ""}.`;
  return pageWithMeta({ file }, { path, title: team.name?.trim() || "Untitled team", summary, search, image, back: ["All teams on this page", base] });
}
