// POST /api/like { id, on, down }: likes a team (on: true) or takes the like back (on: false). One like per account per team.
// With down: true it is a dislike instead. A like and a dislike exclude each other: giving one takes the other back.
// Dislikes are only collected (admins see them in /admin): the answer never carries their count.
// Answers { likes, on, down } with the team's like count, which a dislike may have lowered by taking a like back
import { HOUR, json, needUser, readJson } from "../../server/session.js";

const PER_HOUR = 200; // likes and dislikes one account can give in an hour: far more than a person clicks, far less than a script

export async function onRequestPost({ request, env }) {
  const { user, error } = await needUser(request, env);
  if (error) return error;
  const body = await readJson(request);
  const id = Number(body?.id), on = body?.on === true, down = body?.down === true;
  if (!Number.isInteger(id)) return json({ error: "bad" }, 400);
  const team = await env.DB.prepare("SELECT id, user_id FROM teams WHERE id = ? AND status = 'approved'").bind(id).first();
  if (!team) return json({ error: "gone" }, 404);
  // Fixed names, never taken from the request
  const table = down ? "dislikes" : "likes", other = down ? "likes" : "dislikes";
  const now = Date.now();
  if (on) {
    if (down && team.user_id === user.id) return json({ error: "own" }, 400);
    const { given } = await env.DB.prepare(`SELECT (SELECT COUNT(*) FROM likes WHERE user_id = ?1 AND created > ?2)
        + (SELECT COUNT(*) FROM dislikes WHERE user_id = ?1 AND created > ?2) AS given`).bind(user.id, now - HOUR).first();
    if (given >= PER_HOUR) return json({ error: "limit" }, 429);
    await env.DB.batch([
      env.DB.prepare(`INSERT OR IGNORE INTO ${table} (user_id, team_id, created) VALUES (?, ?, ?)`).bind(user.id, id, now),
      env.DB.prepare(`DELETE FROM ${other} WHERE user_id = ? AND team_id = ?`).bind(user.id, id)
    ]);
  } else {
    await env.DB.prepare(`DELETE FROM ${table} WHERE user_id = ? AND team_id = ?`).bind(user.id, id).run();
  }
  const { likes } = await env.DB.prepare("SELECT COUNT(*) AS likes FROM likes WHERE team_id = ?").bind(id).first();
  return json({ likes, on, down });
}
