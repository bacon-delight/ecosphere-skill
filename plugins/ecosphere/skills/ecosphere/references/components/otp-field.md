# OTP field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/otp-field · Components: `EcoOtpField`

A one-time code, one box per digit, in four, five or six digits.

## Examples

### Six digits

Typing advances, Backspace goes back, and pasting a code fills every box.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const completed = ref("");
</script>

<template>
<EcoOtpField v-model="code" label="Verification code"
  hint="We sent it to +91 98••• •••21." @complete="(c) => (completed = c)" first />
</template>
```

React:

```tsx
const [code, setCode] = useState("");
const [completed, setCompleted] = useState("");

<EcoOtpField value={code} onChange={setCode} label="Verification code"
  hint="We sent it to +91 98••• •••21." onComplete={setCompleted} first />
```

### Four digits

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const pin = ref("4289");
</script>

<template>
<EcoOtpField v-model="pin" label="PIN" :length="4" first />
</template>
```

React:

```tsx
const [pin, setPin] = useState("4289");

<EcoOtpField value={pin} onChange={setPin} label="PIN" length={4} first />
```

### Five, grouped

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const access = ref("42891");
</script>

<template>
<EcoOtpField v-model="access" label="Access code" :length="5" size="sm" :group-after="2" first />
</template>
```

React:

```tsx
const [access, setAccess] = useState("42891");

<EcoOtpField value={access} onChange={setAccess} label="Access code" length={5} size="sm" groupAfter={2} first />
```

### Wrong code

Always offer a way to send another.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const wrong = ref("428913");
</script>

<template>
<EcoOtpField v-model="wrong" label="Verification code"
  error="That code has expired. Send a new one." first />
</template>
```

React:

```tsx
const [wrong, setWrong] = useState("428913");

<EcoOtpField value={wrong} onChange={setWrong} label="Verification code"
  error="That code has expired. Send a new one." first />
```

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

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A one-time code, one box per digit, in four, five or six digits.

You provide the digit count and the destination the code went to; the field provides the boxes, the filled state and the figure face. The count is part of the design — a person should see how long the code is before they start typing, which is why this is not a single input.

Set `autocomplete="one-time-code"` and `inputmode="numeric"` so a phone offers the code from the message. Mark each entered digit `is-filled`, and put the whole group in `is-invalid` rather than marking one box: a wrong code is wrong as a whole. Say where the code was sent in a `field__hint`, masked, and always offer a way to send another — an expired code with no way forward is a dead end.
