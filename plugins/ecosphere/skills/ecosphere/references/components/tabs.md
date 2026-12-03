# Tabs

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/tabs · Components: `EcoTabs`

A row of views of one thing, the active one underlined in accent: page tabs across a screen, or section tabs inside a card.

## Examples

### Page tabs

The screen's main views. Arrow keys, Home and End move between tabs; only the tab where acting is possible takes the filled notification count. A row wider than its container scrolls sideways instead of wrapping or widening the page.

Vue:

```vue
<script setup lang="ts">
const view = ref("open");
const views = [
  { key: "open", label: "Open", count: 12, notify: true },
  { key: "scheduled", label: "Scheduled", count: 4 },
  { key: "closed", label: "Closed", count: 248 },
  { key: "archived", label: "Archived" },
];
</script>

<EcoTabs v-model="view" :items="views" size="page" label="Views">
  <template #panel>…the {{ view }} list…</template>
</EcoTabs>
```

React:

```tsx
const [view, setView] = useState("open");
const views = [
  { key: "open", label: "Open", count: 12, notify: true },
  { key: "scheduled", label: "Scheduled", count: 4 },
  { key: "closed", label: "Closed", count: 248 },
  { key: "archived", label: "Archived" },
];

<EcoTabs
  value={view}
  onChange={setView}
  items={views}
  size="page"
  label="Views"
  renderPanel={() => <>…the {view} list…</>}
/>
```

### Section tabs

Two to four short sections inside a card or a drawer.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const section = ref("activity");
</script>

<template>
<EcoTabs v-model="section" :items="[
  { key: 'activity', label: 'Activity', count: 3, notify: true },
  { key: 'details', label: 'Details' },
  { key: 'history', label: 'History', count: 26 },
]" label="Sections">
  <template #panel-activity>…</template>
  <template #panel-details>…</template>
  <template #panel-history>…</template>
</EcoTabs>
</template>
```

React:

```tsx
<EcoTabs
  value={section}
  onChange={setSection}
  label="Sections"
  items={[
    { key: "activity", label: "Activity", count: 3, notify: true },
    { key: "details", label: "Details" },
    { key: "history", label: "History", count: 26 },
  ]}
  renderPanel={{
    activity: () => <>…</>,
    details: () => <>…</>,
    history: () => <>…</>,
  }}
/>
```

### No counts

Vue:

```vue
<EcoTabs v-model="tab" size="page" label="Views" :items="[
  { key: 'overview', label: 'Overview' },
  { key: 'usage', label: 'Usage' },
  { key: 'billing', label: 'Billing' },
]" />
```

React:

```tsx
<EcoTabs value={tab} onChange={setTab} size="page" label="Views" items={[
  { key: "overview", label: "Overview" },
  { key: "usage", label: "Usage" },
  { key: "billing", label: "Billing" },
]} />
```

### Links to views, with icons and a panel

When each view is worth a URL, give every tab an href: the row becomes nav.tabs with aria-current, and the browser history does the rest.

Vue:

```vue
<!-- Every item has an href: renders nav.tabs with a.tab and aria-current="page" -->
<EcoTabs v-model="tab" size="page" label="Record" :items="[
  { key: 'summary', label: 'Summary', icon: 'file-list-3-line', href: '/accounts/42' },
  { key: 'vehicles', label: 'Vehicles', icon: 'car-line', href: '/accounts/42/vehicles', count: '1,204' },
  { key: 'drivers', label: 'Drivers', icon: 'steering-2-line', href: '/accounts/42/drivers', count: 986 },
  { key: 'billing', label: 'Billing', icon: 'bill-line', href: '/accounts/42/billing' },
]">
  <template #panel-summary><dl class="kv">…</dl></template>
</EcoTabs>
```

React:

```tsx
{/* Every item has an href: renders nav.tabs with a.tab and aria-current="page" */}
<EcoTabs
  value={tab}
  onChange={setTab}
  size="page"
  label="Record"
  items={[
    { key: "summary", label: "Summary", icon: "file-list-3-line", href: "/accounts/42" },
    { key: "vehicles", label: "Vehicles", icon: "car-line", href: "/accounts/42/vehicles", count: "1,204" },
    { key: "drivers", label: "Drivers", icon: "steering-2-line", href: "/accounts/42/drivers", count: 986 },
    { key: "billing", label: "Billing", icon: "bill-line", href: "/accounts/42/billing" },
  ]}
  renderPanel={{ summary: () => <dl className="kv">…</dl> }}
