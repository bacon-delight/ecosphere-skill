# Timeline

Group: Data display · Docs: https://ecosphere.dev/docs/data/timeline · Components: `EcoTimeline`

A dated group with a tile, a heading pair and nested entries under a running rule — or an evidence trail from source to use.

## Examples

### Group

The group date on top spans its children, so nested entries repeat only their own span.

Vue:

```vue
<EcoTimeline :groups="[{
  when: 'Jun 2023 – Present · 3 yrs 2 mos',
  tile: 'v4',
  title: 'Version 4',
  heading: 'Generally available',
  entries: [
    { title: '4.12 — regional failover', span: 'Jul 2024 – Present · 2 yrs 1 mo',
      meta: ['Stable', 'All regions'],
      description: 'Traffic now drains to the nearest healthy region without a manual cutover.' },
    { title: '4.0 — first release', span: 'Jun 2023 – Aug 2023 · 3 mos',
      meta: ['Superseded', 'eu-west-1'],
      description: 'Initial cut, single region, behind a flag for the first six weeks.' },
  ],
}]" />
```

React:

```tsx
<EcoTimeline
  groups={[{
    when: "Jun 2023 – Present · 3 yrs 2 mos",
    tile: "v4",
    title: "Version 4",
    heading: "Generally available",
    entries: [
      { title: "4.12 — regional failover", span: "Jul 2024 – Present · 2 yrs 1 mo",
        meta: ["Stable", "All regions"],
        description: "Traffic now drains to the nearest healthy region without a manual cutover." },
      { title: "4.0 — first release", span: "Jun 2023 – Aug 2023 · 3 mos",
        meta: ["Superseded", "eu-west-1"],
        description: "Initial cut, single region, behind a flag for the first six weeks." },
    ],
  }]}
/>
```

### Evidence trail

Answers “where did this number come from?” for one value. Every dot is the same hollow ring: order here is cause and effect, not recency.

Vue:

```vue
<EcoTimeline
  variant="trail"
  label="Evidence for the price of a hex bolt, M8 × 40, box of 100"
  :stages="[
    { title: 'Supplier catalogue', status: { label: 'Source page', tone: 'neutral' },
      meta: ['spring-catalogue.pdf', 'Page 14', 'Row 22'],
      body: ['Listed as \'Hex bolt M8 × 40, zinc plated, box of 100\' at £12.40 a box.'],
      link: { label: 'Open the source page', href: '#source-page' } },
    { title: 'Extracted price', status: { label: 'Matched', tone: 'success' },
      values: [{ term: 'Price', detail: '£12.40' }, { term: 'Unit', detail: 'Box of 100' }],
      link: { label: 'Inspect the extraction', href: '#extraction' } },
    // …
  ]"
/>
```

React:

```tsx
<EcoTimeline
  variant="trail"
  label="Evidence for the price of a hex bolt, M8 × 40, box of 100"
  stages={[
    { title: "Supplier catalogue", status: { label: "Source page", tone: "neutral" },
      meta: ["spring-catalogue.pdf", "Page 14", "Row 22"],
      body: ['Listed as "Hex bolt M8 × 40, zinc plated, box of 100" at £12.40 a box.'],
      link: { label: "Open the source page", href: "#source-page" } },
    { title: "Extracted price", status: { label: "Matched", tone: "success" },
      values: [{ term: "Price", detail: "£12.40" }, { term: "Unit", detail: "Box of 100" }],
      link: { label: "Inspect the extraction", href: "#extraction" } },
    // …
  ]}
/>
```

### Evidence trail with a stage not assessed

Say why in the stage body, and that nearby values were not checked.

## EcoTimeline

Timeline — a dated group with a tile, a heading pair, and nested entries under a running rule: versions of a release, stages of a case, roles at an employer. `variant="trail"` turns it into an evidence trail: the stages a value passed through, source first, each with a heading, a status badge, its evidence and a link to that stage's source. Attributes (`class`, `style`, `aria-*`) land on the trail's `ol`, or on the plain `div` around the groups.

