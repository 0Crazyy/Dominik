// /api/submit: a team made in the Team Builder goes on the site, under the account that sends it. There is no review:
// admins take down what breaks the rules (/admin), and anyone logged in can report a team. The author's own like
// goes in with it, so a new team starts at 1.
// GET hands out what the form needs; POST stores the team. Nothing here trusts the browser:
// the team is rebuilt from catalog names, and each check below stops one kind of abuse.
import { PER_PAGE_DAY, teamProblem, cleanTeam } from "../../server/team.js";
import { DAY, HOUR, forgetOldAddresses, ipHash, json, needUser, readJson, sha } from "../../server/session.js";

const MAX_BODY = 30000;      // characters; a full team is under half of this
// PER_PAGE_DAY (server/team.js): teams one account (and one address) can publish on each element page (energy/fire,
// effect/ignition...) in 24 hours. Every page has its own count, so 5 on Fire still leaves 5 for Dark
const PER_HOUR = 10;         // and on all pages together in one hour, so nobody fills every page at once
const PER_DAY = 20;          // and on all pages together in 24 hours: the counts above alone would allow 240 a day
const MIN_WAIT = 10e3;       // nobody builds a team in under 10 seconds
const STAMP_LIFE = 12 * HOUR;

// Proof of when the form was opened: the time, signed so it can't be made up
const stamp = async (time, secret) => `${time}.${await sha(`${time}:${secret}`)}`;

export async function onRequestGet({ env }) {
  if (!env.TURNSTILE_SECRET) return json({ open: false });
  return json({ open: true, siteKey: env.TURNSTILE_SITE_KEY, stamp: await stamp(Date.now(), env.TURNSTILE_SECRET) });
}

export async function onRequestPost({ request, env }) {
  const secret = env.TURNSTILE_SECRET;
  if (!secret) return json({ error: "off" }, 503);
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, MAX_BODY);
  if (!body) return json({ error: "bad" }, 400);
  // A field people never see: only a bot fills it in, and it is told all went well
  if (body.website) return json({ ok: true });

  const [time, signature] = String(body.stamp || "").split("."), age = Date.now() - Number(time);
  if (!signature || await stamp(time, secret) !== body.stamp || !(age < STAMP_LIFE)) return json({ error: "stale" }, 400);
  if (age < MIN_WAIT) return json({ error: "early" }, 429);

  const team = cleanTeam(body.team);
  const problem = teamProblem(team);
  if (problem) return json({ error: problem }, 400);

  const form = new FormData();
  form.append("secret", secret);
  form.append("response", String(body.token || "").slice(0, 2048));
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) form.append("remoteip", ip);
  const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form })
    .then(r => r.json()).catch(() => null);
  if (!check?.success) return json({ error: "captcha" }, 403);

  const now = Date.now(), address = await ipHash(request, env), hash = await sha(JSON.stringify(team));
  const counts = `SELECT
      (SELECT COUNT(*) FROM teams WHERE (user_id = ?1 OR ip_hash = ?2) AND created > ?3 AND page = ?4) AS here,
      (SELECT COUNT(*) FROM teams WHERE (user_id = ?1 OR ip_hash = ?2) AND created > ?5) AS hour,
      (SELECT COUNT(*) FROM teams WHERE (user_id = ?1 OR ip_hash = ?2) AND created > ?3) AS day`;
  const limited = (row, max = 0) => row.here > PER_PAGE_DAY - max ? "limit" : row.hour > PER_HOUR - max ? "hour-limit"
    : row.day > PER_DAY - max ? "day-limit" : "";
  const seen = await env.DB.prepare(`${counts}, (SELECT COUNT(*) FROM teams WHERE hash = ?6) AS same`)
    .bind(user.id, address, now - DAY, team.page, now - HOUR, hash).first();
  if (seen.same) return json({ error: "duplicate" }, 409);
  // Before the insert a full count already says no (max = 1); after it, the new row is in the count
  const before = limited(seen, 1);
  if (before) return json({ error: before }, 429);

  let added;
  try {
    const old = forgetOldAddresses(env, now);
    added = (await env.DB.batch([
      ...old,
      env.DB.prepare("INSERT INTO teams (page, status, team, author, hash, ip_hash, created, reviewed, user_id) VALUES (?, 'approved', ?, ?, ?, ?, ?, ?, ?)")
        .bind(team.page, JSON.stringify(team), user.name, hash, address, now, now, user.id),
      // The hash is unique, so this finds the row just added, in the same transaction
      env.DB.prepare("INSERT OR IGNORE INTO likes (user_id, team_id, created) SELECT ?, id, ? FROM teams WHERE hash = ?").bind(user.id, now, hash)
    ]))[old.length];
  } catch {
    // The same team arrived at the same time (the hash is unique)
    return json({ error: "duplicate" }, 409);
  }
  const id = added.meta.last_row_id;
  // Check the limits again after the insert to close the concurrency window:
  // D1 serializes the INSERT, so the new row already counts in the query below.
  const after = limited(await env.DB.prepare(counts).bind(user.id, address, now - DAY, team.page, now - HOUR).first());
  if (after) {
    await env.DB.batch([env.DB.prepare("DELETE FROM teams WHERE id = ?").bind(id), env.DB.prepare("DELETE FROM likes WHERE team_id = ?").bind(id),
      env.DB.prepare("DELETE FROM dislikes WHERE team_id = ?").bind(id)]);
    return json({ error: after }, 429);
  }
  return json({ ok: true, id, page: team.page, name: team.name });
}
