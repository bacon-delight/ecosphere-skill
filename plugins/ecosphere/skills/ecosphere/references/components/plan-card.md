# Plan card

Group: Layout · Docs: https://ecosphere.dev/docs/layout/plan-card · Components: `EcoPlanCard`

The price card: eyebrow, promise, price, what is included, and one action.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/plan-card

## EcoPlanCard

PlanCard — a price card: eyebrow (what it is filed under), a promise as the title (what is being bought), the price with its period, what is included, and one action. `picked` marks the recommended plan with the selection ring and makes its button the one primary in the set — exactly one of each. Lead every list after the first with "Everything in <previous>". Lay several out in a `cg cg--3` grid; `plan__f` keeps the buttons on one baseline.

**Vue** · `import { EcoPlanCard } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Tier name ("Foundation"). |
| `title` (required) | `string` | — | The promise ("Practice that marks itself"). |
| `price` (required) | `string` | — | Price figure ("₹499"). |
| `period` | `string` | — | Period beside the price ("/ month"). |
| `features` | `string[]` | `[]` | What is included. The `features` slot overrides the list items. |
| `actionLabel` | `string` | `"Choose this plan"` | Button label. The `action` slot overrides the button. |
| `picked` | `boolean` | `false` | The recommended plan (`plan--pick`, primary button). |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `choose` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `features` | — |  |
| `action` | — |  |

**React** · `import { EcoPlanCard } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Tier name ("Foundation"). |
| `title` (required) | `string` | — | The promise ("Practice that marks itself"). |
| `price` (required) | `string` | — | Price figure ("₹499"). |
| `period` | `string` | — | Period beside the price ("/ month"). |
| `features` | `string[] \| ReactNode` | `[]` | What is included. An array of strings renders one checked `li` per entry; any other node (your own `<li>` elements) replaces the list items. |
| `actionLabel` | `string` | `"Choose this plan"` | Button label. The `action` node overrides the button. |
| `picked` | `boolean` | `false` | The recommended plan (`plan--pick`, primary button). |
| `action` | `ReactNode` | — | Replaces the button (inside `plan__f`). |
| `onChoose` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The plan's button was pressed. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
