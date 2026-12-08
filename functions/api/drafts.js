// /api/drafts: team drafts an account keeps from the Team Builder without publishing them. Private: no review, no Turnstile,
// nothing here shows on the site. Every query is tied to the account's id, so nobody reaches another account's drafts.
// GET lists them (id, name, updated, page, character); GET ?id= answers one with its team.
// POST { name, team } creates one (up to MAX_DRAFTS). PUT { id, name?, team? } changes one. DELETE { id } erases one.
import { cleanTeam, teamFocus } from "../../server/team.js";
import { json, needUser, readJson } from "../../server/session.js";

const MAX_BODY = 32000, MAX_DRAFTS = 20, NAME_LEN = 60;
const cleanName = (raw, fallback) => (typeof raw === "string" ? raw.replace(/\s+/g, " ").trim().slice(0, NAME_LEN) : "") || fallback;
const teamOf = body => body.team && typeof body.team === "object" ? cleanTeam(body.team) : null;

export async function onRequestGet({ request, env }) {
  const { user, error } = await needUser(request, env, { write: false });
  if (error) return error;
  const headers = { "cache-control": "no-store" };
  const id = new URL(request.url).searchParams.get("id");
  if (id !== null) {
    const row = /^\d{1,9}$/.test(id) ? await env.DB.prepare("SELECT id, name, team, updated FROM drafts WHERE id = ? AND user_id = ?").bind(Number(id), user.id).first() : null;
    if (!row) return json({ error: "gone" }, 404, headers);
    return json({ draft: { id: row.id, name: row.name, updated: row.updated, team: JSON.parse(row.team) } }, 200, headers);
  }
  const { results } = await env.DB.prepare("SELECT id, name, team, updated FROM drafts WHERE user_id = ? ORDER BY updated DESC").bind(user.id).all();
  return json({ drafts: results.map(row => {
    const team = JSON.parse(row.team);
    return { id: row.id, name: row.name, updated: row.updated, page: team.page, char: teamFocus(team) };
  }), max: MAX_DRAFTS }, 200, headers);
}

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, MAX_BODY), team = body && teamOf(body);
  if (!team) return json({ error: "bad" }, 400);
  const now = Date.now(), name = cleanName(body.name, team.name || "Untitled draft");
  // The limit is checked inside the INSERT, so two requests at once cannot both pass it
  const run = await env.DB.prepare("INSERT INTO drafts (user_id, name, team, created, updated) SELECT ?1, ?2, ?3, ?4, ?4 WHERE (SELECT COUNT(*) FROM drafts WHERE user_id = ?1) < ?5")
    .bind(user.id, name, JSON.stringify(team), now, MAX_DRAFTS).run();
  if (!run.meta.changes) return json({ error: "full", max: MAX_DRAFTS }, 409);
  return json({ ok: true, id: run.meta.last_row_id, name, updated: now });
}

export async function onRequestPut({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, MAX_BODY), id = Number(body?.id);
  if (!body || !Number.isInteger(id) || id < 1) return json({ error: "bad" }, 400);
  const row = await env.DB.prepare("SELECT name, team FROM drafts WHERE id = ? AND user_id = ?").bind(id, user.id).first();
  if (!row) return json({ error: "gone" }, 404);
  const team = body.team === undefined ? null : teamOf(body);
  if (body.team !== undefined && !team) return json({ error: "bad" }, 400);
  // A draft still called after its team follows the team's new name; one renamed by hand keeps its own
  const follows = team && row.name === cleanName(JSON.parse(row.team).name, "Untitled draft");
  const name = body.name !== undefined ? cleanName(body.name, row.name) : follows ? cleanName(team.name, "Untitled draft") : row.name, now = Date.now();
  await env.DB.prepare("UPDATE drafts SET name = ?, team = ?, updated = ? WHERE id = ? AND user_id = ?")
    .bind(name, team ? JSON.stringify(team) : row.team, now, id, user.id).run();
  return json({ ok: true, id, name, updated: now });
}

export async function onRequestDelete({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, 200), id = Number(body?.id);
  if (!Number.isInteger(id) || id < 1) return json({ error: "bad" }, 400);
  await env.DB.prepare("DELETE FROM drafts WHERE id = ? AND user_id = ?").bind(id, user.id).run();
  return json({ ok: true });
}
