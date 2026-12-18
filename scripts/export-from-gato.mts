import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { GENERATED_SKILLS, inScope } from "./scope.mjs";

const [gato, out] = process.argv.slice(2);
const load = (path: string) => import(pathToFileURL(join(gato, path)).href);
const { GATO_SKILLS } = await load("src/mcp/skills/index.ts");
const { GATO_TOOL_ANNOTATIONS } = await load("src/mcp/tool-catalog.ts");

type Edit = [label: string, pattern: RegExp, replacement: string];

// Every edit must match, so a reworded source fails the sync instead of leaking through.
const SKILL_EDITS: Edit[] = [
  ["loader hint", / (?:Via|Reading through) gato_get_skill\? Ask (?:for them|it for each) by path\./, ""],
  ["Search Ads writes", /gato_asa_add_keywords, gato_asa_create_campaigns, gato_asa_set_campaign_status, gato_asa_edit_keywords, /, ""],
  ["Search Ads review", /gato_asa_record_review, /, ""],
];
// Edits for one skill's SKILL.md only.
const SKILL_ONLY_EDITS: Record<string, Edit[]> = {
  "app-store": [["Apple Ads readiness", /, Apple Ads \(gato_aso_get_apple_ads\)/, ""]],
  "google-play": [],
};
const REFERENCE_EDITS: Record<string, Edit[]> = {
  "app-store": [
    [
      "Search Ads section",
      /^Apple Ads create \(.*\n(?:- .*\n?)+/m,
      "",
    ],
    [
      "Apple Ads account reads",
      /^Paid vs organic \(when Apple Ads is connected\):\n- Read gato_aso_get_apple_ads.*\n- For a period question.*\n/m,
      "Apple's demand data:\n",
    ],
    ["Search Ads exception", /; the one exception is the Apple Ads create section's tools[^.]*\./, "."],
    ["Apple Ads reports", / and its Apple Ads reports\./, "."],
    ["review draft", /any pending Claude draft/, "any pending draft"],
    ["Slack report", /the daily Slack report as one ASO rivals line and /, ""],
  ],
  "google-play": [],
};

function apply(text: string, edits: Edit[], where: string): string {
  return edits.reduce((current, [label, pattern, replacement]) => {
    if (!pattern.test(current)) throw new Error(`${where}: "${label}" no longer matches the Gato source`);
    return current.replace(pattern, replacement);
  }, text);
}

for (const name of GENERATED_SKILLS) {
  const skill = GATO_SKILLS.find((candidate: { name: string }) => candidate.name === name);
  if (!skill) throw new Error(`Gato no longer serves the ${name} skill`);
  rmSync(join(out, "skills", name), { recursive: true, force: true });
  for (const file of skill.files) {
    let text: string = file.text;
    if (file.path === "SKILL.md") text = apply(text, [...SKILL_EDITS, ...SKILL_ONLY_EDITS[name]], `${name}/SKILL.md`);
    if (file.path === "references/tools-reference.md") text = apply(text, REFERENCE_EDITS[name], `${name}/${file.path}`);
    const target = join(out, "skills", name, file.path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text.endsWith("\n") ? text : `${text}\n`);
  }
}

const tools = Object.fromEntries(
  Object.entries(GATO_TOOL_ANNOTATIONS).filter(([id]) => inScope(id)).sort(([a], [b]) => a.localeCompare(b)),
);
writeFileSync(join(out, "tools.json"), `${JSON.stringify(tools, null, 2)}\n`);
console.log(`Synced ${GENERATED_SKILLS.join(", ")} and ${Object.keys(tools).length} tools.`);
process.exit(0);
