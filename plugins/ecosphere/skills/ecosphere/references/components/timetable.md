# Timetable

Group: Layout · Docs: https://ecosphere.dev/docs/layout/timetable · Components: `EcoTimetable`

A week as a fixed time gutter plus one absolutely-positioned column per day.

## Examples

### A week, with today, the now-line, a free slot and two clashes

Colour is the subject, not the state. A clash is a glyph in the corner — warning for a soft clash, danger for one that cannot ship.

Vue:

```vue
<script setup lang="ts">
import type { TimetableEvent, TimetableRow, TimetableSubject } from "vue-ecosphere";

const days = [
	{ label: "Mon", date: 14, today: true },
	{ label: "Tue", date: 15 },
	{ label: "Wed", date: 16 },
	{ label: "Thu", date: 17 },
	{ label: "Fri", date: 18 },
	{ label: "Sat", date: 19 },
];
const rows: TimetableRow[] = [
	{ label: "P1 · 8:00", start: "8:00", end: "8:50" },
	{ label: "P2 · 8:50", start: "8:50", end: "9:40" },
	{ label: "P3 · 9:40", start: "9:40", end: "10:30" },
	{ label: "10:30", start: "10:30", end: "10:50", break: true },
	{ label: "P4 · 10:50", start: "10:50", end: "11:40" },
	{ label: "P5 · 11:40", start: "11:40", end: "12:30" },
	{ label: "P6 · 12:30", start: "12:30", end: "13:20" },
	{ label: "P7 · 13:20", start: "13:20", end: "14:10" },
];
const SUBJECTS: Record<string, { subject?: TimetableSubject; hint: string }> = {
	Mathematics: { subject: 1, hint: "R. Menon · 9B-Home" },
	Physics: { subject: 2, hint: "S. Gupta · Lab 201" },
	English: { subject: 3, hint: "P. Nair · 9B-Home" },
	Biology: { subject: 4, hint: "A. Desai · Lab 112" },
	"Social science": { subject: 5, hint: "F. Qureshi · 9B-Home" },
	Chemistry: { subject: 6, hint: "K. Iyer · Lab 204" },
	Games: { hint: "Ground" },
};
type Cell = [number, string, ("warn" | "crit" | "now")?];
const week: Cell[][] = [
	[[0, "Mathematics"], [1, "English"], [2, "Physics", "now"], [4, "Chemistry", "crit"], [5, "Social science"], [6, "Biology"], [7, "Games"]],
	[[0, "English"], [1, "Physics"], [4, "Social science"], [6, "Games"], [7, "Mathematics"]],
	[[0, "Physics"], [2, "Chemistry"], [4, "Biology"], [5, "Games"], [6, "Mathematics", "warn"], [7, "English"]],
	[[1, "Chemistry"], [2, "Social science"], [4, "Games"], [5, "Mathematics"], [6, "English"], [7, "Physics"]],
	[[0, "Chemistry"], [1, "Social science"], [2, "Biology"], [4, "Mathematics"], [5, "English"], [6, "Physics"]],
	[[0, "Social science"], [1, "Biology"], [2, "Games"], [4, "English"], [5, "Physics"], [7, "Chemistry"]],
];
const events: TimetableEvent[] = week.flatMap((cells, day) =>
	cells.map(([row, title, flag]) => ({
		day,
		start: rows[row].start,
		end: rows[row].end,
		title,
		...SUBJECTS[title],
		warn: flag === "warn",
		crit: flag === "crit",
		now: flag === "now",
	})),
);
</script>

<template>
<EcoTimetable
  card
  :days="days"
  :rows="rows"
  :events="events"
  :slots="[{ day: 1, start: '11:40', end: '12:30' }]"
  :now="{ day: 0, time: '9:52' }"
  :subjects="['Mathematics', 'Physics', 'English', 'Biology', 'Social science', 'Chemistry']"
  @select="open"
  @slot="assign"
/>

// rows: one 56px row per period; a break is a band across every day
[
  { label: "P1 · 8:00", start: "8:00", end: "8:50" },
  …
  { label: "10:30", start: "10:30", end: "10:50", break: true },
  …
]
// events: placed by start and end, coloured by subject
[
  { day: 0, start: "8:00", end: "8:50", title: "Mathematics", hint: "R. Menon · 9B-Home", subject: 1 },
  { day: 0, start: "9:40", end: "10:30", title: "Physics", hint: "S. Gupta · Lab 201", subject: 2, now: true },
  { day: 0, start: "10:50", end: "11:40", title: "Chemistry", hint: "K. Iyer · Lab 204", subject: 6, crit: true },
  { day: 2, start: "12:30", end: "13:20", title: "Mathematics", hint: "R. Menon · 9B-Home", subject: 1, warn: true },
  …
]
</template>
```

