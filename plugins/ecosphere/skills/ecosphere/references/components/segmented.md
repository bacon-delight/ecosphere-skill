# Segmented

Group: Forms · Docs: https://ecosphere.dev/docs/forms/segmented · Components: `EcoSegmented`

A filter over one dimension where the options are few, exclusive, and worth seeing at once.

## Examples

### Stages, with the count inside each option

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const stage = ref<string | null>("all");
</script>

<template>
<EcoSegmented v-model="stage" label="Stage" :options="[
  { label: 'All', value: 'all', count: 268 },
  { label: 'Received', value: 'received', count: 78 },
  …
]" />
</template>
```

React:

```tsx
const [stage, setStage] = useState<string | null>("all");

<EcoSegmented value={stage} onChange={setStage} label="Stage" options={[
  { label: "All", value: "all", count: 268 },
  { label: "Received", value: "received", count: 78 },
  …
]} />
```

### seg--tight, with the three register marks

Vue:

```vue
<EcoSegmented v-model="mark" label="Mark" tight :options="[
  { label: 'Present', value: 'present', mark: 'p' },
  { label: 'Absent', value: 'absent', mark: 'a' },
  { label: 'Late', value: 'late', mark: 'l' },
]" />
```

React:

```tsx
const [mark, setMark] = useState<string | null>("present");

<EcoSegmented value={mark} onChange={setMark} label="Mark" tight options={[
  { label: "Present", value: "present", mark: "p" },
  { label: "Absent", value: "absent", mark: "a" },
  { label: "Late", value: "late", mark: "l" },
]} />
```

## EcoSegmented

Segmented — one choice over a few exclusive options (up to about six), all visible at once. Put the count inside the option ("Received 78") so the control doubles as the summary. `mark` colours the selected option in a register (present, absent, late); `tight` narrows it for a control that repeats down a column.

**Vue** · `import { EcoSegmented } from "vue-ecosphere";`

**v-model:** `v-model` (`V \| null`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoSegmentedOption<V>[]` | — | { label, value, count?, mark?, disabled? } — the count shows inside the option. |
| `label` | `string` | — | Accessible name of the group. |
| `tight` | `boolean` | `false` | Narrow padding (`seg--tight`). |
| `disabled` | `boolean` | `false` | Disable every option. |
| `modelValue` | `V \| null` | `null` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: V \| null` |  |

**React** · `import { EcoSegmented } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoSegmentedOption<V>[]` | — | { label, value, count?, mark?, disabled? } — the count shows inside the option. |
| `label` | `string` | — | Accessible name of the group. |
| `tight` | `boolean` | `false` | Narrow padding (`seg--tight`). |
| `disabled` | `boolean` | `false` | Disable every option. |
| `value` | `V \| null` | `null` | The chosen value, or `null` (controlled; v-model). |
| `defaultValue` | `V \| null` | — | Initial value when uncontrolled. |
| `onChange` | `(value: V \| null) => void` | — | An option was chosen. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A filter over one dimension where the options are few, exclusive, and worth seeing all at once.

Put the count inside the option — `Received 78`, not `Received` — and the control doubles as the summary of the collection it filters. That removes a whole row of figures from the page and means the number the reader wants is already next to the thing that would fetch it.

Use it up to about six options. Past that the control runs out of width before the list runs out of values, and a `Menu` or `FilterChips` is the honest answer. Options are mutually exclusive by construction; for several filters at once, reach for `FilterChips`.

`on--p`, `on--a` and `on--l` colour the *selected* option rather than the whole control — present in `--success`, absent in `--danger`, late in `--warning`. In a register the mark is the semantic axis, and a tinted control would drown the row of students underneath it. `seg--tight` narrows the padding for a segmented control that repeats down a column.
