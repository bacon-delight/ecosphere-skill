#!/usr/bin/env node
/**
 * Offline checks for the marketplace and plugin: manifests parse, names and versions agree,
 * OpenAI listing limits hold, skills have valid frontmatter, and every relative link resolves.
 *
 *   node scripts/verify.mjs
 */
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { PLUGIN, ROOT, SKILLS, VERSIONED, readJson } from "./lib.mjs";

const errors = [];
const fail = (msg) => errors.push(msg);
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

/* ---------- manifests ---------- */

const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const claudeMarket = readJson(".claude-plugin/marketplace.json");
const openaiMarket = readJson(".agents/plugins/marketplace.json");
const claudePlugin = readJson("plugins/ecosphere/.claude-plugin/plugin.json");
const portable = readJson("plugins/ecosphere/plugin.json");

for (const [label, name] of [
	["Claude marketplace", claudeMarket.name],
	["OpenAI marketplace", openaiMarket.name],
	["Claude plugin", claudePlugin.name],
	["portable plugin", portable.name],
]) {
	if (!NAME.test(name ?? "") || name.length > 64) fail(`${label} name "${name}" must be kebab-case, at most 64 characters`);
	if (/^(claude|anthropic)-/.test(name ?? "")) fail(`${label} name "${name}" must not start with claude- or anthropic-`);
}
if (claudePlugin.name !== portable.name) fail("Claude and portable plugin names differ");

const claudeEntry = claudeMarket.plugins?.find((p) => p.name === claudePlugin.name);
if (!claudeEntry) fail(`.claude-plugin/marketplace.json has no entry named ${claudePlugin.name}`);
else if (path.resolve(ROOT, claudeEntry.source) !== PLUGIN) fail(`Claude marketplace source ${claudeEntry.source} is not ./plugins/ecosphere`);

const openaiEntry = openaiMarket.plugins?.find((p) => p.name === portable.name);
if (!openaiEntry) fail(`.agents/plugins/marketplace.json has no entry named ${portable.name}`);
else {
	const src = typeof openaiEntry.source === "string" ? openaiEntry.source : openaiEntry.source?.path;
	if (!src?.startsWith("./") || path.resolve(ROOT, src) !== PLUGIN) fail(`OpenAI marketplace source path ${src} must be ./plugins/ecosphere`);
	if (!openaiEntry.policy?.installation || !openaiEntry.policy?.authentication) fail("OpenAI marketplace entry needs policy.installation and policy.authentication");
	if (!openaiEntry.category) fail("OpenAI marketplace entry needs a category");
}
if (!openaiMarket.interface?.displayName) fail("OpenAI marketplace needs interface.displayName");

/* ---------- versions ---------- */

const versions = VERSIONED.filter((v) => exists(v.file)).map((v) => [v.file, v.get(readJson(v.file))]);
const distinct = new Set(versions.map(([, v]) => v));
if (distinct.size !== 1) fail(`Plugin versions disagree:\n    ${versions.map(([f, v]) => `${f}: ${v}`).join("\n    ")}`);
const version = versions[0]?.[1];
if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) fail(`Plugin version "${version}" is not semver`);
if (!fs.readFileSync(path.join(ROOT, "CHANGELOG.md"), "utf8").match(new RegExp(`^## ${version?.replace(/\./g, "\\.")}\\b`, "m"))) {
	fail(`CHANGELOG.md has no "## ${version}" entry`);
}

/* ---------- OpenAI listing limits ---------- */

