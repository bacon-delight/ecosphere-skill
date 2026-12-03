# Changelog

The plugin version follows vue-ecosphere: each library release produces a plugin release with the same kind of bump (major, minor or patch).

## Unreleased

- Both skills now tell the agent to fix an Ecosphere bug, broken behaviour or accessibility gap upstream: fork `bacon-delight/vue-ecosphere`, fix it with a test (and a docs demo when the change is visible), run the library's checks and open a pull request. If a PR can't be opened, the agent opens an issue or hands over the patch. Meanwhile the app keeps a minimal workaround that links the PR. Generic gaps go upstream the same way.
- Shell commands (`npm`, `npx`, `git`, `claude`, `codex` …) in generated examples are fenced as `bash`, and agent slash commands as `text`.
- The sync folds this `Unreleased` section into the next release's entry.

## 1.0.0

First release, matching vue-ecosphere 1.0.1.

- `ecosphere` skill: rules, setup, a component-for-each-need table and recipes, with generated references for all 92 components (examples, props, events, slots, v-model, markup notes), every type, the composables, the tokens and the design guide.
- `ecosphere-migrate` skill: inventory greps, the Ant Design Vue → Ecosphere mapping, icon mapping, CSS clean-up and a verification checklist.
- One repo is both a Claude Code plugin marketplace and a Codex / ChatGPT plugin marketplace. Each release attaches zips for claude.ai and ChatGPT skill upload.
- A daily sync regenerates the references from each new vue-ecosphere release and publishes a new plugin version.
