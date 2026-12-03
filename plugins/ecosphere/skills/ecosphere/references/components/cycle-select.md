# Cycle select

Group: Forms · Docs: https://ecosphere.dev/docs/forms/cycle-select · Components: `EcoCycleSelect`

The header control that says which cycle, year or term the whole screen is showing.

## Examples

### Cycle

Put it first in pacts, ahead of the buttons: scope is read before action.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const cycle = ref<string | null>("2027");
</script>

<template>
<EcoCycleSelect v-model="cycle" label="Cycle" :options="[
  { label: '2027–28', value: '2027' },
  { label: '2026–27', value: '2026' },
  { label: '2025–26', value: '2025' },
]" />
</template>
```

React:

```tsx
const [cycle, setCycle] = useState<string | null>("2027");

<EcoCycleSelect value={cycle} onChange={setCycle} label="Cycle" options={[
  { label: "2027–28", value: "2027" },
  { label: "2026–27", value: "2026" },
  { label: "2025–26", value: "2025" },
]} />
```

### Other scopes

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const terms = [
	{ label: "Term 1", value: 1 },
	{ label: "Term 2", value: 2 },
	{ label: "Term 3", value: 3 },
];
const years = [
	{ label: "2026–27", value: "2026" },
	{ label: "2025–26", value: "2025" },
];
const term = ref<number | null>(2);
const year = ref<string | null>("2026");
</script>

<template>
<EcoCycleSelect v-model="term" label="Term" :options="terms" />
<EcoCycleSelect v-model="year" label="Year" :options="years" />
</template>
```

React:

```tsx
const [term, setTerm] = useState<number | null>(2);
const [year, setYear] = useState<string | null>("2026");

<EcoCycleSelect value={term} onChange={setTerm} label="Term" options={terms} />
<EcoCycleSelect value={year} onChange={setYear} label="Year" options={years} />
```

## EcoCycleSelect

CycleSelect — the header control that says which cycle, year or term the whole screen shows. The key sits inside the button in small caps ("Cycle 2027–28"), so it reads as a statement about the page, not a filter. It opens a `Menu` widened by `cycmenu`. Put it first in `pacts`.

**Vue** · `import { EcoCycleSelect } from "vue-ecosphere";`

**v-model:** `v-model` (`V \| null`), `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, disabled? } |
| `label` (required) | `string` | — | The scope's key, e.g. "Cycle", "Term", "Year". |
| `disabled` | `boolean` | `false` | Disable the trigger. |
| `modelValue` | `V \| null` | `null` |  |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `update:modelValue` | `value: V \| null` |  |

**React** · `import { EcoCycleSelect } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, disabled? } |
| `label` (required) | `string` | — | The scope's key, e.g. "Cycle", "Term", "Year". |
| `disabled` | `boolean` | `false` | Disable the trigger. |
| `value` | `V \| null` | `null` | The chosen value, or `null` (controlled; v-model). |
| `defaultValue` | `V \| null` | — | Initial value when uncontrolled. |
| `onChange` | `(value: V \| null) => void` | — | A value was chosen. |
| `open` | `boolean` | `false` | Whether the menu is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Whether the menu is open. |
| `onOpenChange` | `(open: boolean) => void` | — | Whether the menu is open. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The control that says which cycle, year or term the whole screen is showing.

Some screens are meaningless without their scope: an applicants table is a list of nobody until you know the admission cycle. That scope is a header control, not a filter inside the table, because it governs every figure on the page rather than narrowing one list.

The key sits *inside* the button in small caps — `Cycle 2027–28`, not a bare `2027–28` — and that is what makes it read as a statement about the page rather than as a filter someone has applied. Figures are tabular so the button does not resize as the value changes, and the chevron rotates on `aria-expanded`, which is also what a screen reader announces.

It opens a standard `Menu`, widened to 300px by `cycmenu` so each option has room for a date range or a status beside its name. Put it first in `pacts`, ahead of the buttons: scope is read before action.
