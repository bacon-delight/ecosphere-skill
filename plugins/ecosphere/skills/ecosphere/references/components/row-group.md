# Row group

Group: Data display · Docs: https://ecosphere.dev/docs/data/row-group · Components: `EcoRowGroup`, `EcoRowItem`

A titled band with its rows underneath: the unit you repeat when a list is ranked or bucketed rather than flat.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/row-group

## EcoRowGroup

RowGroup — a titled band with its rows underneath: the unit you repeat when a list is ranked or bucketed rather than flat. The band dot takes the same `dot1`…`dot6` ramp as `score`, so a group's colour and its rows' scores agree. Two or three groups per view.

**Vue** · `import { EcoRowGroup } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | Band title. |
| `tone` | `EcoScoreStep` | `1` | Band dot / default score step, 1…6. |
| `level` | `2 \| 3 \| 4` | `2` | Heading level of the band title. |
| `items` | `EcoRowItemData[]` | — | Rows as data; or put `EcoRowItem`s in the default slot. |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `open` | `item: EcoRowItemData` |  |
| `action` | `item: EcoRowItemData` |  |
| `save` | `item: EcoRowItemData` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `default` | — |  |
| `actions` | `{ item: EcoRowItemData; }` |  |

**React** · `import { EcoRowGroup } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` | — | Band title. |
| `tone` | `EcoScoreStep` | `1` | Band dot / default score step, 1…6. |
| `level` | `2 \| 3 \| 4` | `2` | Heading level of the band title. |
| `items` | `EcoRowItemData[]` | — | Rows as data; or put `EcoRowItem`s in `children`. |
| `onOpen` | `(item: EcoRowItemData) => void` | — | A data row was opened. |
| `onSave` | `(item: EcoRowItemData) => void` | — | A data row's save button was pressed. |
| `onAction` | `(item: EcoRowItemData) => void` | — | A data row's primary was pressed. |
| `renderActions` | `(scope: { item: EcoRowItemData }) => ReactNode` | — | Replaces each data row's badge, save button and primary (`#actions="{ item }"`). |
| `children` | `ReactNode` | — | `EcoRowItem`s, instead of `items`. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.

## EcoRowItem

RowItem — one row of a RowGroup: avatar, a name with its `score` pill, a qualifier line, then a status badge and the row's actions. The name is the row's button: it takes Tab, Enter and Space, is described by the score, qualifier and status, and its hit area is stretched over the whole row in CSS. The row itself has no role and no handler, so its action buttons stay real buttons to a screen reader.

**Vue** · `import { EcoRowItem } from "vue-ecosphere";`

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — |  |
| `hint` | `string` | — |  |
| `initials` | `string` | — |  |
| `score` | `string` | — | Score pill text, e.g. "95%". |
| `scoreTone` | `EcoScoreStep` | `1` |  |
| `status` | `EcoDataBadge` | — |  |
| `saveButton` | `boolean` | `true` | Show the save (bookmark) button. |
| `saved` | `boolean` | — |  |
| `saveLabel` | `string` | `"Save"` |  |
| `actionLabel` | `string` | `"Open"` | Primary action label (default "Open"); empty string hides it. |
| `selected` | `boolean` | — |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `open` | `event: MouseEvent \| KeyboardEvent` |  |
| `action` | — |  |
| `save` | — |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `avatar` | — |  |
| `actions` | — |  |

**React** · `import { EcoRowItem } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` | — |  |
| `hint` | `string` | — |  |
| `initials` | `string` | — |  |
| `avatar` | `ReactNode` | — | Replaces the initials avatar (`#avatar`). |
| `score` | `string` | — | Score pill text, e.g. "95%". |
| `scoreTone` | `EcoScoreStep` | `1` |  |
| `status` | `EcoDataBadge` | — |  |
| `saveButton` | `boolean` | `true` | Show the save (bookmark) button. |
| `saved` | `boolean` | — |  |
| `saveLabel` | `string` | `"Save"` |  |
| `actionLabel` | `string` | `"Open"` | Primary action label (default "Open"); empty string hides it. |
| `selected` | `boolean` | — |  |
| `actions` | `ReactNode` | — | Replaces the status badge, save button and primary (`#actions`). |
| `onOpen` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | The row was opened: a click anywhere on it outside its actions, or Enter / Space on its name button. The name button's hit area covers the row, so the event comes from that button. |
| `onSave` | `() => void` | — | Row opened (a click anywhere on it, or Enter / Space on its name, a button that covers the row), bookmark toggled, primary clicked. |
| `onAction` | `() => void` | — | Row opened (a click anywhere on it, or Enter / Space on its name, a button that covers the row), bookmark toggled, primary clicked. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
