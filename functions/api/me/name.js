// POST /api/me/name { name }: the account picks the name shown as the author of its teams and comments.
// One change per hour. Answers { ok, name, next } (next: when the next change is allowed), or 429 { error: "cooldown", next }.
// Refused with 400: "name" (too short), "links" (looks like a link, spam is refused everywhere else too)
// and "taken" (another account already shows this name, so nobody can pose as the owner or an admin).
import { cleanName, json, needUser, readJson, RENAME_COOLDOWN } from "../../../server/session.js";
import { textLinks } from "../../../server/team.js";

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, 200);
  const name = cleanName(body?.name);
  if (typeof body?.name !== "string" || name.length < 2 || name === "Unnamed") return json({ error: "name" }, 400);
  if (textLinks(name)) return json({ error: "links" }, 400);
  const taken = await env.DB.prepare("SELECT 1 FROM users WHERE id != ? AND lower(name) = lower(?) LIMIT 1").bind(user.id, name).first();
  if (taken) return json({ error: "taken" }, 400);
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
