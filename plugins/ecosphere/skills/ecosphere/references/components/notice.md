# Notice

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/notice · Components: `EcoNotice`

An inline notice with an icon, a body and one action, in four tones.

## Examples

### Notice

The icon sits with the first line; the action centres itself. Vertical spacing is the parent's job.

Vue:

```vue
<EcoNotice
  title="You have used all 20 requests on your plan today."
  text="Your limit resets at 9:00 AM. Everything already submitted is unaffected, and nothing unsaved is lost."
  action="See plans"
  @action="openPlans"
/>
```

React:

```tsx
<EcoNotice
  title="You have used all 20 requests on your plan today."
  text="Your limit resets at 9:00 AM. Everything already submitted is unaffected, and nothing unsaved is lost."
  action="See plans"
  onAction={openPlans}
/>
```

### Tones

info for neutral news, success for something done, warning (the default) for a limit, danger for something that failed or cannot be undone. The words carry the meaning as well as the colour.

```vue
<EcoNotice tone="info" title="Term 2 starts on 6 January." text="Timetables publish to students a week before." />
<EcoNotice tone="success" title="Fees are reconciled." text="All 412 payments for October match the bank statement." />
<EcoNotice tone="warning" title="3 classes have no teacher." text="Students in them see an empty timetable slot." action="Assign" />
<EcoNotice tone="danger" title="The import failed." text="Row 18 has no admission number. Nothing was saved." action="Download report" />
```

### Dismissible

The × only emits dismiss: remove the notice with v-if, and remember the choice if it should stay gone.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const showImport = ref(true);
</script>

<template>
<EcoNotice
  v-if="showImport"
  tone="success"
  title="Imported 120 students."
  text="They can sign in once their guardians accept the invite."
  dismissible
  @dismiss="showImport = false"
/>
</template>
```

React:

```tsx
const [showImport, setShowImport] = useState(true);

{showImport && (
  <EcoNotice
    tone="success"
    title="Imported 120 students."
    text="They can sign in once their guardians accept the invite."
    dismissible
    onDismiss={() => setShowImport(false)}
  />
)}
```

## EcoNotice

Notice — an inline plan or limit notice: an icon, a bold fact then what it means, and at most one action link. The row aligns to the top so the icon sits with the first line; the action centres itself. Vertical spacing is the parent's job (no outer margin). `tone` colours the stripe, icon and action: `warning` (the default) for limits, `info` for neutral news, `success` for something done, `danger` for something that failed or cannot be undone. Let the words carry the meaning too; never rely on the colour alone. `dismissible` adds a × that only emits `dismiss`: the parent removes the notice (`v-if`) and remembers that it did.

**Vue** · `import { EcoNotice } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | The fact, set in bold ("You have used all 20 requests on your plan today."). |
| `text` | `string` | — | What it means; the default slot overrides it. |
| `tone` | `EcoNoticeTone` | `"warning"` | Status colour of the stripe, icon and action link. `warning` is the original look. |
| `icon` | `string` | — | Leading icon; defaults to the tone's (`information-line`, `checkbox-circle-line`, `close-circle-line`). |
| `action` | `string` | — | Action link label (emits `action`); or use the `action` slot. |
| `dismissible` | `boolean` | `false` | Adds a small × button that emits `dismiss`; the parent removes the notice. |
| `dismissLabel` | `string` | `"Dismiss"` | Accessible name of the × button. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `action` | — | One action link (notice__a); emits action. Or use the #action slot. |
| `dismiss` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `action` | — |  |

**React** · `import { EcoNotice } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | The fact, set in bold ("You have used all 20 requests on your plan today."). |
| `text` | `string` | — | What it means; `children` override it. |
| `tone` | `EcoNoticeTone` | `"warning"` | Status colour of the stripe, icon and action link. `warning` is the original look. |
| `icon` | `IconName` | — | Leading icon; defaults to the tone's (`information-line`, `checkbox-circle-line`, `close-circle-line`). |
| `action` | `ReactNode` | — | The action: a label renders the action link (calls `onAction`); any other node replaces the link (the `#action` slot). |
| `dismissible` | `boolean` | `false` | Adds a small × button that calls `onDismiss`; the parent removes the notice. |
| `dismissLabel` | `string` | `"Dismiss"` | Accessible name of the × button. |
| `onAction` | `() => void` | — | The action link was pressed. |
| `onDismiss` | `() => void` | — | The × was pressed. |
| `children` | `ReactNode` | — | Replaces `text` (the default slot). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
