# Textarea

Group: Forms · Docs: https://ecosphere.dev/docs/forms/textarea · Components: `EcoTextarea`

The multi-line field in three heights, with an optional counter.

## Examples

### Textarea

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
<EcoTextarea v-model="notes" label="Notes" placeholder="What should the next person know?" first />
</template>
```

React:

```tsx
const [notes, setNotes] = useState("");

<EcoTextarea value={notes} onChange={setNotes} label="Notes" placeholder="What should the next person know?" first />
```

### With a counter

Only where a real limit exists. Type to watch the count.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const summary = ref("Two checks are still running; the release is otherwise ready.");
</script>

<template>
<EcoTextarea v-model="summary" label="Summary" size="sm" :maxlength="140"
  hint="Shown at the top of the request." first />
</template>
```

React:

```tsx
const [summary, setSummary] = useState("Two checks are still running; the release is otherwise ready.");

<EcoTextarea value={summary} onChange={setSummary} label="Summary" size="sm" maxLength={140}
  hint="Shown at the top of the request." first />
```

### Filled, long

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const handover = ref(
	"The deploy request is waiting on two checks: the integration suite, which finishes in about ten minutes, and the security scan, which needs someone from platform to approve the exception filed on Tuesday.\n\nIf both pass, nothing else is blocking the release.",
);
</script>

<template>
<EcoTextarea v-model="handover" label="Handover" size="lg" first />
</template>
```

React:

```tsx
<EcoTextarea value={handover} onChange={setHandover} label="Handover" size="lg" first />
```

### Over the limit

The counter turns is-over and the fix goes in the error beside it. Trim the text to clear it.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const reason = ref(
	"Revoking access for the contractor group, effective at the end of the week, per the security review that closed on Monday afternoon.",
);
</script>

<template>
<EcoTextarea v-model="reason" label="Reason" size="sm" :maxlength="120"
  :error="reason.length > 120 ? 'Trim it to 120 characters.' : undefined" first />
</template>
```

React:

```tsx
<EcoTextarea value={reason} onChange={setReason} label="Reason" size="sm" maxLength={120}
  error={reason.length > 120 ? "Trim it to 120 characters." : undefined} first />
```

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

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The multi-line field: `textarea` in three heights, with an optional counter in a `field__foot` beneath it.

You provide the label, the value and the limit; the field provides the well, 1.6 line spacing and vertical resize. It resizes down the page only — horizontal resize breaks the grid the field sits in.

Size it for the answer you expect: `textarea--sm` for a sentence, the default for a paragraph, `textarea--lg` for a handover note. Show a `charcount` only where a real limit exists, and turn it `is-over` at the limit, with the fix in a `field__err` beside it — a counter that only ever counts up is decoration. A hint and an error never stack: the error replaces the hint.
