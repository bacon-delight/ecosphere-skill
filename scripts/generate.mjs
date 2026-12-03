#!/usr/bin/env node
/**
 * Generate the `ecosphere` skill's references/ from a vue-ecosphere checkout, and optionally a
 * react-ecosphere checkout.
 *
 *   node scripts/generate.mjs --library <checkout> [--react <checkout>] [--check]
 *
 * The vue-ecosphere checkout must have `npm ci` run (vue-component-meta needs its types). The
 * react-ecosphere checkout must have `npm ci && npm run build:lib` run: its React API is read from
 * the built type declarations (dist/index.d.ts), and its major.minor must match vue-ecosphere's.
 * Inputs, all read at the checkout's release tag:
 *   - src/lib/components/<group>/index.ts   the public component list
 *   - the .vue files themselves              props, events, slots (vue-component-meta)
 *   - src/docs/pages/<group>/<Name>.vue      summaries, examples, prop descriptions
 *   - design-source/artifact/                markup notes and the design guide
 *   - src/lib/tokens.json                    every token, as shipped
 *   - src/lib/types.ts, components/*\/types.ts, composables
 *   - react-ecosphere dist/index.d.ts         React props, refs and hooks (with --react)
 * The docs pages' `react` samples are read whether or not --react is given.
 * Output is deterministic (sorted, no timestamps), so `--check` can diff it.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS = path.join(ROOT, "plugins/ecosphere/skills");
const OUT = path.join(SKILLS, "ecosphere/references");
const DOCS_SITE = "https://ecosphere.dev";
const REPO = "https://github.com/bacon-delight/vue-ecosphere";
const REACT_REPO = "https://github.com/bacon-delight/react-ecosphere";
/** The React API for this run (see reactApi), or null when generating without --react. */
let REACT = null;

const require = createRequire(path.join(ROOT, "package.json"));
const { createChecker } = require("vue-component-meta");
const { parse: parseSfc, babelParse } = require("@vue/compiler-sfc");

/* ---------- arguments ---------- */

function parseArgs(argv) {
	const args = { library: process.env.ECOSPHERE_LIBRARY ?? "", react: process.env.ECOSPHERE_REACT ?? "", check: false };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === "--check") args.check = true;
		else if (a === "--library") args.library = argv[++i] ?? "";
		else if (a.startsWith("--library=")) args.library = a.slice(10);
		else if (a === "--react") args.react = argv[++i] ?? "";
		else if (a.startsWith("--react=")) args.react = a.slice(8);
		else throw new Error(`Unknown argument: ${a}`);
	}
	if (!args.library) throw new Error("Pass --library <vue-ecosphere checkout> (or set ECOSPHERE_LIBRARY).");
	args.library = path.resolve(args.library);
	if (args.react) args.react = path.resolve(args.react);
	return args;
}

/* ---------- small helpers ---------- */

const read = (p) => fs.readFileSync(p, "utf8");
const exists = (p) => fs.existsSync(p);
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const bare = (name) => name.replace(/^Eco/, "");
const sortBy = (arr, key) => [...arr].sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
const cell = (s) =>
	String(s ?? "")
		.replace(/\s*\n\s*/g, " ")
		.replace(/\|/g, "\\|")
		.trim();
const code = (s) => {
	const t = cell(s);
	if (!t) return "";
	return t.includes("`") ? `\`\` ${t} \`\`` : `\`${t}\``;
};
const stripUndefined = (t) =>
	String(t ?? "")
		.replace(/\s*\|\s*undefined\b/g, "")
		.replace(/\bundefined\s*\|\s*/g, "")
		.trim();
