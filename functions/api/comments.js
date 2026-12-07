// /api/comments: the comments under a community team, with one level of replies.
// GET ?team=<id>: the visible comments, oldest first (up to 200). Open to everyone. A top comment out of sight that still
//   has visible replies comes as { id, deleted, created }, with no name and no text.
// POST { team, body, replyTo? }: adds one under the logged in account. Links are refused (spam), and the pace is limited per account.
//   replyTo is the comment being answered; the reply joins the group of its top comment.
// DELETE { id }: the author erases it for good (its row stays, empty, while it has replies); an admin hides it
//   (status removed), which closes its reports, and the action is logged.
// A new comment leaves a notification (/api/notifications) for the person answered and for the team's author; a deleted one takes it back.
import { textLinks } from "../../server/team.js";
import { cleanText, DAY, HOUR, isAdmin, json, logAdmin, needUser, readJson } from "../../server/session.js";
import { cleanAvatar, profileRow } from "../../server/profile.js";
import { dropEmptyComments } from "../../server/comments.js";

const MAX_LENGTH = 500, MAX_LISTED = 200;
const PER_MINUTE = 3, PER_HOUR = 30, PER_TEAM = 5; // comments one account can write (PER_TEAM: under one team, per hour; not for its author)

const NOTIFICATION_LIFE = 90 * DAY;

// In sight: not erased or hidden, and not from a banned account
const SHOWN = (c, u) => `${c}.status = 'visible' AND COALESCE(${u}.banned, 0) = 0`;

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ error: "off" }, 503);
  const id = Number(new URL(request.url).searchParams.get("team"));
  if (!Number.isInteger(id)) return json({ error: "bad" }, 400);
  // Only the comments of a team that is on the site: a removed team takes its comments down with it.
  // A banned account's comments are out of sight too, and come back if the ban is lifted
  const { results } = await env.DB.prepare(`SELECT c.id, c.user_id, c.body, c.created, c.parent_id, c.reply_to,
        (${SHOWN("c", "u")}) AS shown, COALESCE(u.name, 'Deleted account') AS author, p.avatar
      FROM comments c JOIN teams t ON t.id = c.team_id AND t.status = 'approved' LEFT JOIN users u ON u.id = c.user_id LEFT JOIN profiles p ON p.user_id = c.user_id
      WHERE c.team_id = ?1 AND ((${SHOWN("c", "u")}) OR (c.parent_id IS NULL AND EXISTS (SELECT 1 FROM comments r
        LEFT JOIN users ru ON ru.id = r.user_id WHERE r.parent_id = c.id AND ${SHOWN("r", "ru")})))
      ORDER BY c.created, c.id LIMIT ${MAX_LISTED}`).bind(id).all();
  const comments = results.map(r => r.shown
    ? { id: r.id, user: r.user_id, author: r.author, avatar: cleanAvatar(r.avatar) || "", body: r.body, created: r.created, parent: r.parent_id, replyTo: r.reply_to }
    : { id: r.id, deleted: true, created: r.created });
  return json({ comments }, 200, { "cache-control": "no-store" });
}

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, 4000);
  const team = Number(body?.team), text = cleanText(body?.body);
  const replyTo = body?.replyTo == null ? null : Number(body.replyTo);
  if (!Number.isInteger(team) || !text || (replyTo !== null && !Number.isInteger(replyTo))) return json({ error: "bad" }, 400);
  if (text.length > MAX_LENGTH) return json({ error: "long" }, 400);
  if (textLinks(text)) return json({ error: "links" }, 400);
  const target = await env.DB.prepare("SELECT user_id FROM teams WHERE id = ? AND status = 'approved'").bind(team).first();
  if (!target) return json({ error: "gone" }, 404);
  let answered = null;
  if (replyTo !== null) {
    answered = await env.DB.prepare(`SELECT c.user_id, c.parent_id FROM comments c LEFT JOIN users u ON u.id = c.user_id
        WHERE c.id = ? AND c.team_id = ? AND ${SHOWN("c", "u")}`).bind(replyTo, team).first();
    if (!answered) return json({ error: "nocomment" }, 404);
  }
  const parent = answered ? answered.parent_id ?? replyTo : null;

  const now = Date.now();
  // The same text is refused only in the same group: "thanks" to two people is fine
  const seen = await env.DB.prepare(`SELECT
      (SELECT COUNT(*) FROM comments WHERE user_id = ?1 AND created > ?2) AS minute,
      (SELECT COUNT(*) FROM comments WHERE user_id = ?1 AND created > ?3) AS hour,
      (SELECT COUNT(*) FROM comments WHERE user_id = ?1 AND team_id = ?4 AND created > ?3) AS here,
      (SELECT COUNT(*) FROM comments WHERE user_id = ?1 AND team_id = ?4 AND body = ?5 AND parent_id IS ?6 AND status = 'visible') AS same`)
    .bind(user.id, now - 60e3, now - HOUR, team, text, parent).first();
  if (seen.same) return json({ error: "duplicate" }, 409);
  const own = target.user_id === user.id;
  if (seen.minute >= PER_MINUTE || seen.hour >= PER_HOUR || (!own && seen.here >= PER_TEAM)) return json({ error: "limit" }, 429);

  // The answered comment is checked again in the INSERT itself: erased in between, no reply is left without its group
  const added = await env.DB.prepare(`INSERT INTO comments (team_id, user_id, body, created, parent_id, reply_to)
      SELECT ?1, ?2, ?3, ?4, ?5, ?6 WHERE ?6 IS NULL OR EXISTS (SELECT 1 FROM comments WHERE id = ?6 AND status = 'visible')`)
    .bind(team, user.id, text, now, parent, replyTo).run();
  if (!added.meta.changes) return json({ error: "nocomment" }, 404);
  const id = added.meta.last_row_id;

  // Who is told: the person answered, then the team's author, once each and never the writer.
  // Old ones are dropped here, so the table never grows without end
  const told = new Map();
  if (answered?.user_id) told.set(answered.user_id, "reply");
  if (target.user_id && !told.has(target.user_id)) told.set(target.user_id, "comment");
  told.delete(user.id);
  if (told.size) {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM notifications WHERE created < ?").bind(now - NOTIFICATION_LIFE),
      ...[...told].map(([to, type]) => env.DB.prepare("INSERT INTO notifications (user_id, type, team_id, comment_id, actor_id, created) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(to, type, team, id, user.id, now))
    ]);
  }
  const avatar = cleanAvatar((await profileRow(env, user.id))?.avatar) || "";
  return json({ ok: true, comment: { id, user: user.id, author: user.name, avatar, body: text, created: now, parent, replyTo } });
}

