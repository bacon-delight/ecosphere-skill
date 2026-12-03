# Text field

Group: Forms · Docs: https://ecosphere.dev/docs/forms/text-field · Components: `EcoTextField`, `EcoField`, `EcoFieldGrid`

Labelled inputs with required marks, one line of help, and the two-up field grid.

## Examples

### Field

A label, a required mark and an example placeholder.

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

### Filled

```vue
<script setup lang="ts">
import { ref } from "vue";

const name = ref("Kiara Casmer");
</script>

<template>
<EcoTextField v-model="name" label="Name" first />
</template>
```

### Grid

fgrid puts two fields side by side.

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

### Hint and error

One line of help. The error replaces the hint while the value is wrong — add a domain to see the hint come back.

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

### Password with reveal

The eye button swaps the input between password and text; the end of the box is its, so iconEnd is ignored.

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

### Your own control in a field

EcoField wraps any control with the label and help line.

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
