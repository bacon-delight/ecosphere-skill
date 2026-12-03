# Page grid

Group: Layout · Docs: https://ecosphere.dev/docs/layout/page-grid · Components: `EcoPageGrid`, `EcoSection`

The four column shapes an ERP screen needs, and the section header that separates them.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/page-grid

## EcoPageGrid

PageGrid — the four column shapes a screen needs. `2` and `3` are auto-fit card grids that reflow without breakpoints; `rail` is a working column beside a fixed `--rail-w` rail; `studio` is the three-pane editor shape. All four stack to one column at 1240px.

**Vue** · `import { EcoPageGrid } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `PageGridLayout` | `"2"` | cg--2 and cg--3 auto-fit cards; cg--rail is a body beside a fixed --rail-w rail; cg--studio is three panes. All stack at 1240px. |
| `tag` | `string` | `"div"` | Element to render. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoPageGrid } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `PageGridLayout` | `"2"` | cg--2 and cg--3 auto-fit cards; cg--rail is a body beside a fixed --rail-w rail; cg--studio is three panes. All stack at 1240px. |
| `tag` | `ElementType` | `"div"` | Element to render. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoSection

Section — the section below the fold: a display-face heading with one link or control opposite it (`#action`), `--gap-section` clear of what came before.

**Vue** · `import { EcoSection } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `as` | `"h2" \| "h3" \| "h4"` | `"h3"` | Heading level of the title. |
| `tag` | `string` | `"section"` | Element to render. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `title` | — |  |
| `action` | — |  |
| `default` | — |  |

**React** · `import { EcoSection } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | The heading (`csec__t`): text or a node. |
| `as` | `"h2" \| "h3" \| "h4"` | `"h3"` | Heading level of the title. |
| `tag` | `ElementType` | `"section"` | Element to render. |
| `action` | `ReactNode` | — | One link or control opposite the heading. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
