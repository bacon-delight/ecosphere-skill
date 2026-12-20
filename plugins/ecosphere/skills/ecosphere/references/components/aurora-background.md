# AuroraBackground

Group: General · No docs page; API from the source at v1.13.1.

## EcoAuroraBackground

The Ecosphere landing background: three radial gradients drifting and rotating at co-prime periods so the pattern never visibly repeats. Same motion as the original v0 landing page, recoloured to the system's blues. Motion stops under `prefers-reduced-motion`. Place it inside a `position: relative` container.

**Vue** · `import { EcoAuroraBackground } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `colors` | `[string, string, string]` | `["29, 87, 166", "92, 151, 234", "130, 180, 251"]` | Three gradient colours as `r, g, b` triplets. Defaults to accent, p3 and p1. |
| `veil` | `number` | `0.55` | Opacity of the `--app-canvas` veil laid over the colour (0 = none). |

**React** · `import { EcoAuroraBackground } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `colors` | `[string, string, string]` | `["29, 87, 166", "92, 151, 234", "130, 180, 251"]` | Three gradient colours as `r, g, b` triplets. Defaults to accent, p3 and p1. |
| `veil` | `number` | `0.55` | Opacity of the `--app-canvas` veil laid over the colour (0 = none). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
