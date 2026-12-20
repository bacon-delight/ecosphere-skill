# Data table

Group: Data display · Docs: https://ecosphere.dev/docs/data/data-table · Components: `EcoDataTable`

The table with its working parts in one frame: title and count, tools, search, sortable headers, selection with a bulk bar, frozen columns and a pager.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/data-table

## EcoDataTable

DataTable — the table with its working parts in one frame: a title and count with tools, a bar for search and filter chips, the scrolling table, and a footer for the pager. When rows are checked, the same top bar switches to `is-sel`: it says how many are selected, shows the bulk actions (`#actions`) and "Clear selection" — one row of controls in two states, never a second bar. Keep one filled button there; a destructive action names the count ("Delete 2 requests"). Loading keeps the header with skeleton rows; no rows shows the `#empty` slot inside the frame; a failed load shows a notice with Retry, never an empty table. An `expandable` row opens its `#expanded` detail in a full-width row under it; keep that for a row's secondary facts, and nest rows with `EcoTreeTable` instead. Put any other table (e.g. `EcoTreeTable`) in the default slot to frame it instead.

**Vue** · `import { EcoDataTable } from "vue-ecosphere";`

**v-model:** `v-model:selected` (`EcoRowKey[]`), `v-model:sort` (`EcoTableSort \| null`), `v-model:expanded` (`EcoRowKey[]`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `count` | `string \| number` | — | Total shown beside the title ("1,284"). |
| `label` | `string` | — | Accessible name of the frame (defaults to `title`). |
| `columns` | `EcoTableColumn<EcoTableRow>[]` | `[]` |  |
| `rows` | `EcoTableRow[]` | `[]` |  |
| `rowKey` | `string \| ((row: EcoTableRow) => EcoRowKey)` | `"id"` |  |
| `caption` | `string` | — | Visually hidden caption (defaults to `title`). |
| `compact` | `boolean` | — |  |
| `sticky` | `boolean` | `true` |  |
| `nowrap` | `boolean` | `true` |  |
| `pinFirst` | `boolean` | — |  |
| `pinLast` | `boolean` | — |  |
| `rowHeader` | `boolean` | `true` |  |
| `selectable` | `boolean` | — |  |
| `manualSort` | `boolean` | — |  |
| `loading` | `boolean` | `false` | Header stays, skeleton rows in the body, aria-busy. |
| `maxHeight` | `string` | — | Scroll area height, e.g. "330px" (the stylesheet default is 420px). |
| `fill` | `boolean` | `false` | Fill the page down to the bottom of the window, for a screen that only shows this table: the rows scroll inside the frame and the footer stays in view. Never shorter than 320px. |
| `rowLabel` | `((row: EcoTableRow) => string)` | — |  |
| `error` | `string` | — | Message for a failed load; shows a notice with Retry instead of the table. |
| `errorTitle` | `string` | `"Rows did not load."` |  |
| `clearLabel` | `string` | `"Clear selection"` |  |
| `expandable` | `EcoRowExpandable` | — | Rows that open a detail row (`#expanded="{ row, index }"`) under them: `true` for every row, or a function picking them. Adds a toggle column after the selection column; bind `v-model:expanded`. |
| `expandLabel` | `EcoRowToggleLabel` | `"Show details for"` | Name of a closed row's toggle: a prefix before `rowLabel(row)` ("Show details for"), or a function of the row. |
| `collapseLabel` | `EcoRowToggleLabel` | `"Hide details for"` | Name of an open row's toggle: a prefix before `rowLabel(row)` ("Hide details for"), or a function of the row. |
| `expandColumnLabel` | `string` | `"Details"` | Visually hidden header of the toggle column (default "Details"). |
| `selected` | `EcoRowKey[]` | `[]` |  |
| `sort` | `EcoTableSort \| null` | `null` |  |
| `expanded` | `EcoRowKey[]` | `[]` | Keys of the rows whose detail row is open. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:expanded` | `value: EcoRowKey[]` |  |
| `update:selected` | `value: EcoRowKey[]` |  |
| `update:sort` | `value: EcoTableSort \| null` |  |
| `retry` | — |  |
| `expand` | `row: EcoTableRow` |  |
| `collapse` | `row: EcoTableRow` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `actions` | `{ selected: EcoRowKey[]; clear: () => void; }` |  |
| `tools` | — |  |
| `bar` | — |  |
| `error-actions` | — |  |
| `empty` | — |  |
| `default` | — |  |
| `footer` | — |  |

**React** · `import { EcoDataTable } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | dtable__t in the display face, and the total beside it. |
| `count` | `string \| number` | — | Total shown beside the title ("1,284"). |
| `label` | `string` | — | Accessible name of the frame (defaults to `title`). |
| `columns` | `EcoTableColumn[]` | `[]` | Passed to EcoTable; #cell-<key> and #head-<key> slots are forwarded. |
| `rows` | `EcoTableRow[]` | `[]` | Passed to EcoTable; #cell-<key> and #head-<key> slots are forwarded. |
| `rowKey` | `string \| ((row: EcoTableRow) => EcoRowKey)` | `"id"` | Passed to EcoTable; #cell-<key> and #head-<key> slots are forwarded. |
| `caption` | `string` | — | Visually hidden caption (defaults to `title`). |
| `compact` | `boolean` | `false` | Freeze the name (and selection) column and the action column; compact rows. |
| `sticky` | `boolean` | `true` | The frame’s defaults: sticky header, one line per row, first column as row header. A cell’s name (table__t) and secondary line (table__s) still wrap inside their column, past a measure of about 168px. |
| `nowrap` | `boolean` | `true` | The frame’s defaults: sticky header, one line per row, first column as row header. A cell’s name (table__t) and secondary line (table__s) still wrap inside their column, past a measure of about 168px. |
| `pinFirst` | `boolean` | `false` | Freeze the name (and selection) column and the action column; compact rows. |
| `pinLast` | `boolean` | `false` | Freeze the name (and selection) column and the action column; compact rows. |
| `rowHeader` | `boolean` | `true` | The frame’s defaults: sticky header, one line per row, first column as row header. A cell’s name (table__t) and secondary line (table__s) still wrap inside their column, past a measure of about 168px. |
| `selectable` | `boolean` | — |  |
| `manualSort` | `boolean` | — | Sorting, internal unless manualSort (server-side). |
| `loading` | `boolean` | `false` | Header stays, skeleton rows in the body, aria-busy. |
| `maxHeight` | `string` | — | Scroll area height, e.g. "330px" (the stylesheet default is 420px). |
| `fill` | `boolean` | `false` | Fill the page down to the bottom of the window, for a screen that only shows this table: the rows scroll inside the frame and the footer stays in view. Never shorter than 320px. |
| `rowLabel` | `(row: EcoTableRow) => string` | — |  |
| `error` | `string` | `— / "Rows did not load."` | Message for a failed load; shows a notice with Retry instead of the table. |
| `errorTitle` | `string` | `"Rows did not load."` | A notice with Retry (@retry) instead of the table. #error-actions overrides the buttons. |
| `clearLabel` | `string` | `"Clear selection"` |  |
| `expandable` | `EcoRowExpandable` | — | Rows that open a detail row (`renderExpanded`) under them: `true` for every row, or a function picking them. Adds a toggle column after the selection column. |
| `expandLabel` | `EcoRowToggleLabel` | `"Show details for"` | Name of a closed row's toggle: a prefix before `rowLabel(row)` ("Show details for"), or a function of the row. |
| `collapseLabel` | `EcoRowToggleLabel` | `"Hide details for"` | Name of an open row's toggle: a prefix before `rowLabel(row)` ("Hide details for"), or a function of the row. |
| `expandColumnLabel` | `string` | `"Details"` | Visually hidden header of the toggle column (default "Details"). |
| `selected` | `EcoRowKey[]` | `[]` | Selected row keys (controlled; v-model:selected). |
| `defaultSelected` | `EcoRowKey[]` | — | Initial value when uncontrolled. |
| `onSelectedChange` | `(selected: EcoRowKey[]) => void` | — |  |
| `sort` | `EcoTableSort \| null` | `null` | The sort (controlled; v-model:sort). `null` is unsorted. |
| `defaultSort` | `EcoTableSort \| null` | — | Initial value when uncontrolled. Sorting, internal unless manualSort (server-side). |
| `onSortChange` | `(sort: EcoTableSort \| null) => void` | — | Sorting, internal unless manualSort (server-side). |
| `expanded` | `EcoRowKey[]` | `[]` | Keys of the rows whose detail row is open (controlled; v-model:expanded). |
| `defaultExpanded` | `EcoRowKey[]` | — | Initial value when uncontrolled. Keys of the rows whose detail row is open. |
| `onExpandedChange` | `(expanded: EcoRowKey[]) => void` | — |  |
| `onRetry` | `() => void` | — | Retry was pressed in the error notice. |
| `onExpand` | `(row: EcoTableRow) => void` | — | A row's detail row opened. |
| `onCollapse` | `(row: EcoTableRow) => void` | — | A row's detail row closed. |
| `tools` | `ReactNode` | — | Toolbar end, beside the title (`#tools`). |
| `bar` | `ReactNode` | — | Search and filter bar (`dtable__bar`, `#bar`). |
| `footer` | `ReactNode` | — | Pager (`dtable__foot`, `#footer`). |
| `renderActions` | `(scope: EcoDataTableActionsScope) => ReactNode` | — | Bulk actions in the selection bar (`#actions`). One filled button; a destructive one names the count. |
| `errorActions` | `ReactNode` | — | Replaces the error notice's Retry button (`#error-actions`). |
| `empty` | `ReactNode` | — | EmptyState markup in the frame when there are no rows (`#empty`). |
| `renderCell` | `Record<string, (scope: EcoTableCellScope) => ReactNode>` | — | Cell content per column key (`#cell-<key>`), passed to the table. |
| `renderHead` | `Record<string, (scope: EcoTableHeadScope) => ReactNode>` | — | Header content per column key (`#head-<key>`), passed to the table. |
| `renderExpanded` | `(scope: EcoTableExpandedScope) => ReactNode` | — | Content of an open row's detail row (`#expanded`). |
| `children` | `ReactNode` | — | Frame any other table (e.g. `EcoTreeTable`) in `dtable__scroll` instead. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
