# Checklist

Group: Data display · Docs: https://ecosphere.dev/docs/data/checklist · Components: `EcoChecklist`

Two thin rows that carry an audit trail: step for what was satisfied, bp for how a total was reached.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/checklist

## EcoChecklist

Checklist — two thin rows that carry an audit trail: `step` for what was satisfied (a tick disc when met, a cross under `step--miss` when not — never colour alone), and `bp` for how a total was reached: a named part, its arithmetic and its contribution.

**Vue** · `import { EcoChecklist } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `EcoChecklistStep[]` | — | One step per criterion or prerequisite. |
| `parts` | `EcoBreakdownPart[]` | — | The breakdown under a total. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoChecklist } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `EcoChecklistStep[]` | — | One step per criterion or prerequisite. |
| `parts` | `EcoBreakdownPart[]` | — | The breakdown under a total. |
| `children` | `ReactNode` | — | Further rows after the steps and parts. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