const firstSentence = (s) => {
	const t = s.replace(/\s+/g, " ").trim();
	const m = t.match(/^(.+?[.!?])(\s|$)/);
	return m ? m[1] : t;
};
/** The first JSDoc block of a script, as plain text paragraphs. */
function leadingDoc(source) {
	const m = source.match(/\/\*\*([\s\S]*?)\*\//);
	if (!m) return "";
	return m[1]
		.split("\n")
		.map((l) => l.replace(/^\s*\*\s?/, ""))
		.join("\n")
		.trim()
		.replace(/\n(?!\n)/g, " ")
		.replace(/[ \t]+/g, " ");
}
function fence(text, lang) {
	const t = text.replace(/\s+$/, "");
	const ticks = t.includes("```") ? "````" : "```";
	return `${ticks}${lang}\n${t}\n${ticks}`;
}
function snippetLang(snippet) {
	const t = snippet.trim();
	if (/^(npm|npx|pnpm|yarn|git|codex|claude) /.test(t)) return "bash";
	if (/^\/[a-z]/.test(t)) return "text"; // agent slash commands, e.g. /plugin install
	if (t.startsWith("<")) return /<Eco|<eco-|\sv-|\s:[\w-]+=|\s@[\w-]+=|<script|<template/.test(t) ? "vue" : "html";
	return "ts";
}

/* ---------- library inventory ---------- */

const GROUP_LABELS = {
	guide: "Get started",
	foundations: "Foundations",
	actions: "Actions",
	general: "General",
	navigation: "Navigation",
	layout: "Layout",
	display: "Display",
	data: "Data display",
	charts: "Charts",
	forms: "Forms",
	feedback: "Feedback & overlays",
};
const GROUP_ORDER = Object.keys(GROUP_LABELS);
const groupRank = (g) => {
	const i = GROUP_ORDER.indexOf(g);
	return i === -1 ? 99 : i;
};

function listComponents(lib) {
	const dir = path.join(lib, "src/lib/components");
	const components = [];
	const helpers = [];
	for (const group of fs.readdirSync(dir).sort()) {
		const index = path.join(dir, group, "index.ts");
		if (!exists(index)) continue;
		const src = read(index);
		for (const m of src.matchAll(/export\s*\{\s*default\s+as\s+(Eco\w+)\s*\}\s*from\s*["']\.\/([\w.-]+?)(?:\.vue)?["']/g)) {
			components.push({ name: m[1], group, file: path.join(dir, group, `${m[2]}.vue`) });
		}
		for (const m of src.matchAll(/export\s*\{\s*(\w+)\s*\}\s*from\s*["']\.\/([\w.-]+)["']/g)) {
			helpers.push({ name: m[1], group, file: path.join(dir, group, `${m[2]}.ts`) });
		}
	}
	const composables = path.join(lib, "src/lib/composables/index.ts");
	if (exists(composables)) {
		for (const m of read(composables).matchAll(/export\s*\{\s*(\w+)\s*\}\s*from\s*["']\.\/([\w.-]+)["']/g)) {
			helpers.push({ name: m[1], group: "composables", file: path.join(lib, "src/lib/composables", `${m[2]}.ts`) });
		}
	}
	return { components: sortBy(components, (c) => c.name), helpers: sortBy(helpers, (h) => h.name) };
}

/* ---------- component API (vue-component-meta) ---------- */

function componentApi(lib, components) {
	const checker = createChecker(path.join(lib, "tsconfig.json"), {
		forceUseTs: true,
		printer: { newLine: 1 },
	});
	const api = new Map();
	for (const c of components) {
		const meta = checker.getComponentMeta(c.file);
		const props = meta.props
			.filter((p) => !p.global)
			.map((p) => ({
				name: p.name,
				required: p.required,
				type: stripUndefined(p.type),
				default: p.default ?? "",
				description: (p.description ?? "").trim(),
			}));
		const events = meta.events.map((e) => ({
			name: e.name,
			payload: String(e.type ?? "")
				.replace(/^\[|\]$/g, "")
				.trim(),
			description: (e.description ?? "").trim(),
		}));
		const slots = meta.slots.map((s) => ({
			name: s.name,
			props: s.type && s.type !== "{}" ? s.type : "",
			description: (s.description ?? "").trim(),
		}));
		const exposed = meta.exposed.filter((e) => !e.name.startsWith("$")).map((e) => ({ name: e.name, type: e.type }));
		const models = props
			.filter((p) => events.some((e) => e.name === `update:${p.name}`))
			.map((p) => ({ prop: p.name, directive: p.name === "modelValue" ? "v-model" : `v-model:${p.name}`, type: p.type }));
		api.set(c.name, { props, events, slots, exposed, models, doc: leadingDoc(read(c.file)) });
	}
	return api;
}

/* ---------- React API (react-ecosphere type declarations) ---------- */

/**
 * Props, refs and hooks of a built react-ecosphere checkout, read from dist/index.d.ts with the
 * TypeScript checker. Only props declared by the package itself are listed: the native attributes
 * a component passes to its root element come from React's own types and are left out.
 */
function reactApi(dir, vueVersion) {
	const ts = require("typescript");
	const pkg = JSON.parse(read(path.join(dir, "package.json")));
	if (pkg.name !== "react-ecosphere") throw new Error(`${dir} is not a react-ecosphere checkout (package name ${pkg.name}).`);
	const [ma, mi] = parseVersion(pkg.version);
	const [vma, vmi] = parseVersion(vueVersion);
	if (ma !== vma || mi !== vmi) {
		throw new Error(`react-ecosphere ${pkg.version} does not match vue-ecosphere ${vueVersion}: the major and minor versions must be equal.`);
	}
	const entry = path.join(dir, "dist/index.d.ts");
	if (!exists(entry)) throw new Error(`${entry} is missing: run \`npm ci && npm run build:lib\` in the react-ecosphere checkout.`);
	const dist = fs.realpathSync(path.join(dir, "dist")) + path.sep;
	const program = ts.createProgram([entry], {
		noEmit: true,
		skipLibCheck: true,
		strict: true,
		jsx: ts.JsxEmit.ReactJSX,
		module: ts.ModuleKind.ESNext,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		target: ts.ScriptTarget.ES2022,
	});
	const checker = program.getTypeChecker();
	const sf = program.getSourceFile(entry);
	const ownDecl = (d) => fs.realpathSync(d.getSourceFile().fileName).startsWith(dist);
	const docOf = (sym) => ts.displayPartsToString(sym.getDocumentationComment(checker)).replace(/\s+/g, " ").trim();
	const flat = (t) => t.replace(/\s+/g, " ").replace(/;\s*}/g, " }").trim();
	const components = new Map();
	const hooks = [];
	const types = [];
	for (const exp of checker.getExportsOfModule(checker.getSymbolAtLocation(sf))) {
		const name = exp.getName();
		const sym = exp.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exp) : exp;
		if (!(sym.flags & ts.SymbolFlags.Value)) {
			types.push(name);
			continue;
		}
		const sig = checker.getTypeOfSymbolAtLocation(sym, sf).getCallSignatures()[0];
		if (/^Eco[A-Z]/.test(name) && sig) {
			// A component without props (EcoConfirmHost) has a call signature with no parameter.
			const propsType = sig.parameters[0] ? checker.getTypeOfSymbolAtLocation(sig.parameters[0], sf) : null;
			let ref = "";
			const props = [];
			for (const p of propsType ? checker.getPropertiesOfType(propsType) : []) {
				if (p.getName() === "ref") {
					ref = checker.typeToString(checker.getTypeOfSymbolAtLocation(p, sf), undefined, ts.TypeFormatFlags.NoTruncation).match(/\bRef<(.+?)>(?:\s*\||$)/)?.[1] ?? "";
					continue;
				}
				const decl = (p.declarations ?? []).find(ownDecl);
				if (!decl) continue;
				const type = decl.type ? decl.type.getText() : checker.typeToString(checker.getTypeOfSymbolAtLocation(p, sf), undefined, ts.TypeFormatFlags.NoTruncation);
				const def = p.getJsDocTags(checker).find((t) => t.name === "default");
				props.push({
					name: p.getName(),
					required: !(p.flags & ts.SymbolFlags.Optional),
					type: stripUndefined(flat(type)),
					default: def ? ts.displayPartsToString(def.text).trim() : "",
					description: docOf(p),
				});
			}
			components.set(name, { props, ref });
		} else if (/^use[A-Z]/.test(name) && sig) {
			hooks.push({ name, signature: flat(checker.signatureToString(sig, undefined, ts.TypeFormatFlags.NoTruncation)), doc: docOf(sym) });
		}
	}
	return { version: pkg.version, components, hooks: sortBy(hooks, (h) => h.name), types: types.sort() };
}

const parseVersion = (v) => String(v).split(".").map((n) => Number.parseInt(n, 10));

/* ---------- docs pages ---------- */

/** Evaluate a string-ish expression node: literals, template literals, `+`, `.trim()`. */
function evalString(node, src) {
	if (!node) return null;
	switch (node.type) {
		case "StringLiteral":
			return node.value;
		case "TemplateLiteral":
			return node.quasis
				.map((q, i) => q.value.cooked + (node.expressions[i] ? `\${${src.slice(node.expressions[i].start, node.expressions[i].end)}}` : ""))
				.join("");
		case "BinaryExpression": {
			if (node.operator !== "+") return null;
			const l = evalString(node.left, src);
			const r = evalString(node.right, src);
			return l === null || r === null ? null : l + r;
		}
		case "CallExpression":
			if (node.callee.type === "MemberExpression" && node.callee.property.name === "trim") {
				const v = evalString(node.callee.object, src);
				return v === null ? null : v.trim();
			}
			return null;
		case "TSAsExpression":
		case "TSSatisfiesExpression":
			return evalString(node.expression, src);
		default:
			return null;
	}
}

/** Evaluate an array of flat objects with string/number/boolean values. */
function evalRows(node, src) {
	if (!node) return null;
	if (node.type === "TSAsExpression" || node.type === "TSSatisfiesExpression") return evalRows(node.expression, src);
	if (node.type !== "ArrayExpression") return null;
	const rows = [];
	for (const el of node.elements) {
		if (!el || el.type !== "ObjectExpression") return null;
		const row = {};
		for (const p of el.properties) {
			if (p.type !== "ObjectProperty") continue;
			const key = p.key.type === "Identifier" ? p.key.name : p.key.value;
			const v = p.value;
			if (v.type === "NumericLiteral" || v.type === "BooleanLiteral") row[key] = String(v.value);
			else {
				const s = evalString(v, src);
				row[key] = s ?? src.slice(v.start, v.end);
			}
		}
		rows.push(row);
	}
	return rows;
}

function scriptScope(descriptor) {
	const script = descriptor.scriptSetup ?? descriptor.script;
	const src = script?.content ?? "";
	const ast = babelParse(src, { sourceType: "module", plugins: ["typescript"] }).program;
	const decls = new Map(); // name -> { text, init, order }
	const imports = []; // { name, from, typeOnly }
	let order = 0;
	for (const stmt of ast.body) {
		const text = src.slice(stmt.start, stmt.end);
		if (stmt.type === "ImportDeclaration") {
			for (const s of stmt.specifiers) imports.push({ name: s.local.name, from: stmt.source.value, typeOnly: stmt.importKind === "type" || s.importKind === "type" });
			continue;
		}
		const names = [];
		let init = null;
		if (stmt.type === "VariableDeclaration") {
			for (const d of stmt.declarations) {
				if (d.id.type === "Identifier") {
					names.push(d.id.name);
					init = d.init;
				}
			}
			if (stmt.declarations.length !== 1) init = null;
		} else if (stmt.type === "FunctionDeclaration" && stmt.id) names.push(stmt.id.name);
		else if ((stmt.type === "TSInterfaceDeclaration" || stmt.type === "TSTypeAliasDeclaration") && stmt.id) names.push(stmt.id.name);
		for (const n of names) decls.set(n, { text, init, order: order++ });
	}
	return { src, decls, imports };
}

const IDENT = /[A-Za-z_$][\w$]*/g;
/** Identifiers used inside Vue expressions of a template snippet. */
function snippetIdents(snippet) {
	const exprs = [];
	for (const m of snippet.matchAll(/\s(?::[\w.:-]+|v-[\w:.-]+|@[\w.:-]+|#[\w-]+)(?:\[[^\]]*\])?="([^"]*)"/g)) exprs.push(m[1]);
	for (const m of snippet.matchAll(/\{\{([\s\S]*?)\}\}/g)) exprs.push(m[1]);
	return new Set(exprs.flatMap((e) => e.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, " ").match(IDENT) ?? []));
}

/** The <script setup> preface a snippet needs: the declarations it references, transitively. */
function preface(snippet, scope, codeConsts) {
	if (/<script[\s>]/.test(snippet) || !snippet.trim().startsWith("<")) return "";
	const wanted = new Set();
	const queue = [...snippetIdents(snippet)];
	while (queue.length) {
		const n = queue.pop();
		if (wanted.has(n) || codeConsts.has(n) || !scope.decls.has(n)) continue;
		wanted.add(n);
		for (const id of scope.decls.get(n).text.match(IDENT) ?? []) queue.push(id);
	}
	if (!wanted.size) return "";
	const texts = [];
	const seen = new Set();
	for (const n of sortBy([...wanted], (x) => scope.decls.get(x).order)) {
		const t = scope.decls.get(n).text;
		if (!seen.has(t)) {
			seen.add(t);
			texts.push(t);
		}
	}
	const body = texts.join("\n");
	const used = new Set(body.match(IDENT) ?? []);
	const byModule = new Map();
	for (const imp of scope.imports) {
		if (imp.from !== "vue" && imp.from !== "vue-ecosphere") continue;
		if (!used.has(imp.name)) continue;
		const key = `${imp.typeOnly ? "type:" : ""}${imp.from}`;
		if (!byModule.has(key)) byModule.set(key, []);
		byModule.get(key).push(imp.name);
	}
	const importLines = sortBy([...byModule.keys()], (k) => k).map((k) => {
		const typeOnly = k.startsWith("type:");
		const from = typeOnly ? k.slice(5) : k;
		return `import ${typeOnly ? "type " : ""}{ ${[...new Set(byModule.get(k))].sort().join(", ")} } from "${from}";`;
	});
	return [...importLines, ...(importLines.length ? [""] : []), body].join("\n");
}

function attrs(node) {
	const out = {};
	for (const p of node.props ?? []) {
		if (p.type === 6) out[p.name] = { static: p.value?.content ?? "" };
		else if (p.type === 7 && p.name === "bind" && p.arg?.content) out[p.arg.content] = { expr: p.exp?.content ?? "" };
		else if (p.type === 7 && p.name === "for") out["v-for"] = { expr: p.exp?.content ?? "" };
	}
	return out;
}
function attrValue(a, scope) {
	if (!a) return "";
	if ("static" in a) return a.static;
	const expr = a.expr.trim();
	if (/^[A-Za-z_$][\w$]*$/.test(expr)) {
		return scope.decls.has(expr) ? (evalString(scope.decls.get(expr).init, scope.src) ?? "") : "";
	}
	try {
		const node = babelParse(`(${expr})`, { plugins: ["typescript"] }).program.body[0]?.expression;
		return evalString(node, `(${expr})`) ?? "";
	} catch {
		return "";
	}
}
function textOf(node) {
	if (!node) return "";
	if (node.type === 2) return node.content;
	if (node.type === 5) return `{{${node.content?.content ?? ""}}}`;
	return (node.children ?? []).map(textOf).join("");
}
function hasClass(node, cls) {
	const a = attrs(node).class;
	return !!a && "static" in a && a.static.split(/\s+/).includes(cls);
}
function walk(node, visit) {
	if (visit(node) === false) return;
	for (const child of node.children ?? []) walk(child, visit);
}

function parsePage(group, file) {
	const source = read(file);
	const { descriptor } = parseSfc(source, { filename: file });
	const scope = scriptScope(descriptor);
	const base = path.basename(file, ".vue");
	const page = {
		group,
		base,
		kebab: kebab(base),
		url: `${DOCS_SITE}/docs/${group}/${kebab(base)}`,
		title: base,
		summary: "",
		components: [],
		examples: [],
		propTables: [],
	};
	const ast = descriptor.template?.ast;
	if (!ast) return page;
	const codeConsts = new Set();
	walk(ast, (node) => {
		if (node.type === 1 && node.tag === "DemoBlock") {
			const a = attrs(node);
			if (a.code?.expr) codeConsts.add(a.code.expr.trim());
		}
	});
	walk(ast, (node) => {
		if (node.type !== 1) return;
		const a = attrs(node);
		if (node.tag === "DocPage") {
			page.title = attrValue(a.title, scope) || page.title;
			page.summary = attrValue(a.summary, scope);
			const list = a.components?.expr ?? a.components?.static ?? "";
			page.components = [...list.matchAll(/["'](Eco\w+)["']/g)].map((m) => m[1]);
		} else if (node.tag === "DemoBlock") {
			const snippet = attrValue(a.code, scope);
			page.examples.push({
				title: attrValue(a.title, scope),
				description: attrValue(a.description, scope),
				code: snippet,
				preface: snippet ? preface(snippet, scope, codeConsts) : "",
				react: attrValue(a.react, scope),
			});
			return false;
		} else if (node.tag === "PropsTable") {
			const id = a.rows?.expr?.trim();
			const rows = id && scope.decls.has(id) ? evalRows(scope.decls.get(id).init, scope.src) : null;
			if (rows) page.propTables.push({ title: attrValue(a.title, scope), rows });
			return false;
		} else if (node.tag === "section" && hasClass(node, "demo")) {
			// A hand-built demo section: title, description, an optional <pre>{{ ident }}</pre> and an optional v-for table.
			const ex = { title: "", description: "", code: "", preface: "", table: null };
			walk(node, (n) => {
				if (n.type !== 1) return;
				if (hasClass(n, "demo__t")) ex.title = textOf(n).trim();
				else if (hasClass(n, "demo__d")) ex.description = textOf(n).replace(/\s+/g, " ").trim();
				else if (n.tag === "pre") {
					const m = textOf(n).match(/\{\{\s*([A-Za-z_$][\w$]*)/);
					if (m && scope.decls.has(m[1])) ex.code = (evalString(scope.decls.get(m[1]).init, scope.src) ?? "").trim();
				} else if (n.tag === "tr" && attrs(n)["v-for"]) {
					const m = attrs(n)["v-for"].expr.match(/\bin\s+([A-Za-z_$][\w$]*)\s*$/);
					if (m && scope.decls.has(m[1])) ex.table = evalRows(scope.decls.get(m[1]).init, scope.src);
				}
			});
			if (ex.title && !attrs(node)["v-for"]) page.examples.push(ex);
			return false;
		}
	});
	return page;
}

function listPages(lib) {
	const dir = path.join(lib, "src/docs/pages");
	const pages = [];
	if (!exists(dir)) return pages;
	for (const group of fs.readdirSync(dir).sort()) {
		const gdir = path.join(dir, group);
		if (!fs.statSync(gdir).isDirectory()) continue;
		for (const f of fs.readdirSync(gdir).sort()) {
			if (f.endsWith(".vue")) pages.push(parsePage(group, path.join(gdir, f)));
		}
	}
	return sortBy(pages, (p) => `${String(groupRank(p.group)).padStart(2, "0")}/${p.title.toLowerCase()}`);
}

/* ---------- design-source notes ---------- */

function designNotes(lib) {
	const dir = path.join(lib, "design-source/artifact/components");
	const notes = new Map();
	if (!exists(dir)) return notes;
	for (const name of fs.readdirSync(dir).sort()) {
		const readme = path.join(dir, name, "README.md");
		if (exists(readme)) notes.set(name, read(readme).replace(/^#\s+.*\n+/, "").trim());
	}
	return notes;
}

/* ---------- rendering ---------- */

function renderApi(name, a, docRows) {
	const out = [`## ${name}`, ""];
	if (a.doc) out.push(a.doc, "");
	out.push(`**Vue** · \`import { ${name} } from "vue-ecosphere";\``, "");
	if (a.models.length) {
		out.push(`**v-model:** ${a.models.map((m) => `\`${m.directive}\` (${code(m.type)})`).join(", ")}`, "");
	}
	const describe = (p) => p.description || docRows.get(p.name)?.description || "";
	if (a.props.length) {
		out.push("**Props**", "", "| Prop | Type | Default | Description |", "| --- | --- | --- | --- |");
		for (const p of a.props) {
			const def = p.default || docRows.get(p.name)?.default || "";
			out.push(`| \`${p.name}\`${p.required ? " (required)" : ""} | ${code(p.type)} | ${def ? code(def) : "—"} | ${cell(describe(p))} |`);
		}
		out.push("");
	}
	if (a.events.length) {
		out.push("**Events**", "", "| Event | Payload | Description |", "| --- | --- | --- |");
		for (const e of a.events) out.push(`| \`${e.name}\` | ${e.payload ? code(e.payload) : "—"} | ${cell(e.description || docRows.get(e.name)?.description || "")} |`);
		out.push("");
	}
	if (a.slots.length) {
		out.push("**Slots**", "", "| Slot | Slot props | Description |", "| --- | --- | --- |");
		for (const s of a.slots) out.push(`| \`${s.name}\` | ${s.props ? code(s.props) : "—"} | ${cell(s.description)} |`);
		out.push("");
	}
	if (a.exposed.length) {
		out.push("**Exposed**", "", "| Name | Type |", "| --- | --- |");
		for (const e of a.exposed) out.push(`| \`${e.name}\` | ${code(e.type)} |`);
		out.push("");
	}
	const r = REACT?.components.get(name);
	if (r) out.push(renderReactApi(name, a, r, docRows));
	return out.join("\n");
}

const camelCase = (s) => s.replace(/[-:](\w)/g, (_m, c) => c.toUpperCase());
const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);
/**
 * The description and default of the Vue prop, event, model or slot a React prop stands for, from
 * the component meta first and the docs' API rows second (rows are named in Vue's terms:
 * `v-model:open`, `@close`, `#footer`).
 */
function vueCounterpart(a, prop, docRows) {
	const pick = (meta, ...rowNames) => {
		const row = rowNames.map((n) => docRows.get(n)).find(Boolean) ?? [...docRows.values()].find((r) => rowNames.some((n) => r.name.split(" / ").includes(n)));
		const description = meta?.description || row?.description || "";
		const def = meta?.default || row?.default || "";
		return description || def ? { description, default: def } : null;
	};
	const model = (name) => (name === "modelValue" ? "v-model" : `v-model:${name}`);
	const asProp = a.props.find((p) => p.name === prop);
	if (asProp && prop !== "modelValue") return pick(asProp, prop);
	if (prop === "value") return pick(a.props.find((p) => p.name === "modelValue"), "v-model", "modelValue");
	const unbound = prop.match(/^default([A-Z]\w*)$/);
	if (unbound) {
		const target = unbound[1] === "Value" ? "modelValue" : lowerFirst(unbound[1]);
		const m = pick(a.props.find((p) => p.name === target), model(target), target);
		return m && { description: `Initial value when uncontrolled. ${m.description}`.trim(), default: "" };
	}
	if (/^on[A-Z]/.test(prop)) {
		const ev = prop.slice(2);
		const e = a.events.find((x) => camelCase(x.name).toLowerCase() === ev.toLowerCase());
		if (e) return pick(e, `@${e.name}`);
		const changed = ev === "Change" ? "modelValue" : ev.match(/^(\w+)Change$/) ? lowerFirst(ev.slice(0, -6)) : "";
		if (changed) {
			const m = pick(a.events.find((x) => x.name === `update:${changed}`), model(changed));
			return m && { description: m.description, default: "" };
		}
		return null;
	}
	if (prop === "children") return pick(a.slots.find((s) => s.name === "default"), "#default");
	const render = prop.match(/^render([A-Z]\w*)$/);
	const slotName = kebab(lowerFirst(render ? render[1] : prop));
	const slot = a.slots.find((s) => s.name === slotName) ?? a.slots.find((s) => s.name.startsWith(`${slotName}-`));
	return slot ? pick(slot, `#${slot.name}`) : pick(null, `#${slotName}`);
}

function renderReactApi(name, a, r, docRows) {
	const head = `**React** · \`import { ${name} } from "react-ecosphere";\``;
	const out = [r.ref ? `${head} · \`ref\` reaches the root element (\`${r.ref}\`)` : head, ""];
	if (r.props.length) {
		out.push("| Prop | Type | Default | Description |", "| --- | --- | --- | --- |");
		for (const p of r.props) {
			const v = vueCounterpart(a, p.name, docRows);
			const def = p.default || v?.default || "";
			out.push(`| \`${p.name}\`${p.required ? " (required)" : ""} | ${code(p.type)} | ${def ? code(def) : "—"} | ${cell(p.description || v?.description || "")} |`);
		}
		out.push("");
	}
	out.push("Other attributes (`className`, `style`, `id`, `aria-*`, `data-*`, native handlers) go on the root element.", "");
	return out.join("\n");
}

/** Docs PropsTable rows that describe one component: a table titled with its name wins, then untitled tables. */
function docRowsFor(name, page, single) {
	const rows = new Map();
	const tables = page?.propTables ?? [];
	const named = tables.filter((t) => t.title && (t.title.includes(name) || new RegExp(`\\b${bare(name)}\\b`).test(t.title)));
	const pool = named.length ? named : single ? tables : tables.filter((t) => !t.title);
	for (const t of pool) for (const r of t.rows) if (r.name && !rows.has(r.name)) rows.set(r.name, r);
	return rows;
}

function renderExample(ex) {
	const out = [`### ${ex.title || "Example"}`, ""];
	if (ex.description) out.push(ex.description, "");
	const react = ex.react && ex.react.trim() !== (ex.code ?? "").trim() ? ex.react : "";
	if (ex.code) {
		const lang = snippetLang(ex.code);
		const text = ex.preface ? `<script setup lang="ts">\n${ex.preface}\n</script>\n\n<template>\n${ex.code.trim()}\n</template>` : ex.code;
		if (react) out.push("Vue:", "");
		out.push(fence(text, lang), "");
	}
	if (react) {
		const lang = snippetLang(react);
		out.push("React:", "", fence(react, lang === "ts" || lang === "vue" || lang === "html" ? "tsx" : lang), "");
	}
	if (ex.table?.length) {
		const keys = [...new Set(ex.table.flatMap(Object.keys))];
		out.push(`| ${keys.join(" | ")} |`, `| ${keys.map(() => "---").join(" | ")} |`);
		for (const r of ex.table) out.push(`| ${keys.map((k) => cell(r[k] ?? "")).join(" | ")} |`);
		out.push("");
	}
	return out.join("\n");
}

function renderPage(page, api, notes, version) {
	const out = [`# ${page.title}`, ""];
	const meta = [`Group: ${GROUP_LABELS[page.group] ?? page.group}`, `Docs: ${page.url}`];
	if (page.components.length) meta.push(`Components: ${page.components.map((c) => `\`${c}\``).join(", ")}`);
	out.push(meta.join(" · "), "");
	if (page.summary) out.push(page.summary, "");
	if (page.examples.length) {
		out.push("## Examples", "");
		for (const ex of page.examples) out.push(renderExample(ex));
	}
	const known = page.components.filter((c) => api.has(c));
	for (const name of known) out.push(renderApi(name, api.get(name), docRowsFor(name, page, known.length === 1)));
	const noteNames = [...new Set([page.base, ...known.map(bare)])].filter((n) => notes.has(n));
	for (const n of noteNames) {
		out.push(`## Markup and usage notes${noteNames.length > 1 ? `: ${n}` : ""}`, "");
		out.push(`From the design source at v${version}. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.`, "");
		out.push(notes.get(n), "");
	}
	return `${out.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}

function renderComponentOnly(c, api, notes, version) {
	const out = [`# ${bare(c.name)}`, "", `Group: ${GROUP_LABELS[c.group] ?? c.group} · No docs page; API from the source at v${version}.`, ""];
	out.push(renderApi(c.name, api.get(c.name), new Map()));
	if (notes.has(bare(c.name))) out.push("## Markup and usage notes", "", notes.get(bare(c.name)), "");
	return `${out.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}

function renderNoteOnly(name, note, version) {
	return `# ${name} (markup pattern)\n\nNo component of its own: a class pattern from the design source at v${version}, built from the classes in the Ecosphere stylesheet. In Vue or React, compose it from Eco components; in plain HTML, write the markup with these classes.\n\n${note}\n`;
}

function renderTypes(lib) {
	const files = [path.join(lib, "src/lib/types.ts")];
	const dir = path.join(lib, "src/lib/components");
	for (const g of fs.readdirSync(dir).sort()) {
		const f = path.join(dir, g, "types.ts");
		if (exists(f)) files.push(f);
	}
	const out = ["# Types", "", 'Every public type, verbatim from the vue-ecosphere source. Import them with `import type { … } from "vue-ecosphere";`.', ""];
	if (REACT) {
		out.push(
			`react-ecosphere ${REACT.version} exports these types (\`import type { … } from "react-ecosphere";\`): ${REACT.types.map((t) => `\`${t}\``).join(", ")}. Names shared with the list below have the same shapes; each \`Eco<Name>Props\` is that component's React props.`,
			"",
		);
	}
	for (const f of files.filter(exists)) out.push(`## ${path.relative(lib, f)}`, "", fence(read(f), "ts"), "");
	return `${out.join("\n").trim()}\n`;
}

function renderComposables(lib, helpers) {
	const out = ["# Composables and helpers", "", 'Non-component exports, verbatim from the vue-ecosphere source. Import them with `import { … } from "vue-ecosphere";`.', ""];
	for (const h of helpers) {
		if (!exists(h.file)) continue;
		out.push(`## ${h.name}`, "", `Source: \`${path.relative(lib, h.file)}\``, "", fence(read(h.file), "ts"), "");
	}
	if (REACT?.hooks.length) {
		out.push(
			`## React hooks (react-ecosphere ${REACT.version})`,
			"",
			'The same helpers as React hooks, with the same options. Import them with `import { … } from "react-ecosphere";`. `useToast` needs `<EcoToaster />` and `useConfirm` needs `<EcoConfirmHost />` mounted once near the root.',
			"",
		);
		for (const h of REACT.hooks) {
			out.push(`### ${h.name}`, "");
			if (h.doc) out.push(h.doc, "");
			out.push(fence(`function ${h.name}${h.signature}`, "ts"), "");
		}
	}
	return `${out.join("\n").trim()}\n`;
}

function renderTokens(lib, version) {
	const t = JSON.parse(read(path.join(lib, "src/lib/tokens.json")));
	const out = [
		"# Tokens",
		"",
		`Every design token in vue-ecosphere ${version}, from the package's own \`tokens.json\` (importable as \`vue-ecosphere/tokens.json\`). Load \`vue-ecosphere/styles.css\` once and every token is a CSS custom property: \`color: var(--text-primary)\`, \`gap: var(--gap-inline)\`, \`border-radius: var(--r-md)\`.`,
		"",
		"Never write a raw hex, px size, shadow or font-family where a token exists. To theme, override the custom properties after the stylesheet (`:root { --accent: …; }`), in one place.",
		"",
	];
	const table = (title, tokens) => {
		out.push(`## ${title} (${tokens.length})`, "", "| Token | Value | Usage |", "| --- | --- | --- |");
		for (const k of tokens) out.push(`| \`--${k.name}\` | ${code(k.value)} | ${cell(k.usage ?? "")} |`);
		out.push("");
	};
	if (t.color?.tokens) table("Colour", t.color.tokens);
	if (t.type) {
		out.push("## Type", "");
		if (t.type.families) {
			out.push("### Families", "", "| Family | CSS variable | Stack |", "| --- | --- | --- |");
			for (const [k, v] of Object.entries(t.type.families)) out.push(`| \`${k}\` | \`--font-${k}\` | ${code(v)} |`);
			out.push("", "Never set `font-family` yourself: these three variables are the whole vocabulary.", "");
		}
		for (const g of t.type.groups ?? []) {
			out.push(
				`### ${g.name}`,
				"",
				"Use the class on an element, or the shorthand variable with `font:`.",
				"",
				"| Style | Class / variable | Size / line | Weight | Tracking | Family | Usage |",
				"| --- | --- | --- | --- | --- | --- | --- |",
			);
			for (const s of g.styles) {
				out.push(`| \`${s.name}\` | \`.${s.name}\`, \`--text-${s.name}\` | ${s.fontSize} / ${s.lineHeight} | ${s.fontWeight} | ${s.letterSpacing ?? "—"} | \`${s.family}\` | ${cell(s.usage ?? "")} |`);
			}
			out.push("");
		}
		if (t.type.fonts?.length) {
			out.push(
				"### Font files",
				"",
				`The stylesheet carries the \`@font-face\` rules and the package ships the files (${t.type.fonts.map((f) => `${f.family}: \`${f.file}\``).join(", ")}; Fraunces is bundled too). Add no font or icon CDN links.`,
				"",
			);
		}
	}
	for (const key of ["spacing", "radius", "shadow", "motion", "other"]) {
		if (t[key]?.tokens) table(key.charAt(0).toUpperCase() + key.slice(1), t[key].tokens);
	}
	return `${out.join("\n").trim()}\n`;
}

function renderDesignGuide(lib, version) {
	const file = path.join(lib, "design-source/artifact/README.md");
	if (!exists(file)) return null;
	const parts = read(file).split(/^(?=## )/m);
	const DROP = [/^## Where the truth lives/, /^## Imported from/, /^## Migrated from/];
	const kept = [];
	for (const part of parts.slice(1)) {
		if (DROP.some((r) => r.test(part))) continue;
		if (/^## What to load/.test(part)) {
			// Keep the plain-HTML conventions; drop the artifact's file list and its font/icon loading notes.
			const paras = part
				.replace(/^## What to load\s*/, "")
				.split(/\n{2,}/)
				.filter((p) => !/^\d+\.\s/.test(p.trim()) && !/^Everything else ships with the system/.test(p.trim()));
			if (paras.join("").trim()) kept.push(`## Plain-HTML conventions\n\n${paras.join("\n\n").trim()}\n\n`);
			continue;
		}
		if (/^## Components/.test(part)) {
			kept.push(
				part.replace(
					/^## Components\s*/,
					"## Components (design-source names)\n\nIn Vue each is an `Eco<Name>` component where one exists; `components.md` is the authoritative list for this version.\n\n",
				),
			);
			continue;
		}
		kept.push(part);
	}
	const intro = [
		"# Ecosphere design guide",
		"",
		`The design rules behind vue-ecosphere ${version}, from the design source at that release. Ecosphere is blue on cool slate: one accent family, quiet surfaces, and figures that never shift.`,
		"",
		REACT
			? "It ships as two npm packages with the same components and markup: `vue-ecosphere` for Vue 3 and `react-ecosphere` for React 18.2 and 19. Both render a BEM class vocabulary on design tokens and carry the same stylesheet (`vue-ecosphere/styles.css` or `react-ecosphere/styles.css`), which also works without a framework. The fonts (Google Sans, Fraunces) and RemixIcon ship inside it. In an app, use the `Eco*` components; the class names below are what they render, and what you write by hand only in plain HTML or for layout glue."
			: "It ships as the `vue-ecosphere` npm package: Vue 3 components that render a BEM class vocabulary on design tokens, plus one stylesheet, `vue-ecosphere/styles.css` (`dist/ecosphere.css`), that also works without Vue. The fonts (Google Sans, Fraunces) and RemixIcon ship inside it. In Vue, use the `Eco*` components; the class names below are what they render, and what you write by hand only in plain HTML or for layout glue.",
		"",
	].join("\n");
	const body = kept
		.join("")
		.replace(/`project\/tokens\.css`/g, "`vue-ecosphere/styles.css`")
		.replace(/`project\/components\/bundle\.css`/g, "`vue-ecosphere/styles.css`")
		.replace(/`bundle\.css`/g, "the stylesheet")
		.replace(/\bbundle\.css\b/g, "the stylesheet")
		.replace(/copy the markup from the AppShell preview/g, "the markup is in `components/app-shell.md`");
	return `${`${intro}\n${body}`.replace(/\n{3,}/g, "\n\n").trim()}\n`;
}

function renderIndex(components, pages, componentFile, notesOnly, helpers, version, api) {
	const out = [
		"# Component index",
		"",
		`Every public export of vue-ecosphere ${version}, by group. Each line links to the reference file with its examples, full API (props, events, slots, v-model) and markup notes. Register all components with \`app.use(Ecosphere)\` or import each by name.`,
		"",
	];
	if (REACT) {
		out.push(
			`react-ecosphere ${REACT.version} has every component below under the same name (\`import { EcoButton } from "react-ecosphere";\`). Each reference file adds its React props after the Vue API, and React samples next to the Vue ones.`,
			"",
		);
	}
	const groups = sortBy([...new Set(components.map((c) => c.group))], (g) => `${String(groupRank(g)).padStart(2, "0")}${g}`);
	for (const g of groups) {
		out.push(`## ${GROUP_LABELS[g] ?? g}`, "");
		for (const c of components.filter((x) => x.group === g)) {
			const doc = api.get(c.name)?.doc ?? "";
			const sentence = firstSentence(doc.replace(new RegExp(`^${bare(c.name)}\\s*[—-]\\s*`), ""));
			const line = sentence.charAt(0).toUpperCase() + sentence.slice(1);
			const rel = componentFile.get(c.name);
			out.push(`- \`${c.name}\` — ${cell(line)} → [${rel}](${rel})`);
		}
		out.push("");
	}
	if (helpers.length) {
		out.push("## Composables and helpers", "");
		for (const h of helpers) out.push(`- \`${h.name}\` (${h.group}) → [composables.md](composables.md)`);
		out.push("");
	}
	const guides = pages.filter((p) => !p.components.length);
	if (guides.length) {
		out.push("## Guides and foundations", "");
		for (const p of guides) out.push(`- ${p.title}${p.summary ? ` — ${cell(firstSentence(p.summary))}` : ""} → [components/${p.kebab}.md](components/${p.kebab}.md)`);
		out.push("");
	}
	if (notesOnly.length) {
		out.push("## Markup patterns without a component", "");
		for (const n of notesOnly) out.push(`- ${n} → [components/${kebab(n)}.md](components/${kebab(n)}.md)`);
		out.push("");
	}
	out.push("Also: [types.md](types.md) (every public type), [composables.md](composables.md), [tokens.md](tokens.md), [design-guide.md](design-guide.md).", "");
	return `${out.join("\n").trim()}\n`;
}

/* ---------- SKILL.md marked blocks ---------- */

const MARK_START = "<!-- library:start -->";
const MARK_END = "<!-- library:end -->";
function libraryBlock(version, count, reactVersion) {
	const text = reactVersion
		? `References generated from **vue-ecosphere ${version}** (${count} components, tag [v${version}](${REPO}/tree/v${version})) and **react-ecosphere ${reactVersion}** (tag [v${reactVersion}](${REACT_REPO}/tree/v${reactVersion})). Check the app's installed version with \`npm ls vue-ecosphere\` or \`npm ls react-ecosphere\`. If it is older, a component or prop listed here may be missing: confirm in the package's \`dist/index.d.ts\` before using it.`
		: `References generated from **vue-ecosphere ${version}** (${count} components, tag [v${version}](${REPO}/tree/v${version})). Check the app's installed version with \`npm ls vue-ecosphere\`. If it is older, a component or prop listed here may be missing: confirm in \`node_modules/vue-ecosphere/dist/index.d.ts\` before using it.`;
	return [MARK_START, text, MARK_END].join("\n");
}
function withLibraryBlock(text, block) {
	const re = new RegExp(`${MARK_START}[\\s\\S]*?${MARK_END}`);
	return re.test(text) ? text.replace(re, block) : text;
}

/* ---------- main ---------- */

function build(lib, reactDir) {
	const pkg = JSON.parse(read(path.join(lib, "package.json")));
	if (pkg.name !== "vue-ecosphere") throw new Error(`${lib} is not a vue-ecosphere checkout (package name ${pkg.name}).`);
	const version = pkg.version;
	REACT = reactDir ? reactApi(reactDir, version) : null;
	const { components, helpers } = listComponents(lib);
	const api = componentApi(lib, components);
	const pages = listPages(lib);
	const notes = designNotes(lib);
	const files = new Map();

	const componentFile = new Map();
	const usedNotes = new Set();
	const usedNames = new Set();
	for (const p of pages) {
		const rel = `components/${p.kebab}.md`;
		if (usedNames.has(rel)) throw new Error(`Two docs pages map to ${rel}`);
		usedNames.add(rel);
		files.set(rel, renderPage(p, api, notes, version));
		for (const c of p.components) if (api.has(c) && !componentFile.has(c)) componentFile.set(c, rel);
		for (const n of [p.base, ...p.components.map(bare)]) usedNotes.add(n);
	}
	for (const c of components) {
		if (componentFile.has(c.name)) continue;
		let rel = `components/${kebab(bare(c.name))}.md`;
		if (usedNames.has(rel)) rel = `components/${kebab(bare(c.name))}-component.md`;
		usedNames.add(rel);
		files.set(rel, renderComponentOnly(c, api, notes, version));
		componentFile.set(c.name, rel);
		usedNotes.add(bare(c.name));
	}
	const notesOnly = [...notes.keys()].filter((n) => !usedNotes.has(n) && !usedNames.has(`components/${kebab(n)}.md`)).sort();
	for (const n of notesOnly) {
		const rel = `components/${kebab(n)}.md`;
		usedNames.add(rel);
		files.set(rel, renderNoteOnly(n, notes.get(n), version));
	}

	if (REACT) {
		const missing = components.map((c) => c.name).filter((n) => !REACT.components.has(n));
		if (missing.length) throw new Error(`react-ecosphere ${REACT.version} lacks components that vue-ecosphere ${version} has: ${missing.join(", ")}`);
	}
	files.set("components.md", renderIndex(components, pages, componentFile, notesOnly, helpers, version, api));
	files.set("types.md", renderTypes(lib));
	files.set("composables.md", renderComposables(lib, helpers));
	files.set("tokens.md", renderTokens(lib, version));
	const guide = renderDesignGuide(lib, version);
	if (guide) files.set("design-guide.md", guide);
	files.set(
		"library.json",
		`${JSON.stringify(
			{
				package: "vue-ecosphere",
				version,
				tag: `v${version}`,
				source: `${REPO}/tree/v${version}`,
				components: components.length,
				docsPages: pages.length,
				componentNames: components.map((c) => c.name),
				...(REACT
					? {
							react: {
								package: "react-ecosphere",
								version: REACT.version,
								tag: `v${REACT.version}`,
								source: `${REACT_REPO}/tree/v${REACT.version}`,
								components: REACT.components.size,
								hooks: REACT.hooks.map((h) => h.name),
							},
						}
					: {}),
			},
			null,
			"\t",
		)}\n`,
	);
	return { version, files, count: components.length, reactVersion: REACT?.version ?? "" };
}

function listTree(dir, base = dir) {
	if (!exists(dir)) return [];
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
		const p = path.join(dir, d.name);
		return d.isDirectory() ? listTree(p, base) : [path.relative(base, p)];
	});
}

function main() {
	const args = parseArgs(process.argv.slice(2));
	const { version, files, count, reactVersion } = build(args.library, args.react);
	const skillFiles = ["ecosphere/SKILL.md", "ecosphere-migrate/SKILL.md"].map((f) => path.join(SKILLS, f)).filter(exists);
	const block = libraryBlock(version, count, reactVersion);

	if (args.check) {
		const problems = [];
		const onDisk = new Set(listTree(OUT));
		for (const [rel, content] of files) {
			if (!onDisk.has(rel)) problems.push(`missing: references/${rel}`);
			else if (read(path.join(OUT, rel)) !== content) problems.push(`differs: references/${rel}`);
			onDisk.delete(rel);
		}
		for (const rel of onDisk) problems.push(`stale: references/${rel}`);
		for (const f of skillFiles) if (withLibraryBlock(read(f), block) !== read(f)) problems.push(`differs: library block in ${path.relative(ROOT, f)}`);
		if (problems.length) {
			const what = reactVersion ? `vue-ecosphere ${version} and react-ecosphere ${reactVersion}` : `vue-ecosphere ${version}`;
			console.error(`references/ is out of date for ${what}:\n  ${problems.join("\n  ")}\nRun: npm run generate -- --library <checkout> [--react <checkout>]`);
			process.exit(1);
		}
		console.log(`references/ matches vue-ecosphere ${version}${reactVersion ? ` and react-ecosphere ${reactVersion}` : ""} (${files.size} files, ${count} components).`);
		return;
	}

	fs.rmSync(OUT, { recursive: true, force: true });
	for (const [rel, content] of files) {
		const p = path.join(OUT, rel);
		fs.mkdirSync(path.dirname(p), { recursive: true });
		fs.writeFileSync(p, content);
	}
	for (const f of skillFiles) fs.writeFileSync(f, withLibraryBlock(read(f), block));
	console.log(`Generated ${files.size} reference files from vue-ecosphere ${version}${reactVersion ? ` and react-ecosphere ${reactVersion}` : ""} (${count} components).`);
}

main();
