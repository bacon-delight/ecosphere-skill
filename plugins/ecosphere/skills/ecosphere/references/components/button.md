# Button

Group: Actions · Docs: https://ecosphere.dev/docs/actions/button · Components: `EcoButton`

The one primary per region, with secondary, tertiary, danger and on-fill variants.

## Examples

### Variants

One filled button per region. A danger button is the destructive primary and counts as that one: its label names the consequence, never “OK”.

```vue
<EcoButton variant="primary" icon="add-line">New request</EcoButton>
<EcoButton>Browse all records</EcoButton>
<EcoButton variant="tertiary">Cancel</EcoButton>
<EcoButton variant="danger" icon="delete-bin-line">Delete request</EcoButton>
```

### Small

For actions inside rows, cards and toolbars.

```vue
<EcoButton variant="primary" size="sm">View activity</EcoButton>
<EcoButton variant="danger" size="sm">Revoke access</EcoButton>
```

### Disabled

Always pair a disabled control with text that says why.

```vue
<EcoButton variant="primary" icon="add-line" disabled>New request</EcoButton>
```

### Loading

While the action runs, the spinner takes the leading icon's place and the label stays, so the button barely moves. It keeps its colour and focus, and ignores clicks.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const saving = ref(false);
function save() {
	saving.value = true;
	setTimeout(() => (saving.value = false), 2000);
}
</script>

<template>
<EcoButton variant="primary" icon="save-line" :loading="saving" @click="save">Save changes</EcoButton>
<EcoButton variant="danger" size="sm" loading>Revoke access</EcoButton>
<EcoButton loading>Export</EcoButton>
</template>
```

React:

```tsx
const [saving, setSaving] = useState(false);

<EcoButton variant="primary" icon="save-line" loading={saving} onClick={save}>Save changes</EcoButton>
<EcoButton variant="danger" size="sm" loading>Revoke access</EcoButton>
<EcoButton loading>Export</EcoButton>
```

### Through the router

With vue-router installed, `to` renders an anchor with the resolved href and navigates without a page load. Middle-click and modifier-clicks still open a new tab.

Vue:

```vue
<EcoButton variant="primary" to="/docs/actions/link" icon-end="arrow-right-line">See links</EcoButton>
<EcoButton :to="{ name: 'request', params: { id } }">Open request</EcoButton>
```

React:

```tsx
import { Link } from "react-router";

<EcoButton variant="primary" as={Link} to="/docs/actions/link" iconEnd="arrow-right-line">See links</EcoButton>
<EcoButton as={Link} to={`/requests/${id}`}>Open request</EcoButton>
```

### Current page

The button for the route you are on carries aria-current="page", and a tertiary one shows it, so a row of them works as a topbar.

Vue:

```vue
<nav aria-label="Actions">
  <EcoButton variant="tertiary" to="/docs/actions/button">Button</EcoButton>
  <EcoButton variant="tertiary" to="/docs/actions/link">Link</EcoButton>
</nav>
```

React:

```tsx
{/* With a router, pass the current page yourself: aria-current="page" */}
<nav aria-label="Actions">
  <EcoButton variant="tertiary" as={Link} to="/docs/actions/button" aria-current={path === "/docs/actions/button" ? "page" : undefined}>Button</EcoButton>
  <EcoButton variant="tertiary" as={Link} to="/docs/actions/link" aria-current={path === "/docs/actions/link" ? "page" : undefined}>Link</EcoButton>
</nav>
```

### On fill

Only on the hero wash: a white button and a glass ghost.

Vue:

```vue
<div class="hero__cta">
  <EcoButton variant="onfill" icon-end="arrow-right-line">Message them</EcoButton>
  <EcoButton variant="ghostfill">Browse all records</EcoButton>
</div>
```

React:

```tsx
<div className="hero__cta">
  <EcoButton variant="onfill" iconEnd="arrow-right-line">Message them</EcoButton>
  <EcoButton variant="ghostfill">Browse all records</EcoButton>
</div>
```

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
