-- Dislikes: one per account per team. The site never shows how many a team has: only admins see the count, in /admin.
-- A like and a dislike of the same account on the same team exclude each other (functions/api/like.js).
CREATE TABLE IF NOT EXISTS dislikes (
  user_id TEXT NOT NULL,
  team_id INTEGER NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY (user_id, team_id)
);
CREATE INDEX IF NOT EXISTS dislikes_team ON dislikes (team_id);
CREATE INDEX IF NOT EXISTS dislikes_user ON dislikes (user_id, created);
