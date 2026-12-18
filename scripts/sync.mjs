// Regenerates skills/app-store, skills/google-play and tools.json from a Gato checkout.
// Usage: npm run sync -- /path/to/marketing-automation-mastra
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

const gato = resolve(process.argv[2] ?? process.env.GATO_REPO ?? "../Marketing-Automation-Mastra");
const tsx = join(gato, "node_modules/.bin/tsx");
if (!existsSync(tsx)) {
  console.error(`No Gato checkout with installed dependencies at ${gato}.`);
  process.exit(1);
}
execFileSync(tsx, [join(import.meta.dirname, "export-from-gato.mts"), gato, resolve(import.meta.dirname, "..")], {
  stdio: "inherit",
  // The catalog module loads tool code; keep it away from real data and providers.
  env: { PATH: process.env.PATH, HOME: process.env.HOME, DATABASE_URL: ":memory:", LOGS_DATABASE_URL: ":memory:", TEST_PROVIDERS: "fake", MCP_COMPETITORS_DISABLED: "1" },
});
