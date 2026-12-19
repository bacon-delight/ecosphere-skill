# Bar list

Group: Charts · Docs: https://ecosphere.dev/docs/charts/bar-list · Components: `EcoBarList`

A ranked list of named values: a two-line label, the value, its share of the total and a bar scaled to the largest item.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/bar-list

## EcoBarList

BarList — a ranked list of named values: a two-line label, the value, its share of the total and Meter's bar scaled to the largest item. A real `ol`, because the order is the ranking. `limit` shows the top N with a "Show all" disclosure; `scaleMax` scales two related groups (increases and decreases) to one largest absolute change. Bars are `aria-hidden`: the value and the share are always in the row as text. An item's `href` makes its name a link; its `to` routes through vue-router's RouterLink when the app has it installed.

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
| `as` | `ElementType` | — | The link component for items with a `to` (react-router's `Link`); such an item's name renders it with its `to`. Without `as`, a string `to` becomes the anchor's `href`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
