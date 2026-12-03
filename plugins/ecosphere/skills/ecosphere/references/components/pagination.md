# Pagination

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/pagination · Components: `EcoPagination`

The range and total, an optional rows-per-page or go-to-page control, and the page row — in a full bar, a plain row, or prev / position / next.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/navigation/pagination

## EcoPagination

Pagination — paging for a table or a list: the range and total ("51–75 of 187"), an optional rows-per-page or go-to-page control, and the page row. `bar` sits inside a table or card footer, `row` under a list, `compact` is prev / position / next. At most seven page buttons, the rest elided with `pg--gap`; prev and next disable at the ends rather than disappear.

**Vue** · `import { EcoPagination } from "vue-ecosphere";`

**v-model:** `v-model:page` (`number`), `v-model:pageSize` (`number`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` (required) | `number` | — | Total number of items. |
| `form` | `EcoPaginationForm` | `"row"` | bar sits in a table or card footer; row under a list; compact is prev / position / next. |
| `pageSizes` | `number[]` | — | Rows-per-page choices; shows the `pager__size` select when set. |
| `jump` | `boolean` | `false` | Show the go-to-page field (`pager__jump`). |
| `prefix` | `string` | — | Text before the range, e.g. "Showing". |
| `sizeLabel` | `string` | `"Rows"` |  |
| `jumpLabel` | `string` | `"Go to"` |  |
| `page` | `number` | `1` | Current page, 1-based. |
| `pageSize` | `number` | `25` | Items per page. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:page` | `value: number` |  |
| `update:pageSize` | `value: number` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `count` | `{ from: number; to: number; total: number; page: number; pages: number; }` |  |

**React** · `import { EcoPagination } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` (required) | `number` | — | Total number of items. |
| `form` | `EcoPaginationForm` | `"row"` | bar sits in a table or card footer; row under a list; compact is prev / position / next. |
| `pageSizes` | `number[]` | — | Rows-per-page choices; shows the `pager__size` select when set. |
| `jump` | `boolean` | `false` | Show the go-to-page field (`pager__jump`). |
| `prefix` | `string` | — | Text before the range, e.g. "Showing". |
| `sizeLabel` | `string` | `"Rows"` | Labels of the two controls. |
| `jumpLabel` | `string` | `"Go to"` | Labels of the two controls. |
| `page` | `number` | `1` | Current page, 1-based (controlled; v-model:page). |
| `defaultPage` | `number` | — | Initial value when uncontrolled. Current page, 1-based. |
| `onPageChange` | `(page: number) => void` | — | Current page, 1-based. Clamped to the page count. |
| `pageSize` | `number` | `25` | Items per page (controlled; v-model:pageSize). |
| `defaultPageSize` | `number` | — | Initial value when uncontrolled. Items per page. |
| `onPageSizeChange` | `(pageSize: number) => void` | — | Items per page. Changing it keeps the first row the reader was on. |
| `renderCount` | `(scope: EcoPaginationCountScope) => ReactNode` | — | Replaces the range text in `pager__c`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
