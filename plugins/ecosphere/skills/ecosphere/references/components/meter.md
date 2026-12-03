# Meter

Group: Data display · Docs: https://ecosphere.dev/docs/data/meter · Components: `EcoMeter`

One proportion, in the two shapes a dashboard needs: a 6px bar and a 92px ring.

## Examples

### Bar — in a row, beside its figure

Attendance at 61% is a warning; 61% of the syllabus covered in October is not. Use state only where it means something.

Vue:

```vue
<EcoMeter :value="82" aria-label="Seats filled" />
<EcoMeter :value="94" state="ok" aria-label="Fees cleared" />
<EcoMeter :value="61" state="warn" aria-label="Papers set" />
<EcoMeter :value="28" state="bad" aria-label="Rooms mapped" />
```

React:

```tsx
<EcoMeter value={82} aria-label="Seats filled" />
<EcoMeter value={94} state="ok" aria-label="Fees cleared" />
<EcoMeter value={61} state="warn" aria-label="Papers set" />
<EcoMeter value={28} state="bad" aria-label="Rooms mapped" />
```

### Ring — leading a card

The ring is self-labelling: the figure sits in the middle.

Vue:

```vue
<EcoMeter form="ring" :value="91" label="Attendance" />
<EcoMeter form="ring" :value="96" state="ok" label="Fees cleared" />
<EcoMeter form="ring" :value="64" state="warn" label="Papers set" />
<EcoMeter form="ring" :value="31" state="bad" label="Rooms mapped" />
```

React:

```tsx
<EcoMeter form="ring" value={91} label="Attendance" />
<EcoMeter form="ring" value={96} state="ok" label="Fees cleared" />
<EcoMeter form="ring" value={64} state="warn" label="Papers set" />
<EcoMeter form="ring" value={31} state="bad" label="Rooms mapped" />
```

### Bar inside a list row

Down a list, the bar keeps a fixed share of the row so every bar lines up.

Vue:

```vue
<div class="lbr">
  <span class="lbr__b">
    <span id="g9d" class="lbr__n">Grade 9 · section D</span>
    <span class="lbr__h">38 of 42 seats</span>
  </span>
  <EcoMeter :value="90" aria-labelledby="g9d" />
</div>
```

React:

```tsx
<div className="lbr">
  <span className="lbr__b">
    <span id="g9d" className="lbr__n">Grade 9 · section D</span>
    <span className="lbr__h">38 of 42 seats</span>
  </span>
  <EcoMeter value={90} aria-labelledby="g9d" />
</div>
```

## EcoMeter

Meter — one proportion, as a 6px bar (one column of many: a table cell, beside a label, down a list) or a 92px ring (a single figure leading a card). Always paired with its figure. `state` colours the fill by state, not by value: use it only where high and low genuinely mean good and bad. The bar or ring is a `role="meter"` (0–100) for assistive tech; a ring is named by its `label`, and a bar needs an `aria-label` (or `aria-labelledby`) saying what it measures.

**Vue** · `import { EcoMeter } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `number` | — | Proportion, 0–100. |
| `form` | `MeterForm` | `"bar"` | Bar for one column of many; ring for a single figure leading a card. |
| `state` | `MeterState` | — | Colours the fill by state. Only where high and low genuinely mean good and bad. |
| `label` | `string` | — | Ring caption below the figure ("Attendance"); it also names the meter. |
| `showValue` | `boolean` | `true` | Show the figure beside a bar. Off only when the figure is printed elsewhere in the row. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoMeter } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `number` | — | Proportion, 0–100. |
| `form` | `MeterForm` | `"bar"` | Bar for one column of many; ring for a single figure leading a card. |
| `state` | `MeterState` | — | Colours the fill by state. Only where high and low genuinely mean good and bad. |
| `label` | `string` | — | Ring caption below the figure ("Attendance"); it also names the meter. |
| `showValue` | `boolean` | `true` | Show the figure beside a bar. Off only when the figure is printed elsewhere in the row. |
| `children` | `ReactNode` | — | Replaces the figure. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

One proportion, in the two shapes a dashboard needs: a 6px bar and a 92px ring.

Use the bar wherever the proportion is one column of many — inside a table cell, beside a label, down a list — and the ring where a single figure leads a card. Both are a filled arc over an unfilled track, and both take `--surface-sunken` for that track: the same "unfilled measure" grey the charts use behind a column, so a meter and a bar chart on the same page agree about what empty looks like.

The ring is one element. A `conic-gradient` supplies the arc and a `--surface` disc punches the middle out, so the value is a single custom property — `style="--v:91%"` — with no SVG, no arc maths and nothing to keep in sync. Put the figure in the `<b>`; at 92px it is legible and the ring is then self-labelling.

`--ok`, `--warn` and `--bad` colour the fill by state, not by value. Use them only where high and low genuinely mean good and bad: attendance at 61% is a warning, but 61% of the syllabus covered in October is not. Always pair a meter with its figure — a bar alone tells the reader the shape of a number they cannot read.
