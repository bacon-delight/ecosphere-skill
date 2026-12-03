# Placeholder

Group: Data display · Docs: https://ecosphere.dev/docs/data/placeholder · Components: `EcoPlaceholder`

A hatch for space that is empty, and the captioned viewport a scanned page sits in.

## Examples

### ph — at three sizes

A hatch reads as “nothing is here”; a grey box reads as “something is loading”. Use Skeleton for the second.

Vue:

```vue
<div class="crow">
  <EcoPlaceholder width="30px" height="38px" radius="4px" />
  <EcoPlaceholder width="120px" height="80px" radius="var(--r-md)" />
  <EcoPlaceholder height="80px" radius="var(--r-md)" style="flex:1" />
</div>
```

React:

```tsx
<div className="crow">
  <EcoPlaceholder width="30px" height="38px" radius="4px" />
  <EcoPlaceholder width="120px" height="80px" radius="var(--r-md)" />
  <EcoPlaceholder height="80px" radius="var(--r-md)" style={{ flex: 1 }} />
</div>
```

### scan — a viewport with its caption plate

The caption sits on an ink plate so white text clears 4.5:1 over a photographed page.

```vue
<EcoPlaceholder caption="Scanned sheet · page 2 of 4 · question 3 and 4" />
```

## EcoPlaceholder

Placeholder — the `ph` hatch for space that is empty (a book spine, an image slot), and with `caption` the `scan` viewport a scanned page sits in, captioned on an ink plate. A hatch reads as "nothing is here"; use `EcoSkeleton` for "something is loading". Put the page and question in the caption so a marker knows which sheet a cropped answer came from.

**Vue** · `import { EcoPlaceholder } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `string` | — | CSS width (e.g. "120px"). Omit to size it from the layout. |
| `height` | `string` | — | CSS height. |
| `radius` | `string` | — | CSS border radius, e.g. "var(--r-md)". |
| `caption` | `string` | — | Render the `scan` viewport with this caption ("Scanned sheet · page 2 of 4"). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoPlaceholder } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `string` | — | CSS width (e.g. "120px"). Omit to size it from the layout. |
| `height` | `string` | — | CSS height. |
| `radius` | `string` | — | CSS border radius, e.g. "var(--r-md)". |
| `caption` | `string` | — | Render the `scan` viewport with this caption ("Scanned sheet · page 2 of 4"). |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.0. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A hatch for space that is empty, and the captioned viewport a scanned page sits in.

`ph` is a 135° repeating gradient, not a grey box, and the distinction is the point: a hatch reads as *nothing is here*, a grey box reads as *something is loading*. Use `Skeleton` for the second. Apply `ph` to whatever needs the fill — a book spine, an image slot, a scan viewport — rather than adding an element for it.

`scan` is the viewport itself: 300px minimum, with `scan__cap` anchored in the corner on an `--ink-plate` ground so white text clears 4.5:1 over whatever is underneath. Put the page and question in the caption. A marker looking at a cropped answer needs to know which sheet it came from, and the plate stays legible over a photographed page in a way a caption underneath does not.
