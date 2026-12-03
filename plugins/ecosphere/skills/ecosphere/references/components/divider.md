# Divider

Group: Layout · Docs: https://ecosphere.dev/docs/layout/divider · Components: `EcoDivider`

A hairline between two runs of content on one surface, optionally naming the run below it.

## Examples

### Rule

An hr in the border colour, a card gap above and below.

Vue:

```vue
<p class="body-sm">Fees are billed per term.</p>
<EcoDivider />
<p class="body-sm">Late fees apply after the 10th.</p>
```

React:

```tsx
<p className="body-sm">Fees are billed per term.</p>
<EcoDivider />
<p className="body-sm">Late fees apply after the 10th.</p>
```

### Labelled

The label names the fields that follow, so the rule sits a section gap below what came before and a card gap above what it heads.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const student = ref("Kiara Casmer");
const grade = ref("Grade 7");
const guardian = ref("");
const phone = ref("");
</script>

<template>
<EcoDivider label="Student" first />
<EcoFieldGrid first>
  <EcoTextField v-model="student" label="Name" />
  <EcoTextField v-model="grade" label="Grade" />
</EcoFieldGrid>
<EcoDivider label="Guardian details" />
<EcoFieldGrid first>
  <EcoTextField v-model="guardian" label="Name" />
  <EcoTextField v-model="phone" label="Phone" type="tel" />
</EcoFieldGrid>
</template>
```

React:

```tsx
<EcoDivider label="Student" first />
<EcoFieldGrid first>
  <EcoTextField value={student} onChange={setStudent} label="Name" />
  <EcoTextField value={grade} onChange={setGrade} label="Grade" />
</EcoFieldGrid>
<EcoDivider label="Guardian details" />
<EcoFieldGrid first>
  <EcoTextField value={guardian} onChange={setGuardian} label="Name" />
  <EcoTextField value={phone} onChange={setPhone} label="Phone" type="tel" />
</EcoFieldGrid>
```

### Centred

For a short word between two alternatives.

```vue
<EcoDivider label="Or" align="center" />
```

## EcoDivider

Divider — a hairline between two runs of content that belong to the same surface. With a `label` it names the run below it ("Guardian details") in small caps, so it sits further from what came before than from what follows; keep the label to a few words. Between cards or page sections, use the section's own spacing instead of a rule. Set `first` when it opens its container (drops the top margin).

**Vue** · `import { EcoDivider } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Text set on the rule (`divider__t`); the default slot overrides it. Without either, a plain `<hr>`. |
| `align` | `"start" \| "center"` | `"start"` | Where the label sits: at the start of the rule (the usual case) or centred on it. |
| `first` | `boolean` | `false` | First thing in its container: drops the top margin (`divider--first`). |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoDivider } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Text set on the rule (`divider__t`); `children` override it. Without either, a plain `<hr>`. |
| `align` | `"start" \| "center"` | `"start"` | Where the label sits: at the start of the rule (the usual case) or centred on it. |
| `first` | `boolean` | `false` | First thing in its container: drops the top margin (`divider--first`). |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
