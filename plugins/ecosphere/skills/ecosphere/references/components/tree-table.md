# Tree table

Group: Data display · Docs: https://ecosphere.dev/docs/data/tree-table · Components: `EcoTreeTable`, `EcoDataTable`

Nested rows inside a table: a row with children gets a toggle, and opening it shows that level’s rows beneath it, indented one step per level.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/tree-table

## EcoTreeTable

TreeTable — nested rows inside a table: a row with children gets a toggle in its name cell, and opening it shows that level's rows directly beneath it, indented one step per level, with their own loading, failed, empty and "show more" rows. Rows stay flat `tr`s in one `tbody`. A row whose id repeats among its ancestors never gets a toggle, so a cycle cannot loop. Native table semantics with disclosure buttons, not `role="treegrid"`. Frame it in `EcoDataTable` (default slot) or a `tablewrap`. Listen to `toggle` to load a level.

**Vue** · `import { EcoTreeTable } from "vue-ecosphere";`

**v-model:** `v-model:expanded` (`string[]`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` (required) | `EcoTableColumn<EcoTableRow>[]` | — | The first column is the name cell (th scope=row) with the toggle or spacer. |
| `rows` (required) | `EcoTreeTableRow[]` | — | { id, cells, href?, sub?, children?, hasChildren?, state?, stateText?, more? }. Rows stay flat tr in one tbody. |
| `caption` | `string` | — | Visually hidden caption. Say that a row with a toggle lists its children below it. |
| `compact` | `boolean` | — |  |
| `sticky` | `boolean` | — |  |
| `nowrap` | `boolean` | `true` |  |
| `repeatText` | `string` | `"Repeats higher up, so it is not expanded again."` | Second line on a row that repeats among its ancestors (no toggle, loop icon). |
| `expanded` | `string[]` | `[]` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:expanded` | `value: string[]` |  |
| `retry` | `row: EcoTreeTableRow` |  |
| `toggle` | `row: EcoTreeTableRow, open: boolean` |  |
| `more` | `row: EcoTreeTableRow` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `more` | `{ row: EcoTreeTableRow; }` |  |

**React** · `import { EcoTreeTable } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` (required) | `EcoTableColumn[]` | — | The first column is the name cell (th scope=row) with the toggle or spacer. |
| `rows` (required) | `EcoTreeTableRow[]` | — | { id, cells, href?, sub?, children?, hasChildren?, state?, stateText?, more? }. Rows stay flat tr in one tbody. |
| `caption` | `string` | — | Visually hidden caption. Say that a row with a toggle lists its children below it. |
| `compact` | `boolean` | `false / false / true` | Table modifiers. |
| `sticky` | `boolean` | `false / false / true` | Table modifiers. |
| `nowrap` | `boolean` | `true` | Table modifiers. |
| `repeatText` | `string` | `"Repeats higher up, so it is not expanded again."` | Second line on a row that repeats among its ancestors (no toggle, loop icon). |
| `expanded` | `string[]` | `[]` | Ids of the open rows (controlled; v-model:expanded). |
| `defaultExpanded` | `string[]` | — | Initial value when uncontrolled. Open rows. Keep them in the URL with the rest of the table’s query. |
| `onExpandedChange` | `(expanded: string[]) => void` | — | Open rows. Keep them in the URL with the rest of the table’s query. |
| `onToggle` | `(row: EcoTreeTableRow, open: boolean) => void` | — | A row was opened or closed. Load its level the first time it opens. |
| `onRetry` | `(row: EcoTreeTableRow) => void` | — | Retry was pressed in a level that failed to load. |
| `onMore` | `(row: EcoTreeTableRow) => void` | — | The "show more" button of a level was pressed. |
| `renderCell` | `Record<string, (scope: EcoTreeTableCellScope) => ReactNode>` | — | Cell content per column key (`#cell-<key>`). |
| `renderMore` | `(scope: { row: EcoTreeTableRow }) => ReactNode` | — | Replaces a level's "show more" button (`#more`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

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
| `columns` | `EcoTableColumn<EcoTableRow>[]` | `[]` | The first column is the name cell (th scope=row) with the toggle or spacer. |
| `rows` | `EcoTableRow[]` | `[]` | { id, cells, href?, sub?, children?, hasChildren?, state?, stateText?, more? }. Rows stay flat tr in one tbody. |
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
| `loading` | `boolean` | — |  |
| `maxHeight` | `string` | — | Scroll area height, e.g. "330px" (the stylesheet default is 420px). |
| `fill` | `boolean` | — | Fill the page down to the bottom of the window, for a screen that only shows this table: the rows scroll inside the frame and the footer stays in view. Never shorter than 320px. |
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
| `title` | `string` | — |  |
| `count` | `string \| number` | — | Total shown beside the title ("1,284"). |
| `label` | `string` | — | Accessible name of the frame (defaults to `title`). |
| `columns` | `EcoTableColumn[]` | `[]` | The first column is the name cell (th scope=row) with the toggle or spacer. |
| `rows` | `EcoTableRow[]` | `[]` | { id, cells, href?, sub?, children?, hasChildren?, state?, stateText?, more? }. Rows stay flat tr in one tbody. |
| `rowKey` | `string \| ((row: EcoTableRow) => EcoRowKey)` | `"id"` |  |
| `caption` | `string` | — | Visually hidden caption (defaults to `title`). |
| `compact` | `boolean` | `false / false / true` | Table modifiers. |
| `sticky` | `boolean` | `true` | Table modifiers. |
| `nowrap` | `boolean` | `true` | Table modifiers. |
| `pinFirst` | `boolean` | — |  |
| `pinLast` | `boolean` | — |  |
| `rowHeader` | `boolean` | `true` |  |
| `selectable` | `boolean` | — |  |
| `manualSort` | `boolean` | — |  |
| `loading` | `boolean` | — |  |
| `maxHeight` | `string` | — | Scroll area height, e.g. "330px" (the stylesheet default is 420px). |
| `fill` | `boolean` | — | Fill the page down to the bottom of the window, for a screen that only shows this table: the rows scroll inside the frame and the footer stays in view. Never shorter than 320px. |
| `rowLabel` | `(row: EcoTableRow) => string` | — |  |
| `error` | `string` | — | Message for a failed load; shows a notice with Retry instead of the table. |
| `errorTitle` | `string` | `"Rows did not load."` |  |
| `clearLabel` | `string` | `"Clear selection"` |  |
| `expandable` | `EcoRowExpandable` | — | Rows that open a detail row (`renderExpanded`) under them: `true` for every row, or a function picking them. Adds a toggle column after the selection column. |
| `expandLabel` | `EcoRowToggleLabel` | `"Show details for"` | Name of a closed row's toggle: a prefix before `rowLabel(row)` ("Show details for"), or a function of the row. |
| `collapseLabel` | `EcoRowToggleLabel` | `"Hide details for"` | Name of an open row's toggle: a prefix before `rowLabel(row)` ("Hide details for"), or a function of the row. |
| `expandColumnLabel` | `string` | `"Details"` | Visually hidden header of the toggle column (default "Details"). |
| `selected` | `EcoRowKey[]` | `[]` | Selected row keys (controlled; v-model:selected). |
| `defaultSelected` | `EcoRowKey[]` | — | Initial value when uncontrolled. |
| `onSelectedChange` | `(selected: EcoRowKey[]) => void` | — |  |
| `sort` | `EcoTableSort \| null` | `null` | The sort (controlled; v-model:sort). `null` is unsorted. |
| `defaultSort` | `EcoTableSort \| null` | — | Initial value when uncontrolled. |
| `onSortChange` | `(sort: EcoTableSort \| null) => void` | — |  |
| `expanded` | `EcoRowKey[]` | `[]` | Keys of the rows whose detail row is open (controlled; v-model:expanded). |
| `defaultExpanded` | `EcoRowKey[]` | — | Initial value when uncontrolled. Keys of the rows whose detail row is open. |
| `onExpandedChange` | `(expanded: EcoRowKey[]) => void` | — | Open rows. Keep them in the URL with the rest of the table’s query. |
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
