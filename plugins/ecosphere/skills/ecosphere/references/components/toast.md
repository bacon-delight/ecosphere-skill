# Toast

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/toast · Components: `EcoToaster`, `EcoToast`

Bottom-left toasts: a title you can read in half a second, plus an optional line that says what it means, in four status types.

## Examples

### Push a toast

Each button pushes a toast to the bottom-left stack. Confirmations dismiss themselves; failures stay until dismissed.

```vue
<!-- once, near the app root -->
<EcoToaster />

<script setup lang="ts">
import { useToast } from "vue-ecosphere";
const toast = useToast();

toast.success("Destination added", {
  description: "Primary cluster is receiving traffic. The first batch lands within a minute.",
});
toast.danger("Rotation failed", {
  description: "The old connection pool still holds four sessions. Nothing changed — retry once they drain.",
  action: "View log", onAction: openLog, duration: 0,   // 0 = stays until dismissed
});
toast.accent("Rebuilding search index", { description: "About nine minutes…" });
</script>
```

### Types

The left rule and icon carry the status; the surface stays white.

```vue
<EcoToast tone="success" title="Destination added"
  description="Primary cluster is receiving traffic. The first batch lands within a minute." />
<EcoToast tone="warning" title="Certificate expires in 6 days"
  description="Auto-renewal is off for api.internal, so this one needs a manual rotation." action="Renew now" />
<EcoToast tone="danger" title="Rotation failed" description="…" action="View log" />
<EcoToast tone="info" title="Export queued" description="…" />
```

### Neutral, and title only

## EcoToaster

Toaster — the fixed bottom-left `toasts` stack that shows what `useToast()` pushes, newest at the bottom. Mount it once near the root of the app.

**Vue** · `import { EcoToaster } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `to` | `string` | `"body"` |  |

## EcoToast

Toast — a title you can read in half a second, plus an optional line that says what it means. The type carries the status through the left rule and a fixed icon; the surface stays white. Title is a fact ("Rotation failed"); the description says what did not happen and what to do. One action at most — a toast that needs two decisions needs to be a Dialog. Usually rendered by `EcoToaster` from `useToast()`; usable on its own too.

**Vue** · `import { EcoToast } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — |  |
| `description` | `string` | — |  |
| `tone` | `ToastTone` | `"accent"` | `accent` (no modifier) is the default rule for progress. |
| `icon` | `string` | — | Override the tone's fixed icon (normally leave it). |
| `action` | `string` | — | Action link label. |
| `dismissible` | `boolean` | `true` |  |
| `leaving` | `boolean` | `false` | Set while the toast plays its exit transition (drops `is-in`). |
| `dismissLabel` | `string` | `"Dismiss"` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `action` | — |  |
| `dismiss` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `action` | — |  |
