# Empty state

Group: Data display · Docs: https://ecosphere.dev/docs/data/empty-state · Components: `EcoEmptyState`

Icon, display headline, one line of help, one primary.

## Examples

### First run

Empty because nothing exists yet. Never “No data available”, which tells the user nothing they cannot already see.

Vue:

```vue
<EcoEmptyState
  icon="inbox-line"
  text="This list fills in as records arrive. You can also add the first one by hand."
  action-label="Add a record"
  action-icon="add-line"
  @action="addRecord"
>
  <template #title>Nothing here <em>yet</em>.</template>
</EcoEmptyState>
```

React:

```tsx
<EcoEmptyState
  icon="inbox-line"
  title={<>Nothing here <em>yet</em>.</>}
  text="This list fills in as records arrive. You can also add the first one by hand."
  actionLabel="Add a record"
  actionIcon="add-line"
  onAction={addRecord}
/>
```

### No results

Empty because a filter emptied it: different copy, and a different button.

Vue:

```vue
<EcoEmptyState
  icon="search-line"
  text="Three filters are active. Clearing the narrowest one usually brings results back."
  action-label="Clear filters"
  action-icon="refresh-line"
  @action="clearFilters"
>
  <template #title>No matches for <em>that filter</em>.</template>
</EcoEmptyState>
```

React:

```tsx
<EcoEmptyState
  icon="search-line"
  title={<>No matches for <em>that filter</em>.</>}
  text="Three filters are active. Clearing the narrowest one usually brings results back."
  actionLabel="Clear filters"
  actionIcon="refresh-line"
  onAction={clearFilters}
/>
```

## EcoEmptyState

EmptyState — icon, display headline, one line of help, one primary. Two jobs need different copy and a different button: a list empty because nothing exists yet, and a list a filter emptied. One `em` in the headline carries the accent (use the `title` slot for it). The help line says what will fill the space or what to change — never "No data available". Inside a card or section use one `body-sm` line instead; a full empty state there is out of proportion.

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
