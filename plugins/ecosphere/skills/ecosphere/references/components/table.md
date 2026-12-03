# Table

Group: Data display · Docs: https://ecosphere.dev/docs/data/table · Components: `EcoTable`

The base table: a header, hairline-separated rows, figure columns, sorting, selection, a sticky header and frozen columns.

## Examples

### Table

Keep the identifying column first with a subtitle; put figures in a numeric column. Never stripe.

Vue:

```vue
<script setup lang="ts">
type Tone = "success" | "warning" | "danger" | "accent" | "neutral";
interface Req {
	id: string;
	request: string;
	sub: string;
	initials: string;
	owner: string;
	team: string;
	status: string;
	tone: Tone;
	age: number;
	seats: number;
	update: string;
	region: string;
}
const requests: Req[] = [
	{ id: "r1", request: "Deploy request", sub: "Release 4.12", initials: "DO", owner: "Daniel Okafor", team: "SRE", status: "Pending", tone: "warning", age: 3, seats: 12, update: "Two checks running", region: "ap-south-1" },
	{ id: "r2", request: "Access review", sub: "Contractor group", initials: "GK", owner: "Grace Kim", team: "Security", status: "Approved", tone: "success", age: 1, seats: 4, update: "Approved by Security", region: "us-east-1" },
	{ id: "r3", request: "Domain transfer", sub: "northwind.example", initials: "AW", owner: "Adam Woods", team: "Platform", status: "Blocked", tone: "danger", age: 9, seats: 27, update: "Waiting on registrar", region: "eu-west-2" },
	{ id: "r4", request: "Seat increase", sub: "40 → 55 seats", initials: "EP", owner: "Elena Petrova", team: "Finance", status: "Draft", tone: "neutral", age: 2, seats: 8, update: "Sent to Finance", region: "ap-south-1" },
	{ id: "r5", request: "Data export", sub: "Q3 activity", initials: "KC", owner: "Kiara Casmer", team: "Analytics", status: "In review", tone: "accent", age: 5, seats: 19, update: "In review", region: "us-west-2" },
];
</script>

<template>
<EcoTable :columns="[
    { key: 'request', label: 'Request' },
    { key: 'owner', label: 'Owner' },
    { key: 'status', label: 'Status' },
    { key: 'age', label: 'Age', numeric: true, format: (v) => v + 'd' },
  ]" :rows="requests">
  <template #cell-request="{ row }">
    <span class="table__t">{{ row.request }}</span><span class="table__s">{{ row.sub }}</span>
  </template>
  <template #cell-owner="{ row }">
    <span class="table__cell"><span class="avatar avatar--xs" aria-hidden="true">{{ row.initials }}</span>{{ row.owner }}</span>
  </template>
  <template #cell-status="{ row }">
    <span class="badge" :class="'badge--' + row.tone"><span class="badge__dot" aria-hidden="true"></span>{{ row.status }}</span>
  </template>
</EcoTable>
</template>
```

React:

```tsx
<EcoTable
  columns={[
    { key: "request", label: "Request" },
    { key: "owner", label: "Owner" },
    { key: "status", label: "Status" },
    { key: "age", label: "Age", numeric: true, format: (v) => v + "d" },
  ]}
  rows={requests}
  renderCell={{
    request: ({ row }) => (
      <><span className="table__t">{row.request}</span><span className="table__s">{row.sub}</span></>
    ),
    owner: ({ row }) => (
      <span className="table__cell"><span className="avatar avatar--xs" aria-hidden="true">{row.initials}</span>{row.owner}</span>
    ),
    status: ({ row }) => (
      <span className={"badge badge--" + row.tone}><span className="badge__dot" aria-hidden="true"></span>{row.status}</span>
    ),
  }}
/>
```

### Compact

For dense review work, offered as the reader’s choice.

Vue:

