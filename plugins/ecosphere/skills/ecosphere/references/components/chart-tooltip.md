# Chart tooltip

Group: Charts · Docs: https://ecosphere.dev/docs/charts/chart-tooltip · Components: `EcoChartTooltip`

A card that opens beside the column or point under the pointer or keyboard focus and lists everything at that position.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/chart-tooltip

## EcoChartTooltip

ChartTooltip — the `ctip` card that opens beside the column or point under the pointer or keyboard focus: the period as a title, a total, one keyed row per series (top segment first) and a note. Place it inside `chart__fig`, after the `svg`. It stays `aria-hidden`: the hit area's label already says everything. Escape closes it.

**Vue** · `import { EcoChartTooltip } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | The period: "October 2026". |
| `total` | `string` | — | Headline figure; "—" when the period has no data. |
| `unit` | `string` | — |  |
| `rows` | `ChartTooltipRow[]` | `[]` | One per series, in the order the marks sit on screen (top segment first). A row without slot is a plain figure. |
| `note` | `string` | — | One line of context: “Held until 1 July 2024”. |
| `open` | `boolean` | `false` | Shown (removes `hidden`). |
| `anchor` | `ChartAnchor \| null` | — | The mark, in px relative to `chart__fig`. The card is placed beside it and clamped to the frame. |
| `inline` | `boolean` | `false` | Render in flow (for documentation and static cards) instead of absolutely placed. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `close` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoChartTooltip } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | The period: "October 2026". |
| `total` | `string` | — | Headline figure; "—" when the period has no data. |
| `unit` | `string` | — | The headline figure and its unit. Leave out when the rows do not add up; “—” for a gap. |
| `rows` | `ChartTooltipRow[]` | `[]` | One per series, in the order the marks sit on screen (top segment first). A row without slot is a plain figure. |
| `note` | `string` | — | One line of context: “Held until 1 July 2024”. |
| `open` | `boolean` | `false` | Shown (removes `hidden`). |
| `anchor` | `ChartAnchor \| null` | — | The mark, in px relative to `chart__fig`. The card is placed beside it and clamped to the frame. |
| `inline` | `boolean` | `false` | Render in flow (for documentation and static cards) instead of absolutely placed. |
| `onClose` | `() => void` | — | Escape was pressed while the card was open. |
| `children` | `ReactNode` | — | Extra content at the end of the card. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
