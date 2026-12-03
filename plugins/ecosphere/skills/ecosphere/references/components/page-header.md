# Page header

Group: Layout · Docs: https://ecosphere.dev/docs/layout/page-header · Components: `EcoPageHeader`

Eyebrow, title, one sentence of what the screen governs, and the actions on the same baseline.

## Examples

### With a subtitle and three actions

Keep one primary: the act the screen exists for.

Vue:

```vue
<EcoPageHeader
  eyebrow="Institution setup"
  title="Classes, sections and rooms"
  description="Everything downstream reads from here — the timetable validator, the registers, the report-card template and what guardians see in their app."
>
  <template #actions>
    <EcoButton variant="tertiary">Import from CSV</EcoButton>
    <EcoButton>Add a section</EcoButton>
    <EcoButton variant="primary" icon="add-line">New class</EcoButton>
  </template>
</EcoPageHeader>
```

React:

```tsx
<EcoPageHeader
  eyebrow="Institution setup"
  title="Classes, sections and rooms"
  description="Everything downstream reads from here — the timetable validator, the registers, the report-card template and what guardians see in their app."
  actions={
    <>
      <EcoButton variant="tertiary">Import from CSV</EcoButton>
      <EcoButton>Add a section</EcoButton>
      <EcoButton variant="primary" icon="add-line">New class</EcoButton>
    </>
  }
/>
```

### Title only, scoped by a cycle

A scope control belongs in the header, ahead of the buttons.

Vue:

```vue
<EcoPageHeader eyebrow="Admissions" title="Applicants">
  <template #actions>
    <!-- a scope control goes ahead of the buttons -->
    <div class="cycsel">
      <button class="cycbtn" type="button" aria-expanded="false">
        <span class="cycbtn__k">Cycle</span><span>2027–28</span>
        <svg class="cycbtn__c" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
    </div>
    <EcoButton variant="primary">Record an enquiry</EcoButton>
  </template>
</EcoPageHeader>
```

React:

```tsx
<EcoPageHeader
  eyebrow="Admissions"
  title="Applicants"
  actions={
    <>
      {/* a scope control goes ahead of the buttons */}
      <div className="cycsel">
        <button className="cycbtn" type="button" aria-expanded="false">
          <span className="cycbtn__k">Cycle</span><span>2027–28</span>
          <svg className="cycbtn__c" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>
      <EcoButton variant="primary">Record an enquiry</EcoButton>
    </>
  }
/>
```

## EcoPageHeader

PageHeader — eyebrow, title, one sentence of what the screen governs, and the actions on the same baseline. Use the description to say what depends on this screen; leave it off when the title is self-evident. Keep one primary button in `#actions`; a scope control (CycleSelect) goes ahead of the buttons. Actions wrap rather than compress.

**Vue** · `import { EcoPageHeader } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Display face at 25px (ptitle). #title slot overrides it. |
| `eyebrow` | `string` | — | Small caps label above the title. |
| `description` | `string` | — | One sentence, capped at 64ch (`psub`). |
| `as` | `"h2" \| "h3" \| "h1"` | `"h2"` | Heading level of the title. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `eyebrow` | — |  |
| `title` | — |  |
| `description` | — |  |
| `actions` | — |  |

**React** · `import { EcoPageHeader } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | The title (`ptitle`): text or a node. |
| `eyebrow` | `ReactNode` | — | Small caps label above the title: text or a node. |
| `description` | `ReactNode` | — | One sentence, capped at 64ch (`psub`): text or a node. |
| `as` | `"h1" \| "h2" \| "h3"` | `"h2"` | Heading level of the title. |
| `actions` | `ReactNode` | — | One primary and the rest secondary or tertiary (`pacts`); they wrap rather than compress. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.1. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

Eyebrow, title, one sentence of what the screen governs, and the actions on the same baseline.

`ptitle` is the display face at 25px; `psub` is capped at 64ch and set in `--text-secondary`. Use the subtitle to say what *depends* on this screen — which registers, which report card, which guardian view — because that is the question someone lands with, and it is the one thing the navigation cannot answer. Leave it off when the title is self-evident.

Actions sit in `pacts` and wrap rather than compress. Keep one `btn--primary` and let it be the act the screen exists for; everything else is `btn--secondary` or `btn--tertiary`. A scope control belongs here too, ahead of the buttons — see `CycleSelect`.

`page` is the column the header sits in: it takes the remaining width beside a sidebar and reserves 64px at the foot so the last card is never flush against the viewport.
