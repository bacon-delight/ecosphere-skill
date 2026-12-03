# Findings

Group: Data display · Docs: https://ecosphere.dev/docs/data/findings · Components: `EcoFindings`

A short list of observations beside a chart or a summary figure: a toned icon, one plain statement and an optional link to the rows behind it.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/findings

## EcoFindings

Findings — a short list of observations set beside a chart or a summary figure: a toned icon, one plain statement and an optional link to the rows behind it. Each tone has its own icon shape and `sr` word, so it never rests on colour alone. Order problems first; keep it to five or fewer. `compact` drops the discs for use inside a card or under a KPI figure.

**Vue** · `import { EcoFindings } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoFinding[]` | — | { tone?, text, link? }. Wrap the figure that matters in **…** to set it in bold. Problems first; five or fewer. |
| `label` | `string` | `undefined` | Accessible name of the list. Default "Findings", unless a visible heading names it through an `aria-labelledby` you pass. |
| `compact` | `boolean` | `false` | Bare 16px icons and 13px statements, inside a card or under a KPI figure. |

**React** · `import { EcoFindings } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoFinding[]` | — | { tone?, text, link? }. Wrap the figure that matters in **…** to set it in bold. Problems first; five or fewer. |
| `label` | `string` | `undefined` | Accessible name of the list. Default "Findings", unless a passed `aria-labelledby` names it. |
| `compact` | `boolean` | `false` | Bare 16px icons and 13px statements, inside a card or under a KPI figure. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
