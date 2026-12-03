# Meter

Group: Data display · Docs: https://ecosphere.dev/docs/data/meter · Components: `EcoMeter`

One proportion, in the two shapes a dashboard needs: a 6px bar and a 92px ring.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/meter

## EcoMeter

Meter — one proportion, as a 6px bar (one column of many: a table cell, beside a label, down a list) or a 92px ring (a single figure leading a card). Always paired with its figure. `state` colours the fill by state, not by value: use it only where high and low genuinely mean good and bad. The bar or ring is a `role="meter"` (0–100) for assistive tech; a ring is named by its `label`, and a bar needs an `aria-label` (or `aria-labelledby`) saying what it measures.

**Vue** · `import { EcoMeter } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `number` | — | Proportion, 0–100. |
| `form` | `MeterForm` | `"bar"` | Bar for one column of many; ring for a single figure leading a card. |
| `state` | `MeterState` | — | Colours the fill by state. Only where high and low genuinely mean good and bad. |
| `label` | `string` | — | Ring caption below the figure ("Attendance"); it also names the meter. |
| `showValue` | `boolean` | `true` | Show the figure beside a bar. Off only when the figure is printed elsewhere in the row. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoMeter } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `number` | — | Proportion, 0–100. |
| `form` | `MeterForm` | `"bar"` | Bar for one column of many; ring for a single figure leading a card. |
| `state` | `MeterState` | — | Colours the fill by state. Only where high and low genuinely mean good and bad. |
| `label` | `string` | — | Ring caption below the figure ("Attendance"); it also names the meter. |
| `showValue` | `boolean` | `true` | Show the figure beside a bar. Off only when the figure is printed elsewhere in the row. |
| `children` | `ReactNode` | — | Replaces the figure. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
