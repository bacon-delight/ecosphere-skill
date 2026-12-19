# Heatmap

Group: Charts · Docs: https://ecosphere.dev/docs/charts/heatmap · Components: `EcoHeatmap`

One amount across two categories, such as requests by weekday and hour: a grid of cells shaded on the chart ramp, with the row and column headers.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/charts/heatmap

## EcoHeatmap

Heatmap — one amount across two categories, such as requests by weekday and hour: a CSS grid of cells with the row and column headers, each cell shaded on the chart ramp in five steps. Step 0 (`--p0`) is zero; steps 1–4 (`--p2`…`--p5`) are the quartiles of the distinct values above zero, so a few busy hours never wash out the rest and a run of equal low counts never takes the top step. A missing value is a blank cell, never a zero. The grid is `role="grid"` and one tab stop: the arrow keys move between cells, Home and End to the ends of a row, Ctrl+Home and Ctrl+End to the first and last cell. The cell under the pointer or focus opens a ChartTooltip. Each cell is named "<row> <column>: <value>".

**Vue** · `import { EcoHeatmap } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` (required) | `string[]` | — | Row labels, top to bottom: "Mon"…"Sun". |
| `columns` (required) | `string[]` | — | Column labels, left to right: "0"…"23". |
| `values` (required) | `number[][]` | — | One row of values per row label, one value per column (`rows.length` × `columns.length`). |
| `ariaLabel` | `string` | `"Heatmap"` | Accessible name of the grid: "Requests by weekday and hour". |
| `format` | `ChartFormat` | — | Formats a value for the tooltip and each cell's label: `(v) => v + " requests"`. |

**React** · `import { EcoHeatmap } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` (required) | `string[]` | — | Row labels, top to bottom: "Mon"…"Sun". |
| `columns` (required) | `string[]` | — | Column labels, left to right: "0"…"23". |
| `values` (required) | `number[][]` | — | One row of values per row label, one value per column (`rows.length` × `columns.length`). |
| `ariaLabel` | `string` | `"Heatmap"` | Accessible name of the grid: "Requests by weekday and hour". |
| `format` | `ChartFormat` | — | Formats a value for the tooltip and each cell's label: `(v) => v + " requests"`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
