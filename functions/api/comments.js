// /api/comments: the comments under a community team.
// GET ?team=<id>: the visible comments, oldest first (up to 200). Open to everyone.
// POST { team, body }: adds one under the logged in account. Links are refused (spam), and the pace is limited per account.
// DELETE { id }: the author erases it for good; an admin hides it (status removed) and the action is logged.
// A new comment on someone else's team leaves its author a notification (/api/notifications); a deleted one takes it back.
import { textLinks } from "../../server/team.js";
import { cleanText, DAY, HOUR, isAdmin, json, logAdmin, needUser, readJson } from "../../server/session.js";
import { cleanAvatar, profileRow } from "../../server/profile.js";

const MAX_LENGTH = 500, MAX_LISTED = 200;
const PER_MINUTE = 3, PER_HOUR = 30, PER_TEAM = 5; // comments one account can write (PER_TEAM: under one team, per hour)

const NOTIFICATION_LIFE = 90 * DAY;

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ error: "off" }, 503);
  const id = Number(new URL(request.url).searchParams.get("team"));
  if (!Number.isInteger(id)) return json({ error: "bad" }, 400);
  // Only the comments of a team that is on the site: a removed team takes its comments down with it.
  // A banned account's comments are out of sight too, and come back if the ban is lifted
  const { results } = await env.DB.prepare(`SELECT c.id, c.user_id, c.body, c.created, COALESCE(u.name, 'Deleted account') AS author, p.avatar
      FROM comments c JOIN teams t ON t.id = c.team_id AND t.status = 'approved' LEFT JOIN users u ON u.id = c.user_id LEFT JOIN profiles p ON p.user_id = c.user_id
      WHERE c.team_id = ? AND c.status = 'visible' AND COALESCE(u.banned, 0) = 0 ORDER BY c.created LIMIT ${MAX_LISTED}`).bind(id).all();
  return json({ comments: results.map(r => ({ id: r.id, user: r.user_id, author: r.author, avatar: cleanAvatar(r.avatar) || "", body: r.body, created: r.created })) }, 200, { "cache-control": "no-store" });
}

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, 4000);
  const team = Number(body?.team), text = cleanText(body?.body);
  if (!Number.isInteger(team) || !text) return json({ error: "bad" }, 400);
  if (text.length > MAX_LENGTH) return json({ error: "long" }, 400);
  if (textLinks(text)) return json({ error: "links" }, 400);
  const target = await env.DB.prepare("SELECT user_id FROM teams WHERE id = ? AND status = 'approved'").bind(team).first();
  if (!target) return json({ error: "gone" }, 404);

  const now = Date.now();
  const seen = await env.DB.prepare(`SELECT
      (SELECT COUNT(*) FROM comments WHERE user_id = ?1 AND created > ?2) AS minute,
      (SELECT COUNT(*) FROM comments WHERE user_id = ?1 AND created > ?3) AS hour,
      (SELECT COUNT(*) FROM comments WHERE user_id = ?1 AND team_id = ?4 AND created > ?3) AS here,
      (SELECT COUNT(*) FROM comments WHERE user_id = ?1 AND team_id = ?4 AND body = ?5 AND status = 'visible') AS same`)
    .bind(user.id, now - 60e3, now - HOUR, team, text).first();
  if (seen.same) return json({ error: "duplicate" }, 409);
  if (seen.minute >= PER_MINUTE || seen.hour >= PER_HOUR || seen.here >= PER_TEAM) return json({ error: "limit" }, 429);

  const added = await env.DB.prepare("INSERT INTO comments (team_id, user_id, body, created) VALUES (?, ?, ?, ?)").bind(team, user.id, text, now).run();
  const id = added.meta.last_row_id;
  // The team's author is told, unless they wrote it. Old ones are dropped here, so the table never grows without end
  if (target.user_id && target.user_id !== user.id) {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM notifications WHERE created < ?").bind(now - NOTIFICATION_LIFE),
      env.DB.prepare("INSERT INTO notifications (user_id, type, team_id, comment_id, actor_id, created) VALUES (?, 'comment', ?, ?, ?, ?)")
        .bind(target.user_id, team, id, user.id, now)
    ]);
  }
  const avatar = cleanAvatar((await profileRow(env, user.id))?.avatar) || "";
  return json({ ok: true, comment: { id, user: user.id, author: user.name, avatar, body: text, created: now } });
}

export async function onRequestDelete({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request);
  const id = Number(body?.id);
  if (!Number.isInteger(id)) return json({ error: "bad" }, 400);
  const row = await env.DB.prepare("SELECT user_id, team_id, status FROM comments WHERE id = ?").bind(id).first();
  if (!row) return json({ error: "gone" }, 404);
  if (row.user_id === user.id) {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM notifications WHERE comment_id = ?").bind(id),
      env.DB.prepare("DELETE FROM comments WHERE id = ?").bind(id)
    ]);
    return json({ ok: true, erased: true });
  }
  if (!isAdmin(env, user)) return json({ error: "forbidden" }, 403);
  if (row.status !== "visible") return json({ error: "gone" }, 404);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM notifications WHERE comment_id = ?").bind(id),
    env.DB.prepare("UPDATE comments SET status = 'removed' WHERE id = ?").bind(id)
  ]);
  await logAdmin(env, user.id, "remove", `comment ${id}`, `on team ${row.team_id}`);
  return json({ ok: true, removed: true });
}
