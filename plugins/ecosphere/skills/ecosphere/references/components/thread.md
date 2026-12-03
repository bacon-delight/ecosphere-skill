# Thread

Group: Layout · Docs: https://ecosphere.dev/docs/layout/thread · Components: `EcoThread`

A chat-style conversation: the other party on the left in the sunken surface, you on the right in the accent.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/thread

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
