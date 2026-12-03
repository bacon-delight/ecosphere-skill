# Data table

Group: Data display · Docs: https://ecosphere.dev/docs/data/data-table · Components: `EcoDataTable`

The table with its working parts in one frame: title and count, tools, search, sortable headers, selection with a bulk bar, frozen columns and a pager.

## Examples

### Toolbar, search, selection and frozen columns

Search, sort, check rows to see the selection bar, and delete them. Scroll sideways: the name and action columns stay.

Vue:

```vue
<script setup lang="ts">
import type { EcoRowKey, EcoTableColumn, EcoTableSort } from "vue-ecosphere";
import { computed, ref } from "vue";

type Tone = "warning" | "danger" | "accent";
interface Row {
	id: string;
	request: string;
	sub: string;
	initials: string;
	owner: string;
	status: string;
	tone: Tone;
	destination: string;
	region: string;
	created: string;
	createdAt: number;
	age: number;
	seats: number;
	cost: number;
}
const all: Row[] = [
	{ id: "1", request: "Access review", sub: "Contractor group", initials: "GK", owner: "Grace Kim", status: "Pending", tone: "warning", destination: "Primary cluster", region: "eu-west-1", created: "12 Nov 2026", createdAt: 20261112, age: 12, seats: 14, cost: 1240 },
	{ id: "2", request: "Cluster failover drill", sub: "Quarterly test", initials: "AW", owner: "Adam Woods", status: "Blocked", tone: "danger", destination: "Primary cluster", region: "us-east-2", created: "3 Nov 2026", createdAt: 20261103, age: 21, seats: 32, cost: 4980 },
	{ id: "3", request: "Deploy request", sub: "Release 4.12", initials: "DO", owner: "Daniel Okafor", status: "Pending", tone: "warning", destination: "Primary cluster", region: "eu-west-1", created: "21 Nov 2026", createdAt: 20261121, age: 3, seats: 12, cost: 860 },
	{ id: "4", request: "Key rotation", sub: "Primary cluster", initials: "FA", owner: "Felipe Alfaro", status: "Pending", tone: "warning", destination: "Primary cluster", region: "ap-south-1", created: "18 Nov 2026", createdAt: 20261118, age: 6, seats: 31, cost: 2115.5 },
	{ id: "5", request: "Replica resize", sub: "Analytics cluster", initials: "EP", owner: "Elena Petrova", status: "Pending", tone: "warning", destination: "Analytics warehouse", region: "eu-central-1", created: "20 Nov 2026", createdAt: 20261120, age: 4, seats: 18, cost: 1602 },
	{ id: "6", request: "Seat increase", sub: "40 → 55 seats", initials: "KC", owner: "Kiara Casmer", status: "Blocked", tone: "danger", destination: "Edge cache", region: "us-west-1", created: "15 Nov 2026", createdAt: 20261115, age: 9, seats: 55, cost: 6050 },
	{ id: "7", request: "Usage export", sub: "Monthly report", initials: "HS", owner: "Hana Sato", status: "In review", tone: "accent", destination: "Analytics warehouse", region: "ap-northeast-1", created: "22 Nov 2026", createdAt: 20261122, age: 2, seats: 9, cost: 420 },
];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const columns: EcoTableColumn[] = [
	{ key: "request", label: "Request", sortable: true },
	{ key: "owner", label: "Owner", sortable: true },
	{ key: "status", label: "Status" },
	{ key: "destination", label: "Destination" },
	{ key: "region", label: "Region" },
	{ key: "created", label: "Created", sortable: true, sortValue: (r) => r.createdAt },
	{ key: "age", label: "Age", numeric: true, sortable: true, format: (v) => `${v}d` },
	{ key: "seats", label: "Seats", numeric: true, sortable: true },
	{ key: "cost", label: "Monthly cost", numeric: true, format: (v) => money.format(v as number) },
	{ key: "actions", label: "Actions", action: true },
];
const rows = ref<Row[]>([...all]);
const query = ref("cluster");
const sort = ref<EcoTableSort | null>({ key: "request", dir: "asc" });
const selected = ref<EcoRowKey[]>([]);
const shown = computed(() => {
	const q = query.value.trim().toLowerCase();
	if (!q) return rows.value;
	return rows.value.filter((r) => [r.request, r.sub, r.owner, r.destination].some((s) => s.toLowerCase().includes(q)));
});
</script>

<template>
<EcoDataTable
  title="Open requests"
  :count="rows.length"
  :columns="columns"
  :rows="shown"
  selectable
  pin-first
  pin-last
  max-height="330px"
  v-model:selected="selected"
  v-model:sort="sort"
  :row-label="(r) => r.request"
>
  <template #tools>
    <button class="iconbtn iconbtn--sm" type="button" aria-label="Refresh"><i class="ri-refresh-line" aria-hidden="true"></i></button>
    <button class="iconbtn iconbtn--sm" type="button" aria-label="Download"><i class="ri-download-2-line" aria-hidden="true"></i></button>
  </template>
  <template #actions="{ selected }">
    <button class="btn btn--secondary btn--sm" type="button"><i class="ri-user-shared-line" aria-hidden="true"></i>Reassign</button>
    <button class="btn btn--danger btn--sm" type="button" @click="remove(selected)">
      <i class="ri-delete-bin-line" aria-hidden="true"></i>Delete {{ selected.length }} requests</button>
  </template>
  <template #bar>
    <div class="dtable__find"><!-- EcoSearchField + "Clear filters" --></div>
  </template>
  <template #cell-request="{ row }">
    <span class="table__t">{{ row.request }}</span><span class="table__s">{{ row.sub }}</span>
  </template>
  <template #empty>
    <div class="empty">…No matches…</div>
  </template>
  <template #footer>
    <div class="pager pager--bar"><p class="pager__c">1–7 of 7</p>…</div>
  </template>
</EcoDataTable>
</template>
```

