# Timetable

Group: Layout · Docs: https://ecosphere.dev/docs/layout/timetable · Components: `EcoTimetable`

A week as a fixed time gutter plus one absolutely-positioned column per day.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/timetable

## EcoTimetable

Timetable — a week as a fixed time gutter plus one absolutely-positioned column per day. Rows are 56px per period and an event is placed by its start and end time, so a double period is one element and a lesson that starts mid-period lands where it starts.
 Colour is the subject, not the state (`subj1`…`subj6`). A clash is not a colour: it is a glyph in the corner — warning for a soft clash, danger (`crit`) for one that cannot ship. `slots` are empty periods as dashed targets; break rows become a band across every day; the now-line is a 1px danger rule that never eats a click. Set `card` to wrap the grid in the artifact's flush card, with the legend under the card (or put it in a flush `EcoCard` yourself).

**Vue** · `import { EcoTimetable } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `days` (required) | `TimetableDay[]` | — | Day columns; today takes the tinted column and accent header. |
| `rows` (required) | `TimetableRow[]` | — | The periods and breaks, top to bottom; each is one 56px row. |
| `events` | `TimetableEvent[]` | `[]` | { day, start, end, title, hint?, subject? 1–6, warn?, crit?, now? }. Placed by time, so a double period is one element. |
| `slots` | `TimetableSlot[]` | `[]` | Empty periods as dashed targets ("+ Free"). |
| `now` | `TimetableNow \| null` | `null` | Draw the now-line. |
| `subjects` | `string[]` | `[]` | Subject names for the legend under the grid, in `subj1`…`subj6` order. |
| `card` | `boolean` | `false` | Wrap the grid in a flush card (`card` › `card__body`), the legend sitting under the card. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `select` | `event: TimetableEvent` |  |
| `slot` | `slot: TimetableSlot` |  |

**React** · `import { EcoTimetable } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `days` (required) | `TimetableDay[]` | — | Day columns; today takes the tinted column and accent header. |
| `rows` (required) | `TimetableRow[]` | — | The periods and breaks, top to bottom; each is one 56px row. |
| `events` | `TimetableEvent[]` | `[]` | { day, start, end, title, hint?, subject? 1–6, warn?, crit?, now? }. Placed by time, so a double period is one element. |
| `slots` | `TimetableSlot[]` | `[]` | Empty periods as dashed targets ("+ Free"). |
| `now` | `TimetableNow \| null` | `null` | Draw the now-line. |
| `subjects` | `string[]` | `[]` | Subject names for the legend under the grid, in `subj1`…`subj6` order. |
| `card` | `boolean` | `false` | Wrap the grid in a flush card (`card` › `card__body`), the legend sitting under the card. |
| `onSelect` | `(event: TimetableEvent) => void` | — | A lesson was pressed. |
| `onSlot` | `(slot: TimetableSlot) => void` | — | An empty slot was pressed. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
