// A community team's own address: /energy/fire/5/lucia-burn-team. 5 is the team's id in the database, the name part is only
// there to read well. No file exists for it, so this serves the file of its page (/energy/fire, written by tools/make-embeds.mjs)
// with the title, description and link-preview card of the team (server/page-meta.js).
// app.js then reads the id from the address and opens the team. Used by functions/energy, functions/effect and functions/special.
import { teamSlug } from "./team.js";
import { cached, moved, notFound, pageWithMeta, plainText } from "./page-meta.js";

export async function teamPage({ request, params, env, next, waitUntil }) {
  const [page, id] = params.path || [];
  // /energy and /energy/fire are plain pages: the static file answers
  if (!id) return next();
  const url = new URL(request.url), kind = url.pathname.split("/")[1];
  const base = `/${kind}/${page}`;
  // The builds once written in app.js had a name and no number (/energy/ice/leia-sub-dps): their page lists the teams now
  if (!/^[1-9]\d{0,9}$/.test(id)) return moved(url, base);
  const hit = await cached(url);
  if (hit) return hit;
  const file = await env.ASSETS.fetch(new URL(base, url));
  if (!file.ok) return file;
  const row = env.DB && await env.DB.prepare(`SELECT t.team, COALESCE(u.name, t.author) AS author
      FROM teams t LEFT JOIN users u ON u.id = t.user_id WHERE t.id = ? AND t.status = 'approved'`).bind(Number(id)).first();
  let team = null;
  try { team = row && JSON.parse(row.team); } catch { /* a broken row reads as a team that is not there */ }
  // Not on the site (deleted, hidden, never existed)
  if (!team) return notFound(file);
  const path = `/${team.page}/${id}/${teamSlug(team.name)}`;
  // On another page, or under an old name: on to the address of today
  if (url.pathname !== path) return moved(url, path);
  const members = (team.cards || []).map(c => c?.char).filter(Boolean).join(", ");
  const summary = [`Team by ${row.author || "a Dominik user"}${members ? `: ${members}` : ""}.`, plainText(team.desc)].filter(Boolean).join("\n");
  return pageWithMeta({ url, file, waitUntil }, { path, title: team.name?.trim() || "Untitled team", summary, back: ["All teams on this page", base] });
}
