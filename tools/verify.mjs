// Roda todas as verificações do projeto em sequência e resume o resultado.
// Uso: node tools/verify.mjs [--sem-smoke]   (npm run verify)
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const quick = process.argv.includes("--sem-smoke");
const steps = [
  ["check-assets", ["node", "tools/check-assets.mjs"]],
  ["check-wiring", ["node", "tools/check-wiring.mjs"]],
  ["check:api", ["node", "tools/check-api-auth.mjs"]],
  ["lint", ["npx", "eslint", "."]],
  ...(quick ? [] : [["smoke", ["node", "tools/smoke.mjs"]]]),
];
const failed = [];
for (const [name, [cmd, ...args]] of steps) {
  console.log(`\n=== ${name} ===`);
  const run = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", shell: process.platform === "win32" });
  if (run.status !== 0) failed.push(name);
}
console.log(failed.length ? `\nFALHOU: ${failed.join(", ")}` : "\nTudo certo.");
process.exit(failed.length ? 1 : 0);
