# Disclosure

Group: Navigation · Docs: https://ecosphere.dev/docs/navigation/disclosure · Components: `EcoDisclosure`, `EcoDisclosureGroup`

A section that shows its summary line and hides its detail until opened, on native details and summary — alone, or stacked in a bordered accordion.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/navigation/disclosure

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
