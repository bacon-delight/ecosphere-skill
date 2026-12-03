# Chart tooltip

Group: Charts · Docs: https://ecosphere.dev/docs/charts/chart-tooltip · Components: `EcoChartTooltip`

A card that opens beside the column or point under the pointer or keyboard focus and lists everything at that position.

## Examples

### Open on a column

Hover or focus any column: the others dim to 45% and the card lists every family, top segment first. It is aria-hidden; the hit area's label says everything. Escape closes it without moving focus.

Vue:

```vue
<script setup lang="ts">
const year = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
const yearTitles = ["November 2025", "December 2025", "January 2026", "February 2026", "March 2026", "April 2026", "May 2026", "June 2026", "July 2026", "August 2026", "September 2026", "October 2026"];
const revenue = [
	{ name: "Hardware", values: [31200, 29800, 27400, 30600, 33100, 34800, 32500, 36200, 37900, 35400, 38800, 41200] },
	{ name: "Services", values: [14600, 15200, 13900, 16100, 17400, 16800, 18300, 19100, 18600, 20400, 21300, 22100] },
	{ name: "Support", values: [8200, 8400, 8100, 8900, 9300, 9100, 9800, 10200, 10400, 10600, 11100, 11600] },
];
</script>

<template>
<!-- Every chart opens its own card on hover and focus; Escape closes it. -->
<EcoBarChart
  :labels="year"
  :titles="yearTitles"
  :series="revenue"
  :value-format="(v) => '$' + v.toLocaleString('en-US')"
  :height="270"
  title="Revenue by product family"
/>
</template>
```

React:

```tsx
// Every chart opens its own card on hover and focus; Escape closes it.
<EcoBarChart
  labels={year}
  titles={yearTitles}
  series={revenue}
  valueFormat={(v) => "$" + v.toLocaleString("en-US")}
  height={270}
  title="Revenue by product family"
/>
```

### The card on its own

Keys use the chart's own marks: swatches for bars and areas, line keys for lines. No total when the figures do not add up to one amount.

Vue:

```vue
<script setup lang="ts">
const lineRows = [
	{ label: "Replied", value: "702", slot: 1 as const, key: "key" as const },
	{ label: "Awaiting review", value: "411", slot: 2 as const, key: "key" as const },
	{ label: "Blocked", value: "171", slot: 3 as const, key: "key" as const },
];
const signedRows = [
	{ label: "Over budget", value: "+$15,800", slot: 1 as const },
	{ label: "Under budget", value: "−$600", slot: 6 as const },
];
</script>

<template>
<EcoChartTooltip inline title="October 2026" total="$74,900" unit="total" :rows="[
  { label: 'Support', value: '$11,600', slot: 3 },
  { label: 'Services', value: '$22,100', slot: 2 },
  { label: 'Hardware', value: '$41,200', slot: 1 },
]" />
<EcoChartTooltip inline title="Week of 12 October" total="1,284" unit="requests" :rows="lineRows /* key: 'key' */" />
<EcoChartTooltip inline title="December 2025" :rows="signedRows" />
<EcoChartTooltip inline title="From 1 November 2023" total="$11.60" unit="per unit"
  :rows="[{ label: 'Change', value: '−$0.50 (−4.1%)' }]" note="Held until 1 July 2024" />
<EcoChartTooltip inline title="September 2026" total="—"
  note="Nothing recorded for this month. Figures post after the month closes." />

<!-- In your own chart: inside chart__fig, after the svg -->
<EcoChartTooltip :open="active !== null" :anchor="{ x, y, half }" v-bind="card" @close="active = null" />
</template>
```

React:

```tsx
<EcoChartTooltip inline title="October 2026" total="$74,900" unit="total" rows={[
  { label: "Support", value: "$11,600", slot: 3 },
  { label: "Services", value: "$22,100", slot: 2 },
  { label: "Hardware", value: "$41,200", slot: 1 },
]} />
<EcoChartTooltip inline title="Week of 12 October" total="1,284" unit="requests" rows={lineRows /* key: "key" */} />
<EcoChartTooltip inline title="December 2025" rows={signedRows} />
<EcoChartTooltip inline title="From 1 November 2023" total="$11.60" unit="per unit"
  rows={[{ label: "Change", value: "−$0.50 (−4.1%)" }]} note="Held until 1 July 2024" />
<EcoChartTooltip inline title="September 2026" total="—"
  note="Nothing recorded for this month. Figures post after the month closes." />

// In your own chart: inside chart__fig, after the svg
<EcoChartTooltip open={active !== null} anchor={{ x, y, half }} {...card} onClose={() => setActive(null)} />
```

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

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A card that opens beside the column or point under the pointer or keyboard focus and lists everything at that position: the period as a title, a total, and one row per series with its key and value.

