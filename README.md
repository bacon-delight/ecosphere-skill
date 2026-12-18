# Ecosphere Skill

Agent skills for the [Ecosphere design system](https://ecosphere.dev) ([`vue-ecosphere`](https://www.npmjs.com/package/vue-ecosphere) and [`react-ecosphere`](https://www.npmjs.com/package/react-ecosphere) on npm), packaged as one plugin for **Claude Code**, **Codex / ChatGPT** and **claude.ai**.

With the plugin installed, an agent doing any UI or UX work (an idea, a UX flow, a prototype, a review, a new screen, a feature or a migrated component), in any project:

- works from Ecosphere's principles and their numbered rules: a page is understood in five seconds, nothing is on screen that has not earned its place, keyboard use and contrast are mandates (WCAG 2.2 AA), and every screen is responsive without being asked;
- builds with Ecosphere components, design tokens and RemixIcon where the project uses Ecosphere or has no UI yet, instead of hand-rolling them or adding another UI kit;
- keeps a project that is built on another UI kit on that kit, and applies the same principles and rules through its components and tokens;
- works out the framework only when it writes code, suggests Vue for a new project, and writes correct props, slots, models and React props from the real API of the release it targets;
- looks details up through the Ecosphere MCP server, which the plugin declares (hosted at `https://mcp.ecosphere.dev/mcp`, read-only), and in the bundled references when it is not connected;
- tells you when it finds a bug or accessibility gap in Ecosphere, so you can raise an issue on [vue-ecosphere](https://github.com/bacon-delight/vue-ecosphere) or [react-ecosphere](https://github.com/bacon-delight/react-ecosphere).

| Skill | What it does |
| --- | --- |
| `ecosphere` | The design principles and their rules, and how to work through a screen before any code. Hand-written guides hold setup, a component-for-each-need table and recipes. Generated references cover every component: the Vue API (props, events, slots, v-model), the React props and a link to each docs page (live examples and markup), types, tokens and the design guide. |
| `ecosphere-migrate` | A playbook for moving a Vue or React app from Ant Design, MUI, another kit or hand-rolled components onto Ecosphere: inventory, component and icon mapping, theme removal, CSS clean-up and a verification checklist. |

## Install

**Claude Code**

```
/plugin marketplace add bacon-delight/ecosphere-skill
/plugin install ecosphere@ecosphere
```

Updates arrive with `/plugin marketplace update ecosphere` (or automatically, if you turn on auto-update for the marketplace).

**Codex CLI and the ChatGPT desktop app**

```bash
codex plugin marketplace add bacon-delight/ecosphere-skill
```

Then open the Plugins directory, choose the **Ecosphere** marketplace and install **Ecosphere**. Workspace admins can also import the plugin from GitHub in the ChatGPT admin settings.

**Gemini CLI**

```bash
gemini extensions install https://github.com/bacon-delight/ecosphere-skill --auto-update
```

It installs from the latest GitHub release and, with `--auto-update`, follows new ones. The extension is also listed in the [Gemini CLI extensions gallery](https://geminicli.com/extensions/browse/).

**Other agents, with the skills CLI**

```bash
npx skills add bacon-delight/ecosphere-skill
```

**Cursor, VS Code and other MCP agents**

The skill is listed on [Agensi](https://www.agensi.io/skills/ecosphere-build-vue-react-ui-with-a-design-system), a marketplace of agent skills. Add Agensi's MCP server to your agent, sign in and ask for the Ecosphere skill; it loads on demand. See [Agensi's setup guide](https://www.agensi.io/docs/mcp-setup).

**claude.ai and ChatGPT skill upload**

Download `ecosphere-skill.zip` (and `ecosphere-migrate-skill.zip`) from the [latest release](https://github.com/bacon-delight/ecosphere-skill/releases/latest) and upload each one as a skill. `ecosphere-plugin.zip` is the whole plugin, for plugin upload.

## How it stays current

The references are generated from both libraries at their release tags. From vue-ecosphere, the generator reads the component metadata (via `vue-component-meta`), the docs pages with their Vue and React samples, the design-source notes and `tokens.json`. From react-ecosphere, it reads the React props, refs and hooks from the built type declarations. Nothing is written by hand.

1. A library release is published to npm.
2. [`sync.yml`](.github/workflows/sync.yml) runs when a library's release workflow sends it a `vue-ecosphere-released` or `react-ecosphere-released` dispatch (or by hand, from **Run workflow**). Nothing runs on a schedule. If either version is newer than the references, it checks out both libraries at their tags, regenerates the references, and bumps the plugin by the larger step either library took (major, minor or patch). It then adds a CHANGELOG entry, commits, tags and publishes a release with the zips. react-ecosphere follows vue-ecosphere's major and minor version, so while a new vue-ecosphere minor has no matching react-ecosphere release, the sync waits for it.
3. Everything that reads this repository picks up the release without a manual step: Claude Code and Codex marketplaces on their next update, the Claude plugin directory (it follows `main`, re-scans each commit and publishes versions that pass), Gemini CLI from the release's `darwin.`, `linux.` and `win32.ecosphere.zip` assets, and the skills CLI from `skills.sh.json`.
4. `npm run verify` fails a release that would break a directory's limits (500 KiB of text, 256 KiB per file, fewer than 512 files), so the sync never publishes a version the Claude directory would refuse.

The plugin's version is its own. [`references/library.json`](plugins/ecosphere/skills/ecosphere/references/library.json) records which library releases the references match.

## Layout

```
.claude-plugin/marketplace.json      Claude Code marketplace
.agents/plugins/marketplace.json     Codex / ChatGPT marketplace
plugins/ecosphere/
  .claude-plugin/plugin.json         Claude Code plugin manifest
  plugin.json                        Agent Plugins manifest with the OpenAI listing
  assets/logo.png
  skills/ecosphere/                  SKILL.md + hand-written guides/ + generated references/
  skills/ecosphere-migrate/          SKILL.md + references/
gemini-extension.json                Gemini CLI extension manifest (the release zips carry it with skills/)
skills.sh.json                       where the skills CLI finds the skills
scripts/                             generate, verify, package, sync
```

## Development

Node 20.19 or later.

```bash
npm ci
git clone --depth 1 --branch v1.1.0 https://github.com/bacon-delight/vue-ecosphere.git ../vue-ecosphere-src
(cd ../vue-ecosphere-src && npm ci --ignore-scripts)
git clone --depth 1 --branch v1.1.0 https://github.com/bacon-delight/react-ecosphere.git ../react-ecosphere-src
(cd ../react-ecosphere-src && npm ci --ignore-scripts && npm run build:lib)
npm run generate -- --library ../vue-ecosphere-src --react ../react-ecosphere-src   # regenerate references/
npm run check -- --library ../vue-ecosphere-src --react ../react-ecosphere-src      # fail if out of date
npm run verify                                        # manifests, versions, limits, links
claude plugin validate . && claude plugin validate plugins/ecosphere
npm run package                                       # dist/*.zip + release notes
```

Edit `SKILL.md` files, `skills/ecosphere/guides/` and `skills/ecosphere-migrate/references/` by hand. Never edit `skills/ecosphere/references/`: change the library or `scripts/generate.mjs` instead. The Ecosphere MCP server builds its data from each release of this skill and reads `SKILL.md` ("Principles and rules", "Gaps and defects", "Before you ship") and the three guides by their headings, so rename a heading there only together with [ecosphere-mcp](https://github.com/bacon-delight/ecosphere-mcp)'s `scripts/build-data.mjs`.

To release by hand: bump the version in every manifest (`npm run verify` checks they agree), add a CHANGELOG entry, then push a `v<version>` tag. [`release.yml`](.github/workflows/release.yml) packages and publishes it.

## Support, privacy and terms

Questions and problems: [issues](https://github.com/bacon-delight/ecosphere-skill/issues). The plugin collects no data: see [PRIVACY.md](PRIVACY.md) and [TERMS.md](TERMS.md).

## License

MIT. Ecosphere itself is MIT too: https://github.com/bacon-delight/vue-ecosphere and https://github.com/bacon-delight/react-ecosphere.
