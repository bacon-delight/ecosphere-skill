# Select

Group: Forms · Docs: https://ecosphere.dev/docs/forms/select · Components: `EcoSelect`

A single choice from a short list: a combobox trigger opening a listbox under it.

## Examples

### Closed, with a label

Vue:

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

React:

```tsx
const [region, setRegion] = useState<string | null>("na");

<EcoSelect value={region} onChange={setRegion} label="Region" options={regions} first />
```

### Nothing chosen yet

Vue:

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

React:

```tsx
const [owner, setOwner] = useState<string | null>(null);

<EcoSelect value={owner} onChange={setOwner} label="Owner" required options={owners}
  placeholder="Choose an owner" hint="The owner gets every reply on this request." first />
```

### Chosen, highlighted, disabled

Open it and use the arrow keys: the highlight skips Lyon, which stays listed with its reason.

Vue:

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

React:

```tsx
const [site, setSite] = useState<string | null>("lis");

<EcoSelect value={site} onChange={setSite} label="Site" options={[
  { label: "Amsterdam · 6 bays", value: "ams" },
  …
  { label: "Lyon", value: "lyo", disabled: true, hint: "Closed for refit" },
  { label: "Rotterdam · 8 bays", value: "rtm" },
]} first />
```

### Searchable and clearable

For a long list: type to filter by name or team, ↑ ↓ to move, Enter to choose. The × clears the choice; so do Delete and Backspace on the trigger.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const people = [
	{ label: "Adam Woods", value: "adam", hint: "Platform" },
	{ label: "Alex Jordan", value: "alex", hint: "Support" },
	{ label: "Daniel Okafor", value: "daniel", hint: "Platform" },
	{ label: "Elena Petrova", value: "elena", hint: "Analytics" },
	{ label: "Felipe Alfaro", value: "felipe", hint: "Security" },
	{ label: "Grace Kim", value: "grace", hint: "Security" },
	{ label: "Hana Sato", value: "hana", hint: "Analytics" },
	{ label: "Kiara Casmer", value: "kiara", hint: "Operations" },
	{ label: "Leo Brandt", value: "leo", hint: "Finance" },
	{ label: "Maya Lindqvist", value: "maya", hint: "Support" },
	{ label: "Noah Mensah", value: "noah", hint: "Operations" },
	{ label: "Priya Nair", value: "priya", hint: "Finance" },
	{ label: "Ravi Menon", value: "ravi", hint: "Platform" },
	{ label: "Sofia Romero", value: "sofia", hint: "Support" },
];
const assignee = ref<string | null>("grace");
</script>

<template>
<EcoSelect v-model="assignee" label="Assignee" :options="people"
  searchable search-placeholder="Search people or teams" clearable clear-label="Clear assignee"
  placeholder="Choose an assignee" first />
</template>
```

React:

```tsx
const [assignee, setAssignee] = useState<string | null>("grace");

<EcoSelect value={assignee} onChange={setAssignee} label="Assignee" options={people}
  searchable searchPlaceholder="Search people or teams" clearable clearLabel="Clear assignee"
  placeholder="Choose an assignee" first />
```

### Server-side search

With filter set to false the list shows the options as given: answer @search by loading and replacing them. The trigger keeps the chosen label while the results leave it out.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const airports = [
	"Amsterdam Schiphol · AMS", "Athens · ATH", "Barcelona El Prat · BCN", "Berlin Brandenburg · BER",
	"Brussels · BRU", "Copenhagen · CPH", "Dublin · DUB", "Frankfurt · FRA", "Geneva · GVA",
	"Helsinki · HEL", "Lisbon · LIS", "London Heathrow · LHR", "Madrid Barajas · MAD", "Milan Malpensa · MXP",
	"Munich · MUC", "Oslo · OSL", "Paris Charles de Gaulle · CDG", "Prague · PRG", "Rome Fiumicino · FCO",
	"Stockholm Arlanda · ARN", "Vienna · VIE", "Warsaw Chopin · WAW", "Zurich · ZRH",
].map((label) => ({ label, value: label.slice(-3) }));
const hub = ref<string | null>(null);
const hubOptions = ref(airports.slice(0, 6));
const hubLoading = ref(false);
let hubTimer: ReturnType<typeof setTimeout> | undefined;
function searchHubs(q: string) {
	clearTimeout(hubTimer);
	hubLoading.value = true;
	hubTimer = setTimeout(() => {
		const n = q.trim().toLowerCase();
		hubOptions.value = n ? airports.filter((a) => a.label.toLowerCase().includes(n)) : airports.slice(0, 6);
		hubLoading.value = false;
	}, 450);
}
</script>

<template>
<EcoSelect v-model="hub" label="Hub airport" :options="hubOptions"
  searchable :filter="false" :loading="hubLoading" @search="searchHubs"
  search-placeholder="Search airports" empty-text="No airport by that name" clearable
  placeholder="Choose an airport" first />

// searchHubs(query): set hubLoading, fetch, then replace hubOptions and clear hubLoading.
// An empty query (the list closed) asks for the default list again.
</template>
```

