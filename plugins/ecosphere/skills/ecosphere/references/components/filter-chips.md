# Filter chips

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/filter-chips · Components: `EcoFilterChips`

One chip per filterable column, each opening its own menu: a checklist of options, a minimum and maximum, or one exact value.

## Examples

### Filter row

Open a chip: Status and Destination apply as each box is ticked; Owner has more than ten options, so it searches; Seats and Age take a range (try a minimum above the maximum); Reference takes one exact value.

Vue:

```vue
<script setup lang="ts">
const filters: EcoFilter[] = [
  { key: "status", label: "Status", options: [{ label: "Pending", value: "Pending" }, …] },
  { key: "destination", label: "Destination", options: […], noun: "destinations" },
  { key: "seats", label: "Seats", kind: "range" },
  { key: "owner", label: "Owner", options: owners, noun: "owners" },  // > 10 → search
  { key: "reference", label: "Reference", kind: "exact", hint: "Enter one exact value. Case and spaces count." },
  { key: "age", label: "Age (days)", kind: "range" },
];
const values = ref({ status: ["Pending", "Blocked", "In review", "Approved"], seats: { min: 10, max: 50 } });
</script>

<EcoFilterChips v-model="values" :filters="filters" label="Filter requests" />
```

React:

```tsx
const filters: EcoFilter[] = [
  { key: "status", label: "Status", options: [{ label: "Pending", value: "Pending" }, …] },
  { key: "destination", label: "Destination", options: […], noun: "destinations" },
  { key: "seats", label: "Seats", kind: "range" },
  { key: "owner", label: "Owner", options: owners, noun: "owners" },  // > 10 → search
  { key: "reference", label: "Reference", kind: "exact", hint: "Enter one exact value. Case and spaces count." },
  { key: "age", label: "Age (days)", kind: "range" },
];
const [values, setValues] = useState<EcoFilterValues>({ status: ["Pending", "Blocked", "In review", "Approved"], seats: { min: 10, max: 50 } });

<EcoFilterChips value={values} onChange={setValues} filters={filters} label="Filter requests" />
```

### Multi-select with Apply

Add Apply only where each change costs a slow reload, and keep Clear all beside it.

Vue:

```vue
<script setup lang="ts">
import type { EcoFilterValues } from "vue-ecosphere";
import { ref } from "vue";

const owners = [
	"Adam Woods",
	"Amara Osei",
	"Daniel Okafor",
	"Elena Petrova",
	"Felipe Alfaro",
	"Grace Kim",
	"Hana Sato",
	"Kiara Casmer",
	"Leo Martins",
	"Mira Lindqvist",
	"Noah Brennan",
	"Priya Raman",
	"Sofia Reyes",
	"Tomás Vidal",
].map((n) => ({ label: n, value: n }));
const values = ref<EcoFilterValues>({
	status: ["Pending", "Blocked", "In review", "Approved"],
	destination: ["aw", "rr"],
	seats: { min: 10, max: 50 },
});
</script>

<template>
<EcoFilterChips v-model="values" :filters="[
  { key: 'status', label: 'Status', apply: true, options: [...] },
  { key: 'owner', label: 'Owner', options: owners, noun: 'owners' },
]" />
</template>
```

React:

```tsx
<EcoFilterChips
  value={values}
  onChange={setValues}
  filters={[
    { key: "status", label: "Status", apply: true, options: [...] },
    { key: "owner", label: "Owner", options: owners, noun: "owners" },
  ]}
/>
```

## EcoFilterChips

FilterChips — one chip per filterable column, each opening its own menu: a checklist of options, a minimum and maximum, or one exact value. An idle chip is the column name and a chevron; once it has a value it shows the column, the first value (cut to 15 characters), "+N" for the rest and a × that clears it. Keep the chips in the table's column order; "Clear filters" shows only while something is filtered.

**Vue** · `import { EcoFilterChips } from "vue-ecosphere";`

**v-model:** `v-model` (`EcoFilterValues`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filters` (required) | `EcoFilter[]` | — | { key, label, kind?: 'options' \| 'range' \| 'exact', options?, noun?, apply?, hint? }, in the table's column order. |
| `label` | `string` | `"Filters"` | Accessible name of the row ("Filter requests"). |
| `clearAllLabel` | `string` | `"Clear filters"` | The link after the last chip, shown only while something is filtered. |
| `modelValue` | `EcoFilterValues` | `{}` | Current values, keyed by filter key. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: EcoFilterValues` |  |
| `change` | `key: string, value: EcoFilterValue \| undefined` |  |

**React** · `import { EcoFilterChips } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filters` (required) | `EcoFilter[]` | — | { key, label, kind?: 'options' \| 'range' \| 'exact', options?, noun?, apply?, hint? }, in the table's column order. |
| `label` | `string` | `"Filters"` | Accessible name of the row ("Filter requests"). |
| `clearAllLabel` | `string` | `"Clear filters"` | The link after the last chip, shown only while something is filtered. |
| `value` | `EcoFilterValues` | `{}` | Current values, keyed by filter key (controlled; v-model). |
| `defaultValue` | `EcoFilterValues` | — | Initial value when uncontrolled. Current values, keyed by filter key. |
| `onChange` | `(values: EcoFilterValues) => void` | — | The values changed (every change, Clear filters included). |
| `onFilterChange` | `(key: string, value: EcoFilterValue) => void` | — | One filter changed (vue-ecosphere's `change` event). Clear filters calls it for each filter it clears. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

One chip per filterable column, each opening its own menu: a checklist of options, a minimum and maximum, or one exact value.

You provide the columns that can be filtered, each one's kind (options, range or exact), the current values and what happens when they change. The component provides the chip in its idle and active states, the summary of what is chosen, the clear control and the three menus. Wire opening, focus and closing with your framework's popover or dropdown primitive, and anchor the menu to the whole chip (the `fil` wrapper), not to the label button after the ×, so the menu lines up with the chip's left edge.

**The chip.** An idle chip is the column name and a chevron. Once it has a value, `chip.is-on` shows the column as `chip__k`, the first value as `chip__v` (cut to 15 characters with an ellipsis), the number of further values as `chip__n` ("+2"), and a `chip__x` that clears that one filter. Keyboard focus rings the whole chip, × included, so the chip reads as one control. Put the row's "Clear filters" link after the last chip, or at the end of the table's search line. Show it only while something is filtered.

**Options** (`role="menu"`, `menuitemcheckbox` per option). Up to ten options show without scrolling, in a `menu__list` 368px high. Past ten, add `menu__find` at the top so the reader can type instead of scrolling. When the search matches nothing, show `menu__empty` naming what was typed. The footer counts what is chosen and offers Clear. A filter that applies as each box is ticked needs no Apply button. Add Apply only where each change costs a slow reload, and then keep Clear all beside it.

**Range** (`menu--form`, `fform fform--pair`). Minimum and maximum side by side as `input--num`, with the unit in the label ("Age (days)"). Either end may stay empty for an open range. When the minimum is above the maximum, show one `field__err` across both fields and disable Apply. Never swap the values silently. The chip summarises a range as "10–50", "≥ 10" or "≤ 50".

**Exact value** (`menu--form`, `fform`). One text field labelled "<Column> equals", with a hint about what counts as a match. Use it for identifiers and references where a checklist would be thousands long.

Keep the chips in the same order as the table's columns. Filters belong in the URL with the rest of the view's state, so a filtered view can be shared, bookmarked and reached with Back.
