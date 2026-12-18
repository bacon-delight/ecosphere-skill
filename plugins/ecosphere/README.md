# Ecosphere plugin

Agent skills for the [Ecosphere design system](https://ecosphere.dev): the [`vue-ecosphere`](https://www.npmjs.com/package/vue-ecosphere) (Vue 3) and [`react-ecosphere`](https://www.npmjs.com/package/react-ecosphere) (React 18.2+ and 19) component libraries on npm.

With the plugin installed, an agent designing or building UI works from Ecosphere's principles: a page is understood in five seconds, nothing is on screen that has not earned its place, keyboard use and contrast are mandates (WCAG 2.2 AA), and every screen is responsive without being asked. It uses Ecosphere components instead of hand-rolling them or adding another UI kit, writes correct props, slots, models and React props from the real API of the release it targets, and uses the design tokens and RemixIcon.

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

- **`ecosphere`**: for any UI or UX work, in any project. The design principles and their rules (they apply on another UI kit too), how to work through a screen before any code, guides for setup, a component-for-each-need table and recipes, plus generated references for every component: the Vue API (props, events, slots, `v-model`), the React props and a link to each component's docs page (live examples and markup), types, design tokens and the design guide.
- **`ecosphere-migrate`**: a playbook for moving a Vue or React app from Ant Design, MUI, another kit or hand-rolled components onto Ecosphere: inventory, component and icon mapping, theme removal, CSS clean-up and a verification checklist.

## What it runs, sends and fetches

The plugin is instructions and reference text, plus one declared MCP server. It has no hooks, scripts or binaries, and it collects no data.

**MCP server.** The plugin declares the Ecosphere MCP server at `https://mcp.ecosphere.dev/mcp` (in `.mcp.json`). It is a hosted, read-only server with no sign-in: it serves the same component API, tokens and rules as the bundled references, from the latest release. Its tools:

| Tool | What it returns |
| --- | --- |
| `list_components` | Every component, with a one-line summary |
| `search_components` | Components that fit a need, ranked |
| `get_component` | One component's props, events, slots, models and examples |
| `get_tokens` | Design tokens: colour, type, space, radius, shadow, motion |
| `get_design_rules` | The design rules, and worked recipes |
| `get_types` | The library's public TypeScript types |
| `get_setup` | Install, theming, plain HTML and Vue-to-React notes |
| `get_migration_mapping` | Mappings from Ant Design, MUI and other kits |

None of them writes anything. If the server is not connected, the skills use the bundled files instead.

The skills suggest commands the agent may run with your normal permissions in your own project: `npm install vue-ecosphere` or `react-ecosphere`, `npm ls` and `npm view` to check versions, and the project's own build and test scripts. When the agent finds a bug or accessibility gap in Ecosphere itself, the skill tells it to tell you and to suggest that you raise an issue; it does not tell the agent to open issues or pull requests.

## Support and policies

- Issues and questions: https://github.com/bacon-delight/ecosphere-skill/issues
- Privacy policy: [PRIVACY.md](https://github.com/bacon-delight/ecosphere-skill/blob/main/PRIVACY.md)
- Terms: [TERMS.md](https://github.com/bacon-delight/ecosphere-skill/blob/main/TERMS.md)
- License: MIT ([LICENSE](LICENSE))
