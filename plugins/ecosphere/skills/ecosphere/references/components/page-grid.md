# Page grid

Group: Layout · Docs: https://ecosphere.dev/docs/layout/page-grid · Components: `EcoPageGrid`, `EcoSection`

The four column shapes an ERP screen needs, and the section header that separates them.

## Examples

### Two-up

Auto-fit grids reflow on their own and need no breakpoint.

Vue:

```vue
<EcoPageGrid layout="2">
  <EcoCard><p class="eyebrow">Enrolment</p><p>916 students across 34 sections.</p></EcoCard>
  <EcoCard><p class="eyebrow">Staff</p><p>68 teaching, 22 support.</p></EcoCard>
</EcoPageGrid>
```

React:

```tsx
<EcoPageGrid layout="2">
  <EcoCard><p className="eyebrow">Enrolment</p><p>916 students across 34 sections.</p></EcoCard>
  <EcoCard><p className="eyebrow">Staff</p><p>68 teaching, 22 support.</p></EcoCard>
</EcoPageGrid>
```

### Three-up

Vue:

```vue
<EcoPageGrid layout="3">
  <EcoCard><p class="eyebrow">Classes</p><p>12</p></EcoCard>
  <EcoCard><p class="eyebrow">Sections</p><p>34</p></EcoCard>
  <EcoCard><p class="eyebrow">Rooms</p><p>34</p></EcoCard>
</EcoPageGrid>
```

React:

```tsx
<EcoPageGrid layout="3">
  <EcoCard><p className="eyebrow">Classes</p><p>12</p></EcoCard>
  <EcoCard><p className="eyebrow">Sections</p><p>34</p></EcoCard>
  <EcoCard><p className="eyebrow">Rooms</p><p>34</p></EcoCard>
</EcoPageGrid>
```

### Body and a fixed rail

Something edited on the left and summarised on the right. A rail that narrows into a thin column is worse than one that becomes a row underneath, so it stacks.

Vue:

```vue
<EcoPageGrid layout="rail">
  <EcoCard><p class="eyebrow">Body</p><p>The working column: a table, a register, a timetable.</p></EcoCard>
  <EcoCard><p class="eyebrow">Rail</p><p>Summary, activity, whatever is read but not edited.</p></EcoCard>
</EcoPageGrid>
```

React:

```tsx
<EcoPageGrid layout="rail">
  <EcoCard><p className="eyebrow">Body</p><p>The working column: a table, a register, a timetable.</p></EcoCard>
  <EcoCard><p className="eyebrow">Rail</p><p>Summary, activity, whatever is read but not edited.</p></EcoCard>
</EcoPageGrid>
```

### Studio

A fixed source list, a fluid middle, a fixed inspector.

Vue:

```vue
<EcoPageGrid layout="studio">
  <EcoCard><p class="eyebrow">Sources</p>…</EcoCard>
  <EcoCard><p class="eyebrow">Paper</p>…</EcoCard>
  <EcoCard><p class="eyebrow">Inspector</p>…</EcoCard>
</EcoPageGrid>
```

React:

```tsx
<EcoPageGrid layout="studio">
  <EcoCard><p className="eyebrow">Sources</p>…</EcoCard>
  <EcoCard><p className="eyebrow">Paper</p>…</EcoCard>
  <EcoCard><p className="eyebrow">Inspector</p>…</EcoCard>
</EcoPageGrid>
```

### Section

The section below the fold: a heading with one link or control opposite it.

Vue:

```vue
<EcoSection title="Rooms and capacity">
  <template #action>
    <button class="link" type="button">All 34 rooms <i class="ri-arrow-right-line" aria-hidden="true"></i></button>
  </template>
  <div class="crow">
    <span class="badge badge--success"><span class="badge__dot"></span>28 mapped</span>
    <span class="badge badge--warning"><span class="badge__dot"></span>6 unassigned</span>
    <span class="cline" style="flex: 1; max-width: 260px">
      <span class="bar"><span style="width: 82%"></span></span>
      <span class="num">82%</span>
    </span>
  </div>
</EcoSection>
```

React:

```tsx
<EcoSection
  title="Rooms and capacity"
  action={<button className="link" type="button">All 34 rooms <i className="ri-arrow-right-line" aria-hidden="true"></i></button>}
>
  <div className="crow">
    <span className="badge badge--success"><span className="badge__dot"></span>28 mapped</span>
    <span className="badge badge--warning"><span className="badge__dot"></span>6 unassigned</span>
    <span className="cline" style={{ flex: 1, maxWidth: 260 }}>
      <span className="bar"><span style={{ width: "82%" }}></span></span>
      <span className="num">82%</span>
    </span>
  </div>
</EcoSection>
```

## EcoPageGrid

PageGrid — the four column shapes a screen needs. `2` and `3` are auto-fit card grids that reflow without breakpoints; `rail` is a working column beside a fixed `--rail-w` rail; `studio` is the three-pane editor shape. All four stack to one column at 1240px.

**Vue** · `import { EcoPageGrid } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `PageGridLayout` | `"2"` | cg--2 and cg--3 auto-fit cards; cg--rail is a body beside a fixed --rail-w rail; cg--studio is three panes. All stack at 1240px. |
| `tag` | `string` | `"div"` | Element to render. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoPageGrid } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `PageGridLayout` | `"2"` | cg--2 and cg--3 auto-fit cards; cg--rail is a body beside a fixed --rail-w rail; cg--studio is three panes. All stack at 1240px. |
| `tag` | `ElementType` | `"div"` | Element to render. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoSection

Section — the section below the fold: a display-face heading with one link or control opposite it (`#action`), `--gap-section` clear of what came before.

**Vue** · `import { EcoSection } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `as` | `"h2" \| "h3" \| "h4"` | `"h3"` | Heading level of the title. |
| `tag` | `string` | `"section"` | Element to render. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `title` | — |  |
| `action` | — |  |
| `default` | — |  |

**React** · `import { EcoSection } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | The heading (`csec__t`): text or a node. |
| `as` | `"h2" \| "h3" \| "h4"` | `"h3"` | Heading level of the title. |
| `tag` | `ElementType` | `"section"` | Element to render. |
| `action` | `ReactNode` | — | One link or control opposite the heading. |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The four column shapes an ERP screen needs, and the section header that separates them.

`cg--2` and `cg--3` are auto-fit grids for cards — they reflow on their own and need no breakpoint. `cg--rail` is a working column beside a fixed `--rail-w` rail, for a screen where something is edited on the left and summarised on the right. `cg--studio` is the three-pane shape the paper editor uses: a fixed source list, a fluid middle, a fixed inspector.

All four collapse to a single column at 1240px. A rail that narrows into a thin column is worse than a rail that becomes a row underneath, so they stack rather than shrink.

`csec` is the section below the fold: a display-face heading at 15px with one link or control opposite it, `--gap-section` clear of what came before. `cline` and `crow` are the two inline arrangements that recur inside them — a single row of items that must stay on one line, and a wrapping row of chips, badges and meters.
