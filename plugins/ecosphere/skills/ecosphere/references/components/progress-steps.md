# Progress steps

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/progress-steps · Components: `EcoProgressSteps`

The ordered steps of a long-running job, each with a state marker and badge; only the current step carries live counts. Replaces Stepper.

## Examples

### Running: the current step, with live counts

The live block stays in the DOM and changes its text, so screen readers announce it. The bar is drawn only from a real count.

Vue:

```vue
<EcoProgressSteps
  label="Catalogue import progress"
  :current="2"
  :steps="[
    { title: 'Upload the file' },
    { title: 'Read the pages' },
    { title: 'Extract prices',
      description: 'Find each product\'s price, unit and pack size, with the wording it came from.',
      count: '312 of 480 rows read', done: 312, total: 480,
      details: ['120 restored from saved progress', 'Working on: pages 19–24'] },
    { title: 'Review changes' },
    { title: 'Publish the price list' },
  ]"
  foot="Counts describe the current step. Earlier steps are inferred from the recorded stage, and no finish time is estimated."
/>
```

React:

```tsx
<EcoProgressSteps
  label="Catalogue import progress"
  current={2}
  steps={[
    { title: "Upload the file" },
    { title: "Read the pages" },
    { title: "Extract prices",
      description: "Find each product's price, unit and pack size, with the wording it came from.",
      count: "312 of 480 rows read", done: 312, total: 480,
      details: ["120 restored from saved progress", "Working on: pages 19–24"] },
    { title: "Review changes" },
    { title: "Publish the price list" },
  ]}
  foot="Counts describe the current step. Earlier steps are inferred from the recorded stage, and no finish time is estimated."
/>
```

### Stopped at a step

Vue:

```html
<!-- Stopped, waiting to retry and last reported are still the current step -->
{ title: 'Extract prices', state: 'error', count: '312 of 480 rows read', done: 312, total: 480,
  details: ['Page 21 could not be read. The rows read so far are saved.'] }
{ title: 'Extract prices', state: 'retry', … }   // with note="Waiting to retry from the last recorded step…"
{ title: 'Extract prices', state: 'stale', … }
```

React:

```tsx
// Stopped, waiting to retry and last reported are still the current step
{ title: "Extract prices", state: "error", count: "312 of 480 rows read", done: 312, total: 480,
  details: ["Page 21 could not be read. The rows read so far are saved."] }
{ title: "Extract prices", state: "retry", … }   // with note="Waiting to retry from the last recorded step…"
{ title: "Extract prices", state: "stale", … }
```

### Waiting to retry

### Last reported: no recent update

### Queued: not started yet

Every step is upcoming and none carries aria-current.

Vue:

```vue
<EcoProgressSteps :steps="steps" note-icon="hourglass-line"
  note="Waiting for a worker to start. Nothing has been read yet." />
```

React:

```tsx
<EcoProgressSteps steps={steps} noteIcon="hourglass-line"
  note="Waiting for a worker to start. Nothing has been read yet." />
```

### Unknown: steps not recorded

### Finished

### Horizontal: a five-step form

Complete steps link back to their own URL (through the router with `to`). An optional step the form lets people skip ahead to is `reachable` and links while upcoming. Below 640px only the current title shows.

Vue:

```vue
<EcoProgressSteps horizontal label="New price list" :current="step" :steps="[
  { title: 'Choose a supplier', to: { name: 'price-list-supplier' } },
  { title: 'Upload the catalogue', to: { name: 'price-list-upload' } },
  { title: 'Map the columns', to: { name: 'price-list-columns' } },
  { title: 'Check prices', to: { name: 'price-list-check' }, reachable: true },
  { title: 'Publish' },
]" />
```

React:

```tsx
<EcoProgressSteps horizontal label="New price list" as={Link} current={step} steps={[
  { title: "Choose a supplier", to: "/price-lists/new/supplier" },
  { title: "Upload the catalogue", to: "/price-lists/new/upload" },
  { title: "Map the columns", to: "/price-lists/new/columns" },
  { title: "Check prices", to: "/price-lists/new/check", reachable: true },
  { title: "Publish" },
]} />
```

