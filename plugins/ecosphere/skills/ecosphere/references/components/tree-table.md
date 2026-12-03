# Tree table

Group: Data display · Docs: https://ecosphere.dev/docs/data/tree-table · Components: `EcoTreeTable`, `EcoDataTable`

Nested rows inside a table: a row with children gets a toggle, and opening it shows that level’s rows beneath it, indented one step per level.

## Examples

### Nested rows

Open York (it loads), Hull (it fails once; Retry) or South region. “Show 2 more” appends to North region, including a level that comes back empty.

Vue:

```vue
<script setup lang="ts">
import type { EcoTableColumn, EcoTreeTableRow } from "vue-ecosphere";
import { ref } from "vue";

const columns: EcoTableColumn[] = [
	{ key: "unit", label: "Unit" },
	{ key: "kind", label: "Kind" },
	{ key: "parent", label: "Parent" },
	{ key: "children", label: "Children", numeric: true },
	{ key: "vehicles", label: "Vehicles", numeric: true, format: (v) => (v as number).toLocaleString("en-US") },
	{ key: "status", label: "Status" },
];
const unit = (id: string, name: string, kind: string, parent: string, children: number, vehicles: number, open = true, extra: Partial<EcoTreeTableRow> = {}): EcoTreeTableRow => ({
	id,
	href: "#",
	cells: { unit: name, kind, parent, children, vehicles, status: open ? "Open" : "Closed" },
	...extra,
});
const rows = ref<EcoTreeTableRow[]>([
	unit("north", "North region", "Region", "Northwind UK", 5, 1240, true, {
		more: { message: "Showing 3 of 5 branches in North region", label: "Show 2 more" },
		children: [
			unit("leeds", "Leeds branch", "Branch", "North region", 3, 258, true, {
				children: [
					unit("lc", "Leeds Central depot", "Depot", "Leeds branch", 0, 96),
					unit("kirk", "Kirkstall depot", "Depot", "Leeds branch", 0, 74),
					unit("morley", "Morley depot", "Depot", "Leeds branch", 0, 88, false),
				],
			}),
			unit("york", "York branch", "Branch", "North region", 4, 268, true, { hasChildren: true }),
			unit("hull", "Hull branch", "Branch", "North region", 2, 141, true, { hasChildren: true }),
		],
	}),
	unit("south", "South region", "Region", "Northwind UK", 60, 1512, true, { hasChildren: true }),
	unit("east", "East region", "Region", "Northwind UK", 0, 0, false),
]);
const expanded = ref<string[]>(["north", "leeds"]);
function find(list: EcoTreeTableRow[], id: string): EcoTreeTableRow | undefined {
	for (const r of list) {
		if (r.id === id) return r;
		const c = r.children && find(r.children, id);
		if (c) return c;
	}
}
function more(row: EcoTreeTableRow) {
	const r = find(rows.value, row.id);
	if (!r?.children) return;
	if (r.id === "north") {
		r.children.push(unit("durham", "Durham branch", "Branch", "North region", 1, 63, true, { state: "empty", stateText: "No child units to show under Durham branch." }), unit("sheffield", "Sheffield branch", "Branch", "North region", 0, 112));
	}
	r.more = undefined;
}
</script>

<template>
<EcoDataTable title="Organisation units" count="3 regions">
  <EcoTreeTable
    v-model:expanded="expanded"
    caption="Organisation units. A row with a toggle lists its child units directly below it."
    :columns="columns"
    :rows="rows"
    @toggle="(row, open) => open && loadLevel(row)"
    @retry="loadLevel"
    @more="appendPage"
  >
    <template #cell-parent="{ value }"><a class="link" href="#">{{ value }}</a></template>
    <template #cell-status="{ value }">
      <span class="badge" :class="value === 'Open' ? 'badge--accent' : 'badge--neutral'">
        <span class="badge__dot" aria-hidden="true"></span>{{ value }}</span>
    </template>
  </EcoTreeTable>
</EcoDataTable>

// rows: { id, cells: { unit, kind, … }, href?, sub?, children?, hasChildren?,
//         state?: "loading" | "error" | "empty", stateText?, more?: { message, label } }
</template>
```

React:

