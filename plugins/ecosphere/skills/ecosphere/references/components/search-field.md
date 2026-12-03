# Search field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/search-field · Components: `EcoSearchField`

The page search bar and the compact finder with its filter.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/search-field

## EcoSearchField

SearchField — `search` is the full-width page bar; `finder` is the compact one that sits in a toolbar and carries its own filter button. The clear button shows only while there is a value. Enter emits `search`; Escape clears. Extra attributes (id, role, aria-*, listeners) go to the `<input>`, so the field can be the input of a combobox; `class` and `style` stay on the wrapper. A key handler you pass runs first: call `preventDefault()` to keep Enter or Escape for yourself.

**Vue** · `import { EcoSearchField } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"search" \| "finder"` | `"search"` | Full-width page bar, or the compact toolbar finder. |
| `placeholder` | `string` | — | What can be searched. |
| `label` | `string` | — | Accessible name of the input. |
| `clearLabel` | `string` | `"Clear search"` | Name and tooltip of the clear button. |
| `filter` | `boolean` | `true` | Finder only: show the filter button. |
| `filterActive` | `boolean` | — | Finder only: a filter is applied (`filb is-on`). |
| `filterLabel` | `string` | `"Filter"` | Accessible name of the filter button. |
| `filterOpen` | `boolean` | — | Finder only: the filter menu is open (`aria-expanded`). |
| `disabled` | `boolean` | — |  |
| `modelValue` | `string` | `""` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `filter` | — | Finder only: show the filter button (filb). |
| `search` | `value: string` |  |
| `clear` | — |  |
| `update:modelValue` | `value: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `filter` | — |  |

**Exposed**

| Name | Type |
| --- | --- |
| `focus` | `() => void \| undefined` |

**React** · `import { EcoSearchField } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"search" \| "finder"` | `"search"` | Full-width page bar, or the compact toolbar finder. |
| `placeholder` | `string` | — | What can be searched. |
| `label` | `string` | — | Accessible name of the input. |
| `clearLabel` | `string` | `"Clear search"` | Name and tooltip of the clear button. |
| `filter` | `boolean` | `true` | Finder only: show the filter button. |
| `filterActive` | `boolean` | `false` | Finder only: a filter is applied (`filb is-on`). |
| `filterLabel` | `string` | `"Filter"` | Accessible name of the filter button. |
| `filterOpen` | `boolean` | `false` | Finder only: the filter menu is open (`aria-expanded`). |
| `disabled` | `boolean` | — |  |
| `filterButton` | `ReactNode` | — | Finder only: replaces the filter button, e.g. with a menu trigger (vue-ecosphere's `#filter` slot). |
| `value` | `string` | `""` | The query (controlled; v-model). |
| `defaultValue` | `string` | — | Initial query when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The query changed (receives the value, not the event). |
| `onSearch` | `(value: string) => void` | — | Enter in the field. |
| `onClear` | `() => void` | — | The clear button (or Escape) emptied the field. |
| `onFilter` | `() => void` | — | The filter button was pressed. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