React:

```tsx
const [hub, setHub] = useState<string | null>(null);

<EcoSelect value={hub} onChange={setHub} label="Hub airport" options={hubOptions}
  searchable filter={false} loading={hubLoading} onSearch={searchHubs}
  searchPlaceholder="Search airports" emptyText="No airport by that name" clearable
  placeholder="Choose an airport" first />

// searchHubs(query): set hubLoading, fetch, then replace hubOptions and clear hubLoading.
// An empty query (the list closed) asks for the default list again.
```

### Small, in a toolbar

Vue:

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

React:

```tsx
const [period, setPeriod] = useState<string | null>("90d");

<span id="periodL" className="caption">Period</span>
<EcoSelect value={period} onChange={setPeriod} size="sm" labelledby="periodL" options={periods} style={{ width: 168 }} />
```

### Disabled, with the reason

Vue:

```vue
<EcoSelect :model-value="'team'" label="Plan" disabled
  :options="[{ label: 'Team · 25 seats', value: 'team' }]"
  hint="Only an account owner can change the plan." first />
```

React:

```tsx
<EcoSelect value="team" label="Plan" disabled
  options={[{ label: "Team · 25 seats", value: "team" }]}
  hint="Only an account owner can change the plan." first />
```

### Invalid

Choose a term to clear the error.

Vue:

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

React:

```tsx
const [term, setTerm] = useState<string | null>(null);

<EcoSelect value={term} onChange={setTerm} label="Billing term" required options={terms}
  placeholder="Choose a term" error={term ? undefined : "Choose a billing term to continue."} first />
```

## EcoSelect

Select — a single choice from a short list: the `selbtn` combobox opens a `menu--select` listbox under it. Arrow keys move the highlight, Enter chooses, Escape closes, typing jumps. A disabled option stays in the list with a `hint` saying why. While nothing is chosen the placeholder says what to choose ("Choose a region"), not "Select…".
 Past about twenty options, or when they come from a server, make it `searchable`: the open list gets a `menu__find` box that takes focus and filters as you type. For server-side search set `:filter="false"`, answer `search` by replacing `options`, and show `loading` meanwhile. `clearable` adds a × while a value is chosen; use it only where "nothing" is a valid answer.

**Vue** · `import { EcoSelect } from "vue-ecosphere";`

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
| `searchable` | `boolean` | `false` | A search box (`menu__find`) at the top of the open list. It takes focus when the list opens and filters as you type; the query resets when the list closes. |
| `searchPlaceholder` | `string` | `"Search"` | Placeholder of the search box. |
| `filter` | `boolean \| EcoSelectFilter<V>` | `true` | How a `searchable` list filters: `true` keeps options whose `label` or `hint` contains the query (case-insensitive), `false` keeps `options` as given (the parent filters on `search`, for server-side search), or a function `(option, query) => boolean`. |
| `clearable` | `boolean` | — | A × inside the trigger while a value is chosen. It, and Delete or Backspace on the closed trigger, set the model to `null` and emit `clear`. Leave it off a required choice. |
| `clearLabel` | `string` | `"Clear"` | Accessible name of the × button. |
| `loading` | `boolean` | — | The open list shows `loadingText` in a status row instead of the options, and the listbox is `aria-busy`. |
| `loadingText` | `string` | `"Loading options…"` | Text of the status row while `loading`. |
| `emptyText` | `string` | `"No matches" / "No options"` | Shown in the open list when there is nothing to choose. Defaults to "No matches" while a query is typed, "No options" otherwise. |
| `modelValue` | `V \| null` | `null` |  |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `search` | `query: string` |  |
| `clear` | — |  |
| `update:open` | `value: boolean` |  |
| `update:modelValue` | `value: V \| null` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |
| `value` | `{ option: EcoOption<V> \| undefined; }` |  |
| `option` | `{ option: EcoOption<V>; selected: boolean; }` |  |

