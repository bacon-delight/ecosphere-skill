# Thread

Group: Layout · Docs: https://ecosphere.dev/docs/layout/thread · Components: `EcoThread`

A chat-style conversation: the other party on the left in the sunken surface, you on the right in the accent.

## Examples

### Conversation

The side does the work, so nobody has to read a label to know who spoke. Type a message and press Enter.

Vue:

```vue
<script setup lang="ts">
import type { ThreadItem } from "vue-ecosphere";
import { ref } from "vue";

const messages = ref<ThreadItem[]>([
	{ day: "Today" },
	{ text: "Hey — did you get a chance to look at the warehouse credentials?", time: "9:41 AM" },
	{ text: "Yes. They're 14 months old and auto-renewal was never switched on for that host.", mine: true, initials: "AJ", time: "9:44 AM" },
	{ text: "Can we rotate them in the next maintenance window? Nothing downstream should notice, but I'd rather not do it unwatched.", mine: true, initials: "AJ", time: "9:44 AM" },
	{ text: "Thursday after 4 works on my end, or most mornings before 9.", time: "10:02 AM" },
	{ text: "One thing — the warehouse still reads through the old connection pool. We should drain that first.", time: "10:03 AM" },
	{ text: "Thursday it is. I'll drain the pool first so nothing downstream notices.", mine: true, initials: "AJ", time: "10:10 AM" },
]);
</script>

<template>
<EcoThread
  name="Kiara Casmer"
  hint="Senior Product Designer · Northwind"
  my-initials="AJ"
  :messages="messages"
  height="640px"
  @send="(text) => messages.push({ text, mine: true, time: 'Now' })"
/>

// messages
[
  { day: "Today" },
  { text: "Hey — did you get a chance to look at the warehouse credentials?", time: "9:41 AM" },
  { text: "Yes. They're 14 months old and auto-renewal was never switched on for that host.", mine: true, time: "9:44 AM" },
  …
]
</template>
```

React:

```tsx
<EcoThread
  name="Kiara Casmer"
  hint="Senior Product Designer · Northwind"
  myInitials="AJ"
  messages={messages}
  height="640px"
  onSend={(text) => setMessages((m) => [...m, { text, mine: true, time: "Now" }])}
/>

// messages
[
  { day: "Today" },
  { text: "Hey — did you get a chance to look at the warehouse credentials?", time: "9:41 AM" },
  { text: "Yes. They're 14 months old and auto-renewal was never switched on for that host.", mine: true, time: "9:44 AM" },
  …
]
```

### Status bar, stacked and tinted

Stacked puts every message in one column with a name label; tint makes your bubbles quieter beside long replies.

Vue:

```vue
<script setup lang="ts">
import type { ThreadItem } from "vue-ecosphere";
import { ref } from "vue";

const messages = ref<ThreadItem[]>([
	{ day: "Today" },
	{ text: "Hey — did you get a chance to look at the warehouse credentials?", time: "9:41 AM" },
	{ text: "Yes. They're 14 months old and auto-renewal was never switched on for that host.", mine: true, initials: "AJ", time: "9:44 AM" },
	{ text: "Can we rotate them in the next maintenance window? Nothing downstream should notice, but I'd rather not do it unwatched.", mine: true, initials: "AJ", time: "9:44 AM" },
	{ text: "Thursday after 4 works on my end, or most mornings before 9.", time: "10:02 AM" },
	{ text: "One thing — the warehouse still reads through the old connection pool. We should drain that first.", time: "10:03 AM" },
	{ text: "Thursday it is. I'll drain the pool first so nothing downstream notices.", mine: true, initials: "AJ", time: "10:10 AM" },
]);
</script>

<template>
<EcoThread
  name="Kiara Casmer"
  hint="Senior Product Designer · Northwind"
  status="Replied"
  status-tone="success"
  last="Last reply 2:20 PM"
  stacked
  tint
  :messages="messages"
/>
</template>
```

React:

```tsx
<EcoThread
  name="Kiara Casmer"
  hint="Senior Product Designer · Northwind"
  status="Replied"
  statusTone="success"
  last="Last reply 2:20 PM"
  stacked
  tint
  messages={messages}
/>
```

## EcoThread

