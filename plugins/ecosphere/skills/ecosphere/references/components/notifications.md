# Notifications

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/notifications · Components: `EcoNotifications`

The popover under the bell, with a tab per category and a row per notification.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/feedback/notifications

## EcoNotifications

Notifications — the popover under the bell: a heading with "Mark all as read", a tab per category, rows (`nrow`) grouped under section labels, and a footer link to the full list. Opens from its own bell icon button (or the `trigger` slot), closes on Escape and outside click.

**Vue** · `import { EcoNotifications } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`), `v-model:tab` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoNotification[]` | — | { id, title, text?, date?, unread?, kind?: 'reply' \| 'fup' \| 'err' \| 'sys', icon?, category?, section? }. |
| `tabs` | `EcoNotificationTab[]` | `[]` | One tab per category. Use the key `all` for the grouped overview. Omit for no tab row. |
| `title` | `string` | `"Notifications"` |  |
| `markAllLabel` | `string` | `"Mark all as read"` |  |
| `viewAllLabel` | `string` | `"View all notifications"` | Footer link label (emits `view-all`). Empty string hides the footer. |
| `bellLabel` | `string` | `"Notifications"` | Accessible name of the bell button. |
| `open` | `boolean` | `false` |  |
| `tab` | `string` | `"all"` | Key of the selected tab. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `select` | `item: EcoNotification` |  |
| `update:tab` | `value: string` |  |
| `mark-all` | — |  |
| `view-all` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `trigger` | `{ attrs: { "aria-haspopup": "dialog"; "aria-expanded": "true" \| "false"; "aria-controls": string; onClick: () => void; }; open: boolean; toggle: () => void; }` |  |
| `empty` | `{ tab: string; }` |  |

**React** · `import { EcoNotifications } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoNotification[]` | — | { id, title, text?, date?, unread?, kind?: 'reply' \| 'fup' \| 'err' \| 'sys', icon?, category?, section? }. |
| `tabs` | `EcoNotificationTab[]` | `[]` | One tab per category. Use the key `all` for the grouped overview. Omit for no tab row. |
| `title` | `string` | `"Notifications"` | Header, “Mark all as read”, the footer link (empty hides it) and the bell's accessible name. |
| `markAllLabel` | `string` | `"Mark all as read"` | Header, “Mark all as read”, the footer link (empty hides it) and the bell's accessible name. |
| `viewAllLabel` | `string` | `"View all notifications"` | Footer link label (calls `onViewAll`). Empty string hides the footer. |
| `bellLabel` | `string` | `"Notifications"` | Accessible name of the bell button. |
| `open` | `boolean` | `false` | Whether the popover is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. notif.is-open. The bell toggles it; Escape and an outside click close it. |
| `onOpenChange` | `(open: boolean) => void` | — | notif.is-open. The bell toggles it; Escape and an outside click close it. |
| `tab` | `string` | `"all"` | Key of the selected tab (controlled; v-model:tab). |
| `defaultTab` | `string` | — | Initial value when uncontrolled. Key of the selected tab. |
| `onTabChange` | `(tab: string) => void` | — | The selected category tab (arrow keys move between tabs). |
| `onSelect` | `(item: EcoNotification) => void` | — | A row was clicked. |
| `onMarkAll` | `() => void` | — | "Mark all as read" was pressed. |
| `onViewAll` | `() => void` | — | The footer link was pressed. |
| `renderTrigger` | `(scope: EcoNotificationsTriggerScope) => ReactNode` | — | Replaces the bell icon button (the `#trigger` slot): spread `attrs` on it. |
| `renderEmpty` | `(scope: { tab: string }) => ReactNode` | — | Content for a tab with no rows (the `#empty` slot). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