You provide the period label, the formatted figures, the series order and where the mark sits. The component provides the card, its rows and keys, the focus ring on the hit area and the dimming of the other columns. It replaces the one-line SVG `tipbox` wherever a point carries more than one figure; keep `tipbox` for a single number.

Markup. Put the card inside the chart's `chart__fig`, which is already `position:relative`, after the `svg`: `<div class="ctip" aria-hidden="true">`. Inside it:

- `ctip__t` holds the period ("October 2026", "Version 3").
- `ctip__total` holds the headline figure, with an optional `ctip__unit` after it ("total", "per unit").
- `ul.ctip__rows` holds one `li.ctip__row` per series. Give each row its slot class (`s1`…`s6`) and start it with the key the chart itself uses: `legend__sw` for bars and areas, `legend__key` for lines. Then `ctip__label` and `ctip__n`. A row without a slot class and key is a plain figure, such as a change.
- `ctip__note` holds one line of context ("Held until 1 July 2024").

List the rows in the order the marks sit on screen, top segment first, so the card reads in the same order as the column. Leave out the total when the figures do not add up to one amount (over and under, for example), and leave out the keys when there is one series.

Placement. The card is 220px wide, never wider than its frame, and the app sets `left` and `top` in pixels relative to `chart__fig`:

1. Put it 8px to the right of the mark. If that crosses the frame's right edge, put it 8px to the left instead.
2. Clamp `left` to 0 … frame width − card width.
3. Centre it vertically on the mark's data end (the cap of a column, the marker of a line), then clamp `top` to 0 … frame height − card height.

The card therefore never leaves the frame. In a narrow chart it may cover neighbouring columns, but never the page around the chart. It carries `pointer-events:none`, so the pointer keeps reaching the hit areas underneath. Show and hide it with the `hidden` attribute.

Interaction. Wire the behaviour in your app; the classes style the states but do not open anything on their own.

- Give every column or point a hit area that covers its whole band: `rect.hit` in a `plot`, `rect.mk-hit` in a line chart. Each one takes `tabindex="0"`, `role="img"` and an `aria-label` that states every value in the card, for example "October 2026: $74,900 total. Hardware $41,200, Services $22,100, Support $11,600."
- Give the `svg` `role="group"` and a label. Do not use `role="img"` on an interactive chart: it hides the hit areas from assistive technology.
- Pointer enter and focus open the card for that column and set `on` on its `pt` group. Pointer leave, blur and Escape close it. `.pt.on` and `.pt:focus-within` dim the other columns to 45%, as hover already does. On a line chart, `on` fills the hollow marker instead.
- The focus ring is a 2px `--border-focus` stroke around the hit area, so the whole column is outlined, not one segment.
- Keep the card `aria-hidden="true"`. The hit area's label already says everything, and exposing both reads the figures twice.
- Past about a dozen columns, prefer one tab stop for the chart with Left and Right moving between columns (a roving `tabindex`) over a tab stop per column.

Offer the same data as a table. Put a `Segmented` control in `chart__head`: `seg seg--tight` with `role="group"` and a label, two buttons "Chart" and "Table" with `aria-pressed`, the chosen one `on`. Table swaps the figure for a `tablewrap` holding a `table table--compact` with a `caption`, the figures in `col-num` cells and the newest period first. The table is the complete, accessible reading of the chart; the card is a convenience on top of it.

States:

- **Open.** `hidden` removed, the column `on`, the others dimmed.
- **Closed.** `hidden` set, nothing `on`.
- **No data for the period.** Keep the title, put "—" in `ctip__total` and say why in `ctip__note`. Never show a zero that is really a gap.
- **One value with its change.** A total with its unit, one plain row for the change, and a note.

Use it on any chart where a point carries several figures: stacked or grouped columns, several lines, over and under. Do not use it for a single number that the cap label or a `tipbox` already shows. Do not put links or buttons in it: the card closes when the pointer leaves the column, so nothing inside can be reached. If a period needs an action, let the column open a `Drawer` or go to a page.

Accessibility. The title, labels and unit use `--text-secondary` and the figures `--text-primary` on `--surface`, both above 4.5:1. The keys use the chart's own slot colours; the light blues (`--cat-2`, `--cat-4`) sit below 3:1 against `--surface`, so every row also names its series in words and lists in the same order as the marks. The card follows the pointer from column to column rather than staying open while the pointer moves onto it, which is the usual trade-off for chart tooltips; everything in it is also in the hit area's label and in the table, so nothing depends on reaching it. Escape dismisses it without moving focus.
