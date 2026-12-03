# Checklist

Group: Data display · Docs: https://ecosphere.dev/docs/data/checklist · Components: `EcoChecklist`

Two thin rows that carry an audit trail: step for what was satisfied, bp for how a total was reached.

## Examples

### A mark scheme, one step per criterion

Vue:

```vue
<EcoChecklist :steps="[
  { label: 'Moment of inertia stated correctly · ½MR²', score: '1 / 1' },
  { label: 'Rolling condition applied · a = Rα', score: '1 / 1' },
  { label: 'Friction force derived from torque balance', met: false, score: '0 / 2' },
  { label: 'Numerical answer with units', score: '1 / 1' },
]" />
```

React:

```tsx
<EcoChecklist
  steps={[
    { label: "Moment of inertia stated correctly · ½MR²", score: "1 / 1" },
    { label: "Rolling condition applied · a = Rα", score: "1 / 1" },
    { label: "Friction force derived from torque balance", met: false, score: "0 / 2" },
    { label: "Numerical answer with units", score: "1 / 1" },
  ]}
/>
```

### A readiness check

One step per prerequisite: the same question — what did and did not pass.

Vue:

```vue
<EcoChecklist :steps="[
  { label: 'Class teacher assigned' },
  { label: 'Home room mapped' },
  { label: 'Timetable validated' },
  { label: 'Register not yet opened', met: false },
]" />
```

React:

```tsx
<EcoChecklist
  steps={[
    { label: "Class teacher assigned" },
    { label: "Home room mapped" },
    { label: "Timetable validated" },
    { label: "Register not yet opened", met: false },
  ]}
/>
```

### Breakdown under a total

Vue:

```vue
<EcoChecklist :parts="[
  { label: 'Section A · multiple choice', formula: '10 × 1', tag: 'Remember', value: 10 },
  { label: 'Section B · short answer', formula: '6 × 3', tag: 'Understand', value: 18 },
  { label: 'Section C · long answer', formula: '4 × 5', tag: 'Apply', value: 20 },
]" />
```

React:

```tsx
<EcoChecklist
  parts={[
    { label: "Section A · multiple choice", formula: "10 × 1", tag: "Remember", value: 10 },
    { label: "Section B · short answer", formula: "6 × 3", tag: "Understand", value: 18 },
    { label: "Section C · long answer", formula: "4 × 5", tag: "Apply", value: 20 },
  ]}
/>
```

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

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Two thin rows that carry an audit trail: `step` for what was satisfied, `bp` for how a total was reached.

`step` is a 17px disc per criterion — `--success-tint` when met, `--danger-tint` under `step--miss` when not — hairline-separated so a column reads as one list rather than as separate rows. It serves a mark scheme (one step per marking criterion, with the marks awarded) and a readiness check (one step per prerequisite) identically, because both answer the same question: what did and did not pass.

Never rely on the disc's colour alone. The glyph differs too — a tick against a cross — so the distinction survives for a viewer who cannot separate green from red, and the text says which criterion it is.

`bp` is the row underneath a total: a named part, its arithmetic and its contribution. Showing `10 × 1` beside the 10 is what makes a computed figure checkable by hand, which is the difference between a mark a teacher will sign and one they will re-derive on paper.
