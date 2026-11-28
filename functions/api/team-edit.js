// POST /api/team-edit { id, team }: replaces the contents of a team that is already on the site.
// Its author can edit it, and so can an admin (the action is logged). The team keeps its id, likes and date.
// Same rules as /api/submit: the team is rebuilt from catalog names and checked, links are refused. No Turnstile: the
// sender is logged in and the team already exists, so there is nothing new to flood.
import { teamProblem, cleanTeam } from "../../server/team.js";
import { isAdmin, json, logAdmin, needUser, readJson, sha } from "../../server/session.js";

const MAX_BODY = 30000;

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, MAX_BODY);
  const id = Number(body?.id);
  if (!body || !Number.isInteger(id)) return json({ error: "bad" }, 400);

  const row = await env.DB.prepare("SELECT user_id, status FROM teams WHERE id = ?").bind(id).first();
  if (!row) return json({ error: "gone" }, 404);
  const mine = Boolean(row.user_id) && row.user_id === user.id;
  if (!mine && !isAdmin(env, user)) return json({ error: "forbidden" }, 403);
  if (row.status !== "approved") return json({ error: "state", status: row.status }, 409);

  const team = cleanTeam(body.team);
  const problem = teamProblem(team);
  if (problem) return json({ error: problem }, 400);

  const hash = await sha(JSON.stringify(team));
  try {
    await env.DB.prepare("UPDATE teams SET page = ?, team = ?, hash = ? WHERE id = ?").bind(team.page, JSON.stringify(team), hash, id).run();
  } catch (e) {
    // Another team already has exactly this content (the hash is unique); any other error is a real failure
    if (/UNIQUE/i.test(String(e?.message))) return json({ error: "duplicate" }, 409);
    throw e;
  }
  if (!mine) await logAdmin(env, user.id, "edit", `team ${id}`, "from the Team Builder");
  return json({ ok: true, id, page: team.page, name: team.name });
}
