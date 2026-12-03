# Task row

Group: Data display · Docs: https://ecosphere.dev/docs/data/task-row · Components: `EcoTaskRow`, `EcoTaskRows`

A row that owes you an action: media, a two-line body with a due date, one primary and two outlined icon buttons.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/task-row

## EcoTaskRow

TaskRow — a row that owes you an action: media, a two-line body with a due date, then one primary and two outlined icon buttons. Taller and calmer than ListRow — use it where the list is a to-do, not an archive. The primary always names the action, never "OK".

**Vue** · `import { EcoTaskRow } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — |  |
| `subtitle` | `string` | — |  |
| `description` | `string` | — | Body sentence; the default slot overrides it. |
| `media` | `string` | — | Media text in the avatar, e.g. "01" or initials. |
| `due` | `string` | — | Due date, shown as "Due **Jul 24**". |
| `dueLabel` | `string` | `"Due"` |  |
| `actionLabel` | `string` | — | Primary action label, e.g. "Renew now". |
| `snoozeLabel` | `string` | `"Snooze"` |  |
| `dismissLabel` | `string` | `"Dismiss"` |  |
| `snooze` | `boolean` | `true` | Show the snooze / dismiss icon buttons. |
| `dismiss` | `boolean` | `true` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `action` | — |  |
| `dismiss` | — |  |
| `snooze` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `media` | — |  |
| `default` | — |  |
| `meta` | — |  |
| `actions` | — |  |

**React** · `import { EcoTaskRow } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | The top line. |
| `subtitle` | `string` | — | The top line. |
| `description` | `string` | — | Body sentence; `children` override it. |
| `media` | `ReactNode` | — | Media text in the avatar, e.g. "01" or initials. Any other node replaces the avatar (vue-ecosphere's `#media` slot). |
| `due` | `string` | `— / "Due"` | Due date, shown as "Due **Jul 24**". |
| `dueLabel` | `string` | `"Due"` | Renders “Due <b>Jul 24</b>”. The #meta slot overrides it. |
| `meta` | `ReactNode` | — | Replaces the due line (`#meta`). |
| `actionLabel` | `string` | — | Primary action label, e.g. "Renew now". |
| `snoozeLabel` | `string` | `"Snooze"` | Their titles; the aria-label adds the row title. |
| `dismissLabel` | `string` | `"Dismiss"` | Their titles; the aria-label adds the row title. |
| `snooze` | `boolean` | `true` | Show the snooze / dismiss icon buttons. |
| `dismiss` | `boolean` | `true` | Show the outlined icon buttons. |
| `actions` | `ReactNode` | — | Replaces the primary and the two icon buttons (`#actions`). |
| `onAction` | `() => void` | — | Button clicks. The #actions slot replaces all three. |
| `onSnooze` | `() => void` | — | Button clicks. The #actions slot replaces all three. |
| `onDismiss` | `() => void` | — | Button clicks. The #actions slot replaces all three. |
| `children` | `ReactNode` | — | Body content; overrides `description` (the default slot). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoTaskRows

TaskRows — wrap task rows in it: it owns the surface, the border and the dividers, so a row is never flush against whatever happens to contain it.

**Vue** · `import { EcoTaskRows } from "vue-ecosphere";`

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoTaskRows } from "react-ecosphere";`

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
