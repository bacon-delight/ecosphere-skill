# Account menu

Group: Layout · Docs: https://ecosphere.dev/docs/layout/account-menu · Components: `EcoAccountMenu`

The signed-in user in one compact row: avatar, name over a detail, and a menu of account actions.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/account-menu

## EcoAccountMenu

AccountMenu — the signed-in user's control for the `EcoAppShell` `#user` slot: one compact row (avatar, name over a muted detail, a chevron) that opens a menu of account actions. In the sidebar foot (`topbarStyle="none"`) the menu opens upward; in the rail only the avatar shows.

**Vue** · `import { EcoAccountMenu } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | The signed-in user's name. |
| `detail` | `string` | — | Second line: a role or an email. |
| `src` | `string` | — | Avatar photo URL, shown in place of the initials. |
| `initials` | `string` | — | Avatar initials; the first letters of the first two words of `name` by default. |
| `items` (required) | `EcoMenuItem[]` | — | Menu entries, as `EcoMenu` takes them. |
| `label` | `string` | `"Account, <name>"` | Accessible name of the button; `Account, <name>` by default. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `select` | `value: string \| number` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `head` | — |  |

**React** · `import { EcoAccountMenu } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | The signed-in user's name. |
| `detail` | `string` | — | Second line: a role or an email. |
| `src` | `string` | — | Avatar photo URL, shown in place of the initials. |
| `initials` | `string` | — | Avatar initials; the first letters of the first two words of `name` by default. |
| `items` (required) | `EcoMenuItem[]` | — | Menu entries, as `EcoMenu` takes them. |
| `label` | `string` | `"Account, <name>"` | Accessible name of the button; `Account, <name>` by default. |
| `onSelect` | `(value: string \| number) => void` | — | An entry was chosen: its `value`, or its `label` without one. |
| `head` | `ReactNode` | — | The menu's header (the `#head` slot). By default it shows the name and the detail. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
