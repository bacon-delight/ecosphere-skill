# Icon button

Group: Actions · Docs: https://ecosphere.dev/docs/actions/icon-button · Components: `EcoIconButton`

Icon-only buttons: default, small, outlined, with an unread dot, and a star toggle.

## Examples

### Default, small and outlined

Every icon-only button needs an aria-label, so label is required. The tooltip is extra, never a replacement for it.

```vue
<EcoIconButton label="Notifications" icon="notification-3-line" tip="Notifications" dot />
<EcoIconButton label="Filter requests" icon="filter-3-line" tip="Filter" size="sm" />
<EcoIconButton label="Save record" icon="bookmark-line" tip="Save record" outlined />
```

### Star on / off

A toggled-on icon takes the filled glyph (ri-star-fill against ri-star-line); is-on carries the colour change only.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const starred = ref(true);
</script>

<template>
<EcoIconButton
  v-model:pressed="starred"
  star
  size="sm"
  label="Add star"
  label-pressed="Remove star"
  :tip="starred ? 'Starred' : 'Star'"
/>
</template>
```

React:

```tsx
const [starred, setStarred] = useState(false);

<EcoIconButton
  pressed={starred}
  onPressedChange={setStarred}
  star
  size="sm"
  label="Add star"
  labelPressed="Remove star"
  tip={starred ? "Starred" : "Star"}
/>
```

### Loading

The glyph becomes the spinner while the action runs; the button keeps its label and focus and ignores clicks.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const refreshing = ref(false);
function refresh() {
	refreshing.value = true;
	setTimeout(() => (refreshing.value = false), 2000);
}
</script>

<template>
<EcoIconButton label="Refresh requests" icon="refresh-line" tip="Refresh" :loading="refreshing" @click="refresh" />
<EcoIconButton label="Sync calendar" icon="loop-right-line" size="sm" outlined loading />
</template>
```

React:

```tsx
<EcoIconButton label="Refresh requests" icon="refresh-line" tip="Refresh" loading={refreshing} onClick={refresh} />
<EcoIconButton label="Sync calendar" icon="loop-right-line" size="sm" outlined loading />
```

## EcoIconButton

IconButton — an icon-only button: default, small, outlined, with an unread dot, or a star toggle. Every icon-only button needs an `aria-label` (the required `label`); `tip` adds the hover tooltip, which is not a substitute for it. A toggled-on icon takes the filled glyph (`ri-star-fill`), and `is-on` carries the colour change only. While its action runs, set `loading`: the glyph becomes a spinner and clicks are ignored; the `label` still names the action.

**Vue** · `import { EcoIconButton } from "vue-ecosphere";`

**v-model:** `v-model:pressed` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `string` | — | Accessible name, rendered as `aria-label`. Required: the button has no visible text. |
| `icon` | `string` | — | RemixIcon name. Defaults to `star-line` / `star-fill` for a star toggle. |
| `iconPressed` | `string` | — | Icon while pressed (the filled glyph). |
| `labelPressed` | `string` | — | `aria-label` while pressed, e.g. "Remove star" against "Add star". |
| `size` | `"md" \| "sm"` | `"md"` | 36px or the small size for rows and toolbars. |
| `outlined` | `boolean` | `false` | Outlined (`iconbtn--out`). |
| `star` | `boolean` | `false` | Star toggle (`iconbtn--star`); implies a pressed state. |
| `dot` | `boolean` | `false` | Unread dot (`iconbtn__dot`). |
| `tip` | `string` | — | Hover tooltip text (`data-tip`). |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` |  |
| `disabled` | `boolean` | `false` | Native disabled. |
| `loading` | `boolean` | `false` | The action is running: the glyph becomes a spinner, `aria-busy` and `aria-disabled` are set, and clicks (including a toggle) are ignored. The button keeps its focus. |
| `pressed` | `boolean` | `undefined` | Pressed state. Leave unbound for a plain action button; bind it to make a toggle. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:pressed` | `value: boolean \| undefined` |  |

**React** · `import { EcoIconButton } from "react-ecosphere";` · `ref` gives the `HTMLButtonElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `string` | — | Accessible name, rendered as `aria-label`. Required: the button has no visible text. |
| `icon` | `IconName` | — | RemixIcon name. Defaults to `star-line` / `star-fill` for a star toggle. |
| `iconPressed` | `IconName` | — | Icon while pressed (the filled glyph). |
| `labelPressed` | `string` | — | `aria-label` while pressed, e.g. "Remove star" against "Add star". |
| `size` | `"md" \| "sm"` | `"md"` | 36px or the small size for rows and toolbars. |
| `outlined` | `boolean` | `false` | Outlined (`iconbtn--out`). |
| `star` | `boolean` | `false` | Star toggle (`iconbtn--star`); implies a pressed state. |
| `dot` | `boolean` | `false` | Unread dot (`iconbtn__dot`). |
| `tip` | `string` | — | Hover tooltip text (`data-tip`). |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` |  |
| `disabled` | `boolean` | `false` | Native disabled. |
| `loading` | `boolean` | `false` | The action is running: the glyph becomes a spinner, `aria-busy` and `aria-disabled` are set, and clicks (including a toggle) are ignored. The button keeps its focus. |
| `pressed` | `boolean` | `undefined` | Pressed state (controlled). Leave `pressed` and `defaultPressed` unset for a plain action button. |
| `defaultPressed` | `boolean` | — | Initial pressed state when uncontrolled; setting it makes the button a toggle. |
| `onPressedChange` | `(pressed: boolean) => void` | — | The pressed state changed (v-model:pressed). |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
