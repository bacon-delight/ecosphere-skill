# Email field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/email-field · Components: `EcoEmailField`

An email field with the mail glyph and its validation states.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/email-field

## EcoEmailField

EmailField — the mail glyph inside the box (`ifield`) and `type="email"` for the right keyboard. It validates on blur, not on every keystroke, and says what is missing rather than "invalid email". An `error` you pass always wins over the built-in check.

**Vue** · `import { EcoEmailField } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — | Your own error (e.g. a bounce); wins over the built-in check. |
| `invalid` | `boolean` | — |  |
| `first` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `readonly` | `boolean` | — |  |
| `id` | `string` | — |  |
| `placeholder` | `string` | — |  |
| `validate` | `boolean` | `true` | Check the address on blur and show what is missing. |
| `modelValue` | `string` | `""` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string` |  |
| `validate` | `valid: boolean` | Check on blur and say what is missing. Never while typing. |

**React** · `import { EcoEmailField } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `validate` | `boolean` | `true` | Check the address on blur and show what is missing. |
| `onValidate` | `(valid: boolean) => void` | — | The address was checked on blur. |
| `disabled` | `boolean` | — | As on EcoTextField. |
| `value` | `string` | `""` | The input's value (controlled; v-model). |
| `defaultValue` | `string` | — | Initial value when uncontrolled. |
| `id` | `string` | — | Id for the control; generated when omitted. |
| `onChange` | `(value: string) => void` | — | The value changed (receives the value, not the event). |
| `label` | `ReactNode` | — | Field label (`field__l`). Text, or a node (vue-ecosphere's `#label` slot). |
| `required` | `boolean` | — | Adds the `req` mark after the label. |
| `hint` | `string` | — | One line of help (`field__hint`): the format or the range. |
| `error` | `string` | — | Error text (`field__err`). Replaces the hint while set — never both. |
| `invalid` | `boolean` | — | Invalid without a message (sets `aria-invalid`). |
| `first` | `boolean` | — | First field in its container: drops the top margin (`field--first`). |
| `placeholder` | `string` | — | As on EcoTextField. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
