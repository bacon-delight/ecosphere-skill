# Source row

Group: Data display · Docs: https://ecosphere.dev/docs/data/source-row · Components: `EcoSourceRow`

A document the system has ingested: a spine, the title, its extent, and whether it is indexed yet.

## Examples

### The shelf a question bank draws on

A stack of spines reads as a shelf: how much a generated paper is actually drawing on. For a general file row, use ListRow.

Vue:

```vue
<EcoSourceRow title="NCERT Mathematics 9" extent="412 pages · chapters 1–12" :status="{ label: 'Indexed', tone: 'success' }" />
<EcoSourceRow title="RD Sharma Mathematics 9" extent="688 pages · chapters 1–25" :status="{ label: 'Indexed', tone: 'success' }" />
<EcoSourceRow title="School question bank 2024–26" extent="1,140 questions" :status="{ label: 'Indexing', tone: 'accent' }" />
<EcoSourceRow title="Board paper archive" :status="{ label: 'Not uploaded', tone: 'warning' }" />
```

React:

```tsx
<EcoSourceRow title="NCERT Mathematics 9" extent="412 pages · chapters 1–12" status={{ label: "Indexed", tone: "success" }} />
<EcoSourceRow title="RD Sharma Mathematics 9" extent="688 pages · chapters 1–25" status={{ label: "Indexed", tone: "success" }} />
<EcoSourceRow title="School question bank 2024–26" extent="1,140 questions" status={{ label: "Indexing", tone: "accent" }} />
<EcoSourceRow title="Board paper archive" status={{ label: "Not uploaded", tone: "warning" }} />
```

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

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A document the system has ingested: a spine, the title, its extent, and whether it is indexed yet.

The 30×38 spine is deliberately not an icon. A stack of them reads as a shelf, and a shelf tells a teacher at a glance how much a generated paper is actually drawing on — which is the thing they want to know before they trust it. Give the spine `ph` for a source with no cover, or bind a colour or an image to it.

`src__h` carries the extent — pages, chapters, question count — in tabular figures, because these get compared down the column. The badge carries the only state that matters: indexed, indexing, or not uploaded. A source that is not indexed cannot contribute, and saying so here saves explaining an empty result later.

For a general file or attachment row, use `ListRow`. This one is for sources a system reasons over.