```vue
<script setup lang="ts">
import type { EcoTableColumn } from "vue-ecosphere";

type Tone = "success" | "warning" | "danger" | "accent" | "neutral";
interface Req {
	id: string;
	request: string;
	sub: string;
	initials: string;
	owner: string;
	team: string;
	status: string;
	tone: Tone;
	age: number;
	seats: number;
	update: string;
	region: string;
}
const requests: Req[] = [
	{ id: "r1", request: "Deploy request", sub: "Release 4.12", initials: "DO", owner: "Daniel Okafor", team: "SRE", status: "Pending", tone: "warning", age: 3, seats: 12, update: "Two checks running", region: "ap-south-1" },
	{ id: "r2", request: "Access review", sub: "Contractor group", initials: "GK", owner: "Grace Kim", team: "Security", status: "Approved", tone: "success", age: 1, seats: 4, update: "Approved by Security", region: "us-east-1" },
	{ id: "r3", request: "Domain transfer", sub: "northwind.example", initials: "AW", owner: "Adam Woods", team: "Platform", status: "Blocked", tone: "danger", age: 9, seats: 27, update: "Waiting on registrar", region: "eu-west-2" },
	{ id: "r4", request: "Seat increase", sub: "40 → 55 seats", initials: "EP", owner: "Elena Petrova", team: "Finance", status: "Draft", tone: "neutral", age: 2, seats: 8, update: "Sent to Finance", region: "ap-south-1" },
	{ id: "r5", request: "Data export", sub: "Q3 activity", initials: "KC", owner: "Kiara Casmer", team: "Analytics", status: "In review", tone: "accent", age: 5, seats: 19, update: "In review", region: "us-west-2" },
];
const days = (v: unknown) => `${v}d`;
const columns: EcoTableColumn[] = [
	{ key: "request", label: "Request" },
	{ key: "owner", label: "Owner" },
	{ key: "status", label: "Status" },
	{ key: "age", label: "Age", numeric: true, format: days },
];
</script>

<template>
<EcoTable compact :columns="columns" :rows="requests"> … </EcoTable>
</template>
```

React:

```tsx
<EcoTable compact columns={columns} rows={requests} renderCell={…} />
```

### Sortable

Click a header: ascending, descending, then off. Only the sorted column shows its arrow.

Vue:

```vue
<script setup lang="ts">
import type { EcoTableSort } from "vue-ecosphere";
import { ref } from "vue";

type Tone = "success" | "warning" | "danger" | "accent" | "neutral";
interface Req {
	id: string;
	request: string;
	sub: string;
	initials: string;
	owner: string;
	team: string;
	status: string;
	tone: Tone;
	age: number;
	seats: number;
	update: string;
	region: string;
}
const requests: Req[] = [
	{ id: "r1", request: "Deploy request", sub: "Release 4.12", initials: "DO", owner: "Daniel Okafor", team: "SRE", status: "Pending", tone: "warning", age: 3, seats: 12, update: "Two checks running", region: "ap-south-1" },
	{ id: "r2", request: "Access review", sub: "Contractor group", initials: "GK", owner: "Grace Kim", team: "Security", status: "Approved", tone: "success", age: 1, seats: 4, update: "Approved by Security", region: "us-east-1" },
	{ id: "r3", request: "Domain transfer", sub: "northwind.example", initials: "AW", owner: "Adam Woods", team: "Platform", status: "Blocked", tone: "danger", age: 9, seats: 27, update: "Waiting on registrar", region: "eu-west-2" },
	{ id: "r4", request: "Seat increase", sub: "40 → 55 seats", initials: "EP", owner: "Elena Petrova", team: "Finance", status: "Draft", tone: "neutral", age: 2, seats: 8, update: "Sent to Finance", region: "ap-south-1" },
	{ id: "r5", request: "Data export", sub: "Q3 activity", initials: "KC", owner: "Kiara Casmer", team: "Analytics", status: "In review", tone: "accent", age: 5, seats: 19, update: "In review", region: "us-west-2" },
];
const sort = ref<EcoTableSort | null>({ key: "age", dir: "desc" });
</script>

<template>
<!-- sortable: true on a column; the table sorts its rows unless manual-sort is set -->
<EcoTable v-model:sort="sort" :columns="[
  { key: 'request', label: 'Request', sortable: true },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'status', label: 'Status' },
  { key: 'age', label: 'Age', numeric: true, sortable: true, format: (v) => v + 'd' },
]" :rows="requests" />
</template>
```

