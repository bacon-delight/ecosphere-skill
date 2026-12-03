# Compose modal

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/compose-modal · Components: `EcoComposeModal`

The centred new-message window for long-form composition: To with Cc and Bcc, Subject, the message, formatting, and Send.

## Examples

### Compose

Fill in To and a message to enable Send. The font button shows the formatting bar; the chevron schedules.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { useToast } from "vue-ecosphere";

const open = ref(false);
const to = ref("");
const subject = ref("");
const body = ref("");
const when = ref<string | undefined>();
const toast = useToast();
function send() {
	open.value = false;
	toast.success("Message sent", { description: `To ${to.value}.` });
	to.value = subject.value = body.value = "";
	when.value = undefined;
}
</script>

<template>
<EcoButton variant="primary" icon="edit-line" @click="open = true">New message</EcoButton>

<EcoComposeModal
  v-model:open="open" v-model:to="to" v-model:subject="subject" v-model:body="body"
  :when="when" @send="send" @schedule="when = 'Tomorrow, 09:00'" @format="(k) => …" @discard="…"
/>
</template>
```

React:

```tsx
const [open, setOpen] = useState(false);
const [to, setTo] = useState("");
const [subject, setSubject] = useState("");
const [body, setBody] = useState("");

<EcoButton variant="primary" icon="edit-line" onClick={() => setOpen(true)}>New message</EcoButton>

<EcoComposeModal
  open={open} onOpenChange={setOpen} to={to} onToChange={setTo}
  subject={subject} onSubjectChange={setSubject} body={body} onBodyChange={setBody}
  when={when} onSend={send} onSchedule={() => setWhen("Tomorrow, 09:00")} onFormat={(k) => …} onDiscard={…}
/>
```

### With a record rail

Context about the recipient beside the draft.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
</script>

<template>
<EcoComposeModal v-model:open="open" to="grace.kim@example.com">
  <template #rail>
    <dl class="kv">…</dl>
  </template>
</EcoComposeModal>
</template>
```

React:

```tsx
<EcoComposeModal open={open} onOpenChange={setOpen} defaultTo="grace.kim@example.com"
  rail={
    <dl className="kv">…</dl>
  }
/>
```

## EcoComposeModal

ComposeModal — the centred new-message window for long-form composition: To (with Cc and Bcc on demand), Subject, the message, a formatting bar, and a footer with Send (and an optional schedule split), attach and discard. Put record context in the `rail` slot. Use Dialog for short decisions and Drawer for a record read beside the list. While the message goes out, set `sendLoading`: Send shows its spinner and the window stays open (×, Discard and Escape do nothing) until you close it or clear the flag.

