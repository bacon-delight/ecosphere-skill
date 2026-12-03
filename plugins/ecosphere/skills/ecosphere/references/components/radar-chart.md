# Radar chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/radar-chart · Components: `EcoRadarChart`

A profile across a handful of measures on one scale: a web of rings and spokes, each series a 2px outline over a 14% wash.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/radar-chart

## EcoRadarChart

RadarChart — a profile across five to seven measures on one shared scale: a web of four rings and a spoke per axis, each series a 2px outline over a 14% wash in its slot. At most two series; every axis must point the same way (higher is better). It answers "what is this profile", never "which measure is largest" — for ranking, use a bar chart. Keep the axis order fixed.

**Vue** · `import { EcoRadarChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `axes` (required) | `string[]` | — | Five to seven measure names, clockwise from twelve o'clock. |
| `series` (required) | `RadarSeries[]` | — | One or two shapes. |
| `max` | `number` | `100` | The shared scale's top (default 100). |
| `size` | `number` | `260` | viewBox size; the web's radius is half of it less 38. |
| `rings` | `number` | `4` | Rings on the web. |
| `legendValue` | `((s: RadarSeries) => string)` | `mean score` | Legend figure per series. Default: the mean score, rounded. |
| `valueFormat` | `ChartFormat` | — |  |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No scores yet"` |  |
| `emptyText` | `string` | `"The profile appears once every measure has a score."` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `head` | — |  |
| `actions` | — |  |
| `footer` | — |  |

**React** · `import { EcoRadarChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `axes` (required) | `string[]` | — | Five to seven measure names, clockwise from twelve o'clock. |
| `series` (required) | `RadarSeries[]` | — | One or two shapes. |
| `max` | `number` | `100` | The shared scale's top (default 100). |
| `size` | `number` | `260` | viewBox size; the web's radius is half of it less 38. |
| `rings` | `number` | `4` | Rings on the web. |
| `legendValue` | `(s: RadarSeries) => string` | `mean score` | Legend figure per series. Default: the mean score, rounded. |
| `valueFormat` | `ChartFormat` | — |  |
| `title` | `string` | — | Head and the svg label; every score is appended to the label. |
| `subtitle` | `string` | — | Head and the svg label; every score is appended to the label. |
| `caption` | `string` | — | Head and the svg label; every score is appended to the label. |
| `ariaLabel` | `string` | — | Head and the svg label; every score is appended to the label. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No scores yet"` |  |
| `emptyText` | `string` | `"The profile appears once every measure has a score."` |  |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
