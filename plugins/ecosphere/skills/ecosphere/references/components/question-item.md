# Question item

Group: Data display · Docs: https://ecosphere.dev/docs/data/question-item · Components: `EcoQuestionItem`

A question as it appears in a paper or a marked script: number, question, marks, and what hangs off it.

## Examples

### In a paper, with its provenance

Vue:

```vue
<EcoQuestionItem
  :number="3"
  :marks="5"
  question="A solid cylinder of mass 4 kg and radius 0.2 m rolls without slipping down a 30° incline. Find its linear acceleration and the frictional force acting on it."
  :sources="['NCERT Physics 11 · ch 7.4', 'Board 2023 · Q14']"
  tag="Apply"
/>
```

React:

```tsx
<EcoQuestionItem
  number={3}
  marks={5}
  question="A solid cylinder of mass 4 kg and radius 0.2 m rolls without slipping down a 30° incline. Find its linear acceleration and the frictional force acting on it."
  sources={["NCERT Physics 11 · ch 7.4", "Board 2023 · Q14"]}
  tag="Apply"
/>
```

### In a marked script, with its mark scheme

Vue:

```vue
<EcoQuestionItem
  :number="4"
  :marks="3"
  question="State the condition for rolling without slipping and explain why static friction does no work in this case."
  :steps="[
    { label: 'Rolling condition stated · v = Rω', score: '1 / 1' },
    { label: 'Point of contact identified as instantaneously at rest', score: '1 / 1' },
    { label: 'No displacement at the point of application', met: false, score: '0 / 1' },
  ]"
/>
```

React:

```tsx
<EcoQuestionItem
  number={4}
  marks={3}
  question="State the condition for rolling without slipping and explain why static friction does no work in this case."
  steps={[
    { label: "Rolling condition stated · v = Rω", score: "1 / 1" },
    { label: "Point of contact identified as instantaneously at rest", score: "1 / 1" },
    { label: "No displacement at the point of application", met: false, score: "0 / 1" },
  ]}
/>
```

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

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A question as it appears in a paper or in a marked script: number, question, marks, and what hangs off it.

The number column is a fixed 20px and everything beneath indents 32px to clear it, so the question, its mark scheme and its provenance all hang off one edge however long the numbering runs. Marks sit at the end of the top row in tabular figures, which is where someone totalling a paper looks.

Underneath goes one of two things. `qitem__f` carries `cite` chips — where the question came from, by book, chapter and past paper. That is the difference between a generated paper a teacher will sign and one they will re-derive themselves; an unattributed question is a question they have to verify. Or the footer carries `Checklist` steps as the mark scheme, one per criterion with the marks awarded, which is the same component doing the same job on the marking side.

Keep the question itself in a `<p>` with `text-wrap:pretty` — it is prose, often long, and it should not be allowed to leave one word on the last line of a five-mark question.
