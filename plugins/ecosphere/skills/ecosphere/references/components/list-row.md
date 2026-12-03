# List row

Group: Data display · Docs: https://ecosphere.dev/docs/data/list-row · Components: `EcoListRow`, `EcoListRows`

The workhorse row: star, avatar, title, subtitle and preview, a status badge, meta and an overflow button.

## Examples

### Rows

Unread by default; opening a row settles it to read. The row is a button: click it or press Enter. Star and overflow act on their own.

Vue:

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

React:

```tsx
<EcoListRows>
  {rows.map((r) => (
    <EcoListRow
      key={r.id}
      starred={r.starred}
      onStarredChange={(starred) => update(r.id, { starred })}
      initials={r.initials}
      title={r.title}
      subtitle={r.subtitle}
      preview={r.preview}
      status={r.status}
      statusLabel={r.statusLabel}
      statusDot={r.dot}
      meta={r.meta}
      read={r.read}
      onOpen={() => open(r)}
      onMore={(event) => showMenu(r, event)}
    />
  ))}
</EcoListRows>
```

### Badge slot

Pass any badge markup through the #badge slot.

Vue:

```vue
<EcoListRow title="Access log" subtitle="Unrecognised sign-in from a new device" initials="AL" read meta="9 Aug">
  <template #badge><span class="badge badge--danger"><span class="badge__dot" aria-hidden="true"></span>Needs review</span></template>
</EcoListRow>
```

React:

```tsx
<EcoListRow
  title="Access log"
  subtitle="Unrecognised sign-in from a new device"
  initials="AL"
  read
  meta="9 Aug"
  badge={<span className="badge badge--danger"><span className="badge__dot" aria-hidden="true"></span>Needs review</span>}
/>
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

**React** · `import { EcoListRow } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | The title. A string also names the star and overflow buttons ("Star Deploy request"); any other node renders as given (vue-ecosphere's `#title` slot), and the buttons are then named by their own word plus the title element (`aria-labelledby`). |
| `subtitle` | `ReactNode` | — | Second line part; a node renders as given (`#subtitle`). |
| `preview` | `ReactNode` | — | The part that truncates; a node renders as given (`#preview`). |
| `initials` | `string` | — | Avatar initials; `avatar` overrides it. |
| `avatar` | `ReactNode` | — | Replaces the initials avatar (`#avatar`). |
| `read` | `boolean` | `false` | Settled (read) row. Unread rows show the dot and an `sr` "Unread". |
| `selected` | `boolean` | `false` | Selected row (`is-sel`). |
| `starrable` | `boolean` | `true` | Show the leading star toggle. |
| `status` | `EcoDataBadgeTone` | — | Status badge tone; pair with `statusLabel`, or use `badge`. |
| `statusLabel` | `string` | — | Status badge; or use the #badge slot. |
| `statusDot` | `boolean` | `true` | Show the badge dot (the neutral "Archived" badge in the artifact has none). |
| `badge` | `ReactNode` | — | Replaces the status badge (`#badge`). |
| `meta` | `ReactNode` | — | Time or date at the end of the row; a node renders as given (`#meta`). |
| `moreButton` | `boolean` | `true` | Show the overflow button. |
| `moreExpanded` | `boolean` | `true / false` | `aria-expanded` of the overflow button while its menu is open. |
| `starred` | `boolean` | `false` | The star toggle (controlled; v-model:starred). |
| `defaultStarred` | `boolean` | — | Initial value when uncontrolled. The leading star toggle (aria-pressed). |
| `onStarredChange` | `(starred: boolean) => void` | — | The leading star toggle (aria-pressed). |
| `onOpen` | `(event: MouseEvent<HTMLDivElement> \| KeyboardEvent<HTMLDivElement>) => void` | — | The row was clicked, or Enter / Space pressed while it has focus. |
| `onMore` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The overflow button was clicked. Open a Menu from it. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoListRows

ListRows — the surface that holds a stack of `EcoListRow`s and owns their dividers.

**Vue** · `import { EcoListRows } from "vue-ecosphere";`

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoListRows } from "react-ecosphere";`

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
