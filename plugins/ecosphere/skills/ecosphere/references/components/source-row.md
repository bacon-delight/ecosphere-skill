# Source row

Group: Data display · Docs: https://ecosphere.dev/docs/data/source-row · Components: `EcoSourceRow`

A document the system has ingested: a spine, the title, its extent, and whether it is indexed yet.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/source-row

## EcoSourceRow

SourceRow — a document the system has ingested: a spine, the title, its extent, and whether it is indexed yet. A stack of spines reads as a shelf. For a general file or attachment row, use ListRow; this one is for sources a system reasons over.

**Vue** · `import { EcoSourceRow } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | The source’s name. |
| `extent` | `string` | `"—"` | Pages, chapters, question count — "412 pages · chapters 1–12". |
| `status` | `EcoDataBadge` | — | Indexed / Indexing / Not uploaded. |
| `coverColor` | `string` | — | Spine colour (any CSS colour or token). Without it or `coverImage` the spine is a `ph` placeholder. |
| `coverImage` | `string` | — | Spine image URL. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `badge` | — |  |

**React** · `import { EcoSourceRow } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | The source’s name. |
| `extent` | `string` | `"—"` | Pages, chapters, question count — "412 pages · chapters 1–12". |
| `status` | `EcoDataBadge` | — | Indexed / Indexing / Not uploaded. |
| `badge` | `ReactNode` | — | Replaces the status badge (`#badge`). |
| `coverColor` | `string` | — | Spine colour (any CSS colour or token). Without it or `coverImage` the spine is a `ph` placeholder. |
| `coverImage` | `string` | — | Spine image URL. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
