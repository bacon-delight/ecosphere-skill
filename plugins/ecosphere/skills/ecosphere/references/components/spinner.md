# Spinner

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/spinner · Components: `EcoSpinner`

A ring for work in flight — a save, a refresh — alone, with a caption, or over the content it is recomputing.

## Examples

### Sizes

One role="status" named by label (visually hidden). It is honest for a second or two; a page or section loading its data for the first time takes a Skeleton instead.

```vue
<EcoSpinner size="sm" />
<EcoSpinner />
<EcoSpinner size="lg" label="Loading the timetable" />
```

### With a caption

Say what is happening, not just that something is.

```vue
<EcoSpinner caption="Recalculating totals…" label="Recalculating totals" />
```

### Over content

Wrap a region that is being refreshed. It stays in place, dimmed and inert, so nothing jumps; keep the control that started the work outside the wrapper. Replaces a-spin :spinning.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const refreshing = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;
function refresh() {
	refreshing.value = true;
	clearTimeout(timer);
	timer = setTimeout(() => (refreshing.value = false), 2000);
}
const facts = [
	{ term: "Invoice", value: "INV-2041", num: true },
	{ term: "Billed to", value: "Northwind Academy" },
	{ term: "Amount", value: "₹ 1,24,500", num: true },
	{ term: "Due", value: "Aug 30" },
];
</script>

<template>
<EcoButton size="sm" icon="refresh-line" :loading="refreshing" @click="refresh">Refresh</EcoButton>

<EcoSpinner :spinning="refreshing" label="Refreshing the invoice">
  <EcoCard title="INV-2041">
    <EcoKeyValue :items="facts" />
  </EcoCard>
</EcoSpinner>
</template>
```

React:

```tsx
const [refreshing, setRefreshing] = useState(false);

<EcoButton size="sm" icon="refresh-line" loading={refreshing} onClick={refresh}>Refresh</EcoButton>

<EcoSpinner spinning={refreshing} label="Refreshing the invoice">
  <EcoCard title="INV-2041">
    <EcoKeyValue items={facts} />
  </EcoCard>
</EcoSpinner>
```

### Reduced motion

With prefers-reduced-motion the ring stops turning and pulses slowly instead. It never freezes: a still ring reads as a hang.

## EcoSpinner

Spinner — a ring that says work is in flight: a save, a refresh, a region being recomputed. It is honest for a second or two; for a page or section that is loading its data for the first time, use `EcoSkeleton` instead (shaped like the content, so nothing jumps).
 Alone it is a `role="status"` region named by `label` (visually hidden), with an optional visible `caption` under the ring that says what is happening ("Recalculating totals…"). With a default slot it wraps content: the content stays in place, dimmed under a mask with the ring centred, `aria-busy` and inert (no pointer, no keyboard) while `spinning`. Keep the control that started the work outside the wrapper, or it loses focus when the region goes inert. For a busy button use the button's own `loading`, not a spinner beside it.

**Vue** · `import { EcoSpinner } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"md" \| "sm" \| "lg"` | `"md"` | Ring size: `sm` (16px, inline with text), `md` (24px), `lg` (36px, a whole panel). |
| `label` | `string` | `"Loading"` | Accessible name, rendered in a visually hidden `sr` span inside the `role="status"` element. Pass `""` only when the spinner sits inside a control that is already marked busy (`aria-busy`): it then renders decoratively (`aria-hidden`, no status role). |
| `caption` | `string` | — | Visible line under the ring that says what is happening. |
| `spinning` | `boolean` | `true` | Show the ring (and, when wrapping content, the mask). Default true. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoSpinner } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Ring size: `sm` (16px, inline with text), `md` (24px), `lg` (36px, a whole panel). |
| `label` | `string` | `"Loading"` | Accessible name, rendered in a visually hidden `sr` span inside the `role="status"` element. Pass `""` only when the spinner sits inside a control that is already marked busy (`aria-busy`): it then renders decoratively (`aria-hidden`, no status role). |
| `caption` | `string` | — | Visible line under the ring that says what is happening. |
| `spinning` | `boolean` | `true` | Show the ring (and, when wrapping content, the mask). Default true. |
| `children` | `ReactNode` | — | Content to wrap: it stays in place, dimmed under a mask, `aria-busy` and inert while spinning. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
