// /api/admin/reports: every report tied to one account, for the admin panel (/admin). Admins only; deleting is logged.
// GET ?user=<Discord id>: { received, sent }. received: the reports on the account's teams; sent: the reports it made.
// Open and archived both (archived: an admin closed it, resolved has the time), newest first, up to 200 each.
// POST { user, ids }: deletes reports of that account that are archived. An open report is never deleted here: it is closed
// first by deciding on its team (Teams tab). Once deleted, the same account can report that team again
import { json, logAdmin, needAdmin, readJson } from "../../../server/session.js";

const LIMIT = 200, MAX_IDS = 500;
const COLUMNS = `r.id, r.reason, r.created, r.resolved, r.team_id, t.page, t.status, json_extract(t.team, '$.name') AS team`;

export async function onRequestGet({ request, env }) {
  const { error } = await needAdmin(request, env, { write: false });
  if (error) return error;
  const user = new URL(request.url).searchParams.get("user") || "";
  if (!user || user.length > 40) return json({ error: "bad" }, 400);
  const [received, sent] = await env.DB.batch([
    env.DB.prepare(`SELECT ${COLUMNS}, r.user_id AS other_id, u.name AS other FROM reports r JOIN teams t ON t.id = r.team_id
        LEFT JOIN users u ON u.id = r.user_id WHERE t.user_id = ? ORDER BY r.created DESC LIMIT ${LIMIT}`).bind(user),
    env.DB.prepare(`SELECT ${COLUMNS}, t.user_id AS other_id, COALESCE(u.name, t.author) AS other FROM reports r JOIN teams t ON t.id = r.team_id
        LEFT JOIN users u ON u.id = t.user_id WHERE r.user_id = ? ORDER BY r.created DESC LIMIT ${LIMIT}`).bind(user)
  ]);
  return json({ received: received.results, sent: sent.results });
}

export async function onRequestPost({ request, env }) {
  const { user: admin, error } = await needAdmin(request, env);
  if (error) return error;
  const body = await readJson(request, 20000);
  const user = typeof body?.user === "string" ? body.user : "";
  const ids = Array.isArray(body?.ids) ? [...new Set(body.ids)].filter(Number.isInteger) : [];
  if (!user || user.length > 40 || !ids.length || ids.length > MAX_IDS) return json({ error: "bad" }, 400);
  // Only archived reports that belong to this account, received or sent: ids of other accounts are left alone.
  // The ids go as one JSON list: D1 takes at most 100 values per query
  const done = await env.DB.prepare(`DELETE FROM reports WHERE id IN (SELECT value FROM json_each(?1)) AND resolved IS NOT NULL
      AND (user_id = ?2 OR team_id IN (SELECT id FROM teams WHERE user_id = ?2))`).bind(JSON.stringify(ids), user).run();
  const deleted = done.meta?.changes || 0;
  if (deleted) await logAdmin(env, admin.id, "purge", `user ${user}`, `${deleted} archived report${deleted === 1 ? "" : "s"}`);
  return json({ ok: true, deleted });
}
