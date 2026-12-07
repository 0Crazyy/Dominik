// /api/profile: what an account shows on its page, /user/<id>.
// GET ?id=<Discord id>: public. { profile: { id, name, since, teams, likes, avatar, bio, frames } }; frames is null when hidden.
// PUT { avatar?, bio?, frames?, hideFrames? }: the logged in account changes its own; only the fields sent change.
//   429 when too fast: "wait" and "daily" for the description, "saves" for the rest (limits in server/profile.js).
// DELETE { id }: an admin erases the description of an account, and the action is logged.
// No role is sent: who the owner and the admins are is not public. A banned account shows no icon, description or frames.
import { cleanText, isOwner, json, logAdmin, needAdmin, needUser, readJson } from "../../server/session.js";
import { BIO_COOLDOWN, BIO_MAX, cleanAvatar, cleanFrames, ownProfile, profileRow, takeBio, takeSave } from "../../server/profile.js";
import { textLinks } from "../../server/team.js";

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ error: "off" }, 503);
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!/^[\w-]{1,32}$/.test(id)) return json({ error: "bad" }, 400);
  const user = await env.DB.prepare(`SELECT u.id, u.name, u.banned, u.created,
      (SELECT COUNT(*) FROM teams t WHERE t.user_id = u.id AND t.status = 'approved') AS teams,
      (SELECT COUNT(*) FROM likes l JOIN teams t ON t.id = l.team_id WHERE t.user_id = u.id AND t.status = 'approved') AS likes
      FROM users u WHERE u.id = ?`).bind(id).first();
  // A banned account is a page only while some of its teams are still on the site
  if (!user || (user.banned && !user.teams)) return json({ error: "gone" }, 404);
  const own = user.banned ? ownProfile(null) : ownProfile(await profileRow(env, id));
  return json({ profile: { id: user.id, name: user.name, since: user.created, teams: user.teams, likes: user.likes,
    avatar: own.avatar, bio: own.bio, frames: own.hideFrames ? null : own.frames } });
}

export async function onRequestPut({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, 8000);
  if (!body) return json({ error: "bad" }, 400);
  const now = Date.now(), row = await profileRow(env, user.id), has = key => Object.hasOwn(body, key);
  const next = { avatar: row?.avatar ?? null, bio: row?.bio ?? null, bio_changed: row?.bio_changed ?? null,
    frames: row?.frames ?? null, hide_frames: row?.hide_frames ?? 0 };

  if (has("avatar")) {
    if (body.avatar !== "" && !cleanAvatar(body.avatar)) return json({ error: "bad" }, 400);
    next.avatar = cleanAvatar(body.avatar);
  }
  if (has("bio")) {
    if (typeof body.bio !== "string") return json({ error: "bad" }, 400);
    const bio = cleanText(body.bio);
    if (bio.length > BIO_MAX) return json({ error: "long" }, 400);
    if (textLinks(bio)) return json({ error: "links" }, 400);
    next.bio = bio || null;
  }
  if (has("frames")) {
    const frames = cleanFrames(body.frames);
    if (!body.frames || Object.keys(frames).length !== Object.keys(body.frames).length) return json({ error: "bad" }, 400);
    next.frames = Object.keys(frames).length ? JSON.stringify(frames) : null;
  }
  if (has("hideFrames")) next.hide_frames = body.hideFrames === true ? 1 : 0;

  // Sending what is already saved writes nothing and spends nothing
  const changed = key => next[key] !== (row?.[key] ?? (key === "hide_frames" ? 0 : null));
  const others = ["avatar", "frames", "hide_frames"].some(changed);
  if (!changed("bio") && !others) return json({ ok: true, profile: ownProfile(next) });
  // Erasing is always allowed; writing a new one waits (erasing keeps the counters, so it does not reset them)
  const writing = changed("bio") && next.bio !== null;
  // Said before anything is spent
  if (writing && row?.bio_changed && now - row.bio_changed < BIO_COOLDOWN) return json({ error: "wait" }, 429);
  if (others && !await takeSave(env, user.id, now)) return json({ error: "saves" }, 429);
  if (writing) {
    if (!await takeBio(env, user.id, now)) return json({ error: "daily" }, 429);
    next.bio_changed = now;
  }

  await env.DB.prepare(`INSERT INTO profiles (user_id, avatar, bio, bio_changed, frames, hide_frames, updated) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
      ON CONFLICT(user_id) DO UPDATE SET avatar = ?2, bio = ?3, bio_changed = ?4, frames = ?5, hide_frames = ?6, updated = ?7`)
    .bind(user.id, next.avatar, next.bio, next.bio_changed, next.frames, next.hide_frames, now).run();
  return json({ ok: true, profile: ownProfile(next) });
}

export async function onRequestDelete({ request, env }) {
  const { user, error } = await needAdmin(request, env);
  if (error) return error;
  const body = await readJson(request);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) return json({ error: "bad" }, 400);
  if (isOwner(env, id) && !isOwner(env, user.id)) return json({ error: "owner" }, 403);
  // An admin's description can only be erased by the owner, as with bans (admin/users.js)
  if (id !== user.id && !isOwner(env, user.id) && (await env.DB.prepare("SELECT role FROM users WHERE id = ?").bind(id).first())?.role === "admin") {
    return json({ error: "owner-only" }, 403);
  }
  const erased = await env.DB.prepare("UPDATE profiles SET bio = NULL, updated = ? WHERE user_id = ? AND bio IS NOT NULL").bind(Date.now(), id).run();
  if (!erased.meta.changes) return json({ error: "gone" }, 404);
  await logAdmin(env, user.id, "remove", `user ${id}`, "profile description");
  return json({ ok: true });
}
