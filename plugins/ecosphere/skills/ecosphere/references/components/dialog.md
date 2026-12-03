# Dialog

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/dialog · Components: `EcoDialog`

The centred modal: a title with one line of what it is for, a scrolling body, and a footer whose last button commits.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/feedback/dialog

## EcoDialog

Dialog — the centred modal: a title with one line of what it is for, a scrolling body, and a footer whose last button commits. Name the consequence on the commit button ("Add destination", "Delete destination"), never "OK". A destructive dialog puts `btn--danger` in that position and its subtitle says what is lost. While the commit runs, set `confirmLoading`: the commit button shows its spinner and the dialog stays put (Cancel, ×, Escape and the scrim do nothing) until you close it or clear the flag. A dialog that must be answered (a consent gate, a required step) sets `closable` to false: no ×, and Escape and the scrim do nothing, so only the footer's own buttons close it.

**Vue** · `import { EcoDialog } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | dlg__t; labels the dialog (#title slot). |
| `subtitle` | `string` | — | One line of what the dialog is for (`dlg__s`). For a destructive dialog: what is lost. |
| `danger` | `boolean` | `false` | The commit button becomes `btn--danger`. |
| `wide` | `boolean` | `false` | 720px panel for a two-column form (`dlg--wide`). |
| `confirmLabel` | `string` | — | Commit button label. Omit to render no default footer buttons. |
| `cancelLabel` | `string` | `"Cancel"` | Tertiary button before the commit. |
| `confirmDisabled` | `boolean` | `false` | Disable the commit until the dialog is complete. |
| `confirmLoading` | `boolean` | `false` | The commit is running: the commit button shows `loading` (spinner, `aria-busy`, clicks ignored), Cancel and × are disabled, and Escape and the scrim do nothing. Set `open` to false yourself when it succeeds; clear the flag on failure so the user can retry or cancel. |
| `note` | `string` | — | Left-hand footer note (`dlg__n`), e.g. "* Required". Without it the footer uses `dlg__f--end`. |
| `dismissible` | `boolean` | `true` | Close on a scrim click (default true). |
| `closable` | `boolean` | `true` | Offer the implicit ways out: the × button, Escape and the scrim (default true). Set false for a dialog that must be answered; only the footer's buttons (Cancel, `close` from `#footer`) close it. |
| `alert` | `boolean` | `false` | The dialog interrupts to ask for a decision, like a confirmation (`role="alertdialog"`). Screen readers then read the subtitle with the title as soon as it opens. |
| `closeLabel` | `string` | `"Close"` |  |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `close` | — |  |
| `confirm` | — |  |
| `cancel` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `title` | — |  |
| `subtitle` | — |  |
| `default` | — |  |
| `note` | — |  |
| `footer` | `{ close: () => void; cancel: () => void; }` |  |

**React** · `import { EcoDialog } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` | — | The title (`dlg__t`); it labels the dialog. Text, or a node. |
| `subtitle` | `ReactNode` | — | One line of what the dialog is for (`dlg__s`). For a destructive dialog: what is lost. |
| `danger` | `boolean` | `false` | The commit button becomes `btn--danger`. |
| `alert` | `boolean` | `false` | The dialog interrupts to ask for a decision, like a confirmation (`role="alertdialog"`). Screen readers then read the subtitle with the title as soon as it opens. |
| `wide` | `boolean` | `false` | 720px panel for a two-column form (`dlg--wide`). |
| `confirmLabel` | `string` | — | Commit button label. Omit to render no default footer buttons. |
| `cancelLabel` | `string` | `"Cancel"` | Tertiary button before the commit. |
| `confirmDisabled` | `boolean` | `false` | Disable the commit until the dialog is complete. |
| `confirmLoading` | `boolean` | `false` | The commit is running: the commit button shows `loading` (spinner, `aria-busy`, clicks ignored), Cancel and × are disabled, and Escape and the scrim do nothing. Set `open` to false yourself when it succeeds; clear the flag on failure so the user can retry or cancel. |
| `note` | `ReactNode` | — | Left-hand footer note (`dlg__n`), e.g. "* Required". Without it the footer uses `dlg__f--end`. |
| `dismissible` | `boolean` | `true` | Close on a scrim click (default true). |
| `closable` | `boolean` | `true` | Offer the implicit ways out: the × button, Escape and the scrim (default true). Set false for a dialog that must be answered; only the footer's buttons (Cancel, `close` from `renderFooter`) close it. |
| `closeLabel` | `string` | `"Close"` |  |
| `open` | `boolean` | `false` | Whether the dialog is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial open state when uncontrolled. |
| `onOpenChange` | `(open: boolean) => void` | — | The open state changed (Escape, ×, the scrim, Cancel). |
| `onConfirm` | `() => void` | — | The commit button was pressed. |
| `onCancel` | `() => void` | — | Cancel was pressed. |
| `onClose` | `() => void` | — | Closed by any route. |
| `children` | `ReactNode` | — | The body (`dlg__body`). |
| `renderFooter` | `(scope: EcoDialogFooterScope) => ReactNode` | — | Replaces the footer's buttons (the `#footer` slot). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
