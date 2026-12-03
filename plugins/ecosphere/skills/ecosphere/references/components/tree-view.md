# Tree view

Group: Data display · Docs: https://ecosphere.dev/docs/data/tree-view · Components: `EcoTreeView`

A hierarchy of links: the ancestor path down to the current node, then its children in branches that open and load the first time they open.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/data/tree-view

## EcoTreeView

TreeView — a hierarchy: the path of ancestors down to the current node, then that node's children in branches that open with a disclosure button, tied to their parent by connector lines. By default it follows the ARIA disclosure pattern (names are links, toggles are buttons, Tab moves through them). With `selectable` it becomes a selection widget on the full ARIA tree pattern: `role="tree"`, one roving tab stop, Up/Down, Right/Left to open, close or move, Home/End, type-ahead, and Enter/Space to select (`v-model:selected`). Open branches live in `v-model:expanded`; listen to `toggle` to load a branch the first time it opens. A node that repeats among its ancestors is never expanded again.

**Vue** · `import { EcoTreeView } from "vue-ecosphere";`

**v-model:** `v-model:expanded` (`string[]`), `v-model:selected` (`string \| string[] \| null`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` (required) | `EcoTreeNode[]` | — | { id, label, href?, meta?, icon?, badges?, current?, path?, note?, children?, hasChildren?, state?, stateText?, more?, selectable? }. |
| `label` | `string` | — | Accessible name: whose hierarchy this is ("Hierarchy of North region"). |
| `labelledby` | `string` | — | Id of a visible element naming the tree. |
| `tight` | `boolean` | `false` | Narrow container spacing (`tree--tight`). |
| `selectable` | `boolean` | `false` | Selection widget (`role="tree"`) instead of navigation. |
| `multiple` | `boolean` | — | Allow several selected items (`v-model:selected` is an array). |
| `selectParents` | `boolean` | — | In a selectable tree, let nodes with children be selected too. |
| `maxDepth` | `number` | `8` | Levels shown before deeper nodes stop offering a toggle. |
| `expanded` | `string[]` | `[]` |  |
| `selected` | `string \| string[] \| null` | `null` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:expanded` | `value: string[]` |  |
| `update:selected` | `value: string \| string[] \| null` |  |
| `retry` | `node: EcoTreeNode` |  |
| `toggle` | `node: EcoTreeNode, open: boolean` |  |
| `more` | `node: EcoTreeNode` |  |
| `select` | `node: EcoTreeNode` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `more` | `{ node: EcoTreeNode; }` |  |

**React** · `import { EcoTreeView } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` (required) | `EcoTreeNode[]` | — | { id, label, href?, meta?, icon?, badges?, current?, path?, note?, children?, hasChildren?, state?, stateText?, more?, selectable? }. |
| `label` | `string` | — | Accessible name: whose hierarchy this is ("Hierarchy of North region"). |
| `labelledby` | `string` | — | Id of a visible element naming the tree. |
| `tight` | `boolean` | `false` | Narrow container spacing (`tree--tight`). |
| `selectable` | `boolean` | `false` | Selection widget (`role="tree"`) instead of navigation. |
| `multiple` | `boolean` | `false` | Allow several selected items (`selected` is an array). |
| `selectParents` | `boolean` | `false` | In a selectable tree, let nodes with children be selected too. |
| `maxDepth` | `number` | `8` | Levels shown before deeper nodes stop offering a toggle. |
| `expanded` | `string[]` | `[]` | Ids of the open branches (controlled; v-model:expanded). |
| `defaultExpanded` | `string[]` | — | Initial value when uncontrolled. Open branches. Keep it in the URL; open the current node by default. |
| `onExpandedChange` | `(expanded: string[]) => void` | — | Open branches. Keep it in the URL; open the current node by default. |
| `selected` | `string \| string[] \| null` | `null` | The selected id, or ids with `multiple` (controlled; v-model:selected). |
| `defaultSelected` | `string \| string[] \| null` | — | Initial value when uncontrolled. Selected node id (an array with multiple). |
| `onSelectedChange` | `(selected: string \| string[] \| null) => void` | — | Selected node id (an array with multiple). |
| `onToggle` | `(node: EcoTreeNode, open: boolean) => void` | — | A branch was opened or closed. Load it the first time it opens. |
| `onSelect` | `(node: EcoTreeNode) => void` | — | A node was selected (or, with `multiple`, toggled). |
| `onRetry` | `(node: EcoTreeNode) => void` | — | Retry was pressed in a branch that failed to load. |
| `onMore` | `(node: EcoTreeNode) => void` | — | A branch's "show more" button was pressed. |
| `renderMore` | `(node: EcoTreeNode) => ReactNode` | — | Replaces the "show more" button of every branch that has `more` (the `#more` slot), e.g. a link to the next page. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
