# Menu

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/menu · Components: `EcoMenu`

A popup list anchored to the control that opened it: actions, a checklist, a single choice with a tick, or a long checklist under a fixed footer.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/feedback/menu

## EcoMenu

Menu — a popup list anchored to the control that opened it: actions, a checklist, a single choice with a tick, or a long checklist that scrolls under a fixed footer. Actions close the menu; checklist entries toggle without closing. A menu is never the only way to reach something the page needs often.

**Vue** · `import { EcoMenu } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`), `v-model:checked` (`(string \| number)[]`), `v-model:selected` (`string \| number`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EcoMenuItem[]` | `[]` | Entries; or use the default slot for hand-written `menu__opt` buttons. |
| `align` | `"left" \| "right"` | `"left"` | Align to the trigger's right edge (`menu--right`). |
| `wide` | `boolean` | `false` | 320px wide (`menu--wide`). |
| `scroll` | `boolean` | `false` | Long checklist that scrolls under a fixed `menu__foot` (`menu--scroll`). |
| `head` | `string` | — | Uppercase caption at the top (`menu__head`). |
| `label` | `string` | — | Accessible name when the trigger does not label the menu. |
| `open` | `boolean` | `false` |  |
| `checked` | `(string \| number)[]` | `[]` | Values of the checked `checkbox` entries. |
| `selected` | `string \| number` | — | Value of the chosen `radio` entry. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `update:selected` | `value: string \| number \| undefined` |  |
| `update:checked` | `value: (string \| number)[]` |  |
| `select` | `item: EcoMenuItem` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `trigger` | `{ attrs: { id: string; "aria-haspopup": "menu"; "aria-expanded": "true" \| "false"; "aria-controls": string; onClick: () => void; onKeydown: (e: KeyboardEvent) => void; }; open: boolean; toggle: () => void; }` |  |
| `head` | — |  |
| `default` | `{ close: (restore?: boolean) => void; }` |  |
| `foot` | `{ close: (restore?: boolean) => void; }` |  |

**Exposed**

| Name | Type |
| --- | --- |
| `show` | `(focus?: "none" \| "first" \| "last") => void` |
| `close` | `(restore?: boolean) => void` |
| `toggle` | `() => void` |

**React** · `import { EcoMenu } from "react-ecosphere";` · `ref` gives the `EcoMenuHandle`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EcoMenuItem[]` | `[]` | Entries; or use `children` for hand-written `menu__opt` buttons. |
| `align` | `"left" \| "right"` | `"left"` | Align to the trigger's right edge (`menu--right`). |
| `wide` | `boolean` | `false` | 320px wide (`menu--wide`). |
| `scroll` | `boolean` | `false` | Long checklist that scrolls under a fixed `menu__foot` (`menu--scroll`). |
| `head` | `ReactNode` | — | Uppercase caption at the top: a label renders `menu__head`; any other node replaces it (the `#head` slot, e.g. a `menu__who` block). |
| `label` | `string` | — | Accessible name when the trigger does not label the menu. |
| `open` | `boolean` | `false` | Whether the menu is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Open state (menu.is-open). Escape and an outside click close it; Escape returns focus to the trigger. |
| `onOpenChange` | `(open: boolean) => void` | — | Open state (menu.is-open). Escape and an outside click close it; Escape returns focus to the trigger. |
| `checked` | `MenuValue[]` | `[]` | Values of the checked `checkbox` entries (controlled; v-model:checked). |
| `defaultChecked` | `MenuValue[]` | — | Initial value when uncontrolled. Values of the checked `checkbox` entries. |
| `onCheckedChange` | `(checked: MenuValue[]) => void` | — | Values of the ticked checkbox entries. Checklist entries toggle without closing. |
| `selected` | `MenuValue` | — | Value of the chosen `radio` entry (controlled; v-model:selected). |
| `defaultSelected` | `MenuValue` | — | Initial value when uncontrolled. Value of the chosen `radio` entry. |
| `onSelectedChange` | `(selected: MenuValue) => void` | — | Value of the chosen radio entry (tick); choosing closes the menu. |
| `onSelect` | `(item: EcoMenuItem) => void` | — | An entry was chosen. |
| `renderTrigger` | `(scope: EcoMenuTriggerScope) => ReactNode` | — | The control that opens the menu (the `#trigger` slot): spread `attrs` on it. |
| `renderFoot` | `(scope: EcoMenuScope) => ReactNode` | — | `menu__foot` content (split layout unless `scroll`). |
| `children` | `ReactNode \| ((scope: EcoMenuScope) => ReactNode)` | — | Hand-written entries after `items`, or a function of `{ close }`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
