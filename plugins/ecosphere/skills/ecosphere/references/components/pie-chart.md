# Pie chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/pie-chart · Components: `EcoPieChart`

Part-to-whole at a glance: up to six slices, each a categorical slot, separated by a 2px gap in the surface.

## Examples

### Five slices

Always ship the legend with values: a pie without numbers asks the reader to estimate angles.

Vue:

```vue
<EcoPieChart
  :data="[
    { label: 'Replied', value: 38 },
    { label: 'Awaiting review', value: 24 },
    { label: 'Closed', value: 19 },
    { label: 'Blocked', value: 12 },
    { label: 'Draft', value: 7 },
  ]"
  title="Requests by outcome"
  subtitle="August, 100 requests"
  aria-label="Share of requests by outcome"
/>
```

React:

```tsx
<EcoPieChart
  data={[
    { label: "Replied", value: 38 },
    { label: "Awaiting review", value: 24 },
    { label: "Closed", value: 19 },
    { label: "Blocked", value: 12 },
    { label: "Draft", value: 7 },
  ]}
  title="Requests by outcome"
  subtitle="August, 100 requests"
  ariaLabel="Share of requests by outcome"
/>
```

### Three slices

Use it only when the question is “roughly how is this split” and the parts differ enough to see.

Vue:

```vue
<script setup lang="ts">
const three = [
	{ label: "Replied", value: 61 },
	{ label: "Awaiting review", value: 27 },
	{ label: "Blocked", value: 12 },
];
</script>

<template>
<EcoPieChart :data="three" :size="200" title="Three parts of a whole" />
</template>
```

React:

```tsx
<EcoPieChart data={three} size={200} title="Three parts of a whole" />
```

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

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Part-to-whole at a glance: up to six slices, each a categorical slot, separated by a 2px gap in the surface rather than a border.

You provide the categories and their values; the chart provides the geometry, the slot colours and the legend. Slices run clockwise from twelve o'clock, largest first, so the reader's eye starts where the story is.

Use it only when the question is "roughly how is this split" and the parts differ enough to see. A pie cannot answer "which is bigger" when two slices are close — that is a bar chart, or the numbers themselves. Two slices is a stat tile or a meter, not a pie. Past six, the slices stop being readable: group the tail into "Other" or switch to a horizontal stacked bar. Always ship the legend with values beside it — a pie without numbers asks the reader to estimate angles, which nobody does well.
