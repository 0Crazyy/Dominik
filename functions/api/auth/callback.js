// GET /api/auth/callback: where Discord sends the browser after the login. Checks the state, trades the code for the
// account's id and name, creates or refreshes the account and starts a session. The owner (OWNER_DISCORD_ID) is always an admin.
// A banned account gets no session. Discord also says whether the account has two-factor login (mfa_enabled): an admin, the owner too,
// needs it to act as one (isAdmin in server/session.js), so it is read again at every login.
import { cleanName, isOwner, json, nameKey, nameTaken, readCookie, safeBack, setCookie, startSession } from "../../../server/session.js";

const away = (request, path) => new Response(null, { status: 302,
  headers: { location: path, "cache-control": "no-store", "set-cookie": setCookie(request, "dk_state", "", 0) } });

export async function onRequestGet({ request, env }) {
  if (!env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET || !env.DB) return json({ error: "off" }, 503);
  const url = new URL(request.url);
  const [state, back] = readCookie(request, "dk_state").split(" ");
  const sent = url.searchParams.get("state"), code = url.searchParams.get("code");
  // No state: the login took over ten minutes, or the link did not come from /api/auth/login. Either way, start again
  if (!state || state !== sent) return away(request, "/account?login=expired");
  // The person cancelled on Discord
  if (!code) return away(request, safeBack(back));

  const token = await fetch("https://discord.com/api/oauth2/token", { method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: `${url.origin}/api/auth/callback`,
      client_id: env.DISCORD_CLIENT_ID, client_secret: env.DISCORD_CLIENT_SECRET }) })
    .then(r => r.ok ? r.json() : null).catch(() => null);
  if (!token?.access_token) return away(request, "/account?login=failed");
  const me = await fetch("https://discord.com/api/users/@me", { headers: { authorization: `Bearer ${token.access_token}` } })
    .then(r => r.ok ? r.json() : null).catch(() => null);
  if (!/^\d{5,25}$/.test(me?.id || "")) return away(request, "/account?login=failed");

  const known = await env.DB.prepare("SELECT banned, name, name_changed FROM users WHERE id = ?").bind(me.id).first();
  if (known?.banned) return away(request, "/account?login=banned");
  // A name picked on the site stays. A Discord name that looks like another account's gets the end of the Discord id,
  // so a new account named like an admin never shows the same author name
  let name = known?.name_changed > 0 ? known.name : cleanName(me.global_name || me.username);
  if (!(known?.name_changed > 0) && await nameTaken(env, me.id, name)) name = `${name.slice(0, 26)} #${me.id.slice(-4)}`;
  const now = Date.now();
  await env.DB.prepare(`INSERT INTO users (id, name, role, banned, created, seen, mfa, name_key) VALUES (?1, ?2, ?3, 0, ?4, ?4, ?5, ?6)
      ON CONFLICT (id) DO UPDATE SET name = CASE WHEN users.name_changed > 0 THEN users.name ELSE excluded.name END, name_key = excluded.name_key,
      seen = excluded.seen, mfa = excluded.mfa, role = CASE WHEN ?3 = 'admin' THEN 'admin' ELSE users.role END`)
    .bind(me.id, name, isOwner(env, me.id) ? "admin" : "user", now, me.mfa_enabled === true ? 1 : 0, nameKey(name)).run();
  return startSession(request, env, me.id, back);
}
