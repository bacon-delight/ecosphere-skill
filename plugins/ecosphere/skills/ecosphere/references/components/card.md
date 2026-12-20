# Card

Group: Layout · Docs: https://ecosphere.dev/docs/layout/card · Components: `EcoCard`

The resting surface: one border, --el-rest, and no lift on hover.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/card

## EcoCard

Card — the resting surface: `--el-rest` and nothing more, and it does not lift on hover. An optional head carries an eyebrow, a card title and a muted one-line subtitle on the left and controls on the right (`#actions`); the body holds the content. `#footer` sits after the body in `card__foot`, inset like the body (a button or link there is padded, laid out in a row). `flushFooter` drops that padding for a bar that brings its own (a pager bar). Keep the eyebrow to a short label: a sentence about the card is its subtitle.

**Vue** · `import { EcoCard } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Small caps label at the top of the head. |
| `title` | `string` | — | Card title (`card-title`). |
| `subtitle` | `string` | — | Muted one-line description under the title (`card__sub`). The `#subtitle` slot overrides it. |
| `as` | `"h2" \| "h3" \| "h4"` | `"h2"` | Heading level of the title. |
| `tag` | `string` | `"div"` | Element to render. |
| `flush` | `boolean` | `false` | Drop the body padding (`card__body--flush`) for tables, timetables and charts that run to the edge. A table, data table or task list straight inside drops its own frame and shares the card's. |
| `fill` | `boolean` | `false` | Grow to the bottom of the window when the page is short, for a screen that only shows this card (a log, a list); longer content grows past it as usual. |
| `bodyStyle` | `StyleValue` | `—` | Inline style on `card__body`, as the artifact uses for a chart under a stat head (`padding-top: 6px`). |
| `flushFooter` | `boolean` | `false` | Run the `#footer` edge to edge, with no padding, for a bar that brings its own (`EcoPagination form="bar"`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `eyebrow` | — |  |
| `title` | — |  |
| `subtitle` | — |  |
| `head` | — |  |
| `actions` | — |  |
| `default` | — |  |
| `footer` | — |  |

**React** · `import { EcoCard } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | — | Small caps label at the top of the head (text or a node). |
| `title` | `ReactNode` | — | Card title (`card-title`), text or a node. |
| `subtitle` | `ReactNode` | — | Muted one-line description under the title (`card__sub`), text or a node. |
| `as` | `"h2" \| "h3" \| "h4"` | `"h2"` | Heading level of the title. |
| `tag` | `ElementType` | `"div"` | Element to render. |
| `flush` | `boolean` | `false` | Drop the body padding (`card__body--flush`) for tables, timetables and charts that run to the edge. A table, data table or task list straight inside drops its own frame and shares the card's. |
| `fill` | `boolean` | `false` | Grow to the bottom of the window when the page is short, for a screen that only shows this card (a log, a list); longer content grows past it as usual. |
| `bodyStyle` | `CSSProperties` | `—` | Inline style on `card__body`, as the artifact uses for a chart under a stat head (`paddingTop: 6`). |
| `head` | `ReactNode` | — | More content under the eyebrow on the left of the head (a stat value). |
| `actions` | `ReactNode` | — | Controls on the right of the head: a link, a range picker, icon buttons. |
| `footer` | `ReactNode` | — | After the body, in `card__foot`: inset like the body, children in a row (a button or link). |
| `flushFooter` | `boolean` | `false` | Run the `footer` edge to edge, with no padding, for a bar that brings its own (`EcoPagination form="bar"`). |
| `children` | `ReactNode` | — | The body (`card__body`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
