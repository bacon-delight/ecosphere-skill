# Diverging bar chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/diverging-bar-chart · Components: `EcoDivergingBarChart`

Two opposed amounts per period, growing up and down from one strong zero line on one shared scale.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/diverging-bar-chart

## EcoDivergingBarChart

DivergingBarChart — two opposed amounts per period, growing up and down from one strong zero line: over above it in `s1`, under below it in `s6`. One shared "nice" scale, signed ticks, bars 60% of the band (at most 26 units) that stop 1px short of zero, a 3px stub for a tiny amount, and a two-line month / year axis thinned from the latest. Never red and green: the sides are named in words in the legend, the ticks, the tooltip and every hit label.

**Vue** · `import { EcoDivergingBarChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `DivergingDatum[]` | — | Per period: label, both amounts as positive numbers, the year and a long title. |
| `overLabel` | `string` | `"Over budget"` | Words for the side above the line. |
| `underLabel` | `string` | `"Under budget"` | Words for the side below the line. |
| `valueFormat` | `ChartFormat` | — | Full figures for the tooltip and hit labels ("$15,800"). |
| `tickFormat` | `ChartFormat` | — | Tick figures without a sign ("$10k"); the chart adds "+" / "−". |
| `height` | `number` | — |  |
| `width` | `number` | — |  |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"Nothing to compare yet"` |  |
| `emptyText` | `string` | `"Bars appear once a period has both amounts recorded."` |  |
| `tooltip` | `((index: number) => ChartTooltipData)` | — |  |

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

**React** · `import { EcoDivergingBarChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `DivergingDatum[]` | — | Per period: label, both amounts as positive numbers, the year and a long title. |
| `overLabel` | `string` | `"Over budget"` | Words for the side above the line. |
| `underLabel` | `string` | `"Under budget"` | Words for the side below the line. |
| `valueFormat` | `ChartFormat` | — | Full figures for the tooltip and hit labels ("$15,800"). |
| `tickFormat` | `ChartFormat` | — | Tick figures without a sign ("$10k"); the chart adds "+" / "−". |
| `height` | `number` | `240 / measured` | viewBox size; labels thin from the measured width, counted back from the latest. |
| `width` | `number` | `240 / measured` | viewBox size; labels thin from the measured width, counted back from the latest. |
| `title` | `string` | — | Head, closing chart__sub and the svg label. Slot actions holds the Chart \| Table toggle. |
| `subtitle` | `string` | — | Head, closing chart__sub and the svg label. Slot actions holds the Chart \| Table toggle. |
| `caption` | `string` | — | Head, closing chart__sub and the svg label. Slot actions holds the Chart \| Table toggle. |
| `ariaLabel` | `string` | — | Head, closing chart__sub and the svg label. Slot actions holds the Chart \| Table toggle. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"Nothing to compare yet"` | chart__empty when there is no data. |
| `emptyText` | `string` | `"Bars appear once a period has both amounts recorded."` | chart__empty when there is no data. |
| `tooltip` | `(index: number) => ChartTooltipData` | — |  |
| `onActiveChange` | `(index: number \| null) => void` | — | The period under the pointer or focus, or `null` when none. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
