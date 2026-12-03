# Text field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/text-field · Components: `EcoTextField`, `EcoField`, `EcoFieldGrid`

Labelled inputs with required marks, one line of help, and the two-up field grid.

## Examples

### Field

A label, a required mark and an example placeholder.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const email = ref("");
</script>

<template>
<EcoTextField v-model="email" label="Email" required type="email"
  placeholder="john@example.com" autocomplete="off" first />
</template>
```

React:

```tsx
const [email, setEmail] = useState("");

<EcoTextField value={email} onChange={setEmail} label="Email" required type="email"
  placeholder="john@example.com" autoComplete="off" first />
```

### Filled

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const name = ref("Kiara Casmer");
</script>

<template>
<EcoTextField v-model="name" label="Name" first />
</template>
```

React:

```tsx
const [name, setName] = useState("Kiara Casmer");

<EcoTextField value={name} onChange={setName} label="Name" first />
```

### Grid

fgrid puts two fields side by side.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const title = ref("");
const company = ref("");
</script>

<template>
<EcoFieldGrid first>
  <EcoTextField v-model="title" label="Title" required placeholder="Engineer" />
  <EcoTextField v-model="company" label="Company" required placeholder="Northwind" />
</EcoFieldGrid>
</template>
```

React:

```tsx
const [title, setTitle] = useState("");
const [company, setCompany] = useState("");

<EcoFieldGrid first>
  <EcoTextField value={title} onChange={setTitle} label="Title" required placeholder="Engineer" />
  <EcoTextField value={company} onChange={setCompany} label="Company" required placeholder="Northwind" />
</EcoFieldGrid>
```

### Hint and error

One line of help. The error replaces the hint while the value is wrong — add a domain to see the hint come back.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const handle = ref("h.cole@example");
</script>

<template>
<EcoTextField v-model="handle" label="Email" icon="mail-line"
  hint="The address every notification goes to."
  :error="/@[^@\s]+\.[a-z]{2,}$/i.test(handle) ? undefined : 'That address is missing a domain, like .com.'" first />
</template>
```

React:

```tsx
const [handle, setHandle] = useState("h.cole@example");

<EcoTextField value={handle} onChange={setHandle} label="Email" icon="mail-line"
  hint="The address every notification goes to."
  error={/@[^@\s]+\.[a-z]{2,}$/i.test(handle) ? undefined : "That address is missing a domain, like .com."} first />
```

### Password with reveal

The eye button swaps the input between password and text; the end of the box is its, so iconEnd is ignored.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const password = ref("correct horse battery");
</script>

<template>
<EcoTextField v-model="password" label="Password" type="password" reveal
  autocomplete="current-password" first />
</template>
```

React:

```tsx
const [password, setPassword] = useState("");

<EcoTextField value={password} onChange={setPassword} label="Password" type="password" reveal
  autoComplete="current-password" first />
```

### Your own control in a field

EcoField wraps any control with the label and help line.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const own = ref("Northwind");
</script>

<template>
<EcoField label="Workspace" for="ws" hint="Shown in the sidebar." first>
  <input id="ws" v-model="own" class="input" />
</EcoField>
</template>
```

React:

```tsx
const [own, setOwn] = useState("Northwind");

<EcoField label="Workspace" htmlFor="ws" hint="Shown in the sidebar." first>
  <input id="ws" className="input" value={own} onChange={(e) => setOwn(e.target.value)} />
</EcoField>
```

## EcoTextField

TextField — a labelled `input` with an optional required mark and one line of help. Put a glyph inside the box with `icon` (or `iconEnd`); the glyph is inert and never a button. For a password, add `reveal`: an eye button at the end of the box shows and hides what was typed (it takes the end of the box over `iconEnd`). Extra attributes (name, autocomplete, inputmode, listeners) go to the `<input>`.

**Vue** · `import { EcoTextField } from "vue-ecosphere";`