if (portable.$schema !== "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json") fail("plugin.json $schema must be the Agent Plugins 1.0.0 schema");
const ui = portable.extensions?.["com.openai"]?.interface;
if (!ui) fail('plugin.json needs extensions."com.openai".interface');
else {
	const max = { displayName: 30, shortDescription: 30, longDescription: 4000, developerName: 80 };
	for (const [k, n] of Object.entries(max)) {
		if (!ui[k]) fail(`interface.${k} is required`);
		else if (ui[k].length > n) fail(`interface.${k} is ${ui[k].length} characters (max ${n})`);
	}
	if (!ui.category) fail("interface.category is required");
	if (!Array.isArray(ui.capabilities) || ui.capabilities.length > 20) fail("interface.capabilities must be an array of at most 20");
	const prompts = [].concat(ui.defaultPrompt ?? []);
	if (prompts.length > 3) fail("interface.defaultPrompt allows at most 3 prompts");
	for (const p of prompts) if (p.length > 128) fail(`defaultPrompt over 128 characters: ${p}`);
	if (new Set(prompts).size !== prompts.length) fail("defaultPrompt entries must be unique");
	if (ui.brandColor && !/^#[0-9a-fA-F]{6}$/.test(ui.brandColor)) fail("interface.brandColor must be #RRGGBB");
	for (const k of ["composerIcon", "logo"]) {
		const p = ui[k];
		if (!p?.startsWith("./")) fail(`interface.${k} must be a ./ path`);
		else if (!fs.existsSync(path.join(PLUGIN, p))) fail(`interface.${k} ${p} does not exist`);
		else if (p.endsWith(".png")) {
			const b = fs.readFileSync(path.join(PLUGIN, p));
			const w = b.readUInt32BE(16);
			const h = b.readUInt32BE(20);
			if (w !== h || w < 48 || w > 4096) fail(`interface.${k} must be square, 48–4096px (is ${w}×${h})`);
		}
	}
	for (const k of ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"]) {
		if (!ui[k]) fail(`interface.${k} is required (the directories ask for it)`);
		else if (!/^https:\/\//.test(ui[k])) fail(`interface.${k} must be https`);
	}
}
if ((portable.keywords ?? []).length > 25) fail("At most 25 keywords");
if ((portable.description ?? "").length > 4000) fail("description is over 4000 characters");

/* ---------- directory listing (Claude plugin directory) ---------- */

for (const f of ["README.md", "LICENSE"]) if (!fs.existsSync(path.join(PLUGIN, f))) fail(`plugins/ecosphere/${f} is required for the plugin directories`);
if (fs.existsSync(path.join(PLUGIN, "README.md"))) {
	const prose = fs.readFileSync(path.join(PLUGIN, "README.md"), "utf8").replace(/```[\s\S]*?```/g, "");
	const words = prose.split(/\s+/).filter(Boolean).length;
	if (words < 40) fail(`plugins/ecosphere/README.md has ${words} words outside code blocks (the Claude directory needs 40)`);
}
for (const f of ["PRIVACY.md", "TERMS.md"]) if (!exists(f)) fail(`${f} is required (linked from the OpenAI listing)`);

/* ---------- directory size limits ---------- */
// The Claude plugin directory refuses a plugin over 500 KiB of text and holds for review any file
// over 256 KiB or more than 512 files. Fail here so a sync never auto-publishes a version it rejects.

const pluginFiles = [];
(function walk(dir) {
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, e.name);
		if (e.isSymbolicLink()) fail(`${path.relative(ROOT, p)} is a symlink (the directories need regular files)`);
		else if (e.isDirectory()) walk(p);
		else pluginFiles.push(p);
	}
})(PLUGIN);
const TEXT_LIMIT = 500 * 1024;
const textBytes = pluginFiles.filter((f) => !/\.(png|jpe?g|webp|gif)$/i.test(f)).reduce((n, f) => n + fs.statSync(f).size, 0);
if (textBytes > TEXT_LIMIT) fail(`plugins/ecosphere has ${(textBytes / 1024).toFixed(0)} KiB of text (the Claude directory allows 500 KiB)`);
else if (textBytes > TEXT_LIMIT * 0.95) console.warn(`warning: plugins/ecosphere text is ${(textBytes / 1024).toFixed(0)} KiB, close to the 500 KiB limit`);
if (pluginFiles.length >= 512) fail(`plugins/ecosphere has ${pluginFiles.length} files (keep it under 512)`);
for (const f of pluginFiles) {
	if (fs.statSync(f).size > 256 * 1024) fail(`${path.relative(ROOT, f)} is over 256 KiB`);
	if (/(^|\/)(\.DS_Store|Thumbs\.db|desktop\.ini)$/.test(f)) fail(`${path.relative(ROOT, f)} must not be committed`);
}

/* ---------- Gemini CLI extension and skills.sh ---------- */

const gemini = readJson("gemini-extension.json");
if (gemini.name !== claudePlugin.name) fail(`gemini-extension.json name "${gemini.name}" must be "${claudePlugin.name}"`);
const skillsSh = readJson("skills.sh.json");
for (const p of skillsSh.paths ?? []) if (!p.startsWith("./") || !exists(p)) fail(`skills.sh.json path ${p} must be a ./ path that exists`);

/* ---------- skills ---------- */

/** The SKILL.md front matter, parsed as strict YAML (the skills CLI, Gemini and the directories all do). */
function frontmatter(text, where) {
	const m = text.match(/^---\n([\s\S]*?)\n---\n/);
	if (!m) return null;
	try {
		const data = YAML.parse(m[1]);
		return data && typeof data === "object" ? data : null;
	} catch (e) {
		fail(`${where} front matter is not valid YAML (quote values that contain ": "): ${e.message.split("\n")[0]}`);
		return {};
	}
}

const skillDirs = fs.readdirSync(SKILLS, { withFileTypes: true }).filter((d) => d.isDirectory());
if (!skillDirs.length) fail("No skills under plugins/ecosphere/skills");
for (const d of skillDirs) {
	const file = path.join(SKILLS, d.name, "SKILL.md");
	if (!fs.existsSync(file)) {
		fail(`skills/${d.name} has no SKILL.md`);
		continue;
	}
	const text = fs.readFileSync(file, "utf8");
	const fm = frontmatter(text, `skills/${d.name}/SKILL.md`);
	if (!fm) fail(`skills/${d.name}/SKILL.md has no YAML frontmatter`);
	else {
		if (fm.name !== d.name) fail(`skills/${d.name}/SKILL.md name "${fm.name}" must match its folder`);
		if (!NAME.test(fm.name ?? "") || fm.name.length > 64) fail(`skill name "${fm.name}" must be kebab-case, at most 64 characters`);
		if (!fm.description) fail(`skills/${d.name}/SKILL.md needs a description`);
		else if (fm.description.length > 1024) fail(`skills/${d.name} description is ${fm.description.length} characters (max 1024)`);
	}
	const lines = text.split("\n").length;
	if (lines > 500) fail(`skills/${d.name}/SKILL.md is ${lines} lines (keep it under 500; move detail to references/)`);
}

/* ---------- links ---------- */

function walk(dir) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
}
for (const file of walk(SKILLS).filter((f) => f.endsWith(".md"))) {
	const text = fs.readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
	for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
		const href = m[1].split("#")[0];
		if (!href || /^[a-z]+:/i.test(href)) continue;
		if (!fs.existsSync(path.resolve(path.dirname(file), href))) fail(`Broken link in ${path.relative(ROOT, file)}: ${m[1]}`);
	}
}
if (!fs.existsSync(path.join(SKILLS, "ecosphere/references/library.json"))) fail("references/library.json is missing: run npm run generate");

if (errors.length) {
	console.error(`verify failed (${errors.length}):\n  - ${errors.join("\n  - ")}`);
	process.exit(1);
}
console.log(`verify ok: ecosphere ${version}, ${skillDirs.length} skills.`);
