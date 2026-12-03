# Date picker

Group: Forms · Docs: https://ecosphere.dev/docs/forms/date-picker · Components: `EcoDatePicker`

A date field and the month grid that opens from it.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/date-picker

## EcoDatePicker

DatePicker — a date field with a calendar glyph, and the `cal` month grid that opens from it in the popover layer. The typed field stays editable: typing is faster for a known date, the grid for "a Tuesday near the end of the month". Write the format as the hint (`DD/MM/YYYY`). `is-today` rings today, `is-sel` fills the chosen day; days outside `min`/`max` are disabled. `v-model` is an ISO date string, `YYYY-MM-DD`.

**Vue** · `import { EcoDatePicker } from "vue-ecosphere";`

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
| `min` | `string` | — | Earliest pickable date, ISO. |
| `max` | `string` | — | Latest pickable date, ISO. |
| `locale` | `string` | `"en-GB"` | Locale for the month name and day labels. |
| `today` | `string` | — | Override today (ISO), e.g. for a fixed demo. |
| `todayLabel` | `string` | `"Today"` |  |
| `applyLabel` | `string` | `"Apply"` |  |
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

**React** · `import { EcoDatePicker } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props. Put the format in the hint, not the placeholder. |
| `hint` | `string` | — | Field props. Put the format in the hint, not the placeholder. |
| `error` | `string` | — | Field props. Put the format in the hint, not the placeholder. |
| `invalid` | `boolean` | — | Field props. Put the format in the hint, not the placeholder. |
| `first` | `boolean` | — | Field props. Put the format in the hint, not the placeholder. |
| `disabled` | `boolean` | — | Field props. Put the format in the hint, not the placeholder. |
| `id` | `string` | — | Id of the input; generated when omitted. |
| `placeholder` | `string` | — | Field props. Put the format in the hint, not the placeholder. |
| `min` | `string` | — | Earliest pickable date, ISO. |
| `max` | `string` | — | Latest pickable date, ISO. |
| `locale` | `string` | `"en-GB"` | Locale for the month name and day labels. |
| `today` | `string` | — | Override today (ISO), e.g. for a fixed demo. |
| `todayLabel` | `string` | `"Today"` | Footer actions. Apply commits the chosen day. |
| `applyLabel` | `string` | `"Apply"` | Footer actions. Apply commits the chosen day. |
| `value` | `string` | `""` | The date as ISO `YYYY-MM-DD`, or `""` (controlled; v-model). |
| `defaultValue` | `string` | — | Initial date when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The date changed (ISO, or `""` when cleared). |
| `open` | `boolean` | `false` | Whether the calendar is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Whether the calendar is open. |
| `onOpenChange` | `(open: boolean) => void` | — | Whether the calendar is open. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
