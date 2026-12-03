# Icons

Group: Foundations · Docs: https://ecosphere.dev/docs/foundations/icons · Components: `EcoIcon`

RemixIcon 4.5.0, one set, drawn as a font and shipped with the system. Swapping one ri- name for another is the whole of adding an icon.

## Examples

### Using EcoIcon

The glyph inherits colour and size from its parent, so an icon never carries its own colour rule: 16px in a btn, 14px in a btn--sm, 18px in an iconbtn, 38px in an empty__ico. Give an icon-only control an aria-label. Never inline an SVG for an icon.

Vue:

```vue
<EcoIcon name="add-line" />                    <!-- decorative: aria-hidden -->
<EcoIcon name="error-warning-line" label="Warning" />  <!-- meaningful: role="img" -->

<!-- or the raw markup -->
<i class="ri-add-line" aria-hidden="true"></i>
```

React:

```tsx
<EcoIcon name="add-line" />                           {/* decorative: aria-hidden */}
<EcoIcon name="error-warning-line" label="Warning" /> {/* meaningful: role="img" */}

{/* or the raw markup */}
<i className="ri-add-line" aria-hidden="true"></i>
```

### Common names

A starting set. All 3,036 RemixIcon glyphs are available — select a tile to copy its name.

## EcoIcon

A RemixIcon glyph (the icon font ships with the stylesheet). Decorative by default; pass `label` to make it meaningful to assistive tech.

**Vue** · `import { EcoIcon } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | RemixIcon name without `ri-`, e.g. `"add-line"`. A full `"ri-add-line"` also works. |
| `label` | `string` | — | Accessible name. Omit for a decorative icon (`aria-hidden`). |

**React** · `import { EcoIcon } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `IconName` | — | RemixIcon name without `ri-`, e.g. `"add-line"`. A full `"ri-add-line"` also works. |
| `label` | `string` | — | Accessible name. Omit for a decorative icon (`aria-hidden`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
