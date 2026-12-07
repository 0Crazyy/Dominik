// GET /api/admin/stats: the counts at the top of the admin panel (/admin) and on its tabs. Admins only
import { json, needAdmin } from "../../../server/session.js";
import { OPEN_COMMENT_REPORTS } from "../../../server/comments.js";

export async function onRequestGet({ request, env }) {
  const { error } = await needAdmin(request, env, { write: false });
  if (error) return error;
  const row = await env.DB.prepare(`SELECT
      (SELECT COUNT(DISTINCT team_id) FROM reports WHERE resolved IS NULL)
        + (SELECT COUNT(DISTINCT r.comment_id) ${OPEN_COMMENT_REPORTS}) AS reported,
      (SELECT COUNT(*) FROM teams WHERE status = 'approved') AS approved,
      (SELECT COUNT(*) FROM teams WHERE status = 'removed') AS removed,
      (SELECT COUNT(*) FROM teams WHERE status = 'pending') AS pending,
      (SELECT COUNT(*) FROM teams WHERE status = 'rejected') AS rejected,
      (SELECT COUNT(*) FROM users) AS users,
      (SELECT COUNT(*) FROM users WHERE role = 'admin') AS admins,
      (SELECT COUNT(*) FROM users WHERE banned = 1) AS banned`).first();
  return json(row);
}
