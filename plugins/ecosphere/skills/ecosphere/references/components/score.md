# Score

Group: Data display · Docs: https://ecosphere.dev/docs/data/score · Components: `EcoScore`

Match score pill on the six-step scale, sc1 (best) to sc6.

## Examples

### Scale

The step is yours to choose from the figure; the colour never travels without it.

Vue:

```vue
<EcoScore :level="1" :value="95" />
<EcoScore :level="2" :value="92" />
<EcoScore :level="3" :value="89" />
<EcoScore :level="4" :value="72" />
<EcoScore :level="5" :value="61" />
<EcoScore :level="6" :value="48" />
```

React:

```tsx
<EcoScore level={1} value={95} />
<EcoScore level={2} value={92} />
<EcoScore level={3} value={89} />
<EcoScore level={4} value={72} />
<EcoScore level={5} value={61} />
<EcoScore level={6} value={48} />
```

## EcoScore

Score — a match-score pill on the six-step scale, `sc1` (best) to `sc6`. Its figure always travels with the colour, so the state survives for anyone who cannot separate the hues.

**Vue** · `import { EcoScore } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` (required) | `ScoreLevel` | — | Step on the scale: 1 is the best match, 6 the weakest. |
| `value` | `string \| number` | — | The figure. A number is shown as a percentage; the default slot overrides it. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoScore } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` (required) | `ScoreLevel` | — | Step on the scale: 1 is the best match, 6 the weakest. |
| `value` | `number \| string` | — | The figure. A number is shown as a percentage; `children` override it. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
