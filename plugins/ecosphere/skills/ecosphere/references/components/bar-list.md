# Bar list

Group: Charts · Docs: https://ecosphere.dev/docs/charts/bar-list · Components: `EcoBarList`

A ranked list of named values: a two-line label, the value, its share of the total and a bar scaled to the largest item.

## Examples

### Top 5 of 9, with share and Show all

The order is the ranking, so it is a real ol. The share column is of the whole month, including the rows not shown.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const lines = [
	{ name: "Kitchenware", detail: "412 products · 18,240 orders", value: 1.84, display: "$1.84M", share: "38.2%" },
	{ name: "Outdoor furniture", detail: "96 products · 4,310 orders", value: 1.12, display: "$1.12M", share: "23.2%" },
	{ name: "Lighting", detail: "188 products · 9,870 orders", value: 0.74, display: "$0.74M", share: "15.4%" },
	{ name: "Textiles", detail: "240 products · 11,020 orders", value: 0.52, display: "$0.52M", share: "10.8%" },
	{ name: "Garden tools", detail: "131 products · 5,460 orders", value: 0.31, display: "$0.31M", share: "6.4%" },
	{ name: "Tableware", detail: "88 products · 3,150 orders", value: 0.14, display: "$0.14M", share: "2.9%" },
	{ name: "Storage", detail: "64 products · 2,410 orders", value: 0.08, display: "$0.08M", share: "1.7%" },
	{ name: "Cleaning", detail: "52 products · 2,980 orders", value: 0.05, display: "$0.05M", share: "1.0%" },
	{ name: "Gift cards", detail: "6 products · 1,120 orders", value: 0.02, display: "$0.02M", share: "0.4%" },
];
const expanded = ref(false);
</script>

<template>
<section class="card" aria-labelledby="plT">
  <div class="card__head"><div>
    <h3 class="card-title" id="plT">Revenue by product line, May</h3>
    <p class="caption">Before tax. Shares are of all revenue in the month.</p>
  </div></div>
  <div class="card__body">
    <EcoBarList v-model:expanded="expanded" :items="lines" :limit="5" noun="product lines" />
  </div>
</section>
</template>
```

React:

```tsx
const [expanded, setExpanded] = useState(false);

<section className="card" aria-labelledby="plT">
  <div className="card__head"><div>
    <h3 className="card-title" id="plT">Revenue by product line, May</h3>
    <p className="caption">Before tax. Shares are of all revenue in the month.</p>
  </div></div>
  <div className="card__body">
    <EcoBarList expanded={expanded} onExpandedChange={setExpanded} items={lines} limit={5} noun="product lines" />
  </div>
</section>
```

### Each row a link

Link the name only, not the value or the bar.

Vue:

```vue
<EcoBarList :items="[
  { name: 'North', href: '#north', detail: '14 stores · 21,960 orders', value: 2.1, display: '$2.10M', share: '43.6%' },
  …
]" />
```

React:

```tsx
<EcoBarList items={[
  { name: "North", href: "#north", detail: "14 stores · 21,960 orders", value: 2.1, display: "$2.10M", share: "43.6%" },
  …
]} />
```

### Two groups with a signed change, no share

Sign every value with a true minus and scale both groups to the largest absolute change.

Vue:

```vue
<script setup lang="ts">
const ups = [
	{ name: "Desk lamps", href: "#lamps", detail: "$408K to $590K", value: 182, display: "+$182K" },
	{ name: "Outdoor rugs", href: "#rugs", detail: "$224K to $320K", value: 96, display: "+$96K" },
	{ name: "Planters", href: "#planters", detail: "$131K to $172K", value: 41, display: "+$41K" },
];
const downs = [{ name: "Pour-over kettles", href: "#kettles", detail: "$634K to $510K", value: -124, display: "−$124K" }];
</script>

<template>
<EcoBarList title="Increases" :items="ups" :show-share="false" :scale-max="182" />
<EcoBarList title="Decreases" :items="downs" :show-share="false" :scale-max="182" />
</template>
```

React:

```tsx
<EcoBarList title="Increases" items={ups} showShare={false} scaleMax={182} />
<EcoBarList title="Decreases" items={downs} showShare={false} scaleMax={182} />
```

### Empty

Say what is missing and for when.

Vue:

```vue
<section class="card" aria-labelledby="chT">
  <div class="card__head"><div><h3 class="card-title" id="chT">Revenue by sales channel, May</h3></div></div>
  <div class="card__body">
    <EcoBarList :items="[]" empty-text="No sales recorded for this store in May." />
  </div>
</section>
```

React:

```tsx
<section className="card" aria-labelledby="chT">
  <div className="card__head"><div><h3 className="card-title" id="chT">Revenue by sales channel, May</h3></div></div>
  <div className="card__body">
    <EcoBarList items={[]} emptyText="No sales recorded for this store in May." />
  </div>
</section>
```

## EcoBarList

BarList — a ranked list of named values: a two-line label, the value, its share of the total and Meter's bar scaled to the largest item. A real `ol`, because the order is the ranking. `limit` shows the top N with a "Show all" disclosure; `scaleMax` scales two related groups (increases and decreases) to one largest absolute change. Bars are `aria-hidden`: the value and the share are always in the row as text.

**Vue** · `import { EcoBarList } from "vue-ecosphere";`

**v-model:** `v-model:expanded` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `BarListItem[]` | — | Rows in rank order. |
| `title` | `string` | — | Group title (`h4.barlist__t`), for two related rankings. |
| `limit` | `number` | — | Show the top N and a "Show all" button. |
| `noun` | `string` | `"items"` | What the rows are, for the footer caption: "product lines". |
| `total` | `number` | — | The whole the shares are of (including rows the list does not show). Default: the sum. |
| `showShare` | `boolean` | `true` | Print the share column. Leave it off where a share means nothing, as with changes. |
| `scaleMax` | `number` | — | Scale bars to this instead of the largest item (share one scale across groups). |
| `valueFormat` | `ChartFormat` | — | Formats a value when the item has no display text. |
| `emptyText` | `string` | `"Nothing recorded yet."` | Text when there are no rows: "No sales recorded for this store in May." |
| `expanded` | `boolean` | `false` | Whether every row is shown (`v-model:expanded`). |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:expanded` | `value: boolean` |  |

