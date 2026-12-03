# Time picker

Group: Forms · Docs: https://ecosphere.dev/docs/forms/time-picker · Components: `EcoTimePicker`

A time field and the list of times that opens from it.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/time-picker

## EcoTimePicker

TimePicker — a time field with a clock glyph, and the `timelist` of times that opens from it, banded by `timelist__sec` (Morning, Afternoon, Evening). Offer the times people actually pick (`step`, `start`, `end`) and keep the field typed for anything the list does not hold. Say the timezone in the hint. `v-model` is 24-hour `HH:mm`.

**Vue** · `import { EcoTimePicker } from "vue-ecosphere";`

**v-model:** `v-model` (`string`), `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — |  |
| `invalid` | `boolean` | — |  |
| `first` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `id` | `string` | — |  |
| `placeholder` | `string` | — |  |
| `step` | `number` | `30` | Minutes between options. |
| `start` | `string` | `"08:00"` | First option, `HH:mm`. |
| `end` | `string` | `"18:00"` | Last option, `HH:mm`. |
| `hour12` | `boolean` | `true` | Show "09:30 AM" rather than "09:30". |
| `modelValue` | `string` | `""` |  |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `update:modelValue` | `value: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoTimePicker } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props. Say the timezone in the hint. |
| `hint` | `string` | — | Field props. Say the timezone in the hint. |
| `error` | `string` | — | Field props. Say the timezone in the hint. |
| `invalid` | `boolean` | — | Field props. Say the timezone in the hint. |
| `first` | `boolean` | — | Field props. Say the timezone in the hint. |
| `disabled` | `boolean` | — | Field props. Say the timezone in the hint. |
| `id` | `string` | — | Id of the input; generated when omitted. |
| `placeholder` | `string` | — | Field props. Say the timezone in the hint. |
| `step` | `number` | `30` | Minutes between options. |
| `start` | `string` | `"08:00"` | First option, `HH:mm`. |
| `end` | `string` | `"18:00"` | Last option, `HH:mm`. |
| `hour12` | `boolean` | `true` | Show "09:30 AM" rather than "09:30". |
| `value` | `string` | `""` | The time as 24-hour `HH:mm`, or `""` (controlled; v-model). |
| `defaultValue` | `string` | — | Initial time when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The time changed (`HH:mm`, or `""` when cleared). |
| `open` | `boolean` | `false` | Whether the list is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Whether the list is open. |
| `onOpenChange` | `(open: boolean) => void` | — | Whether the list is open. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
