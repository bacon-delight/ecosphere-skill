# Tabs

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/tabs · Components: `EcoTabs`

A row of views of one thing, the active one underlined in accent: page tabs across a screen, or section tabs inside a card.

## Examples

### Page tabs

The screen's main views. Arrow keys, Home and End move between tabs; only the tab where acting is possible takes the filled notification count.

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

### Section tabs

Two to four short sections inside a card or a drawer.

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

### No counts

```vue
<EcoTabs v-model="tab" size="page" label="Views" :items="[
  { key: 'overview', label: 'Overview' },
  { key: 'usage', label: 'Usage' },
  { key: 'billing', label: 'Billing' },
]" />
```

### Links to views, with icons and a panel

When each view is worth a URL, give every tab an href: the row becomes nav.tabs with aria-current, and the browser history does the rest.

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

## EcoTabs

Tabs — a row of views of one thing, the active one underlined in `--accent`: page tabs across the top of a screen (`size="page"`), or section tabs inside a card or drawer. When every tab has an `href` the row renders as links (`nav.tabs`, `aria-current`), for views worth a URL; otherwise it is a `tablist` that switches content in place with arrow keys. A count goes in `tab__n`; one that asks for attention (`notify`) is `badge--notification`.

**Vue** · `import { EcoTabs } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (required) | `EcoTabItem[]` | — | { key, label, count?, notify?, icon?, href?, disabled? }. notify renders the count as badge--notification (one tab per row at most). |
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
| `items` (required) | `EcoTabItem[]` | — | { key, label, count?, notify?, icon?, href?, disabled? }. notify renders the count as badge--notification (one tab per row at most). |
| `size` | `"page" \| "section"` | `"section"` | `page` for the screen's main views (`tabs--page`); `section` shares the width equally. |
| `label` | `string` | — | Accessible name of the row, e.g. "Views". |
| `value` | `string` | `first tab` | Key of the active tab (controlled; v-model). Defaults to the first enabled tab. |
| `defaultValue` | `string` | — | Initial value when uncontrolled. Key of the active tab. |
| `onChange` | `(key: string) => void` | — | A tab was chosen (click, arrows, Home / End). |
| `renderPanel` | `EcoTabPanelRender \| Record<string, EcoTabPanelRender>` | — | The `tabpanel` under the row, for the active tab: one function for every tab (`#panel`), or a record of functions keyed by tab key (`#panel-<key>`). Without it no panel renders. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.1.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A row of views of one thing, with the active one underlined in `--accent`: page tabs across the top of a screen, or section tabs inside a card or a drawer.

You provide the tabs (label, optional icon and count), which one is active, and the content under them. The component provides the row, the active rule, the counts and the space between the row and the content (`tabpanel`).

**Links or tabs.** When each tab is a view someone might share, bookmark, refresh or return to with Back (a record's Summary, Vehicles and Billing), make each one a link: `nav.tabs` with `a.tab` and `aria-current="page"` on the active one, alongside `is-active`. Each view then has its own URL and the browser history does the rest. Use `role="tablist"` with `button.tab`, `aria-selected` and arrow-key movement only for tabs that switch content in place and are never worth a URL, such as inside a dialog.

Use `tabs--page` for the screen's main views. Its tabs size to their labels and start at the left. Plain `tabs` share the width equally and suit two to four short sections. A count goes in `tab__n`. A count that asks for attention, such as unread items, uses `badge--notification`, and only on the tab where acting on it is possible. An icon goes before the label, decorative, so the label alone must name the tab. Give either every tab an icon or none.

Put the content in `tabpanel` right after the row, so it keeps 16px clear of the rule. Keep tabs to one row. When the labels no longer fit, the views are too many for tabs: move some to a sidebar or a menu rather than wrapping or scrolling the row.
