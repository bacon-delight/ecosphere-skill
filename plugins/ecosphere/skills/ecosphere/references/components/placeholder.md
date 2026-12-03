# Placeholder

Group: Data display · Docs: https://ecosphere.dev/docs/data/placeholder · Components: `EcoPlaceholder`

A hatch for space that is empty, and the captioned viewport a scanned page sits in.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/placeholder

## EcoPlaceholder

Placeholder — the `ph` hatch for space that is empty (a book spine, an image slot), and with `caption` the `scan` viewport a scanned page sits in, captioned on an ink plate. A hatch reads as "nothing is here"; use `EcoSkeleton` for "something is loading". Put the page and question in the caption so a marker knows which sheet a cropped answer came from.

**Vue** · `import { EcoPlaceholder } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `string` | — | CSS width (e.g. "120px"). Omit to size it from the layout. |
| `height` | `string` | — | CSS height. |
| `radius` | `string` | — | CSS border radius, e.g. "var(--r-md)". |
| `caption` | `string` | — | Render the `scan` viewport with this caption ("Scanned sheet · page 2 of 4"). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoPlaceholder } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `string` | — | CSS width (e.g. "120px"). Omit to size it from the layout. |
| `height` | `string` | — | CSS height. |
| `radius` | `string` | — | CSS border radius, e.g. "var(--r-md)". |
| `caption` | `string` | — | Render the `scan` viewport with this caption ("Scanned sheet · page 2 of 4"). |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
