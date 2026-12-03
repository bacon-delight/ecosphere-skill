# App shell

Group: Layout · Docs: https://ecosphere.dev/docs/layout/app-shell · Components: `EcoAppShell`, `EcoNavItem`, `EcoNavSection`

Fixed sidebar, topbar and work area: the frame every Ecosphere screen sits in.

## Examples

### App shell

The brand lockup is type: an accent tile with one letter, then the product name with its qualifier muted. The rail is a layout state on body (data-rail), so one page has one rail: this demo stays expanded, and the button at the foot of this site's own sidebar shows the rail. Below 1024px the sidebar becomes a drawer behind the burger.

```vue
<EcoAppShell v-model:rail="rail" brand="Ecosphere" brand-suffix="Campus" where="Requests">
  <template #nav>
    <EcoNavSection>Overview</EcoNavSection>
    <EcoNavItem icon="layout-grid-line" label="Dashboard" to="/dashboard" />
    <EcoNavItem icon="search-line" label="Search" to="/search" />
    <EcoNavItem icon="contacts-book-line" label="Saved items" to="/saved" />
    <EcoNavSection>Work</EcoNavSection>
    <EcoNavItem icon="table-line" label="Activity" to="/activity" />
    <EcoNavItem icon="mail-line" label="Requests" to="/requests" :count="4" />
  </template>

  <template #topbar-end>
    <button class="iconbtn" type="button" data-tip="Notifications" aria-label="Notifications">
      <i class="ri-notification-3-line" aria-hidden="true"></i>
      <span class="iconbtn__dot" aria-hidden="true"></span>
    </button>
    <button class="avatar avatar--sm" type="button" aria-label="Account, Alex Jordan">AJ</button>
  </template>

  <!-- default slot: the work area -->
  <RouterView />
</EcoAppShell>
```

### Nav item

The active item takes a 2px accent bar, never a filled pill. In the rail, each item's label becomes a hover tooltip.

```vue
<EcoNavItem icon="mail-line" label="Requests" href="/requests" active :count="4" />
<!-- with vue-router installed, `to` renders through RouterLink and the route match sets the active state -->
<EcoNavItem icon="table-line" label="Activity" :to="{ name: 'activity' }" />
```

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

## Markup and usage notes

From the design source at v1.1.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The frame every screen sits in: a fixed sidebar, a topbar, and the work area between them.

Copy the markup from the preview — `<aside class="sidebar">` beside `<div class="main">`, with `<header class="topbar">` and `<div class="work">` inside it. `work` is capped at `--content-max` with `--page-x` gutters, so a screen laid out inside it stays readable on a wide display without any layout of its own.

Collapse the sidebar by putting `data-rail` on `body`. That scope re-points `--sidebar-w` at `--sidebar-w-min`, hides the wordmark and the `nav-item__label`s, shows `sidebar__glyph`, and turns each item's `data-label` into a hover tooltip. It is a layout state, not a theme: no colour changes with it, and the rail is a real navigation mode rather than a degraded one.

The sidebar takes two things from the Campus import. `brand` is the lockup at the top — a 26px accent tile carrying one letter, then the product name with its qualifier in `--text-muted` — which replaces a wordmark that has to be redrawn per product. `navsec` is a section label between groups of nav items, set as an `eyebrow`: a sidebar that runs past about six items stops being scannable without them. Both disappear in the rail, where the tile alone still identifies the product.

Ecosphere ships no logo file. Set the lockup in type and put your own product name in that text.
