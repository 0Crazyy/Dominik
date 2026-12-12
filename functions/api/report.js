// POST /api/report { id, reason, note } (a team) or { comment, reason, note } (a comment): tells the admins it breaks the rules.
// One report per account per team or comment; a second one answers { ok, already }. The reports wait in the Reports tab of /admin
import { DAY, json, needUser, readJson } from "../../server/session.js";

const PER_DAY = 10;
// Keep in step with REPORT_REASONS in js/comments.js
const REASONS = ["Offensive or hateful", "Spam or advertising", "Wrong or misleading build", "Copied from someone else", "Other"];
// Keep in step with COMMENT_REASONS in js/comments.js
const COMMENT_REASONS = ["Offensive or hateful", "Spam or advertising", "Other"];

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request);
  const onComment = body?.comment !== undefined;
  const id = Number(onComment ? body.comment : body?.id), reason = (onComment ? COMMENT_REASONS : REASONS).includes(body?.reason) ? body.reason : "";
  const note = typeof body?.note === "string" ? body.note.replace(/\s+/g, " ").trim().slice(0, 300) : "";
  if (!Number.isInteger(id) || !reason) return json({ error: "bad" }, 400);
  const target = await env.DB.prepare(onComment
    ? `SELECT c.user_id, c.team_id FROM comments c JOIN teams t ON t.id = c.team_id AND t.status = 'approved' LEFT JOIN users u ON u.id = c.user_id
        WHERE c.id = ? AND c.status = 'visible' AND COALESCE(u.banned, 0) = 0`
    : "SELECT user_id, id AS team_id FROM teams WHERE id = ? AND status = 'approved'").bind(id).first();
  if (!target) return json({ error: "gone" }, 404);
  if (target.user_id === user.id) return json({ error: "own" }, 400);
  const now = Date.now();
  // The day's limit counts both kinds together
  const { sent } = await env.DB.prepare(`SELECT (SELECT COUNT(*) FROM reports WHERE user_id = ?1 AND created > ?2)
      + (SELECT COUNT(*) FROM comment_reports WHERE user_id = ?1 AND created > ?2) AS sent`).bind(user.id, now - DAY).first();
  if (sent >= PER_DAY) return json({ error: "limit" }, 429);
  const text = note ? `${reason}: ${note}` : reason;
  const done = await (onComment
    ? env.DB.prepare("INSERT OR IGNORE INTO comment_reports (comment_id, team_id, user_id, reason, created) VALUES (?, ?, ?, ?, ?)").bind(id, target.team_id, user.id, text, now)
    : env.DB.prepare("INSERT OR IGNORE INTO reports (team_id, user_id, reason, created) VALUES (?, ?, ?, ?)").bind(id, user.id, text, now)).run();
  return json({ ok: true, already: !done.meta.changes });
}
