# Phone field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/phone-field · Components: `EcoPhoneField`

A dial code and a number in one box: one border, one focus ring.

## Examples

### Phone

Open the dial code with a click or ArrowDown; Escape closes it.

```vue
<script setup lang="ts">
import { ref } from "vue";

const codes = [
	{ code: "+1", label: "United States" },
	{ code: "+44", label: "United Kingdom" },
	{ code: "+91", label: "India" },
	{ code: "+353", label: "Ireland" },
	{ code: "+31", label: "Netherlands" },
];
const mobile = ref("98765 43210");
const mobileCode = ref("+91");
</script>

<template>
<EcoPhoneField v-model="mobile" v-model:code="mobileCode" :codes="codes"
  label="Mobile" hint="We only use it for delivery alerts." first />
</template>
```

### Empty

```vue
<script setup lang="ts">
import { ref } from "vue";

const codes = [
	{ code: "+1", label: "United States" },
	{ code: "+44", label: "United Kingdom" },
	{ code: "+91", label: "India" },
	{ code: "+353", label: "Ireland" },
	{ code: "+31", label: "Netherlands" },
];
const work = ref("");
const workCode = ref("+1");
</script>

<template>
<EcoPhoneField v-model="work" v-model:code="workCode" :codes="codes"
  label="Work phone" placeholder="(555) 000-0000" first />
</template>
```

### Not a number

Type the missing digits to clear the error.

```vue
<script setup lang="ts">
import { ref } from "vue";

const codes = [
	{ code: "+1", label: "United States" },
	{ code: "+44", label: "United Kingdom" },
	{ code: "+91", label: "India" },
	{ code: "+353", label: "Ireland" },
	{ code: "+31", label: "Netherlands" },
];
const uk = ref("7700 90");
const ukCode = ref("+44");
</script>

<template>
<EcoPhoneField v-model="uk" v-model:code="ukCode" :codes="codes" label="Mobile"
  :error="uk.replace(/\D/g, '').length === 10 ? undefined : 'A UK mobile has ten digits after the dial code.'" first />
</template>
```

### Disabled

```vue
<EcoPhoneField model-value="98765 43210" code="+91" label="Mobile" disabled
  hint="Verified numbers are changed from account settings." first />
```

## EcoPhoneField

PhoneField — a dial code and a number in one box: one border, one focus ring. The number keeps its formatting as typed. On an invalid number the whole `phonefield` turns, and the error says what a valid number looks like in that country. `v-model` is the number, `v-model:code` the dial code; `codes` fills the dial-code menu.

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

## Markup and usage notes

From the design source at v1.1.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A dial code and a number in one box: a `phonefield__cc` menu trigger, a hairline, and a `--font-num` input.

You provide the dial code, the value and the menu of codes; the field provides the frame, the divider and one focus ring around the pair — they are one value, so they get one border and one ring.

Default the dial code from the account's country rather than making it the first thing a person has to set. Keep the number's own formatting as typed; do not reformat it under the cursor. On an invalid number, put `aria-invalid` on the `phonefield` itself so the whole box turns, and say in a `field__err` what a valid number looks like in that country — "invalid phone number" tells a person nothing they can act on.
