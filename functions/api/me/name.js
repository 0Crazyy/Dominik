// POST /api/me/name { name }: the account picks the name shown as the author of its teams and comments.
// One change per hour. Answers { ok, name, next } (next: when the next change is allowed), or 429 { error: "cooldown", next }.
import { cleanName, json, needUser } from "../../../server/session.js";

const RENAME_COOLDOWN = 60 * 60 * 1000;

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await request.json().catch(() => null);
  const name = cleanName(body?.name);
  if (typeof body?.name !== "string" || name.length < 2 || name === "Unnamed") return json({ error: "name" }, 400);
  const now = Date.now();
  // The cooldown is checked in the same statement that writes, so two requests at once cannot both pass
  const done = await env.DB.prepare("UPDATE users SET name = ?1, name_changed = ?2 WHERE id = ?3 AND name_changed <= ?4")
    .bind(name, now, user.id, now - RENAME_COOLDOWN).run();
  if (!done.meta.changes) {
    const row = await env.DB.prepare("SELECT name_changed FROM users WHERE id = ?").bind(user.id).first();
    return json({ error: "cooldown", next: (row?.name_changed || 0) + RENAME_COOLDOWN }, 429);
  }
  return json({ ok: true, name, next: now + RENAME_COOLDOWN });
}
