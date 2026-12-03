# Toast

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/toast · Components: `EcoToaster`, `EcoToast`

Bottom-left toasts: a title you can read in half a second, plus an optional line that says what it means, in four status types.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/feedback/toast

## EcoToaster

Toaster — the fixed bottom-left `toasts` stack that shows what `useToast()` pushes, newest at the bottom. Mount it once near the root of the app.

**Vue** · `import { EcoToaster } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `to` | `string` | `"body"` |  |

**React** · `import { EcoToaster } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `to` | `string` | `"body"` | Portal target: a CSS selector (default `body`). Nothing renders while it matches nothing. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoToast

Toast — a title you can read in half a second, plus an optional line that says what it means. The type carries the status through the left rule and a fixed icon; the surface stays white. Title is a fact ("Rotation failed"); the description says what did not happen and what to do. One action at most — a toast that needs two decisions needs to be a Dialog. Usually rendered by `EcoToaster` from `useToast()`; usable on its own too.

**Vue** · `import { EcoToast } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — |  |
| `description` | `string` | — |  |
| `tone` | `ToastTone` | `"accent"` | `accent` (no modifier) is the default rule for progress. |
| `icon` | `string` | — | Override the tone's fixed icon (normally leave it). |
| `action` | `string` | — | Action link label. |
| `dismissible` | `boolean` | `true` |  |
| `leaving` | `boolean` | `false` | Set while the toast plays its exit transition (drops `is-in`). |
| `dismissLabel` | `string` | `"Dismiss"` |  |
| `live` | `boolean` | `true` | Announce itself as a `role="status"` live region. `EcoToaster` turns this off: its list is the live region, because one inserted together with its text is often not read out. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `action` | — |  |
| `dismiss` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `action` | — |  |

**React** · `import { EcoToast } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — |  |
| `description` | `string` | — | The line under the title; `children` override it. |
| `tone` | `EcoToastTone` | `"accent"` | `accent` (no modifier) is the default rule for progress. |
| `icon` | `IconName` | — | Override the tone's fixed icon (normally leave it). |
| `action` | `ReactNode` | — | The action: a label renders the action link (calls `onAction`); any other node replaces the link (the `#action` slot). |
| `dismissible` | `boolean` | `true` |  |
| `leaving` | `boolean` | `false` | Set while the toast plays its exit transition (drops `is-in`). |
| `dismissLabel` | `string` | `"Dismiss"` |  |
| `live` | `boolean` | `true` | Announce itself as a `role="status"` live region. `EcoToaster` turns this off: its list is the live region, because one inserted together with its text is often not read out. |
| `onDismiss` | `() => void` | — | The × was pressed. |
| `onAction` | `() => void` | — | The action link was pressed. |
| `children` | `ReactNode` | — | Replaces `description` (the default slot). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
