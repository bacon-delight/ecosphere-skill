# Filter chips

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/filter-chips · Components: `EcoFilterChips`

One chip per filterable column, each opening its own menu: a checklist of options, a minimum and maximum, or one exact value.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/navigation/filter-chips

## EcoFilterChips

FilterChips — one chip per filterable column, each opening its own menu: a checklist of options, a minimum and maximum, or one exact value. An idle chip is the column name and a chevron; once it has a value it shows the column, the first value (cut to 15 characters), "+N" for the rest and a × that clears it. Keep the chips in the table's column order; "Clear filters" shows only while something is filtered.

**Vue** · `import { EcoFilterChips } from "vue-ecosphere";`

**v-model:** `v-model` (`EcoFilterValues`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filters` (required) | `EcoFilter[]` | — | { key, label, kind?: 'options' \| 'range' \| 'exact', options?, noun?, apply?, hint? }, in the table's column order. |
| `label` | `string` | `"Filters"` | Accessible name of the row ("Filter requests"). |
| `clearAllLabel` | `string` | `"Clear filters"` | The link after the last chip, shown only while something is filtered. |
| `modelValue` | `EcoFilterValues` | `{}` | Current values, keyed by filter key. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: EcoFilterValues` |  |
| `change` | `key: string, value: EcoFilterValue \| undefined` |  |

**React** · `import { EcoFilterChips } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filters` (required) | `EcoFilter[]` | — | { key, label, kind?: 'options' \| 'range' \| 'exact', options?, noun?, apply?, hint? }, in the table's column order. |
| `label` | `string` | `"Filters"` | Accessible name of the row ("Filter requests"). |
| `clearAllLabel` | `string` | `"Clear filters"` | The link after the last chip, shown only while something is filtered. |
| `value` | `EcoFilterValues` | `{}` | Current values, keyed by filter key (controlled; v-model). |
| `defaultValue` | `EcoFilterValues` | — | Initial value when uncontrolled. Current values, keyed by filter key. |
| `onChange` | `(values: EcoFilterValues) => void` | — | The values changed (every change, Clear filters included). |
| `onFilterChange` | `(key: string, value: EcoFilterValue) => void` | — | One filter changed (vue-ecosphere's `change` event). Clear filters calls it for each filter it clears. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