Thread — a chat-style conversation in the detail pane. The other party sits on the left in the sunken surface, you on the right in the accent: the side does the work, so nobody has to read a label to know who spoke. Consecutive messages from one side group into a burst with one timestamp and one avatar. The message box is attach, one growing textarea and a round send that is enabled only when there is text.
 It renders its own `.split.is-open` wrapper, which is what makes the detail pane visible.

**Vue** · `import { EcoThread } from "vue-ecosphere";`

**v-model:** `v-model:draft` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | The other party's name in the header. |
| `hint` | `string` | — | Their role and organisation (`th__h`). |
| `initials` | `string` | — | Their initials; derived from `name` when omitted. |
| `myInitials` | `string` | `"Me"` | Your initials on your bubbles. |
| `messages` | `ThreadItem[]` | `[]` | Messages and day dividers, oldest first. |
| `status` | `string` | — | Status badge in the bar under the header. |
| `statusTone` | `StatusTone` | `"neutral"` |  |
| `last` | `string` | — | Muted text at the end of the status bar ("Last reply 2h ago"). |
| `stacked` | `boolean` | `false` | Every message in one column with a name label (narrow panes). |
| `tint` | `boolean` | `false` | Your bubbles in the accent tint with dark ink instead of a solid fill. |
| `noAvatars` | `boolean` | — | Hide avatars. |
| `stamps` | `boolean` | — | A timestamp on every message, not just the last of a burst. |
| `placeholder` | `string` | `"Message <first name>"` | Composer placeholder; defaults to "Message <first name>". |
| `actions` | `boolean` | `true` | Show the record-details and close buttons in the header. |
| `height` | `string` | — | Height of the pane, e.g. "640px". Omit to size to the parent. |
| `draft` | `string` | `""` | The composer's draft (`v-model:draft`). |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `close` | — |  |
| `send` | `text: string` |  |
| `attach` | — |  |
| `update:draft` | `value: string` |  |
| `details` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `actions` | — |  |
| `status` | — |  |
| `default` | — |  |
| `composer` | — |  |

**React** · `import { EcoThread } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | The other party's name in the header. |
| `hint` | `string` | — | Their role and organisation (`th__h`). |
| `initials` | `string` | `from name / "Me"` | Their initials; derived from `name` when omitted. |
| `myInitials` | `string` | `"Me"` | Your initials on your bubbles. |
| `messages` | `ThreadItem[]` | `[]` | Messages and day dividers, oldest first. |
| `status` | `ReactNode` | — | Status badge in the bar under the header: a string is the badge's text (in `statusTone`); any other node replaces the badge. |
| `statusTone` | `StatusTone` | `"neutral"` | The status bar under the header (th__bar): a badge and muted last-activity text. #status slot overrides the badge. |
| `last` | `string` | — | Muted text at the end of the status bar ("Last reply 2h ago"). |
| `stacked` | `boolean` | `false` | Every message in one column with a name label (narrow panes). |
| `tint` | `boolean` | `false` | Your bubbles in the accent tint with dark ink instead of a solid fill. |
| `noAvatars` | `boolean` | `false` | Hide avatars. |
| `stamps` | `boolean` | `false` | A timestamp on every message, not just the last of a burst. |
| `placeholder` | `string` | `"Message <first name>"` | Composer placeholder; defaults to "Message <first name>". |
| `actions` | `ReactNode` | `true` | The header controls: `true` (default) shows the record-details and close buttons, `false` none, and a node replaces them. |
| `height` | `string` | — | Height of the pane, e.g. "640px". Omit to size to the parent. |
| `draft` | `string` | `""` | The composer's draft (controlled; v-model:draft). |
| `defaultDraft` | `string` | — | Initial value when uncontrolled. The composer's draft (`v-model:draft`). |
| `onDraftChange` | `(draft: string) => void` | — | The message box. Send is enabled only when it has text; Enter sends, Shift+Enter adds a line. |
| `onSend` | `(text: string) => void` | — | Send was pressed (or Enter typed) with a non-empty draft; the draft then clears. |
| `onAttach` | `() => void` | — | The attach button was pressed. |
| `onDetails` | `() => void` | — | The record-details button was pressed. |
| `onClose` | `() => void` | — | The close button was pressed. |
| `composer` | `ReactNode` | — | Replaces the message box (`chatbox`). |
| `children` | `ReactNode` | — | Replaces the rendered messages inside `chat`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
