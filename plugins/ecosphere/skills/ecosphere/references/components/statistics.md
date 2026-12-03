# Statistics

Group: Data display · Docs: https://ecosphere.dev/docs/data/statistics · Components: `EcoStat`, `EcoKpi`, `EcoValueChange`

The figures a dashboard leads with: an eyebrow, a value with its delta, a segmented bar and its legend — and KPI tiles.

## Examples

### Stat

Lead with the number, not a chart. Step through the periods: the delta follows the direction.

Vue:

```vue
<EcoStat label="Requests closed" :value="18" delta="32%" trend="up">
  <template #actions>
    <div class="wknav">
      <button class="iconbtn iconbtn--sm" type="button" aria-label="Previous period" @click="prev">
        <i class="ri-arrow-left-s-line" aria-hidden="true"></i></button>
      <span class="rangebtn">This week</span>
      <button class="iconbtn iconbtn--sm" type="button" aria-label="Next period" :disabled="isLatest" @click="next">
        <i class="ri-arrow-right-s-line" aria-hidden="true"></i></button>
    </div>
  </template>
</EcoStat>
```

React:

```tsx
<EcoStat
  label="Requests closed"
  value={18}
  delta="32%"
  trend="up"
  actions={
    <div className="wknav">
      <button className="iconbtn iconbtn--sm" type="button" aria-label="Previous period" onClick={prev}>
        <i className="ri-arrow-left-s-line" aria-hidden="true"></i></button>
      <span className="rangebtn">This week</span>
      <button className="iconbtn iconbtn--sm" type="button" aria-label="Next period" disabled={isLatest} onClick={next}>
        <i className="ri-arrow-right-s-line" aria-hidden="true"></i></button>
    </div>
  }
/>
```

### Segbar and legend

The parts of one figure, coloured by the magnitude ramp.

Vue:

```vue
<EcoStat :segments="[
  { label: 'Responded', value: 45 },
  { label: 'Awaiting review', value: 31 },
  { label: 'No response', value: 24 },
]" />
```

React:

```tsx
<EcoStat
  segments={[
    { label: "Responded", value: 45 },
    { label: "Awaiting review", value: 31 },
    { label: "No response", value: 24 },
  ]}
/>
```

### KPI grid

Icon, value, toned delta, helper. Returns going down is good: the tone follows the judgement.

Vue:

```vue
<div class="kpis">
  <EcoKpi label="Revenue in May" icon="money-dollar-circle-line" value="$4.82M"
    delta="Up 6.1%" vs="vs April" judgement="good" hint="All product lines, before tax" />
  <EcoKpi label="Average order value" icon="shopping-bag-line" value="$86.40"
    delta="Down 4.5%" trend="down" vs="vs April" judgement="bad" hint="Across 55,790 orders · online and in store" />
  <EcoKpi label="Returns, last 12 months" icon="refresh-line" value="$1.21M"
    delta="Down 8.2%" trend="down" vs="vs the prior 12 months" judgement="good" hint="Refunds and exchanges" />
  <EcoKpi label="Units in stock" icon="box-3-line" value="18,420" delta="Up 2.0%" vs="vs April" hint="Six warehouses" />
</div>
```

React:

```tsx
<div className="kpis">
  <EcoKpi label="Revenue in May" icon="money-dollar-circle-line" value="$4.82M"
    delta="Up 6.1%" vs="vs April" judgement="good" hint="All product lines, before tax" />
  <EcoKpi label="Average order value" icon="shopping-bag-line" value="$86.40"
    delta="Down 4.5%" trend="down" vs="vs April" judgement="bad" hint="Across 55,790 orders · online and in store" />
  <EcoKpi label="Returns, last 12 months" icon="refresh-line" value="$1.21M"
    delta="Down 8.2%" trend="down" vs="vs the prior 12 months" judgement="good" hint="Refunds and exchanges" />
  <EcoKpi label="Units in stock" icon="box-3-line" value="18,420" delta="Up 2.0%" vs="vs April" hint="Six warehouses" />
</div>
```

### KPI states

Loading, unchanged, and nothing to compare — never “0%” for a comparison that does not exist.

```vue
<EcoKpi label="Revenue in June" icon="money-dollar-circle-line" loading />
<EcoKpi label="Active stores" icon="store-2-line" value="42" delta="Unchanged" trend="flat" vs="vs April" hint="Open at least one day in May" />
<EcoKpi label="Revenue, last 12 months" icon="line-chart-line" value="$52.6M" hint="No earlier 12 months stored to compare with" />
```

### Value change

Old value struck through, the new one, a signed badge; a screen reader hears one sentence.

```vue
<EcoValueChange from="12.40" to="13.10" change="+5.6%" label="From 12.40 to 13.10, up 5.6%" />
<EcoValueChange from="9.80" to="9.49" change="−3.2%" label="From 9.80 to 9.49, down 3.2%" />
<EcoValueChange to="4.50" change="No change" label="4.50, unchanged" />
<EcoValueChange from="3.4 days" to="2.9 days" change="−14.7%" tone="success"
  label="Average delivery time from 3.4 to 2.9 days, down 14.7%, an improvement" />
```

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

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The figures a dashboard leads with: an eyebrow, a value with its delta, a segmented bar and its legend.

