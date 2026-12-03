# Key–value

Group: Data display · Docs: https://ecosphere.dev/docs/data/key-value · Components: `EcoKeyValue`

A real dl for the facts of one record: term in muted ink, value in primary.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/key-value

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
