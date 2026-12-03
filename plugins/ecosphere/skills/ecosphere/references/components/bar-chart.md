# Bar chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/bar-chart · Components: `EcoBarChart`

Magnitude compared across periods or categories: flat columns from zero, a small radius at the data end only, a light baseline.

## Examples

### Columns

Every cap carries its value, so the chart needs no y-axis and no gridlines. Hover or focus a column for the change on the month before.

Vue:

```vue
<script setup lang="ts">
const titles = ["March", "April", "May", "June", "July", "August", "September", "October"].map((m) => `${m} 2026`);
</script>

<template>
<EcoBarChart
  :labels="['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']"
  :titles="titles"
  :data="[38, 44, 41, 52, 58, 66, 61, 71]"
  unit="requests closed"
  aria-label="Requests closed by month, March to October 2026"
>
  <template #head>
    <div class="card__head">
      <div>
        <p class="eyebrow">Requests closed</p>
        <div class="stat__value"><span class="stat__n">71</span><span class="stat__delta"><i class="ri-arrow-up-line" aria-hidden="true"></i>16%</span></div>
      </div>
    </div>
  </template>
</EcoBarChart>
</template>
```

React:

```tsx
<EcoBarChart
  labels={["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"]}
  titles={titles}
  data={[38, 44, 41, 52, 58, 66, 61, 71]}
  unit="requests closed"
  ariaLabel="Requests closed by month, March to October 2026"
  head={
    <div className="card__head">
      <div>
        <p className="eyebrow">Requests closed</p>
        <div className="stat__value"><span className="stat__n">71</span><span className="stat__delta"><i className="ri-arrow-up-line" aria-hidden="true"></i>16%</span></div>
      </div>
    </div>
  }
/>
```

### Against last period

The dark line across each column is last year’s figure. The dashed gridlines carry the scale, so the caps stay unlabelled.

Vue:

```vue
<script setup lang="ts">
const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
const titles = ["March", "April", "May", "June", "July", "August", "September", "October"].map((m) => `${m} 2026`);
</script>

<template>
<EcoBarChart
  form="ghost"
  :labels="months"
  :titles="titles"
  :data="[38, 44, 41, 52, 58, 66, 61, 71]"
  :ghost="[31, 35, 44, 39, 47, 52, 58, 60]"
  name="This year"
  ghost-name="Last year"
  unit="closed"
  title="Closed, against last year"
/>
</template>
```

React:

```tsx
<EcoBarChart
  form="ghost"
  labels={months}
  titles={titles}
  data={[38, 44, 41, 52, 58, 66, 61, 71]}
  ghost={[31, 35, 44, 39, 47, 52, 58, 60]}
  name="This year"
  ghostName="Last year"
  unit="closed"
  title="Closed, against last year"
/>
```

### Stacked

Parts of a whole over a few periods, separated by a 2px gap; only the top segment is rounded. The total on each cap, the latest parts in the legend.

Vue:

```vue
<script setup lang="ts">
const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
const titles = ["March", "April", "May", "June", "July", "August", "September", "October"].map((m) => `${m} 2026`);
</script>

<template>
<EcoBarChart
  :labels="months"
  :titles="titles"
  :series="[
    { name: 'Replied', values: [21, 25, 23, 30, 34, 39, 36, 42] },
    { name: 'Awaiting review', values: [12, 13, 13, 16, 17, 19, 18, 21] },
    { name: 'Blocked', values: [5, 6, 5, 6, 7, 8, 7, 8] },
  ]"
  unit="requests"
  title="Requests by outcome"
/>
</template>
```

React:

```tsx
<EcoBarChart
  labels={months}
  titles={titles}
  series={[
    { name: "Replied", values: [21, 25, 23, 30, 34, 39, 36, 42] },
    { name: "Awaiting review", values: [12, 13, 13, 16, 17, 19, 18, 21] },
    { name: "Blocked", values: [5, 6, 5, 6, 7, 8, 7, 8] },
  ]}
  unit="requests"
  title="Requests by outcome"
/>
```

### Horizontal

