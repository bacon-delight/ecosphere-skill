# Privacy policy

Last updated: 8 December 2026

This policy covers the Ecosphere plugin and its skills (`ecosphere`, `ecosphere-migrate`), published from https://github.com/bacon-delight/ecosphere-skill.

## What the plugin collects

Nothing. The plugin is a set of instructions and reference documents that your AI agent (Claude, Codex, ChatGPT or another host) reads. It has no server, no MCP connector, no hooks, no scripts, no analytics and no telemetry. The maintainers receive no data from your use of it.

## What your agent may do with it

The skills tell the agent how to use the open-source `vue-ecosphere` and `react-ecosphere` packages. Following them, the agent may, with the permissions you have given it in your host:

- install or query those packages from the npm registry (`npm install`, `npm ls`, `npm view`);
- run your project's own build and test scripts;
- look up components, tokens and setup through the Ecosphere MCP server, but only if you have connected that server to your agent yourself. The plugin does not add or configure it. The server is a separate project with [its own privacy policy](https://github.com/bacon-delight/ecosphere-mcp/blob/main/PRIVACY.md).

If the agent finds a bug or accessibility gap in Ecosphere, the skills tell it to tell you and to suggest that you raise an issue. They do not tell it to open issues or pull requests for you.

Those actions are carried out by your host and the services involved (npm, and the MCP server if you connected it), under their own privacy policies. The data your host processes is governed by its provider's policy (for example Anthropic's or OpenAI's).

## Children

The plugin is a developer tool and is not directed at children.

## Changes and contact

Changes to this policy are published in this repository, with their history in git. Questions: https://github.com/bacon-delight/ecosphere-skill/issues
