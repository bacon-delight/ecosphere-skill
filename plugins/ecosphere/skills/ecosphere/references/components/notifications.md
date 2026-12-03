# Notifications

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/notifications · Components: `EcoNotifications`

The popover under the bell, with a tab per category and a row per notification.

## Examples

### Notifications

Open the bell. Switch categories, click a row to mark it read, or mark them all.

Vue:

```vue
<script setup lang="ts">
import type { EcoNotification } from "vue-ecosphere";
import { ref } from "vue";

const open = ref(false);
const tab = ref("all");
const items = ref<EcoNotification[]>([
	{ id: 1, kind: "reply", category: "rep", title: "Grace Kim", text: "Replied to your request", date: "Aug 8", unread: true },
	{ id: 2, kind: "reply", category: "rep", title: "Daniel Okafor", text: "Replied to your request", date: "Aug 7", unread: true },
	{ id: 3, kind: "fup", category: "alr", section: "Needs a follow-up", title: "Adam Woods", text: "Idle for 8 days — needs an owner", date: "Aug 8", unread: true },
	{ id: 4, kind: "fup", category: "alr", section: "Needs a follow-up", title: "Elena Petrova", text: "Idle for 9 days — no owner assigned", date: "Aug 7" },
	{ id: 5, kind: "err", category: "alr", section: "Errors", title: "Message could not be delivered", text: "h.cole@example.com bounced. Try another address.", date: "Aug 5", unread: true },
	{ id: 6, kind: "sys", category: "sys", title: "Sync complete", text: "118 new messages synced from sync@example.com", date: "Aug 8" },
	{ id: 7, kind: "sys", category: "sys", title: "Chrome extension updated", text: "Saving records from the directory is faster now.", date: "Aug 2" },
]);
function markAll() {
	items.value = items.value.map((n) => ({ ...n, unread: false }));
}
</script>

<template>
<EcoNotifications v-model:open="open" v-model:tab="tab" :items="items" :tabs="[
  { key: 'all', label: 'All' },
  { key: 'rep', label: 'Replies', count: 2 },
  { key: 'alr', label: 'Alerts', count: 3 },
  { key: 'sys', label: 'System', count: 2 },
]" @mark-all="markAll" @select="openRow" />

// items
{ id: 1, kind: "reply", category: "rep", title: "Grace Kim", text: "Replied to your request", date: "Aug 8", unread: true }
{ id: 3, kind: "fup", category: "alr", section: "Needs a follow-up", title: "Adam Woods", text: "Idle for 8 days — needs an owner", date: "Aug 8", unread: true }
{ id: 5, kind: "err", category: "alr", section: "Errors", title: "Message could not be delivered", … }
{ id: 6, kind: "sys", category: "sys", title: "Sync complete", … }
</template>
```

React:

```tsx
const [open, setOpen] = useState(false);
const [tab, setTab] = useState("all");

<EcoNotifications open={open} onOpenChange={setOpen} tab={tab} onTabChange={setTab} items={items} tabs={[
  { key: "all", label: "All" },
  { key: "rep", label: "Replies", count: 2 },
  { key: "alr", label: "Alerts", count: 3 },
  { key: "sys", label: "System", count: 2 },
]} onMarkAll={markAll} onSelect={openRow} />

// items
{ id: 1, kind: "reply", category: "rep", title: "Grace Kim", text: "Replied to your request", date: "Aug 8", unread: true }
{ id: 3, kind: "fup", category: "alr", section: "Needs a follow-up", title: "Adam Woods", text: "Idle for 8 days — needs an owner", date: "Aug 8", unread: true }
{ id: 5, kind: "err", category: "alr", section: "Errors", title: "Message could not be delivered", … }
{ id: 6, kind: "sys", category: "sys", title: "Sync complete", … }
```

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