The form for long category names: nothing is rotated.

Vue:

```vue
<EcoBarChart
  form="horizontal"
  :labels="['Site reliability', 'Platform services', 'Security review', 'Analytics', 'Finance operations', 'Customer support']"
  :data="[31, 27, 22, 19, 12, 8]"
  unit="open"
  title="Open requests by team"
/>
```

React:

```tsx
<EcoBarChart
  form="horizontal"
  labels={["Site reliability", "Platform services", "Security review", "Analytics", "Finance operations", "Customer support"]}
  data={[31, 27, 22, 19, 12, 8]}
  unit="open"
  title="Open requests by team"
/>
```

### Emphasis and a target

October in accent, the other months in s-rest, and the target as a hairline. Only the month the chart is about carries its value.

Vue:

```vue
<script setup lang="ts">
const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
const titles = ["March", "April", "May", "June", "July", "August", "September", "October"].map((m) => `${m} 2026`);
</script>

<template>
<EcoBarChart
  form="emphasis"
  :labels="months"
  :titles="titles"
  :data="[38, 44, 41, 52, 58, 66, 61, 71]"
  :target="60"
  unit="closed"
  aria-label="Requests closed by month, October highlighted, against a target of 60"
/>
</template>
```

React:

```tsx
<EcoBarChart
  form="emphasis"
  labels={months}
  titles={titles}
  data={[38, 44, 41, 52, 58, 66, 61, 71]}
  target={60}
  unit="closed"
  ariaLabel="Requests closed by month, October highlighted, against a target of 60"
/>
```

### Stacked over time, interactive

A year of periods keeps a y-axis and prints only the latest total. Focus a column: the others dim and the ChartTooltip lists every family, top segment first. Chart | Table shows the same figures as rows.

Vue:

```vue
<script setup lang="ts">
const revenue = [
	{ name: "Hardware", values: [31200, 29800, 27400, 30600, 33100, 34800, 32500, 36200, 37900, 35400, 38800, 41200] },
	{ name: "Services", values: [14600, 15200, 13900, 16100, 17400, 16800, 18300, 19100, 18600, 20400, 21300, 22100] },
	{ name: "Support", values: [8200, 8400, 8100, 8900, 9300, 9100, 9800, 10200, 10400, 10600, 11100, 11600] },
];
</script>

<template>
<EcoBarChart
  :labels="['Nov', 'Dec', 'Jan', …, 'Oct']"
  :titles="['November 2025', …, 'October 2026']"
  :series="revenue"
  :value-format="(v) => '$' + v.toLocaleString('en-US')"
  :cap-format="(v) => '$' + (v / 1000).toFixed(1) + 'k'"
  :height="270"
  title="Revenue by product family"
  subtitle="Before tax, November 2025 – October 2026"
>
  <template #actions>
    <div class="seg seg--tight" role="group" aria-label="Show as">
      <button class="on" type="button" aria-pressed="true">Chart</button>
      <button type="button" aria-pressed="false">Table</button>
    </div>
  </template>
</EcoBarChart>
</template>
```

React:

```tsx
const [view, setView] = useState<"chart" | "table">("chart");

<EcoBarChart
  labels={["Nov", "Dec", "Jan", …, "Oct"]}
  titles={["November 2025", …, "October 2026"]}
  series={revenue}
  valueFormat={(v) => "$" + v.toLocaleString("en-US")}
  capFormat={(v) => "$" + (v / 1000).toFixed(1) + "k"}
  height={270}
  title="Revenue by product family"
  subtitle="Before tax, November 2025 – October 2026"
  actions={
    <div className="seg seg--tight" role="group" aria-label="Show as">
      <button className="on" type="button" aria-pressed="true">Chart</button>
      <button type="button" aria-pressed="false" onClick={() => setView("table")}>Table</button>
    </div>
  }
/>
```

### Narrow and empty

At 360px the bands narrow, bars keep 60% of them and labels thin to every other month. With no data the figure is replaced at the chart's height.

Vue:

