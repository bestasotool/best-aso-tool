import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
mkdirSync(join(root, "dist"), { recursive: true });
rmSync(join(root, "dist/best-aso-tool-chatgpt.zip"), { force: true });
execFileSync("zip", ["-qr", "dist/best-aso-tool-chatgpt.zip", "plugin.json", "mcp.json", "skills", "assets", "LICENSE", "README.md", "-x", "*.DS_Store"], { cwd: root, stdio: "inherit" });
console.log("dist/best-aso-tool-chatgpt.zip");
