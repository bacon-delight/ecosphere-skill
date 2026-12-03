# Checkbox

Group: Forms · Docs: https://ecosphere.dev/docs/forms/checkbox · Components: `EcoCheckbox`, `EcoCheckboxGroup`

A labelled on/off choice, with an optional hint, and checkgroup for a set of related choices under one legend.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/checkbox

## EcoCheckbox

Checkbox — a labelled on/off choice: the native `cbox` inside a `checkbox` label, so the whole line toggles. Write the label as the thing that becomes true when checked. Set `indeterminate` on a parent box whose children are partly checked (it is a property, not an attribute).

**Vue** · `import { EcoCheckbox } from "vue-ecosphere";`

**v-model:** `v-model` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | The thing that becomes true when checked. Default slot overrides. |
| `hint` | `string` | — | Second line (`checkbox__h`), e.g. why the box is disabled. |
| `indeterminate` | `boolean` | `false` | Set as a property on the input, for a partly checked parent. |
| `disabled` | `boolean` | `false` | Say why in the hint. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid` (a group shows one `field__err` for all its boxes). |
| `value` | `string` | — | Native value attribute. |
| `name` | `string` | — |  |
| `modelValue` | `boolean` | `false` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: boolean` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `hint` | — |  |

**React** · `import { EcoCheckbox } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | The thing that becomes true when checked; `children` override it. |
| `hint` | `ReactNode` | — | Second line (`checkbox__h`), e.g. why the box is disabled. Text or a node (`#hint`). |
| `indeterminate` | `boolean` | `false` | Set as a property on the input, for a partly checked parent. |
| `disabled` | `boolean` | `false` | Say why in the hint. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid` (a group shows one `field__err` for all its boxes). |
| `value` | `string` | — | Native value attribute. |
| `name` | `string` | — | Native form attributes. |
| `checked` | `boolean` | — | Checked state (controlled; v-model). |
| `defaultChecked` | `boolean` | — | Initial checked state when uncontrolled. |
| `onChange` | `(checked: boolean) => void` | — | The checked state changed (receives the new state, not the event). |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoCheckboxGroup

CheckboxGroup — related checkboxes under one legend (`fieldset.checkgroup`). `row` lays short options side by side. An error shows once, under the group, and marks every box invalid.

**Vue** · `import { EcoCheckboxGroup } from "vue-ecosphere";`

**v-model:** `v-model` (`V[]`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, disabled? } |
| `label` | `string` | — | Legend (`field__l`). |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — | One message for the whole group. |
| `invalid` | `boolean` | — |  |
| `row` | `boolean` | `false` | Lay the options out in a row (`checkgroup--row`). |
| `disabled` | `boolean` | — |  |
| `name` | `string` | — |  |
| `modelValue` | `V[]` | `[]` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: V[]` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoCheckboxGroup } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `EcoOption<V>[]` | — | { label, value, hint?, disabled? } |
| `label` | `ReactNode` | — | Legend (`field__l`). Text or a node (`#label`). |
| `required` | `boolean` | — | The legend (field__l) and its req mark. |
| `hint` | `string` | — | One line under the group; the error marks every box invalid. |
| `error` | `string` | — | One message for the whole group. |
| `invalid` | `boolean` | — |  |
| `row` | `boolean` | `false` | Lay the options out in a row (`checkgroup--row`). |
| `disabled` | `boolean` | — | Applied to every box. |
| `name` | `string` | — | Applied to every box. |
| `value` | `V[]` | `[]` | The checked values (controlled; v-model). |
| `defaultValue` | `V[]` | — | Initial checked values when uncontrolled. |
| `onChange` | `(value: V[]) => void` | — | The checked values changed. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
