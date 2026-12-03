# Drawer

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/drawer · Components: `EcoDrawer`

A right-side panel for a queue or a record you read beside the list rather than instead of it.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/feedback/drawer

## EcoDrawer

Drawer — a right-side panel for a record or a queue you read beside the list rather than instead of it ("Reminders due"). Modal: Escape and the scrim close it, focus stays inside while it is open and returns to the control that opened it. Leave `width` unset unless the content has a natural width (a short form is narrower, a record with a wide table wider); below 1024px the drawer spans the screen whatever `width` says.

**Vue** · `import { EcoDrawer } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | drawer__t; labels the dialog (#title slot). |
| `note` | `string` | — | Short figure beside the title (`note`), e.g. "6 people". |
| `dismissible` | `boolean` | `true` | Close on a scrim click (default true). |
| `closeLabel` | `string` | `"Close"` |  |
| `width` | `string \| number` | `min(64vw, 900px)` | Panel width: a number of px or any CSS length (`"40rem"`). Set through `--drawer-w`, so it never exceeds the viewport and screens below 1024px still get the full-width drawer. Default `min(64vw, 900px)`. |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `close` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `title` | — |  |
| `note` | — |  |
| `actions` | — |  |
| `default` | `{ close: () => void; }` |  |

**React** · `import { EcoDrawer } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` | — | The title (`drawer__t`); it labels the dialog. Text, or a node. |
| `note` | `ReactNode` | — | Short figure beside the title (`note`), e.g. "6 people". |
| `dismissible` | `boolean` | `true` | Close on a scrim click (default true). |
| `closeLabel` | `string` | `"Close"` |  |
| `width` | `number \| string` | `min(64vw, 900px)` | Panel width: a number of px or any CSS length (`"40rem"`). Set through `--drawer-w`, so it never exceeds the viewport and screens below 1024px still get the full-width drawer. Default `min(64vw, 900px)`. |
| `open` | `boolean` | `false` | Whether the drawer is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial open state when uncontrolled. |
| `onOpenChange` | `(open: boolean) => void` | — | The open state changed (Escape, ×, the scrim). |
| `onClose` | `() => void` | — | Closed by any route. |
| `actions` | `ReactNode` | — | Extra head controls before the × button (the `#actions` slot). |
| `children` | `ReactNode \| ((scope: EcoDrawerScope) => ReactNode)` | — | The body (`drawer__body`), or a function of `{ close }`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
