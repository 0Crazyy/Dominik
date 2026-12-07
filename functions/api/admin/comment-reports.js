// /api/admin/comment-reports: the comments with open reports, for the Reports tab of /admin. Admins only.
// GET: { comments }, the most reported first (up to 100), each with its reasons.
// POST { id }: keeps the comment and closes its reports; logged. Taking one down is DELETE /api/comments, which closes them too
import { json, logAdmin, needAdmin, readJson } from "../../../server/session.js";
import { OPEN_COMMENT_REPORTS } from "../../../server/comments.js";

const LIMIT = 100;

export async function onRequestGet({ request, env }) {
  const { error } = await needAdmin(request, env, { write: false });
  if (error) return error;
  const { results } = await env.DB.prepare(`SELECT c.id, c.team_id, c.user_id, c.body, c.created, t.page, t.team,
      COALESCE(u.name, 'Deleted account') AS author, COUNT(*) AS report_count, json_group_array(r.reason) AS reports
      ${OPEN_COMMENT_REPORTS} GROUP BY c.id ORDER BY report_count DESC, c.created DESC LIMIT ${LIMIT}`).all();
  return json({ comments: results.map(({ team, reports, ...row }) => ({ ...row, name: JSON.parse(team).name, reports: JSON.parse(reports) })) });
}

export async function onRequestPost({ request, env }) {
  const { user, error } = await needAdmin(request, env);
  if (error) return error;
  const body = await readJson(request);
  const id = Number(body?.id);
  if (!Number.isInteger(id)) return json({ error: "bad" }, 400);
  const done = await env.DB.prepare("UPDATE comment_reports SET resolved = ? WHERE comment_id = ? AND resolved IS NULL").bind(Date.now(), id).run();
  if (!done.meta.changes) return json({ error: "state" }, 409);
  await logAdmin(env, user.id, "dismiss", `comment ${id}`);
  return json({ ok: true });
}
