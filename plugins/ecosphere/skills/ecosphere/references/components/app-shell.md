# App shell

Group: Layout · Docs: https://ecosphere.dev/docs/layout/app-shell · Components: `EcoAppShell`, `EcoNavItem`, `EcoNavSection`

Fixed sidebar, topbar and work area: the frame every Ecosphere screen sits in.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/layout/app-shell

## EcoAppShell

AppShell — the frame every screen sits in: a fixed sidebar, a topbar, and the work area between them. The brand lockup is type, not an asset: an accent tile with one letter, then the product name with its qualifier muted. Collapsing to the rail is a layout state (`data-rail` on `body`), not a theme. Below 1024px the sidebar becomes an off-canvas drawer opened from the topbar burger.

**Vue** · `import { EcoAppShell } from "vue-ecosphere";`

**v-model:** `v-model:rail` (`boolean`), `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `string` | `"Ecosphere"` | Product name in the lockup. |
| `brandSuffix` | `string` | — | Qualifier after the name, set in `--text-muted` ("Campus"). |
| `brandLetter` | `string` | — | Letter on the accent tile; defaults to the first letter of `brand`. |
| `where` | `string` | — | Where you are, in the topbar (`topbar__where`). The `#topbar` slot replaces it. |
| `sidebarLabel` | `string` | `"Main"` | Accessible name of the sidebar landmark. |
| `navLabel` | `string` | `"Primary"` | Accessible name of the primary navigation. |
| `contentTag` | `"main" \| "div"` | `"main"` | Element of the work area. `main` gives the screen its main landmark; pass `div` only when the default slot renders its own `<main>`, so there is never more than one. |
| `rail` | `boolean` | `false` | Collapsed to the rail. Mirrored onto `document.body` as `data-rail`. |
| `open` | `boolean` | `false` | The off-canvas drawer below 1024px. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:rail` | `value: boolean` |  |
| `update:open` | `value: boolean` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `brand` | — |  |
| `nav` | — |  |
| `sidebar-foot` | — |  |
| `topbar` | — |  |
| `topbar-end` | — |  |
| `default` | — |  |

**React** · `import { EcoAppShell } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `string` | `"Ecosphere"` | Product name in the lockup. |
| `brandSuffix` | `string` | — | Qualifier after the name, set in `--text-muted` ("Campus"). |
| `brandLetter` | `string` | — | Letter on the accent tile; defaults to the first letter of `brand`. |
| `where` | `string` | — | Where you are, in the topbar (`topbar__where`). `topbar` replaces it. |
| `sidebarLabel` | `string` | `"Main"` | Accessible name of the sidebar landmark. |
| `navLabel` | `string` | `"Primary"` | Accessible name of the primary navigation. |
| `contentTag` | `"main" \| "div"` | `"main"` | Element of the work area. `main` gives the screen its main landmark; pass `div` only when `children` render their own `<main>`, so there is never more than one. |
| `rail` | `boolean` | `false` | Collapsed to the rail (controlled; v-model:rail). Mirrored onto `document.body` as `data-rail`. |
| `defaultRail` | `boolean` | — | Initial value when uncontrolled. Collapsed to the rail. Mirrored onto `document.body` as `data-rail`. |
| `onRailChange` | `(rail: boolean) => void` | — | Collapse to the rail: puts data-rail on body (removed on unmount), which re-points --sidebar-w. |
| `open` | `boolean` | `false` | The off-canvas drawer below 1024px (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. The off-canvas drawer below 1024px. |
| `onOpenChange` | `(open: boolean) => void` | — | The off-canvas drawer below 1024px. Escape, the scrim and following a link close it. |
| `lockup` | `ReactNode` | — | Replaces the lockup (`span.brand`) with your own mark (vue-ecosphere's `#brand` slot). |
| `nav` | `ReactNode` | — | `EcoNavSection` and `EcoNavItem` children of the primary navigation. |
| `sidebarFoot` | `ReactNode` | — | Content in the sidebar foot, before the rail button. |
| `topbar` | `ReactNode` | — | Replaces `topbar__where`. |
| `topbarEnd` | `ReactNode` | — | Controls at the end of the topbar (notifications, account). |
| `children` | `ReactNode` | — | The work area. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoNavItem

NavItem — one sidebar destination: an icon, its label, an optional count. The active item takes a 2px accent bar, never a filled pill. `data-label` becomes the hover tooltip when the sidebar is collapsed to the rail. Pass `to` to route through vue-router's RouterLink when the app has it installed, or `href` for a plain link.

**Vue** · `import { EcoNavItem } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `string` | — | RemixIcon name without `ri-`. |
| `label` (required) | `string` | — | Label; the default slot overrides it. Also the rail tooltip. |
| `href` | `string` | — | Plain link. |
| `to` | `NavTarget` | — | A router destination; rendered through RouterLink when vue-router is installed. |
| `active` | `boolean` | `false` | Marks the current page (`is-active`, `aria-current="page"`). With `to`, the router's match also counts. |
| `exact` | `boolean` | `false` | With `to`: only an exact route match counts as active. |
| `count` | `string \| number` | — | Count after the label (`nav-item__n`). |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `click` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoNavItem } from "react-ecosphere";` · `ref` gives the `HTMLAnchorElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `IconName` | — | RemixIcon name without `ri-`. |
| `label` (required) | `string` | — | Label; `children` override it. Also the rail tooltip. |
| `href` | `string` | — | Plain link. |
| `to` | `NavTarget` | — | A router destination, passed as `to` to the `as` component (react-router's `Link`). Without `as`, a string `to` becomes the anchor's `href`. |
| `as` | `ElementType` | — | The link component for client-side routing, e.g. react-router's `Link` (with `to`) or Next.js's `Link` (with `href`). It receives the same props the plain `<a>` gets (`className`, `href` or `to`, `data-label`, `aria-current`, `onClick`, the ref) and must render an `<a>`. Omit it for a plain anchor. |
| `active` | `boolean` | `false` | Marks the current page (`is-active`, `aria-current="page"`). With a router, pass its match. |
| `count` | `number \| string` | — | Count after the label (`nav-item__n`). |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | — |  |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoNavSection

NavSection — a section label between groups of nav items, set as an eyebrow. A sidebar that runs past about six items stops being scannable without them. Hidden in the rail.

**Vue** · `import { EcoNavSection } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Label text; the default slot overrides it. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoNavSection } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Label text; `children` override it. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
