# Masthead

Group: Layout · Docs: https://ecosphere.dev/docs/layout/masthead · Components: `EcoMasthead`

The institution's name where a topbar would be, tall at rest and tightening into a navbar as the page scrolls.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/masthead

## EcoMasthead

Masthead — the institution's name where a topbar would be: tall at rest, tightening into a navbar as the page scrolls (the eyebrow collapses, the padding closes, the name drops to 16px over the first 96px). Put the year and term in the eyebrow and nothing else — it is the first thing to disappear. The name truncates rather than wrapping.
 The stylesheet drives the tightening with a root scroll timeline. When the page scrolls inside a container instead (pass `scroller`), or the browser has no scroll-driven animation, the component drives the same keyframes from the scroll position.

**Vue** · `import { EcoMasthead } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Institution name (`mast__school`); the `#title` slot overrides it. |
| `eyebrow` | `string` | — | Year and term (`mast__eyebrow`). |
| `as` | `"h2" \| "h1" \| "p"` | `"h1"` | Heading level of the name. |
| `scroller` | `string \| HTMLElement \| null` | `null` | The element that scrolls, or a CSS selector for it. Omit for the document; set it when the masthead sits inside a scrolling pane. |
| `tight` | `boolean` | `false` | Pin the tightened state regardless of scroll. |
| `rest` | `boolean` | `false` | Pin the at-rest state regardless of scroll (a static preview of the tall header). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `eyebrow` | — |  |
| `title` | — |  |
| `default` | — |  |

**React** · `import { EcoMasthead } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Institution name (`mast__school`): text or a node. |
| `eyebrow` | `ReactNode` | — | Year and term (`mast__eyebrow`): text or a node. |
| `as` | `"h1" \| "h2" \| "p"` | `"h1"` | Heading level of the name. |
| `scroller` | `HTMLElement \| string \| null` | `null` | The element that scrolls, or a CSS selector for it. Omit for the document; set it when the masthead sits inside a scrolling pane. |
| `tight` | `boolean` | `false` | Pin the tightened state regardless of scroll. |
| `rest` | `boolean` | `false` | Pin the at-rest state regardless of scroll (a static preview of the tall header). |
| `children` | `ReactNode` | — | Content beside the name, inside `mast__in`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
