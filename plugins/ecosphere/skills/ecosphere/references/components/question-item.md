# Question item

Group: Data display · Docs: https://ecosphere.dev/docs/data/question-item · Components: `EcoQuestionItem`

A question as it appears in a paper or a marked script: number, question, marks, and what hangs off it.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/question-item

## EcoQuestionItem

QuestionItem — a question as it appears in a paper or a marked script: number, question, marks, and what hangs off it — `cite` chips for where it came from (an unattributed question is one a teacher has to verify), or Checklist steps as its mark scheme.

**Vue** · `import { EcoQuestionItem } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `number` (required) | `string \| number` | — | In a fixed 20px column; everything beneath indents to clear it. |
| `question` | `string` | — | The question prose; the default slot overrides it. |
| `marks` | `string \| number` | — | A number renders as "5 marks"; a string is shown as given. |
| `sources` | `string[]` | — | Provenance chips: "NCERT Physics 11 · ch 7.4". |
| `tag` | `string` | — | A neutral badge after the sources, e.g. the cognitive level "Apply". |
| `steps` | `EcoChecklistStep[]` | — | Mark scheme, one step per criterion with the marks awarded. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `footer` | — |  |

**React** · `import { EcoQuestionItem } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `number` (required) | `number \| string` | — | In a fixed 20px column; everything beneath indents to clear it. |
| `question` | `string` | — | The question; `children` override it. |
| `marks` | `number \| string` | — | A number renders as "5 marks"; a string is shown as given. |
| `sources` | `string[]` | — | Provenance chips: "NCERT Physics 11 · ch 7.4". |
| `tag` | `string` | — | A neutral badge after the sources, e.g. the cognitive level "Apply". |
| `steps` | `EcoChecklistStep[]` | — | Mark scheme, one step per criterion with the marks awarded. |
| `footer` | `ReactNode` | — | Content after everything else (`#footer`). |
| `children` | `ReactNode` | — | The question as rich content; overrides `question` (the default slot). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
