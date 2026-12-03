# Checkbox

Group: Forms · Docs: https://ecosphere.dev/docs/forms/checkbox · Components: `EcoCheckbox`, `EcoCheckboxGroup`

A labelled on/off choice, with an optional hint, and checkgroup for a set of related choices under one legend.

## Examples

### States

The indeterminate box follows the group below.

Vue:

```vue
<script setup lang="ts">
import { computed, ref } from "vue";

const a = ref(false);
const b = ref(true);
const columns = ref<string[]>(["request", "owner"]);
const all = computed({
	get: () => columns.value.length === 3,
	set: (v: boolean) => (columns.value = v ? ["request", "owner", "history"] : []),
});
const some = computed(() => columns.value.length > 0 && columns.value.length < 3);
</script>

<template>
<EcoCheckbox v-model="a" label="Unchecked" />
<EcoCheckbox v-model="b" label="Checked" />
<EcoCheckbox v-model="all" :indeterminate="some" label="Indeterminate: some rows chosen" />
<EcoCheckbox label="Disabled" disabled />
<EcoCheckbox :model-value="true" label="Checked and disabled" disabled />
</template>
```

React:

```tsx
const [a, setA] = useState(false);
const [b, setB] = useState(true);
const [columns, setColumns] = useState(["request", "owner"]);
const all = columns.length === 3;
const some = columns.length > 0 && !all;

<EcoCheckbox checked={a} onChange={setA} label="Unchecked" />
<EcoCheckbox checked={b} onChange={setB} label="Checked" />
<EcoCheckbox checked={all} onChange={(v) => setColumns(v ? ["request", "owner", "history"] : [])}
  indeterminate={some} label="Indeterminate: some rows chosen" />
<EcoCheckbox label="Disabled" disabled />
<EcoCheckbox checked label="Checked and disabled" disabled />
```

### With a hint

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const assigned = ref(true);
</script>

<template>
<EcoCheckbox v-model="assigned" label="Email me when a request is assigned"
  hint="Sent once per request, never as a digest." />
<EcoCheckbox label="Send a weekly summary to the team" disabled
  hint="Only workspace admins can turn this on." />
</template>
```

React:

```tsx
const [assigned, setAssigned] = useState(true);

<EcoCheckbox checked={assigned} onChange={setAssigned} label="Email me when a request is assigned"
  hint="Sent once per request, never as a digest." />
<EcoCheckbox label="Send a weekly summary to the team" disabled
  hint="Only workspace admins can turn this on." />
```

### Group

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const columns = ref<string[]>(["request", "owner"]);
</script>

<template>
<EcoCheckboxGroup v-model="columns" label="Columns to export" :options="[
  { label: 'Request', value: 'request' },
  { label: 'Owner', value: 'owner' },
  { label: 'Status history', value: 'history' },
]" />
</template>
```

React:

```tsx
const [columns, setColumns] = useState(["request", "owner"]);

<EcoCheckboxGroup value={columns} onChange={setColumns} label="Columns to export" options={[
  { label: "Request", value: "request" },
  { label: "Owner", value: "owner" },
  { label: "Status history", value: "history" },
]} />
```

### Group in a row, invalid

One message for the group, not one per box. Check any option to clear it.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const notify = ref<string[]>([]);
const notifyOptions = [
	{ label: "Email", value: "email" },
	{ label: "SMS", value: "sms" },
	{ label: "In the app", value: "app" },
];
</script>

<template>
<EcoCheckboxGroup v-model="notify" label="Notify by" required row
  :options="notifyOptions"
  :error="notify.length ? undefined : 'Choose at least one way to be notified.'" />
</template>
```

React:

```tsx
const [notify, setNotify] = useState<string[]>([]);

<EcoCheckboxGroup value={notify} onChange={setNotify} label="Notify by" required row
  options={notifyOptions}
  error={notify.length ? undefined : "Choose at least one way to be notified."} />
