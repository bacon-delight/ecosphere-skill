# Ecosphere plugin

Agent skills for the [Ecosphere design system](https://ecosphere.dev): the [`vue-ecosphere`](https://www.npmjs.com/package/vue-ecosphere) (Vue 3) and [`react-ecosphere`](https://www.npmjs.com/package/react-ecosphere) (React 18.2+ and 19) component libraries on npm.

With the plugin installed, an agent building UI in a Vue or React project uses Ecosphere components instead of hand-rolling them or adding another UI kit. It writes correct props, slots, models and React props from the real API of the release it targets, uses the design tokens and RemixIcon, and follows the system's rules.

## Install

Claude Code:

```
/plugin install ecosphere --marketplace bacon-delight/ecosphere-skill
```

On older Claude Code versions, run `/plugin marketplace add bacon-delight/ecosphere-skill`, then `/plugin install ecosphere@ecosphere`.

Codex and the ChatGPT desktop app: `codex plugin marketplace add bacon-delight/ecosphere-skill`, then install **Ecosphere** from the Plugins directory.

Gemini CLI: `gemini extensions install https://github.com/bacon-delight/ecosphere-skill --auto-update`.

Other agents: `npx skills add bacon-delight/ecosphere-skill`.

Cursor, VS Code and other MCP agents: load it from [Agensi](https://www.agensi.io/skills/ecosphere-build-vue-react-ui-with-a-design-system).

## Skills

- **`ecosphere`**: rules, setup, a component-for-each-need table and recipes, plus generated references for every component: the Vue API (props, events, slots, `v-model`), the React props and a link to each component's docs page (live examples and markup), types, design tokens and the design guide.
- **`ecosphere-migrate`**: a playbook for moving a Vue or React app from Ant Design, MUI, another kit or hand-rolled components onto Ecosphere: inventory, component and icon mapping, theme removal, CSS clean-up and a verification checklist.

## What it runs, sends and fetches

The plugin is instructions and reference text only. It has no MCP server, hooks, scripts, binaries or network calls of its own, and it collects no data.

The skills suggest commands the agent may run with your normal permissions in your own project: `npm install vue-ecosphere` or `react-ecosphere`, `npm ls` and `npm view` to check versions, and the project's own build and test scripts. When the agent finds a bug or accessibility gap in Ecosphere itself, the skill tells it to ask you before it forks the library or opens a pull request or issue on GitHub with `gh`, and to leave your private code and names out of anything it posts.

## Support and policies

- Issues and questions: https://github.com/bacon-delight/ecosphere-skill/issues
- Privacy policy: [PRIVACY.md](https://github.com/bacon-delight/ecosphere-skill/blob/main/PRIVACY.md)
- Terms: [TERMS.md](https://github.com/bacon-delight/ecosphere-skill/blob/main/TERMS.md)
- License: MIT ([LICENSE](LICENSE))
