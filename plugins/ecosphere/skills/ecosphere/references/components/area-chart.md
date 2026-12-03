# Area chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/area-chart · Components: `EcoAreaChart`

One series over time: a smoothed curve, a gradient fading from 22% to nothing, a dot on every point and a tooltip per point.

## Examples

### Area chart

Lead with the number: the figure and its delta sit above the plot, which carries no y-axis.

Vue:

```vue
<script setup lang="ts">
const titles = ["March", "April", "May", "June", "July", "August", "September", "October"].map((m) => `${m} 2026`);
</script>

<template>
<EcoAreaChart
  :labels="['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']"
  :data="[210, 248, 232, 301, 288, 344, 362, 410]"
  :titles="titles"
  unit="requests"
  aria-label="Requests received by month"
  caption="Hover a month for its figure. Cumulative per month, March – October."
>
  <template #head>
    <div class="card__head">
      <div>
        <p class="eyebrow">Requests received</p>
        <div class="stat__value"><span class="stat__n">410</span><span class="stat__delta"><i class="ri-arrow-up-line" aria-hidden="true"></i>13%</span></div>
      </div>
    </div>
  </template>
</EcoAreaChart>
</template>
```

React:

```tsx
<EcoAreaChart
  labels={["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"]}
  data={[210, 248, 232, 301, 288, 344, 362, 410]}
  titles={titles}
  unit="requests"
  ariaLabel="Requests received by month"
  caption="Hover a month for its figure. Cumulative per month, March – October."
  head={
    <div className="card__head">
      <div>
        <p className="eyebrow">Requests received</p>
        <div className="stat__value"><span className="stat__n">410</span><span className="stat__delta"><i className="ri-arrow-up-line" aria-hidden="true"></i>13%</span></div>
      </div>
    </div>
  }
/>
```

### In a card

The same chart, laid out at the card's width.

Vue:

```vue
<script setup lang="ts">
const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
const received = [210, 248, 232, 301, 288, 344, 362, 410];
</script>

<template>
<div class="card">
  <div class="card__body">
    <EcoAreaChart :labels="months" :data="received" unit="requests" :height="172">
      <template #head>
        <div class="card__head">
          <div>
            <p class="eyebrow">Requests received</p>
            <div class="stat__value"><span class="stat__n">410</span><span class="stat__delta"><i class="ri-arrow-up-line" aria-hidden="true"></i>13%</span></div>
          </div>
        </div>
      </template>
    </EcoAreaChart>
  </div>
</div>
</template>
```

React:

```tsx
<div className="card">
  <div className="card__body">
    <EcoAreaChart
      labels={months}
      data={received}
      unit="requests"
      height={172}
      head={
        <div className="card__head">
          <div>
            <p className="eyebrow">Requests received</p>
            <div className="stat__value"><span className="stat__n">410</span><span className="stat__delta"><i className="ri-arrow-up-line" aria-hidden="true"></i>13%</span></div>
          </div>
        </div>
      }
    />
  </div>
</div>
```

### Small multiples

To compare, split into small multiples rather than stacking two gradients; drop the labels and the head at this size.

Vue:

```vue
<script setup lang="ts">
const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
</script>

<template>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
  <EcoAreaChart small title="Blocked" :series-slot="5" :labels="months" :data="[22, 19, 17, 18, 15, 13, 12, 11]" unit="blocked" />
  <EcoAreaChart small title="Awaiting review" :series-slot="2" :labels="months" :data="[30, 28, 33, 31, 36, 34, 38, 41]" unit="waiting" />
</div>
</template>
```

React:

```tsx
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
  <EcoAreaChart small title="Blocked" seriesSlot={5} labels={months} data={[22, 19, 17, 18, 15, 13, 12, 11]} unit="blocked" />
  <EcoAreaChart small title="Awaiting review" seriesSlot={2} labels={months} data={[30, 28, 33, 31, 36, 34, 38, 41]} unit="waiting" />
</div>
```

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

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

One series over time, drawn the way the system's own cards draw it: a smoothed curve, a gradient that fades from 22% to nothing at the baseline, a dot on every point, and a tooltip per point on hover.

You provide the series, the period label and the headline figure; the chart provides the curve, the fade, the dots and the hover layer. The fill says "this is a quantity accumulating" — requests received, storage used — so it belongs to a volume, never to a rate or an average, where the area under the line means nothing.

Lead with the number. The plot carries no y-axis on purpose: the figure and its delta sit above it in a `card__head`, the month labels sit under it with the current one in accent, and the per-point tooltip carries the rest. That is what makes it read as a card rather than a report.

Keep it to one series — two gradients stacked hide each other and invite the reader to compare areas, which nobody can do. When you need to compare, use `LineChart`, or split into small multiples on a shared scale as the third example does, dropping the labels and the head at that size.