React:

```tsx
const [selected, setSelected] = useState<EcoRowKey[]>([]);
const [sort, setSort] = useState<EcoTableSort | null>({ key: "request", dir: "asc" });

<EcoDataTable
  title="Open requests"
  count={rows.length}
  columns={columns}
  rows={shown}
  selectable
  pinFirst
  pinLast
  maxHeight="330px"
  selected={selected}
  onSelectedChange={setSelected}
  sort={sort}
  onSortChange={setSort}
  rowLabel={(r) => r.request}
  tools={
    <>
      <button className="iconbtn iconbtn--sm" type="button" aria-label="Refresh"><i className="ri-refresh-line" aria-hidden="true"></i></button>
      <button className="iconbtn iconbtn--sm" type="button" aria-label="Download"><i className="ri-download-2-line" aria-hidden="true"></i></button>
    </>
  }
  renderActions={({ selected }) => (
    <>
      <button className="btn btn--secondary btn--sm" type="button"><i className="ri-user-shared-line" aria-hidden="true"></i>Reassign</button>
      <button className="btn btn--danger btn--sm" type="button" onClick={() => remove(selected)}>
        <i className="ri-delete-bin-line" aria-hidden="true"></i>Delete {selected.length} requests</button>
    </>
  )}
  bar={<div className="dtable__find">{/* EcoSearchField + "Clear filters" */}</div>}
  renderCell={{
    request: ({ row }) => (
      <><span className="table__t">{row.request}</span><span className="table__s">{row.sub}</span></>
    ),
  }}
  empty={<div className="empty">…No matches…</div>}
  footer={<div className="pager pager--bar"><p className="pager__c">1–7 of 7</p>…</div>}
/>
```

### Expandable rows

Open a row with its chevron to see the rest of its record. Rows still select, sort and pin as usual; the detail row stays under its row.

Vue:

