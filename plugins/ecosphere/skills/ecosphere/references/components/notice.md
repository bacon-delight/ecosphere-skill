# Notice

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/notice · Components: `EcoNotice`

An inline plan or limit notice with an icon, a body and one action.

## Examples

### Notice

The icon sits with the first line; the action centres itself. Vertical spacing is the parent's job.

```vue
<EcoNotice
  title="You have used all 20 requests on your plan today."
  text="Your limit resets at 9:00 AM. Everything already submitted is unaffected, and nothing unsaved is lost."
  action="See plans"
  @action="openPlans"
/>
```

## EcoNotice

Notice — an inline plan or limit notice: an icon, a bold fact then what it means, and at most one action link. The row aligns to the top so the icon sits with the first line; the action centres itself. Vertical spacing is the parent's job (no outer margin).

`import { EcoNotice } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | The fact, set in bold ("You have used all 20 requests on your plan today."). |
| `text` | `string` | — | What it means; the default slot overrides it. |
| `icon` | `string` | `"information-line"` | Leading icon (notice__i). |
| `action` | `string` | — | Action link label (emits `action`); or use the `action` slot. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `action` | — | One action link (notice__a); emits action. Or use the #action slot. |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `action` | — |  |
