# Button

Group: Actions · Docs: https://ecosphere.dev/docs/actions/button · Components: `EcoButton`

The one primary per region, with secondary, tertiary, danger and on-fill variants.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/actions/button

## EcoButton

Button — one `primary` (or `danger`) per region; everything else secondary, tertiary or an icon button. `onfill` / `ghostfill` sit on the hero wash only. Name the consequence on a destructive button: "Delete request", never "OK". While its action runs, set `loading`: the leading icon becomes a spinner, the label stays (so the width barely moves), the variant keeps its colour and clicks are ignored. Pass `to` to navigate through vue-router's RouterLink when the app has it installed, or `href` for a plain link.

**Vue** · `import { EcoButton } from "vue-ecosphere";`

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
| `loading` | `boolean` | `false` | The action is running: a spinner replaces the leading icon, `aria-busy` and `aria-disabled` are set, and clicks (and form submits) are ignored. The button keeps its variant colour (`is-loading`) and its focus. An `href` button renders as a button meanwhile. |
| `href` | `string` | — | Render as a link. |
| `to` | `NavTarget` | — | A router destination: renders through RouterLink (an anchor with the resolved href that navigates client-side, `aria-current="page"` on the current page) when vue-router is installed; a string falls back to a plain link. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoButton } from "react-ecosphere";` · `ref` gives the `HTMLButtonElement | HTMLAnchorElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "tertiary" \| "danger" \| "onfill" \| "ghostfill"` | `"secondary"` | Visual weight. One primary (or danger) per region. |
| `size` | `"md" \| "sm"` | `"md"` | Small buttons sit inside rows and cards. |
| `wide` | `boolean` | `false` | Fill the container width. |
| `icon` | `IconName` | — | Leading RemixIcon name. |
| `iconEnd` | `IconName` | — | Trailing arrow-style icon (rendered with the `arr` nudge). |
| `label` | `string` | — | Text label; `children` override it. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Native button type. |
| `disabled` | `boolean` | `false` | Pair with text that explains why. |
| `loading` | `boolean` | `false` | The action is running: a spinner replaces the leading icon, `aria-busy` and `aria-disabled` are set, and clicks (and form submits) are ignored. The button keeps its variant colour (`is-loading`) and its focus. An `href` button renders as a button meanwhile. |
| `href` | `string` | — | Render as a link. |
| `to` | `NavTarget` | — | A router destination, passed as `to` to the `as` component (react-router's `Link`). Without `as`, a string `to` becomes the anchor's `href`. A disabled or loading button still renders a `<button>`. |
| `as` | `ElementType` | — | The link component for client-side routing, e.g. react-router's `Link` (with `to`) or Next.js's `Link` (with `href`). It receives the props the plain `<a>` gets (`className`, `href` or `to`, `onClick`, the ref, other attributes such as `aria-current`) and must render an `<a>`. Omit it for a plain anchor. |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | — |  |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
