# Switch

Group: Forms · Docs: https://ecosphere.dev/docs/forms/switch · Components: `EcoSwitch`

An on/off setting that takes effect at once: a native checkbox with role=switch, so Space toggles it and it posts with a form.

## Examples

### States

Use a switch when flipping it applies the change; use a checkbox when the choice waits for Save. The label names what is on; no On/Off word beside it.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const assigned = ref(true);
const digest = ref(false);
</script>

<template>
<EcoSwitch v-model="assigned" label="Email me when a request is assigned" />
<EcoSwitch v-model="digest" label="Send me a weekly digest" />
<EcoSwitch label="Share usage data" disabled />
<EcoSwitch :model-value="true" label="Single sign-on" disabled />
</template>
```

React:

```tsx
const [assigned, setAssigned] = useState(true);
const [digest, setDigest] = useState(false);

<EcoSwitch checked={assigned} onChange={setAssigned} label="Email me when a request is assigned" />
<EcoSwitch checked={digest} onChange={setDigest} label="Send me a weekly digest" />
<EcoSwitch label="Share usage data" disabled />
<EcoSwitch checked label="Single sign-on" disabled />
```

### With a hint

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const assigned = ref(true);
</script>

<template>
<EcoSwitch v-model="assigned" label="Email me when a request is assigned"
  hint="Sent once per request, never as a digest." />
<EcoSwitch label="Require two-step sign-in" disabled
  hint="Only workspace admins can change this." />
</template>
```

React:

```tsx
<EcoSwitch checked={assigned} onChange={setAssigned} label="Email me when a request is assigned"
  hint="Sent once per request, never as a digest." />
<EcoSwitch label="Require two-step sign-in" disabled
  hint="Only workspace admins can change this." />
```

### Sizes

The small switch fits dense rows and table cells.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const compact = ref(true);
</script>

<template>
<EcoSwitch v-model="compact" label="Compact rows" />
<EcoSwitch v-model="compact" label="Compact rows" size="sm" />
</template>
```

React:

```tsx
const [compact, setCompact] = useState(true);

<EcoSwitch checked={compact} onChange={setCompact} label="Compact rows" />
<EcoSwitch checked={compact} onChange={setCompact} label="Compact rows" size="sm" />
```

### Saving

Set loading while the change saves: the switch shows the new state, marks itself busy and ignores input until the save settles.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const renew = ref(false);
const saving = ref(false);
function save(v: boolean) {
	renew.value = v;
	saving.value = true;
	setTimeout(() => (saving.value = false), 1400);
}
</script>

<template>
<EcoSwitch :model-value="renew" :loading="saving" label="Renew the plan automatically"
  @update:model-value="save" />
</template>
```

React:

```tsx
const [renew, setRenew] = useState(false);
const [saving, setSaving] = useState(false);

function save(v: boolean) {
  setRenew(v);
  setSaving(true);
  persist(v).finally(() => setSaving(false));
}

<EcoSwitch checked={renew} loading={saving} label="Renew the plan automatically"
  onChange={save} />
```

## EcoSwitch

Switch — an on/off setting that takes effect the moment it flips ("Email me when a request is assigned"). When the choice only applies on Save, use a Checkbox instead. Write the label as the thing that is true while the switch is on, never "Enable …", and do not add an On/Off word beside it: the track already says so. A native `input type="checkbox" role="switch"`, so it posts with a form and Space toggles it; the whole line is the label. Set `loading` while the change saves: the switch is `aria-busy` and ignores input until it clears. Extra attributes (aria-label for a switch without a visible label, value, listeners) go to the `<input>`.

**Vue** · `import { EcoSwitch } from "vue-ecosphere";`

**v-model:** `v-model` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible label beside the track: the thing that is true while it is on. The default slot overrides it. |
| `hint` | `string` | — | Second line under the label (`switch__h`), wired with `aria-describedby`; say why it is disabled here. |
| `disabled` | `boolean` | `false` | Say why in the hint. |
| `loading` | `boolean` | `false` | A save in flight: `aria-busy`, a small indicator in the thumb, and the switch ignores input. |
| `size` | `"md" \| "sm"` | `"md"` | `sm` for dense rows and table cells. |
| `name` | `string` | — | Native name attribute; the form posts `on` (or `value`) while it is on. |
| `id` | `string` | — | Input id; generated when omitted. |
| `modelValue` | `boolean` | `false` | On state. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: boolean` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `hint` | — |  |

**React** · `import { EcoSwitch } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible label beside the track: the thing that is true while it is on. `children` override it. |
| `hint` | `ReactNode` | — | Second line under the label (`switch__h`), wired with `aria-describedby`; say why it is disabled here. Text or a node (`#hint`). |
| `disabled` | `boolean` | `false` | Say why in the hint. |
| `loading` | `boolean` | `false` | A save in flight: `aria-busy`, a small indicator in the thumb, and the switch ignores input. |
| `size` | `"md" \| "sm"` | `"md"` | `sm` for dense rows and table cells. |
| `name` | `string` | — | Native name attribute; the form posts `on` (or `value`) while it is on. |
| `id` | `string` | — | Input id; generated when omitted. |
| `checked` | `boolean` | — | On state (controlled; v-model). |
| `defaultChecked` | `boolean` | — | Initial on state when uncontrolled. |
| `onChange` | `(checked: boolean) => void` | — | The on state changed (receives the new state, not the event). |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
