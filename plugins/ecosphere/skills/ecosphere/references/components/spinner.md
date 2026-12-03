# Spinner

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/spinner · Components: `EcoSpinner`

A ring for work in flight — a save, a refresh — alone, with a caption, or over the content it is recomputing.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/feedback/spinner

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
