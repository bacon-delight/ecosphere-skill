# Area chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/area-chart · Components: `EcoAreaChart`

One series over time: a smoothed curve, a gradient fading from 22% to nothing, a dot on every point and a tooltip per point.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/area-chart

## EcoAreaChart

AreaChart — one series over time, drawn the way the system's cards draw it: a smoothed curve, a gradient fading from 22% to nothing at the baseline, a dot on every point and a `tipbox` per point on hover or focus. For a volume (requests received, storage used), never a rate. No y-axis: lead with the figure in the head. `small` drops the month labels for small multiples; pass a shared `max` so the multiples share a scale.

**Vue** · `import { EcoAreaChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` (required) | `string[]` | — | Period labels ("Mar"…"Oct"). |
| `data` (required) | `number[]` | — | One series of volumes (never a rate or an average). |
| `seriesSlot` | `ChartSlot` | `1` | Series slot; `1` is the accent. |
| `current` | `string \| number` | `latest` | Highlighted label (index or text), in accent. Defaults to the latest. |
| `unit` | `string` | — | Text after each value in the tipbox: "requests". |
| `valueFormat` | `ChartFormat` | — | Formats the tipbox figure. |
| `titles` | `string[]` | — | Long period names for the hit labels ("March 2026"). |
| `small` | `boolean` | `false` | Small multiple: no month labels, a bare title. |
| `max` | `number` | — | Shared scale ceiling for small multiples. Default: this series' maximum. |
| `height` | `number` | — |  |
| `width` | `number` | — |  |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `emptyTitle` | `string` | `"No data yet"` |  |
| `emptyText` | `string` | `"The curve appears after the first period closes."` |  |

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

**React** · `import { EcoAreaChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` (required) | `string[]` | — | Period labels ("Mar"…"Oct"). |
| `data` (required) | `number[]` | — | One series of volumes (never a rate or an average). |
| `seriesSlot` | `ChartSlot` | `1` | Series slot; `1` is the accent. |
| `current` | `number \| string` | `latest` | Highlighted label (index or text), in accent. Defaults to the latest. |
| `unit` | `string` | — | Text after each value in the tipbox: "requests". |
| `valueFormat` | `ChartFormat` | — | Formats the tipbox figure. |
| `titles` | `string[]` | — | Long period names for the hit labels ("March 2026"). |
| `small` | `boolean` | `false` | Small multiple: no month labels, a bare title. |
| `max` | `number` | — | Shared scale ceiling for small multiples. Default: this series' maximum. |
| `height` | `number` | `250 (150 small) / measured` | viewBox size. |
| `width` | `number` | `250 (150 small) / measured` | viewBox size. |
| `title` | `string` | — | Head, closing chart__sub and the svg label. Slot head replaces the head. |
| `subtitle` | `string` | — | Head, closing chart__sub and the svg label. Slot head replaces the head. |
| `caption` | `string` | — | Head, closing chart__sub and the svg label. Slot head replaces the head. |
| `ariaLabel` | `string` | — | Head, closing chart__sub and the svg label. Slot head replaces the head. |
| `emptyTitle` | `string` | `"No data yet"` | chart__empty when there is no data. |
| `emptyText` | `string` | `"The curve appears after the first period closes."` | chart__empty when there is no data. |
| `onActiveChange` | `(index: number \| null) => void` | — | The point under the pointer or focus, or `null` when none. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
