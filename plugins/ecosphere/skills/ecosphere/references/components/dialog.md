# Dialog

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/dialog · Components: `EcoDialog`

The centred modal: a title with one line of what it is for, a scrolling body, and a footer whose last button commits.

## Examples

### Picker

Open it, filter the list, pick one. Tab stays inside; Escape closes.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const picked = ref<string | null>(null);
</script>

<template>
<EcoButton variant="primary" icon="add-line" @click="open = true">Add a destination</EcoButton>

<EcoDialog v-model:open="open" title="Add a destination"
  subtitle="Pick one of the destinations already configured, or register a new one."
  note="* Required" confirm-label="Add destination" :confirm-disabled="!picked" @confirm="add">
  <div class="dlg__find">
    <i class="ri-search-line" aria-hidden="true"></i>
    <input class="input" type="text" placeholder="Filter destinations…" aria-label="Filter destinations" />
  </div>
  <button class="dlg__opt" type="button">
    <span class="avatar avatar--sm" aria-hidden="true">PC</span>
    <span class="dlg__opt-b"><span class="dlg__opt-n">Primary cluster</span><span class="dlg__opt-h">eu-west-1 · 4 nodes</span></span>
  </button>
  …
</EcoDialog>
</template>
```

React:

```tsx
const [open, setOpen] = useState(false);
const [picked, setPicked] = useState<string | null>(null);

<EcoButton variant="primary" icon="add-line" onClick={() => setOpen(true)}>Add a destination</EcoButton>

<EcoDialog open={open} onOpenChange={setOpen} title="Add a destination"
  subtitle="Pick one of the destinations already configured, or register a new one."
  note="* Required" confirmLabel="Add destination" confirmDisabled={!picked} onConfirm={add}>
  <div className="dlg__find">
    <i className="ri-search-line" aria-hidden="true"></i>
    <input className="input" type="text" placeholder="Filter destinations…" aria-label="Filter destinations" />
  </div>
  <button className="dlg__opt" type="button">
    <span className="avatar avatar--sm" aria-hidden="true">PC</span>
    <span className="dlg__opt-b"><span className="dlg__opt-n">Primary cluster</span><span className="dlg__opt-h">eu-west-1 · 4 nodes</span></span>
  </button>
  …
</EcoDialog>
```

### Destructive

No body: a confirmation only has to say what is lost and name the action.

Vue:

```vue
<EcoDialog v-model:open="open" danger title="Delete “Cold storage”?"
  subtitle="Everything routed here stops on save. Ninety days of retained objects are deleted with it, and this cannot be undone."
  confirm-label="Delete destination" @confirm="remove" />
```

React:

```tsx
<EcoDialog open={open} onOpenChange={setOpen} danger title="Delete “Cold storage”?"
  subtitle="Everything routed here stops on save. Ninety days of retained objects are deleted with it, and this cannot be undone."
  confirmLabel="Delete destination" onConfirm={remove} />
```

### Loading

confirm-loading while the commit runs: the button shows its spinner and the dialog holds until you close it. For a plain yes-or-no question, useConfirm does this for you.

Vue:

```vue
<EcoDialog v-model:open="open" title="Rotate the API key?"
  subtitle="Services using the current key keep working for 24 hours, then need the new one."
  confirm-label="Rotate key" :confirm-loading="rotating" @confirm="rotate" />

<script setup lang="ts">
const rotating = ref(false);
async function rotate() {
  rotating.value = true;
  try {
    await api.rotateKey();
    open.value = false;
  } finally {
    rotating.value = false;
  }
}
</script>
```

React:

```tsx
const [open, setOpen] = useState(false);
const [rotating, setRotating] = useState(false);

async function rotate() {
  setRotating(true);
  try {
    await api.rotateKey();
    setOpen(false);
  } finally {
    setRotating(false);
  }
}

<EcoDialog open={open} onOpenChange={setOpen} title="Rotate the API key?"
  subtitle="Services using the current key keep working for 24 hours, then need the new one."
  confirmLabel="Rotate key" confirmLoading={rotating} onConfirm={rotate} />
