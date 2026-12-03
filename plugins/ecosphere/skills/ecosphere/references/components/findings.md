# Findings

Group: Data display · Docs: https://ecosphere.dev/docs/data/findings · Components: `EcoFindings`

A short list of observations beside a chart or a summary figure: a toned icon, one plain statement and an optional link to the rows behind it.

## Examples

### Beside a chart

The four tones, two with a link to their rows. Below about 900px, stack the chart and the findings.

Vue:

```vue
<EcoFindings :items="[
  { tone: 'danger', text: '**West** sales fell **18%** from April, the largest drop of any region.',
    link: { label: 'See 42 orders', href: '#west-orders' } },
  { tone: 'warning', text: '**6 orders** have no region recorded and are left out of these totals.',
    link: { label: 'See 6 orders', href: '#unassigned' } },
  { tone: 'success', text: 'Every region met its monthly target in March and April.' },
  { text: '**North** brings in 43.6% of revenue, about the same share as last quarter.' },
]" />
```

React:

```tsx
<EcoFindings
  items={[
    { tone: "danger", text: "**West** sales fell **18%** from April, the largest drop of any region.",
      link: { label: "See 42 orders", href: "#west-orders" } },
    { tone: "warning", text: "**6 orders** have no region recorded and are left out of these totals.",
      link: { label: "See 6 orders", href: "#unassigned" } },
    { tone: "success", text: "Every region met its monthly target in March and April." },
    { text: "**North** brings in 43.6% of revenue, about the same share as last quarter." },
  ]}
/>
```

### Compact, inside a card

Vue:

```vue
<script setup lang="ts">
import type { EcoFinding } from "vue-ecosphere";

const stock: EcoFinding[] = [
	{ tone: "danger", text: "**3 products** are out of stock with open orders.", link: { label: "See 3 rows", href: "#oos" } },
	{ tone: "warning", text: "**14 products** are below their reorder point." },
	{ tone: "success", text: "Counts match the last stocktake in all six warehouses." },
];
</script>

<template>
<EcoFindings compact label="Stock check findings" :items="stock" />
</template>
```

React:

```tsx
<EcoFindings compact label="Stock check findings" items={stock} />
```

### Compact, under a summary figure

## EcoFindings

Findings — a short list of observations set beside a chart or a summary figure: a toned icon, one plain statement and an optional link to the rows behind it. Each tone has its own icon shape and `sr` word, so it never rests on colour alone. Order problems first; keep it to five or fewer. `compact` drops the discs for use inside a card or under a KPI figure.

**Vue** · `import { EcoFindings } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoFinding[]` | — | { tone?, text, link? }. Wrap the figure that matters in **…** to set it in bold. Problems first; five or fewer. |
| `label` | `string` | `undefined` | Accessible name of the list. Default "Findings", unless a visible heading names it through an `aria-labelledby` you pass. |
| `compact` | `boolean` | `false` | Bare 16px icons and 13px statements, inside a card or under a KPI figure. |

**React** · `import { EcoFindings } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoFinding[]` | — | { tone?, text, link? }. Wrap the figure that matters in **…** to set it in bold. Problems first; five or fewer. |
| `label` | `string` | `undefined` | Accessible name of the list. Default "Findings", unless a passed `aria-labelledby` names it. |
| `compact` | `boolean` | `false` | Bare 16px icons and 13px statements, inside a card or under a KPI figure. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A short list of observations set beside a chart or a summary figure, each a toned icon, one plain statement and an optional link to the rows behind it.

You provide the findings, worked out from the data on screen, each with a tone, a statement and, where it helps, a link to the rows it is about. The component provides the row layout, the icon disc in each tone, the type and the link's place under its statement.

Markup. A `ul.findings` with an `aria-label` ("Findings") or a visible heading. Each `li.findings__row` holds:

- the icon, `i.findings__ico` with the tone's RemixIcon and `aria-hidden="true"`;
- `findings__b` with the statement in `p.findings__t`, starting with a `.sr` tone word;
- optionally `a.link.findings__a` under the statement, with an arrow (`ri-arrow-right-line arr`).

Tones. Set the tone on the row. Each tone has its own icon shape and its own word, so it never rests on colour alone:

| Row class | Icon | Shape | `.sr` word | Use for |
|---|---|---|---|---|
| `findings__row--danger` | `ri-error-warning-line` | circle with ! | "Problem:" | something wrong that needs action |
| `findings__row--warning` | `ri-alert-line` | triangle with ! | "Check:" | something to look at, possibly fine |
| `findings__row--success` | `ri-checkbox-circle-line` | circle with a tick | "Good:" | a check that passed |
| `findings__row` (neutral) | `ri-information-line` | circle with i | "Note:" | context, a trend or a share |

The icon sits on its tone's tint (`--danger-tint`, `--warning-tint`, `--success-tint`, or `--surface-sunken` for neutral) in the tone's colour. Keep to these four icons so a tone always looks the same from one panel to the next.

Statements. One sentence each, in plain words, with the figure that matters in `<b>`: "**West** sales fell **18%** from April, the largest drop of any region." Say what was found, not what to feel about it. Order the list by tone, problems first, and keep it to five or fewer; past that, the findings are a table of their own.

Link. "See 42 orders" opens the rows the finding is about, usually the table below filtered to them. Give the link `aria-describedby` pointing at its statement's `id`, so a screen reader lists "See 42 orders" with the reason, not as one of several identical links.

Compact. `findings--compact` drops the icon discs to bare 16px icons, tightens the gaps and sets the statement at 13px. Use it inside a card that already has a heading, or under a KPI figure. Use the default beside a chart, in a column of about 16rem or wider; below about 900px, stack the chart and the findings in one column.

When not to use it. A single message about the page or the data belongs in a `Notice`. Something the reader has just done belongs in a toast. A summary written as prose belongs in `insight`. Findings are a list of separate, checkable observations about the data on screen.

Accessibility. The list is a real `ul`, so a screen reader announces how many findings there are. The tone word is read before each statement, and the icon is hidden from assistive technology. The links are ordinary links in reading order, after their statements.
