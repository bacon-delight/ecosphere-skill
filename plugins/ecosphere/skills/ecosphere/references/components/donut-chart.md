# Donut chart

Group: Charts · Docs: https://ecosphere.dev/docs/charts/donut-chart · Components: `EcoDonutChart`

A pie with its middle given back: the same part-to-whole reading, plus room for the total the slices add up to.

## Examples

### Donut with a total

The centre figure takes --font-num like every other number, and it is never a decoration.

Vue:

```vue
<EcoDonutChart
  :data="[
    { label: 'Replied', value: 38 },
    { label: 'Awaiting review', value: 24 },
    { label: 'Closed', value: 19 },
    { label: 'Blocked', value: 12 },
    { label: 'Draft', value: 7 },
  ]"
  center-label="Requests"
  title="Requests by outcome"
  subtitle="August"
/>
```

React:

```tsx
<EcoDonutChart
  data={[
    { label: "Replied", value: 38 },
    { label: "Awaiting review", value: 24 },
    { label: "Closed", value: 19 },
    { label: "Blocked", value: 12 },
    { label: "Draft", value: 7 },
  ]}
  centerLabel="Requests"
  title="Requests by outcome"
  subtitle="August"
/>
```

### One ratio

Pick the donut over a meter when the remainder matters as much as the used part; the remainder takes s-rest.

Vue:

```vue
<EcoDonutChart
  :data="[{ label: 'Used', value: 360 }, { label: 'Remaining', value: 140, slot: 'rest' }]"
  total="72%"
  center-label="of 500"
  legend-value="value"
  :size="200"
  title="Plan usage"
  subtitle="Resets on the 1st"
/>
```

React:

```tsx
<EcoDonutChart
  data={[{ label: "Used", value: 360 }, { label: "Remaining", value: 140, slot: "rest" }]}
  total="72%"
  centerLabel="of 500"
  legendValue="value"
  size={200}
  title="Plan usage"
  subtitle="Resets on the 1st"
/>
```

## EcoDonutChart

DonutChart — a pie with its middle given back: the same part-to-whole reading plus the total the slices add up to (or the one ratio the ring is about) in `donut__n`, with its label in `donut__l`. Six slices at most, never for comparing close values, always a legend with numbers. For a single ratio against a limit, pass two slices and give the remainder `slot: "rest"`.

**Vue** · `import { EcoDonutChart } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `ChartSlice[]` | — | Label, value and optional slot per slice (six at most). |
| `total` | `string \| number` | `the sum` | The figure in the hole. Default: the sum of the slices. |
| `centerLabel` | `string` | — | The small caps line under it: "Requests", "of 500". |
| `size` | `number` | `220` | viewBox size. |
| `sort` | `boolean` | `true` | Largest first, clockwise from twelve o'clock. |
| `legendValue` | `"value" \| "percent"` | `"percent"` | The number beside each legend label. |
| `valueFormat` | `ChartFormat` | — | Formats values and the default total. |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `caption` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` |  |
| `emptyText` | `string` | `"The ring appears once there is something to split."` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `head` | — |  |
| `actions` | — |  |
| `footer` | — |  |

**React** · `import { EcoDonutChart } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `ChartSlice[]` | — | Label, value and optional slot per slice (six at most). |
| `total` | `string \| number` | `the sum` | The figure in the hole. Default: the sum of the slices. |
| `centerLabel` | `string` | — | The small caps line under it: "Requests", "of 500". |
| `size` | `number` | `220` | viewBox size. |
| `sort` | `boolean` | `true` | Largest first, clockwise from twelve o'clock. |
| `legendValue` | `"percent" \| "value"` | `"percent"` | The number beside each legend label. |
| `valueFormat` | `ChartFormat` | — | Formats values and the default total. |
| `title` | `string` | — | Head and the svg label. |
| `subtitle` | `string` | — | Head and the svg label. |
| `caption` | `string` | — | Head and the svg label. |
| `ariaLabel` | `string` | — | Head and the svg label. |
| `legend` | `boolean` | `true` |  |
| `emptyTitle` | `string` | `"No data yet"` | chart__empty when nothing has a value. |
| `emptyText` | `string` | `"The ring appears once there is something to split."` | chart__empty when nothing has a value. |
| `head` | `ReactNode` | — | Replaces the whole head (title, sub-title and actions). |
| `actions` | `ReactNode` | — | Beside the title in `chart__head`: a Chart \| Table toggle, a menu. |
| `footer` | `ReactNode` | — | After the legend and the caption. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A pie with its middle given back: the same part-to-whole reading, plus room for the total the slices add up to.

You provide the categories, their values and the figure for the hole; the chart provides the ring, the slot colours and the legend. The centre figure takes `--font-num` like every other number in the system, and it should be the total or the one ratio the ring is about — never a decoration.

Everything true of `PieChart` is true here: six slices at most, never for comparing close values, always a legend with numbers. The donut earns its hole only if you fill it with something worth reading. For a single ratio against a limit, this or a meter both work — pick the donut when the remainder matters as much as the used part.