```

## EcoCheckbox

Checkbox — a labelled on/off choice: the native `cbox` inside a `checkbox` label, so the whole line toggles. Write the label as the thing that becomes true when checked. Set `indeterminate` on a parent box whose children are partly checked (it is a property, not an attribute).

**Vue** · `import { EcoCheckbox } from "vue-ecosphere";`

**v-model:** `v-model` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | The thing that becomes true when checked. Default slot overrides. |
| `hint` | `string` | — | Second line (`checkbox__h`), e.g. why the box is disabled. |
| `indeterminate` | `boolean` | `false` | Set as a property on the input, for a partly checked parent. |
| `disabled` | `boolean` | `false` | Say why in the hint. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid` (a group shows one `field__err` for all its boxes). |
| `value` | `string` | — | Native value attribute. |
| `name` | `string` | — |  |
| `modelValue` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: boolean` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `hint` | — |  |

**React** · `import { EcoCheckbox } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | The thing that becomes true when checked; `children` override it. |
| `hint` | `ReactNode` | — | Second line (`checkbox__h`), e.g. why the box is disabled. Text or a node (`#hint`). |
| `indeterminate` | `boolean` | `false` | Set as a property on the input, for a partly checked parent. |
| `disabled` | `boolean` | `false` | Say why in the hint. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid` (a group shows one `field__err` for all its boxes). |
| `value` | `string` | — | Native value attribute. |
| `name` | `string` | — | Native form attributes. |
| `checked` | `boolean` | — | Checked state (controlled; v-model). |
| `defaultChecked` | `boolean` | — | Initial checked state when uncontrolled. |
| `onChange` | `(checked: boolean) => void` | — | The checked state changed (receives the new state, not the event). |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoCheckboxGroup

CheckboxGroup — related checkboxes under one legend (`fieldset.checkgroup`). `row` lays short options side by side. An error shows once, under the group, and marks every box invalid.

**Vue** · `import { EcoCheckboxGroup } from "vue-ecosphere";`

**v-model:** `v-model` (`V[]`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, disabled? } |
| `label` | `string` | — | Legend (`field__l`). |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — | One message for the whole group. |
| `invalid` | `boolean` | — |  |
| `row` | `boolean` | `false` | Lay the options out in a row (`checkgroup--row`). |
| `disabled` | `boolean` | — |  |
| `name` | `string` | — |  |
| `modelValue` | `V[]` | `[]` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: V[]` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoCheckboxGroup } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, disabled? } |
| `label` | `ReactNode` | — | Legend (`field__l`). Text or a node (`#label`). |
| `required` | `boolean` | — | The legend (field__l) and its req mark. |
| `hint` | `string` | — | One line under the group; the error marks every box invalid. |
| `error` | `string` | — | One message for the whole group. |
| `invalid` | `boolean` | — |  |
| `row` | `boolean` | `false` | Lay the options out in a row (`checkgroup--row`). |
| `disabled` | `boolean` | — | Applied to every box. |
| `name` | `string` | — | Applied to every box. |
| `value` | `V[]` | `[]` | The checked values (controlled; v-model). |
| `defaultValue` | `V[]` | — | Initial checked values when uncontrolled. |
| `onChange` | `(value: V[]) => void` | — | The checked values changed. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A labelled on/off choice: the `cbox` box inside a `checkbox` label, with an optional hint, plus `checkgroup` for a set of related choices under one legend.

You provide the label, the checked state and what changes when it toggles. The component provides the box (checked, indeterminate, disabled, invalid, focus), the label's alignment and the group's spacing. The input stays a native `<input type="checkbox">`, so the keyboard, the form value and the screen-reader name work without extra code.

Markup. Wrap the input and its text in `label.checkbox` so the whole line toggles the box. A second line goes in `checkbox__h` inside `checkbox__b`. Group related boxes in `fieldset.checkgroup` with a `legend.field__l`. Use `checkgroup--row` to lay out short options side by side. Errors go once, under the group, as `field__err`, with `aria-invalid="true"` on each box in the group.

States:

- **Indeterminate.** Set the `indeterminate` property from script on a parent box whose children are partly checked, such as select-all in a table header. It is not an attribute.
- **Disabled.** Use `disabled` on the input; the label fades with it. Say why in the hint, because a disabled box with no reason reads as broken.
- **Invalid.** Set `aria-invalid="true"` on the box and give one message for the group, not one per box.

Write the label as the thing that becomes true when checked ("Email me when a request is assigned"), never as a question or a negative ("Don't email me"). A checkbox changes a setting that is saved with the rest of the form. For a change that takes effect the moment it is clicked, use a switch-style toggle or a button. For one choice out of several, use radio buttons or a `Select`, never a group of checkboxes where only one may stay checked.
