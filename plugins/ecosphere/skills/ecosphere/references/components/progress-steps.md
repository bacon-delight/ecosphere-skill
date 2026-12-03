# Progress steps

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/progress-steps · Components: `EcoProgressSteps`

The ordered steps of a long-running job, each with a state marker and badge; only the current step carries live counts. Replaces Stepper.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/navigation/progress-steps

## EcoProgressSteps

ProgressSteps — the ordered steps of a long-running job, each with a state marker and badge; only the current step carries its description and live counts. `horizontal` lays the list out as a compact numbered row for a multi-step form. It does not poll or infer anything: derive each state from what the job recorded, and never show a percentage it did not measure. Replaces the old Stepper. In the horizontal row, a complete step with `href` or `to` links back to its page, and so does an upcoming step marked `reachable`; `to` routes through vue-router's RouterLink when the app has it installed.

**Vue** · `import { EcoProgressSteps } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` (required) | `EcoStep[]` | — | { title, state?, description?, count?, done?, total?, details?, badge?, href?, to?, reachable? }. Only the current step shows description, count, bar and details. |
| `current` | `number` | `-1` | Index of the current step. Omit (or -1) when nothing has started: every step is upcoming. |
| `label` | `string` | — | Accessible name of the list ("Catalogue import progress"). |
| `horizontal` | `boolean` | `false` | Horizontal numbered row for a form (`steps--h`, wrapped in `nav`). |
| `note` | `string` | — | Explanation above the list (`steps__note`) when the markers cannot say it. |
| `noteIcon` | `string` | `"information-line"` |  |
| `foot` | `string` | — | Footnote under the list (`steps__foot`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `note` | — |  |
| `foot` | — |  |

**React** · `import { EcoProgressSteps } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` (required) | `EcoStep[]` | — | { title, state?, description?, count?, done?, total?, details?, badge?, href?, to?, reachable? }. Only the current step shows description, count, bar and details. |
| `current` | `number` | `-1` | Index of the current step. Omit (or -1) when nothing has started: every step is upcoming. |
| `label` | `string` | — | Accessible name of the list ("Catalogue import progress"). |
| `horizontal` | `boolean` | `false` | Horizontal numbered row for a form (`steps--h`, wrapped in `nav`). |
| `note` | `ReactNode` | `— / "information-line"` | Explanation above the list (`steps__note`) when the markers cannot say it: text or a node. |
| `noteIcon` | `string` | `"information-line"` | Explanation above the list when the markers cannot say it (#note slot). |
| `foot` | `ReactNode` | — | Footnote under the list (`steps__foot`): text or a node. |
| `as` | `ElementType` | — | Horizontal only: the link component for steps with a `to` (react-router's `Link`); such a step renders it with its `to`. Without `as`, a string `to` becomes the anchor's `href`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
