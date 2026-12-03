# Bar chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/bar-chart · Components: `EcoBarChart`

Magnitude compared across periods or categories: flat columns from zero, a small radius at the data end only, a light baseline.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/bar-chart

## EcoBarChart

BarChart — magnitude compared across periods or categories: flat columns or bars from zero, 60% of the band (at most 64 units), a 3px radius on the data end only, a strong baseline. Forms: `columns` (values on the caps, no axis), `ghost` (against last period, with a scale), `stacked` (parts of a whole; with a y-axis past eight periods), `horizontal` (long names) and `emphasis` (one bar in accent, the rest `s-rest`, optionally against a `target`). Label the caps or keep the axis, never both. Hover or focus a band for its ChartTooltip.

**Vue** · `import { EcoBarChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` (required) | `string[]` | — | Period or category labels on the axis ("Mar", "Site reliability"). |
| `data` | `(number \| null)[]` | `[]` | One series: a value per label. |
| `series` | `ChartSeries[]` | — | Stacked series, bottom segment first (largest at the bottom). |
| `form` | `BarChartForm` | `"columns"` | Defaults to `stacked` when `series` is given, else `columns`. |
| `ghost` | `(number \| null)[]` | — | Last period's values for the `ghost` form. |
| `name` | `string` | `"This year"` | Legend name of this period (`ghost` form). |
| `ghostName` | `string` | `"Last year"` | Legend name of the ghost line. |
| `current` | `string \| number` | `latest` | Highlighted label (index or label text): `xl on`, and the emphasised bar. Defaults to the latest. |
| `target` | `number` | — | A target hairline with its label. |
| `targetLabel` | `string` | — |  |
| `titles` | `string[]` | — | Long period names for the tooltip and the hit labels ("October 2026"). Default: `labels`. |
| `unit` | `string` | — | Unit after the figure: "requests closed", "open". |
| `valueFormat` | `ChartFormat` | — | Formats every figure in the tooltip and the hit labels. |
| `capFormat` | `ChartFormat` | — | Formats cap labels and legend values (e.g. "$74.9k"). Default: `valueFormat`. |
| `tickFormat` | `ChartFormat` | — | Formats y ticks. Default: `capFormat`. |
| `axis` | `boolean` | `undefined` | Show a y-axis with dashed gridlines. Default: on for `ghost`, and for `stacked` past 8 periods. |
| `height` | `number` | — | viewBox height (px at the measured width). Default 234; horizontal grows with the rows. |
| `width` | `number` | — | Fix the viewBox width instead of measuring the frame. |
| `nameWidth` | `number` | `132` | Space for the names in the horizontal form. |
| `total` | `number` | — | Denominator for the share in the horizontal form. Default: the sum of `data`. |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — | Label of the svg group. Each band's hit area has its own complete label. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` |  |
| `emptyText` | `string` | `"Bars appear once the first period has a value."` |  |
| `tooltip` | `((index: number) => ChartTooltipData)` | — | Override the tooltip card for a band. |
| `pointLabel` | `((index: number) => string)` | — | Override the hit area's label for a band. |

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

**React** · `import { EcoBarChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` (required) | `string[]` | — | Period or category labels on the axis ("Mar", "Site reliability"). |
| `data` | `(number \| null)[]` | `[]` | One series: a value per label. |
| `series` | `ChartSeries[]` | — | Stacked series, bottom segment first (largest at the bottom). |
| `form` | `BarChartForm` | `"columns"` | Defaults to `stacked` when `series` is given, else `columns`. |
| `ghost` | `(number \| null)[]` | — | Last period's values for the `ghost` form. |
| `name` | `string` | `"This year"` | Legend name of this period (`ghost` form). |
| `ghostName` | `string` | `"Last year"` | Legend name of the ghost line. |
| `current` | `number \| string` | `latest` | Highlighted label (index or label text): `xl on`, and the emphasised bar. Defaults to the latest. |
| `target` | `number` | — | A target hairline with its label. |
| `targetLabel` | `string` | — | A target hairline with its label; the tooltip gives the distance from it. |
| `titles` | `string[]` | — | Long period names for the tooltip and the hit labels ("October 2026"). Default: `labels`. |
| `unit` | `string` | — | Unit after the figure: "requests closed", "open". |
| `valueFormat` | `ChartFormat` | — | Formats every figure in the tooltip and the hit labels. |
| `capFormat` | `ChartFormat` | — | Formats cap labels and legend values (e.g. "$74.9k"). Default: `valueFormat`. |
| `tickFormat` | `ChartFormat` | — | Formats y ticks. Default: `capFormat`. |
| `axis` | `boolean` | `undefined` | Show a y-axis with dashed gridlines. Default: on for `ghost`, and for `stacked` past 8 periods. |
| `height` | `number` | `234 / measured` | viewBox height (px at the measured width). Default 234; horizontal grows with the rows. |
| `width` | `number` | `234 / measured` | Fix the viewBox width instead of measuring the frame. |
| `nameWidth` | `number` | `132` | Space for the names in the horizontal form. |
| `total` | `number` | — | Denominator for the share in the horizontal form. Default: the sum of `data`. |
| `title` | `string` | — | chart__head and a closing chart__sub. Slots head, actions and footer override them. |
| `subtitle` | `string` | — | chart__head and a closing chart__sub. Slots head, actions and footer override them. |
| `caption` | `string` | — | chart__head and a closing chart__sub. Slots head, actions and footer override them. |
| `ariaLabel` | `string` | — | Label of the svg group. Each band's hit area has its own complete label. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` | chart__empty at the chart's height when there is no data. |
| `emptyText` | `string` | `"Bars appear once the first period has a value."` | chart__empty at the chart's height when there is no data. |
| `tooltip` | `(index: number) => ChartTooltipData` | — | Override the tooltip card for a band. |
| `pointLabel` | `(index: number) => string` | — | Override the hit area's label for a band. |
| `onActiveChange` | `(index: number \| null) => void` | — | The band under the pointer or focus, or `null` when none. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
