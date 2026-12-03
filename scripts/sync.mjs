#!/usr/bin/env node
/**
 * Bring the skill up to the latest vue-ecosphere release.
 *
 *   node scripts/sync.mjs [--version <x.y.z>] [--library <checkout>] [--force]
 *
 * 1. Compare the library version on npm (or --version) with references/library.json.
 * 2. If it is newer: check out bacon-delight/vue-ecosphere at v<version> and run `npm ci`
 *    (or use --library), regenerate references/, bump the plugin version by the same kind of
 *    step the library took (major/minor/patch), and prepend a CHANGELOG entry.
 * 3. Write `changed`, `version` and `library` to $GITHUB_OUTPUT when it is set.
 * Committing, tagging and releasing are left to the caller (sync.yml).
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { LIBRARY_JSON, LIBRARY_REPO, ROOT, bump, bumpKind, changelogSection, compareSemver, parseSemver, pluginVersion, setPluginVersion } from "./lib.mjs";

function parseArgs(argv) {
	const args = { version: "", library: "", force: false };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === "--version") args.version = (argv[++i] ?? "").trim();
		else if (a === "--library") args.library = argv[++i] ?? "";
		else if (a === "--force") args.force = true;
		else throw new Error(`Unknown argument: ${a}`);
	}
	return args;
}

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: "inherit", ...opts });
const output = (values) => {
	if (!process.env.GITHUB_OUTPUT) return;
	fs.appendFileSync(process.env.GITHUB_OUTPUT, Object.entries(values).map(([k, v]) => `${k}=${v}\n`).join(""));
};

function main() {
	const args = parseArgs(process.argv.slice(2));
	const current = JSON.parse(fs.readFileSync(LIBRARY_JSON, "utf8")).version;
	const target = args.version || execFileSync("npm", ["view", "vue-ecosphere", "version"], { encoding: "utf8" }).trim();
	parseSemver(target);

	if (!args.force && compareSemver(target, current) <= 0) {
		console.log(`Up to date: references match vue-ecosphere ${current} (npm has ${target}).`);
		output({ changed: "false", version: pluginVersion(), library: current });
		return;
	}

	let library = args.library ? path.resolve(args.library) : "";
	if (!library) {
		library = fs.mkdtempSync(path.join(os.tmpdir(), "vue-ecosphere-"));
		run("git", ["clone", "--quiet", "--depth", "1", "--branch", `v${target}`, `${LIBRARY_REPO}.git`, library]);
		run("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"], { cwd: library });
	}
	const libVersion = JSON.parse(fs.readFileSync(path.join(library, "package.json"), "utf8")).version;
	if (libVersion !== target) throw new Error(`Checkout at ${library} is vue-ecosphere ${libVersion}, expected ${target}.`);

	run(process.execPath, [path.join(ROOT, "scripts/generate.mjs"), "--library", library]);

	const before = pluginVersion();
	const kind = compareSemver(target, current) > 0 ? bumpKind(current, target) : "patch";
	const next = bump(before, kind);
	setPluginVersion(next);

	// Hand-written skill changes waiting under "## Unreleased" ship with this release.
	const changelog = path.join(ROOT, "CHANGELOG.md");
	let text = fs.readFileSync(changelog, "utf8");
	let skillChanges = "";
	const un = text.search(/^## Unreleased[ \t]*$/m);
	if (un !== -1) {
		const bodyStart = text.indexOf("\n", un) + 1;
		const nextHead = text.slice(bodyStart).search(/^## /m);
		const bodyEnd = nextHead === -1 ? text.length : bodyStart + nextHead;
		skillChanges = text.slice(bodyStart, bodyEnd).trim();
		text = text.slice(0, un) + text.slice(bodyEnd);
	}

	const libChanges = fs.existsSync(path.join(library, "CHANGELOG.md")) ? changelogSection(fs.readFileSync(path.join(library, "CHANGELOG.md"), "utf8"), target) : "";
	const entry = [
		`## ${next}`,
		"",
		`References regenerated from [vue-ecosphere ${target}](${LIBRARY_REPO}/releases/tag/v${target}) (was ${current}).`,
		...(skillChanges ? ["", "Skill changes:", "", skillChanges] : []),
		...(libChanges ? ["", "Library changes:", "", libChanges.replace(/^(#+)\s/gm, "#$1 ")] : []),
		"",
	].join("\n");
	const at = text.search(/^## /m);
	fs.writeFileSync(changelog, at === -1 ? `${text.trimEnd()}\n\n${entry}\n` : `${text.slice(0, at)}${entry}\n${text.slice(at)}`);

	console.log(`Synced: vue-ecosphere ${current} → ${target}; plugin ${before} → ${next} (${kind}).`);
	output({ changed: "true", version: next, library: target });
}

main();
