# Hero

Group: Layout · Docs: https://ecosphere.dev/docs/layout/hero · Components: `EcoHero`, `EcoHeroPanelRow`

The dashboard moment: gradient wash with noise, a count, on-fill CTAs and a glass follow-ups panel.

## Examples

### Hero

One gradient wash per screen, and never behind data. The key words of the line are set in white; the rest stays at 70%.

Vue:

```vue
<EcoHero
  eyebrow="Saturday, 8 August"
  :count="14"
  unit="requests"
  line="are waiting on"
  highlight="an owner"
  sub="Ordered by how long they have been open. Four have been waiting more than a week."
  :panel-count="6"
  panel-label="Reminders due"
>
  <template #cta>
    <EcoButton variant="onfill" icon-end="arrow-right-line">Assign them</EcoButton>
    <EcoButton variant="ghostfill">View all requests</EcoButton>
  </template>
  <template #panel>
    <EcoHeroPanelRow initials="CR" name="Certificate renewal" hint="api.internal · 6 days" />
    <EcoHeroPanelRow initials="UR" name="Unassigned reports" hint="14 items · no owner" />
    <EcoHeroPanelRow initials="SF" name="Stale feature flags" hint="9 flags · 90 days" />
  </template>
  <template #panel-foot>
    <EcoButton variant="ghostfill" size="sm" wide>View all reminders</EcoButton>
  </template>
</EcoHero>
```

React:

```tsx
<EcoHero
  eyebrow="Saturday, 8 August"
  count={14}
  unit="requests"
  line="are waiting on"
  highlight="an owner"
  sub="Ordered by how long they have been open. Four have been waiting more than a week."
  panelCount={6}
  panelLabel="Reminders due"
  cta={
    <>
      <EcoButton variant="onfill" iconEnd="arrow-right-line">Assign them</EcoButton>
      <EcoButton variant="ghostfill">View all requests</EcoButton>
    </>
  }
  panel={
    <>
      <EcoHeroPanelRow initials="CR" name="Certificate renewal" hint="api.internal · 6 days" />
      <EcoHeroPanelRow initials="UR" name="Unassigned reports" hint="14 items · no owner" />
      <EcoHeroPanelRow initials="SF" name="Stale feature flags" hint="9 flags · 90 days" />
    </>
  }
  panelFoot={<EcoButton variant="ghostfill" size="sm" wide>View all reminders</EcoButton>}
/>
```

## EcoHero

Hero — the dashboard moment: the one gradient wash per screen (with noise), a big count, a line with its key words in white (`hi`), on-fill CTAs and an optional glass panel of follow-ups beside it. Never put it behind data. Buttons inside take `onfill` / `ghostfill`.

**Vue** · `import { EcoHero } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | On-fill eyebrow, usually the date ("Saturday, 8 August"). |
| `count` | `string \| number` | — | The figure (`hero__n`). |
| `unit` | `string` | — | Unit after the figure ("requests"). |
| `line` | `string` | — | The line under the count, before the highlighted part. |
| `highlight` | `string` | — | The words set in white (`hi`). |
| `lineEnd` | `string` | — | Text after the highlighted part. |
| `sub` | `string` | — | One or two sentences under the line. |
| `panelCount` | `string \| number` | — | Figure in the side panel's head (`panel__n`). |
| `panelLabel` | `string` | — | Label in the side panel's head ("Reminders due"). |
| `as` | `"h2" \| "h1" \| "p"` | `"h1"` | Heading level of the line. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `eyebrow` | — |  |
| `line` | — |  |
| `sub` | — |  |
| `cta` | — |  |
| `default` | — |  |
| `panel` | — |  |
| `panel-foot` | — |  |

**React** · `import { EcoHero } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | — | On-fill eyebrow, usually the date ("Saturday, 8 August"); text or a node. |
| `count` | `number \| string` | — | The figure (`hero__n`). |
| `unit` | `string` | — | Unit after the figure ("requests"). |
| `line` | `ReactNode` | — | The line under the count, before the highlighted part. Pass a node (with `highlight` and `lineEnd` unset) to write the whole line yourself. |
| `highlight` | `string` | — | The words set in white (`hi`). |
| `lineEnd` | `string` | — | Text after the highlighted part. |
| `sub` | `ReactNode` | — | One or two sentences under the line; text or a node. |
| `panelCount` | `number \| string` | — | Figure in the side panel's head (`panel__n`). |
| `panelLabel` | `string` | — | Label in the side panel's head ("Reminders due"). |
| `as` | `"h1" \| "h2" \| "p"` | `"h1"` | Heading level of the line. |
| `cta` | `ReactNode` | — | On-fill buttons (`hero__cta`): `onfill` and `ghostfill` only. |
| `panel` | `ReactNode` | — | Panel rows (`EcoHeroPanelRow`). |
| `panelFoot` | `ReactNode` | — | The panel's footer action (`panel__foot`). |
| `children` | `ReactNode` | — | More content at the end of `hero__main`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoHeroPanelRow

HeroPanelRow — one follow-up in the hero's glass panel (`prow`): initials, a name, a muted hint line, and a chevron. The whole row is the button.

**Vue** · `import { EcoHeroPanelRow } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | Row title (`prow__n`); the default slot overrides it. |
| `hint` | `string` | — | Second line (`prow__h`): "api.internal · 6 days". |
| `initials` | `string` | — | Initials in the avatar; derived from `name` when omitted. |
| `href` | `string` | — | Render as a link. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `click` | `event: MouseEvent` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |

**React** · `import { EcoHeroPanelRow } from "react-ecosphere";` · `ref` gives the `HTMLButtonElement | HTMLAnchorElement`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — | Row title (`prow__n`); `children` override it. |
| `hint` | `string` | — | Second line (`prow__h`): "api.internal · 6 days". |
| `initials` | `string` | — | Initials in the avatar; derived from `name` when omitted. |
| `href` | `string` | — | Render as a link. |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | — |  |
| `children` | `ReactNode` | — |  |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

The Hero showcase page from the standalone version (`components/Layout/Hero/Hero.html`): plain HTML with the system’s classes — copy the markup.
