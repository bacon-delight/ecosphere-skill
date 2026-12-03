# Disclosure

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/disclosure · Components: `EcoDisclosure`, `EcoDisclosureGroup`

A section that shows its summary line and hides its detail until opened, on native details and summary — alone, or stacked in a bordered accordion.

## Examples

### Closed and open

Secondary detail most readers skip.

Vue:

```vue
<EcoDisclosure v-model:open="open" title="Task timing and worker details">
  <dl class="kv"><dt>Task</dt><dd>T-58213</dd><dt>Attempts</dt><dd>1 of 3</dd>…</dl>
</EcoDisclosure>
```

React:

```tsx
<EcoDisclosure open={open} onOpenChange={setOpen} title="Task timing and worker details">
  <dl className="kv"><dt>Task</dt><dd>T-58213</dd><dt>Attempts</dt><dd>1 of 3</dd>…</dl>
</EcoDisclosure>
```

### With a count, and disabled-looking with the reason

Vue:

```vue
<EcoDisclosure title="Details needing attention" :count="3" open>
  <ul><li>No signed date was found in the contract.</li>…</ul>
</EcoDisclosure>

<EcoDisclosure title="Extraction notes" :count="0" meta="None recorded" disabled />
```

React:

```tsx
<EcoDisclosure title="Details needing attention" count={3} defaultOpen>
  <ul><li>No signed date was found in the contract.</li>…</ul>
</EcoDisclosure>

<EcoDisclosure title="Extraction notes" count={0} meta="None recorded" disabled />
```

### Open, with a value and a table

Vue:

```vue
<EcoDisclosure title="Invoice lines" :count="4" meta="Total 4,539.25" open>
  <div class="tablewrap"><table class="table table--compact">…</table></div>
</EcoDisclosure>
```

React:

```tsx
<EcoDisclosure title="Invoice lines" count={4} meta="Total 4,539.25" defaultOpen>
  <div className="tablewrap"><table className="table table--compact">…</table></div>
</EcoDisclosure>
```

### Accordion

Left: each opens on its own. Right: exclusive, one open at a time, for parallel answers such as FAQs.

Vue:

```vue
<EcoDisclosureGroup>
  <EcoDisclosure title="Payment terms" open>…</EcoDisclosure>
  <EcoDisclosure title="Delivery" meta="Incoterms DAP">…</EcoDisclosure>
  <EcoDisclosure title="Price lists" :count="2">…</EcoDisclosure>
  <EcoDisclosure title="Amendments" meta="None yet" disabled />
</EcoDisclosureGroup>

<EcoDisclosureGroup exclusive>
  <EcoDisclosure title="What counts as a late delivery?" open>…</EcoDisclosure>
  <EcoDisclosure title="How are disputed invoices handled?">…</EcoDisclosure>
  <EcoDisclosure title="When does a new catalogue apply?">…</EcoDisclosure>
</EcoDisclosureGroup>
```

React:

```tsx
<EcoDisclosureGroup>
  <EcoDisclosure title="Payment terms" defaultOpen>…</EcoDisclosure>
  <EcoDisclosure title="Delivery" meta="Incoterms DAP">…</EcoDisclosure>
  <EcoDisclosure title="Price lists" count={2}>…</EcoDisclosure>
  <EcoDisclosure title="Amendments" meta="None yet" disabled />
</EcoDisclosureGroup>

<EcoDisclosureGroup exclusive>
  <EcoDisclosure title="What counts as a late delivery?" defaultOpen>…</EcoDisclosure>
  <EcoDisclosure title="How are disputed invoices handled?">…</EcoDisclosure>
  <EcoDisclosure title="When does a new catalogue apply?">…</EcoDisclosure>
</EcoDisclosureGroup>
```

## EcoDisclosure

Disclosure — a section that shows its summary line and hides its detail until opened, built on native `<details>`/`<summary>`. Use it for secondary detail most readers skip (timing, notes, a breakdown behind a total); never hide something needed to finish the task. Keep the summary to one short line of plain text: the whole summary is already the control. Stack several inside `EcoDisclosureGroup` for the bordered `discs` accordion.

**Vue** · `import { EcoDisclosure } from "vue-ecosphere";`

