# Choice pills

Group: Forms · Docs: https://ecosphere.dev/docs/forms/choice-pills · Components: `EcoChoicePills`

Many small values chosen at once: sections, working days, periods.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/choice-pills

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