```vue
<script setup lang="ts">
import type { EcoRowKey, EcoTableColumn } from "vue-ecosphere";
import { ref } from "vue";

type Tone = "warning" | "danger" | "accent";
interface Row {
	id: string;
	request: string;
	sub: string;
	initials: string;
	owner: string;
	status: string;
	tone: Tone;
	destination: string;
	region: string;
	created: string;
	createdAt: number;
	age: number;
	seats: number;
	cost: number;
}
const all: Row[] = [
	{ id: "1", request: "Access review", sub: "Contractor group", initials: "GK", owner: "Grace Kim", status: "Pending", tone: "warning", destination: "Primary cluster", region: "eu-west-1", created: "12 Nov 2026", createdAt: 20261112, age: 12, seats: 14, cost: 1240 },
	{ id: "2", request: "Cluster failover drill", sub: "Quarterly test", initials: "AW", owner: "Adam Woods", status: "Blocked", tone: "danger", destination: "Primary cluster", region: "us-east-2", created: "3 Nov 2026", createdAt: 20261103, age: 21, seats: 32, cost: 4980 },
	{ id: "3", request: "Deploy request", sub: "Release 4.12", initials: "DO", owner: "Daniel Okafor", status: "Pending", tone: "warning", destination: "Primary cluster", region: "eu-west-1", created: "21 Nov 2026", createdAt: 20261121, age: 3, seats: 12, cost: 860 },
	{ id: "4", request: "Key rotation", sub: "Primary cluster", initials: "FA", owner: "Felipe Alfaro", status: "Pending", tone: "warning", destination: "Primary cluster", region: "ap-south-1", created: "18 Nov 2026", createdAt: 20261118, age: 6, seats: 31, cost: 2115.5 },
	{ id: "5", request: "Replica resize", sub: "Analytics cluster", initials: "EP", owner: "Elena Petrova", status: "Pending", tone: "warning", destination: "Analytics warehouse", region: "eu-central-1", created: "20 Nov 2026", createdAt: 20261120, age: 4, seats: 18, cost: 1602 },
	{ id: "6", request: "Seat increase", sub: "40 → 55 seats", initials: "KC", owner: "Kiara Casmer", status: "Blocked", tone: "danger", destination: "Edge cache", region: "us-west-1", created: "15 Nov 2026", createdAt: 20261115, age: 9, seats: 55, cost: 6050 },
	{ id: "7", request: "Usage export", sub: "Monthly report", initials: "HS", owner: "Hana Sato", status: "In review", tone: "accent", destination: "Analytics warehouse", region: "ap-northeast-1", created: "22 Nov 2026", createdAt: 20261122, age: 2, seats: 9, cost: 420 },
];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const columns: EcoTableColumn[] = [
	{ key: "request", label: "Request", sortable: true },
	{ key: "owner", label: "Owner", sortable: true },
	{ key: "status", label: "Status" },
	{ key: "destination", label: "Destination" },
	{ key: "region", label: "Region" },
	{ key: "created", label: "Created", sortable: true, sortValue: (r) => r.createdAt },
	{ key: "age", label: "Age", numeric: true, sortable: true, format: (v) => `${v}d` },
	{ key: "seats", label: "Seats", numeric: true, sortable: true },
	{ key: "cost", label: "Monthly cost", numeric: true, format: (v) => money.format(v as number) },
	{ key: "actions", label: "Actions", action: true },
];
const rows = ref<Row[]>([...all]);
const selected = ref<EcoRowKey[]>([]);
const expanded = ref<EcoRowKey[]>(["4"]);
</script>

<template>
<EcoDataTable
  title="Open requests"
  :columns="columns"
  :rows="rows"
  selectable
  expandable
  compact
  v-model:selected="selected"
  v-model:expanded="expanded"
  :row-label="(r) => r.request"
>
  <template #cell-request="{ row }">
    <span class="table__t">{{ row.request }}</span><span class="table__s">{{ row.sub }}</span>
  </template>
  <template #expanded="{ row }">
    <EcoKeyValue grid :items="[
      { term: 'Destination', value: row.destination },
      { term: 'Region', value: row.region, num: true },
      { term: 'Created', value: row.created },
      { term: 'Seats', value: row.seats, num: true },
      { term: 'Monthly cost', value: money.format(row.cost), num: true },
    ]" />
  </template>
</EcoDataTable>
<!-- Only some rows: :expandable="(row) => row.status !== 'Blocked'" -->
</template>
```