```tsx
const [expanded, setExpanded] = useState(["north", "leeds"]);

<EcoDataTable title="Organisation units" count="3 regions">
  <EcoTreeTable
    expanded={expanded}
    onExpandedChange={setExpanded}
    caption="Organisation units. A row with a toggle lists its child units directly below it."
    columns={columns}
    rows={rows}
    onToggle={(row, open) => { if (open) loadLevel(row); }}
    onRetry={loadLevel}
    onMore={appendPage}
    renderCell={{
      parent: ({ value }) => <a className="link" href="#">{String(value)}</a>,
      status: ({ value }) => (
        <span className={value === "Open" ? "badge badge--accent" : "badge badge--neutral"}>
          <span className="badge__dot" aria-hidden="true"></span>{String(value)}</span>
      ),
    }}
  />
</EcoDataTable>

// rows: { id, cells: { unit, kind, … }, href?, sub?, children?, hasChildren?,
//         state?: "loading" | "error" | "empty", stateText?, more?: { message, label } }
```

### A repeated unit

A row whose id is already among its ancestors never gets a toggle, so a cycle cannot loop requests.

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

## Markup and usage notes: TreeTable

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Nested rows inside a table: a row with children gets a toggle in its name cell, and opening it loads that level's rows directly beneath it, indented one step per level, with their own loading, failed, empty and paging rows.

You provide the top-level rows, each row's child count and level, the child rows of each open row with their total, which rows are open and each level's page, and what Retry, Show more and the pager do. The component provides the indent, the toggle and the spacer that keeps names aligned, and the rows for a level that is loading, failed, empty, paged or blocked by a cycle. Everything else is `DataTable`: build the frame, header, top-level pager and column states from it. The classes open and load nothing on their own: wire the toggle, the request and focus in your framework.

Keep the open rows and each level's page in the URL with the rest of the table's query (for example `expanded=1100,1120` and a page key per parent), so an opened view can be shared, bookmarked and reached with Back.

**Markup.** Add `ttable` to the `table.table` inside the `dtable` frame, alongside `table--nowrap` and `table--sticky` as the table needs them. Every row stays a flat `tr` in one `tbody`, in reading order: a parent, then its children, then the parent's next sibling.

- **The level.** Set it on each row as `style="--ttable-depth:1"`, counting from 0 at the top level, where it can be left out. Each level indents by `--ttable-step` (24px). Set the step on `.ttable` to change it.
- **The name cell** is the row's `th scope="row"`, as in `DataTable`, holding `ttable__name`. A row with children starts with the toggle, `button.iconbtn.iconbtn--sm.ttable__tog` with `aria-expanded` and an `aria-label` that names the action and the row ("Expand children for York branch"). A row without children starts with `span.ttable__pad`, an empty `aria-hidden` 32px spacer, so every name at one level starts at the same edge. The toggle overlaps the cell's padding, so rows keep the table's height. Use one chevron, `ri-arrow-right-s-line`: it turns down while `aria-expanded="true"`.
- **The name** follows as `a.link` to the row's own page. For a second line, wrap the link and a `table__s` in `ttable__b`.
- **State rows** are `tr.ttable__state` with one `td` spanning every column. Give a state row the level of the rows it stands in for, one deeper than their parent, and its content lines up with those rows' names. State rows take no hover tint.

**States.**

- **A level loading.** Add one or two state rows, each holding a `skel` bar as in `DataTable`. Put the announcement in the first as `span.sr` with `role="status"` ("Loading children of Bristol branch") and set `aria-hidden="true"` on the rest. The rows above and below stay where they are.
- **A level that failed.** Add a state row holding a `notice` with `role="alert"`: "Children did not load.", what happened, and Retry as `btn btn--secondary btn--sm` in `notice__a`. Retry reloads that level only, and the rest of the table is unaffected.
- **An empty level.** When a row reported children but its level comes back empty, add a state row with `p.ttable__msg` ("No child units to show under Exeter branch.").
- **More rows than one page.** End the level with a state row holding `ttable__more`: a `ttable__msg` that counts what is shown and names the parent ("Showing 3 of 5 branches in North region"), and either "Show 2 more" (`btn btn--secondary btn--sm`) to append, or `pager pager--compact` with the range in the message ("26–50 of 60 branches in South region") and an `aria-label` that names the level ("Branches of South region"). Pick one of the two for the whole table. The top level keeps the `pager--bar` in `dtable__foot`.
- **A repeated row.** Track each level's ancestor IDs as you render it. A row whose ID is already among them never gets a toggle, so a cycle cannot loop requests. Put `ri-loop-left-line` in its `ttable__pad` and say why in a `table__s` ("Repeats higher up, so it is not expanded again.").

Child levels reuse the table's sort, search and filters, starting at page one with the default page size. When the filters hide every child of an open row, say so in its empty state rather than implying the row has none.