export async function onRequestDelete({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request);
  const id = Number(body?.id);
  if (!Number.isInteger(id)) return json({ error: "bad" }, 400);
  const row = await env.DB.prepare("SELECT user_id, team_id, status FROM comments WHERE id = ?").bind(id).first();
  if (!row || row.status === "deleted") return json({ error: "gone" }, 404);
  if (row.user_id === user.id) {
    // One batch (a transaction): emptied if it has replies, erased if not, and empty rows left without replies go too
    await env.DB.batch([
      env.DB.prepare("DELETE FROM notifications WHERE comment_id = ?").bind(id),
      env.DB.prepare("DELETE FROM comment_reports WHERE comment_id = ?").bind(id),
      env.DB.prepare(`UPDATE comments SET status = 'deleted', body = '', user_id = '' WHERE id = ?1
          AND EXISTS (SELECT 1 FROM comments r WHERE r.parent_id = ?1)`).bind(id),
      env.DB.prepare("DELETE FROM comments WHERE id = ? AND status <> 'deleted'").bind(id),
      dropEmptyComments(env)
    ]);
    return json({ ok: true, erased: true });
  }
  if (!isAdmin(env, user)) return json({ error: "forbidden" }, 403);
  if (row.status !== "visible") return json({ error: "gone" }, 404);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM notifications WHERE comment_id = ?").bind(id),
    env.DB.prepare("UPDATE comment_reports SET resolved = ? WHERE comment_id = ? AND resolved IS NULL").bind(Date.now(), id),
    env.DB.prepare("UPDATE comments SET status = 'removed' WHERE id = ?").bind(id)
  ]);
  await logAdmin(env, user.id, "remove", `comment ${id}`, `on team ${row.team_id}`);
  return json({ ok: true, removed: true });
}
