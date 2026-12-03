# Cycle select

Group: Forms · Docs: https://ecosphere.dev/docs/forms/cycle-select · Components: `EcoCycleSelect`

The header control that says which cycle, year or term the whole screen is showing.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/cycle-select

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