Use it when parent and child rows share columns worth comparing (counts, vehicles, status) and readers need to open a branch in place without losing the rest. Do not use it to show where one record sits among its parents (use `TreeView`), when levels have different columns (link each row to its own table instead), or for a fixed set of headings over a short list (use `rowgroup`).

**A table with disclosure buttons, not `role="treegrid"`.** The table keeps its native semantics, and each toggle is an ordinary button that Tab reaches in reading order. Screen-reader table commands still move by row and column, and the links in the cells work as links. A treegrid would need `aria-level`, `aria-setsize`, `aria-posinset` and `aria-expanded` on every row, one tab stop with arrow keys across every row and cell, Right and Left to open and close, and Enter to step into a cell's own controls. That model takes away the table commands readers already use, and screen-reader support for it is uneven. Use `role="treegrid"` only when the rows are themselves a selection or editing surface, such as a file manager where readers select rows and move between cells with the arrow keys. Here they are rows of links to open.

**Accessibility.**

- Indentation is visual only, so state each row's place in words as well: a Parent column (as in the preview), a Kind column, or an `sr` "level 2" in the name cell. Say in the `caption` that a row with a toggle lists its child units directly below it.
- Leave out `aria-controls` on the toggle: child rows are siblings in the `tbody`, with no single element to point at. `aria-expanded` carries the state.
- Keep focus on the toggle while its level opens, loads, fails, pages and closes.
- Abort a level's request when its row closes or the table leaves the page, and ignore late answers.
- The toggle's label is read as part of the row header, so keep it short and let it name the row.

## Markup and usage notes: DataTable

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The table with its working parts in one frame: a title and count, tools, search and filter chips, sortable headers, row selection with a bulk bar, frozen columns, row actions, loading, empty and error states, and a pager with rows-per-page.

You provide the rows for the current page, the total, the columns (label, sortable, numeric, filter kind), the query (search, filters, sort, page, page size) and what each action does. The component provides the frame and the layout and states of every part. Keep the query in the URL, so a searched, filtered and sorted page can be shared, bookmarked and reached with Back. The same query shape then serves a table filtered in the browser and one filtered by the server.

Everything that belongs to the table sits inside its border, so the table reads as one object rather than three.

- **`dtable__top`** carries the title (`dtable__t`, set in the display face), the total (`dtable__n`) and the tools at its end. Keep the tools to refresh, download and the column chooser (`dtable__pop` holding a `menu--scroll`, with "Compact rows" in its footer). When rows are checked, the same bar switches to `is-sel`: it says how many are selected, shows the bulk actions and a "Clear selection" button. It is one row of controls in two states, never a second bar sliding in below the first. Keep one filled button there, and let a destructive action be it, naming the count ("Delete 2 requests").
- **`dtable__bar`** holds the search on its first line, with "Clear filters" at its end while anything is narrowed, and one filter chip per filterable column on the second (see `FilterChips`).
- **`dtable__scroll`** scrolls the table both ways. Use `table--sticky` whenever the body scrolls, because a header that scrolls away turns every figure into a guess. Use `table--nowrap` so each row stays one line and a wide table scrolls sideways instead of wrapping. Set `is-scrolled` on the scroller while `scrollLeft > 0`, so the frozen columns cast their edge shadow.
- **`dtable__foot`** holds the `pager--bar`: the range and total ("1–25 of 1,284"), the rows-per-page control, and the page buttons.

**Columns.** The first data column names the row: make it a `th scope="row"`, put its second line in `table__s`, and freeze it with `is-pin`. With a selection column, both freeze: `col-sel is-pin` first, then `is-pin is-pin--next`, which starts where the 44px selection column ends (`--dtable-sel-w`). Freeze the action column at the far edge with `col-act is-pin-end`, and give each icon button an `aria-label` that names the row. Its tooltip opens to the left, inside the table. Numeric columns take `col-num` and are right-aligned in tabular figures. Mark the sorted column with `aria-sort` on its `th` and let the arrow follow it: an arrow on every column says nothing.

**States.** While a page loads, keep the header and put skeleton rows (`skel`, varied widths) in the body, with `aria-busy` on the table. With no rows at all, show an `EmptyState` inside the frame that says how rows will arrive. With no rows because of the search or filters, say so and offer "Clear filters" as the primary action, because the reader's own narrowing is the likely cause. When rows fail to load, show a `notice` in the frame with what happened and Retry. If a sort is the likely cause, offer "Clear sorting" too. Never show an empty table for an error.

Menus and tooltips must render in an overlay layer, not inside the frame: `dtable` clips its contents to keep its rounded corners. Use `table--compact` for dense review work, and offer it as the reader's choice, not the default.