```vue
<EcoBarChart
  :labels="[]"
  :data="[]"
  title="Revenue by product family"
  subtitle="No data"
  empty-title="No revenue recorded yet"
  empty-text="Columns appear after the first month closes."
/>
```

React:

```tsx
<EcoBarChart
  labels={[]}
  data={[]}
  title="Revenue by product family"
  subtitle="No data"
  emptyTitle="No revenue recorded yet"
  emptyText="Columns appear after the first month closes."
/>
```

## EcoBarChart

BarChart — magnitude compared across periods or categories: flat columns or bars from zero, 60% of the band (at most 64 units), a 3px radius on the data end only, a strong baseline. Forms: `columns` (values on the caps, no axis), `ghost` (against last period, with a scale), `stacked` (parts of a whole; with a y-axis past eight periods), `horizontal` (long names) and `emphasis` (one bar in accent, the rest `s-rest`, optionally against a `target`). Label the caps or keep the axis, never both. Hover or focus a band for its ChartTooltip.

**Vue** · `import { EcoBarChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` (required) | `string[]` | — | Period or category labels on the axis ("Mar", "Site reliability"). |
| `data` | `(number \| null)[]` | `[]` | One series: a value per label. |
| `series` | `ChartSeries[]` | — | Stacked series, bottom segment first (largest at the bottom). |
| `form` | `BarChartForm` | `"columns"` | Defaults to `stacked` when `series` is given, else `columns`. |
| `ghost` | `(number \| null)[]` | — | Last period's values for the `ghost` form. |
| `name` | `string` | `"This year"` | Legend name of this period (`ghost` form). |
| `ghostName` | `string` | `"Last year"` | Legend name of the ghost line. |
| `current` | `string \| number` | `latest` | Highlighted label (index or label text): `xl on`, and the emphasised bar. Defaults to the latest. |
| `target` | `number` | — | A target hairline with its label. |
| `targetLabel` | `string` | — |  |
| `titles` | `string[]` | — | Long period names for the tooltip and the hit labels ("October 2026"). Default: `labels`. |
| `unit` | `string` | — | Unit after the figure: "requests closed", "open". |
| `valueFormat` | `ChartFormat` | — | Formats every figure in the tooltip and the hit labels. |
| `capFormat` | `ChartFormat` | — | Formats cap labels and legend values (e.g. "$74.9k"). Default: `valueFormat`. |
| `tickFormat` | `ChartFormat` | — | Formats y ticks. Default: `capFormat`. |
| `axis` | `boolean` | `undefined` | Show a y-axis with dashed gridlines. Default: on for `ghost`, and for `stacked` past 8 periods. |
| `height` | `number` | — | viewBox height (px at the measured width). Default 234; horizontal grows with the rows. |
| `width` | `number` | — | Fix the viewBox width instead of measuring the frame. |
| `nameWidth` | `number` | `132` | Space for the names in the horizontal form. |
| `total` | `number` | — | Denominator for the share in the horizontal form. Default: the sum of `data`. |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — | Label of the svg group. Each band's hit area has its own complete label. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` |  |
| `emptyText` | `string` | `"Bars appear once the first period has a value."` |  |
| `tooltip` | `((index: number) => ChartTooltipData)` | — | Override the tooltip card for a band. |
| `pointLabel` | `((index: number) => string)` | — | Override the hit area's label for a band. |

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

