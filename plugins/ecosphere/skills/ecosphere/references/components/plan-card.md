# Plan card

Group: Layout · Docs: https://ecosphere.dev/docs/layout/plan-card · Components: `EcoPlanCard`

The price card: eyebrow, promise, price, what is included, and one action.

## Examples

### Three plans, with the recommended one picked

The ring and the filled button point at the same card, and there is exactly one of each. The action sits on one baseline across cards of unequal length.

Vue:

```vue
<div class="cg cg--3">
  <EcoPlanCard
    eyebrow="Foundation"
    title="Practice that marks itself"
    price="₹499"
    period="/ month"
    :features="[
      'Daily practice set on the three weak strands',
      'Step-marked instantly, with the worked solution',
      'Weekly progress note to the guardian',
    ]"
  />
  <EcoPlanCard
    picked
    eyebrow="Guided"
    title="A teacher in the loop"
    price="₹1,299"
    period="/ month"
    action-label="Choose Guided"
    :features="[
      'Everything in Foundation',
      'Fortnightly review by the subject teacher',
      'Two live doubt sessions a month',
      'Report card annotated with what to do next',
    ]"
    @choose="choose('guided')"
  />
  <EcoPlanCard eyebrow="Board year" title="The last mile" price="₹2,499" period="/ month" :features="[…]" />
</div>
```

React:

```tsx
<div className="cg cg--3">
  <EcoPlanCard
    eyebrow="Foundation"
    title="Practice that marks itself"
    price="₹499"
    period="/ month"
    features={[
      "Daily practice set on the three weak strands",
      "Step-marked instantly, with the worked solution",
      "Weekly progress note to the guardian",
    ]}
  />
  <EcoPlanCard
    picked
    eyebrow="Guided"
    title="A teacher in the loop"
    price="₹1,299"
    period="/ month"
    actionLabel="Choose Guided"
    features={[
      "Everything in Foundation",
      "Fortnightly review by the subject teacher",
      "Two live doubt sessions a month",
      "Report card annotated with what to do next",
    ]}
    onChoose={() => choose("guided")}
  />
  <EcoPlanCard eyebrow="Board year" title="The last mile" price="₹2,499" period="/ month" features={[…]} />
</div>
```

## EcoPlanCard

PlanCard — a price card: eyebrow (what it is filed under), a promise as the title (what is being bought), the price with its period, what is included, and one action. `picked` marks the recommended plan with the selection ring and makes its button the one primary in the set — exactly one of each. Lead every list after the first with "Everything in <previous>". Lay several out in a `cg cg--3` grid; `plan__f` keeps the buttons on one baseline.

**Vue** · `import { EcoPlanCard } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Tier name ("Foundation"). |
| `title` (required) | `string` | — | The promise ("Practice that marks itself"). |
| `price` (required) | `string` | — | Price figure ("₹499"). |
| `period` | `string` | — | Period beside the price ("/ month"). |
| `features` | `string[]` | `[]` | What is included. The `features` slot overrides the list items. |
| `actionLabel` | `string` | `"Choose this plan"` | Button label. The `action` slot overrides the button. |
| `picked` | `boolean` | `false` | The recommended plan (`plan--pick`, primary button). |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `choose` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `features` | — |  |
| `action` | — |  |

**React** · `import { EcoPlanCard } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Tier name ("Foundation"). |
| `title` (required) | `string` | — | The promise ("Practice that marks itself"). |
| `price` (required) | `string` | — | Price figure ("₹499"). |
| `period` | `string` | — | Period beside the price ("/ month"). |
| `features` | `string[] \| ReactNode` | `[]` | What is included. An array of strings renders one checked `li` per entry; any other node (your own `<li>` elements) replaces the list items. |
| `actionLabel` | `string` | `"Choose this plan"` | Button label. The `action` node overrides the button. |
| `picked` | `boolean` | `false` | The recommended plan (`plan--pick`, primary button). |
| `action` | `ReactNode` | — | Replaces the button (inside `plan__f`). |
| `onChoose` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The plan's button was pressed. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The guardian-facing price card: eyebrow, promise, price, what is included, and one action.

The price is the largest figure on the page — `--font-num` at 32px — with the period beside it in `--text-muted`, so "₹499" and "/ month" are not weighted the same. Give the card a promise rather than a feature as its title: "Practice that marks itself" is what is being bought; "Foundation tier" is what it is filed under, which is why that goes in the eyebrow.

`plan__f` is `margin-top:auto`, so the action sits on one baseline across cards of unequal length. A row of price cards whose buttons do not line up looks broken however good each card is, and the feature lists will never be the same length.

`plan--pick` marks the recommended plan with a 3px `--brand-violet-tint` ring — the system's selection colour — rather than a heavier border, so the emphasis does not change the card's size and break the row. Pair it with the one `btn--primary` in the set: the ring and the filled button should point at the same card, and there should be exactly one of each.

Lead every list after the first with "Everything in <previous>". Repeating the inherited features triples the reading and hides the actual difference.
