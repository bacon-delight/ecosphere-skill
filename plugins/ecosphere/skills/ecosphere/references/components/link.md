# Link

Group: Actions · Docs: https://ecosphere.dev/docs/actions/link · Components: `EcoLink`

Inline text links: plain, underlined, and with a trailing arrow.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/actions/link

## EcoLink

Link — an inline text link: plain, underlined (`link--ul`), or with a trailing arrow that nudges on hover. Renders an `<a>` with `href`, otherwise a `<button>` for an in-page action ("Mark all as read"). Pass `to` to navigate through vue-router's RouterLink when the app has it installed.

**Vue** · `import { EcoLink } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Navigate to this URL (renders an anchor). Without it the link is a button. |
| `to` | `NavTarget` | — | A router destination: renders through RouterLink (an anchor with the resolved href that navigates client-side, `aria-current="page"` on the current page) when vue-router is installed; a string falls back to a plain link. |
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
| `to` | `NavTarget` | — | A router destination, passed as `to` to the `as` component (react-router's `Link`). Without `as`, a string `to` becomes the anchor's `href`. |
| `as` | `ElementType` | — | The link component for client-side routing, e.g. react-router's `Link` (with `to`) or Next.js's `Link` (with `href`). It receives the props the plain `<a>` gets and must render an `<a>`. Omit it for a plain anchor. |
| `label` | `string` | — | Text label; `children` override it. |
| `underline` | `boolean` | `false` | Underlined (`link--ul`). |
| `arrow` | `boolean` | `false` | Trailing arrow (`arr ri-arrow-right-line`). |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Native type when rendered as a button. |
| `disabled` | `boolean` | `false` | Disabled button, or an anchor with aria-disabled and no href. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