**React** · `import { EcoBarChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` (required) | `string[]` | — | Period or category labels on the axis ("Mar", "Site reliability"). |
| `data` | `(number \| null)[]` | `[]` | One series: a value per label. |
| `series` | `ChartSeries[]` | — | Stacked series, bottom segment first (largest at the bottom). |
| `form` | `BarChartForm` | `"columns"` | Defaults to `stacked` when `series` is given, else `columns`. |
| `ghost` | `(number \| null)[]` | — | Last period's values for the `ghost` form. |
| `name` | `string` | `"This year"` | Legend name of this period (`ghost` form). |
| `ghostName` | `string` | `"Last year"` | Legend name of the ghost line. |
| `current` | `number \| string` | `latest` | Highlighted label (index or label text): `xl on`, and the emphasised bar. Defaults to the latest. |
| `target` | `number` | — | A target hairline with its label. |
| `targetLabel` | `string` | — | A target hairline with its label; the tooltip gives the distance from it. |
| `titles` | `string[]` | — | Long period names for the tooltip and the hit labels ("October 2026"). Default: `labels`. |
| `unit` | `string` | — | Unit after the figure: "requests closed", "open". |
| `valueFormat` | `ChartFormat` | — | Formats every figure in the tooltip and the hit labels. |
| `capFormat` | `ChartFormat` | — | Formats cap labels and legend values (e.g. "$74.9k"). Default: `valueFormat`. |
| `tickFormat` | `ChartFormat` | — | Formats y ticks. Default: `capFormat`. |
| `axis` | `boolean` | `undefined` | Show a y-axis with dashed gridlines. Default: on for `ghost`, and for `stacked` past 8 periods. |
| `height` | `number` | `234 / measured` | viewBox height (px at the measured width). Default 234; horizontal grows with the rows. |
| `width` | `number` | `234 / measured` | Fix the viewBox width instead of measuring the frame. |
| `nameWidth` | `number` | `132` | Space for the names in the horizontal form. |
| `total` | `number` | — | Denominator for the share in the horizontal form. Default: the sum of `data`. |
| `title` | `string` | — | chart__head and a closing chart__sub. Slots head, actions and footer override them. |
| `subtitle` | `string` | — | chart__head and a closing chart__sub. Slots head, actions and footer override them. |
| `caption` | `string` | — | chart__head and a closing chart__sub. Slots head, actions and footer override them. |
| `ariaLabel` | `string` | — | Label of the svg group. Each band's hit area has its own complete label. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` | chart__empty at the chart's height when there is no data. |
| `emptyText` | `string` | `"Bars appear once the first period has a value."` | chart__empty at the chart's height when there is no data. |
| `tooltip` | `(index: number) => ChartTooltipData` | — | Override the tooltip card for a band. |
| `pointLabel` | `(index: number) => string` | — | Override the hit area's label for a band. |
| `onActiveChange` | `(index: number \| null) => void` | — | The band under the pointer or focus, or `null` when none. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Magnitude compared across periods or categories, drawn as flat blue columns or bars on a quiet frame: solid fills, a small radius at the data end only, a light baseline, and the value or the scale only where it helps the reader.

You provide the periods or categories, their values and the headline figure. The chart provides the bands, the bars, the baseline, the labels or the scale, and the hover and focus layer with its `ChartTooltip`. Bars always grow from zero: a truncated baseline exaggerates every difference above it, and it is the one distortion readers never catch.

Forms. Each answers a different question:

- **Columns.** How much, period by period. Every cap carries its value in `barval`, so the chart needs no y-axis and no gridlines: one baseline, the columns and their labels.
- **Against last period.** Better or worse than last time. A `ghost` line in `--text-primary` crosses each column at the height last period reached, 6 units wider than the bar on each side. The y-axis and dashed `grid` lines carry the scale, so the caps stay unlabelled, and the legend names "This year" (a `legend__sw`) and "Last year" (a `legend__key` in `--text-primary`).
- **Stacked.** Parts of a whole over time. Segments take `s1`, `s2` and `s3` (`--cat-1` to `--cat-3`), largest at the bottom and in the same order in every column, separated by a 2px gap in the surface, never a stroke. Keep it to three or four segments: past that the middle segments have no shared baseline and stop being comparable. Print the total on each cap and give the latest period's parts in the legend.
- **Horizontal.** The form for long category names. The name sits left of the bar in `barname`, right-aligned by the stylesheet; the value sits after the tip in `barval barval--end`; nothing is rotated. A vertical `ax ax--strong` line marks zero.
- **Emphasis with a target.** One bar in `--accent`, the rest in `s-rest` (`--p1`, the lightest blue of the ramp), and the number they are judged against as a `target` hairline with its `targetl` label. Only the emphasised bar carries its value. This is usually the honest answer to "make this chart clearer".
- **Stacked over time, interactive.** The stacked form for a year or more of periods, when the reader needs every part of one period and not only the total. It keeps a y-axis: ticks step by a "nice" amount (1, 2, 2.5 or 5 times a power of ten, about four steps) over dashed `grid` lines, and only the latest total is printed, on its cap. Month labels thin to the width, counted back from the latest so it always shows. A `Segmented` Chart | Table toggle gives the same figures as a table.

