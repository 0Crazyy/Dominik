-- Comments on community teams (functions/api/comments.js). Apply with:
--   npx wrangler d1 migrations apply dominik --remote      (--local for wrangler pages dev)

-- An author erases their own comment for good; an admin only hides it (status removed), and the action is logged
CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  team_id INTEGER NOT NULL,
  user_id TEXT NOT NULL,
  body TEXT NOT NULL,
  created INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'visible'   -- visible or removed
);
CREATE INDEX IF NOT EXISTS comments_team ON comments (team_id, status, created);
CREATE INDEX IF NOT EXISTS comments_user ON comments (user_id, created);
