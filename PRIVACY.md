# Privacy policy

Last updated: 4 December 2026

This policy covers the Ecosphere plugin and its skills (`ecosphere`, `ecosphere-migrate`), published from https://github.com/bacon-delight/ecosphere-skill.

## What the plugin collects

Nothing. The plugin is a set of instructions and reference documents that your AI agent (Claude, Codex, ChatGPT or another host) reads. It has no server, no MCP connector, no hooks, no scripts, no analytics and no telemetry. The maintainers receive no data from your use of it.

## What your agent may do with it

The skills tell the agent how to use the open-source `vue-ecosphere` and `react-ecosphere` packages. Following them, the agent may, with the permissions you have given it in your host:

- install or query those packages from the npm registry (`npm install`, `npm ls`, `npm view`);
- run your project's own build and test scripts;
- if it finds a bug or accessibility gap in Ecosphere, and only after asking you, fork the library on GitHub and open a pull request or issue with the GitHub CLI under your account. The skill tells the agent not to include your private code, names or data in anything it posts.

Those actions are carried out by your host and the services involved (npm, GitHub), under their own privacy policies. The data your host processes is governed by its provider's policy (for example Anthropic's or OpenAI's).

## Children

The plugin is a developer tool and is not directed at children.

## Changes and contact

Changes to this policy are published in this repository, with their history in git. Questions: https://github.com/bacon-delight/ecosphere-skill/issues
