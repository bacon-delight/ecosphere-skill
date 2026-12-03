# Ecosphere Skill

Agent skills for the [Ecosphere design system](https://ecosphere.dev) ([`vue-ecosphere`](https://www.npmjs.com/package/vue-ecosphere) on npm), packaged as one plugin for **Claude Code**, **Codex / ChatGPT** and **claude.ai**.

With the plugin installed, an agent building UI in a Vue project:

- uses Ecosphere components instead of hand-rolling them or adding another UI kit;
- writes correct props, slots and `v-model`s from the real API of the release it targets;
- uses design tokens and RemixIcon, and follows the system's rules;
- fixes Ecosphere bugs and accessibility gaps at the source, with a pull request to [vue-ecosphere](https://github.com/bacon-delight/vue-ecosphere) instead of a private workaround.

| Skill | What it does |
| --- | --- |
| `ecosphere` | Rules, setup, a component-for-each-need table and recipes, plus generated references for every component: docs examples, props, events, slots, v-model, markup notes, types, tokens and the design guide. |
| `ecosphere-migrate` | A playbook for moving an app from Ant Design Vue or hand-rolled components onto Ecosphere: inventory, component and icon mapping, theme removal, CSS clean-up and a verification checklist. |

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

**claude.ai and ChatGPT skill upload**

Download `ecosphere-skill.zip` (and `ecosphere-migrate-skill.zip`) from the [latest release](https://github.com/bacon-delight/ecosphere-skill/releases/latest) and upload each one as a skill. `ecosphere-plugin.zip` is the whole plugin, for plugin upload.

## How it stays current

The references are generated from the vue-ecosphere source at each release tag. The generator reads the component metadata (via `vue-component-meta`), the docs pages, the design-source notes and `tokens.json`. Nothing is written by hand.

1. A library release is published to npm.
2. [`sync.yml`](.github/workflows/sync.yml) runs when vue-ecosphere's release workflow sends it a `vue-ecosphere-released` dispatch (or by hand, from **Run workflow**). Nothing runs on a schedule. If the version is newer than the references, it checks out `v<version>`, regenerates the references, and bumps the plugin by the same kind of step (major, minor or patch). It then adds a CHANGELOG entry, commits, tags and publishes a release with the zips.
3. Installed plugins pick up the new version on their next update.

The plugin's version is its own. [`references/library.json`](plugins/ecosphere/skills/ecosphere/references/library.json) records which library release the references match.

## Layout

```
.claude-plugin/marketplace.json      Claude Code marketplace
.agents/plugins/marketplace.json     Codex / ChatGPT marketplace
plugins/ecosphere/
  .claude-plugin/plugin.json         Claude Code plugin manifest
  plugin.json                        Agent Plugins manifest with the OpenAI listing
  assets/logo.png
  skills/ecosphere/                  SKILL.md + generated references/
  skills/ecosphere-migrate/          SKILL.md + references/
scripts/                             generate, verify, package, sync
```

## Development

Node 20.19 or later.

```bash
npm ci
git clone --depth 1 --branch v1.0.1 https://github.com/bacon-delight/vue-ecosphere.git ../vue-ecosphere-src
(cd ../vue-ecosphere-src && npm ci --ignore-scripts)
npm run generate -- --library ../vue-ecosphere-src    # regenerate references/
npm run check -- --library ../vue-ecosphere-src       # fail if references/ is out of date
npm run verify                                        # manifests, versions, limits, links
claude plugin validate . && claude plugin validate plugins/ecosphere
npm run package                                       # dist/*.zip + release notes
```

Edit `SKILL.md` files and `skills/ecosphere-migrate/references/` by hand. Never edit `skills/ecosphere/references/`: change the library or `scripts/generate.mjs` instead.

To release by hand: bump the version in every manifest (`npm run verify` checks they agree), add a CHANGELOG entry, then push a `v<version>` tag. [`release.yml`](.github/workflows/release.yml) packages and publishes it.

## License

MIT. Ecosphere itself is MIT too: https://github.com/bacon-delight/vue-ecosphere.
