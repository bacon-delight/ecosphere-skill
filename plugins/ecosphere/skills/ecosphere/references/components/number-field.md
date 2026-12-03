# Number field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/number-field · Components: `EcoNumberField`

An editable figure in tabular figures, with optional steppers and a unit inside the box.

## Examples

### Number

A text input with inputmode=numeric (decimal for a fractional step), never type=number.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const qty = ref<number | null>(12);
</script>

<template>
<EcoNumberField v-model="qty" label="Quantity" hint="Whole units only." first />
</template>
```

React:

```tsx
const [qty, setQty] = useState<number | null>(12);

<EcoNumberField value={qty} onChange={setQty} label="Quantity" hint="Whole units only." first />
```

### Stepper

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const seats = ref<number | null>(8);
</script>

<template>
<EcoNumberField v-model="seats" label="Seats" stepper :min="1" first />
</template>
```

React:

```tsx
const [seats, setSeats] = useState<number | null>(8);

<EcoNumberField value={seats} onChange={setSeats} label="Seats" stepper min={1} first />
```

### With a unit

Step down to 5 and the down button disables. Type 900 and leave the field: it becomes 300.

Vue:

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

React:

```tsx
const [timeout, setTimeout] = useState<number | null>(30);
<EcoNumberField value={timeout} onChange={setTimeout} label="Timeout" stepper unit="sec"
  min={5} max={300} step={5} hint="Between 5 and 300 seconds." first />
```

### Decimal

A fractional step switches the touch keypad to inputmode=decimal, so the point can be typed.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const mark = ref<number | null>(37.5);
</script>

<template>
<EcoNumberField v-model="mark" label="Mark" unit="/ 50" :step="0.5"
  :min="0" :max="50" hint="Half marks allowed." first />
</template>
```

React:

```tsx
<EcoNumberField value={mark} onChange={setMark} label="Mark" unit="/ 50" step={0.5}
  min={0} max={50} hint="Half marks allowed." first />
```

### Out of range

Step below 11 to clear the error.

Vue:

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

React:

```tsx
const [retries, setRetries] = useState<number | null>(14);

<EcoNumberField value={retries} onChange={setRetries} label="Retries" stepper min={0}
  error={(retries ?? 0) > 10 ? "Ten retries is the most this plan allows." : undefined} first />
```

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
| `min` | `number` | — | Bounds. A stepper disables at the end of its range, and a typed figure outside them is pulled back to the nearest bound when the field is left. |
| `max` | `number` | — | Bounds. A stepper disables at the end of its range, and a typed figure outside them is pulled back to the nearest bound when the field is left. |
| `step` | `number` | `1` | Stepper increment. A fractional step brings up the decimal keypad (inputmode=decimal). |
| `stepper` | `boolean` | `false` | Show the up/down `stepper__b` buttons. |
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

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A figure you can edit: the `input--num` field, with optional steppers and a unit inside the box.

Give it `type="text"` with `inputmode="numeric"` rather than `type="number"` — the native spinner does not match `stepper__b`, and a wheel over a number input changes the value by accident. You provide the label, the value, and the bounds in a `field__hint`; the field provides tabular figures in `--font-num`, so a column of them lines up.

Use the steppers only where a person nudges the value (seats, retries, a timeout) — for a figure they type in full, leave them off and keep the box plain. Put the unit in `input__unit` inside the box, never in the label: the label says what the number is, the unit says what it is measured in. Disable a stepper at the end of its range instead of letting it do nothing, and pair the range with a hint so the limit is known before the field refuses it.
