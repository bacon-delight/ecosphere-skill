# Composer

Group: Forms · Docs: https://ecosphere.dev/docs/forms/composer · Components: `EcoComposer`

Reply composer with attach and split send.

## Examples

### Composer

Write something and press Send (or Ctrl/⌘+Enter). The chevron schedules it.

```vue
<script setup lang="ts">
import { ref } from "vue";

const reply = ref("");
const sent = ref<string[]>([]);
const when = ref<string | undefined>();
</script>

<template>
<EcoComposer v-model="reply" :when="when"
  @send="(text) => sent.push(text)"
  @attach="openFilePicker"
  @schedule="when = 'Sends tomorrow at 09:00'" />
</template>
```

## EcoComposer

Composer — the reply box: a `comp__in` textarea over a toolbar with attach and a split send. Send stays disabled until there is something to send; Ctrl/⌘+Enter sends. The chevron beside Send asks to schedule it (`schedule`), and `when` shows the scheduled time in `cwhen`.

**Vue** · `import { EcoComposer } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `"Write your reply"` |  |
| `label` | `string` | `"Your reply"` | Accessible name of the textarea. |
| `sendLabel` | `string` | `"Send"` |  |
| `attachLabel` | `string` | `"Attach a file"` |  |
| `scheduleLabel` | `string` | `"Schedule send"` |  |
| `attachable` | `boolean` | `true` | Show the attach button. |
| `schedulable` | `boolean` | `true` | Show the schedule chevron (`split-btn__c`). |
| `scheduleOpen` | `boolean` | `false` | The schedule menu is open (`aria-expanded`). |
| `when` | `string` | — | Scheduled send time, e.g. "Sends tomorrow at 09:00". |
| `disabled` | `boolean` | `false` | Disable the whole composer. |
| `clearOnSend` | `boolean` | `true` | Empty the box after `send`. |
| `modelValue` | `string` | `""` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string` |  |
| `send` | `text: string` |  |
| `schedule` | — |  |
| `attach` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `top` | — |  |
| `tools` | — |  |
| `schedule` | — |  |

**Exposed**

| Name | Type |
| --- | --- |
| `focus` | `() => void \| undefined` |
