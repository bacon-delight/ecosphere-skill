# Divider

Group: Layout · Docs: https://ecosphere.dev/docs/layout/divider · Components: `EcoDivider`

A hairline between two runs of content on one surface, optionally naming the run below it.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/divider

## EcoDivider

Divider — a hairline between two runs of content that belong to the same surface. With a `label` it names the run below it ("Guardian details") in small caps, so it sits further from what came before than from what follows; keep the label to a few words. Between cards or page sections, use the section's own spacing instead of a rule. Set `first` when it opens its container (drops the top margin).

**Vue** · `import { EcoDivider } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Text set on the rule (`divider__t`); the default slot overrides it. Without either, a plain `<hr>`. |
| `align` | `"start" \| "center"` | `"start"` | Where the label sits: at the start of the rule (the usual case) or centred on it. |
| `first` | `boolean` | `false` | First thing in its container: drops the top margin (`divider--first`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoDivider } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Text set on the rule (`divider__t`); `children` override it. Without either, a plain `<hr>`. |
| `align` | `"start" \| "center"` | `"start"` | Where the label sits: at the start of the rule (the usual case) or centred on it. |
| `first` | `boolean` | `false` | First thing in its container: drops the top margin (`divider--first`). |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
