# Table

Group: Data display · Docs: https://ecosphere.dev/docs/data/table · Components: `EcoTable`

The base table: a header, hairline-separated rows, figure columns, sorting, selection, a sticky header and frozen columns.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/table

## EcoTable

Table — the base table: a header, hairline-separated rows, figure columns and an optional compact density. Data-driven: pass `columns` and `rows`, and override any cell with a `#cell-<key>` slot or header with `#head-<key>`. Figures go in `numeric` columns (`col-num`, right-aligned, tabular). Never striped. Selection is the violet tint with an accent rule; sortable headers carry `aria-sort` and a `sortbtn`. Pin the identifying first column and the action column of a wide table with `pinFirst` / `pinLast`. An `expandable` row gets a chevron toggle in a leading column and opens its `#expanded` content in a full-width row directly under it — for a row's secondary detail, not for a hierarchy (use EcoTreeTable).

**Vue** · `import { EcoTable } from "vue-ecosphere";`

**v-model:** `v-model:selected` (`EcoRowKey[]`), `v-model:sort` (`EcoTableSort \| null`), `v-model:expanded` (`EcoRowKey[]`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` (required) | `EcoTableColumn<EcoTableRow>[]` | — | { key, label, numeric?, width?, sortable?, action?, srLabel?, sortValue?, format? }. numeric renders col-num, right-aligned and tabular. |
| `rows` (required) | `EcoTableRow[]` | — | Row objects; identity from rowKey. |
| `rowKey` | `string \| ((row: EcoTableRow) => EcoRowKey)` | `"id"` | Row identity: a property name or a function (default `"id"`). |
| `caption` | `string` | — | Visually hidden caption naming the table. |
| `compact` | `boolean` | `false` | Dense rows, for scanning for one row among many. |
| `sticky` | `boolean` | `false` | Header stays put while the body scrolls (`table--sticky`). |
| `nowrap` | `boolean` | — | One line per row; a wide table scrolls sideways (`table--nowrap`). |
| `fixed` | `boolean` | — | Fixed layout (`table--fixedw`): column widths come from the header. |
| `pinFirst` | `boolean` | — | Freeze the first (identifying) column. |
| `pinLast` | `boolean` | — | Freeze the last (action) column. |
| `rowHeader` | `boolean` | `false` | Render the first column as the row header (`th scope="row"`). |
| `selectable` | `boolean` | `false` | Checkbox column with select-all; bind `v-model:selected`. |
| `manualSort` | `boolean` | `false` | Emit sort changes but leave `rows` in the given order (server-side sorting). |
| `loading` | `boolean` | `false` | Skeleton rows with `aria-busy` while the page loads. |
| `loadingRows` | `number` | `4` |  |
| `wrapClass` | `string` | `"tablewrap"` | Class of the scroll wrapper (default `tablewrap`; `EcoDataTable` passes `dtable__scroll`). |
| `rowLabel` | `((row: EcoTableRow) => string)` | — | Accessible name of a row's checkbox target; defaults to the first column's text. |
| `selectAllLabel` | `string` | `"Select all rows on this page"` |  |
| `scrollLabel` | `string` | `"Table"` | Accessible name of the scroll wrapper while it scrolls, when there is no `caption`. |
| `fill` | `boolean` | `false` | Grow to the bottom of the window when the page is short, for a screen that only shows this table. |
| `expandable` | `EcoRowExpandable` | — | Rows that open a detail row (`#expanded`) under them: `true` for every row, or a function picking them. Adds a toggle column after the selection column; bind `v-model:expanded`. |
| `expandLabel` | `EcoRowToggleLabel` | `"Show details for"` | Name of a closed row's toggle: a prefix before `rowLabel(row)`, or a function of the row. |
| `collapseLabel` | `EcoRowToggleLabel` | `"Hide details for"` | Name of an open row's toggle: a prefix before `rowLabel(row)`, or a function of the row. |
| `expandColumnLabel` | `string` | `"Details"` | Visually hidden header of the toggle column. |
| `selected` | `EcoRowKey[]` | `[]` |  |
| `sort` | `EcoTableSort \| null` | `null` |  |
| `expanded` | `EcoRowKey[]` | `[]` | Keys of the rows whose detail row is open. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:expanded` | `value: EcoRowKey[]` |  |
| `update:selected` | `value: EcoRowKey[]` |  |
| `update:sort` | `value: EcoTableSort \| null` |  |
| `expand` | `row: EcoTableRow` |  |
| `collapse` | `row: EcoTableRow` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `empty` | `any` |  |
| `expanded` | `{ row: EcoTableRow; index: number; }` | Content of an open row's full-width detail row. |

**React** · `import { EcoTable } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` (required) | `EcoTableColumn[]` | — | { key, label, numeric?, width?, sortable?, action?, srLabel?, sortValue?, format? }. numeric renders col-num, right-aligned and tabular. |
| `rows` (required) | `EcoTableRow[]` | — | Row objects; identity from rowKey. |
| `rowKey` | `string \| ((row: EcoTableRow) => EcoRowKey)` | `"id"` | Row identity: a property name or a function (default `"id"`). |
| `caption` | `string` | — | Visually hidden caption naming the table. |
| `compact` | `boolean` | `false` | Dense rows, for scanning for one row among many. |
| `sticky` | `boolean` | `false` | Header stays put while the body scrolls (`table--sticky`). |
| `nowrap` | `boolean` | `false` | One line per row; a wide table scrolls sideways (`table--nowrap`). |
| `fixed` | `boolean` | `false` | Fixed layout (`table--fixedw`): column widths come from the header. |
| `pinFirst` | `boolean` | `false` | Freeze the first (identifying) column. |
| `pinLast` | `boolean` | `false` | Freeze the last (action) column. |
| `rowHeader` | `boolean` | `false` | Render the first column as the row header (`th scope="row"`). |
| `selectable` | `boolean` | `false` | Checkbox column with select-all; use `selected` / `onSelectedChange`. |
| `manualSort` | `boolean` | `false` | Report sort changes but leave `rows` in the given order (server-side sorting). |
| `loading` | `boolean` | `false` | Skeleton rows with `aria-busy` while the page loads. |
| `loadingRows` | `number` | `4` |  |
| `wrapClass` | `string` | `"tablewrap"` | Class of the scroll wrapper (default `tablewrap`; `EcoDataTable` passes `dtable__scroll`). |
| `rowLabel` | `(row: EcoTableRow) => string` | — | Accessible name of a row's checkbox target; defaults to the first column's text. |
| `selectAllLabel` | `string` | `"Select all rows on this page"` |  |
| `scrollLabel` | `string` | `"Table"` | Accessible name of the scroll wrapper while it scrolls, when there is no `caption`. |
| `fill` | `boolean` | `false` | Grow to the bottom of the window when the page is short, for a screen that only shows this table. |
| `expandable` | `EcoRowExpandable` | — | Rows that open a detail row (`renderExpanded`) under them: `true` for every row, or a function picking them. Adds a toggle column after the selection column. |
| `expandLabel` | `EcoRowToggleLabel` | `"Show details for"` | Name of a closed row's toggle: a prefix before `rowLabel(row)`, or a function of the row. |
| `collapseLabel` | `EcoRowToggleLabel` | `"Hide details for"` | Name of an open row's toggle: a prefix before `rowLabel(row)`, or a function of the row. |
| `expandColumnLabel` | `string` | `"Details"` | Visually hidden header of the toggle column. |
| `selected` | `EcoRowKey[]` | `[]` | Selected row keys (controlled; v-model:selected). |
| `defaultSelected` | `EcoRowKey[]` | — | Initial value when uncontrolled. Selected row keys. Selected rows take the violet tint and accent rule. |
| `onSelectedChange` | `(selected: EcoRowKey[]) => void` | — | Selected row keys. Selected rows take the violet tint and accent rule. |
| `sort` | `EcoTableSort \| null` | `null` | The sort (controlled; v-model:sort). `null` is unsorted. |
| `defaultSort` | `EcoTableSort \| null` | — | Initial value when uncontrolled. Header click cycles ascending → descending → off; aria-sort marks the sorted column. |
| `onSortChange` | `(sort: EcoTableSort \| null) => void` | — | Header click cycles ascending → descending → off; aria-sort marks the sorted column. |
| `expanded` | `EcoRowKey[]` | `[]` | Keys of the rows whose detail row is open (controlled; v-model:expanded). |
| `defaultExpanded` | `EcoRowKey[]` | — | Initial value when uncontrolled. Keys of the rows whose detail row is open. |
| `onExpandedChange` | `(expanded: EcoRowKey[]) => void` | — |  |
| `onExpand` | `(row: EcoTableRow) => void` | — | A row's detail row opened. |
| `onCollapse` | `(row: EcoTableRow) => void` | — | A row's detail row closed. |
| `renderCell` | `Record<string, (scope: EcoTableCellScope) => ReactNode>` | — | Cell content per column key (`#cell-<key>`). |
| `renderHead` | `Record<string, (scope: EcoTableHeadScope) => ReactNode>` | — | Header content per column key (`#head-<key>`). |
| `empty` | `ReactNode` | — | Shown in a full-width row when there are no rows (`#empty`). |
| `renderExpanded` | `(scope: EcoTableExpandedScope) => ReactNode` | — | Content of an open row's full-width detail row (`#expanded`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
