# Step line chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/step-line-chart · Components: `EcoStepLineChart`

A value that holds until it changes — a price, a rate, a tier — drawn step-after with a hollow marker and its value at each change.

## Examples

### By effective date

x is proportional to time, so a long gap between changes reads as a long flat. A fall puts its label below the marker.

Vue:

```vue
<EcoStepLineChart
  :points="[
    { date: '2021-03-01', value: 10.8 },
    { date: '2022-01-01', value: 11.4 },
    { date: '2023-04-01', value: 12.1 },
    { date: '2023-11-01', value: 11.6 },
    { date: '2024-07-01', value: 12.4 },
    { date: '2025-02-01', value: 13.2 },
    { date: '2026-01-01', value: 12.9 },
  ]"
  :value-format="(v) => '$' + v.toFixed(2)"
  unit="per unit"
  axis-label="USD per unit"
  title="Price per unit"
  subtitle="Every agreed change, placed by effective date"
/>
```

React:

```tsx
<EcoStepLineChart
  points={[
    { date: "2021-03-01", value: 10.8 },
    { date: "2022-01-01", value: 11.4 },
    { date: "2023-04-01", value: 12.1 },
    { date: "2023-11-01", value: 11.6 },
    { date: "2024-07-01", value: 12.4 },
    { date: "2025-02-01", value: 13.2 },
    { date: "2026-01-01", value: 12.9 },
  ]}
  valueFormat={(v) => "$" + v.toFixed(2)}
  unit="per unit"
  axisLabel="USD per unit"
  title="Price per unit"
  subtitle="Every agreed change, placed by effective date"
/>
```

### By version

When the dates cannot be trusted, space by version, title the axis “Version” and say so in the sub-title.

Vue:

```vue
<EcoStepLineChart
  :points="[8, 8.5, 8.25, 9.1, 9.6, 9.4].map((value) => ({ value }))"
  :value-format="(v) => '$' + v.toFixed(2)"
  unit="per seat"
  axis-label="USD per seat"
  title="Price per seat"
  subtitle="By contract version, evenly spaced: the dates are not known"
/>
```

React:

```tsx
<EcoStepLineChart
  points={[8, 8.5, 8.25, 9.1, 9.6, 9.4].map((value) => ({ value }))}
  valueFormat={(v) => "$" + v.toFixed(2)}
  unit="per seat"
  axisLabel="USD per seat"
  title="Price per seat"
  subtitle="By contract version, evenly spaced: the dates are not known"
/>
```

### One point, narrow and empty

A single marker and its value with no line; at 360px the labels thin and the markers stay.

Vue:

```vue
<EcoStepLineChart :points="[{ date: '2026-01-01', value: 12.9 }]" … />
<EcoStepLineChart :points="[]" empty-text="The line starts when the first price takes effect." />
```

React:

```tsx
<EcoStepLineChart points={[{ date: "2026-01-01", value: 12.9 }]} … />
<EcoStepLineChart points={[]} emptyText="The line starts when the first price takes effect." />
```

## EcoStepLineChart

StepLineChart — a value that holds until it changes (a price, a rate, a tier), drawn step-after: flat while it applies, a vertical where it changed, a hollow marker with its value at each change. Placed by effective date when every point has a `date` (x proportional to time), otherwise evenly by version. The y axis does not start at zero; it is padded by 40% of the range, never less than 8% of the highest value. Labels thin to the width; every value stays in the tooltip.