**Vue** · `import { EcoComposeModal } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`), `v-model:to` (`string`), `v-model:cc` (`string`), `v-model:bcc` (`string`), `v-model:subject` (`string`), `v-model:body` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"New message"` | cmodal__t. |
| `toPlaceholder` | `string` | `"Search your directory, or type an address"` |  |
| `subjectPlaceholder` | `string` | `"What is this about?"` |  |
| `bodyPlaceholder` | `string` | `"Write your message"` |  |
| `sendLabel` | `string` | `"Send"` | Primary action. Disabled until To and a subject or message are filled (or sendEnabled). |
| `schedulable` | `boolean` | `true` | Show the schedule-send chevron beside Send (emits `schedule`). |
| `when` | `string` | — | Scheduled time shown in the footer (`cwhen`), e.g. "Tomorrow, 09:00". |
| `sendEnabled` | `boolean` | `false` | Allow sending even when To or the message is empty. |
| `sendLoading` | `boolean` | `false` | The send is running: Send shows a spinner (`aria-busy`, clicks ignored), the schedule chevron is held, and ×, Discard and Escape do nothing. Close the window yourself when it succeeds; clear the flag on failure so the draft stays and the user can retry. |
| `dismissible` | `boolean` | `false` | Close on a scrim click (default false: a draft is not thrown away by a stray click). |
| `open` | `boolean` | `false` |  |
| `to` | `string` | `""` |  |
| `cc` | `string` | `""` |  |
| `bcc` | `string` | `""` |  |
| `subject` | `string` | `""` |  |
| `body` | `string` | `""` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `close` | — |  |
| `update:to` | `value: string` |  |
| `update:cc` | `value: string` |  |
| `update:bcc` | `value: string` |  |
| `update:subject` | `value: string` |  |
| `update:body` | `value: string` |  |
| `send` | `message: { to: string; cc: string; bcc: string; subject: string; body: string; }` |  |
| `schedule` | — |  |
| `attach` | — |  |
| `discard` | — |  |
| `format` | `kind: EcoComposeFormat` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `to` | — |  |
| `rail` | — |  |

**React** · `import { EcoComposeModal } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"New message"` | cmodal__t. |
| `toPlaceholder` | `string` | `"Search your directory, or type an address"` |  |
| `subjectPlaceholder` | `string` | `"What is this about?"` |  |
| `bodyPlaceholder` | `string` | `"Write your message"` |  |
| `sendLabel` | `string` | `"Send"` | Primary action. Disabled until To and a subject or message are filled (or sendEnabled). |
| `schedulable` | `boolean` | `true` | Show the schedule-send chevron beside Send (calls `onSchedule`). |
| `when` | `string` | — | Scheduled time shown in the footer (`cwhen`), e.g. "Tomorrow, 09:00". |
| `sendEnabled` | `boolean` | `false` | Allow sending even when To or the message is empty. |
| `sendLoading` | `boolean` | `false` | The send is running: Send shows a spinner (`aria-busy`, clicks ignored), the schedule chevron is held, and ×, Discard and Escape do nothing. Close the window yourself when it succeeds; clear the flag on failure so the draft stays and the user can retry. |
| `dismissible` | `boolean` | `false` | Close on a scrim click (default false: a draft is not thrown away by a stray click). |
| `open` | `boolean` | `false` | Whether the window is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Shows cmodal and cscrim (teleported to body). Escape and × close it; focus is trapped and returns. |
| `onOpenChange` | `(open: boolean) => void` | — | Shows cmodal and cscrim (teleported to body). Escape and × close it; focus is trapped and returns. |
| `to` | `string` | `""` | The To field (controlled; v-model:to). |
| `defaultTo` | `string` | — | Initial value when uncontrolled. The fields. Cc and Bcc rows appear when their toggle is pressed. |
| `onToChange` | `(to: string) => void` | — | The fields. Cc and Bcc rows appear when their toggle is pressed. |
| `cc` | `string` | `""` | The Cc field (controlled; v-model:cc). |
| `defaultCc` | `string` | — | Initial value when uncontrolled. The fields. Cc and Bcc rows appear when their toggle is pressed. |
| `onCcChange` | `(cc: string) => void` | — |  |
| `bcc` | `string` | `""` | The Bcc field (controlled; v-model:bcc). |
| `defaultBcc` | `string` | — | Initial value when uncontrolled. The fields. Cc and Bcc rows appear when their toggle is pressed. |
| `onBccChange` | `(bcc: string) => void` | — |  |
| `subject` | `string` | `""` | The Subject field (controlled; v-model:subject). |
| `defaultSubject` | `string` | — | Initial value when uncontrolled. The fields. Cc and Bcc rows appear when their toggle is pressed. |
| `onSubjectChange` | `(subject: string) => void` | — |  |
| `body` | `string` | `""` | The message (controlled; v-model:body). |
| `defaultBody` | `string` | — | Initial value when uncontrolled. The fields. Cc and Bcc rows appear when their toggle is pressed. |
| `onBodyChange` | `(body: string) => void` | — |  |
| `onSend` | `(message: EcoComposeMessage) => void` | — | Send was pressed with a sendable draft. |
| `onSchedule` | `() => void` | — | The schedule chevron was pressed. |
| `onAttach` | `() => void` | — | The attach button was pressed. |
| `onDiscard` | `() => void` | — | Discard was pressed (the window then closes). |
| `onFormat` | `(kind: EcoComposeFormat) => void` | — | A formatting-bar button was pressed. |
| `onClose` | `() => void` | — | Closed by any route. |
| `toField` | `ReactNode` | — | Replaces the To input, e.g. with a recipient picker (the `#to` slot). |
| `rail` | `ReactNode` | — | Record context in the `crail` side panel (the `#rail` slot; adds `has-rail`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
