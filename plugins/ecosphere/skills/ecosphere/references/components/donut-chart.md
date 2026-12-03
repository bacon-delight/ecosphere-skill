# Donut chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/donut-chart · Components: `EcoDonutChart`

A pie with its middle given back: the same part-to-whole reading, plus room for the total the slices add up to.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/donut-chart

## EcoDonutChart

DonutChart — a pie with its middle given back: the same part-to-whole reading plus the total the slices add up to (or the one ratio the ring is about) in `donut__n`, with its label in `donut__l`. Six slices at most, never for comparing close values, always a legend with numbers. For a single ratio against a limit, pass two slices and give the remainder `slot: "rest"`.

**Vue** · `import { EcoDonutChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `ChartSlice[]` | — | Label, value and optional slot per slice (six at most). |
| `total` | `string \| number` | `the sum` | The figure in the hole. Default: the sum of the slices. |
| `centerLabel` | `string` | — | The small caps line under it: "Requests", "of 500". |
| `size` | `number` | `220` | viewBox size. |
| `sort` | `boolean` | `true` | Largest first, clockwise from twelve o'clock. |
| `legendValue` | `"value" \| "percent"` | `"percent"` | The number beside each legend label. |
| `valueFormat` | `ChartFormat` | — | Formats values and the default total. |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` |  |
| `emptyText` | `string` | `"The ring appears once there is something to split."` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `head` | — |  |
| `actions` | — |  |
| `footer` | — |  |

**React** · `import { EcoDonutChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `ChartSlice[]` | — | Label, value and optional slot per slice (six at most). |
| `total` | `string \| number` | `the sum` | The figure in the hole. Default: the sum of the slices. |
| `centerLabel` | `string` | — | The small caps line under it: "Requests", "of 500". |
| `size` | `number` | `220` | viewBox size. |
| `sort` | `boolean` | `true` | Largest first, clockwise from twelve o'clock. |
| `legendValue` | `"percent" \| "value"` | `"percent"` | The number beside each legend label. |
| `valueFormat` | `ChartFormat` | — | Formats values and the default total. |
| `title` | `string` | — | Head and the svg label. |
| `subtitle` | `string` | — | Head and the svg label. |
| `caption` | `string` | — | Head and the svg label. |
| `ariaLabel` | `string` | — | Head and the svg label. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` | chart__empty when nothing has a value. |
| `emptyText` | `string` | `"The ring appears once there is something to split."` | chart__empty when nothing has a value. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