**v-model:** `v-model:open` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | One short line of plain text (#title slot). Never put a control inside the summary. |
| `count` | `string \| number` | — | Small pill for how many items the body holds (`disc__n`). |
| `meta` | `string` | — | A figure or short fact at the end of the line (`disc__m`): "Total 4,539.25". |
| `disabled` | `boolean` | `false` | Disabled-looking: nothing to show yet. Say why in `meta` ("None recorded"). |
| `name` | `string` | — | Native exclusive-group name; normally set by `EcoDisclosureGroup exclusive`. |
| `open` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `value: boolean` |  |
| `toggle` | `open: boolean` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `title` | — |  |
| `meta` | — |  |
| `default` | — |  |

**React** · `import { EcoDisclosure } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` | — | The summary line (`disc__t`): text or a node. |
| `count` | `number \| string` | — | Small pill for how many items the body holds (`disc__n`). |
| `meta` | `ReactNode` | — | A figure or short fact at the end of the line (`disc__m`): "Total 4,539.25". Text or a node. |
| `disabled` | `boolean` | `false` | Disabled-looking: nothing to show yet. Say why in `meta` ("None recorded"). |
| `name` | `string` | — | Native exclusive-group name; normally set by `EcoDisclosureGroup exclusive`. |
| `open` | `boolean` | `false` | Whether it is open (controlled; v-model:open). |
| `defaultOpen` | `boolean` | — | Initial value when uncontrolled. Open state, kept in step with the native details element. |
| `onOpenChange` | `(open: boolean) => void` | — | Open state, kept in step with the native details element. |
| `onToggle` | `(open: boolean) => void` | — | The reader opened or closed it. |
| `children` | `ReactNode` | — | The detail (`disc__b`). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoDisclosureGroup

DisclosureGroup — the bordered `discs` accordion: one frame, hairline dividers, 48px rows. Each item opens on its own by default; `exclusive` keeps one open at a time (the native `details[name]` behaviour) for parallel, mutually exclusive answers such as FAQs. Do not nest an accordion inside an accordion.

**Vue** · `import { EcoDisclosureGroup } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `exclusive` | `boolean` | `false` |  |
| `name` | `string` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoDisclosureGroup } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `exclusive` | `boolean` | `false` | One open at a time. |
| `name` | `string` | — | Explicit group name (defaults to a generated id). |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A section that shows its summary line and hides its detail until opened, built on the native `<details>` and `<summary>`: `disc` on its own, or several stacked in a bordered `discs` accordion.

You provide the summary text, any count or value, the detail content, and whether it starts open. The component provides the summary row with its chevron, count and value, the indented body, the open, closed and disabled-looking states, and the accordion frame. Opening and closing, keyboard support and the expanded state for assistive technology come from the browser, so there is no script to write and no `aria-expanded` to keep in step. It follows the ARIA disclosure pattern.

**Markup.** `<details class="disc">` holds `<summary class="disc__s">` and then `<div class="disc__b">`. Inside the summary, in order: the chevron `<svg class="disc__c" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`, the title in `disc__t`, then optionally a count in `disc__n` and a value in `disc__m`. The chevron points right when closed and turns down when open. The native marker is hidden. Add `open` to the `details` to start it open. Keep the summary to one short line of plain text; never put a link, button or field inside it, because the whole summary is already the control.

- **Count** (`disc__n`): a small pill for how many items the body holds ("Details needing attention 3"). Use it when the number helps decide whether to open.
- **Value** (`disc__m`): a figure or short fact pushed to the end of the line ("Total 4,539.25", "Incoterms DAP"), so the reader often does not need to open it at all.
- **Body** (`disc__b`): indented 24px to line up with the title. It takes a `kv` list, a `table` in a `tablewrap`, a `ul` of notes, `body-sm` paragraphs or a `pre` of source text.

**Disabled-looking.** A native disclosure cannot be disabled. When there is nothing to show yet, either leave the disclosure out or keep it in place for a stable layout: set `aria-disabled="true"` on the summary, say why in `disc__m` ("None recorded") and point the summary's `aria-describedby` at it, and cancel the toggle with `event.preventDefault()` in the summary's `click` handler (Enter and Space fire `click` too). The title, chevron and count turn to `--text-disabled`; the reason stays in `--text-secondary` so it can be read. The summary stays focusable, so keyboard and screen-reader users still find it and hear why it is unavailable.

**Accordion** (`discs`). Put several `disc` elements directly inside a `discs` frame. It draws one border with `--r-lg` corners, divides the items with `--border`, gives each summary a 48px row with a hover fill, and indents the body under the title. By default each item opens on its own. To keep one open at a time, give every `details` in the group the same `name` attribute (`name="supplier-faq"`): the browser closes the others when one opens. Use the exclusive form for parallel, mutually exclusive answers such as FAQs or alternative options; leave it independent when the reader may want to compare two sections side by side.

Use a disclosure for secondary detail that most readers skip: timing and worker details, extraction notes, the full source text behind a summary, a breakdown behind a total. Do not hide something the reader needs to finish the task, such as a required field or an error, inside a closed disclosure. Do not use it for navigation between views; use `Tabs` with routes. Do not nest an accordion inside an accordion.

Accessibility: the `summary` is a native toggle in the tab order, operated with Enter and Space, and its open state is exposed by the browser. Keyboard focus shows the `--border-focus` outline around the summary (inset inside `discs`, so the frame does not clip it). The chevron is decorative. The chevron turn is the only motion, and it is removed under `prefers-reduced-motion: reduce`. Write the title so it makes sense on its own when listed among the page's controls.
