# Select button

Group: Forms · Docs: https://ecosphere.dev/docs/forms/select-button · Components: `EcoSelectButton`

A disclosure button opening a menu, for a choice a native select cannot show.

## Examples

### With a label

The count beside the name is the decision. Arrow keys move, Escape closes.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const block = ref<string | null>("a");
</script>

<template>
<EcoSelectButton v-model="block" label="Home room" :options="[
  { label: 'Block A', value: 'a', hint: '9 rooms, 4 unassigned' },
  { label: 'Block B', value: 'b', hint: '12 rooms, all assigned' },
  …
]" first />
</template>
```

React:

```tsx
const [block, setBlock] = useState<string | null>("a");

<EcoSelectButton value={block} onChange={setBlock} label="Home room" options={[
  { label: "Block A", value: "a", hint: "9 rooms, 4 unassigned" },
  { label: "Block B", value: "b", hint: "12 rooms, all assigned" },
  …
]} first />
```

### Beside a text input, in a two-column field grid

It matches input exactly: no seam.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const classes = [
	{ label: "Grade 8", value: 8 },
	{ label: "Grade 9", value: 9 },
	{ label: "Grade 10", value: 10 },
];
const grade = ref<number | null>(9);
const teacher = ref("Priya Nair");
</script>

<template>
<EcoFieldGrid first>
  <EcoSelectButton v-model="grade" label="Class" :options="classes" first />
  <EcoTextField v-model="teacher" label="Class teacher" first />
</EcoFieldGrid>
</template>
```

React:

```tsx
const [grade, setGrade] = useState<number | null>(9);
const [teacher, setTeacher] = useState("Priya Nair");

<EcoFieldGrid first>
  <EcoSelectButton value={grade} onChange={setGrade} label="Class" options={classes} first />
  <EcoTextField value={teacher} onChange={setTeacher} label="Class teacher" first />
</EcoFieldGrid>
```

### Without a field

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const labs = [
	{ label: "Lab 204", value: "204", hint: "32 seats" },
	{ label: "Lab 206", value: "206", hint: "24 seats" },
	{ label: "Lab 301", value: "301", hint: "40 seats" },
];
const lab = ref<string | null>("204");
</script>

<template>
<EcoSelectButton v-model="lab" :options="labs" aria-label="Lab" />
</template>
```

React:

```tsx
const [lab, setLab] = useState<string | null>("204");

<EcoSelectButton value={lab} onChange={setLab} options={labs} aria-label="Lab" />
```

## EcoSelectButton

SelectButton — a disclosure button opening a `Menu`, for a choice a native select cannot show: "Block A · 9 rooms, 4 unassigned" is the decision, "Block A" a guess at it. It matches `input` exactly, so it sits in an `fgrid` beside real inputs. The trigger shows the chosen value; the label sits above it.

**Vue** · `import { EcoSelectButton } from "vue-ecosphere";`

**v-model:** `v-model` (`V \| null`), `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, count?, disabled? } — the hint is shown beside the label, in the trigger too. |
| `label` | `string` | — |  |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — |  |
| `first` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `placeholder` | `string` | `"Choose an option"` | Trigger text while nothing is chosen. |
| `ariaLabel` | `string` | — | Accessible name of the trigger when there is no `label`. |
| `separator` | `string` | `" · "` | Join between an option's label and hint in the trigger. |
| `modelValue` | `V \| null` | `null` |  |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `update:modelValue` | `value: V \| null` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |
| `value` | `{ option: EcoOption<V> \| undefined; }` |  |
| `option` | `{ option: EcoOption<V>; selected: boolean; }` |  |

**React** · `import { EcoSelectButton } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, count?, disabled? } — the hint is shown beside the label, in the trigger too. |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props; the label sits above, never in the trigger. |
| `hint` | `string` | — | Field props; the label sits above, never in the trigger. |
| `error` | `string` | — | Field props; the label sits above, never in the trigger. |
| `first` | `boolean` | — | Field props; the label sits above, never in the trigger. |
| `disabled` | `boolean` | — | Field props; the label sits above, never in the trigger. |
| `placeholder` | `string` | `"Choose an option"` | Trigger text while nothing is chosen. |
| `aria-label` | `string` | — | Accessible name of the trigger when there is no `label`. |
| `separator` | `string` | `" · "` | Join between an option's label and hint in the trigger. |
| `value` | `V \| null` | `null` | The chosen value, or `null` (controlled; v-model). |
| `defaultValue` | `V \| null` | — | Initial value when uncontrolled. |
| `onChange` | `(value: V \| null) => void` | — | A value was chosen. |
| `open` | `boolean` | `false` | Whether the menu is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Whether the menu is open. |
| `onOpenChange` | `(open: boolean) => void` | — | Whether the menu is open. |
| `renderValue` | `(scope: { option: EcoOption<V> }) => ReactNode` | — | Trigger content for the chosen option (`#value`); `option` is undefined while nothing is chosen. |
| `renderOption` | `(scope: { option: EcoOption<V>; selected: boolean }) => ReactNode` | — | Content of each menu row before the tick (`#option`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A disclosure button that opens a `Menu`, for a choice a native `<select>` cannot show.

Every meaningful choice in an ERP carries something beside its name — a count, a capacity, a warning. `Block A · 9 rooms, 4 unassigned` is the actual decision; `Block A` is a guess at it. A native select renders one line of unstyled text and cannot show a badge, a second line or a disabled reason, so this is the control that replaces it.

It matches `input` exactly — 40px, `--r-md`, `--border-strong` — so it sits in an `fgrid` beside real inputs without a seam. The chevron rotates on `aria-expanded`, which is the same attribute a screen reader announces, so the visual and the announced state cannot drift apart.

Keep the trigger's text to the chosen value, not the label: the label is the `field__l` above it. If the list is short, unadorned and genuinely one line per option, a native select is still the better control.
