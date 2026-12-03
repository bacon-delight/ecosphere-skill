# Switch

Group: Forms · Docs: https://ecosphere.dev/docs/forms/switch · Components: `EcoSwitch`

An on/off setting that takes effect at once: a native checkbox with role=switch, so Space toggles it and it posts with a form.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/switch

## EcoSwitch

Switch — an on/off setting that takes effect the moment it flips ("Email me when a request is assigned"). When the choice only applies on Save, use a Checkbox instead. Write the label as the thing that is true while the switch is on, never "Enable …", and do not add an On/Off word beside it: the track already says so. A native `input type="checkbox" role="switch"`, so it posts with a form and Space toggles it; the whole line is the label. Set `loading` while the change saves: the switch is `aria-busy` and ignores input until it clears. Extra attributes (aria-label for a switch without a visible label, value, listeners) go to the `<input>`.

**Vue** · `import { EcoSwitch } from "vue-ecosphere";`

**v-model:** `v-model` (`boolean`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible label beside the track: the thing that is true while it is on. The default slot overrides it. |
| `hint` | `string` | — | Second line under the label (`switch__h`), wired with `aria-describedby`; say why it is disabled here. |
| `disabled` | `boolean` | `false` | Say why in the hint. |
| `loading` | `boolean` | `false` | A save in flight: `aria-busy`, a small indicator in the thumb, and the switch ignores input. |
| `size` | `"md" \| "sm"` | `"md"` | `sm` for dense rows and table cells. |
| `name` | `string` | — | Native name attribute; the form posts `on` (or `value`) while it is on. |
| `id` | `string` | — | Input id; generated when omitted. |
| `modelValue` | `boolean` | `false` | On state. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: boolean` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `hint` | — |  |

**React** · `import { EcoSwitch } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible label beside the track: the thing that is true while it is on. `children` override it. |
| `hint` | `ReactNode` | — | Second line under the label (`switch__h`), wired with `aria-describedby`; say why it is disabled here. Text or a node (`#hint`). |
| `disabled` | `boolean` | `false` | Say why in the hint. |
| `loading` | `boolean` | `false` | A save in flight: `aria-busy`, a small indicator in the thumb, and the switch ignores input. |
| `size` | `"md" \| "sm"` | `"md"` | `sm` for dense rows and table cells. |
| `name` | `string` | — | Native name attribute; the form posts `on` (or `value`) while it is on. |
| `id` | `string` | — | Input id; generated when omitted. |
| `checked` | `boolean` | — | On state (controlled; v-model). |
| `defaultChecked` | `boolean` | — | Initial on state when uncontrolled. |
| `onChange` | `(checked: boolean) => void` | — | The on state changed (receives the new state, not the event). |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
