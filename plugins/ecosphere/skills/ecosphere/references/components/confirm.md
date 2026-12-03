# Confirm

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/confirm · Components: `EcoConfirmHost`

Ask a yes-or-no question from anywhere and await the answer: a dialog with no body that names the consequence, and runs the work with the commit button loading.

## Examples

### Ask, then act

The promise resolves true for the commit and false for every way out. Replaces Modal.confirm and a-popconfirm.

Vue:

```vue
<!-- once, near the app root -->
<EcoConfirmHost />

<script setup lang="ts">
import { useConfirm } from "vue-ecosphere";
const confirm = useConfirm();

async function archive() {
  const ok = await confirm({
    title: "Archive 12 requests?",
    text: "They leave the open list and stop sending reminders. You can restore them from Archived.",
    confirmLabel: "Archive requests",
  });
  if (ok) await api.archive(ids);
}
</script>
```

React:

```tsx
// once, near the app root
<EcoConfirmHost />

// anywhere: a component, an event handler, a plain module
import { useConfirm } from "react-ecosphere";
const confirm = useConfirm();

async function archive() {
  const ok = await confirm({
    title: "Archive 12 requests?",
    text: "They leave the open list and stop sending reminders. You can restore them from Archived.",
    confirmLabel: "Archive requests",
  });
  if (ok) await api.archive(ids);
}
```

### Destructive, with the work inside

Pass onConfirm and the commit shows its spinner while it runs; the dialog closes when it succeeds.

```ts
const ok = await confirm({
  title: "Delete this report?",
  text: "It disappears for everyone it was shared with. This cannot be undone.",
  confirmLabel: "Delete report",
  cancelLabel: "Keep it",
  danger: true,
  onConfirm: () => api.deleteReport(id), // commit shows loading; the dialog cannot be dismissed
});
if (ok) toast.success("Report deleted");
```

### When it fails

Throw from onConfirm to keep the dialog open. Say what went wrong yourself, with a toast; the user retries or cancels. This demo fails once, then succeeds.

```ts
const ok = await confirm({
  title: "Revoke Grace Kim’s access?",
  text: "She is signed out everywhere and loses access to 4 workspaces at once.",
  confirmLabel: "Revoke access",
  danger: true,
  onConfirm: async () => {
    try {
      await api.revoke(userId);
    } catch (e) {
      toast.danger("Access was not revoked", { description: "The directory did not answer. Nothing changed — try again." });
      throw e; // keeps the dialog open: the user can retry or cancel
    }
  },
});
```

## EcoConfirmHost

ConfirmHost — shows what `useConfirm()` asks, one question at a time, as an `EcoDialog` with no body: the title asks, the subtitle says what happens (for a deletion, what is lost), and the commit button names the consequence. Mount it once near the root of the app, beside `EcoToaster`. Use it for yes-or-no decisions only; a decision that needs input is an `EcoDialog` of its own. It is an `alertdialog`, described by its text, so the consequence is read out as it opens.

**Vue** · `import { EcoConfirmHost } from "vue-ecosphere";`

**React** · `import { EcoConfirmHost } from "react-ecosphere";`

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
