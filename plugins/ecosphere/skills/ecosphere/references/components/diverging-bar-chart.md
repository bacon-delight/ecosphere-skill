# Diverging bar chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/diverging-bar-chart · Components: `EcoDivergingBarChart`

Two opposed amounts per period, growing up and down from one strong zero line on one shared scale.

## Examples

### Over and under, by month

Over in s1, under in s6: one blue and one neutral, never red and green. A tiny amount still draws a 3px stub; the exact figure is in the tooltip.

Vue:

```vue
<EcoDivergingBarChart
  :data="[
    { label: 'May', year: 2025, over: 4200, under: 1800, title: 'May 2025' },
    { label: 'Jun', year: 2025, over: 0, under: 7600, title: 'June 2025' },
    …
    { label: 'Oct', year: 2026, over: 9800, under: 2600, title: 'October 2026' },
  ]"
  over-label="Over budget"
  under-label="Under budget"
  :value-format="(v) => '$' + v.toLocaleString('en-US')"
  :tick-format="(v) => '$' + v / 1000 + 'k'"
  title="Spend against budget"
  subtitle="By month, May 2025 – October 2026"
/>
```

React:

```tsx
<EcoDivergingBarChart
  data={[
    { label: "May", year: 2025, over: 4200, under: 1800, title: "May 2025" },
    { label: "Jun", year: 2025, over: 0, under: 7600, title: "June 2025" },
    …
    { label: "Oct", year: 2026, over: 9800, under: 2600, title: "October 2026" },
  ]}
  overLabel="Over budget"
  underLabel="Under budget"
  valueFormat={(v) => "$" + v.toLocaleString("en-US")}
  tickFormat={(v) => "$" + v / 1000 + "k"}
  title="Spend against budget"
  subtitle="By month, May 2025 – October 2026"
/>
```

### Narrow and empty

At 360px every third month is labelled and the legend wraps.

Vue:

```vue
<script setup lang="ts">
const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const raw: [string, number, number, number][] = [
	["May", 2025, 4200, 1800], ["Jun", 2025, 0, 7600], ["Jul", 2025, 6800, 2100], ["Aug", 2025, 12400, 0],
	["Sep", 2025, 3100, 5400], ["Oct", 2025, 0, 9800], ["Nov", 2025, 900, 3300], ["Dec", 2025, 15800, 600],
	["Jan", 2026, 8700, 0], ["Feb", 2026, 2400, 4100], ["Mar", 2026, 0, 12200], ["Apr", 2026, 5600, 2800],
	["May", 2026, 19400, 0], ["Jun", 2026, 7300, 1500], ["Jul", 2026, 300, 6900], ["Aug", 2026, 11200, 200],
	["Sep", 2026, 4600, 3800], ["Oct", 2026, 9800, 2600],
];
const data = raw.map(([label, year, over, under]) => ({
	label,
	year,
	over,
	under,
	title: `${LONG.find((m) => m.startsWith(label))} ${year}`,
}));
</script>

<template>
<div style="width:360px">
  <EcoDivergingBarChart :data="data" :height="216" … />
</div>
</template>
```

React:

```tsx
<div style={{ width: 360 }}>
  <EcoDivergingBarChart data={data} height={216} … />
</div>
```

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

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Two opposed amounts per period, drawn as bars growing up and down from one strong zero line: what went over above the line, what came in under below it.

You provide the periods and the two amounts for each, both as positive numbers, plus the words for each side. The chart provides the shared scale, the zero line, the signed ticks, the two-line period axis, the bars and the hover layer.

Markup. A `chart` with a `chart__head` (title, sub-title and the Chart | Table `Segmented`), a `legend legend--row` naming both sides, then `chart__fig` holding an `svg.plot` with `role="group"` and a label. Inside the `svg`, in this order:

- one dashed `grid` line and `ytick` label per tick, wrapped in a `g` with `aria-hidden="true"`; there is no vertical axis line and there are no tick marks;
- one `g.pt` per period, holding `path.bar.s1` for the amount over, `path.bar.s6` for the amount under, and a `rect.hit`;
- the `xl` month labels and `xl xl--yr` year labels, with `aria-hidden="true"`; the stylesheet centres them on their `x`;
- the `zero` line, drawn last so nothing paints over it.

A `ctip` follows the `svg` inside `chart__fig`.

Lay the chart out at the frame's measured width — a `ResizeObserver` on `chart__fig`, with a `viewBox` as wide as the frame — so type stays at its set size and the label thinning works from the real width. The preview's fixed `viewBox`es are snapshots of that layout at about 950px and at 360px.

Scale. One scale serves both sides, so a pixel means the same amount above and below, and the zero line sits where the two extents put it rather than in the middle. The step is a "nice" number (1, 2, 2.5 or 5 times a power of ten) giving about four steps over the whole span. Ticks are signed: "+$10k" above, "−$10k" below with a true minus sign, and "0" on the line. A tick closer than 16px to zero is dropped so it never prints over the "0".

Bars. Each bar is 60% of its band and at most 26 units wide, with a solid fill, a 3px radius at the data end and a square end at zero, and stops 1px short of the zero line on each side so the line stays unbroken. As in `BarChart`, there is no gradient or shadow. An amount too small to see still draws a 3px stub, so "a little" never reads as "none"; zero draws nothing. There are no rails: the two sides have different ceilings, and a rail would suggest a share of one.

Axis. The month sits on the first line. The year sits on a second line under the first label and wherever the year changes. Labels thin to the width: every ⌈40 ÷ band⌉-th period is labelled, counted back from the latest, so the latest is always labelled, in accent (`xl on`). At 360px with 18 months that is every third month.

Colour. Over takes slot `s1` (`--cat-1`, the accent blue) and under takes `s6` (`--cat-6`, slate): one blue and one neutral, so the chart stays in the system's blue and the two sides still differ in hue as well as position. Do not use `--danger` and `--success`. Whether "over" is bad depends on the measure — over budget is bad, over target is good — and the chart cannot know which; a red and green pair would also put the two sides in front of many readers as one colour. Do not use two light blues either: `--cat-2` and `--cat-4` fall below 3:1 against `--surface`, while `s1` (about 6.9:1) and `s6` (about 4.5:1) clear it. If one direction is plainly the problem, say so in the title rather than recolouring. The sides are always named in words as well: the legend says "Over budget, above the line" and "Under budget, below the line", the ticks carry their sign, and every tooltip and hit label names both.

Interaction. Follow the `ChartTooltip` contract. Each `rect.hit` covers its period's band at the full plot height, with `tabindex="0"`, `role="img"` and a label that names both sides: "December 2025: $15,800 over budget, $600 under budget." The card shows the period and two keyed rows, with no total, because over and under do not add up to one amount. Hover and focus dim the other periods.

States:

- **Both sides, one side, or neither.** A period may have bars on both sides, on one, or none; the tooltip still lists both, with "$0" where there is nothing.
- **Tiny values.** Drawn as a 3px stub; the exact figure is in the tooltip and the table.
- **Narrow.** At 360px the labels thin and the legend wraps; the bars narrow with the band.
- **No data.** Replace the figure with `chart__empty` at the chart's height, so the card does not jump, and say what has to happen before bars appear.

Use it for two quantities pulling opposite ways in each period: over and under, money in and money out, gained and lost. Do not use it when only the net matters — plot the net — or for more than two directions, or for parts of a whole, which belong in a stacked column.

Accessibility. The `svg` is a labelled group, the decorative axis is hidden, and each period is one focusable hit area with a complete label. The Chart | Table toggle gives the same figures as a table with a caption. Nothing is carried by colour alone: position, sign and words carry over and under.
