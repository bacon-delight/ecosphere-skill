#!/usr/bin/env node
/**
 * Bring the skill up to the latest vue-ecosphere and react-ecosphere releases.
 *
 *   node scripts/sync.mjs [--version <x.y.z>] [--react-version <x.y.z>]
 *                         [--library <checkout>] [--react <checkout>] [--force]
 *
 * 1. Compare the versions on npm (or --version / --react-version) with references/library.json.
 *    react-ecosphere follows vue-ecosphere's major.minor: while a new vue-ecosphere minor has no
 *    matching react-ecosphere release, nothing happens, and react-ecosphere's release triggers
 *    the sync when it lands. Before react-ecosphere's first release the skill is Vue only.
 * 2. If either moved: check out each library at its tag (or use --library / --react), install it
 *    (and build react-ecosphere, whose API is read from its type declarations), regenerate
 *    references/, bump the plugin version by the larger step either library took, and prepend a
 *    CHANGELOG entry.
 * 3. Write `changed`, `version`, `library` and `react` to $GITHUB_OUTPUT when it is set.
 * Committing, tagging and releasing are left to the caller (sync.yml).
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import {
	LIBRARY_JSON,
	LIBRARY_REPO,
	REACT_REPO,
	ROOT,
	bump,
	bumpKind,
	changelogSection,
	compareSemver,
	maxKind,
	parseSemver,
	pluginVersion,
	setPluginVersion,
} from "./lib.mjs";

function parseArgs(argv) {
	const args = { version: "", reactVersion: "", library: "", react: "", force: false };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === "--version") args.version = (argv[++i] ?? "").trim();
		else if (a === "--react-version") args.reactVersion = (argv[++i] ?? "").trim();
		else if (a === "--library") args.library = argv[++i] ?? "";
		else if (a === "--react") args.react = argv[++i] ?? "";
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
/** The latest version of a package on npm, or "" when it has never been published. */
function npmLatest(pkg) {
	try {
		return execFileSync("npm", ["view", pkg, "version"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
	} catch {
		return "";
	}
}
const minorOf = (v) => parseSemver(v).slice(0, 2).join(".");

/** Clone a library at its release tag and install it; returns the checkout path. */
function checkout(repo, pkg, version, build) {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), `${pkg}-`));
	run("git", ["clone", "--quiet", "--depth", "1", "--branch", `v${version}`, `${repo}.git`, dir]);
	run("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"], { cwd: dir });
	if (build) run("npm", ["run", build], { cwd: dir });
	return dir;
}
function checkVersion(dir, pkg, expected) {
	const actual = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).version;
	if (actual !== expected) throw new Error(`Checkout at ${dir} is ${pkg} ${actual}, expected ${expected}.`);
}

function main() {
	const args = parseArgs(process.argv.slice(2));
	const recorded = JSON.parse(fs.readFileSync(LIBRARY_JSON, "utf8"));
	const current = recorded.version;
	const currentReact = recorded.react?.version ?? "";

	const target = args.version || npmLatest("vue-ecosphere");
	parseSemver(target);
	let reactTarget = args.reactVersion || npmLatest("react-ecosphere") || currentReact;
	if (reactTarget) parseSemver(reactTarget);
	if (reactTarget && minorOf(reactTarget) !== minorOf(target)) {
		if (compareSemver(`${minorOf(reactTarget)}.0`, `${minorOf(target)}.0`) < 0) {
			console.log(
				`Waiting: vue-ecosphere ${target} has no matching react-ecosphere release yet (latest is ${reactTarget}). ` +
					`The sync runs again when react-ecosphere ${minorOf(target)}.x is released.`,
			);
		} else {
			console.log(`Waiting: react-ecosphere ${reactTarget} is ahead of vue-ecosphere ${target}. The sync runs again when vue-ecosphere ${minorOf(reactTarget)}.x is released.`);
		}
		output({ changed: "false", version: pluginVersion(), library: current, react: currentReact });
		return;
	}

	const vueMoved = compareSemver(target, current) > 0;
	const reactMoved = Boolean(reactTarget) && (!currentReact || compareSemver(reactTarget, currentReact) > 0);
	if (!args.force && !vueMoved && !reactMoved) {
		const react = reactTarget ? ` and react-ecosphere ${currentReact}` : "";
		console.log(`Up to date: references match vue-ecosphere ${current}${react} (npm has ${target}${reactTarget ? ` / ${reactTarget}` : ""}).`);
		output({ changed: "false", version: pluginVersion(), library: current, react: currentReact });
		return;
	}

	const library = args.library ? path.resolve(args.library) : checkout(LIBRARY_REPO, "vue-ecosphere", target);
	checkVersion(library, "vue-ecosphere", target);
	let react = "";
	if (reactTarget) {
		react = args.react ? path.resolve(args.react) : checkout(REACT_REPO, "react-ecosphere", reactTarget, "build:lib");
		checkVersion(react, "react-ecosphere", reactTarget);
	}

	run(process.execPath, [path.join(ROOT, "scripts/generate.mjs"), "--library", library, ...(react ? ["--react", react] : [])]);

	const before = pluginVersion();
	let kind = "";
	if (vueMoved) kind = maxKind(kind, bumpKind(current, target));
	if (reactMoved) kind = maxKind(kind, currentReact ? bumpKind(currentReact, reactTarget) : "minor");
	const next = bump(before, kind || "patch");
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

	const section = (dir, version) =>
		fs.existsSync(path.join(dir, "CHANGELOG.md")) ? changelogSection(fs.readFileSync(path.join(dir, "CHANGELOG.md"), "utf8"), version).replace(/^(#+)\s/gm, "#$1 ") : "";
	const sources = [`[vue-ecosphere ${target}](${LIBRARY_REPO}/releases/tag/v${target})${vueMoved ? ` (was ${current})` : ""}`];
	if (reactTarget) sources.push(`[react-ecosphere ${reactTarget}](${REACT_REPO}/releases/tag/v${reactTarget})${reactMoved ? (currentReact ? ` (was ${currentReact})` : " (new)") : ""}`);
	const vueChanges = vueMoved ? section(library, target) : "";
	const reactChanges = reactMoved && react ? section(react, reactTarget) : "";
	const entry = [
		`## ${next}`,
		"",
		`References regenerated from ${sources.join(" and ")}.`,
		...(skillChanges ? ["", "Skill changes:", "", skillChanges] : []),
		...(vueChanges ? ["", "vue-ecosphere changes:", "", vueChanges] : []),
		...(reactChanges ? ["", "react-ecosphere changes:", "", reactChanges] : []),
		"",
	].join("\n");
	const at = text.search(/^## /m);
	fs.writeFileSync(changelog, at === -1 ? `${text.trimEnd()}\n\n${entry}\n` : `${text.slice(0, at)}${entry}\n${text.slice(at)}`);

	const moved = [vueMoved && `vue-ecosphere ${current} → ${target}`, reactMoved && `react-ecosphere ${currentReact || "none"} → ${reactTarget}`].filter(Boolean).join(", ");
	console.log(`Synced: ${moved || "forced"}; plugin ${before} → ${next} (${kind || "patch"}).`);
	output({ changed: "true", version: next, library: target, react: reactTarget });
}

main();
