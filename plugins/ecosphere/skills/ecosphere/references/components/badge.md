# Badge

Group: Data display · Docs: https://ecosphere.dev/docs/data/badge · Components: `EcoBadge`

Status badges with a dot — success, warning, danger, accent, neutral — plus a notification count, which is a quantity rather than a state.

## Examples

### Status

Status colour travels only through badge and score, and never alone: every badge carries its own text label, so the state survives for anyone who cannot separate the hues.

```vue
<EcoBadge tone="success">Resolved</EcoBadge>
<EcoBadge tone="warning">Awaiting review</EcoBadge>
<EcoBadge tone="danger">Failed</EcoBadge>
<EcoBadge tone="accent">Scheduled</EcoBadge>
<EcoBadge tone="neutral">Archived</EcoBadge>
```

### Notification count

Filled rather than tinted, no dot, tabular figures. Under two digits it is a 19px circle; past that it grows into a pill. Danger by default; accent or neutral when the count is informational.

Vue:

```vue
<EcoBadge :count="3" />
<EcoBadge :count="12" />
<EcoBadge :count="128" />
<EcoBadge :count="9" tone="accent" />
```

React:

```tsx
<EcoBadge count={3} />
<EcoBadge count={12} />
<EcoBadge count={128} />
<EcoBadge count={9} tone="accent" />
```

## EcoBadge

Badge — a status label with a dot (success, warning, danger, accent, neutral), or with `count` a notification count (`badge--notification`): filled, no dot, tabular figures. Status colour is never alone — every status badge carries its own text label. A count defaults to danger; pass `tone="accent"` or `"neutral"` when it is informational rather than urgent.

**Vue** · `import { EcoBadge } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `StatusTone` | `"neutral"` | Status tone. Status badges default to `neutral`; counts to the danger fill. |
| `label` | `string` | — | Text label; the default slot overrides it. |
| `count` | `string \| number` | — | Render a notification count instead of a status. |
| `max` | `number` | — | Cap the count, e.g. `99` shows "99+". |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoBadge } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `StatusTone` | `"neutral"` | Status tone. Status badges default to `neutral`; counts to the danger fill. |
| `label` | `string` | — | Text label; `children` override it. |
| `count` | `number \| string` | — | Render a notification count instead of a status. |
| `max` | `number` | — | Cap the count, e.g. `99` shows "99+". |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
