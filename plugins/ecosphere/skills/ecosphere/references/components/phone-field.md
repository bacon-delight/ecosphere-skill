# Phone field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/phone-field · Components: `EcoPhoneField`

A dial code and a number in one box: one border, one focus ring.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/phone-field

## EcoPhoneField

PhoneField — a dial code and a number in one box: one border, one focus ring. The number keeps its formatting as typed. On an invalid number the whole `phonefield` turns, and the error says what a valid number looks like in that country. `v-model` is the number, `v-model:code` the dial code; `codes` fills the dial-code menu. Without `codes` the dial code is plain text (not a button, not in the tab order) and the number is described by it, so a fixed code is read out but never offered as a control that does nothing.

**Vue** · `import { EcoPhoneField } from "vue-ecosphere";`

**v-model:** `v-model` (`string`), `v-model:code` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — | Turns the whole phonefield; say what a valid number looks like there. |
| `invalid` | `boolean` | — |  |
| `first` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `id` | `string` | — |  |
| `placeholder` | `string` | — |  |
| `codes` | `EcoDialCode[]` | `[]` | Dial codes offered in the menu. Without them the code is shown but not changeable. |
| `numberLabel` | `string` | `"Phone number"` | Accessible name of the number when there is no label. |
| `modelValue` | `string` | `""` |  |
| `code` | `string` | `"+1"` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string` |  |
| `update:code` | `value: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoPhoneField } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props. |
| `hint` | `string` | — | Field props. |
| `error` | `string` | — | Turns the whole phonefield; say what a valid number looks like there. |
| `invalid` | `boolean` | — | Field props. |
| `first` | `boolean` | — | Field props. |
| `disabled` | `boolean` | — | Field props. |
| `id` | `string` | — | Id of the number input; generated when omitted. |
| `placeholder` | `string` | — | Field props. |
| `codes` | `EcoDialCode[]` | `[]` | Dial codes offered in the menu. Without them the code is shown but not changeable. |
| `numberLabel` | `string` | `"Phone number"` | Accessible name of the number when there is no label. |
| `value` | `string` | `""` | The number as typed (controlled; v-model). |
| `defaultValue` | `string` | — | Initial number when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The number changed (receives the value, not the event). |
| `code` | `string` | `"+1"` | The dial code (controlled; v-model:code). |
| `defaultCode` | `string` | — | Initial dial code when uncontrolled. |
| `onCodeChange` | `(code: string) => void` | — | The dial code changed. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