React:

```tsx
const [selected, setSelected] = useState<EcoRowKey[]>([]);
const [expanded, setExpanded] = useState<EcoRowKey[]>([]);

<EcoDataTable
  title="Open requests"
  columns={columns}
  rows={rows}
  selectable
  expandable
  compact
  selected={selected}
  onSelectedChange={setSelected}
  expanded={expanded}
  onExpandedChange={setExpanded}
  rowLabel={(r) => r.request}
  renderCell={{
    request: ({ row }) => (
      <><span className="table__t">{row.request}</span><span className="table__s">{row.sub}</span></>
    ),
  }}
  renderExpanded={({ row }) => (
    <EcoKeyValue grid items={[
      { term: "Destination", value: row.destination },
      { term: "Region", value: row.region, num: true },
      { term: "Created", value: row.created },
      { term: "Seats", value: row.seats, num: true },
      { term: "Monthly cost", value: money.format(row.cost), num: true },
    ]} />
  )}
/>
// Only some rows: expandable={(row) => row.status !== "Blocked"}
```

### Loading and error

Keep the header while a page loads. Never show an empty table for an error: say what happened and offer Retry.

Vue:

```vue
<script setup lang="ts">
import type { EcoTableColumn, EcoTableSort } from "vue-ecosphere";
import { ref } from "vue";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const columns: EcoTableColumn[] = [
	{ key: "request", label: "Request", sortable: true },
	{ key: "owner", label: "Owner", sortable: true },
	{ key: "status", label: "Status" },
	{ key: "destination", label: "Destination" },
	{ key: "region", label: "Region" },
	{ key: "created", label: "Created", sortable: true, sortValue: (r) => r.createdAt },
	{ key: "age", label: "Age", numeric: true, sortable: true, format: (v) => `${v}d` },
	{ key: "seats", label: "Seats", numeric: true, sortable: true },
	{ key: "cost", label: "Monthly cost", numeric: true, format: (v) => money.format(v as number) },
	{ key: "actions", label: "Actions", action: true },
];
const sort = ref<EcoTableSort | null>({ key: "request", dir: "asc" });
</script>

<template>
<EcoDataTable title="Open requests" :columns="columns" :rows="[]" loading />
<EcoDataTable title="Open requests" error="The server took too long to sort by Monthly cost. Clearing the sort usually helps." @retry="load">
  <template #error-actions>
    <button class="btn btn--secondary btn--sm" type="button" @click="sort = null">Clear sorting</button>
    <button class="btn btn--secondary btn--sm" type="button" @click="load">Retry</button>
  </template>
</EcoDataTable>
</template>
```

React:

```tsx
<EcoDataTable title="Open requests" columns={columns} rows={[]} loading />
<EcoDataTable
  title="Open requests"
  error="The server took too long to sort by Monthly cost. Clearing the sort usually helps."
  onRetry={load}
  errorActions={
    <>
      <button className="btn btn--secondary btn--sm" type="button" onClick={() => setSort(null)}>Clear sorting</button>
      <button className="btn btn--secondary btn--sm" type="button" onClick={load}>Retry</button>
    </>
  }
/>
```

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
| `sticky` | `boolean` | `true` | The frame’s defaults: sticky header, one line per row, first column as row header. |
| `nowrap` | `boolean` | `true` | The frame’s defaults: sticky header, one line per row, first column as row header. |
| `pinFirst` | `boolean` | `false` | Freeze the name (and selection) column and the action column; compact rows. |
| `pinLast` | `boolean` | `false` | Freeze the name (and selection) column and the action column; compact rows. |
| `rowHeader` | `boolean` | `true` | The frame’s defaults: sticky header, one line per row, first column as row header. |
| `selectable` | `boolean` | — |  |
| `manualSort` | `boolean` | — | Sorting, internal unless manualSort (server-side). |
| `loading` | `boolean` | `false` | Header stays, skeleton rows in the body, aria-busy. |
| `maxHeight` | `string` | — | Scroll area height, e.g. "330px" (the stylesheet default is 420px). |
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

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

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
