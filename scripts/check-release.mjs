// Lists what still blocks a public submission. Network checks are read-only.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const json = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const openai = json("plugin.json").extensions["com.openai"];
const claude = json(".claude-plugin/plugin.json");
const missing = [];

for (const key of ["privacyPolicyURL", "termsOfServiceURL", "supportURL"]) if (!openai.interface[key]) missing.push(`plugin.json: ${key}`);
for (const key of ["privacyPolicyUrl", "termsOfServiceUrl", "supportUrl"]) if (!claude[key]) missing.push(`.claude-plugin/plugin.json: ${key}`);
if (!openai.review.demo_recording_url) missing.push("plugin.json: review.demo_recording_url");

const { origin, pathname } = new URL(json(".mcp.json").mcpServers["best-aso-tool"].url);
const metadataUrl = `${origin}/.well-known/oauth-protected-resource${pathname}`;
try {
  const response = await fetch(metadataUrl);
  const resource = response.ok ? (await response.json()).resource : undefined;
  if (resource !== `${origin}${pathname}`) missing.push(`server: ${pathname} is not live (${response.status}, resource ${resource ?? "none"})`);
} catch (error) {
  missing.push(`server: ${metadataUrl} could not be read (${error.message})`);
}

if (missing.length) {
  console.error(`Not ready to submit:\n${missing.map((item) => `- ${item}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log("Ready to submit. Finish the manual items in docs/release.md.");
}
