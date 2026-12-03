# Choice pills

Group: Forms · Docs: https://ecosphere.dev/docs/forms/choice-pills · Components: `EcoChoicePills`

Many small values chosen at once: sections, working days, periods.

## Examples

### Sections, with an escape from the enumeration

The dashed pill is not another value; here it adds a section to show the event.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const opts = (xs: string[]) => xs.map((x) => ({ label: x, value: x }));
const sectionOptions = ref(opts(["A", "B", "C", "D", "E"]));
const sections = ref(["A", "B", "C"]);
</script>

<template>
<EcoChoicePills v-model="sections" label="Sections" :options="sectionOptions"
  addable add-label="Stream instead" @add="…" />
</template>
```

React:

```tsx
const [sections, setSections] = useState(["A", "B", "C"]);

<EcoChoicePills value={sections} onChange={setSections} label="Sections" options={sectionOptions}
  addable addLabel="Stream instead" onAdd={() => …} />
```

### Working days

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const days = ref(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
</script>

<template>
<EcoChoicePills v-model="days" label="Working days"
  :options="['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => ({ label: d, value: d }))" />
</template>
```

React:

```tsx
const [days, setDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);

<EcoChoicePills value={days} onChange={setDays} label="Working days"
  options={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => ({ label: d, value: d }))} />
```

### Periods a subject may fall in

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const periods = ref(["P1", "P2", "P4"]);
</script>

<template>
<EcoChoicePills v-model="periods" label="Periods"
  :options="['P1','P2','P3','P4','P5','P6','P7','P8'].map((p) => ({ label: p, value: p }))" />
</template>
```

React:

```tsx
const [periods, setPeriods] = useState(["P1", "P2", "P4"]);

<EcoChoicePills value={periods} onChange={setPeriods} label="Periods"
  options={["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"].map((p) => ({ label: p, value: p }))} />
```

## EcoChoicePills

ChoicePills — many small values chosen at once: sections, working days, periods. Short values, a closed set, several picked. `addable` puts one dashed `pill--add` at the end: the escape from the enumeration ("Stream instead"), not another value in it.

**Vue** · `import { EcoChoicePills } from "vue-ecosphere";`

**v-model:** `v-model` (`V[]`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | Short values in a closed set. |
| `label` | `string` | — | Accessible name of the group. |
| `addable` | `boolean` | `false` | Show the trailing `pill--add`. |
| `addLabel` | `string` | `"Add"` | Text of the add pill (or use the #add slot). |
| `disabled` | `boolean` | `false` | Disable every pill. |
| `modelValue` | `V[]` | `[]` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `add` | — |  |
| `update:modelValue` | `value: V[]` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `add` | — |  |

**React** · `import { EcoChoicePills } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | Short values in a closed set. |
| `label` | `string` | — | Accessible name of the group. |
| `addable` | `boolean` | `false` | Show the trailing `pill--add`. |
| `addLabel` | `string` | `"Add"` | Text of the add pill (or use the #add slot). |
| `add` | `ReactNode` | — | Content of the `pill--add` button (vue-ecosphere's `#add` slot); defaults to `addLabel`. |
| `disabled` | `boolean` | `false` | Disable every pill. |
| `value` | `V[]` | `[]` | The picked values (controlled; v-model). |
| `defaultValue` | `V[]` | — | Initial picked values when uncontrolled. |
| `onChange` | `(value: V[]) => void` | — | The picked values changed. |
| `onAdd` | `() => void` | — | The `pill--add` button was pressed. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Many small values chosen at once: sections, working days, the periods a subject may fall in.

Each pill is a 38px square minimum — the smallest target that stays comfortable in a grid of them — and grows only as wide as its label needs. Selected takes `--brand-violet-tint` with an `--accent` border and ink, the same fill a selected table row uses, so selection means one thing across the system.

`pill--add` is dashed and muted: it is the escape *from* the enumeration ("Stream instead", "Add a period"), not another value in it. Keep exactly one, at the end.

Reach for this when the values are short, the set is closed and the user will pick several. When the options need a sentence each, use checkboxes in a `fgrid`; when they filter a collection rather than set a value, use `FilterChips`; when exactly one applies, use `Segmented`.
