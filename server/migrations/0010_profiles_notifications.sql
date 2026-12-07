-- Profiles (functions/api/profile.js) and notifications (functions/api/notifications.js). Apply with:
--   npx wrangler d1 migrations apply dominik --remote      (--local for wrangler pages dev)

-- What a person chose to show on their page. No row until they change something
CREATE TABLE IF NOT EXISTS profiles (
  user_id TEXT PRIMARY KEY,
  avatar TEXT,                              -- a key of CATALOG.avatars, like lucia-lotus-awakened
  bio TEXT,                                 -- the description
  bio_changed INTEGER,                      -- when a description was last written, for the pace limit
  frames TEXT,                              -- JSON: { "Lucia: Lotus": "SSS" }
  hide_frames INTEGER NOT NULL DEFAULT 0,   -- 1: only the person sees the frames
  updated INTEGER NOT NULL
);

-- One row per thing to tell an account. type says what happened ('comment' on one of its teams); replies can add their own.
-- Whether it still shows is decided when it is read: the comment visible, the team on the site, the actor not banned
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,                    -- who is told
  type TEXT NOT NULL,
  team_id INTEGER NOT NULL,
  comment_id INTEGER NOT NULL,
  actor_id TEXT NOT NULL,                   -- who did it
  created INTEGER NOT NULL,
  read INTEGER                              -- when it was read
);
CREATE INDEX IF NOT EXISTS notifications_user ON notifications (user_id, created);
CREATE INDEX IF NOT EXISTS notifications_comment ON notifications (comment_id);
CREATE INDEX IF NOT EXISTS notifications_actor ON notifications (actor_id);
CREATE INDEX IF NOT EXISTS notifications_team ON notifications (team_id);
