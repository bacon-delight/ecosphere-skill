# Recipes

Worked compositions for the screens most apps need. Read each component's API before changing a prop.

The recipes are in Vue. In React, write the same components and props through the table in [setup.md](setup.md) ("Vue to React"); for example, the form below becomes:

```tsx
<form onSubmit={(e) => { e.preventDefault(); save(); }}>
	<EcoFieldGrid>
		<EcoTextField value={form.name} onChange={(name) => setForm({ ...form, name })} label="Full name" required error={errors.name} />
		<EcoEmailField value={form.email} onChange={(email) => setForm({ ...form, email })} label="Email" required />
	</EcoFieldGrid>
	<EcoButton variant="primary" type="submit" disabled={saving}>Save student</EcoButton>
</form>
```

## Shell and navigation

```vue
<EcoAppShell brand="Campus" brand-suffix="Admin" where="Students" v-model:rail="rail">
	<template #nav>
		<EcoNavSection label="People" />
		<EcoNavItem icon="group-line" label="Students" :to="{ name: 'students' }" />
		<EcoNavItem icon="user-star-line" label="Faculty" :to="{ name: 'faculty' }" :count="3" />
	</template>
	<template #topbar-end>
		<EcoIconButton icon="notification-3-line" label="Notifications" dot />
	</template>
	<EcoPageHeader eyebrow="People" title="Students" description="Everyone enrolled this term.">
		<template #actions><EcoButton variant="primary" icon="add-line">Add student</EcoButton></template>
	</EcoPageHeader>
	<RouterView />
</EcoAppShell>
```

`EcoNavItem` renders through RouterLink when `to` is set and vue-router is installed; the route match sets the active state.

## Forms

Fields carry their own label, hint and error. Never wrap them in another label component.

```vue
<form @submit.prevent="save">
	<EcoFieldGrid>
		<EcoTextField v-model="form.name" label="Full name" required :error="errors.name" />
		<EcoEmailField v-model="form.email" label="Email" required />
	</EcoFieldGrid>
	<EcoSelect v-model="form.grade" label="Grade" :options="grades" placeholder="Choose a grade" />
	<EcoDatePicker v-model="form.joined" label="Joining date" hint="DD MMM YYYY" />
	<EcoButton variant="primary" type="submit" :disabled="saving">Save student</EcoButton>
</form>
```

- Options are `{ label, value, hint?, icon?, disabled? }` (`EcoOption`).
- A field shows one line: `hint` gives the format, and `error` replaces it when the value is wrong.
- For layout between fields, use flex or grid with `gap: var(--gap-inline)` or `var(--gap-card)` in the app's own CSS.
- Before relying on `loading` on `EcoButton`, `searchable`/`clearable` on `EcoSelect`, or `EcoSwitch`, check that the installed version has them. Otherwise disable the button while saving and use `EcoCheckbox` for an on/off setting.

## Data table

```vue
<script setup lang="ts">
import type { EcoTableColumn, EcoTableSort, EcoRowKey } from "vue-ecosphere";
const columns: EcoTableColumn[] = [
	{ key: "name", label: "Student", sortable: true },
	{ key: "grade", label: "Grade" },
	{ key: "fees", label: "Fees due", numeric: true, format: (v) => inr.format(v as number) },
	{ key: "actions", label: "Actions", action: true },
];
const sort = ref<EcoTableSort | null>({ key: "name", dir: "asc" });
const selected = ref<EcoRowKey[]>([]);
</script>

<template>
	<EcoDataTable title="Students" :count="total" :columns="columns" :rows="rows" row-key="id"
		:loading="loading" :error="loadError" @retry="load"
		selectable v-model:selected="selected" v-model:sort="sort" manual-sort>
		<template #cell-name="{ row }"><span class="table__t">{{ row.name }}</span><span class="table__s">{{ row.admission_no }}</span></template>
		<template #cell-actions="{ row }"><EcoIconButton icon="more-2-line" label="More actions" size="sm" @click="open(row)" /></template>
		<template #actions="{ selected }"><EcoButton variant="danger" size="sm">Remove {{ selected.length }} students</EcoButton></template>
		<template #empty><EcoEmptyState icon="group-line" title="No students yet" text="Students appear here once admissions are approved." /></template>
		<template #footer><EcoPagination :total="total" v-model:page="page" v-model:page-size="pageSize" form="bar" :page-sizes="[25, 50, 100]" /></template>
	</EcoDataTable>
</template>
```