**Vue** · `import { EcoTimeline } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"group" \| "trail"` | `"group"` | Dated groups with nested entries, or an evidence trail (ol.tl.tl--trail). |
| `groups` | `EcoTimelineGroup[]` | — | Dated groups (variant "group"). Each renders its own `tl` block. |
| `stages` | `EcoTrailStage[]` | — | Stages in order, source first (variant "trail"). |
| `label` | `string` | — | Trail: names what is traced ("Evidence for the price of …"). |
| `level` | `2 \| 3 \| 4 \| 5` | `3` | Trail: heading level of each stage name. |

**React** · `import { EcoTimeline } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"group" \| "trail"` | `"group"` | Dated groups with nested entries, or an evidence trail (ol.tl.tl--trail). |
| `groups` | `EcoTimelineGroup[]` | — | Dated groups (variant "group"). Each renders its own `tl` block. |
| `stages` | `EcoTrailStage[]` | — | Stages in order, source first (variant "trail"). |
| `label` | `string` | — | Trail: names what is traced ("Evidence for the price of …"). |
| `level` | `2 \| 3 \| 4 \| 5` | `3` | Trail: heading level of each stage name. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The Timeline showcase page from the standalone version (`components/Data/Timeline/Timeline.html`): plain HTML with the system’s classes — copy the markup.

## Evidence trail

`tl--trail` turns the timeline into an evidence trail: the stages a value passed through, from its source to where it is used, in order on a 2px rail, each with a heading and status badge, a body and a link to that stage's source.

You provide the stages in order (source first), each stage's status, its evidence and where its link goes. The modifier provides the rail, the dot at each stage, the heading row, the body spacing and room for a `kv` list and a link. It reuses the timeline's `tl__sub`, `tl__dot`, `tl__st`, `tl__sh` and `tl__d`, and adds only `tl__top` for the heading row.

Markup. Use `ol.tl.tl--trail` with an `aria-label` that names what is being traced ("Evidence for the price of …"). Each stage is `li.tl__sub` containing:

- `tl__dot` with `aria-hidden="true"`;
- `tl__top`, holding the stage name as a heading, `h3.tl__st` or whatever level fits the page, and a `badge`;
- optionally `tl__sh`, a meta line such as file, page and row, separated by `<i aria-hidden="true"></i>` as elsewhere in the timeline;
- `tl__d` paragraphs for the evidence. In a trail they are not clamped to two lines;
- optionally `dl.kv` for the values found at that stage;
- `a.link` with a trailing `ri-arrow-right-up-line` (`aria-hidden="true"`) that opens the source.

Status badges. `badge--neutral` for a plain source ("Source page"), `badge--success` when the stage was checked and matches, `badge--warning` for a difference inside tolerance or one that needs a look, `badge--danger` for a mismatch, `badge--accent` for the stage that is live now ("Published"), and `badge--quiet` for "Not assessed".

When a stage was not assessed, say why in `tl__d`. If you list nearby values for context, say in the same place that they were not checked and are left out of any totals. When a stage has nothing to open, leave the link out rather than showing a disabled one.

The rail is `--border-strong` and runs the full height of every stage, the last included, so each stage's evidence reads as part of the trail. Unlike the grouped timeline, where the first entry is the latest and its dot is filled with `--accent`, every dot in a trail is the same hollow ring: order here is cause and effect, not recency.

Use it to answer "where did this number come from?" for one value, in a detail page or drawer. Do not use it for dated events (use the grouped timeline above) or for the progress of a running job (use ProgressSteps).

Accessibility. The ordered list carries the sequence, and the stage headings let screen-reader users jump from stage to stage. Write link text that names the destination ("Open the source page", "View the price list"), never a bare "View". The arrow is decorative. If a link opens a new tab, say so in its text or in a `.sr` span.