**v-model:** `v-model` (`string`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Field label (field__l), wired to the input with for/id. |
| `required` | `boolean` | `false` | Adds the req mark after the label. |
| `hint` | `string` | — | One line of help: the format or the range. |
| `error` | `string` | — | Replaces the hint and sets aria-invalid. Never stack the two. |
| `invalid` | `boolean` | `false` | Invalid without a message. |
| `first` | `boolean` | `false` | First field in its container: drops the top margin (field--first). |
| `disabled` | `boolean` | — |  |
| `readonly` | `boolean` | — |  |
| `id` | `string` | — | Input id; generated when omitted. |
| `type` | `"number" \| "search" \| "text" \| "email" \| "password" \| "tel" \| "url"` | `"text"` | Native input type. |
| `placeholder` | `string` | — | An example value, never the label. |
| `icon` | `string` | — | Leading glyph inside the box (`ifield` + `ifield__ico`). |
| `iconEnd` | `string` | — | Trailing glyph inside the box (`ifield--end`). Ignored while `reveal` shows its button. |
| `reveal` | `boolean` | `false` | With `type="password"`: a show/hide button at the end of the box (`aria-pressed` while shown). |
| `showLabel` | `string` | `"Show password"` | Accessible name of the reveal button while the password is hidden. |
| `hideLabel` | `string` | `"Hide password"` | Accessible name of the reveal button while the password is shown. |
| `modelValue` | `string` | `""` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: string` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoTextField } from "react-ecosphere";` · `ref` gives the `HTMLInputElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"text" \| "email" \| "password" \| "tel" \| "url" \| "search" \| "number"` | `"text"` | Native input type. |
| `placeholder` | `string` | — | An example value, never the label. |
| `icon` | `IconName` | — | Leading glyph inside the box (`ifield` + `ifield__ico`). |
| `iconEnd` | `IconName` | — | Trailing glyph inside the box (`ifield--end`). Ignored while `reveal` shows its button. |
| `reveal` | `boolean` | `false` | With `type="password"`: a show/hide button at the end of the box (`aria-pressed` while shown). |
| `showLabel` | `string` | `"Show password"` | Accessible name of the reveal button while the password is hidden. |
| `hideLabel` | `string` | `"Hide password"` | Accessible name of the reveal button while the password is shown. |
| `value` | `string` | `""` | The input's value (controlled; v-model). |
| `defaultValue` | `string` | — | Initial value when uncontrolled. |
| `onChange` | `(value: string) => void` | — | The value changed (receives the value, not the event). |
| `label` | `ReactNode` | — | Field label (`field__l`). Text, or a node (vue-ecosphere's `#label` slot). |
| `required` | `boolean` | `false` | Adds the `req` mark after the label. |
| `hint` | `string` | — | One line of help (`field__hint`): the format or the range. |
| `error` | `string` | — | Error text (`field__err`). Replaces the hint while set — never both. |
| `invalid` | `boolean` | `false` | Invalid without a message (sets `aria-invalid`). |
| `first` | `boolean` | `false` | First field in its container: drops the top margin (`field--first`). |
| `disabled` | `boolean` | `false` | Pair disabled with a hint that says why. |
| `id` | `string` | — | Id for the control; generated when omitted. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoField

Field — the label, the control and one line of help. A `field__hint` says the format; a `field__err` replaces it when the value is wrong. Never stack the two. Every form control in this group renders inside one; use it directly to label your own control.

**Vue** · `import { EcoField } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `required` | `boolean` | `false` |  |
| `hint` | `string` | — |  |
| `error` | `string` | — | Replaces the hint while set. |
| `first` | `boolean` | `false` | First field in its container (`field--first`). |
| `for` | `string` | — | Id of the control the label names: renders a `<label for>`. Without it the label is a `<span>`. |
| `labelId` | `string` | — | Id for the label element (for `aria-labelledby`). |
| `describedId` | `string` | — | Id given to the hint or error (for the control's `aria-describedby`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |
| `default` | — |  |
| `foot` | — |  |
| `error` | — |  |
| `hint` | — |  |
| `after` | — |  |

**React** · `import { EcoField } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Label text, or a node (vue-ecosphere's `#label` slot). |
| `required` | `boolean` | `false` | As on EcoTextField. |
| `hint` | `ReactNode` | — | One line of help; text or a node (`#hint`). |
| `error` | `ReactNode` | — | Replaces the hint while set; text or a node (`#error`). |
| `first` | `boolean` | `false` | First field in its container (`field--first`). |
| `htmlFor` | `string` | — | Id of the control the label names: renders a `<label for>`. Without it the label is a `<span>`. |
| `labelId` | `string` | — | Id for the label element (for `aria-labelledby`). |
| `describedId` | `string` | — | Id given to the hint or error (for the control's `aria-describedby`). |
| `foot` | `ReactNode` | — | Replaces the hint / error line (`#foot`). |
| `after` | `ReactNode` | — | Rendered after the help line, inside the field (`#after`). |
| `children` | `ReactNode` | — | The control. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoFieldGrid

Field grid — two fields side by side (`fgrid`), e.g. Title and Company.

**Vue** · `import { EcoFieldGrid } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `first` | `boolean` | `false` | First thing in its container: drops the top margin (`fgrid--first`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoFieldGrid } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `first` | `boolean` | `false` | First thing in its container: drops the top margin (`fgrid--first`). |
| `children` | `ReactNode` | — | Two fields. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
