# Date picker

Group: Forms · Docs: https://ecosphere.dev/docs/forms/date-picker · Components: `EcoDatePicker`

A date field and the month grid that opens from it.

## Examples

### Date field

Click the field or press ArrowDown to open the calendar; pick a day and Apply. Typing a date works too.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const start = ref("2026-08-08");
</script>

<template>
<EcoDatePicker v-model="start" label="Start date" hint="DD/MM/YYYY" first />
</template>
```

React:

```tsx
const [start, setStart] = useState("2026-08-08");

<EcoDatePicker value={start} onChange={setStart} label="Start date" hint="DD/MM/YYYY" first />
```

### Empty

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const due = ref("");
</script>

<template>
<EcoDatePicker v-model="due" label="Due date" placeholder="DD/MM/YYYY" first />
</template>
```

React:

```tsx
const [due, setDue] = useState("");

<EcoDatePicker value={due} onChange={setDue} label="Due date" placeholder="DD/MM/YYYY" first />
```

### Range

Each end bounds the other with min and max.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const from = ref("2026-08-01");
const to = ref("2026-08-31");
</script>

<template>
<EcoFieldGrid first>
  <EcoDatePicker v-model="from" label="From" :max="to" />
  <EcoDatePicker v-model="to" label="To" :min="from" />
</EcoFieldGrid>
</template>
```

React:

```tsx
const [from, setFrom] = useState("2026-08-01");
const [to, setTo] = useState("2026-08-31");

<EcoFieldGrid first>
  <EcoDatePicker value={from} onChange={setFrom} label="From" max={to} />
  <EcoDatePicker value={to} onChange={setTo} label="To" min={from} />
</EcoFieldGrid>
```

## EcoDatePicker

DatePicker — a date field with a calendar glyph, and the `cal` month grid that opens from it in the popover layer. The typed field stays editable: typing is faster for a known date, the grid for "a Tuesday near the end of the month". Write the format as the hint (`DD/MM/YYYY`). `is-today` rings today, `is-sel` fills the chosen day; days outside `min`/`max` are disabled. `v-model` is an ISO date string, `YYYY-MM-DD`.

**Vue** · `import { EcoDatePicker } from "vue-ecosphere";`

**v-model:** `v-model` (`string`), `v-model:open` (`boolean`)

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
| `min` | `string` | — | Earliest pickable date, ISO. |
| `max` | `string` | — | Latest pickable date, ISO. |
| `locale` | `string` | `"en-GB"` | Locale for the month name and day labels. |
| `today` | `string` | — | Override today (ISO), e.g. for a fixed demo. |
| `todayLabel` | `string` | `"Today"` |  |
| `applyLabel` | `string` | `"Apply"` |  |
| `modelValue` | `string` | `""` |  |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `update:modelValue` | `value: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoDatePicker } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props. Put the format in the hint, not the placeholder. |
| `hint` | `string` | — | Field props. Put the format in the hint, not the placeholder. |
| `error` | `string` | — | Field props. Put the format in the hint, not the placeholder. |
| `invalid` | `boolean` | — | Field props. Put the format in the hint, not the placeholder. |
| `first` | `boolean` | — | Field props. Put the format in the hint, not the placeholder. |
| `disabled` | `boolean` | — | Field props. Put the format in the hint, not the placeholder. |
| `id` | `string` | — | Id of the input; generated when omitted. |
| `placeholder` | `string` | — | Field props. Put the format in the hint, not the placeholder. |
| `min` | `string` | — | Earliest pickable date, ISO. |
| `max` | `string` | — | Latest pickable date, ISO. |
| `locale` | `string` | `"en-GB"` | Locale for the month name and day labels. |
| `today` | `string` | — | Override today (ISO), e.g. for a fixed demo. |
| `todayLabel` | `string` | `"Today"` | Footer actions. Apply commits the chosen day. |
| `applyLabel` | `string` | `"Apply"` | Footer actions. Apply commits the chosen day. |
| `value` | `string` | `""` | The date as ISO `YYYY-MM-DD`, or `""` (controlled; v-model). |
| `defaultValue` | `string` | — | Initial date when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The date changed (ISO, or `""` when cleared). |
| `open` | `boolean` | `false` | Whether the calendar is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Whether the calendar is open. |
| `onOpenChange` | `(open: boolean) => void` | — | Whether the calendar is open. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A date field with a calendar glyph, and the `cal` month grid that opens from it in the popover layer.

You provide the value, the format hint and the month to show; the system provides the field, the panel surface (`menu`) and the day states. Keep the typed field editable — a calendar is faster for "a Tuesday near the end of the month" and typing is faster for a date already known.

Write the format as a `field__hint` (`DD/MM/YYYY`) rather than as placeholder text that vanishes on focus. Mark today with `is-today`, which draws a ring, and the chosen day with `is-sel`, which is the one filled shape in the grid — never both on the same day for different reasons. Days outside the month take `is-out` and stay clickable; a date the person may not pick is `disabled`, and the reason belongs in a `notice` beside the field, not in a tooltip.
