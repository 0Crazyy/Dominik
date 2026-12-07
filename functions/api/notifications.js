// /api/notifications: what happened on the account's teams (for now, new comments).
// GET: { notifications, unread }, newest first (up to 50). POST { id } or { all: true }: marks as read.
import { json, needUser, readJson } from "../../server/session.js";
import { unreadCount, VISIBLE_NOTIFICATIONS } from "../../server/notifications.js";
import { cleanAvatar } from "../../server/profile.js";

const MAX_LISTED = 50, EXCERPT = 140;

export async function onRequestGet({ request, env }) {
  const { user, error } = await needUser(request, env, { write: false });
  if (error) return error;
  const { results } = await env.DB.prepare(`SELECT n.id, n.type, n.team_id, n.comment_id, n.created, n.read, t.page, t.team,
      u.id AS actor_id, u.name AS actor, p.avatar, c.body
      ${VISIBLE_NOTIFICATIONS} LEFT JOIN profiles p ON p.user_id = u.id
      WHERE n.user_id = ? ORDER BY n.created DESC LIMIT ${MAX_LISTED}`).bind(user.id).all();
  const notifications = results.map(r => ({ id: r.id, type: r.type, team: r.team_id, page: r.page, name: JSON.parse(r.team).name,
    comment: r.comment_id, actor: r.actor_id, actorName: r.actor, avatar: cleanAvatar(r.avatar) || "",
    excerpt: r.body.length > EXCERPT ? `${r.body.slice(0, EXCERPT - 1).trimEnd()}…` : r.body, created: r.created, read: Boolean(r.read) }));
  return json({ notifications, unread: await unreadCount(env, user.id) });
}

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request);
  const id = Number(body?.id);
  if (body?.all !== true && !Number.isInteger(id)) return json({ error: "bad" }, 400);
  // user_id in the WHERE: an account only ever marks its own
  const update = body.all === true
    ? env.DB.prepare("UPDATE notifications SET read = ?1 WHERE user_id = ?2 AND read IS NULL").bind(Date.now(), user.id)
    : env.DB.prepare("UPDATE notifications SET read = ?1 WHERE user_id = ?2 AND id = ?3 AND read IS NULL").bind(Date.now(), user.id, id);
  await update.run();
  return json({ ok: true, unread: await unreadCount(env, user.id) });
}
