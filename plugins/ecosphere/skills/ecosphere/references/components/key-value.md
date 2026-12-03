# Key–value

Group: Data display · Docs: https://ecosphere.dev/docs/data/key-value · Components: `EcoKeyValue`

A real dl for the facts of one record: term in muted ink, value in primary.

## Examples

### On its own

The label column hugs the longest term; a long value wraps inside its own column. Put num on figures so a column of them aligns.

Vue:

```vue
<EcoKeyValue :items="[
  { term: 'Seats', value: '1,012', num: true },
  { term: 'Students', value: '916', num: true },
  { term: 'Spare', value: '96', num: true },
  { term: 'Largest section', value: 'Grade 9-B · 44' },
]" />
```

React:

```tsx
<EcoKeyValue
  items={[
    { term: "Seats", value: "1,012", num: true },
    { term: "Students", value: "916", num: true },
    { term: "Spare", value: "96", num: true },
    { term: "Largest section", value: "Grade 9-B · 44" },
  ]}
/>
```

### Inside a card

In a card body, under an eyebrow naming the record.

Vue:

```vue
<script setup lang="ts">
import type { KeyValueItem } from "vue-ecosphere";

const admission: KeyValueItem[] = [
	{ term: "Applicant", value: "Aarav Nilesh Shah" },
	{ term: "Applying to", value: "Grade 6" },
	{ term: "Cycle", value: "2027–28", num: true },
	{ term: "Guardian", value: "Nilesh Shah · +91 98200 11234" },
	{ term: "Previous school", value: "St Xavier’s High School, Andheri — a name long enough to wrap onto a second line inside its own column" },
];
</script>

<template>
<div class="card">
  <div class="card__body">
    <p class="eyebrow">Admission record</p>
    <EcoKeyValue :items="admission" style="margin-top: 14px" />
  </div>
</div>
</template>
```

React:

```tsx
<div className="card">
  <div className="card__body">
    <p className="eyebrow">Admission record</p>
    <EcoKeyValue items={admission} style={{ marginTop: 14 }} />
  </div>
</div>
```

### Facts grid, with section headings

For a full record. A missing value is information: show the dash, never a blank dd or a dropped fact.

Vue:

```vue
<script setup lang="ts">
import type { KeyValueItem } from "vue-ecosphere";

const stock: KeyValueItem[] = [
	{ term: "Unit price", value: "24.90", num: true },
	{ term: "Units in stock", value: "1,284", num: true },
	{ term: "Reorder point", value: "300", num: true },
	{ term: "Warehouse", value: "North distribution centre, aisle 14, bay C" },
	{ term: "Last stocktake", value: "12 Nov 2026" },
	{ term: "Next delivery", value: null },
];
</script>

<template>
<EcoKeyValue grid title="Product" :items="[
  { term: 'Name', value: 'Ceramic pour-over kettle, 1.2 litre, matte stone glaze' },
  { term: 'SKU', value: 'SKU-CK12-STONE-0042-EU-RETAIL-2026-B', num: true },
  { term: 'Supplier', value: null },   // em dash + “Not recorded”
  { term: 'Fragile', value: true },    // “Yes”
]" />
<EcoKeyValue grid title="Stock and pricing" :items="stock" />
</template>
```

React:

```tsx
<EcoKeyValue
  grid
  title="Product"
  items={[
    { term: "Name", value: "Ceramic pour-over kettle, 1.2 litre, matte stone glaze" },
    { term: "SKU", value: "SKU-CK12-STONE-0042-EU-RETAIL-2026-B", num: true },
    { term: "Supplier", value: null }, // em dash + “Not recorded”
    { term: "Fragile", value: true },  // “Yes”
  ]}
/>
<EcoKeyValue grid title="Stock and pricing" items={stock} />
```

## EcoKeyValue

KeyValue — a real `<dl>` for the facts of one record: term muted, value primary. Plain `kv` for up to about six facts; `grid` (`kv--grid`) for a full record, term over value in columns. Empty values show a muted dash with "Not recorded" for screen readers — never a blank `dd`. Booleans read "Yes" or "No". Keep it to facts that are read, not edited.

**Vue** · `import { EcoKeyValue } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `KeyValueItem[]` | `[]` | The facts, already formatted. The default slot (raw `dt`/`dd`) overrides them. |
| `grid` | `boolean` | `false` | Facts grid (`kv--grid`). |
| `title` | `string` | — | Section heading (`kv__h`) above the list. |
| `as` | `"h2" \| "h3" \| "h4"` | `"h3"` | Heading level for `title`. |
| `emptyText` | `string` | `"Not recorded"` | Screen-reader words for an empty value. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoKeyValue } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `KeyValueItem[]` | `[]` | The facts, already formatted. `children` (raw `dt`/`dd`) override them. |
| `grid` | `boolean` | `false` | Facts grid (`kv--grid`). |
| `title` | `string` | — | Section heading (`kv__h`) above the list. |
| `as` | `"h2" \| "h3" \| "h4"` | `"h3"` | Heading level for `title`. |
| `emptyText` | `string` | `"Not recorded"` | Screen-reader words for an empty value. |
| `children` | `ReactNode` | — | Raw `dt`/`dd` pairs, in place of `items`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A real `<dl>` for the facts of a record: term in `--text-muted`, value in `--text-primary`.

The label column is `auto`, so it hugs the longest term rather than being guessed at, and the value column is `minmax(0,1fr)`, so a long value wraps inside its column instead of pushing the grid wider than the card holding it. That pair is the whole component; everything else follows from using the right element.

Use `num` on figures so a column of them aligns. Keep it to facts that are read, not edited — the moment a value needs changing in place it belongs in a form, or in a `Table` with a `tpick` cell.

Prefer it over a two-column table for a single record. A table implies rows you can sort and compare; a description list says these are the properties of one thing, and screen readers announce it that way.

## Facts grid

`kv kv--grid` lays a record's facts out in columns, term over value, for a record with more facts than a two-column list can show without running long.

You provide the facts, already formatted, and the section headings. The component provides the columns, the term-over-value pairing and the wrapping. The columns are `repeat(auto-fit,minmax(min(100%,220px),1fr))`, so a 900px card shows three and a 260px rail shows one, with no media query.

Markup. Wrap each `dt` and its `dd` in a `div`, which is valid inside `dl` and lets the grid place the pair as one cell. The term is `--text-muted` at 12px and the value `--text-primary` at 13px. The grid reads left to right, then down, so put the facts a reader looks for first.

- **Empty values.** Show an em dash and give screen readers words for it: `<dd class="kv__empty"><span aria-hidden="true">—</span><span class="sr">Not recorded</span></dd>`. `kv__empty` mutes the dash. Never leave a `dd` blank or drop the fact, because a missing value is information.
- **Booleans** read "Yes" or "No". Not a tick on its own, and never "true" or "false".
- **Long values and identifiers** wrap anywhere (`overflow-wrap:anywhere`), so an order number or a URL breaks inside its column instead of widening the card. Put `num` on identifiers and figures.
- **Section headings.** Put a heading with `kv__h` before each `dl`, at the level that fits the page (`h3` inside a card). A `kv__h` that follows a `kv` gets 24px above it. Group facts by what a reader is looking for ("Product", "Stock and pricing"), not by the table they came from.

Use the plain `kv` for up to about six facts, where the hugging label column reads fastest. Use `kv--grid` for a full record: a product, an order, an account. A screen reader announces each term with its value, in source order, exactly as for the plain list.
