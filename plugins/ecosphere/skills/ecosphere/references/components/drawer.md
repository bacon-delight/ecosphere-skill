# Drawer

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/drawer · Components: `EcoDrawer`

A right-side panel for a queue or a record you read beside the list rather than instead of it.

## Examples

### Reminders due

Open the drawer, dismiss a few rows, close it with Escape.

Vue:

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

React:

```tsx
const [open, setOpen] = useState(false);

<EcoButton variant="primary" onClick={() => setOpen(true)}>Reminders due</EcoButton>

<EcoDrawer open={open} onOpenChange={setOpen} title="Reminders due" note="6 people">
  <article className="taskrow">
    <span className="avatar" aria-hidden="true">AW</span>
    <div className="taskrow__b">
      <div className="taskrow__top"><span className="taskrow__t">Adam Woods</span><span className="taskrow__s">api.internal expires in 6 days</span></div>
      <p className="taskrow__p">Auto-renewal is off for this domain, so it needs a manual rotation before the expiry date.</p>
      <p className="taskrow__meta">Last updated <b>Jul 24</b></p>
    </div>
    <div className="taskrow__act">
      <EcoButton variant="primary" size="sm">Review now</EcoButton>
      …
    </div>
  </article>
</EcoDrawer>
```

### Width

A form has a natural width: set width (px or a CSS length) instead of leaving it at the default. Narrow the window below 1024px and the drawer spans the screen again.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const narrow = ref(false);
const guardian = ref("Hannah Cole");
const phone = ref("+44 20 7946 0958");
</script>

<template>
<EcoDrawer v-model:open="narrow" title="Edit guardian" :width="520">
  <div style="padding: 8px 10px">
    <EcoTextField v-model="guardian" label="Name" first />
    <EcoTextField v-model="phone" label="Phone" type="tel" />
  </div>
</EcoDrawer>
</template>
```

React:

```tsx
<EcoDrawer open={narrow} onOpenChange={setNarrow} title="Edit guardian" width={520}>
  <div style={{ padding: "8px 10px" }}>
    <EcoTextField value={guardian} onChange={setGuardian} label="Name" first />
    <EcoTextField value={phone} onChange={setPhone} label="Phone" type="tel" />
  </div>
</EcoDrawer>
```

## EcoDrawer

Drawer — a right-side panel for a record or a queue you read beside the list rather than instead of it ("Reminders due"). Modal: Escape and the scrim close it, focus stays inside while it is open and returns to the control that opened it. Leave `width` unset unless the content has a natural width (a short form is narrower, a record with a wide table wider); below 1024px the drawer spans the screen whatever `width` says.

**Vue** · `import { EcoDrawer } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | drawer__t; labels the dialog (#title slot). |
| `note` | `string` | — | Short figure beside the title (`note`), e.g. "6 people". |
| `dismissible` | `boolean` | `true` | Close on a scrim click (default true). |
| `closeLabel` | `string` | `"Close"` |  |
| `width` | `string \| number` | `min(64vw, 900px)` | Panel width: a number of px or any CSS length (`"40rem"`). Set through `--drawer-w`, so it never exceeds the viewport and screens below 1024px still get the full-width drawer. Default `min(64vw, 900px)`. |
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

**React** · `import { EcoDrawer } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` | — | The title (`drawer__t`); it labels the dialog. Text, or a node. |
| `note` | `ReactNode` | — | Short figure beside the title (`note`), e.g. "6 people". |
| `dismissible` | `boolean` | `true` | Close on a scrim click (default true). |
| `closeLabel` | `string` | `"Close"` |  |
| `width` | `number \| string` | `min(64vw, 900px)` | Panel width: a number of px or any CSS length (`"40rem"`). Set through `--drawer-w`, so it never exceeds the viewport and screens below 1024px still get the full-width drawer. Default `min(64vw, 900px)`. |
| `open` | `boolean` | `false` | Whether the drawer is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial open state when uncontrolled. |
| `onOpenChange` | `(open: boolean) => void` | — | The open state changed (Escape, ×, the scrim). |
| `onClose` | `() => void` | — | Closed by any route. |
| `actions` | `ReactNode` | — | Extra head controls before the × button (the `#actions` slot). |
| `children` | `ReactNode \| ((scope: EcoDrawerScope) => ReactNode)` | — | The body (`drawer__body`), or a function of `{ close }`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
