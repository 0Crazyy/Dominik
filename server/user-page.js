// A user's page: /user/<Discord id>/<name>, every team the account has on the site (userPage() in app.js draws it).
// The Discord id is already public in /api/teams. No file exists for the address, so this serves the home page's file
// with the user's title and link-preview card (server/page-meta.js). Used by functions/user.
import { teamSlug } from "./team.js";
import { cached, moved, notFound, pageWithMeta } from "./page-meta.js";

export async function userPage({ request, params, env, waitUntil }) {
  const [id] = params.path || [];
  const url = new URL(request.url);
  const file = () => env.ASSETS.fetch(new URL("/", url));
  // A Discord id is a number; the test accounts of DEV_LOGIN have ids like dev-user
  if (!/^[\w-]{1,32}$/.test(id || "")) return notFound(await file());
  const hit = await cached(url);
  if (hit) return hit;
  const user = env.DB && await env.DB.prepare(`SELECT u.name, COUNT(t.id) AS teams, (SELECT COUNT(*) FROM likes l JOIN teams x ON x.id = l.team_id
      WHERE x.user_id = u.id AND x.status = 'approved') AS likes
      FROM users u JOIN teams t ON t.user_id = u.id AND t.status = 'approved' WHERE u.id = ? GROUP BY u.id`).bind(id).first();
  // No such account, or none of its teams is on the site
  if (!user) return notFound(await file());
  const path = `/user/${id}/${teamSlug(user.name)}`;
  // A name changed since the link was made: on to the address of today
  if (url.pathname !== path) return moved(url, path);
  const count = `${user.teams} team${user.teams === 1 ? "" : "s"}`;
  const summary = `${count} by ${user.name} on Dominik, Punishing: Gray Raven builds.${user.likes ? ` ♥ ${user.likes}` : ""}`;
  return pageWithMeta({ url, file: await file(), waitUntil }, { path, title: `${user.name}'s teams`, summary });
}
