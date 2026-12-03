# Link

Group: Actions · Docs: https://ecosphere.dev/docs/actions/link · Components: `EcoLink`

Inline text links: plain, underlined, and with a trailing arrow.

## Examples

### With arrow

For “see more” exits at the end of a card or section.

```vue
<EcoLink href="#" arrow>View all</EcoLink>
```

### Button link

An action that changes the page, not the location, is a button styled as a link.

```vue
<EcoLink @click="markAllRead">Mark all as read</EcoLink>
```

### Underlined

Inside running text, where colour alone should not carry the link.

```vue
<EcoLink underline>See plans</EcoLink>
```

## EcoLink

Link — an inline text link: plain, underlined (`link--ul`), or with a trailing arrow that nudges on hover. Renders an `<a>` with `href`, otherwise a `<button>` for an in-page action ("Mark all as read").

**Vue** · `import { EcoLink } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Navigate to this URL (renders an anchor). Without it the link is a button. |
| `label` | `string` | — | Text label; the default slot overrides it. |
| `underline` | `boolean` | `false` | Underlined (`link--ul`). |
| `arrow` | `boolean` | `false` | Trailing arrow (`arr ri-arrow-right-line`). |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Native type when rendered as a button. |
| `disabled` | `boolean` | `false` | Disabled button, or an anchor with aria-disabled and no href. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoLink } from "react-ecosphere";` · `ref` gives the `HTMLButtonElement | HTMLAnchorElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Navigate to this URL (renders an anchor). Without it the link is a button. |
| `label` | `string` | — | Text label; `children` override it. |
| `underline` | `boolean` | `false` | Underlined (`link--ul`). |
| `arrow` | `boolean` | `false` | Trailing arrow (`arr ri-arrow-right-line`). |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Native type when rendered as a button. |
| `disabled` | `boolean` | `false` | Disabled button, or an anchor with aria-disabled and no href. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
