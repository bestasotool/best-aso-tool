// Writes the hosted server's own skills and tool list into this repository.
// The server decides what is public (`src/mcp/aso-catalog.ts`); nothing is re-derived here.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { GENERATED_SKILLS, outOfScope } from "./scope.mjs";

const [gato, out] = process.argv.slice(2);
const load = (path: string) => import(pathToFileURL(join(gato, path)).href);
const { skillsFor } = await load("src/mcp/skills/index.ts");
const { ASO_TOOL_SNAPSHOT, buildAsoToolMap } = await load("src/mcp/aso-catalog.ts");

// Phrases the server still serves that mean nothing to someone outside Gato. Each edit must
// match, so when the server's text is fixed the sync fails here and the edit can be deleted.
const EDITS: [file: string, from: string, to: string][] = [
  ["app-store/references/tools-reference.md", "the daily Slack report as one ASO rivals line and ", ""],
  ["app-store/references/tools-reference.md", "any pending Claude draft", "any pending draft"],
];
function edited(file: string, text: string): string {
  return EDITS.filter(([target]) => target === file).reduce((current, [, from, to]) => {
    if (!current.includes(from)) throw new Error(`${file}: "${from}" is gone from the server's text; delete its edit`);
    return current.replace(from, to);
  }, text);
}

const map = buildAsoToolMap();
const ids: string[] = [...ASO_TOOL_SNAPSHOT].sort((a, b) => a.localeCompare(b));
const leaked = ids.filter(outOfScope);
if (leaked.length) throw new Error(`Out of scope for this plugin: ${leaked.join(", ")}`);

const skills = skillsFor("gato-aso");
const names = skills.map((skill: { name: string }) => skill.name).sort();
if (JSON.stringify(names) !== JSON.stringify([...GENERATED_SKILLS].sort())) throw new Error(`The server serves other skills now: ${names.join(", ")}`);

for (const skill of skills) {
  rmSync(join(out, "skills", skill.name), { recursive: true, force: true });
  for (const file of skill.files) {
    const target = join(out, "skills", skill.name, file.path);
    mkdirSync(dirname(target), { recursive: true });
    const text = edited(`${skill.name}/${file.path}`, file.text);
    writeFileSync(target, text.endsWith("\n") ? text : `${text}\n`);
  }
}

const tools = Object.fromEntries(ids.map((id) => {
  const { title, readOnlyHint, destructiveHint, idempotentHint, openWorldHint } = map[id].mcp.annotations;
  return [id, { title, readOnlyHint, destructiveHint, idempotentHint, openWorldHint }];
}));
writeFileSync(join(out, "tools.json"), `${JSON.stringify(tools, null, 2)}\n`);
console.log(`Synced ${names.join(", ")} and ${ids.length} tools.`);
process.exit(0);
