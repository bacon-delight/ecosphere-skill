/** Shared paths and helpers for the repo scripts. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const PLUGIN = path.join(ROOT, "plugins/ecosphere");
export const SKILLS = path.join(PLUGIN, "skills");
export const LIBRARY_JSON = path.join(SKILLS, "ecosphere/references/library.json");
export const LIBRARY_REPO = "https://github.com/bacon-delight/vue-ecosphere";
export const REACT_REPO = "https://github.com/bacon-delight/react-ecosphere";

/** Every file that carries the plugin version, and how to read/write it. */
export const VERSIONED = [
	{ file: "package.json", get: (j) => j.version, set: (j, v) => (j.version = v) },
	{
		file: "package-lock.json",
		get: (j) => j.version,
		set: (j, v) => {
			j.version = v;
			if (j.packages?.[""]) j.packages[""].version = v;
		},
	},
	{ file: "plugins/ecosphere/.claude-plugin/plugin.json", get: (j) => j.version, set: (j, v) => (j.version = v) },
	{ file: "plugins/ecosphere/plugin.json", get: (j) => j.version, set: (j, v) => (j.version = v) },
	{ file: "gemini-extension.json", get: (j) => j.version, set: (j, v) => (j.version = v) },
	{
		file: ".claude-plugin/marketplace.json",
		get: (j) => j.plugins.find((p) => p.name === "ecosphere")?.version,
		set: (j, v) => {
			j.plugins.find((p) => p.name === "ecosphere").version = v;
			if (j.metadata) j.metadata.version = v;
		},
	},
];

export const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
export const writeJson = (rel, data) => fs.writeFileSync(path.join(ROOT, rel), `${JSON.stringify(data, null, "\t")}\n`);

export function pluginVersion() {
	return readJson("plugins/ecosphere/.claude-plugin/plugin.json").version;
}

export function setPluginVersion(version) {
	for (const v of VERSIONED) {
		if (!fs.existsSync(path.join(ROOT, v.file))) continue;
		const j = readJson(v.file);
		v.set(j, version);
		writeJson(v.file, j);
	}
}

const SEMVER = /^(\d+)\.(\d+)\.(\d+)$/;
export function parseSemver(v) {
	const m = String(v ?? "").trim().match(SEMVER);
	if (!m) throw new Error(`Not a release version: "${v}"`);
	return m.slice(1).map(Number);
}
export function compareSemver(a, b) {
	const x = parseSemver(a);
	const y = parseSemver(b);
	for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
	return 0;
}
/** The kind of change from one version to the next: "major", "minor" or "patch". */
export function bumpKind(from, to) {
	const x = parseSemver(from);
	const y = parseSemver(to);
	if (y[0] !== x[0]) return "major";
	if (y[1] !== x[1]) return "minor";
	return "patch";
}
const KINDS = ["patch", "minor", "major"];
/** The larger of two bump kinds ("" counts as none). */
export const maxKind = (a, b) => (KINDS.indexOf(a) >= KINDS.indexOf(b) ? a : b);
export function bump(version, kind) {
	const [ma, mi, pa] = parseSemver(version);
	if (kind === "major") return `${ma + 1}.0.0`;
	if (kind === "minor") return `${ma}.${mi + 1}.0`;
	return `${ma}.${mi}.${pa + 1}`;
}

/** The body of `## <version>` in a changelog, without its heading. */
export function changelogSection(text, version) {
	const lines = text.split("\n");
	const start = lines.findIndex((l) => new RegExp(`^##\\s+\\[?v?${version.replace(/\./g, "\\.")}\\]?(\\s|$)`).test(l));
	if (start === -1) return "";
	let end = lines.findIndex((l, i) => i > start && /^##\s/.test(l));
	if (end === -1) end = lines.length;
	return lines
		.slice(start + 1, end)
		.join("\n")
		.trim();
}
