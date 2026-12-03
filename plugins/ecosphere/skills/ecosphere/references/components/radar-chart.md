# Radar chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/radar-chart · Components: `EcoRadarChart`

A profile across a handful of measures on one scale: a web of rings and spokes, each series a 2px outline over a 14% wash.

## Examples

### Two shapes

It answers “what is this profile” and “how has it shifted”, never “which measure is largest”.

Vue:

```vue
<EcoRadarChart
  :axes="['Speed', 'Accuracy', 'Coverage', 'Cost', 'Support', 'Uptime']"
  :series="[
    { name: 'This quarter', values: [82, 74, 64, 58, 88, 92] },
    { name: 'Last quarter', values: [66, 70, 52, 64, 72, 86] },
  ]"
  title="Service profile"
  subtitle="Six measures, each scored out of 100"
/>
```

React:

```tsx
<EcoRadarChart
  axes={["Speed", "Accuracy", "Coverage", "Cost", "Support", "Uptime"]}
  series={[
    { name: "This quarter", values: [82, 74, 64, 58, 88, 92] },
    { name: "Last quarter", values: [66, 70, 52, 64, 72, 86] },
  ]}
  title="Service profile"
  subtitle="Six measures, each scored out of 100"
/>
```

### One shape

One shape is easier to read than two; a third turns it into a tangle.

Vue:

```vue
<script setup lang="ts">
const axes = ["Speed", "Accuracy", "Coverage", "Cost", "Support", "Uptime"];
const thisQuarter = { name: "This quarter", values: [82, 74, 64, 58, 88, 92] };
</script>

<template>
<EcoRadarChart :axes="axes" :series="[thisQuarter]" :size="240" title="This quarter" />
</template>
```

React:

```tsx
<EcoRadarChart axes={axes} series={[thisQuarter]} size={240} title="This quarter" />
```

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

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A profile across a handful of measures on one scale: a web of rings and spokes, with each series a 2px outline over a 14% wash.

You provide the axes, the series and a shared 0–100 scale; the chart provides the web, the spokes, the labels and the slot colours. Every axis must use the same scale and point the same way — higher is better on all six, or the shape means nothing.

Keep it to five or seven axes and at most two series: a radar is read as a silhouette, and a third shape turns it into a tangle. It answers "what is this thing's profile" and "how has that profile shifted", never "which measure is largest" — the area of a radar polygon exaggerates whatever sits on adjacent spokes, so for ranking a bar chart is honest and this is not. Keep the axis order fixed between charts, or two profiles of the same thing will not be comparable.
