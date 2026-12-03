# Select button

Group: Forms · Docs: https://ecosphere.dev/docs/forms/select-button · Components: `EcoSelectButton`

A disclosure button opening a menu, for a choice a native select cannot show.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/select-button

## EcoSelectButton

SelectButton — a disclosure button opening a `Menu`, for a choice a native select cannot show: "Block A · 9 rooms, 4 unassigned" is the decision, "Block A" a guess at it. It matches `input` exactly, so it sits in an `fgrid` beside real inputs. The trigger shows the chosen value; the label sits above it.

**Vue** · `import { EcoSelectButton } from "vue-ecosphere";`

**v-model:** `v-model` (`V \| null`), `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, count?, disabled? } — the hint is shown beside the label, in the trigger too. |
| `label` | `string` | — |  |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — |  |
| `first` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `placeholder` | `string` | `"Choose an option"` | Trigger text while nothing is chosen. |
| `ariaLabel` | `string` | — | Accessible name of the trigger when there is no `label`. |
| `separator` | `string` | `" · "` | Join between an option's label and hint in the trigger. |
| `modelValue` | `V \| null` | `null` |  |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `update:modelValue` | `value: V \| null` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |
| `value` | `{ option: EcoOption<V> \| undefined; }` |  |
| `option` | `{ option: EcoOption<V>; selected: boolean; }` |  |

**React** · `import { EcoSelectButton } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, count?, disabled? } — the hint is shown beside the label, in the trigger too. |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props; the label sits above, never in the trigger. |
| `hint` | `string` | — | Field props; the label sits above, never in the trigger. |
| `error` | `string` | — | Field props; the label sits above, never in the trigger. |
| `first` | `boolean` | — | Field props; the label sits above, never in the trigger. |
| `disabled` | `boolean` | — | Field props; the label sits above, never in the trigger. |
| `placeholder` | `string` | `"Choose an option"` | Trigger text while nothing is chosen. |
| `aria-label` | `string` | — | Accessible name of the trigger when there is no `label`. |
| `separator` | `string` | `" · "` | Join between an option's label and hint in the trigger. |
| `value` | `V \| null` | `null` | The chosen value, or `null` (controlled; v-model). |
| `defaultValue` | `V \| null` | — | Initial value when uncontrolled. |
| `onChange` | `(value: V \| null) => void` | — | A value was chosen. |
| `open` | `boolean` | `false` | Whether the menu is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Whether the menu is open. |
| `onOpenChange` | `(open: boolean) => void` | — | Whether the menu is open. |
| `renderValue` | `(scope: { option: EcoOption<V> }) => ReactNode` | — | Trigger content for the chosen option (`#value`); `option` is undefined while nothing is chosen. |
| `renderOption` | `(scope: { option: EcoOption<V>; selected: boolean }) => ReactNode` | — | Content of each menu row before the tick (`#option`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
