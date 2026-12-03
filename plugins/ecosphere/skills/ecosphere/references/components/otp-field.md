# OTP field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/otp-field · Components: `EcoOtpField`

A one-time code, one box per digit, in four, five or six digits.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/otp-field

## EcoOtpField

OtpField — a one-time code, one box per digit, so a person sees how long the code is before typing. Typing advances, Backspace goes back, a paste fills every box. A wrong code is wrong as a whole: the group turns `is-invalid`. Say where the code went in the hint, masked.

**Vue** · `import { EcoOtpField } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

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
| `length` | `4 \| 5 \| 6` | `6` | Number of digits: 4, 5 or 6. |
| `size` | `"md" \| "sm"` | `"md"` | Smaller boxes (`otp--sm`). |
| `groupAfter` | `number` | — | Put a separator (`otp__sep`) after this many digits, e.g. 2 for "42 891". |
| `groupLabel` | `string` | `"Verification code"` | Accessible name of the group when there is no label. |
| `modelValue` | `string` | `""` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string` |  |
| `complete` | `code: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**Exposed**

| Name | Type |
| --- | --- |
| `focus` | `() => void` |

**React** · `import { EcoOtpField } from "react-ecosphere";` · `ref` gives the `EcoOtpFieldHandle`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props. Say where the code went in the hint, masked. |
| `hint` | `string` | — | Field props. Say where the code went in the hint, masked. |
| `error` | `string` | — | The whole group turns is-invalid: a wrong code is wrong as a whole. |
| `invalid` | `boolean` | — | The whole group turns is-invalid: a wrong code is wrong as a whole. |
| `first` | `boolean` | — | Field props. Say where the code went in the hint, masked. |
| `disabled` | `boolean` | — | Field props. Say where the code went in the hint, masked. |
| `length` | `4 \| 5 \| 6` | `6` | Number of digits: 4, 5 or 6. |
| `size` | `"md" \| "sm"` | `"md"` | Smaller boxes (`otp--sm`). |
| `groupAfter` | `number` | — | Put a separator (`otp__sep`) after this many digits, e.g. 2 for "42 891". |
| `groupLabel` | `string` | `"Verification code"` | Accessible name of the group when there is no label. |
| `value` | `string` | `""` | The digits typed so far (controlled; v-model). |
| `defaultValue` | `string` | — | Initial digits when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The digits changed. |
| `onComplete` | `(code: string) => void` | — | Every box is filled. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