React:

```tsx
// sortable: true on a column; the table sorts its rows unless manualSort is set
const [sort, setSort] = useState<EcoTableSort | null>(null);

<EcoTable
  sort={sort}
  onSortChange={setSort}
  columns={[
    { key: "request", label: "Request", sortable: true },
    { key: "owner", label: "Owner", sortable: true },
    { key: "status", label: "Status" },
    { key: "age", label: "Age", numeric: true, sortable: true, format: (v) => v + "d" },
  ]}
  rows={requests}
/>
```

### Selectable

Check rows, or the header to select the page. With some rows checked the header box is indeterminate.

Vue:

```vue
<script setup lang="ts">
import type { EcoRowKey, EcoTableColumn } from "vue-ecosphere";
import { ref } from "vue";

type Tone = "success" | "warning" | "danger" | "accent" | "neutral";
interface Req {
	id: string;
	request: string;
	sub: string;
	initials: string;
	owner: string;
	team: string;
	status: string;
	tone: Tone;
	age: number;
	seats: number;
	update: string;
	region: string;
}
const requests: Req[] = [
	{ id: "r1", request: "Deploy request", sub: "Release 4.12", initials: "DO", owner: "Daniel Okafor", team: "SRE", status: "Pending", tone: "warning", age: 3, seats: 12, update: "Two checks running", region: "ap-south-1" },
	{ id: "r2", request: "Access review", sub: "Contractor group", initials: "GK", owner: "Grace Kim", team: "Security", status: "Approved", tone: "success", age: 1, seats: 4, update: "Approved by Security", region: "us-east-1" },
	{ id: "r3", request: "Domain transfer", sub: "northwind.example", initials: "AW", owner: "Adam Woods", team: "Platform", status: "Blocked", tone: "danger", age: 9, seats: 27, update: "Waiting on registrar", region: "eu-west-2" },
	{ id: "r4", request: "Seat increase", sub: "40 → 55 seats", initials: "EP", owner: "Elena Petrova", team: "Finance", status: "Draft", tone: "neutral", age: 2, seats: 8, update: "Sent to Finance", region: "ap-south-1" },
	{ id: "r5", request: "Data export", sub: "Q3 activity", initials: "KC", owner: "Kiara Casmer", team: "Analytics", status: "In review", tone: "accent", age: 5, seats: 19, update: "In review", region: "us-west-2" },
];
const days = (v: unknown) => `${v}d`;
const columns: EcoTableColumn[] = [
	{ key: "request", label: "Request" },
	{ key: "owner", label: "Owner" },
	{ key: "status", label: "Status" },
	{ key: "age", label: "Age", numeric: true, format: days },
];
const selected = ref<EcoRowKey[]>(["r1", "r3"]);
</script>

<template>
<EcoTable selectable v-model:selected="selected" :columns="columns" :rows="requests" />
<!-- selected: ["r1", "r3"] — the header checkbox goes indeterminate for a partial page -->
</template>
```

React:

```tsx
const [selected, setSelected] = useState<EcoRowKey[]>(["r1", "r3"]);

<EcoTable selectable selected={selected} onSelectedChange={setSelected} columns={columns} rows={requests} />
// selected: ["r1", "r3"] — the header checkbox goes indeterminate for a partial page
```

### Sticky header

Whenever the body scrolls, keep the header: a header that scrolls away turns every figure into a guess.

Vue:

