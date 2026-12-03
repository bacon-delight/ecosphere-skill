# Select

Group: Forms · Docs: https://ecosphere.dev/docs/forms/select · Components: `EcoSelect`

A single choice from a short list: a combobox trigger opening a listbox under it.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/select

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