- Cell slots are `#cell-<key>` with `{ row, value, index }`, and header slots are `#head-<key>`.
- Use `manual-sort` when the server sorts.
- `loading` keeps the header and shows skeleton rows. `error` replaces the body with a notice and Retry. Never show an empty table for a failed load.

## Dialog, drawer and confirmation

```vue
<EcoDialog v-model:open="open" title="Delete request" subtitle="The request and its history are removed for everyone."
	danger confirm-label="Delete request" :confirm-disabled="busy" @confirm="remove" />

<EcoDrawer v-model:open="drawer" title="Student details">
	<EcoKeyValue :items="[{ term: 'Admission no.', value: s.no, num: true }, { term: 'Guardian', value: s.guardian }]" />
	<template #actions><EcoButton variant="primary" @click="edit">Edit student</EcoButton></template>
</EcoDrawer>
```

- `@confirm` doesn't close the dialog. Close it yourself (`open = false`) once the work succeeds.
- For a confirmation: if the installed version exports `useConfirm`, call `if (await confirm({...}))` with an `<EcoConfirmHost />` mounted once. Otherwise use one `EcoDialog` with `danger` and a consequence-named `confirm-label`. Never use `window.confirm`.

## Toasts

```ts
import { useToast } from "vue-ecosphere";
const toast = useToast();
toast.success("Student added");
toast.danger("Upload failed", { description: "The file is over 10 MB. Choose a smaller file and try again." });
```

Mount `<EcoToaster />` once in `App.vue` (in React, next to the root, as in [setup.md](setup.md)). The tones are `success`, `warning`, `danger`, `info` and `accent`.

## Empty, loading and error states

Show exactly one state at a time, in this order: loading, then error, then empty, then content.

- Loading: `<EcoSkeleton shape="row" :count="3" label="Loading invoices…" />`.
- Error: `<EcoNotice title="Invoices could not load." :text="err" action="Retry" @action="load" />`.
- Empty: `<EcoEmptyState title="No invoices yet" text="Invoices appear once the first bill is issued." action-label="Create invoice" @action="create" />`.

See [loading-state](../references/components/loading-state.md) for the API, and its docs page for inline and one-line variants.

## Figures and charts

```vue
<EcoKpi label="Attendance" :value="'94.2%'" delta="+1.3 pts" trend="up" judgement="good" vs="last week" />
<EcoBarChart title="Fee collection" :labels="months" :data="collected" unit="₹" :value-format="(v) => inr.format(v)" />
<EcoDonutChart title="Seats" :data="[{ label: 'Filled', value: 412 }, { label: 'Open', value: 88 }]" />
```

Charts colour themselves from the chart tokens; never pass colours. Give a chart a `title`, or an `aria-label` when it has no title.

## Tabs and segmented filters

```vue
<EcoTabs v-model="tab" size="page" :items="[{ key: 'all', label: 'All', count: 128 }, { key: 'flagged', label: 'Flagged', count: 4, notify: true }]" />
<EcoSegmented v-model="period" label="Period" :options="[{ label: 'Day', value: 'day' }, { label: 'Week', value: 'week' }]" />
```

## Icons

Check that an icon exists before using it:

```bash
grep -o "\.ri-calendar-check-line:before" node_modules/*-ecosphere/dist/ecosphere.css
```

Use `-line` icons by default and `-fill` only for a pressed or selected state. All 3,000+ RemixIcon glyphs ship in the stylesheet.