```vue
<script setup lang="ts">
import type { EcoTableColumn } from "vue-ecosphere";

type Tone = "success" | "warning" | "danger" | "accent" | "neutral";
interface Req {
	id: string;
	request: string;
	sub: string;
	initials: string;
	owner: string;
	team: string;
	status: string;
	tone: Tone;
	age: number;
	seats: number;
	update: string;
	region: string;
}
const requests: Req[] = [
	{ id: "r1", request: "Deploy request", sub: "Release 4.12", initials: "DO", owner: "Daniel Okafor", team: "SRE", status: "Pending", tone: "warning", age: 3, seats: 12, update: "Two checks running", region: "ap-south-1" },
	{ id: "r2", request: "Access review", sub: "Contractor group", initials: "GK", owner: "Grace Kim", team: "Security", status: "Approved", tone: "success", age: 1, seats: 4, update: "Approved by Security", region: "us-east-1" },
	{ id: "r3", request: "Domain transfer", sub: "northwind.example", initials: "AW", owner: "Adam Woods", team: "Platform", status: "Blocked", tone: "danger", age: 9, seats: 27, update: "Waiting on registrar", region: "eu-west-2" },
	{ id: "r4", request: "Seat increase", sub: "40 → 55 seats", initials: "EP", owner: "Elena Petrova", team: "Finance", status: "Draft", tone: "neutral", age: 2, seats: 8, update: "Sent to Finance", region: "ap-south-1" },
	{ id: "r5", request: "Data export", sub: "Q3 activity", initials: "KC", owner: "Kiara Casmer", team: "Analytics", status: "In review", tone: "accent", age: 5, seats: 19, update: "In review", region: "us-west-2" },
];
const extra: Req = { id: "r6", request: "Key rotation", sub: "Primary cluster", initials: "FA", owner: "Felipe Alfaro", team: "SRE", status: "Pending", tone: "warning", age: 6, seats: 31, update: "Scheduled for Friday", region: "eu-central-1" };
const days = (v: unknown) => `${v}d`;
const columns: EcoTableColumn[] = [
	{ key: "request", label: "Request" },
	{ key: "owner", label: "Owner" },
	{ key: "status", label: "Status" },
	{ key: "age", label: "Age", numeric: true, format: days },
];
const many = [...requests, extra, ...requests.map((r) => ({ ...r, id: `${r.id}b` }))];
</script>

<template>
<EcoTable sticky style="max-height: 260px" :columns="columns" :rows="many" />
</template>
```

React:

```tsx
<EcoTable sticky style={{ maxHeight: 260 }} columns={columns} rows={many} />
```

### Frozen first and last columns

A wide table scrolls sideways with the row’s name frozen at the left and its actions at the right. Never pin a middle column.

Vue:

```vue
<script setup lang="ts">
type Tone = "success" | "warning" | "danger" | "accent" | "neutral";
interface Req {
	id: string;
	request: string;
	sub: string;
	initials: string;
	owner: string;
	team: string;
	status: string;
	tone: Tone;
	age: number;
	seats: number;
	update: string;
	region: string;
}
const requests: Req[] = [
	{ id: "r1", request: "Deploy request", sub: "Release 4.12", initials: "DO", owner: "Daniel Okafor", team: "SRE", status: "Pending", tone: "warning", age: 3, seats: 12, update: "Two checks running", region: "ap-south-1" },
	{ id: "r2", request: "Access review", sub: "Contractor group", initials: "GK", owner: "Grace Kim", team: "Security", status: "Approved", tone: "success", age: 1, seats: 4, update: "Approved by Security", region: "us-east-1" },
	{ id: "r3", request: "Domain transfer", sub: "northwind.example", initials: "AW", owner: "Adam Woods", team: "Platform", status: "Blocked", tone: "danger", age: 9, seats: 27, update: "Waiting on registrar", region: "eu-west-2" },
	{ id: "r4", request: "Seat increase", sub: "40 → 55 seats", initials: "EP", owner: "Elena Petrova", team: "Finance", status: "Draft", tone: "neutral", age: 2, seats: 8, update: "Sent to Finance", region: "ap-south-1" },
	{ id: "r5", request: "Data export", sub: "Q3 activity", initials: "KC", owner: "Kiara Casmer", team: "Analytics", status: "In review", tone: "accent", age: 5, seats: 19, update: "In review", region: "us-west-2" },
];
</script>

<template>
<EcoTable pin-first pin-last row-header :columns="[
    { key: 'request', label: 'Request' },
    { key: 'owner', label: 'Owner' }, { key: 'team', label: 'Team' }, { key: 'status', label: 'Status' },
    { key: 'age', label: 'Age', numeric: true }, { key: 'seats', label: 'Seats', numeric: true },
    { key: 'update', label: 'Last update' }, { key: 'region', label: 'Region' },
    { key: 'actions', label: 'Actions', action: true },
  ]" :rows="requests">
  <template #cell-actions="{ row }">
    <span class="table__act">
      <button class="iconbtn iconbtn--sm" type="button" :aria-label="'Open ' + row.request"><i class="ri-arrow-right-up-line" aria-hidden="true"></i></button>
      <button class="iconbtn iconbtn--sm" type="button" :aria-label="'More actions for ' + row.request" aria-haspopup="menu" aria-expanded="false"><i class="ri-more-2-fill" aria-hidden="true"></i></button>
    </span>
  </template>
</EcoTable>
</template>
```

