# Page header

Group: Layout · Docs: https://ecosphere.dev/docs/layout/page-header · Components: `EcoPageHeader`

Eyebrow, title, one sentence of what the screen governs, and the actions on the same baseline.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/page-header

## EcoPageHeader

PageHeader — eyebrow, title, one sentence of what the screen governs, and the actions on the same baseline. Use the description to say what depends on this screen; leave it off when the title is self-evident. Keep one primary button in `#actions`; a scope control (CycleSelect) goes ahead of the buttons. Actions wrap rather than compress.

**Vue** · `import { EcoPageHeader } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Display face at 25px (ptitle). #title slot overrides it. |
| `eyebrow` | `string` | — | Small caps label above the title. |
| `description` | `string` | — | One sentence, capped at 64ch (`psub`). |
| `as` | `"h2" \| "h3" \| "h1"` | `"h2"` | Heading level of the title. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `eyebrow` | — |  |
| `title` | — |  |
| `description` | — |  |
| `actions` | — |  |

**React** · `import { EcoPageHeader } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | The title (`ptitle`): text or a node. |
| `eyebrow` | `ReactNode` | — | Small caps label above the title: text or a node. |
| `description` | `ReactNode` | — | One sentence, capped at 64ch (`psub`): text or a node. |
| `as` | `"h1" \| "h2" \| "h3"` | `"h2"` | Heading level of the title. |
| `actions` | `ReactNode` | — | One primary and the rest secondary or tertiary (`pacts`); they wrap rather than compress. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
