# Masthead

Group: Layout · Docs: https://ecosphere.dev/docs/layout/masthead · Components: `EcoMasthead`

The institution's name where a topbar would be, tall at rest and tightening into a navbar as the page scrolls.

## Examples

### Tightening on scroll

Scroll the pane. Over the first 96px the eyebrow collapses, the padding closes and the name drops to 16px. Page titles and actions belong in a PageHeader below it, inside the scroll.

Vue:

```vue
<!-- At the top of a page that scrolls the document: the stylesheet's scroll timeline does it all -->
<EcoMasthead eyebrow="Academic year 2026–27 · term 2" title="Ridgeview Public School" />

<!-- Inside a scrolling pane: point it at the scroller -->
<div ref="pane" style="height: 320px; overflow: auto">
  <EcoMasthead :scroller="pane" eyebrow="Academic year 2026–27 · term 2" title="Ridgeview Public School" />
  …
</div>
```

React:

```tsx
{/* At the top of a page that scrolls the document: the stylesheet's scroll timeline does it all */}
<EcoMasthead eyebrow="Academic year 2026–27 · term 2" title="Ridgeview Public School" />

{/* Inside a scrolling pane: point it at the scroller, kept in state so the masthead sees it */}
const [pane, setPane] = useState<HTMLDivElement | null>(null);

<div ref={setPane} style={{ height: 320, overflow: "auto" }}>
  <EcoMasthead scroller={pane} eyebrow="Academic year 2026–27 · term 2" title="Ridgeview Public School" />
  …
</div>
```

### States

At rest; the same header after 96px; a name longer than the header.

Vue:

```vue
<!-- rest and tight pin a state, so a static preview does not follow the page scroll -->
<EcoMasthead rest eyebrow="Academic year 2026–27 · term 2" title="Ridgeview Public School" />
<EcoMasthead tight title="Ridgeview Public School" />
<EcoMasthead rest eyebrow="Academic year 2026–27 · term 2" title="Sri Ramakrishna Vidyamandir Senior Secondary" />
```

React:

```tsx
{/* rest and tight pin a state, so a static preview does not follow the page scroll */}
<EcoMasthead rest eyebrow="Academic year 2026–27 · term 2" title="Ridgeview Public School" />
<EcoMasthead tight title="Ridgeview Public School" />
<EcoMasthead rest eyebrow="Academic year 2026–27 · term 2" title="Sri Ramakrishna Vidyamandir Senior Secondary" />
```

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

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The institution's name where a topbar would be, tall at rest and tightening into a navbar as the page scrolls.

An ERP belongs to one school, and the school's name is the piece of context that never changes — so it takes the place of the topbar rather than sitting beside it. At rest the masthead carries an eyebrow (year and term) over the name at 26px. Scrolling collapses the eyebrow, closes the padding and drops the name to 16px.

The tightening is a scroll timeline, not a scroll listener: four `@keyframes` driven by `animation-timeline:scroll(root)` over the first 96px. It costs no JavaScript and cannot desync from the scroll position the way a class toggle can. A browser without scroll-driven animation keeps the masthead open, which is the right fallback — a tall header wastes space, it does not break.

Put the year and term in `mast__eyebrow` and nothing else: it is the first thing to disappear, so anything you need at all times belongs elsewhere. The name truncates with an ellipsis rather than wrapping, because a two-line school name would fight the tightening. Page-level titles and actions belong in `PageHeader`, below the masthead and inside the scroll.
