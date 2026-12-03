# Timeline

Group: Data display · Docs: https://ecosphere.dev/docs/data/timeline · Components: `EcoTimeline`

A dated group with a tile, a heading pair and nested entries under a running rule — or an evidence trail from source to use.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/timeline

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
