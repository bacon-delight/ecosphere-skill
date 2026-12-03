# Statistics

Group: Data display · Docs: https://ecosphere.dev/docs/data/statistics · Components: `EcoStat`, `EcoKpi`, `EcoValueChange`

The figures a dashboard leads with: an eyebrow, a value with its delta, a segmented bar and its legend — and KPI tiles.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/statistics

## EcoStat

Stat — the figure a dashboard leads with: an eyebrow, a value with its delta, and optionally a segmented bar with its legend. Lead with the number, not a chart. Say what the delta is measured against or leave it off. The figure is always `--font-num`, tabular. Put a period control (`wknav`) in the `#actions` slot.

**Vue** · `import { EcoStat } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Eyebrow label, e.g. "Requests closed". |
| `value` | `string \| number` | — | The figure, in --font-num with tabular digits. |
| `delta` | `string` | — | Delta text, e.g. "32%". |
| `trend` | `"up" \| "down"` | `"up"` | Direction of the delta: arrow and colour (`stat__delta--down`). |
| `segments` | `EcoStatSegment[]` | — | Segments of the bar under the figure. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `actions` | — |  |

**React** · `import { EcoStat } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Eyebrow label, e.g. "Requests closed". |
| `value` | `string \| number` | — | The figure, in --font-num with tabular digits. |
| `delta` | `string` | `— / "up"` | Delta text, e.g. "32%". |
| `trend` | `"up" \| "down"` | `"up"` | Direction of the delta: arrow and colour (`stat__delta--down`). |
| `segments` | `EcoStatSegment[]` | — | Segments of the bar under the figure. |
| `actions` | `ReactNode` | — | Controls at the end of the head, e.g. a period control (`#actions`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoKpi

Kpi — one headline figure on its own card (`card kpi`); lay several out in a `kpis` grid. The delta is an arrow and a word ("Up 6.1%") with what it is measured against; it is neutral unless the direction is a judgement (`judgement="good" | "bad"`). With nothing to compare, leave the delta out and say why in the helper. `loading` keeps label and icon.

**Vue** · `import { EcoKpi } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `string` | — |  |
| `icon` | `string` | — |  |
| `value` | `string \| number` | — | Formatted value ("$4.82M"); the tile does not abbreviate. |
| `delta` | `string` | — | Delta words, e.g. "Up 6.1%" or "Unchanged". |
| `trend` | `"flat" \| "up" \| "down"` | `"up"` |  |
| `vs` | `string` | — | What the delta is measured against, e.g. "vs April". |
| `judgement` | `"good" \| "bad"` | — | Tone only where direction is a judgement; it follows the judgement, not the arrow. |
| `hint` | `string` | — | Helper text at the foot of the tile. |
| `loading` | `boolean` | `false` | Skeletons with aria-busy; label and icon stay. |
| `level` | `2 \| 3 \| 4` | — | Make the label a heading of this level. |

**React** · `import { EcoKpi } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `string` | — | Tile name and its decorative RemixIcon. |
| `icon` | `IconName` | — | Tile name and its decorative RemixIcon. |
| `value` | `string \| number` | — | Formatted value ("$4.82M"); the tile does not abbreviate. |
| `delta` | `string` | — | Delta words, e.g. "Up 6.1%" or "Unchanged". |
| `trend` | `"up" \| "down" \| "flat"` | `"up"` | Arrow and words (“Up 6.1%”) and what it is measured against. |
| `vs` | `string` | — | What the delta is measured against, e.g. "vs April". |
| `judgement` | `"good" \| "bad"` | — | Tone only where direction is a judgement; it follows the judgement, not the arrow. |
| `hint` | `string` | — | Helper text at the foot of the tile. |
| `loading` | `boolean` | `false` | Skeletons with aria-busy; label and icon stay. |
| `level` | `2 \| 3 \| 4` | — | Make the label a heading of this level. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoValueChange

ValueChange — one value moving from before to after: the old value struck through, an arrow, the new value and a signed badge. Every visual part is hidden from assistive tech and an `sr` sentence says the change. Without `from`, it shows the value alone (unchanged / new). Sign the badge with a true minus (U+2212). Neutral unless up or down is plainly better.

**Vue** · `import { EcoValueChange } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `string \| number` | — |  |
| `to` (required) | `string \| number` | — |  |
| `change` | `string` | — | Badge text: "+5.6%", "−3.2%", "No change", "New". |
| `tone` | `EcoDataBadgeTone` | `"neutral"` |  |
| `label` | `string` | — | The sentence a screen reader hears; defaults to "From A to B, change". |

**React** · `import { EcoValueChange } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `string \| number` | — |  |
| `to` (required) | `string \| number` | — |  |
| `change` | `string` | — | Badge text: "+5.6%", "−3.2%", "No change", "New". |
| `tone` | `EcoDataBadgeTone` | `"neutral"` |  |
| `label` | `string` | — | The sentence a screen reader hears; defaults to "From A to B, change". |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
