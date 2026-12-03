# Icons

Group: Foundations · Docs: https://ecosphere.dev/docs/foundations/icons · Components: `EcoIcon`

RemixIcon 4.5.0, one set, drawn as a font and shipped with the system. Swapping one ri- name for another is the whole of adding an icon.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/foundations/icons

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