/>
```

### Through the router

With vue-router installed, give every tab a `to`: each renders an anchor with the resolved href and navigates without a page load, and the tab of the current route is current, through back and forward too. Modifier-clicks still open a new tab. Render the view with RouterView under the row.

Vue:

```vue
<!-- Each tab is a RouterLink: no page load, and the tab of the current route is current -->
<EcoTabs size="page" label="Account" :items="[
  { key: 'summary', label: 'Summary', to: { name: 'account-summary', params: { id } } },
  { key: 'vehicles', label: 'Vehicles', to: { name: 'account-vehicles', params: { id } } },
  { key: 'billing', label: 'Billing', to: { name: 'account-billing', params: { id } } },
]" />
<div class="tabpanel"><RouterView /></div>
```

React:

```tsx
{/* Each tab renders your router's Link; pass the current route's key as value */}
<EcoTabs size="page" label="Account" as={Link} value={currentKey} items={[
  { key: "summary", label: "Summary", to: `/accounts/${id}` },
  { key: "vehicles", label: "Vehicles", to: `/accounts/${id}/vehicles` },
  { key: "billing", label: "Billing", to: `/accounts/${id}/billing` },
]} />
<div className="tabpanel"><Outlet /></div>
```

## EcoTabs

Tabs — a row of views of one thing, the active one underlined in `--accent`: page tabs across the top of a screen (`size="page"`), or section tabs inside a card or drawer. When every tab has an `href` or a `to` the row renders as links (`nav.tabs`, `aria-current`), for views worth a URL; otherwise it is a `tablist` that switches content in place with arrow keys. A `to` tab goes through vue-router's RouterLink when the app has it, and is current while its route is active. A count goes in `tab__n`; one that asks for attention (`notify`) is `badge--notification`.

**Vue** · `import { EcoTabs } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoTabItem[]` | — | { key, label, count?, notify?, icon?, href?, to?, disabled? }. notify renders the count as badge--notification (one tab per row at most). to is a vue-router destination: the tab renders through RouterLink and is current while its route is active (a nested view below it included); a string falls back to a plain link without the router. |
| `size` | `"page" \| "section"` | `"section"` | `page` for the screen's main views (`tabs--page`); `section` shares the width equally. |
| `label` | `string` | — | Accessible name of the row, e.g. "Views". |
| `modelValue` | `string` | — | Key of the active tab. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string \| undefined` |  |
| `change` | `key: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `panel` | `{ item: EcoTabItem; }` |  |

**React** · `import { EcoTabs } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoTabItem[]` | — | { key, label, count?, notify?, icon?, href?, to?, disabled? }. notify renders the count as badge--notification (one tab per row at most). to is a vue-router destination: the tab renders through RouterLink and is current while its route is active (a nested view below it included); a string falls back to a plain link without the router. |
| `size` | `"page" \| "section"` | `"section"` | `page` for the screen's main views (`tabs--page`); `section` shares the width equally. |
| `label` | `string` | — | Accessible name of the row, e.g. "Views". |
| `value` | `string` | `first tab` | Key of the active tab (controlled; v-model). Defaults to the first enabled tab. |
| `defaultValue` | `string` | — | Initial value when uncontrolled. Key of the active tab. |
| `onChange` | `(key: string) => void` | — | A tab was chosen (click, arrows, Home / End). |
| `renderPanel` | `EcoTabPanelRender \| Record<string, EcoTabPanelRender>` | — | The `tabpanel` under the row, for the active tab: one function for every tab (`#panel`), or a record of functions keyed by tab key (`#panel-<key>`). Without it no panel renders. |
| `as` | `ElementType` | — | The link component for tabs with a `to` (react-router's `Link`): each such tab renders it with the item's `to`. The router decides the current view: pass its tab's key as `value`. Without `as`, a string `to` becomes the anchor's `href`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A row of views of one thing, with the active one underlined in `--accent`: page tabs across the top of a screen, or section tabs inside a card or a drawer.

You provide the tabs (label, optional icon and count), which one is active, and the content under them. The component provides the row, the active rule, the counts and the space between the row and the content (`tabpanel`).

**Links or tabs.** When each tab is a view someone might share, bookmark, refresh or return to with Back (a record's Summary, Vehicles and Billing), make each one a link: `nav.tabs` with `a.tab` and `aria-current="page"` on the active one, alongside `is-active`. Each view then has its own URL and the browser history does the rest. Use `role="tablist"` with `button.tab`, `aria-selected` and arrow-key movement only for tabs that switch content in place and are never worth a URL, such as inside a dialog.

Use `tabs--page` for the screen's main views. Its tabs size to their labels and start at the left. Plain `tabs` share the width equally and suit two to four short sections. A count goes in `tab__n`. A count that asks for attention, such as unread items, uses `badge--notification`, and only on the tab where acting on it is possible. An icon goes before the label, decorative, so the label alone must name the tab. Give either every tab an icon or none.

Put the content in `tabpanel` right after the row, so it keeps 16px clear of the rule. Keep tabs to one row. When the labels no longer fit, the views are too many for tabs: move some to a sidebar or a menu rather than wrapping or scrolling the row.
