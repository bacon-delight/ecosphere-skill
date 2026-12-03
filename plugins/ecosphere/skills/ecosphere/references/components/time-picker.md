# Time picker

Group: Forms · Docs: https://ecosphere.dev/docs/forms/time-picker · Components: `EcoTimePicker`

A time field and the list of times that opens from it.

## Examples

### Time field

Times are banded Morning and Afternoon. Type any time the list does not hold.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const sendAt = ref("09:30");
</script>

<template>
<EcoTimePicker v-model="sendAt" label="Send at" hint="Your timezone, GMT+5:30."
  start="08:00" end="14:00" :step="30" first />
</template>
```

React:

```tsx
const [sendAt, setSendAt] = useState("09:30");

<EcoTimePicker value={sendAt} onChange={setSendAt} label="Send at" hint="Your timezone, GMT+5:30."
  start="08:00" end="14:00" step={30} first />
```

### Empty

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const reminder = ref("");
</script>

<template>
<EcoTimePicker v-model="reminder" label="Reminder" placeholder="HH:MM AM" first />
</template>
```

React:

```tsx
const [reminder, setReminder] = useState("");

<EcoTimePicker value={reminder} onChange={setReminder} label="Reminder" placeholder="HH:MM AM" first />
```

## EcoTimePicker

TimePicker — a time field with a clock glyph, and the `timelist` of times that opens from it, banded by `timelist__sec` (Morning, Afternoon, Evening). Offer the times people actually pick (`step`, `start`, `end`) and keep the field typed for anything the list does not hold. Say the timezone in the hint. `v-model` is 24-hour `HH:mm`.

**Vue** · `import { EcoTimePicker } from "vue-ecosphere";`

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
| `step` | `number` | `30` | Minutes between options. |
| `start` | `string` | `"08:00"` | First option, `HH:mm`. |
| `end` | `string` | `"18:00"` | Last option, `HH:mm`. |
| `hour12` | `boolean` | `true` | Show "09:30 AM" rather than "09:30". |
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

**React** · `import { EcoTimePicker } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props. Say the timezone in the hint. |
| `hint` | `string` | — | Field props. Say the timezone in the hint. |
| `error` | `string` | — | Field props. Say the timezone in the hint. |
| `invalid` | `boolean` | — | Field props. Say the timezone in the hint. |
| `first` | `boolean` | — | Field props. Say the timezone in the hint. |
| `disabled` | `boolean` | — | Field props. Say the timezone in the hint. |
| `id` | `string` | — | Id of the input; generated when omitted. |
| `placeholder` | `string` | — | Field props. Say the timezone in the hint. |
| `step` | `number` | `30` | Minutes between options. |
| `start` | `string` | `"08:00"` | First option, `HH:mm`. |
| `end` | `string` | `"18:00"` | Last option, `HH:mm`. |
| `hour12` | `boolean` | `true` | Show "09:30 AM" rather than "09:30". |
| `value` | `string` | `""` | The time as 24-hour `HH:mm`, or `""` (controlled; v-model). |
| `defaultValue` | `string` | — | Initial time when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The time changed (`HH:mm`, or `""` when cleared). |
| `open` | `boolean` | `false` | Whether the list is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Whether the list is open. |
| `onOpenChange` | `(open: boolean) => void` | — | Whether the list is open. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A time field with a clock glyph, and the `timelist` column of times that opens from it in the popover layer.

You provide the value, the step between options and the timezone note; the system provides the field, the panel and the selected state. Offer the times people actually pick — half-hours inside working hours, banded by `timelist__sec` — rather than every minute of the day, and let the field stay typed for anything the list does not hold.

Say which timezone the time is in as a `field__hint` whenever the reader might not be in it; a bare "09:30" is only unambiguous on a screen nobody shares. Keep the figures in `--font-num`, as the list does, so a column of times reads straight down.
