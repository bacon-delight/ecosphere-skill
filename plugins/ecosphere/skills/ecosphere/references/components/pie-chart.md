# Pie chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/pie-chart · Components: `EcoPieChart`

Part-to-whole at a glance: up to six slices, each a categorical slot, separated by a 2px gap in the surface.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/pie-chart

## EcoPieChart

PieChart — part-to-whole at a glance: up to six slices, each a categorical slot, separated by a 2px gap in the surface. Slices run clockwise from twelve o'clock, largest first. Past six, the tail is grouped into "Other". Always ships the legend with numbers beside it: a pie without numbers asks the reader to estimate angles. For "which is bigger", use a bar chart.

**Vue** · `import { EcoPieChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `ChartSlice[]` | — | Label and value per slice. Past six, the tail is grouped into “Other”. |
| `size` | `number` | `220` | viewBox size; the radius is half of it less 6. |
| `sort` | `boolean` | `true` | Largest first (default). Turn off when the categories carry an order. |
| `legendValue` | `"value" \| "percent"` | `"percent"` | What the legend prints beside each label. |
| `valueFormat` | `ChartFormat` | — | Formats values in the label and legend. |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` |  |
| `emptyText` | `string` | `"Slices appear once there is something to split."` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `head` | — |  |
| `actions` | — |  |
| `footer` | — |  |

**React** · `import { EcoPieChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `ChartSlice[]` | — | Label and value per slice. Past six, the tail is grouped into “Other”. |
| `size` | `number` | `220` | viewBox size; the radius is half of it less 6. |
| `sort` | `boolean` | `true` | Largest first (default). Turn off when the categories carry an order. |
| `legendValue` | `"percent" \| "value"` | `"percent"` | What the legend prints beside each label. |
| `valueFormat` | `ChartFormat` | — | Formats values in the label and legend. |
| `title` | `string` | — | Head and the svg label; every slice's figure is appended to the label. |
| `subtitle` | `string` | — | Head and the svg label; every slice's figure is appended to the label. |
| `caption` | `string` | — | Head and the svg label; every slice's figure is appended to the label. |
| `ariaLabel` | `string` | — | Head and the svg label; every slice's figure is appended to the label. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` | chart__empty when nothing has a value. |
| `emptyText` | `string` | `"Slices appear once there is something to split."` | chart__empty when nothing has a value. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
