# Textarea

Group: Forms · Docs: https://ecosphere.dev/docs/forms/textarea · Components: `EcoTextarea`

The multi-line field in three heights, with an optional counter.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/textarea

## EcoTextarea

Textarea — the multi-line field in three heights: `sm` for a sentence, `md` for a paragraph, `lg` for a handover note. Show a counter only where a real limit exists (`maxlength`); it turns `is-over` past the limit and the fix goes in the error beside it.

**Vue** · `import { EcoTextarea } from "vue-ecosphere";`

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
| `readonly` | `boolean` | — |  |
| `id` | `string` | — |  |
| `placeholder` | `string` | — |  |
| `size` | `"md" \| "sm" \| "lg"` | `"md"` | A sentence, a paragraph, a handover note. |
| `maxlength` | `number` | — | Character limit: shows the `charcount`. Not enforced natively, so the over-limit state can show. |
| `modelValue` | `string` | `""` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoTextarea } from "react-ecosphere";` · `ref` gives the `HTMLTextAreaElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | — | Native textarea attributes. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | A sentence, a paragraph, a handover note. |
| `maxLength` | `number` | — | Character limit: shows the `charcount`. Not enforced natively, so the over-limit state can show. |
| `value` | `string` | `""` | The text (controlled; v-model). |
| `defaultValue` | `string` | — | Initial text when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The text changed (receives the value, not the event). |
| `label` | `ReactNode` | — | Field label (`field__l`). Text, or a node (vue-ecosphere's `#label` slot). |
| `required` | `boolean` | — | Adds the `req` mark after the label. |
| `hint` | `string` | — | One line of help (`field__hint`): the format or the range. |
| `error` | `string` | — | Error text (`field__err`). Replaces the hint while set — never both. |
| `invalid` | `boolean` | — | Invalid without a message (sets `aria-invalid`). |
| `first` | `boolean` | — | First field in its container: drops the top margin (`field--first`). |
| `disabled` | `boolean` | — | Native textarea attributes. |
| `id` | `string` | — | Id for the control; generated when omitted. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