Style:

- **Fills.** Solid, with no gradient, no rail or track behind the bar, and no halo or shadow. One series takes `--accent` (`s1` on the `svg`) or one step of the `--p` ramp; the bars are already told apart by position, so do not colour them one by one. Stacked or grouped series take `s1`, `s2` and `s3`.
- **Shape.** A 3px radius on the data end only: the top of a column, the right end of a horizontal bar, the bottom of a bar below zero. The end on the baseline is square. In a stack only the top segment is rounded.
- **Width.** A bar is 60% of its band and at most 64 units wide, so a row of columns reads as a group rather than as posts in a fence, and a short series does not turn into blocks.
- **Frame.** The baseline is `ax ax--strong`. Gridlines are `grid`, 1px dashed `--border`. Draw no vertical axis line and no tick marks: the `ytick` labels are enough.
- **Text.** Axis text is `--text-secondary`, 12px for `xl` and 11.5px for `ytick`, above 4.5:1 on `--surface`. The stylesheet centres `xl` on its column, so set only its `x`. The current period's label takes `xl on`, in `--accent`. Values (`barval`) are `--text-primary` at 12px in `--font-num`; a value set inside a filled bar takes `barval--in`.

Label the caps and drop the y-axis, or keep the axis and drop the caps: doing both prints every number twice. Sort by value unless the categories carry an order of their own (months, sizes, a scale).

Markup. A `chart` (or a `card`) holds the head, then a `chart__fig` with the `svg.plot` and a closed `ctip` after it. The `svg` takes `role="group"` and a label. Inside it, in this order:

- when the form has a scale, a `g` with `aria-hidden="true"` holding one `grid` line and `ytick` label per tick;
- one `g.pt` per period or category, holding its `path.bar` (or a `g.s1`, `g.s2` and `g.s3` with one `path.bar` each), any `ghost` or `barval`, and a `rect.hit` that covers the whole band at the full plot height;
- the `xl` labels, with `aria-hidden="true"`;
- the `target` and `targetl` when there is a target, then the `ax ax--strong` baseline.

States:

- **Hover and focus.** Hovering a `pt`, focusing its `hit`, or setting `on` on it dims the bars, ghosts and values of every other `pt` to 45%. The focused hit area takes a 2px `--border-focus` stroke around the whole band.
- **Tooltip open.** The `ctip` opens beside the bar and adds what the cap does not show: the change on the period before, last year and the change, every part of a stack, the share of the total, or the distance from the target.
- **Narrow.** At 360px the bands narrow, the bars keep 60% of them, and period labels thin to every second or third.
- **No data.** Replace the figure with `chart__empty` at the chart's height, so the card does not jump, and say what has to happen before bars appear.

Use it to compare amounts: per period, per category, or the parts of a total over a few periods. Do not use it for a value held until it changes (use `StepLineChart`), for a measurement sampled many times (use `LineChart` or `AreaChart`), for two opposed amounts in each period (use `DivergingBarChart`), or for one share of a whole (use a meter or `DonutChart`).

Accessibility. Follow the `ChartTooltip` contract. Each `rect.hit` takes `tabindex="0"`, `role="img"` and an `aria-label` that states every figure in its card, for example "October 2026: 71 requests closed, up 10 on September." The `svg` is a labelled group so the hit areas stay reachable, and the axis, labels and values are `aria-hidden`. Hovering or focusing a column sets `on` on its `pt`; Escape closes the card. Nothing is carried by colour alone: stacked parts are named in the legend, the card and the label, and the emphasised bar is also the only one with a value. Offer a Chart | Table toggle wherever the reader needs exact figures for many periods.
