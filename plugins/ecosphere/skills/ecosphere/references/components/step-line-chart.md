# Step line chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/step-line-chart · Components: `EcoStepLineChart`

A value that holds until it changes — a price, a rate, a tier — drawn step-after with a hollow marker and its value at each change.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/step-line-chart

## EcoStepLineChart

StepLineChart — a value that holds until it changes (a price, a rate, a tier), drawn step-after: flat while it applies, a vertical where it changed, a hollow marker with its value at each change. Placed by effective date when every point has a `date` (x proportional to time), otherwise evenly by version. The y axis does not start at zero; it is padded by 40% of the range, never less than 8% of the highest value. Labels thin to the width; every value stays in the tooltip.

**Vue** · `import { EcoStepLineChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `points` (required) | `StepPoint[]` | — | Each an effective date (or a version) and the value from then on. |
| `unit` | `string` | — | Unit after the value: "per unit". |
| `axisLabel` | `string` | — | Axis unit at the top left: "USD per unit". |
| `xTitle` | `string` | `"Effective date" / "Version"` | Axis title at the bottom left. Default: "Effective date" or "Version". |
| `valueFormat` | `ChartFormat` | — | Value labels, ticks, tooltip and hit labels. |
| `height` | `number` | — |  |
| `width` | `number` | — |  |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `emptyTitle` | `string` | `"No changes yet"` |  |
| `emptyText` | `string` | `"The line starts once the first price takes effect."` |  |
| `tooltip` | `((index: number) => ChartTooltipData)` | — | Override the card for a point. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `active-change` | `index: number \| null` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `head` | — |  |
| `actions` | — |  |
| `footer` | — |  |

**React** · `import { EcoStepLineChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `points` (required) | `StepPoint[]` | — | Each an effective date (or a version) and the value from then on. |
| `unit` | `string` | — | Unit after the value: "per unit". |
| `axisLabel` | `string` | — | Axis unit at the top left: "USD per unit". |
| `xTitle` | `string` | `"Effective date" / "Version"` | Axis title at the bottom left. Default: "Effective date" or "Version". |
| `valueFormat` | `ChartFormat` | — | Value labels, ticks, tooltip and hit labels. |
| `height` | `number` | `228 / measured` | viewBox size. Labels thin to the measured width. |
| `width` | `number` | `228 / measured` | viewBox size. Labels thin to the measured width. |
| `title` | `string` | — | Head, closing chart__sub and the svg label. |
| `subtitle` | `string` | — | Head, closing chart__sub and the svg label. |
| `caption` | `string` | — | Head, closing chart__sub and the svg label. |
| `ariaLabel` | `string` | — | Head, closing chart__sub and the svg label. |
| `emptyTitle` | `string` | `"No changes yet"` | chart__empty when there are no points. |
| `emptyText` | `string` | `"The line starts once the first price takes effect."` | chart__empty when there are no points. |
| `tooltip` | `(index: number) => ChartTooltipData` | — | Override the card for a point. |
| `onActiveChange` | `(index: number \| null) => void` | — | The change under the pointer or focus, or `null` when none. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
