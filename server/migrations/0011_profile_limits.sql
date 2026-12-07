-- Pace limits of /api/profile (server/profile.js). Apply with:
--   npx wrangler d1 migrations apply dominik --remote      (--local for wrangler pages dev)

-- Two counters, each over a window that starts at its first save: the changes of icon, constructs and their hiding
-- in an hour, and the new descriptions in a day
ALTER TABLE profiles ADD COLUMN saves INTEGER NOT NULL DEFAULT 0;
ALTER TABLE profiles ADD COLUMN saves_since INTEGER;
ALTER TABLE profiles ADD COLUMN bios INTEGER NOT NULL DEFAULT 0;
ALTER TABLE profiles ADD COLUMN bios_since INTEGER;
