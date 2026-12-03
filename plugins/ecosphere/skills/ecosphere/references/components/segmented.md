# Segmented

Group: Forms · Docs: https://ecosphere.dev/docs/forms/segmented · Components: `EcoSegmented`

A filter over one dimension where the options are few, exclusive, and worth seeing at once.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/segmented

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
