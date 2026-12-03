# Menu

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/menu · Components: `EcoMenu`

A popup list anchored to the control that opened it: actions, a checklist, a single choice with a tick, or a long checklist under a fixed footer.

## Examples

### Account menu

Actions close the menu. Arrow keys, Home and End move between entries; Escape closes and returns focus.

Vue:

```vue
<EcoMenu v-model:open="open" :items="[
  { label: 'Profile', icon: 'user-3-line' },
  { label: 'Settings', icon: 'settings-3-line' },
  { label: 'Members', icon: 'team-line' },
  { label: 'Keyboard shortcuts', icon: 'keyboard-line' },
  { type: 'separator' },
  { label: 'Sign out', icon: 'logout-box-r-line' },
]" align="right" @select="(item) => …">
  <template #trigger="{ attrs }">
    <button class="avatar avatar--sm" type="button" aria-label="Account, Alex Jordan" v-bind="attrs">AJ</button>
  </template>
  <template #head>
    <div class="menu__who">…Alex Jordan · alex.jordan@example.com…</div>
  </template>
  <template #foot>
    <span class="menu__who-h">Northwind workspace</span>
    <button class="link link--ul" type="button">Switch</button>
  </template>
</EcoMenu>
```

React:

```tsx
const [open, setOpen] = useState(false);

<EcoMenu open={open} onOpenChange={setOpen} items={[
  { label: "Profile", icon: "user-3-line" },
  { label: "Settings", icon: "settings-3-line" },
  { label: "Members", icon: "team-line" },
  { label: "Keyboard shortcuts", icon: "keyboard-line" },
  { type: "separator" },
  { label: "Sign out", icon: "logout-box-r-line" },
]} align="right" onSelect={(item) => …}
  renderTrigger={({ attrs }) => (
    <button className="avatar avatar--sm" type="button" aria-label="Account, Alex Jordan" {...attrs}>AJ</button>
  )}
  head={<div className="menu__who">…Alex Jordan · alex.jordan@example.com…</div>}
  renderFoot={() => (
    <>
      <span className="menu__who-h">Northwind workspace</span>
      <button className="link link--ul" type="button">Switch</button>
    </>
  )}
/>
```

### Filter menu

A checklist toggles without closing, so several entries change in one visit.

Vue:

```vue
<EcoMenu v-model:open="open" v-model:checked="checked" wide label="Filter requests" :items="[
  { type: 'checkbox', label: 'Starred', value: 'starred' },
  { type: 'checkbox', label: 'Awaiting review', value: 'awaiting' },
  …
]">
  <template #trigger="{ attrs }"><EcoButton icon="filter-3-line" v-bind="attrs">Filter</EcoButton></template>
</EcoMenu>
```

React:

```tsx
<EcoMenu open={open} onOpenChange={setOpen} checked={checked} onCheckedChange={setChecked} wide label="Filter requests" items={[
  { type: "checkbox", label: "Starred", value: "starred" },
  { type: "checkbox", label: "Awaiting review", value: "awaiting" },
  …
]}
  renderTrigger={({ attrs }) => <EcoButton icon="filter-3-line" {...attrs}>Filter</EcoButton>}
/>
```

### Range menu

A single choice marks the current value with a tick and closes on choosing.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const range = ref<string | number | undefined>("week");
</script>

<template>
<EcoMenu v-model:open="open" v-model:selected="range" :items="[
  { type: 'radio', label: 'Week', value: 'week' },
  { type: 'radio', label: 'Month', value: 'month' },
  { type: 'radio', label: 'All time', value: 'all' },
]">
  <template #trigger="{ attrs }"><EcoButton size="sm" icon-end="arrow-down-s-line" v-bind="attrs">Week</EcoButton></template>
</EcoMenu>
</template>
```

React:

```tsx
<EcoMenu open={open} onOpenChange={setOpen} selected={range} onSelectedChange={setRange} items={[
  { type: "radio", label: "Week", value: "week" },
  { type: "radio", label: "Month", value: "month" },
  { type: "radio", label: "All time", value: "all" },
]}
  renderTrigger={({ attrs }) => <EcoButton size="sm" iconEnd="arrow-down-s-line" {...attrs}>Week</EcoButton>}
/>
```

### Long checklist, fixed footer

A table's column chooser: the entries scroll, and Compact rows stays in reach underneath.

Vue:

```vue
<EcoMenu v-model:open="open" v-model:checked="columns" scroll head="Columns" :items="columnItems">
  <template #trigger="{ attrs }">…</template>
  <template #foot>
    <!-- a setting that stays in reach while the list scrolls -->
  </template>
</EcoMenu>
```

React:

```tsx
<EcoMenu open={open} onOpenChange={setOpen} checked={columns} onCheckedChange={setColumns} scroll head="Columns" items={columnItems}
  renderTrigger={({ attrs }) => …}
  renderFoot={() => (
    <>{/* a setting that stays in reach while the list scrolls */}</>
  )}