You provide the label, the value, the change and the segments; the component provides the pairing, the tabular figures and the period control beside them. Every number here takes `--font-num` — a figure never wears the display face, at any size — and the value stays proportional while a column of numbers in a table stays tabular.

Lead with the number, not a chart: a single current value is a stat, and a one-bar bar chart is a stat that took up more room. Say what the delta is measured against ("vs last week") or leave it off, and colour it by direction only where up and down actually mean better and worse. For the shape of the same data over time reach for `LineChart`, for its parts `PieChart` or `DonutChart`, and for a comparison across categories `BarChart`.

## KPI tile

`card kpi` is one headline figure on its own card, and `kpis` lays several of them out in a row of equal-height tiles.

You provide the label, an icon name, the formatted value, the comparison and the helper text. The component provides the label row, the value type, the delta tones, the helper's place at the foot of the tile and the grid.

Markup. Inside `card kpi`, put `kpi__top` holding the `kpi__l` label and a decorative `kpi__ico` RemixIcon (`aria-hidden="true"`, in `--accent-quiet`), then the value in `kpi__v` (30px `--font-num`), then an optional `kpi__d` delta, then the `kpi__h` helper. Format the value before it reaches the tile ("$4.82M", "18,420"); the tile does not abbreviate.

- **Delta.** Write it as an arrow and words: `<i class="ri-arrow-up-line" aria-hidden="true"></i>Up 6.1%<span class="kpi__vs">vs April</span>`. The arrow and the word ("Up", "Down", "Unchanged") carry the direction, and `kpi__vs` names what it is measured against. The delta is neutral (`--text-secondary`) by default. Add `kpi__d--good` (`--success`) or `kpi__d--bad` (`--danger`) only where the direction is a judgement. The tone follows the judgement, not the arrow: returns going down take `kpi__d--good` with a down arrow, and units in stock going up stay neutral. Use `ri-arrow-right-line` with "Unchanged".
- **Nothing to compare.** Leave `kpi__d` out and say why in the helper ("No earlier 12 months stored to compare with"). Never show "0%" or a dash for a comparison that does not exist.
- **Helper.** `kpi__h` is free text in `--text-muted` at 12px: scope, split or source. It takes `margin-top:auto`, so helpers line up along the bottom of a row of tiles. Keep anything a reader must act on out of it.
- **Loading.** Keep the label and icon so the reader knows what is coming, set `aria-busy="true"` on the tile, put `skel kpi__sk kpi__sk--v`, `skel kpi__sk kpi__sk--d` and `skel kpi__sk kpi__sk--h` where the value, delta and helper go, and add `<span class="sr">Loading</span>`. The shimmer stops under `prefers-reduced-motion`, as all `skel` does.

Grid. `kpis` is `repeat(auto-fit,minmax(min(100%,220px),1fr))` with `--gap-card` between tiles. Tiles stretch to the tallest in their row, so values and helpers align. Four fit in a row at about 1000px; narrower, they wrap to three, two and one without a media query, and a row of fewer than four fills the width.

Use `kpis` where a dashboard opens on several figures side by side. Keep `stat` for a single figure with its period control in a `card__head`. Past about eight tiles, the page is a table of numbers; use `Table` instead.

Accessibility. The `kpi__l` label is the tile's name. Where a tile is a region of its own, make the label a heading (`h3.kpi__l`) or point `aria-labelledby` at it. The icon is decorative. Colour never carries the delta alone: there is always an arrow and a word.

## Value change

`vchange` shows one value moving from before to after: the old value struck through, an arrow, the new value and a signed percentage badge.

You provide the two formatted values, the signed change and the sentence a screen reader hears. The component provides the row: `vchange__old` struck through in `--text-secondary`, a `vchange__arr` arrow in `--text-muted`, `vchange__new` in `--text-primary` at weight 500, and a `badge` sized to the row.

Markup. Make every visual part `aria-hidden="true"` and start the row with a `.sr` sentence: "From 12.40 to 13.10, up 5.6%". Strike-through and arrows are not announced reliably, so the sentence is what a screen reader reads; build it from the same values as the visual row. Sign the badge: "+5.6%", or "−3.2%" with a true minus sign (U+2212).

- **Unchanged.** Drop the old value and the arrow, show the value with a "No change" badge, and read it as "4.50, unchanged". Striking out a value equal to its replacement says something changed.
- **No earlier value.** Show the new value with a "New" badge rather than a percentage of zero.
- **Tone.** The badge is `badge--neutral` by default, because a price going up is neither good nor bad in itself. Use `badge--success` or `badge--danger` only where up or down is plainly better or worse, and then say so in the sentence ("down 14.7%, an improvement").

List. `ul.vchanges` stacks several changes with a rule between them. Each `li` holds a `vchanges__t` heading, the `vchange` row and a `caption` with the unit and when it takes effect. The row wraps on narrow screens. Use it for price revisions and rate cards; past about eight changes, or where readers need to sort them, use a `Table` with the `vchange` row in a cell.
