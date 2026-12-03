-- Disruption moved from the Derivative Effect pages to the Special Derivative Effect pages: /effect/disruption is now
-- /special/disruption. Teams and drafts saved on the old page go to the new one.
--   npx wrangler d1 migrations apply dominik --remote      (--local for wrangler pages dev)
UPDATE teams SET page = 'special/disruption', team = json_set(team, '$.page', 'special/disruption')
  WHERE page = 'effect/disruption';
UPDATE drafts SET team = json_set(team, '$.page', 'special/disruption')
  WHERE json_valid(team) AND json_extract(team, '$.page') = 'effect/disruption';
-- The SQL above leaves the hash of the moved teams stale: run node tools/rehash-teams.mjs --remote (or --local) after it.
