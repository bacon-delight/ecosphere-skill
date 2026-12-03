# Pagination

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/pagination · Components: `EcoPagination`

The range and total, an optional rows-per-page or go-to-page control, and the page row — in a full bar, a plain row, or prev / position / next.

## Examples

### In a table footer

Say the range and the total, not just the page number. At most seven page buttons; the rest elide with a gap.

Vue:

```vue
<div class="dtable">
  …table…
  <div class="dtable__foot">
    <EcoPagination v-model:page="page" v-model:page-size="size" :total="187"
      :page-sizes="[10, 25, 50, 100]" form="bar" prefix="Showing" />
  </div>
</div>
```

React:

```tsx
<div className="dtable">
  …table…
  <div className="dtable__foot">
    <EcoPagination page={page} onPageChange={setPage} pageSize={size} onPageSizeChange={setSize} total={187}
      pageSizes={[10, 25, 50, 100]} form="bar" prefix="Showing" />
  </div>
</div>
```

### Full row

Change the rows per page: the reader stays on the rows they were reading.

Vue:

```vue
<EcoPagination v-model:page="page" v-model:page-size="size" :total="187"
  :page-sizes="[10, 25, 50, 100]" form="bar" />
```

React:

```tsx
<EcoPagination page={page} onPageChange={setPage} pageSize={size} onPageSizeChange={setSize} total={187}
  pageSizes={[10, 25, 50, 100]} form="bar" />
```

### Under a list

Prev and next disable at the ends rather than disappearing, so the row keeps its width.

Vue:

```vue
<EcoPagination v-model:page="page" :page-size="12" :total="44" />
```

React:

```tsx
<EcoPagination page={page} onPageChange={setPage} pageSize={12} total={44} />
```

### Compact

For a list with no numbers worth showing.

Vue:

```vue
<EcoPagination v-model:page="page" :page-size="25" :total="187" form="compact" />
```

React:

```tsx
<EcoPagination page={page} onPageChange={setPage} pageSize={25} total={187} form="compact" />
```

### With go-to-page

Type a page and press Enter.

Vue:

```vue
<EcoPagination v-model:page="page" :page-size="25" :total="187" form="bar" jump />
```

React:

```tsx
<EcoPagination page={page} onPageChange={setPage} pageSize={25} total={187} form="bar" jump />
```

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

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Paging for a table or a list: the count, an optional rows-per-page or go-to-page control, and the page row — in a full bar, a plain row, or prev / position / next.

You provide the range, the total, the current page and what each control does; the component provides the layout, the states and tabular figures that do not jitter as the numbers change. `pager--bar` drops the outer padding so it sits inside a `dtable__foot` or a card footer; the default row is for a list on the page; `pager--compact` is prev, position, next for a list with no numbers worth showing.

Say the range and the total in `pager__c` ("51–75 of 187"), not just the page number — the reader wants to know how much is left, and on a list the range is the answer. Keep at most seven page buttons and elide the rest with `pg--gap`; a row of twenty numbers is a scrollbar in disguise. Disable prev and next at the ends rather than hiding them, so the row does not change width as it is used. Offer rows-per-page only where the list is long enough for the choice to matter, and keep the page the reader is on when the size changes.
