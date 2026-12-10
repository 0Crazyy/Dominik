// GET /api/auth/dev?as=owner|admin|user|other&mfa=0&back=/path: logs in as a test account, to try accounts with no Discord app.
// The test accounts have two-factor login, as promote needs; ?mfa=0 logs one in without it (owner is OWNER_DISCORD_ID of .dev.vars).
// Keep this route out of published Functions; local testing uses DEV_LOGIN from .dev.vars.
// After each production deploy, manually verify:
// curl -i https://dominiko.app/api/auth/dev?as=admin
// npx wrangler pages secret list --project-name dominiko
import { json, nameKey, startSession } from "../../../server/session.js";

const ACCOUNTS = {
  owner: { id: "", name: "Test owner", role: "admin" },
  admin: { id: "dev-admin", name: "Test admin", role: "admin" },
  user: { id: "dev-user", name: "Test user", role: "user" },
  other: { id: "dev-other", name: "Other user", role: "user" }
};

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  // Cloudflare sets the public client IP; Pages dev also sets this to its loopback client address.
  const clientIp = request.headers.get("cf-connecting-ip");
  if (!env.DEV_LOGIN || !["127.0.0.1", "localhost"].includes(url.hostname) || !env.DB || (clientIp && !["127.0.0.1", "::1"].includes(clientIp))) return json({ error: "missing" }, 404);
  const account = { ...(ACCOUNTS[url.searchParams.get("as")] || ACCOUNTS.user) }, now = Date.now();
  if (!account.id) {
    if (!env.OWNER_DISCORD_ID) return json({ error: "missing" }, 404);
    account.id = env.OWNER_DISCORD_ID;
  }
  const mfa = url.searchParams.get("mfa") === "0" ? 0 : 1;
  const known = await env.DB.prepare("SELECT banned FROM users WHERE id = ?").bind(account.id).first();
  if (known?.banned) return new Response(null, { status: 302, headers: { location: "/account?login=banned" } });
  // The role is set only when the account is created, so a test of promote and demote keeps its result
  await env.DB.prepare("INSERT INTO users (id, name, role, banned, created, seen, mfa, name_key) VALUES (?1, ?2, ?3, 0, ?4, ?4, ?5, ?6) ON CONFLICT (id) DO UPDATE SET seen = excluded.seen, mfa = excluded.mfa, name_key = COALESCE(users.name_key, excluded.name_key)")
    .bind(account.id, account.name, account.role, now, mfa, nameKey(account.name)).run();
  return startSession(request, env, account.id, url.searchParams.get("back"));
}
