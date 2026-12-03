# Skeleton

Group: Data display · Docs: https://ecosphere.dev/docs/data/skeleton · Components: `EcoSkeleton`

Loading placeholders that mirror the real layout, and the loading region that holds them.

## Examples

### Rows

Shape the skeleton like the content it stands in for: rows for a list.

Vue:

```vue
<EcoSkeleton shape="row" :count="3" />
```

React:

```tsx
<EcoSkeleton shape="row" count={3} />
```

### Bars

Bars for figures and text.

Vue:

```vue
<div style="display:flex;flex-direction:column;gap:10px">
  <EcoSkeleton width="120px" height="11px" />
  <EcoSkeleton width="72px" height="32px" />
  <EcoSkeleton shape="lines" :count="2" />
</div>
```

React:

```tsx
<div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
  <EcoSkeleton width="120px" height="11px" />
  <EcoSkeleton width="72px" height="32px" />
  <EcoSkeleton shape="lines" count={2} />
</div>
```

### Loading a view

One role="status" per loading region, named with what is loading. Set aria-busy on the region being replaced, and show exactly one of loading, error, empty or content at a time.

Vue:

```vue
<div aria-busy="true">
  <EcoSkeleton shape="row" :count="3" heading label="Loading invoices…" />
</div>
```

React:

```tsx
<div aria-busy="true">
  <EcoSkeleton shape="row" count={3} heading label="Loading invoices…" />
</div>
```

### Inside a card

loading--inline drops the padding and starts with a visible line saying what is loading, so no hidden status text is needed.

Vue:

```vue
<div class="card__body" aria-busy="true">
  <EcoSkeleton layout="inline" label="Loading charges for this invoice…" height="32px" :count="3" />
</div>
```

React:

```tsx
<div className="card__body" aria-busy="true">
  <EcoSkeleton layout="inline" label="Loading charges for this invoice…" height="32px" count={3} />
</div>
```

### One line, in a form

40px high, so it occupies the space of the control it stands in for.

```vue
<EcoSkeleton layout="line" label="Loading cost centres…" />
```

## EcoSkeleton

Skeleton — loading placeholders shaped like the content they stand in for: rows for a list, bars for a table, a block for a chart. A grey box reads as "something is loading"; use `EcoPlaceholder` (a hatch) for space that is simply empty.
 Give it a `label` to make it the loading region itself (`loading`, `role="status"`): `layout="block"` for a view or panel (with a hidden status line), `"inline"` inside a card or drawer section (with a visible `body-sm` line), `"line"` for one form field's options. Set `aria-busy="true"` on the region whose content is being replaced.

**Vue** · `import { EcoSkeleton } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `SkeletonShape` | `"bar"` | Rows for a list, bars for a table, lines for text. |
| `count` | `number` | `1` | Rows (`row`), lines (`lines`) or bars (`bar`) to draw. |
| `width` | `string` | — | CSS width of a `bar` or `circle`. |
| `height` | `string` | — | CSS height of a `bar` or `circle`. |
| `onfill` | `boolean` | `false` | On a filled ground (`skel--onfill`). |
| `label` | `string` | — | What is loading ("Loading invoices…"). Wraps the shapes in a `loading` status region. |
| `layout` | `SkeletonLayout` | `"block"` | Whole region (hidden status text), inside a card or section (visible body-sm line), or one form field. |
| `heading` | `boolean` | `false` | In a `block` layout, lead with a 24px heading bar about 35% wide. |

**React** · `import { EcoSkeleton } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `SkeletonShape` | `"bar"` | Rows for a list, bars for a table, lines for text. |
| `count` | `number` | `1` | Rows (`row`), lines (`lines`) or bars (`bar`) to draw. |
| `width` | `string` | — | CSS width of a `bar` or `circle`. |
| `height` | `string` | — | CSS height of a `bar` or `circle`. |
| `onfill` | `boolean` | `false` | On a filled ground (`skel--onfill`). |
| `label` | `string` | — | What is loading ("Loading invoices…"). Wraps the shapes in a `loading` status region. |
| `layout` | `SkeletonLayout` | `"block"` | Whole region (hidden status text), inside a card or section (visible body-sm line), or one form field. |
| `heading` | `boolean` | `false` | In a `block` layout, lead with a 24px heading bar about 35% wide. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
