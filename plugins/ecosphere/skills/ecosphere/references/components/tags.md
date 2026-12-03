# Tags

Group: Data display · Docs: https://ecosphere.dev/docs/data/tags · Components: `EcoTags`, `EcoTag`

Tag cloud, e.g. “what you have in common”.

## Examples

### From an array

Pass the labels as items; each renders as a tag.

Vue:

```vue
<EcoTags :items="['State University', 'Support Guild', 'Consulting Guild']" />
```

React:

```tsx
<EcoTags items={["State University", "Support Guild", "Consulting Guild"]} />
```

### With EcoTag children

Or write the tags yourself when they need their own markup.

```vue
<EcoTags>
  <EcoTag>State University</EcoTag>
  <EcoTag>Support Guild</EcoTag>
  <EcoTag>Consulting Guild</EcoTag>
</EcoTags>
```

## EcoTags

Tags — a wrapping tag cloud (`tags`), e.g. "what you have in common". Pass `items` or `EcoTag` children.

**Vue** · `import { EcoTags } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | — | Tag labels; the default slot overrides them. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoTags } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | — | Tag labels; `children` override them. |
| `children` | `ReactNode` | — | `EcoTag` children, in place of `items`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoTag

Tag — one pill in a tag cloud (`tag`), e.g. a shared group or school. Sits inside `EcoTags`.

**Vue** · `import { EcoTag } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Text label; the default slot overrides it. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoTag } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Text label; `children` override it. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
