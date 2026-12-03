# Task row

Group: Data display · Docs: https://ecosphere.dev/docs/data/task-row · Components: `EcoTaskRow`, `EcoTaskRows`

A row that owes you an action: media, a two-line body with a due date, one primary and two outlined icon buttons.

## Examples

### Rows

Wrap the rows in EcoTaskRows: it owns the surface and the dividers. Three ranked choices per row.

```vue
<EcoTaskRows>
  <EcoTaskRow
    media="01"
    title="Certificate renewal"
    subtitle="api.internal expires in 6 days"
    description="Auto-renewal is off for this domain, so it needs a manual rotation before the expiry date."
    due="Jul 24"
    action-label="Renew now"
    @action="renew"
    @snooze="snooze"
    @dismiss="dismiss"
  />
  <EcoTaskRow
    media="02"
    title="Unassigned reports"
    subtitle="14 items with no owner"
    description="Items sitting unassigned for more than a week stop appearing in weekly summaries."
    due="Jul 22"
    action-label="Assign"
  />
</EcoTaskRows>
```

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

## EcoTaskRows

TaskRows — wrap task rows in it: it owns the surface, the border and the dividers, so a row is never flush against whatever happens to contain it.

**Vue** · `import { EcoTaskRows } from "vue-ecosphere";`

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
