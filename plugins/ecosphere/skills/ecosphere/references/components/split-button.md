# Split button

Group: Actions · Docs: https://ecosphere.dev/docs/actions/split-button · Components: `EcoSplitButton`

A primary action with a caret for its alternatives — Send, or Schedule send.

## Examples

### Send / Schedule send

From the composer: the main half sends now, the caret opens the schedule choices. Pair the caret with a menu and bind v-model:open to it.

Vue:

```vue
<EcoSplitButton
  v-model:open="scheduleOpen"
  icon="send-plane-line"
  label="Send"
  menu-label="Schedule send"
  @click="send"
  @menu="toggleScheduleMenu"
/>
```

React:

```tsx
const [scheduleOpen, setScheduleOpen] = useState(false);

<EcoSplitButton
  open={scheduleOpen}
  onOpenChange={setScheduleOpen}
  icon="send-plane-line"
  label="Send"
  menuLabel="Schedule send"
  onClick={send}
  onMenu={toggleScheduleMenu}
/>
```

## EcoSplitButton

SplitButton — a primary action with a caret that opens related choices ("Send" / "Schedule send"). The main half emits `click`; the caret emits `menu` and toggles `v-model:open`, which drives `aria-expanded` and rotates the chevron. Pair it with an `EcoMenu` for the choices.

**Vue** · `import { EcoSplitButton } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Main action label; the default slot overrides it. |
| `icon` | `string` | — | Leading RemixIcon on the main action. |
| `menuLabel` (required) | `string` | — | Accessible name (and tooltip) of the caret, e.g. "Schedule send". |
| `menuId` | `string` | — | `id` of the menu the caret controls (`aria-controls`). |
| `disabled` | `boolean` | `false` | Disables both halves. |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `click` | `event: MouseEvent` |  |
| `menu` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoSplitButton } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Main action label; `children` override it. |
| `icon` | `IconName` | — | Leading RemixIcon on the main action. |
| `menuLabel` (required) | `string` | — | Accessible name (and tooltip) of the caret, e.g. "Schedule send". |
| `menuId` | `string` | — | `id` of the menu the caret controls (`aria-controls`). |
| `disabled` | `boolean` | `false` | Disables both halves. |
| `open` | `boolean` | `false` | Whether the menu is open (controlled; v-model:open). Drives `aria-expanded` and the chevron. |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Drives aria-expanded and rotates the chevron. Toggled by the caret. |
| `onOpenChange` | `(open: boolean) => void` | — | Drives aria-expanded and rotates the chevron. Toggled by the caret. |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The main action was pressed. |
| `onMenu` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The caret was pressed; open your menu. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
