# Leader row

Group: Data display · Docs: https://ecosphere.dev/docs/data/leader-row · Components: `EcoLeaderRow`

The compact row a rail is made of: position, avatar, a name with one line of why it is here, and its state.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/leader-row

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
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | — | The row was clicked (plain or selectable). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
