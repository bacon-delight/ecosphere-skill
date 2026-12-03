# Number field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/number-field · Components: `EcoNumberField`

An editable figure in tabular figures, with optional steppers and a unit inside the box.

## Examples

### Number

A text input with inputmode=numeric, never type=number.

```vue
<script setup lang="ts">
import { ref } from "vue";

const qty = ref<number | null>(12);
</script>

<template>
<EcoNumberField v-model="qty" label="Quantity" hint="Whole units only." first />
</template>
```

### Stepper

```vue
<script setup lang="ts">
import { ref } from "vue";

const seats = ref<number | null>(8);
</script>

<template>
<EcoNumberField v-model="seats" label="Seats" stepper :min="1" first />
</template>
```

### With a unit

Step down to 5 and the down button disables.

```vue
<script setup lang="ts">
import { ref } from "vue";

const timeout = ref<number | null>(30);
</script>

<template>
<EcoNumberField v-model="timeout" label="Timeout" stepper unit="sec"
  :min="5" :max="300" :step="5" hint="Between 5 and 300 seconds." first />
</template>
```

### Out of range

Step below 11 to clear the error.

```vue
<script setup lang="ts">
import { ref } from "vue";

const retries = ref<number | null>(14);
</script>

<template>
<EcoNumberField v-model="retries" label="Retries" stepper :min="0"
  :error="(retries ?? 0) > 10 ? 'Ten retries is the most this plan allows.' : undefined" first />
</template>
```

## EcoNumberField

NumberField — a figure you can edit (`input--num`, tabular figures), with optional steppers and a unit inside the box. A text input with `inputmode="numeric"`, never `type="number"`. Use the steppers only where a person nudges the value; they disable at the end of the range. Say the range in the hint so the limit is known before the field refuses it.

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
| `step` | `number` | `1` | Stepper increment. |
| `stepper` | `boolean` | `false` | Show the up/down `stepper__b` buttons. |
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
| `min` | `number` | — | Bounds for stepping; a stepper disables at the end of its range. |
| `max` | `number` | — | Bounds for stepping; a stepper disables at the end of its range. |
| `step` | `number` | `1` | Stepper increment. |
| `stepper` | `boolean` | `false` | Show the up/down `stepper__b` buttons. |
| `unit` | `string` | — | Unit inside the box (`input__unit`), e.g. "sec". |
| `increaseLabel` | `string` | `"Increase"` | Stepper button names. |
| `decreaseLabel` | `string` | `"Decrease"` | Stepper button names. |
| `value` | `number \| null` | `null` | The number, or `null` while empty (controlled; v-model). |
| `defaultValue` | `number \| null` | — | Initial number when uncontrolled. |
| `onChange` | `(value: number \| null) => void` | — | The number changed: `null` when the field is emptied; nothing while the text is not a number. |
| `label` | `ReactNode` | — | Field label (`field__l`). Text, or a node (vue-ecosphere's `#label` slot). |
| `required` | `boolean` | — | Adds the `req` mark after the label. |
| `hint` | `string` | — | One line of help (`field__hint`): the format or the range. |
| `error` | `string` | — | Error text (`field__err`). Replaces the hint while set — never both. |
| `invalid` | `boolean` | — | Invalid without a message (sets `aria-invalid`). |
| `first` | `boolean` | — | First field in its container: drops the top margin (`field--first`). |
| `disabled` | `boolean` | — |  |
| `id` | `string` | — | Id for the control; generated when omitted. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.1.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A figure you can edit: the `input--num` field, with optional steppers and a unit inside the box.

Give it `type="text"` with `inputmode="numeric"` rather than `type="number"` — the native spinner does not match `stepper__b`, and a wheel over a number input changes the value by accident. You provide the label, the value, and the bounds in a `field__hint`; the field provides tabular figures in `--font-num`, so a column of them lines up.

Use the steppers only where a person nudges the value (seats, retries, a timeout) — for a figure they type in full, leave them off and keep the box plain. Put the unit in `input__unit` inside the box, never in the label: the label says what the number is, the unit says what it is measured in. Disable a stepper at the end of its range instead of letting it do nothing, and pair the range with a hint so the limit is known before the field refuses it.