```

### Must be answered

closable false: no ×, and Escape and the scrim do nothing. Keep it for a step the app cannot continue without, and give the footer the one way on.

Vue:

```vue
<EcoDialog v-model:open="open" :closable="false" title="Before you continue"
  subtitle="We keep a record of your choice. You can change the optional ones later in Privacy settings.">
  <EcoCheckbox v-model="agreed">I have read and agree to the Terms of service</EcoCheckbox>
  <template #footer>
    <EcoButton variant="primary" size="sm" :disabled="!agreed" @click="accept">Continue</EcoButton>
  </template>
</EcoDialog>
```

React:

```tsx
const [agreed, setAgreed] = useState(false);

<EcoDialog open={open} onOpenChange={setOpen} closable={false} title="Before you continue"
  subtitle="We keep a record of your choice. You can change the optional ones later in Privacy settings."
  footer={<EcoButton variant="primary" size="sm" disabled={!agreed} onClick={accept}>Continue</EcoButton>}>
  <EcoCheckbox checked={agreed} onChange={setAgreed}>I have read and agree to the Terms of service</EcoCheckbox>
</EcoDialog>
```

### Wide, with a list of sub-records

dlg--wide for a two-column form; dlgrow for the sub-records.

Vue:

```vue
<EcoDialog v-model:open="open" wide title="New class"
  subtitle="A class is a grade level. Its sections are created with it, and each one gets a register the moment it has a teacher and a room.">
  <div class="fgrid">…</div>
  <div class="dlgrow">…</div>
  <template #footer="{ cancel }">
    <p class="dlg__note">Registers open once a section has both a teacher and a room.</p>
    <span class="sp"></span>
    <EcoButton variant="tertiary" size="sm" @click="cancel">Cancel</EcoButton>
    <EcoButton variant="primary" size="sm" @click="create">Create class</EcoButton>
  </template>
</EcoDialog>
```

React:

```tsx
<EcoDialog open={open} onOpenChange={setOpen} wide title="New class"
  subtitle="A class is a grade level. Its sections are created with it, and each one gets a register the moment it has a teacher and a room."
  renderFooter={({ cancel }) => (
    <>
      <p className="dlg__note">Registers open once a section has both a teacher and a room.</p>
      <span className="sp"></span>
      <EcoButton variant="tertiary" size="sm" onClick={cancel}>Cancel</EcoButton>
      <EcoButton variant="primary" size="sm" onClick={create}>Create class</EcoButton>
    </>
  )}>
  <div className="fgrid">…</div>
  <div className="dlgrow">…</div>
</EcoDialog>
```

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

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The centred modal: a title with one line of what it is for, a scrolling body, and a footer whose last button commits.

The panel is `--r-xl` on `--el-modal` over a blurred `dlgscrim`, capped at 560px and at the viewport height minus 72px, so a long body scrolls inside the dialog rather than growing it off-screen. Add `is-open` — or `[data-open]` — to both the scrim and the panel to show them.

Say what will happen in the committing button — "Add destination", "Create class", "Delete destination" — never "OK". A destructive dialog puts `btn--danger` in that position and nothing else filled, and its `dlg__s` says what is lost and that it cannot be undone. `dlg__f--end` drops the left-hand note when there is nothing to qualify.

Three things arrived with the Campus import. `dlg--wide` widens the panel to 720px for a form that needs two columns. The footer sits on `--surface-sunken` with the panel's bottom radius, so the actions read as a band rather than as more form, and `sp` is the spacer that pushes the confirming action to the end. `dlgrow` is the hairline-separated row for a list of sub-records inside the body — the sections being created with a class, the rooms in a block — with `dlgrow__n` for the name and `dlgrow__h` for its one line of state.

The import's element names are aliased, so its markup drops in unchanged: `dscrim` for `dlgscrim`, `dlg__b` for `dlg__body`, `dlg__note` for `dlg__n`, and `[data-open]` wherever `is-open` appears.

Use `ComposeModal` for long-form composition and `Drawer` for a record you read beside the list rather than instead of it.
