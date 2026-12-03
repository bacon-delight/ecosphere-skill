# Tabs

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/tabs · Components: `EcoTabs`

A row of views of one thing, the active one underlined in accent: page tabs across a screen, or section tabs inside a card.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/navigation/tabs

## EcoTabs

Tabs — a row of views of one thing, the active one underlined in `--accent`: page tabs across the top of a screen (`size="page"`), or section tabs inside a card or drawer. When every tab has an `href` or a `to` the row renders as links (`nav.tabs`, `aria-current`), for views worth a URL; otherwise it is a `tablist` that switches content in place with arrow keys. A `to` tab goes through vue-router's RouterLink when the app has it, and is current while its route is active. A count goes in `tab__n`; one that asks for attention (`notify`) is `badge--notification`.

**Vue** · `import { EcoTabs } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoTabItem[]` | — | { key, label, count?, notify?, icon?, href?, to?, disabled? }. notify renders the count as badge--notification (one tab per row at most). to is a vue-router destination: the tab renders through RouterLink and is current while its route is active (a nested view below it included); a string falls back to a plain link without the router. |
| `size` | `"page" \| "section"` | `"section"` | `page` for the screen's main views (`tabs--page`); `section` shares the width equally. |
| `label` | `string` | — | Accessible name of the row, e.g. "Views". |
| `modelValue` | `string` | — | Key of the active tab. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string \| undefined` |  |
| `change` | `key: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `panel` | `{ item: EcoTabItem; }` |  |

**React** · `import { EcoTabs } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoTabItem[]` | — | { key, label, count?, notify?, icon?, href?, to?, disabled? }. notify renders the count as badge--notification (one tab per row at most). to is a vue-router destination: the tab renders through RouterLink and is current while its route is active (a nested view below it included); a string falls back to a plain link without the router. |
| `size` | `"page" \| "section"` | `"section"` | `page` for the screen's main views (`tabs--page`); `section` shares the width equally. |
| `label` | `string` | — | Accessible name of the row, e.g. "Views". |
| `value` | `string` | `first tab` | Key of the active tab (controlled; v-model). Defaults to the first enabled tab. |
| `defaultValue` | `string` | — | Initial value when uncontrolled. Key of the active tab. |
| `onChange` | `(key: string) => void` | — | A tab was chosen (click, arrows, Home / End). |
| `renderPanel` | `EcoTabPanelRender \| Record<string, EcoTabPanelRender>` | — | The `tabpanel` under the row, for the active tab: one function for every tab (`#panel`), or a record of functions keyed by tab key (`#panel-<key>`). Without it no panel renders. |
| `as` | `ElementType` | — | The link component for tabs with a `to` (react-router's `Link`): each such tab renders it with the item's `to`. The router decides the current view: pass its tab's key as `value`. Without `as`, a string `to` becomes the anchor's `href`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