**React** · `import { EcoBarList } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `BarListItem[]` | — | Rows in rank order. |
| `title` | `string` | — | Group title (`h4.barlist__t`), for two related rankings. |
| `limit` | `number` | — | Show the top N and a "Show all" button. |
| `noun` | `string` | `"items"` | What the rows are, for the footer caption: "product lines". |
| `total` | `number` | — | The whole the shares are of (including rows the list does not show). Default: the sum. |
| `showShare` | `boolean` | `true` | Print the share column. Leave it off where a share means nothing, as with changes. |
| `scaleMax` | `number` | — | Scale bars to this instead of the largest item (share one scale across groups). |
| `valueFormat` | `ChartFormat` | — | Formats a value when the item has no display text. |
| `emptyText` | `string` | `"Nothing recorded yet."` | Text when there are no rows: "No sales recorded for this store in May." |
| `expanded` | `boolean` | `false` | Whether every row is shown (controlled; v-model:expanded). |
| `defaultExpanded` | `boolean` | — | Initial value when uncontrolled. Whether every row is shown (`v-model:expanded`). |
| `onExpandedChange` | `(expanded: boolean) => void` | — | Whether every row is shown. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A ranked list of named values, each row with a two-line label, its value, its share of the total and a bar scaled to the largest item.

You provide the items in rank order, each one's formatted value and share, each bar's width as a percentage of the largest value, and the links, if rows have them. The component provides the row layout, the share column, the bars, the group title, the "Show all" footer and the empty state. Compute the widths yourself: the largest item gets `width:100%` and every other one `value ÷ largest × 100`. The share is a different number, the item's part of the whole total, including items the list does not show.

Markup. Wrap the list in `barlist` and make it an `ol.barlist__list`, because the order is the ranking. Each `li.barlist__row` holds, in this order:

- `barlist__b` with the name in `barlist__n` and one line of detail in `barlist__h` ("412 products · 18,240 orders"). The detail is `--text-muted` at 12px; keep it to metadata.
- `barlist__v`, the value in `--font-num` with tabular figures.
- `barlist__pct`, the share, in a fixed 4.5em column so the values above it line up down the list. Leave it out where a share means nothing, as with changes.
- Meter's bar, reused as it is: `<span class="bar" aria-hidden="true"><span style="width:60.9%"></span></span>`. Inside `barlist` it spans the full row under the label. The track is `--surface-sunken` and the fill `--accent`, as everywhere else `bar` appears.

States:

- **Links.** Make the name an `a.barlist__n` when the row opens something (the region's stores, the product's orders). It takes `--accent` and underlines on hover. Link the name only, not the value or the bar.
- **Top N with "Show all".** Render every row and put `hidden` on the rows past N. After the list, add `barlist__foot` with a `caption` ("Top 5 of 9 product lines") and a `button.link` that has `aria-expanded` and `aria-controls` pointing at the list. Pressing it removes `hidden`, sets `aria-expanded="true"` and changes its label to "Show top 5". Where the full list is long enough to need its own page, make the footer a link to that page instead.
- **Groups.** For two related rankings, such as increases and decreases, use one `barlist` per group with an `h4.barlist__t` title above its list. Sign every value ("+$182K", "−$124K" with a true minus sign), put the before and after in `barlist__h` ("$634K to $510K"), and scale all bars in both groups to the largest absolute change so their lengths compare.
- **Empty.** Replace the list with `p.barlist__empty` and say what is missing and for when: "No sales recorded for this store in May." An empty group keeps its title and gets its own `barlist__empty` ("No product line decreased.").

Use it for "largest N" panels on a dashboard: revenue by product line, sales by region, the biggest movers. Up to about ten rows read well; past that, use `Table` with sorting.

How it differs from its neighbours:

- **Meter** is one proportion of a fixed whole (82% of seats), coloured by state. A BarList row compares items with each other: the bar says how big the row is next to the largest row, and the share column carries the proportion of the total as text. A BarList bar is never toned with `bar--ok`, `bar--warn` or `bar--bad`.
- **LeaderRow** is a rail of people or things with a position numeral, an avatar and a one-line reason, and no magnitude. Use it when the order matters but the size of the gap does not. Use BarList when the reader needs to see how much bigger the first item is than the fifth.
- **BarChart** plots categories on an axis with gridlines. Use BarList where the labels are long or two-line, values need to be read exactly, and the panel is narrow.

Accessibility. The list is a real `ol`, so screen readers announce "list, 5 items" and each row's position. Every bar is `aria-hidden="true"`, because the value and the share are in the row as text; never let a bar be the only place a number appears. Name the panel with a heading (`card-title`) or `aria-labelledby` on its `section`. Say what the share is a share of in a caption above the list ("Shares are of all revenue in the month"). The "Show all" button follows the disclosure pattern: a `button` with `aria-expanded` and `aria-controls`, operated with Enter or Space.
