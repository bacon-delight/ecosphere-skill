# List row

Group: Data display · Docs: https://ecosphere.dev/docs/data/list-row · Components: `EcoListRow`, `EcoListRows`

The workhorse row: star, avatar, title, subtitle and preview, a status badge, meta and an overflow button.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/list-row

## EcoListRow

ListRow — the workhorse list row: leading star toggle, avatar, a title/subtitle/preview block that truncates, a status badge, meta and an overflow button. Unread by default; `read` settles it back. Order inside the body is fixed: title, unread dot, subtitle, em-dash, preview — only the preview truncates.
 The title is the row's button: it takes Tab, Enter and Space, is described by the unread state, subtitle, status and time, and its hit area is stretched over the whole row in CSS. The row itself has no role and no handler, so its star and overflow buttons stay real buttons to a screen reader.

**Vue** · `import { EcoListRow } from "vue-ecosphere";`

**v-model:** `v-model:starred` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `preview` | `string` | — |  |
| `initials` | `string` | — | Avatar initials; the `#avatar` slot overrides it. |
| `read` | `boolean` | `false` | Settled (read) row. Unread rows show the dot and an `sr` "Unread". |
| `selected` | `boolean` | `false` | Selected row (`is-sel`). |
| `starrable` | `boolean` | `true` | Show the leading star toggle. |
| `status` | `EcoDataBadgeTone` | — | Status badge tone; pair with `statusLabel`, or use the `#badge` slot. |
| `statusLabel` | `string` | — |  |
| `statusDot` | `boolean` | `true` | Show the badge dot (the neutral "Archived" badge in the artifact has none). |
| `meta` | `string` | — | Time or date at the end of the row. |
| `moreButton` | `boolean` | `true` | Show the overflow button. |
| `moreExpanded` | `boolean` | — | `aria-expanded` of the overflow button while its menu is open. |
| `starred` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `open` | `event: MouseEvent \| KeyboardEvent` |  |
| `update:starred` | `value: boolean` |  |
| `more` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `avatar` | — |  |
| `title` | — |  |
| `subtitle` | — |  |
| `preview` | — |  |
| `badge` | — |  |
| `meta` | — |  |

**React** · `import { EcoListRow } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | The title. A string also names the star and overflow buttons ("Star Deploy request"); any other node renders as given (vue-ecosphere's `#title` slot), and the buttons are then named by their own word plus the title element (`aria-labelledby`). |
| `subtitle` | `ReactNode` | — | Second line part; a node renders as given (`#subtitle`). |
| `preview` | `ReactNode` | — | The part that truncates; a node renders as given (`#preview`). |
| `initials` | `string` | — | Avatar initials; `avatar` overrides it. |
| `avatar` | `ReactNode` | — | Replaces the initials avatar (`#avatar`). |
| `read` | `boolean` | `false` | Settled (read) row. Unread rows show the dot and an `sr` "Unread". |
| `selected` | `boolean` | `false` | Selected row (`is-sel`). |
| `starrable` | `boolean` | `true` | Show the leading star toggle. |
| `status` | `EcoDataBadgeTone` | — | Status badge tone; pair with `statusLabel`, or use `badge`. |
| `statusLabel` | `string` | — | Status badge; or use the #badge slot. |
| `statusDot` | `boolean` | `true` | Show the badge dot (the neutral "Archived" badge in the artifact has none). |
| `badge` | `ReactNode` | — | Replaces the status badge (`#badge`). |
| `meta` | `ReactNode` | — | Time or date at the end of the row; a node renders as given (`#meta`). |
| `moreButton` | `boolean` | `true` | Show the overflow button. |
| `moreExpanded` | `boolean` | `true / false` | `aria-expanded` of the overflow button while its menu is open. |
| `starred` | `boolean` | `false` | The star toggle (controlled; v-model:starred). |
| `defaultStarred` | `boolean` | — | Initial value when uncontrolled. The leading star toggle (aria-pressed). |
| `onStarredChange` | `(starred: boolean) => void` | — | The leading star toggle (aria-pressed). |
| `onOpen` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The row was opened: a click anywhere on it, or Enter / Space on its title button. The title button's hit area covers the row, so the event comes from that button. |
| `onMore` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The overflow button was clicked. Open a Menu from it. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoListRows

ListRows — the surface that holds a stack of `EcoListRow`s and owns their dividers. It is a size container: in a narrow card the rows drop the preview (720px and below) and stack (520px and below), as they do in a narrow window. It takes its width from its container.

**Vue** · `import { EcoListRows } from "vue-ecosphere";`

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoListRows } from "react-ecosphere";`

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
