# Number field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/number-field · Components: `EcoNumberField`

An editable figure in tabular figures, with optional steppers and a unit inside the box.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/number-field

## EcoNumberField

NumberField — a figure you can edit (`input--num`, tabular figures), with optional steppers and a unit inside the box. A text input with `inputmode="numeric"` (`"decimal"` when `step` is fractional; pass `inputmode` to choose), never `type="number"`. While the box holds text that is not a number the model is `null` and the input is `aria-invalid`, so a form never saves a value the box does not show. Use the steppers only where a person nudges the value; they disable at the end of the range. A typed figure outside `min`/`max` is pulled back to the nearest bound when the field is left. Say the range in the hint so the limit is known before the field refuses it.

**Vue** · `import { EcoNumberField } from "vue-ecosphere";`

**v-model:** `v-model` (`number \| null`)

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
| `min` | `number` | — |  |
| `max` | `number` | — |  |
| `step` | `number` | `1` | Stepper increment. A fractional step brings up the decimal keypad (inputmode=decimal). |
| `stepper` | `boolean` | `false` | Show the decrease and increase `stepper__b` buttons, side by side. |
| `unit` | `string` | — | Unit inside the box (`input__unit`), e.g. "sec". |
| `increaseLabel` | `string` | `"Increase"` |  |
| `decreaseLabel` | `string` | `"Decrease"` |  |
| `modelValue` | `number \| null` | `null` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: number \| null` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoNumberField } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | — |  |
| `min` | `number` | — | Bounds. A stepper disables at the end of its range, and a typed figure outside them is pulled back to the nearest bound when the field is left. |
| `max` | `number` | — | Bounds. A stepper disables at the end of its range, and a typed figure outside them is pulled back to the nearest bound when the field is left. |
| `step` | `number` | `1` | Stepper increment. A fractional step brings up the decimal keypad (inputmode=decimal). |
| `stepper` | `boolean` | `false` | Show the decrease and increase `stepper__b` buttons, side by side. |
| `unit` | `string` | — | Unit inside the box (`input__unit`), e.g. "sec". |
| `increaseLabel` | `string` | `"Increase"` | Stepper button names. |
| `decreaseLabel` | `string` | `"Decrease"` | Stepper button names. |
| `value` | `number \| null` | `null` | The number, or `null` while empty (controlled; v-model). |
| `defaultValue` | `number \| null` | — | Initial number when uncontrolled. |
| `onChange` | `(value: number \| null) => void` | — | The number changed: `null` when the field is emptied or its text is not a number. |
| `label` | `ReactNode` | — | Field label (`field__l`). Text, or a node (vue-ecosphere's `#label` slot). |
| `required` | `boolean` | — | Adds the `req` mark after the label. |
| `hint` | `string` | — | One line of help (`field__hint`): the format or the range. |
| `error` | `string` | — | Error text (`field__err`). Replaces the hint while set — never both. |
| `invalid` | `boolean` | — | Invalid without a message (sets `aria-invalid`). |
| `first` | `boolean` | — | First field in its container: drops the top margin (`field--first`). |
| `disabled` | `boolean` | — |  |
| `id` | `string` | — | Id for the control; generated when omitted. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