React:

```tsx
<EcoTable
  pinFirst
  pinLast
  rowHeader
  columns={[
    { key: "request", label: "Request" },
    { key: "owner", label: "Owner" }, { key: "team", label: "Team" }, { key: "status", label: "Status" },
    { key: "age", label: "Age", numeric: true }, { key: "seats", label: "Seats", numeric: true },
    { key: "update", label: "Last update" }, { key: "region", label: "Region" },
    { key: "actions", label: "Actions", action: true },
  ]}
  rows={requests}
  renderCell={{
    actions: ({ row }) => (
      <span className="table__act">
        <button className="iconbtn iconbtn--sm" type="button" aria-label={"Open " + row.request}><i className="ri-arrow-right-up-line" aria-hidden="true"></i></button>
        <button className="iconbtn iconbtn--sm" type="button" aria-label={"More actions for " + row.request} aria-haspopup="menu" aria-expanded="false"><i className="ri-more-2-fill" aria-hidden="true"></i></button>
      </span>
    ),
  }}
/>
```

### Empty

With no rows, the #empty slot fills a full-width row. Say what will fill it.

Vue:

```vue
<script setup lang="ts">
import type { EcoTableColumn } from "vue-ecosphere";

const days = (v: unknown) => `${v}d`;
const columns: EcoTableColumn[] = [
	{ key: "request", label: "Request" },
	{ key: "owner", label: "Owner" },
	{ key: "status", label: "Status" },
	{ key: "age", label: "Age", numeric: true, format: days },
];
</script>

<template>
<EcoTable :columns="columns" :rows="[]">
  <template #empty><p class="caption">No requests yet. New requests appear here as soon as someone files one.</p></template>
</EcoTable>
</template>
```

React:

```tsx
<EcoTable
  columns={columns}
  rows={[]}
  empty={<p className="caption">No requests yet. New requests appear here as soon as someone files one.</p>}
/>
```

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

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The base table: a header, hairline-separated rows, a figure column and an optional compact density.

You provide the columns, the rows and the cell content; the table provides the frame (`tablewrap`), the header style, the separators and the hover fill. Hover is `--surface-sunken`, the same as the list row. Selection is a flat `--brand-violet-tint` across the row with a 3px `--accent` rule at its leading edge — the rule carries the state where the eye starts, the tint holds it across the width. It is deliberately not `--accent-tint`: that token is a low-chroma blue-grey and a whole row of it reads as disabled rather than chosen.

Put figures in a `col-num` cell: right-aligned and tabular, header included, so digits line up under their own name. Keep the identifying column first and give it `table__t` plus a `table__s` subtitle rather than a second column nobody sorts by. Do not stripe the rows — the hairline already separates them, and striping fights the selected state for the same signal. Reach for `table--compact` when the reader is scanning for one row among many, not to fit more of a table nobody asked to be dense.

Cells that are controls come from the Campus import. `tpick` is a cell that is a button: borderless until hovered, so a table of fifty of them is not a grid of buttons; dashed and `--text-disabled` under `tpick--empty`, which is what makes an unfilled slot findable by eye; `tpick--clash` in `--danger` when the value conflicts, so the problem is in the cell rather than in a panel elsewhere. `tcell`, `tname` and `tsub` are that import's spelling of `table__cell`, `table__t` and `table__s` and behave identically — use either, but not both in one table.
