# Tooltip

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/tooltip · Components: `EcoTooltip`

A short label beside a control with no visible text: the [data-tip] bubble as a component, wired to its trigger with aria-describedby.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/feedback/tooltip

## EcoTooltip

Tooltip — a short label for a control that has no visible text: what the icon does, or the shortcut. Wrap exactly one focusable element; it gets `aria-describedby` pointing at the bubble. Never put the control's only name in a tooltip (an icon button still needs its `aria-label`), never put anything to click inside one, and do not also set the trigger's own `tip`. Opens on hover after the same 400ms delay as `[data-tip]`, at once on keyboard focus; closes on mouseleave, blur and Escape (which it consumes, so a surrounding dialog stays open). The bubble is positioned against the inline wrapper, not teleported: pick a `placement` that stays clear of clipping containers. Like `[data-tip]`, the bubble is not shown on touch screens or below 1024px; the description still reaches assistive tech there.

**Vue** · `import { EcoTooltip } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | The tooltip text: a few words, no full stop ("Copy link"). The `content` slot overrides it. |
| `placement` | `EcoTooltipPlacement` | `"top"` | Side of the trigger the bubble opens on; `start` / `end` follow the writing direction. |
| `disabled` | `boolean` | `false` | Renders no bubble and removes the trigger's `aria-describedby`. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `content` | — |  |

**React** · `import { EcoTooltip } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | The tooltip text: a few words, no full stop ("Copy link"). `content` overrides it. |
| `placement` | `EcoTooltipPlacement` | `"top"` | Side of the trigger the bubble opens on; `start` / `end` follow the writing direction. |
| `disabled` | `boolean` | `false` | Renders no bubble and removes the trigger's `aria-describedby`. |
| `content` | `ReactNode` | — | Richer bubble content (a shortcut, a short emphasis); replaces `text` (the `#content` slot). |
| `children` | `ReactNode` | — | Exactly one focusable trigger. Its first element gets `aria-describedby` pointing at the bubble. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
