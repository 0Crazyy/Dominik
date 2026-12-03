-- Things an account keeps for itself, so they follow it to any device (functions/api/sync.js and drafts.js). Never public.
--   npx wrangler d1 migrations apply dominik --remote      (--local for wrangler pages dev)

-- One row per account and thing kept: calculator (the Planner), one-time (the checklist), editor (the Team Builder's open team).
-- updated is the time of the last edit on the device that sent it: the newest wins
CREATE TABLE IF NOT EXISTS sync (
  user_id TEXT NOT NULL,
  key TEXT NOT NULL,
  data TEXT NOT NULL,                      -- JSON
  updated INTEGER NOT NULL,                -- milliseconds
  PRIMARY KEY (user_id, key)
);

-- Team drafts saved from the Team Builder without publishing. Up to 20 per account
CREATE TABLE IF NOT EXISTS drafts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  team TEXT NOT NULL,                      -- JSON, as cleanTeam() leaves it
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS drafts_user ON drafts (user_id, updated);