/>
```

## EcoMenu

Menu — a popup list anchored to the control that opened it: actions, a checklist, a single choice with a tick, or a long checklist that scrolls under a fixed footer. Actions close the menu; checklist entries toggle without closing. A menu is never the only way to reach something the page needs often.

**Vue** · `import { EcoMenu } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`), `v-model:checked` (`(string \| number)[]`), `v-model:selected` (`string \| number`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EcoMenuItem[]` | `[]` | Entries; or use the default slot for hand-written `menu__opt` buttons. |
| `align` | `"left" \| "right"` | `"left"` | Align to the trigger's right edge (`menu--right`). |
| `wide` | `boolean` | `false` | 320px wide (`menu--wide`). |
| `scroll` | `boolean` | `false` | Long checklist that scrolls under a fixed `menu__foot` (`menu--scroll`). |
| `head` | `string` | — | Uppercase caption at the top (`menu__head`). |
| `label` | `string` | — | Accessible name when the trigger does not label the menu. |
| `open` | `boolean` | `false` |  |
| `checked` | `(string \| number)[]` | `[]` | Values of the checked `checkbox` entries. |
| `selected` | `string \| number` | — | Value of the chosen `radio` entry. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `update:selected` | `value: string \| number \| undefined` |  |
| `update:checked` | `value: (string \| number)[]` |  |
| `select` | `item: EcoMenuItem` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `trigger` | `{ attrs: { id: string; "aria-haspopup": "menu"; "aria-expanded": "true" \| "false"; "aria-controls": string; onClick: () => void; onKeydown: (e: KeyboardEvent) => void; }; open: boolean; toggle: () => void; }` |  |
| `head` | — |  |
| `default` | `{ close: (restore?: boolean) => void; }` |  |
| `foot` | `{ close: (restore?: boolean) => void; }` |  |

**Exposed**

| Name | Type |
| --- | --- |
| `show` | `(focus?: "none" \| "first" \| "last") => void` |
| `close` | `(restore?: boolean) => void` |
| `toggle` | `() => void` |

**React** · `import { EcoMenu } from "react-ecosphere";` · `ref` gives the `EcoMenuHandle`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EcoMenuItem[]` | `[]` | Entries; or use `children` for hand-written `menu__opt` buttons. |
| `align` | `"left" \| "right"` | `"left"` | Align to the trigger's right edge (`menu--right`). |
| `wide` | `boolean` | `false` | 320px wide (`menu--wide`). |
| `scroll` | `boolean` | `false` | Long checklist that scrolls under a fixed `menu__foot` (`menu--scroll`). |
| `head` | `ReactNode` | — | Uppercase caption at the top: a label renders `menu__head`; any other node replaces it (the `#head` slot, e.g. a `menu__who` block). |
| `label` | `string` | — | Accessible name when the trigger does not label the menu. |
| `open` | `boolean` | `false` | Whether the menu is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Open state (menu.is-open). Escape and an outside click close it; Escape returns focus to the trigger. |
| `onOpenChange` | `(open: boolean) => void` | — | Open state (menu.is-open). Escape and an outside click close it; Escape returns focus to the trigger. |
| `checked` | `MenuValue[]` | `[]` | Values of the checked `checkbox` entries (controlled; v-model:checked). |
| `defaultChecked` | `MenuValue[]` | — | Initial value when uncontrolled. Values of the checked `checkbox` entries. |
| `onCheckedChange` | `(checked: MenuValue[]) => void` | — | Values of the ticked checkbox entries. Checklist entries toggle without closing. |
| `selected` | `MenuValue` | — | Value of the chosen `radio` entry (controlled; v-model:selected). |
| `defaultSelected` | `MenuValue` | — | Initial value when uncontrolled. Value of the chosen `radio` entry. |
| `onSelectedChange` | `(selected: MenuValue) => void` | — | Value of the chosen radio entry (tick); choosing closes the menu. |
| `onSelect` | `(item: EcoMenuItem) => void` | — | An entry was chosen. |
| `renderTrigger` | `(scope: EcoMenuTriggerScope) => ReactNode` | — | The control that opens the menu (the `#trigger` slot): spread `attrs` on it. |
| `renderFoot` | `(scope: EcoMenuScope) => ReactNode` | — | `menu__foot` content (split layout unless `scroll`). |
| `children` | `ReactNode \| ((scope: EcoMenuScope) => ReactNode)` | — | Hand-written entries after `items`, or a function of `{ close }`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A popup list anchored to the control that opened it: actions, a checklist, a single choice with a tick, or a long checklist that scrolls under a fixed footer.

You provide the entries, what each does, and the control that opens the menu. The component provides the surface, the entry states, the separators, the search line, the header and the footer. Opening, focus, arrow keys, Escape and closing on an outside click come from your framework's dropdown-menu primitive; the classes style the parts it renders. `menu.is-open` shows the menu, and `menu--right` aligns it to the trigger's right edge.

Choose the entry role by what the entry does:

- **Actions** (`menuitem`) run something and close the menu. Lead with an icon only when every entry has one. Put a destructive action last, after `menu__sep`, as `menu__opt--danger`.
- **Checklist** (`menuitemcheckbox` with `aria-checked`, a `check` box and `on` when checked) toggles without closing, so several entries can change in one visit.
- **Single choice** (`menuitemradio`, or a `tick` and `on`) marks the current value and closes on choosing.

**Long lists.** A `menu__list` shows ten entries before it scrolls (368px). Past ten, add `menu__find` above it so the reader can type. When a checklist has a setting that must stay in reach while it scrolls, use `menu--scroll`: the entries go in `menu__scroll`, which scrolls within the height the screen has, and the setting goes in `menu__foot` under it. A table's column chooser, with "Compact rows" in the footer, is the reference case.

Keep labels to the action or the value ("Archive", "Compact rows"), never a sentence. A menu is never the only way to reach something the page needs often, because its entries are invisible until it opens.
