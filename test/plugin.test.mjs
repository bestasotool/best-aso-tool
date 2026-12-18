import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { EXCLUDED_TOOLS } from "../scripts/scope.mjs";

const root = join(import.meta.dirname, "..");
const json = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const walk = (dir) => readdirSync(dir, { recursive: true }).map((name) => join(dir, name)).filter((path) => statSync(path).isFile());
const skillFiles = walk(join(root, "skills")).filter((path) => path.endsWith(".md"));
const skillNames = readdirSync(join(root, "skills"));
const tools = json("tools.json");
const claude = json(".claude-plugin/plugin.json");
const openai = json("plugin.json");
const openaiExt = openai.extensions["com.openai"];

test("both manifests describe the same release", () => {
  for (const key of ["name", "version", "description", "license", "repository"]) assert.equal(claude[key], openai[key], key);
  assert.equal(json("package.json").version, claude.version);
});

test("both clients connect to the same server", () => {
  const a = json(".mcp.json").mcpServers;
  const b = json("mcp.json").mcpServers;
  assert.deepEqual(Object.keys(a), ["best-aso-tool"]);
  assert.deepEqual(Object.keys(b), ["best-aso-tool"]);
  assert.equal(a["best-aso-tool"].url, b["best-aso-tool"].url);
});

test("Apple Search Ads is out of scope", () => {
  const ads = Object.keys(tools).filter((id) => id.startsWith("gato_asa_") || EXCLUDED_TOOLS.includes(id));
  assert.deepEqual(ads, []);
});

test("Apple's top terms and popularity stay", () => {
  for (const id of ["gato_aso_get_top_terms", "gato_aso_get_popularity_source"]) assert.ok(id in tools, id);
});

test("every tool sets the three hints explicitly", () => {
  for (const [id, hints] of Object.entries(tools)) {
    for (const hint of ["readOnlyHint", "destructiveHint", "openWorldHint"]) assert.equal(typeof hints[hint], "boolean", `${id}.${hint}`);
  }
});

test("skills name only tools this plugin has", () => {
  for (const path of skillFiles) {
    for (const [id] of readFileSync(path, "utf8").matchAll(/\bgato_[a-z_]+[a-z]\b/g)) {
      assert.ok(id in tools || id === "gato_aso", `${path} names ${id}`);
    }
  }
});

test("review cases name only tools this plugin has", () => {
  const { positive, negative } = openaiExt.review.test_cases;
  assert.equal(positive.length, 5);
  assert.equal(negative.length, 3);
  for (const item of positive) assert.ok(item.tools_triggered in tools, item.tools_triggered);
});

test("skills carry no internal or out-of-scope detail", () => {
  for (const path of skillFiles) {
    const hit = readFileSync(path, "utf8").match(/GATO-\d+|\bdogo\b|staging|develop-ads|slack|Apple Ads create|Claude draft/i);
    assert.equal(hit, null, `${path}: ${hit?.[0]}`);
  }
});

test("each skill has matching frontmatter and existing references", () => {
  for (const name of skillNames) {
    const text = readFileSync(join(root, "skills", name, "SKILL.md"), "utf8");
    assert.match(text, new RegExp(`^---\\nname: ${name}\\ndescription: ".{40,1024}"\\n`));
    for (const [ref] of text.matchAll(/references\/[a-z-]+\.md/g)) assert.ok(existsSync(join(root, "skills", name, ref)), `${name}: ${ref}`);
  }
});

test("listing text fits the directory limits", () => {
  const ui = openaiExt.interface;
  assert.ok(ui.displayName.length <= 30);
  assert.ok(ui.shortDescription.length <= 30);
  assert.ok(ui.defaultPrompt.length <= 3 && ui.defaultPrompt.every((prompt) => prompt.length <= 128));
  for (const asset of [ui.logo, ui.composerIcon, claude.icon, openaiExt.onboardingSkill]) assert.ok(existsSync(join(root, asset)), asset);
});
