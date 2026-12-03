// POST /api/team-edit { id, team }: replaces the contents of a team that is already on the site.
// Its author can edit it, and so can an admin (the action is logged). The team keeps its id, likes and date; updated records when its author changed it.
// Same rules as /api/submit: the team is rebuilt from catalog names and checked, links are refused. No Turnstile: the
// sender is logged in and the team already exists, so there is nothing new to flood.
// Two limits keep edits from getting around the rules, for authors (an admin's edit is logged instead):
// - "reported": a team with open reports can't change until an admin looks at them, or the admin would judge the new text
// - "limit": moving a team to another page counts there like a new team (PER_PAGE_DAY), so 5 a day on Fire can't be moved
//   to Dark to make room for 5 more
import { PER_PAGE_DAY, teamProblem, cleanTeam } from "../../server/team.js";
import { DAY, isAdmin, json, logAdmin, needUser, readJson, sha } from "../../server/session.js";

const MAX_BODY = 30000;

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request, MAX_BODY);
  const id = Number(body?.id);
  if (!body || !Number.isInteger(id)) return json({ error: "bad" }, 400);

  const row = await env.DB.prepare(`SELECT user_id, status, page, hash,
      (SELECT COUNT(*) FROM reports r WHERE r.team_id = t.id AND r.resolved IS NULL) AS reports
      FROM teams t WHERE id = ?`).bind(id).first();
  if (!row) return json({ error: "gone" }, 404);
  const mine = Boolean(row.user_id) && row.user_id === user.id, admin = isAdmin(env, user);
  if (!mine && !admin) return json({ error: "forbidden" }, 403);
  if (row.status !== "approved") return json({ error: "state", status: row.status }, 409);
  if (!admin && row.reports) return json({ error: "reported" }, 409);

  const team = cleanTeam(body.team);
  const problem = teamProblem(team);
  if (problem) return json({ error: problem }, 400);
  if (!admin && team.page !== row.page) {
    const here = await env.DB.prepare("SELECT COUNT(*) AS n FROM teams WHERE user_id = ? AND page = ? AND created > ? AND id != ?")
      .bind(user.id, team.page, Date.now() - DAY, id).first();
    if (here.n >= PER_PAGE_DAY) return json({ error: "limit" }, 429);
  }

  const hash = await sha(JSON.stringify(team));
  try {
    // Saved unchanged, or edited by an admin who is not the author: the team keeps its "last updated" date, or an old team
    // could look new (patch tag, "Posted since" filter) without a change from its author
    const updated = mine && hash !== row.hash ? Date.now() : null;
    await env.DB.prepare("UPDATE teams SET page = ?1, team = ?2, hash = ?3, updated = COALESCE(?4, updated) WHERE id = ?5")
      .bind(team.page, JSON.stringify(team), hash, updated, id).run();
  } catch (e) {
    // Another team already has exactly this content (the hash is unique); any other error is a real failure
    if (/UNIQUE/i.test(String(e?.message))) return json({ error: "duplicate" }, 409);
    throw e;
  }
  if (!mine) await logAdmin(env, user.id, "edit", `team ${id}`, "from the Team Builder");
  return json({ ok: true, id, page: team.page, name: team.name });
}
