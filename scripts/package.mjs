#!/usr/bin/env node
/**
 * Build the release assets into dist/:
 *   ecosphere-skill.zip           the `ecosphere` skill folder (claude.ai / ChatGPT skill upload)
 *   ecosphere-migrate-skill.zip   the `ecosphere-migrate` skill folder
 *   ecosphere-plugin.zip          the whole plugin, manifests at the zip root (OpenAI plugin upload)
 *   RELEASE_NOTES.md              this version's CHANGELOG entry plus install instructions
 * Uses the system `zip` (present on macOS and GitHub's Ubuntu runners).
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { PLUGIN, ROOT, SKILLS, changelogSection, pluginVersion } from "./lib.mjs";

const DIST = path.join(ROOT, "dist");
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const zip = (cwd, out, ...entries) => execFileSync("zip", ["-q", "-r", "-X", out, ...entries, "-x", "*.DS_Store"], { cwd, stdio: "inherit" });

zip(SKILLS, path.join(DIST, "ecosphere-skill.zip"), "ecosphere");
zip(SKILLS, path.join(DIST, "ecosphere-migrate-skill.zip"), "ecosphere-migrate");
zip(PLUGIN, path.join(DIST, "ecosphere-plugin.zip"), ".");

const version = pluginVersion();
const library = JSON.parse(fs.readFileSync(path.join(SKILLS, "ecosphere/references/library.json"), "utf8"));
const notes = changelogSection(fs.readFileSync(path.join(ROOT, "CHANGELOG.md"), "utf8"), version);
fs.writeFileSync(
	path.join(DIST, "RELEASE_NOTES.md"),
	`${notes || `Ecosphere plugin ${version}.`}

References match **vue-ecosphere ${library.version}** (${library.components} components).

**Claude Code**

\`\`\`
/plugin marketplace add bacon-delight/ecosphere-skill
/plugin install ecosphere@ecosphere
\`\`\`

**Codex / ChatGPT desktop:** \`codex plugin marketplace add bacon-delight/ecosphere-skill\`, then install **Ecosphere** from the Plugins directory.

**Cursor, VS Code and other MCP agents:** [Ecosphere on Agensi](https://www.agensi.io/skills/ecosphere-build-vue-react-ui-with-a-design-system).

**claude.ai or ChatGPT skill upload:** download \`ecosphere-skill.zip\` (and \`ecosphere-migrate-skill.zip\`) below and upload it as a skill.
`,
);
for (const f of fs.readdirSync(DIST)) console.log(`dist/${f}  ${fs.statSync(path.join(DIST, f)).size} bytes`);