**React** · `import { EcoSelect } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, disabled? } — a disabled option stays listed with a hint saying why. |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props. The error sets aria-invalid on the trigger. |
| `hint` | `string` | — | Field props. The error sets aria-invalid on the trigger. |
| `error` | `string` | — | Field props. The error sets aria-invalid on the trigger. |
| `invalid` | `boolean` | — | Field props. The error sets aria-invalid on the trigger. |
| `first` | `boolean` | — | Field props. The error sets aria-invalid on the trigger. |
| `disabled` | `boolean` | — | Field props. The error sets aria-invalid on the trigger. |
| `placeholder` | `string` | `"Choose an option"` | Say what to choose (data-placeholder while empty). |
| `size` | `"md" \| "sm"` | `"md"` | `sm` (32px) for toolbars and table headers; keep `md` inside forms. |
| `labelledby` | `string` | — | Id of an external label, when there is no `label` (e.g. a caption in a toolbar). |
| `id` | `string` | — | Id of the trigger button; generated when omitted. |
| `searchable` | `boolean` | `false` | A search box (`menu__find`) at the top of the open list. It takes focus when the list opens and filters as you type; the query resets when the list closes. |
| `searchPlaceholder` | `string` | `"Search"` | Placeholder of the search box. |
| `filter` | `boolean \| EcoSelectFilter<V>` | `true` | How a `searchable` list filters: `true` keeps options whose `label` or `hint` contains the query (case-insensitive), `false` keeps `options` as given (the parent filters on `onSearch`, for server-side search), or a function `(option, query) => boolean`. |
| `clearable` | `boolean` | `false / "Clear"` | A × inside the trigger while a value is chosen. It, and Delete or Backspace on the closed trigger, set the value to `null` and call `onClear`. Leave it off a required choice. |
| `clearLabel` | `string` | `"Clear"` | Accessible name of the × button. |
| `loading` | `boolean` | `false / "Loading options…"` | The open list shows `loadingText` in a status row instead of the options, and the listbox is `aria-busy`. |
| `loadingText` | `string` | `"Loading options…"` | Text of the status row while `loading`. |
| `emptyText` | `string` | `"No matches" / "No options"` | Shown in the open list when there is nothing to choose. Defaults to "No matches" while a query is typed, "No options" otherwise. |
| `value` | `V \| null` | `null` | The chosen value, or `null` (controlled; v-model). |
| `defaultValue` | `V \| null` | — | Initial value when uncontrolled. |
| `onChange` | `(value: V \| null) => void` | — | A value was chosen, or cleared (`null`). |
| `open` | `boolean` | `false` | Whether the list is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Whether the listbox is open. |
| `onOpenChange` | `(open: boolean) => void` | — | Whether the listbox is open. |
| `onSearch` | `(query: string) => void` | — | The search box's query as it is typed; `""` when the list closes and the query resets. |
| `onClear` | `() => void` | — | The value was cleared with the × or Delete/Backspace. |
| `renderValue` | `(scope: { option: EcoOption<V> }) => ReactNode` | — | Trigger content for the chosen option (`#value`); `option` is undefined while nothing is chosen. |
| `renderOption` | `(scope: { option: EcoOption<V>; selected: boolean }) => ReactNode` | — | Content of each option row (`#option`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A single choice from a list: the `selbtn` trigger opens a `menu--select` listbox under it, and the chosen value shows in the trigger.

You provide the options, the chosen value, the label and what happens on change. The component provides the trigger in every state, the listbox and its option states. Wire the behaviour with your framework's listbox primitive (Reka `Select`, Radix `Select`, Headless UI `Listbox`, or the ARIA combobox pattern by hand): the classes style the parts such a primitive renders and do not open anything on their own.

Markup. Wrap the trigger and the list in `select` so the list can sit under the trigger at its full width. The trigger is a `button` with `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded` and `aria-controls`. Put the chosen label in `selbtn__v`, which truncates with an ellipsis instead of pushing the chevron out. Each option is `menu__opt` with `role="option"` and `aria-selected`. The `menu__dot` after the label marks the chosen option, and `is-hi` (or the `data-highlighted` attribute most primitives set) marks the option the keyboard is on. Disable an option with `aria-disabled="true"` and keep it in the list, with a `menu__n` that says why.

States:

- **Placeholder.** Put `data-placeholder` on the trigger while nothing is chosen. The text goes muted, and it should say what to choose ("Choose a region"), not "Select…".
- **Disabled.** Use `disabled` on the trigger. Say why nearby, in `field__hint`.
- **Invalid.** Set `aria-invalid="true"` on the trigger and add a `field__err` under it. The border and focus ring turn to `--danger`.
- **Small.** `selbtn--sm` with `menu--sm` is 32px high, for toolbars, table headers and the rows-per-page control. Keep the 40px default inside forms so it lines up with `input`.

Use it when the options are known and fit in a short list. Past about ten options, the list scrolls inside `menu__list` (368px). Past about twenty, use a menu with `menu__find` search instead. For several choices, use a filter chip or a `checkgroup`, not a select. Where each option needs a count or a second line in the trigger, `SelectButton` opening a `Menu` is the better fit. Where the list is short, plain and genuinely one line per option, a native `<select class="pgsel">` is still fine.
