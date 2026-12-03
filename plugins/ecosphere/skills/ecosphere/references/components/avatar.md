# Avatar

Group: Data display · Docs: https://ecosphere.dev/docs/data/avatar · Components: `EcoAvatar`

Initials avatars in four sizes.

## Examples

### Sizes

Extra small, small, default and large.

```vue
<EcoAvatar name="Kim Chen" size="xs" />
<EcoAvatar name="Kim Chen" size="sm" />
<EcoAvatar name="Felipe Alfaro" />
<EcoAvatar name="Felipe Alfaro" size="lg" />
```

### Initials

Word initials, not the first two letters: Alex Jordan is AJ, Analytics warehouse AW. A decorative avatar beside a name already on screen is aria-hidden; one that is itself a control needs a label.

Vue:

```vue
<EcoAvatar name="Alex Jordan" />          <!-- AJ -->
<EcoAvatar name="Analytics warehouse" />  <!-- AW -->
```

React:

```tsx
<EcoAvatar name="Alex Jordan" />          {/* AJ */}
<EcoAvatar name="Analytics warehouse" />  {/* AW */}
```

## EcoAvatar

Avatar — initials (or a photo) in four sizes. Initials are word initials, not the first two letters: Alex Jordan is AJ, Analytics warehouse AW. Decorative by default (`aria-hidden`) because the name is usually already on screen; pass `label` when the avatar stands alone.

**Vue** · `import { EcoAvatar } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Full name; initials are taken from its first and last words. |
| `size` | `AvatarSize` | `"md"` | Four sizes; md is the 36px default. |
| `src` | `string` | — | Photo URL, shown in place of the initials. |
| `label` | `string` | — | Accessible name. Omit when the name is already on screen beside it. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoAvatar } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Full name; initials are taken from its first and last words. |
| `size` | `AvatarSize` | `"md"` | Four sizes; md is the 36px default. |
| `src` | `string` | — | Photo URL, shown in place of the initials. |
| `label` | `string` | — | Accessible name. Omit when the name is already on screen beside it. |
| `children` | `ReactNode` | — | Replaces the initials. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