**Vue** · `import { EcoStepLineChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `points` (required) | `StepPoint[]` | — | Each an effective date (or a version) and the value from then on. |
| `unit` | `string` | — | Unit after the value: "per unit". |
| `axisLabel` | `string` | — | Axis unit at the top left: "USD per unit". |
| `xTitle` | `string` | `"Effective date" / "Version"` | Axis title at the bottom left. Default: "Effective date" or "Version". |
| `valueFormat` | `ChartFormat` | — | Value labels, ticks, tooltip and hit labels. |
| `height` | `number` | — |  |
| `width` | `number` | — |  |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `emptyTitle` | `string` | `"No changes yet"` |  |
| `emptyText` | `string` | `"The line starts once the first price takes effect."` |  |
| `tooltip` | `((index: number) => ChartTooltipData)` | — | Override the card for a point. |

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

**React** · `import { EcoStepLineChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `points` (required) | `StepPoint[]` | — | Each an effective date (or a version) and the value from then on. |
| `unit` | `string` | — | Unit after the value: "per unit". |
| `axisLabel` | `string` | — | Axis unit at the top left: "USD per unit". |
| `xTitle` | `string` | `"Effective date" / "Version"` | Axis title at the bottom left. Default: "Effective date" or "Version". |
| `valueFormat` | `ChartFormat` | — | Value labels, ticks, tooltip and hit labels. |
| `height` | `number` | `228 / measured` | viewBox size. Labels thin to the measured width. |
| `width` | `number` | `228 / measured` | viewBox size. Labels thin to the measured width. |
| `title` | `string` | — | Head, closing chart__sub and the svg label. |
| `subtitle` | `string` | — | Head, closing chart__sub and the svg label. |
| `caption` | `string` | — | Head, closing chart__sub and the svg label. |
| `ariaLabel` | `string` | — | Head, closing chart__sub and the svg label. |
| `emptyTitle` | `string` | `"No changes yet"` | chart__empty when there are no points. |
| `emptyText` | `string` | `"The line starts once the first price takes effect."` | chart__empty when there are no points. |
| `tooltip` | `(index: number) => ChartTooltipData` | — | Override the card for a point. |
| `onActiveChange` | `(index: number \| null) => void` | — | The change under the pointer or focus, or `null` when none. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A value that holds until it changes — a price, a rate, a tier — drawn as a step-after line: flat while the value applies, a vertical step where it changed, and a hollow marker with its value at each change.

You provide the points (each an effective date or a version, and a value), the unit and how to format it. The chart provides the scale, the steps, the markers, where each label goes and which labels fit, and the hover layer.

Markup. A `chart` with a `chart__head` and `chart__fig`. The `svg` has `role="group"` and a label. Inside it:

- a `g` with `aria-hidden="true"` holding the unit as `ax__lbl` at the top left, one `ax` grid line and `ax__t ax__t--y` label per tick, the `ax__t ax__t--x` labels under the points, and the axis title as `ax__lbl` at the bottom left ("Effective date" or "Version");
- a `g.s1` holding `path.mk-line` and, for each point, a `g` with `circle.mk-dot.mk-dot--hollow`, `text.mk-val` and `rect.mk-hit`.

The path is step-after: `M x0,y0 H x1 V y1 H x2 V y2 …`, so each value runs flat to the next change and then steps. A `ctip` follows the `svg`.

Lay the chart out at the frame's measured width — a `ResizeObserver` on `chart__fig`, with a `viewBox` as wide as the frame — so type stays at its set size and the label thinning works from the real width. The preview's fixed `viewBox`es are snapshots of that layout at about 950px and at 360px.

Position on the x axis. By effective date, x is proportional to time, so a long gap between changes reads as a long flat. When versions have no dates you can trust, space the points evenly by version, title the axis "Version" and say so in the sub-title, so nobody reads the spacing as time. The first and last points sit 28 units inside the plot so their centred labels never spill.

Scale. The y axis does not start at zero; a price rarely does. It is padded by 40% of the range, but never by less than 8% of the highest value, so a 1% change cannot fill the plot and look like a crisis. Ticks sit at the lowest, middle and highest values when placed by date, and only at the lowest and highest when placed by version, because there every point is labelled.

Labels. A value label sits 12 units above its marker. On a fall it sits 20 units below instead: the step arrives from above, and a label on top would sit on the vertical. Labels thin to the width. The first and last are always kept; a middle label is kept only when it is at least 52 units from the last kept label and from the end (46 at narrow widths). The x labels thin the same way at 64 units for dates and 28 for versions. A thinned point keeps its marker, and its value is always in the tooltip and the table.

Colour. One series takes slot `s1`. `mk-dot--hollow` fills the marker with `--surface` and strokes it in the line's colour; the point that is open (`on`) fills solid.

Interaction. Follow the `ChartTooltip` contract. Each point's `rect.mk-hit` spans from halfway to the previous point to halfway to the next, at the full plot height, with `tabindex="0"`, `role="img"` and a label such as "From 1 November 2023: $11.60 per unit, down $0.50 from $12.10." The card shows the period as its title, the value with its unit as the total, one row for the change in money and per cent, and a note: "Held until …", or "Current price" on the last point.

States:

- **By effective date** and **by version**, as above.
- **Narrow.** At 360px the value and date labels thin out; the markers stay.
- **One point.** A single marker and its value, with no line.
- **No data.** Replace the figure with `chart__empty` at the chart's height and say when the line will start.

Use it for a value set by decision and held: prices, rates, limits, plan tiers. Do not use it for a measurement sampled over time, such as traffic or temperature; that changes between samples, so use `LineChart`, which joins the points directly. Do not overlay several step lines: their verticals interleave and become unreadable. Use small multiples on a shared scale, or a table.

Accessibility. The decorative axis is hidden; each change is one focusable hit area whose label gives the date, the value and the change. The Chart | Table toggle lists every change with its date, value and difference. Rises and falls are carried by position and by the signed change in words, never by colour.
