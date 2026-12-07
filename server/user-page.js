// A user's page: /user/<Discord id>/<name>, the account's profile and every team it has on the site (userPage() in app.js
// draws it). It exists for any account, with teams or not.
// The Discord id is already public in /api/teams. No file exists for the address, so this serves the home page's file
// with the user's title and link-preview card (server/page-meta.js). Used by functions/user.
import { teamSlug } from "./team.js";
import { moved, notFound, pageWithMeta } from "./page-meta.js";

export async function userPage({ request, params, env }) {
  const [id] = params.path || [];
  const url = new URL(request.url);
  const file = () => env.ASSETS.fetch(new URL("/", url));
  // A Discord id is a number; the test accounts of DEV_LOGIN have ids like dev-user
  if (!/^[\w-]{1,32}$/.test(id || "")) return notFound(await file());
  const user = env.DB && await env.DB.prepare(`SELECT u.name, u.banned, COUNT(t.id) AS teams, (SELECT COUNT(*) FROM likes l JOIN teams x ON x.id = l.team_id
      WHERE x.user_id = u.id AND x.status = 'approved') AS likes
      FROM users u LEFT JOIN teams t ON t.user_id = u.id AND t.status = 'approved' WHERE u.id = ? GROUP BY u.id`).bind(id).first();
  // No such account, or a banned one with none of its teams on the site
  if (!user || (user.banned && !user.teams)) return notFound(await file());
  const path = `/user/${id}/${teamSlug(user.name)}`;
  // A name changed since the link was made: on to the address of today
  if (url.pathname !== path) return moved(url, path);
  const count = `${user.teams} team${user.teams === 1 ? "" : "s"}`;
  const likes = user.likes && `${user.likes} like${user.likes === 1 ? "" : "s"}`;
  const summary = [user.teams ? `${count} by ${user.name} on Dominik, Punishing: Gray Raven builds` : `${user.name} on Dominik, Punishing: Gray Raven builds`,
    likes].filter(Boolean).join("\n");
  const card = [user.teams && count, likes].filter(Boolean).join(" · ") || "Dominik profile";
  return pageWithMeta({ file: await file() }, { path, title: `${user.name}'s profile`, summary, card });
}
