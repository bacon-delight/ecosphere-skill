# Select

Group: Forms · Docs: https://ecosphere.dev/docs/forms/select · Components: `EcoSelect`

A single choice from a short list: a combobox trigger opening a listbox under it.

## Examples

### Closed, with a label

```vue
<script setup lang="ts">
import { ref } from "vue";

const regions = [
	{ label: "North America", value: "na" },
	{ label: "South America", value: "sa" },
	{ label: "Europe", value: "eu" },
	{ label: "Asia Pacific", value: "apac" },
];
const region = ref<string | null>("na");
</script>

<template>
<EcoSelect v-model="region" label="Region" :options="regions" first />
</template>
```

### Nothing chosen yet

```vue
<script setup lang="ts">
import { ref } from "vue";

const owners = [
	{ label: "Kiara Casmer", value: "kiara" },
	{ label: "Priya Nair", value: "priya" },
	{ label: "Alex Jordan", value: "alex" },
];
const owner = ref<string | null>(null);
</script>

<template>
<EcoSelect v-model="owner" label="Owner" required :options="owners"
  placeholder="Choose an owner" hint="The owner gets every reply on this request." first />
</template>
```

### Chosen, highlighted, disabled

Open it and use the arrow keys: the highlight skips Lyon, which stays listed with its reason.

```vue
<script setup lang="ts">
import { ref } from "vue";

const site = ref<string | null>("lis");
</script>

<template>
<EcoSelect v-model="site" label="Site" :options="[
  { label: 'Amsterdam · 6 bays', value: 'ams' },
  …
  { label: 'Lyon', value: 'lyo', disabled: true, hint: 'Closed for refit' },
  { label: 'Rotterdam · 8 bays', value: 'rtm' },
]" first />
</template>
```

### Small, in a toolbar

```vue
<script setup lang="ts">
import { ref } from "vue";

const periods = [
	{ label: "Last 30 days", value: "30d" },
	{ label: "Last 90 days", value: "90d" },
	{ label: "This year", value: "ytd" },
	{ label: "All time", value: "all" },
];
const period = ref<string | null>("90d");
</script>

<template>
<span id="periodL" class="caption">Period</span>
<EcoSelect v-model="period" size="sm" labelledby="periodL" :options="periods" style="width: 168px" />
</template>
```

### Disabled, with the reason

```vue
<EcoSelect :model-value="'team'" label="Plan" disabled
  :options="[{ label: 'Team · 25 seats', value: 'team' }]"
  hint="Only an account owner can change the plan." first />
```

### Invalid

Choose a term to clear the error.

```vue
<script setup lang="ts">
import { ref } from "vue";

const terms = [
	{ label: "Monthly", value: "monthly" },
	{ label: "Yearly", value: "yearly" },
];
const term = ref<string | null>(null);
</script>

<template>
<EcoSelect v-model="term" label="Billing term" required :options="terms"
  placeholder="Choose a term" :error="term ? undefined : 'Choose a billing term to continue.'" first />
</template>
```

## EcoSelect

Select — a single choice from a short list: the `selbtn` combobox opens a `menu--select` listbox under it. Arrow keys move the highlight, Enter chooses, Escape closes, typing jumps. A disabled option stays in the list with a `hint` saying why. While nothing is chosen the placeholder says what to choose ("Choose a region"), not "Select…".

`import { EcoSelect } from "vue-ecosphere";`

**v-model:** `v-model` (`V \| null`), `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, disabled? } — a disabled option stays listed with a hint saying why. |
| `label` | `string` | — |  |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — |  |
| `invalid` | `boolean` | — |  |
| `first` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `placeholder` | `string` | `"Choose an option"` | Say what to choose (data-placeholder while empty). |
| `size` | `"md" \| "sm"` | `"md"` | `sm` (32px) for toolbars and table headers; keep `md` inside forms. |
| `labelledby` | `string` | — | Id of an external label, when there is no `label` (e.g. a caption in a toolbar). |
| `id` | `string` | — |  |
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
| `value` | `{ option: EcoOption<V>; }` |  |
| `option` | `{ option: EcoOption<V>; selected: boolean; }` |  |

## Markup and usage notes

From the design source at v1.0.1. The class names are what the Vue component renders; write them by hand only in plain HTML.

A single choice from a list: the `selbtn` trigger opens a `menu--select` listbox under it, and the chosen value shows in the trigger.

You provide the options, the chosen value, the label and what happens on change. The component provides the trigger in every state, the listbox and its option states. Wire the behaviour with your framework's listbox primitive (Reka `Select`, Radix `Select`, Headless UI `Listbox`, or the ARIA combobox pattern by hand): the classes style the parts such a primitive renders and do not open anything on their own.

Markup. Wrap the trigger and the list in `select` so the list can sit under the trigger at its full width. The trigger is a `button` with `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded` and `aria-controls`. Put the chosen label in `selbtn__v`, which truncates with an ellipsis instead of pushing the chevron out. Each option is `menu__opt` with `role="option"` and `aria-selected`. The `menu__dot` after the label marks the chosen option, and `is-hi` (or the `data-highlighted` attribute most primitives set) marks the option the keyboard is on. Disable an option with `aria-disabled="true"` and keep it in the list, with a `menu__n` that says why.

States:

- **Placeholder.** Put `data-placeholder` on the trigger while nothing is chosen. The text goes muted, and it should say what to choose ("Choose a region"), not "Select…".
- **Disabled.** Use `disabled` on the trigger. Say why nearby, in `field__hint`.
- **Invalid.** Set `aria-invalid="true"` on the trigger and add a `field__err` under it. The border and focus ring turn to `--danger`.
- **Small.** `selbtn--sm` with `menu--sm` is 32px high, for toolbars, table headers and the rows-per-page control. Keep the 40px default inside forms so it lines up with `input`.

Use it when the options are known and fit in a short list. Past about ten options, the list scrolls inside `menu__list` (368px). Past about twenty, use a menu with `menu__find` search instead. For several choices, use a filter chip or a `checkgroup`, not a select. Where each option needs a count or a second line in the trigger, `SelectButton` opening a `Menu` is the better fit. Where the list is short, plain and genuinely one line per option, a native `<select class="pgsel">` is still fine.
