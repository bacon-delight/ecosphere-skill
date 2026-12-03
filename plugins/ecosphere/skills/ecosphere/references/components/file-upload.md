# File upload

Group: Forms · Docs: https://ecosphere.dev/docs/forms/file-upload · Components: `EcoFileUpload`

A file picker for one or more files, with the queue of picked files and their upload states.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/forms/file-upload

## EcoFileUpload

FileUpload — the `upload` panel opens a hidden file input from a real button, and the `uplist` queue under it shows each file with its size, status, any error and a remove control. Drag and drop is an enhancement (`is-dragover`); the Choose button always stays. While a file uploads, remove and Add more are disabled so the queue cannot change under it. Uploading is your code: report each file's state through `status`.

**Vue** · `import { EcoFileUpload } from "vue-ecosphere";`

**v-model:** `v-model` (`File[]`)

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `required` | `boolean` | — |  |
| `hint` | `string` | — |  |
| `error` | `string` | — | Panel-level error, e.g. "Choose at least one valid PDF to upload." |
| `first` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `accept` | `string` | — | Native `accept`, e.g. ".pdf,application/pdf". |
| `multiple` | `boolean` | `true` |  |
| `maxSize` | `number` | — | Largest file in bytes; bigger files are queued as "Check file". |
| `icon` | `string` | `"file-line"` | File-type tile and row icon. |
| `emptyTitle` | `string` | `"Choose your files"` |  |
| `emptyHint` | `string` | `"Select one or more files from your computer"` |  |
| `chosenHint` | `string` | `"Add more files or review your selection below"` |  |
| `chooseLabel` | `string` | `"Choose files"` |  |
| `addLabel` | `string` | `"Add more"` |  |
| `listLabel` | `string` | `"Selected files"` |  |
| `status` | `((file: File) => EcoFileStatus)` | — | Upload state per file (waiting when undefined). |
| `validate` | `((file: File) => string)` | — | Your own validation: return the problem in the reader's terms, or nothing. |
| `modelValue` | `File[]` | `[]` |  |

**Events**

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `value: File[]` |  |
| `files` | `files: File[]` |  |
| `remove` | `file: File` |  |

**Slots**

| Slot | Slot props | Description |
| --- | --- | --- |
| `label` | — |  |

**React** · `import { EcoFileUpload } from "react-ecosphere";`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Field label. Text or a node (`#label`). |
| `required` | `boolean` | — | Field props. The error turns the panel is-invalid. |
| `hint` | `string` | — | Field props. The error turns the panel is-invalid. |
| `error` | `string` | — | Panel-level error, e.g. "Choose at least one valid PDF to upload." |
| `first` | `boolean` | — | Field props. The error turns the panel is-invalid. |
| `disabled` | `boolean` | — | Field props. The error turns the panel is-invalid. |
| `accept` | `string` | `— / true / —` | Native `accept`, e.g. ".pdf,application/pdf". |
| `multiple` | `boolean` | `true` | Files that fail these are queued as Check file, never uploaded. |
| `maxSize` | `number` | `— / true / —` | Largest file in bytes; bigger files are queued as "Check file". |
| `icon` | `IconName` | `"file-line"` | File-type tile and row icon. |
| `emptyTitle` | `string` | `"Choose your files"` | Panel copy; it changes with the count. |
| `emptyHint` | `string` | `"Select one or more files from your computer"` | Panel copy; it changes with the count. |
| `chosenHint` | `string` | `"Add more files or review your selection below"` | Panel copy; it changes with the count. |
| `chooseLabel` | `string` | `"Choose files"` | Button text and the queue's name. |
| `addLabel` | `string` | `"Add more"` | Button text and the queue's name. |
| `listLabel` | `string` | `"Selected files"` | Button text and the queue's name. |
| `status` | `(file: File) => EcoFileStatus` | — | Upload state per file (waiting when undefined). |
| `validate` | `(file: File) => string` | — | Your own validation: return the problem in the reader's terms, or nothing. |
| `value` | `File[]` | `[]` | The queued files (controlled; v-model). |
| `defaultValue` | `File[]` | — | Initial queue when uncontrolled. |
| `onChange` | `(files: File[]) => void` | — | The queue changed. |
| `onFiles` | `(files: File[]) => void` | — | Files just picked or dropped (after de-duplication). |
| `onRemove` | `(file: File) => void` | — | A file was removed from the queue. |

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
