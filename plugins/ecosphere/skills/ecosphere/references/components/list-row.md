# List row

Group: Data display · Docs: https://ecosphere.dev/docs/data/list-row · Components: `EcoListRow`, `EcoListRows`

The workhorse row: star, avatar, title, subtitle and preview, a status badge, meta and an overflow button.

## Examples

### Rows

Unread by default; opening a row settles it to read. The row is a button: click it or press Enter. Star and overflow act on their own.

```vue
<script setup lang="ts">
import type { StatusTone } from "vue-ecosphere";
import { reactive, ref } from "vue";

const rows = reactive([
	{ id: 1, initials: "DR", title: "Deploy request", subtitle: "Release 4.12 to production", preview: "Two checks are still running. Approval unlocks once they pass.", status: "warning" as StatusTone, statusLabel: "Pending", dot: true, meta: "2:20 PM", starred: true, read: false },
	{ id: 2, initials: "SC", title: "Schema change", subtitle: "Add index on orders.created_at", preview: "Reviewed and merged. Migration will run in the next window.", status: "success" as StatusTone, statusLabel: "Merged", dot: true, meta: "11:20 AM", starred: false, read: false },
	{ id: 3, initials: "AL", title: "Access log", subtitle: "Unrecognised sign-in from a new device", preview: "Location and device do not match this account’s recent history.", status: "danger" as StatusTone, statusLabel: "Needs review", dot: true, meta: "9 Aug", starred: false, read: true },
	{ id: 4, initials: "BK", title: "Backup", subtitle: "Weekly snapshot completed", preview: "Retained for 30 days. Nothing to do.", status: "neutral" as StatusTone, statusLabel: "Archived", dot: false, meta: "7 Aug", starred: true, read: true },
]);
const opened = ref("");
function open(r: (typeof rows)[number]) {
	r.read = true;
	opened.value = r.title;
}
</script>

<template>
<EcoListRows>
  <EcoListRow
    v-for="r in rows"
    :key="r.id"
    v-model:starred="r.starred"
    :initials="r.initials"
    :title="r.title"
    :subtitle="r.subtitle"
    :preview="r.preview"
    :status="r.status"
    :status-label="r.statusLabel"
    :status-dot="r.dot"
    :meta="r.meta"
    :read="r.read"
    @open="open(r)"
    @more="showMenu(r, $event)"
  />
</EcoListRows>
</template>
```

### Badge slot

Pass any badge markup through the #badge slot.

```vue
<EcoListRow title="Access log" subtitle="Unrecognised sign-in from a new device" initials="AL" read meta="9 Aug">
  <template #badge><span class="badge badge--danger"><span class="badge__dot" aria-hidden="true"></span>Needs review</span></template>
</EcoListRow>
```

## EcoListRow

ListRow — the workhorse list row: leading star toggle, avatar, a title/subtitle/preview block that truncates, a status badge, meta and an overflow button. Unread by default; `read` settles it back. Order inside the body is fixed: title, unread dot, subtitle, em-dash, preview — only the preview truncates.

**Vue** · `import { EcoListRow } from "vue-ecosphere";`

**v-model:** `v-model:starred` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `preview` | `string` | — |  |
| `initials` | `string` | — | Avatar initials; the `#avatar` slot overrides it. |
| `read` | `boolean` | `false` | Settled (read) row. Unread rows show the dot and an `sr` "Unread". |
| `selected` | `boolean` | `false` | Selected row (`is-sel`). |
| `starrable` | `boolean` | `true` | Show the leading star toggle. |
| `status` | `EcoDataBadgeTone` | — | Status badge tone; pair with `statusLabel`, or use the `#badge` slot. |
| `statusLabel` | `string` | — |  |
| `statusDot` | `boolean` | `true` | Show the badge dot (the neutral "Archived" badge in the artifact has none). |
| `meta` | `string` | — | Time or date at the end of the row. |
| `moreButton` | `boolean` | `true` | Show the overflow button. |
| `moreExpanded` | `boolean` | — | `aria-expanded` of the overflow button while its menu is open. |
| `starred` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `open` | `event: MouseEvent \| KeyboardEvent` |  |
| `update:starred` | `value: boolean` |  |
| `more` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `avatar` | — |  |
| `title` | — |  |
| `subtitle` | — |  |
| `preview` | — |  |
| `badge` | — |  |
| `meta` | — |  |

## EcoListRows

ListRows — the surface that holds a stack of `EcoListRow`s and owns their dividers.

**Vue** · `import { EcoListRows } from "vue-ecosphere";`

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
