# Leader row

Group: Data display · Docs: https://ecosphere.dev/docs/data/leader-row · Components: `EcoLeaderRow`

The compact row a rail is made of: position, avatar, a name with one line of why it is here, and its state.

## Examples

### Ranked

Only the leader’s numeral is coloured: a whole highlighted row in a list of ten says less.

Vue:

```vue
<EcoLeaderRow :rank="1" top initials="MR" name="Meera Raghavan" hint="Grade 9-B · 98.4% attendance" />
<EcoLeaderRow :rank="2" initials="KS" name="Kabir Sharma" hint="Grade 9-A · 97.9%" />
<EcoLeaderRow :rank="3" initials="AI" name="Ananya Iyer" hint="Grade 10-C · 97.1%" />
```

React:

```tsx
<EcoLeaderRow rank={1} top initials="MR" name="Meera Raghavan" hint="Grade 9-B · 98.4% attendance" />
<EcoLeaderRow rank={2} initials="KS" name="Kabir Sharma" hint="Grade 9-A · 97.9%" />
<EcoLeaderRow rank={3} initials="AI" name="Ananya Iyer" hint="Grade 10-C · 97.1%" />
```

### Unranked, with a state badge

Vue:

```vue
<EcoLeaderRow initials="NS" name="Nilesh Shah" hint="Aarav · absent · SMS + app" :status="{ label: 'Queued', tone: 'accent' }" />
<EcoLeaderRow initials="FQ" name="Farah Qureshi" hint="Zoya · late · app only" :status="{ label: 'Delivered', tone: 'success' }" />
<EcoLeaderRow initials="DM" name="Deepa Menon" hint="Rohan · absent · SMS" :status="{ label: 'No number', tone: 'warning' }" />
```

React:

```tsx
<EcoLeaderRow initials="NS" name="Nilesh Shah" hint="Aarav · absent · SMS + app" status={{ label: "Queued", tone: "accent" }} />
<EcoLeaderRow initials="FQ" name="Farah Qureshi" hint="Zoya · late · app only" status={{ label: "Delivered", tone: "success" }} />
<EcoLeaderRow initials="DM" name="Deepa Menon" hint="Rohan · absent · SMS" status={{ label: "No number", tone: "warning" }} />
```

### As a list of choices

Click a row: the selected one takes --brand-violet-tint, the system’s selection fill.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const section = ref("9B");
</script>

<template>
<EcoLeaderRow selectable :selected="section === '9B'" initials="GR" name="Grade 9 · section B"
  hint="42 students · R. Menon" @click="section = '9B'" />
<EcoLeaderRow selectable :selected="section === '9C'" initials="GR" name="Grade 9 · section C"
  hint="41 students · P. Nair" @click="section = '9C'" />
</template>
```

React:

```tsx
const [section, setSection] = useState("9B");

<EcoLeaderRow selectable selected={section === "9B"} initials="GR" name="Grade 9 · section B"
  hint="42 students · R. Menon" onClick={() => setSection("9B")} />
<EcoLeaderRow selectable selected={section === "9C"} initials="GR" name="Grade 9 · section C"
  hint="41 students · P. Nair" onClick={() => setSection("9C")} />
```

## EcoLeaderRow

LeaderRow — the compact row a rail is made of: position, avatar, a name with one line of why it is here, and its state. `top` puts the leader's numeral in accent; leave `rank` out when the list is not ranked. `selectable` renders the row as a button (`lbrl`) for a rail that selects what the body shows; selected takes the violet selection tint.

**Vue** · `import { EcoLeaderRow } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | The row’s name. |
| `hint` | `string` | — | Why this row is in this list ("Grade 9-B · 98.4% attendance"). One line; it truncates. |
| `initials` | `string` | — | Small avatar. The #avatar slot overrides it. |
| `rank` | `string \| number` | — | Position in a fixed 20px column. Leave it out when the list is not ranked. |
| `top` | `boolean` | `false` | First place: the numeral takes `--accent`. |
| `status` | `EcoDataBadge` | — | State badge at the end; or the #badge slot. |
| `selectable` | `boolean` | — | Render as a `<button class="lbrl lbr">`. |
| `selected` | `boolean` | — |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `click` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `avatar` | — |  |
| `badge` | — |  |

**React** · `import { EcoLeaderRow } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | The row’s name. |
| `hint` | `string` | — | Why this row is in this list ("Grade 9-B · 98.4% attendance"). One line; it truncates. |
| `initials` | `string` | — | Small avatar. The #avatar slot overrides it. |
| `avatar` | `ReactNode` | — | Replaces the initials avatar (`#avatar`). |
| `rank` | `number \| string` | — | Position in a fixed 20px column. Leave it out when the list is not ranked. |
| `top` | `boolean` | `false` | First place: the numeral takes `--accent`. |
| `status` | `EcoDataBadge` | — | State badge at the end; or the #badge slot. |
| `badge` | `ReactNode` | — | Replaces the status badge (`#badge`). |
| `selectable` | `boolean` | `false` | Render as a `<button class="lbrl lbr">`. |
| `selected` | `boolean` | `false` | Render as a button (lbrl) in a rail that selects what the body shows; selected takes the violet tint. |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The selectable row was clicked. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The compact row a rail is made of: position, avatar, a name with one line of why it is here, and its state.

The position column is a fixed 20px so names align whether the rank is 1 or 12, and `lbr--top` puts the leader's numeral in `--accent` — the only thing distinguishing first place, because a whole highlighted row in a list of ten says less than one coloured numeral. Drop `lbr__p` entirely when the list is not ranked.

`lbr__h` is the row's justification: *why this row is in this list*. "Grade 9-B · 98.4%" earns its place; "Grade 9-B" does not. Keep it to one line — it truncates rather than wraps, and a rail is not where anyone reads two lines.

`lbrl` turns the whole row into a `<button>` without inheriting button chrome, for a rail that selects what the body shows. Selected takes `--brand-violet-tint`, the system's selection fill. For rows carrying several columns of data, or sortable ones, use `ListRow` or `Table` instead.
