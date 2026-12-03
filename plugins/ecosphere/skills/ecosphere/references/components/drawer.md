# Drawer

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/drawer · Components: `EcoDrawer`

A right-side panel for a queue or a record you read beside the list rather than instead of it.

## Examples

### Reminders due

Open the drawer, dismiss a few rows, close it with Escape.

```vue
<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
</script>

<template>
<EcoButton variant="primary" @click="open = true">Reminders due</EcoButton>

<EcoDrawer v-model:open="open" title="Reminders due" note="6 people">
  <article class="taskrow">
    <span class="avatar" aria-hidden="true">AW</span>
    <div class="taskrow__b">
      <div class="taskrow__top"><span class="taskrow__t">Adam Woods</span><span class="taskrow__s">api.internal expires in 6 days</span></div>
      <p class="taskrow__p">Auto-renewal is off for this domain, so it needs a manual rotation before the expiry date.</p>
      <p class="taskrow__meta">Last updated <b>Jul 24</b></p>
    </div>
    <div class="taskrow__act">
      <EcoButton variant="primary" size="sm">Review now</EcoButton>
      …
    </div>
  </article>
</EcoDrawer>
</template>
```

## EcoDrawer

Drawer — a right-side panel for a record or a queue you read beside the list rather than instead of it ("Reminders due"). Modal: Escape and the scrim close it, focus stays inside while it is open and returns to the control that opened it.

`import { EcoDrawer } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | drawer__t; labels the dialog (#title slot). |
| `note` | `string` | — | Short figure beside the title (`note`), e.g. "6 people". |
| `dismissible` | `boolean` | `true` | Close on a scrim click (default true). |
| `closeLabel` | `string` | `"Close"` |  |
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
