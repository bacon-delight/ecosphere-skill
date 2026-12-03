# Text field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/text-field · Components: `EcoTextField`, `EcoField`, `EcoFieldGrid`

Labelled inputs with required marks, one line of help, and the two-up field grid.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/text-field

## EcoTextField

TextField — a labelled `input` with an optional required mark and one line of help. Put a glyph inside the box with `icon` (or `iconEnd`); the glyph is inert and never a button. For a password, add `reveal`: an eye button at the end of the box shows and hides what was typed (it takes the end of the box over `iconEnd`). Extra attributes (name, autocomplete, inputmode, listeners) go to the `<input>`.

**Vue** · `import { EcoTextField } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Field label (field__l), wired to the input with for/id. |
| `required` | `boolean` | `false` | Adds the req mark after the label. |
| `hint` | `string` | — | One line of help: the format or the range. |
| `error` | `string` | — | Replaces the hint and sets aria-invalid. Never stack the two. |
| `invalid` | `boolean` | `false` | Invalid without a message. |
| `first` | `boolean` | `false` | First field in its container: drops the top margin (field--first). |
| `disabled` | `boolean` | — |  |
| `readonly` | `boolean` | — |  |
| `id` | `string` | — | Input id; generated when omitted. |
| `type` | `"number" \| "search" \| "text" \| "email" \| "password" \| "tel" \| "url"` | `"text"` | Native input type. |
| `placeholder` | `string` | — | An example value, never the label. |
| `icon` | `string` | — | Leading glyph inside the box (`ifield` + `ifield__ico`). |
| `iconEnd` | `string` | — | Trailing glyph inside the box (`ifield--end`). Ignored while `reveal` shows its button. |
| `reveal` | `boolean` | `false` | With `type="password"`: a show/hide button at the end of the box (`aria-pressed` while shown). |
| `showLabel` | `string` | `"Show password"` | Accessible name of the reveal button while the password is hidden. |
| `hideLabel` | `string` | `"Hide password"` | Accessible name of the reveal button while the password is shown. |
| `modelValue` | `string` | `""` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoTextField } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"text" \| "email" \| "password" \| "tel" \| "url" \| "search" \| "number"` | `"text"` | Native input type. |
| `placeholder` | `string` | — | An example value, never the label. |
| `icon` | `IconName` | — | Leading glyph inside the box (`ifield` + `ifield__ico`). |
| `iconEnd` | `IconName` | — | Trailing glyph inside the box (`ifield--end`). Ignored while `reveal` shows its button. |
| `reveal` | `boolean` | `false` | With `type="password"`: a show/hide button at the end of the box (`aria-pressed` while shown). |
| `showLabel` | `string` | `"Show password"` | Accessible name of the reveal button while the password is hidden. |
| `hideLabel` | `string` | `"Hide password"` | Accessible name of the reveal button while the password is shown. |
| `value` | `string` | `""` | The input's value (controlled; v-model). |
| `defaultValue` | `string` | — | Initial value when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The value changed (receives the value, not the event). |
| `label` | `ReactNode` | — | Field label (`field__l`). Text, or a node (vue-ecosphere's `#label` slot). |
| `required` | `boolean` | `false` | Adds the `req` mark after the label. |
| `hint` | `string` | — | One line of help (`field__hint`): the format or the range. |
| `error` | `string` | — | Error text (`field__err`). Replaces the hint while set — never both. |
| `invalid` | `boolean` | `false` | Invalid without a message (sets `aria-invalid`). |
| `first` | `boolean` | `false` | First field in its container: drops the top margin (`field--first`). |
| `disabled` | `boolean` | `false` | Pair disabled with a hint that says why. |
| `id` | `string` | — | Id for the control; generated when omitted. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoField

Field — the label, the control and one line of help. A `field__hint` says the format; a `field__err` replaces it when the value is wrong. Never stack the two. Every form control in this group renders inside one; use it directly to label your own control.

**Vue** · `import { EcoField } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `required` | `boolean` | `false` |  |
| `hint` | `string` | — |  |
| `error` | `string` | — | Replaces the hint while set. |
| `first` | `boolean` | `false` | First field in its container (`field--first`). |
| `for` | `string` | — | Id of the control the label names: renders a `<label for>`. Without it the label is a `<span>`. |
| `labelId` | `string` | — | Id for the label element (for `aria-labelledby`). |
| `describedId` | `string` | — | Id given to the hint or error (for the control's `aria-describedby`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |
| `default` | — |  |
| `foot` | — |  |
| `error` | — |  |
| `hint` | — |  |
| `after` | — |  |

**React** · `import { EcoField } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Label text, or a node (vue-ecosphere's `#label` slot). |
| `required` | `boolean` | `false` | As on EcoTextField. |
| `hint` | `ReactNode` | — | One line of help; text or a node (`#hint`). |
| `error` | `ReactNode` | — | Replaces the hint while set; text or a node (`#error`). |
| `first` | `boolean` | `false` | First field in its container (`field--first`). |
| `htmlFor` | `string` | — | Id of the control the label names: renders a `<label for>`. Without it the label is a `<span>`. |
| `labelId` | `string` | — | Id for the label element (for `aria-labelledby`). |
| `describedId` | `string` | — | Id given to the hint or error (for the control's `aria-describedby`). |
| `foot` | `ReactNode` | — | Replaces the hint / error line (`#foot`). |
| `after` | `ReactNode` | — | Rendered after the help line, inside the field (`#after`). |
| `children` | `ReactNode` | — | The control. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoFieldGrid

Field grid — two fields side by side (`fgrid`), e.g. Title and Company.

**Vue** · `import { EcoFieldGrid } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `first` | `boolean` | `false` | First thing in its container: drops the top margin (`fgrid--first`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoFieldGrid } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `first` | `boolean` | `false` | First thing in its container: drops the top margin (`fgrid--first`). |
| `children` | `ReactNode` | — | Two fields. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