## EcoProgressSteps

ProgressSteps — the ordered steps of a long-running job, each with a state marker and badge; only the current step carries its description and live counts. `horizontal` lays the list out as a compact numbered row for a multi-step form. It does not poll or infer anything: derive each state from what the job recorded, and never show a percentage it did not measure. Replaces the old Stepper. In the horizontal row, a complete step with `href` or `to` links back to its page, and so does an upcoming step marked `reachable`; `to` routes through vue-router's RouterLink when the app has it installed.

**Vue** · `import { EcoProgressSteps } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` (required) | `EcoStep[]` | — | { title, state?, description?, count?, done?, total?, details?, badge?, href?, to?, reachable? }. Only the current step shows description, count, bar and details. |
| `current` | `number` | `-1` | Index of the current step. Omit (or -1) when nothing has started: every step is upcoming. |
| `label` | `string` | — | Accessible name of the list ("Catalogue import progress"). |
| `horizontal` | `boolean` | `false` | Horizontal numbered row for a form (`steps--h`, wrapped in `nav`). |
| `note` | `string` | — | Explanation above the list (`steps__note`) when the markers cannot say it. |
| `noteIcon` | `string` | `"information-line"` |  |
| `foot` | `string` | — | Footnote under the list (`steps__foot`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `note` | — |  |
| `foot` | — |  |

**React** · `import { EcoProgressSteps } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` (required) | `EcoStep[]` | — | { title, state?, description?, count?, done?, total?, details?, badge?, href?, to?, reachable? }. Only the current step shows description, count, bar and details. |
| `current` | `number` | `-1` | Index of the current step. Omit (or -1) when nothing has started: every step is upcoming. |
| `label` | `string` | — | Accessible name of the list ("Catalogue import progress"). |
| `horizontal` | `boolean` | `false` | Horizontal numbered row for a form (`steps--h`, wrapped in `nav`). |
| `note` | `ReactNode` | `— / "information-line"` | Explanation above the list (`steps__note`) when the markers cannot say it: text or a node. |
| `noteIcon` | `string` | `"information-line"` | Explanation above the list when the markers cannot say it (#note slot). |
| `foot` | `ReactNode` | — | Footnote under the list (`steps__foot`): text or a node. |
| `as` | `ElementType` | — | Horizontal only: the link component for steps with a `to` (react-router's `Link`); such a step renders it with its `to`. Without `as`, a string `to` becomes the anchor's `href`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The ordered steps of a long-running job, each with a state marker and a state badge, where only the current step carries its description and live counts; `steps--h` lays the same list out as a compact numbered row for a multi-step form.

You provide the steps in order, each step's state, the current step's description and counts, and an explanation when nothing is running. The component provides a marker for every state, the connector between markers, the heading row with its badge, the live block with an optional `bar`, the explanatory note and the footnote. It does not poll or work anything out: derive each state from what the job actually recorded (see the rules below) and re-render as updates arrive.

Markup. `div.steps` holds an optional `steps__note`, the `ol.steps__list` and an optional `steps__foot`. Name the list with `aria-label`, or with `aria-labelledby` pointing at the visible heading. Each step is `li.steps__item` containing:

- `steps__mk`, the marker, with `aria-hidden="true"` and a RemixIcon for the state inside it;
- `steps__b`, holding `steps__top` (the title `steps__t` and a `badge`) and, on the current step only, the description `steps__d` and the live block `steps__live`.

States. Each one is a modifier on `steps__item`, an icon in the marker and a badge:

- **Complete.** `steps__item--done`, `ri-check-line` on `--success-tint`, `badge--neutral` "Complete". The connector below a complete step turns green.
- **Active.** `aria-current="step"`, `ri-loader-4-line` on `--accent` with an `--accent-tint` halo, `badge--accent` "In progress". The loader turns slowly and stands still under `prefers-reduced-motion`.
- **Upcoming.** No modifier: an empty ring, `badge--neutral` "Upcoming", and the title in `--text-secondary`.
- **Stopped.** `steps__item--stopped`, `ri-close-line` on `--danger-tint`, `badge--danger` "Stopped here".
- **Waiting to retry.** `steps__item--retry`, `ri-restart-line` in a `--warning` ring, `badge--warning` "Waiting to retry".
- **Last reported.** `steps__item--stale`, `ri-time-line` in a dashed ring, `badge--neutral` "Last reported". Use it when updates have stopped arriving and the counts shown may be out of date.
- **Unknown.** `steps__item--unknown`, `ri-question-line` in a dashed ring, `badge--quiet` "Not recorded".

Stopped, waiting to retry and last reported are still the current step. Keep `aria-current="step"`, the description and the counts on them; the modifier only swaps the accent marker for its own, so nothing looks active unless work is actually happening.

The live block. `steps__live` carries `aria-live="polite"`. Keep it in the DOM while its step is current and change its text, rather than inserting a new block, so screen readers announce the change. Inside it:

- `steps__n`, the count, in `--font-num` ("312 of 480 rows read");
- an optional `bar` from Meter with `aria-hidden="true"`, because the count already says the same thing. Leave it plain while active or last reported, `bar--bad` when stopped and `bar--warn` while waiting to retry;
- `steps__x` lines for anything else the step reported: work restored from saved progress, what is being worked on now, or why it stopped.

Update the text when the count changes, not on every heartbeat, and no more often than every few seconds, or the region becomes noise.

Keep it honest:

- Mark a step complete only when it comes before the recorded step. Never infer completion from a percentage or from elapsed time.
- Draw the bar only from a real count (done of total). Never show a percentage, a finish time or time remaining that the job did not measure.
- When updates stop, switch the current step from active to last reported. Keep its counts and drop the "Working on" line.
- When the recorded stage does not map to a known step, mark every step unknown and say so in a note, with the last reported task. Do not turn the last message into a completed step.

Explanations. `steps__note` (an icon and a sentence on `--surface-sunken`) sits above the list and explains what the markers cannot:

- **Queued, never started.** "Waiting for a worker to start." Every step is upcoming and none carries `aria-current`.
- **Queued again after a person retried it.** "Any saved work is restored when the next attempt starts." Do not show restored counts the new attempt may not have.
- **Waiting to retry.** "Waiting to retry from the last recorded step. Saved progress is restored when the retry starts." The step it stopped at keeps `steps__item--retry` and its counts.
- **Unknown.** "Step progress was not recorded for this run. Last reported task: …", with the task in `b`.

Put `steps__foot` under the list to say what the counts cover ("Counts describe the current step. Earlier steps are inferred from the recorded stage, and no finish time is estimated."), or, once finished, when it finished.

Horizontal. `steps--h` lays the list out in a row for a multi-step form or wizard: numbered markers, a check for complete steps (`steps__item--done`), the accent marker for the current step (`aria-current="step"`) and a number in an empty ring for upcoming steps. It has no badges, descriptions or live block. Wrap it in `nav` with an `aria-label`. Make each complete step a `steps__lnk` link to that step's own URL, so a person can go back to it, and add `<span class="sr"> (complete)</span>` inside the link because the check mark is hidden from assistive technology. Leave upcoming steps as plain text unless the form genuinely lets people skip ahead. Titles wrap to a second line when space runs short, and below 640px only the current title shows; the others stay available to screen readers. Keep titles to two or three words.

Use the vertical list for a job that runs for minutes or longer in named stages and that people come back to check, typically in a drawer or detail page. Use the horizontal row for a form split over three to seven steps. Do not use either for one quick action (use the button's busy state or a toast), for a single proportion (use Meter), for a history of dated events (use Timeline), or for sections a person can visit in any order (use Tabs).

Accessibility. The ordered list conveys position, so the numbers and markers are `aria-hidden`. The badge states each step's condition in words, so colour is never the only signal, and marker icons keep 3:1 against their ground. `aria-current="step"` marks the current step, as WAI-ARIA defines it for a step indicator. The live block is a polite live region; nothing in the vertical list takes focus. In the horizontal row, the links are ordinary links in a `nav` landmark and take the system focus ring.
