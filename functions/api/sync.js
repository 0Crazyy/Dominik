// /api/sync: what an account keeps for itself, so the Planner and the Team Builder's open team follow it to any device.
// GET ?key=<key> answers { data, updated } (data is null when nothing is kept yet).
// PUT { key, data, updated } keeps it, only when updated is newer than what is stored: an old tab or device can't overwrite a newer edit.
// The browser keeps its own copy and works without this: it only reconciles when logged in.
import { cleanTeam } from "../../server/team.js";
import { json, needUser, readJson } from "../../server/session.js";

const MAX_BODY = 32000;
// How each key is checked. Each returns the clean data to keep, or null when it is not what that key holds
const KEYS = {
  calculator: data => data && typeof data === "object" && !Array.isArray(data) && JSON.stringify(data).length <= 20000 ? data : null,
  "one-time": data => Array.isArray(data) && data.length <= 500 && data.every(id => typeof id === "string" && id.length <= 64) ? data : null,
  editor: data => data && typeof data === "object" ? cleanTeam(data) : null
};

export async function onRequestGet({ request, env }) {
  const { user, error } = await needUser(request, env, { write: false });
  if (error) return error;
  const key = new URL(request.url).searchParams.get("key");
  if (!Object.hasOwn(KEYS, key)) return json({ error: "bad" }, 400);
  const row = await env.DB.prepare("SELECT data, updated FROM sync WHERE user_id = ? AND key = ?").bind(user.id, key).first();
  return json(row ? { data: JSON.parse(row.data), updated: row.updated } : { data: null, updated: 0 }, 200, { "cache-control": "no-store" });
}

export async function onRequestPut({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, MAX_BODY);
  if (!body || !Object.hasOwn(KEYS, body.key) || !Number.isFinite(body.updated)) return json({ error: "bad" }, 400);
  const data = KEYS[body.key](body.data);
  if (data === null) return json({ error: "bad" }, 400);
  // A device with a wrong clock can't claim the future, or no other device could ever replace its copy
  const updated = Math.min(Math.floor(body.updated), Date.now() + 5 * 60e3);
  // One statement: an older edit changes nothing
  const done = await env.DB.prepare(`INSERT INTO sync (user_id, key, data, updated) VALUES (?1, ?2, ?3, ?4)
      ON CONFLICT (user_id, key) DO UPDATE SET data = excluded.data, updated = excluded.updated WHERE excluded.updated > sync.updated`)
    .bind(user.id, body.key, JSON.stringify(data), updated).run();
  if (done.meta?.changes) return json({ ok: true, updated });
  const row = await env.DB.prepare("SELECT updated FROM sync WHERE user_id = ? AND key = ?").bind(user.id, body.key).first();
  return json({ error: "older", updated: row?.updated || 0 }, 409);
}
