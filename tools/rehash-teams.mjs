#!/usr/bin/env node
// Recomputes the hash of every team in the D1 database, the way the API does (sha256 of JSON.stringify(team)).
// A migration that rewrites the team JSON in SQL (0007_disruption_special.sql moved Disruption teams to special/disruption)
// can't compute SHA-256, so those rows keep the hash of their old content, and the unique teams_hash index stops
// catching a copy of them. Run it right after such a migration:
//   node tools/rehash-teams.mjs --remote      (or --local for wrangler pages dev; --dry only lists)
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const where = process.argv.includes("--remote") ? "--remote" : process.argv.includes("--local") ? "--local" : null;
const dry = process.argv.includes("--dry");
if (!where) {
  console.error("Use: node tools/rehash-teams.mjs --remote | --local [--dry]");
  process.exit(1);
}
const d1 = args => execSync(`npx wrangler d1 execute dominik ${where} --json --yes ${args}`, { encoding: "utf8", maxBuffer: 1 << 28 });

const rows = JSON.parse(d1(`--command "SELECT id, team, hash FROM teams"`))[0].results;
const sql = q => `'${String(q).replace(/'/g, "''")}'`;
const updates = [], hashes = new Map(rows.map(r => [r.hash, r.id]));
for (const row of rows) {
  let team;
  try { team = JSON.parse(row.team); } catch { console.warn(`time ${row.id}: JSON inválido, ficou como estava`); continue; }
  const text = JSON.stringify(team), hash = createHash("sha256").update(text).digest("hex");
  if (hash === row.hash && text === row.team) continue;
  const other = hashes.get(hash);
  if (other !== undefined && other !== row.id) {
    console.warn(`time ${row.id}: igual ao time ${other}; ficou com o hash antigo (apague um dos dois pelo /admin)`);
    continue;
  }
  hashes.set(hash, row.id);
  updates.push(`UPDATE teams SET team = ${sql(text)}, hash = ${sql(hash)} WHERE id = ${row.id};`);
  console.log(`time ${row.id}: hash refeito`);
}
if (!updates.length) console.log(`Nenhum hash a refazer (${rows.length} times conferidos).`);
else if (dry) console.log(`--dry: ${updates.length} time(s) seriam atualizados.`);
else {
  const dir = mkdtempSync(join(tmpdir(), "rehash-")), file = join(dir, "rehash.sql");
  writeFileSync(file, updates.join("\n"));
  try { d1(`--file "${file}"`); } finally { rmSync(dir, { recursive: true, force: true }); }
  console.log(`${updates.length} time(s) atualizados em ${where.slice(2)}.`);
}
