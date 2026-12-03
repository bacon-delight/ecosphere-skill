# Line chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/line-chart · Components: `EcoLineChart`

Change over time: a 2px line per series, a dot on the last point and the value beside it.

## Examples

### Three series

Label the end of each line rather than every point; the axis carries the rest. Focus a month for every series' value.

Vue:

```vue
<EcoLineChart
  :labels="['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']"
  :series="[
    { name: 'Replied', values: [42, 48, 45, 58, 62, 71, 69, 78] },
    { name: 'Awaiting review', values: [30, 28, 33, 31, 36, 34, 38, 41] },
    { name: 'Blocked', values: [18, 22, 16, 19, 14, 12, 15, 11] },
  ]"
  title="Requests by outcome"
  subtitle="March – October"
/>
```

React:

```tsx
<EcoLineChart
  labels={["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"]}
  series={[
    { name: "Replied", values: [42, 48, 45, 58, 62, 71, 69, 78] },
    { name: "Awaiting review", values: [30, 28, 33, 31, 36, 34, 38, 41] },
    { name: "Blocked", values: [18, 22, 16, 19, 14, 12, 15, 11] },
  ]}
  title="Requests by outcome"
  subtitle="March – October"
/>
```

### Emphasis

One line in its slot colour, the rest in --text-disabled: almost always clearer than several colours competing.

Vue:

```vue
<script setup lang="ts">
const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
const series = [
	{ name: "Replied", values: [42, 48, 45, 58, 62, 71, 69, 78] },
	{ name: "Awaiting review", values: [30, 28, 33, 31, 36, 34, 38, 41] },
	{ name: "Blocked", values: [18, 22, 16, 19, 14, 12, 15, 11] },
];
</script>

<template>
<EcoLineChart
  :labels="months"
  :series="series"
  emphasis="Blocked"
  title="Blocked requests"
  subtitle="The one series the story is about; the rest are context"
  caption="Eleven in October, down from twenty-two in April."
/>
</template>
```

React:

```tsx
<EcoLineChart
  labels={months}
  series={series}
  emphasis="Blocked"
  title="Blocked requests"
  subtitle="The one series the story is about; the rest are context"
  caption="Eleven in October, down from twenty-two in April."
/>
```

## EcoLineChart

LineChart — change over time: a 2px line per series in its slot, a dot on the last point and the value beside it. Two to four series; one y-axis only. Label the line ends rather than every point. `emphasis` keeps one series in its slot colour and greys the rest (`--text-disabled`), which is almost always clearer than several colours competing. Hover or focus a period for a ChartTooltip listing every series.

**Vue** · `import { EcoLineChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` (required) | `string[]` | — | x labels, thinned to the width. |
| `series` (required) | `ChartSeries[]` | — | Two to four series, in slot order. |
| `emphasis` | `string \| number` | — | The one series the story is about (index or name); the others turn grey and lose their labels. |
| `endLabels` | `boolean` | `undefined` | Value beside each line's last point. Default: on for four series or fewer. |
| `valueFormat` | `ChartFormat` | — |  |
| `tickFormat` | `ChartFormat` | — |  |
| `titles` | `string[]` | — | Long period names for the tooltip ("October 2026"). |
| `height` | `number` | — |  |
| `width` | `number` | — |  |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `legend` | `boolean` | `true` | A line-key legend from two series, with each line's latest value. |
| `emptyTitle` | `string` | `"No data yet"` |  |
| `emptyText` | `string` | `"Lines appear after the first period closes."` |  |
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

**React** · `import { EcoLineChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` (required) | `string[]` | — | x labels, thinned to the width. |
| `series` (required) | `ChartSeries[]` | — | Two to four series, in slot order. |
| `emphasis` | `number \| string` | — | The one series the story is about (index or name); the others turn grey and lose their labels. |
| `endLabels` | `boolean` | `undefined` | Value beside each line's last point. Default: on for four series or fewer. |
| `valueFormat` | `ChartFormat` | — | Figures and y ticks. |
| `tickFormat` | `ChartFormat` | — | Figures and y ticks. |
| `titles` | `string[]` | — | Long period names for the tooltip ("October 2026"). |
| `height` | `number` | `240 / measured` | viewBox size. |
| `width` | `number` | `240 / measured` | viewBox size. |
| `title` | `string` | — | Head, closing chart__sub and the svg label. |
| `subtitle` | `string` | — | Head, closing chart__sub and the svg label. |
| `caption` | `string` | — | Head, closing chart__sub and the svg label. |
| `ariaLabel` | `string` | — | Head, closing chart__sub and the svg label. |
| `legend` | `boolean` | `true` | A line-key legend from two series, with each line's latest value. |
| `emptyTitle` | `string` | `"No data yet"` |  |
| `emptyText` | `string` | `"Lines appear after the first period closes."` |  |
| `tooltip` | `(index: number) => ChartTooltipData` | — |  |
| `onActiveChange` | `(index: number \| null) => void` | — | The period under the pointer or focus, or `null` when none. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Change over time: a 2px line per series, a dot on the last point, and the value beside it.

You provide the series, the x labels and the scale; the chart provides the grid, the axis, the slot colours and the legend. One y-axis only — two measures on different scales are two charts, never a second axis on this one.

Label the end of each line rather than every point: a number on every dot is chaos and goes unread, and the axis carries the rest. Four series is the practical ceiling, and past that, or whenever the lines converge at the right edge, drop the end labels and let the legend carry identity. When one series is the point and the others are context, use the emphasis form — the one line in its slot colour, the rest in `--text-disabled` — which is almost always clearer than five colours competing.
