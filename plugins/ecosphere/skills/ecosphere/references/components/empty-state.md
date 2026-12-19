# Empty state

Group: Data display · Docs: https://ecosphere.dev/docs/data/empty-state · Components: `EcoEmptyState`

Icon, display headline, one line of help, one primary.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/empty-state

## EcoEmptyState

EmptyState — icon, display headline, one line of help, one primary. Two jobs need different copy and a different button: a list empty because nothing exists yet, and a list a filter emptied. One `em` in the headline carries the accent (use the `title` slot for it). The help line says what will fill the space or what to change — never "No data available". Inside a card body or a data table it takes the compact form (less air, a smaller well, an 18px headline) so it never outranks the frame's title; in a small card one `body-sm` line is lighter.

**Vue** · `import { EcoEmptyState } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `string` | `"inbox-line"` | RemixIcon name in the round well. |
| `title` | `string` | — | Headline; the `title` slot overrides it (use it for the one `em`). |
| `text` | `string` | — | The help line; the default slot overrides it. |
| `actionLabel` | `string` | — | Primary action label. The `action` slot overrides the button. |
| `actionIcon` | `string` | — | Leading icon on the button. |
| `as` | `"h2" \| "h3" \| "h4"` | `"h2"` | Heading level for the headline. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `action` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `title` | — |  |
| `default` | — |  |
| `action` | — |  |

**React** · `import { EcoEmptyState } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `IconName` | `"inbox-line"` | RemixIcon name in the round well. |
| `title` | `ReactNode` | — | Headline. Pass a node for the one `em` that carries the accent: `<>Nothing here <em>yet</em>.</>`. |
| `text` | `string` | — | The help line; `children` override it. |
| `actionLabel` | `string` | — | Primary action label. The `action` node overrides the button. |
| `actionIcon` | `IconName` | — | Leading icon on the button. |
| `as` | `"h2" \| "h3" \| "h4"` | `"h2"` | Heading level for the headline. |
| `action` | `ReactNode` | — | Replaces the primary button (inside `tries`). |
| `onAction` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The primary button was pressed. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
