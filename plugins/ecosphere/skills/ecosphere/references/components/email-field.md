# Email field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/email-field · Components: `EcoEmailField`

An email field with the mail glyph and its validation states.

## Examples

### Email

Type an address and leave the field: it validates on blur.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const work = ref("");
const valid = ref<boolean | null>(null);
</script>

<template>
<EcoEmailField v-model="work" label="Email" required placeholder="you@company.com"
  @validate="(ok) => (valid = ok)" first />
</template>
```

React:

```tsx
const [work, setWork] = useState("");
const [valid, setValid] = useState<boolean | null>(null);

<EcoEmailField value={work} onChange={setWork} label="Email" required placeholder="you@company.com"
  onValidate={setValid} first />
```

### Filled

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const filled = ref("kiara.casmer@northwind.example");
</script>

<template>
<EcoEmailField v-model="filled" label="Email" hint="The address every notification goes to." first />
</template>
```

React:

```tsx
const [filled, setFilled] = useState("kiara.casmer@northwind.example");

<EcoEmailField value={filled} onChange={setFilled} label="Email" hint="The address every notification goes to." first />
```

### Bounced

Focus the field and leave it to see the error; fix the domain to clear it.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const bounced = ref("h.cole@example");
</script>

<template>
<EcoEmailField v-model="bounced" label="Email" first />
<!-- validates on blur: "That address is missing a domain, like .com." -->
</template>
```

React:

```tsx
const [bounced, setBounced] = useState("h.cole@example");

<EcoEmailField value={bounced} onChange={setBounced} label="Email" first />
{/* validates on blur: "That address is missing a domain, like .com." */}
```

### Read-only

A blocked control is always paired with the reason.

Vue:

```vue
<EcoEmailField model-value="kiara.casmer@northwind.example" label="Sign-in email"
  disabled hint="Ask an owner to change the sign-in address." first />
```

React:

```tsx
<EcoEmailField value="kiara.casmer@northwind.example" label="Sign-in email"
  disabled hint="Ask an owner to change the sign-in address." first />
```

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

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

An email field: the `ifield` wrapper puts a mail glyph inside the box, and `type="email"` brings the right keyboard.

You provide the label, the value and the validation result; the field provides the glyph, the states and the error line. The glyph is inert and says what the box wants — it never becomes a button.

Validate on blur, not on every keystroke: an address is invalid for most of the time a person spends typing it. When it fails, say what is missing ("that address is missing a domain, like .com") rather than "invalid email". A disabled address needs the reason and the way round it in a `field__hint` — §6.22, the rule that a blocked control is always paired with the reason.