React:

```tsx
<EcoTimetable
  card
  days={days}
  rows={rows}
  events={events}
  slots={[{ day: 1, start: "11:40", end: "12:30" }]}
  now={{ day: 0, time: "9:52" }}
  subjects={["Mathematics", "Physics", "English", "Biology", "Social science", "Chemistry"]}
  onSelect={open}
  onSlot={assign}
/>

// rows: one 56px row per period; a break is a band across every day
[
  { label: "P1 · 8:00", start: "8:00", end: "8:50" },
  …
  { label: "10:30", start: "10:30", end: "10:50", break: true },
  …
]
// events: placed by start and end, coloured by subject
[
  { day: 0, start: "8:00", end: "8:50", title: "Mathematics", hint: "R. Menon · 9B-Home", subject: 1 },
  { day: 0, start: "9:40", end: "10:30", title: "Physics", hint: "S. Gupta · Lab 201", subject: 2, now: true },
  { day: 0, start: "10:50", end: "11:40", title: "Chemistry", hint: "K. Iyer · Lab 204", subject: 6, crit: true },
  { day: 2, start: "12:30", end: "13:20", title: "Mathematics", hint: "R. Menon · 9B-Home", subject: 1, warn: true },
  …
]
```

### Double periods and mid-period starts

An event spans as many rows as its times cover, and one that starts mid-period lands where it actually starts.

Vue:

```vue
<script setup lang="ts">
import type { TimetableRow } from "vue-ecosphere";

const rows: TimetableRow[] = [
	{ label: "P1 · 8:00", start: "8:00", end: "8:50" },
	{ label: "P2 · 8:50", start: "8:50", end: "9:40" },
	{ label: "P3 · 9:40", start: "9:40", end: "10:30" },
	{ label: "10:30", start: "10:30", end: "10:50", break: true },
	{ label: "P4 · 10:50", start: "10:50", end: "11:40" },
	{ label: "P5 · 11:40", start: "11:40", end: "12:30" },
	{ label: "P6 · 12:30", start: "12:30", end: "13:20" },
	{ label: "P7 · 13:20", start: "13:20", end: "14:10" },
];
</script>

<template>
<EcoTimetable
  card
  :days="[{ label: 'Mon', date: 14 }, { label: 'Tue', date: 15 }]"
  :rows="rows"
  :events="[
    { day: 0, start: '8:00', end: '9:40', title: 'Chemistry practical', hint: 'K. Iyer · Lab 204', subject: 6 },
    { day: 1, start: '9:15', end: '10:30', title: 'Physics', hint: 'S. Gupta · Lab 201', subject: 2 },
  ]"
/>
</template>
```

React:

```tsx
<EcoTimetable
  card
  days={[{ label: "Mon", date: 14 }, { label: "Tue", date: 15 }]}
  rows={rows}
  events={[
    { day: 0, start: "8:00", end: "9:40", title: "Chemistry practical", hint: "K. Iyer · Lab 204", subject: 6 },
    { day: 1, start: "9:15", end: "10:30", title: "Physics", hint: "S. Gupta · Lab 201", subject: 2 },
  ]}
/>
```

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

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A week as a fixed time gutter plus one absolutely-positioned column per day.

Rows are 56px per period and an event is placed by `top` and `height`, so a double period is one element rather than two stacked ones and a lesson that starts mid-period lands where it actually starts. The day header and the time gutter are sticky, so they stay put while the grid scrolls sideways under them.

**Colour is the subject, not the state.** `subj1`…`subj6` each set three custom properties from one `--sc-n` family, so an event's dot, tint and border are a single decision and a seventh subject is one rule. The six are the score scale's blues and slates, so subjects differ in lightness and depth of blue rather than in hue, and the subject's name in `evt__t` is what identifies it. The dot before the title carries the colour at full strength, so the subject survives for a viewer who cannot separate the pale tints.

**A clash is not a colour.** It is a glyph in the corner of the event — `--warning` for a soft clash, `evt--crit` in `--danger` for one that cannot ship — because the tint is already spoken for by the subject, and because a conflict should be findable by scanning one shape rather than by comparing two shades.

`slot` is an empty period as a dashed target, which is what makes an unfilled timetable something you click rather than something you read. `ttbreak` is a non-teaching band across the row. The now-line is a 1px `--danger` rule with a dot and a tabular time, and it is `pointer-events:none`, so it never eats a click meant for the period underneath it.

This is renamed from the source design's `.cal`, which collides with the date picker's month grid — the one markup change an imported screen needs.
