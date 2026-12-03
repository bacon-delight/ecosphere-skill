# Button

Group: Actions · Docs: https://ecosphere.dev/docs/actions/button · Components: `EcoButton`

The one primary per region, with secondary, tertiary, danger and on-fill variants.

## Examples

### Variants

One filled button per region. A danger button is the destructive primary and counts as that one: its label names the consequence, never “OK”.

```vue
<EcoButton variant="primary" icon="add-line">New request</EcoButton>
<EcoButton>Browse all records</EcoButton>
<EcoButton variant="tertiary">Cancel</EcoButton>
<EcoButton variant="danger" icon="delete-bin-line">Delete request</EcoButton>
```

### Small

For actions inside rows, cards and toolbars.

```vue
<EcoButton variant="primary" size="sm">View activity</EcoButton>
<EcoButton variant="danger" size="sm">Revoke access</EcoButton>
```

### Disabled

Always pair a disabled control with text that says why.

```vue
<EcoButton variant="primary" icon="add-line" disabled>New request</EcoButton>
```

### On fill

Only on the hero wash: a white button and a glass ghost.

```vue
<div class="hero__cta">
  <EcoButton variant="onfill" icon-end="arrow-right-line">Message them</EcoButton>
  <EcoButton variant="ghostfill">Browse all records</EcoButton>
</div>
```

## EcoButton

Button — one `primary` (or `danger`) per region; everything else secondary, tertiary or an icon button. `onfill` / `ghostfill` sit on the hero wash only. Name the consequence on a destructive button: "Delete request", never "OK".

`import { EcoButton } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"danger" \| "secondary" \| "primary" \| "tertiary" \| "onfill" \| "ghostfill"` | `"secondary"` | Visual weight. One primary (or danger) per region. |
| `size` | `"md" \| "sm"` | `"md"` | Small buttons sit inside rows and cards. |
| `wide` | `boolean` | `false` | Fill the container width. |
| `icon` | `string` | — | Leading RemixIcon name. |
| `iconEnd` | `string` | — | Trailing arrow-style icon (rendered with the `arr` nudge). |
| `label` | `string` | — | Text label; the default slot overrides it. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Native button type. |
| `disabled` | `boolean` | `false` | Pair with text that explains why. |
| `href` | `string` | — | Render as a link. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
