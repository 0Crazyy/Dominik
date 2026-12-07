// What a profile row holds, read the same way by /api/profile, /api/me and the export
import { CATALOG } from "./catalog.js";

export const BIO_MAX = 300;
export const BIO_COOLDOWN = 60e3; // between two descriptions written by the same account
export const BIOS_PER_DAY = 10; // new descriptions; erasing one is always allowed
export const SAVES_PER_HOUR = 30; // changes of icon, constructs and their hiding, together

const AVATARS = new Set(CATALOG.avatars.map(a => a.key));
export const cleanAvatar = key => AVATARS.has(key) ? key : null;
// Only frames of the game, each at a rank it can have: { "Lucia: Lotus": "SSS" }
export const cleanFrames = frames => Object.fromEntries(Object.entries(frames && typeof frames === "object" && !Array.isArray(frames) ? frames : {})
  .filter(([name, rank]) => Object.hasOwn(CATALOG.frameRanks, name) && CATALOG.frameRanks[name].includes(rank)));

export const readFrames = text => { try { return cleanFrames(JSON.parse(text)); } catch { return {}; } };
export const profileRow = (env, id) => env.DB.prepare("SELECT avatar, bio, bio_changed, frames, hide_frames FROM profiles WHERE user_id = ?").bind(id).first();
// Takes one save of the account's allowance, or returns false when none is left. Each is a single statement, so
// requests sent at the same time can't share one. The window starts at its first save; the row is made if missing
export async function takeSave(env, id, now) {
  const out = await env.DB.prepare(`INSERT INTO profiles (user_id, saves, saves_since, updated) VALUES (?1, 1, ?2, ?2)
      ON CONFLICT(user_id) DO UPDATE SET saves = CASE WHEN saves_since > ?3 THEN saves + 1 ELSE 1 END,
        saves_since = CASE WHEN saves_since > ?3 THEN saves_since ELSE ?2 END
      WHERE saves_since IS NULL OR saves_since <= ?3 OR saves < ?4`).bind(id, now, now - 3600e3, SAVES_PER_HOUR).run();
  return out.meta.changes > 0;
}
// The same for a new description, which also waits BIO_COOLDOWN after the last one
export async function takeBio(env, id, now) {
  const out = await env.DB.prepare(`INSERT INTO profiles (user_id, bio_changed, bios, bios_since, updated) VALUES (?1, ?2, 1, ?2, ?2)
      ON CONFLICT(user_id) DO UPDATE SET bio_changed = ?2, bios = CASE WHEN bios_since > ?3 THEN bios + 1 ELSE 1 END,
        bios_since = CASE WHEN bios_since > ?3 THEN bios_since ELSE ?2 END
      WHERE (bio_changed IS NULL OR bio_changed <= ?5) AND (bios_since IS NULL OR bios_since <= ?3 OR bios < ?4)`)
    .bind(id, now, now - 86400e3, BIOS_PER_DAY, now - BIO_COOLDOWN).run();
  return out.meta.changes > 0;
}
// The account's own view: everything, hidden frames included
export const ownProfile = row => ({ avatar: cleanAvatar(row?.avatar) || "", bio: row?.bio || "", frames: readFrames(row?.frames), hideFrames: Boolean(row?.hide_frames) });
