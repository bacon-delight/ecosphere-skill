# File upload

Group: Forms · Docs: https://ecosphere.dev/docs/forms/file-upload · Components: `EcoFileUpload`

A file picker for one or more files, with the queue of picked files and their upload states.

## Examples

### Picker

Choose or drop PDFs. Empty or oversized files are queued as Check file; press Upload with nothing chosen to see the panel error.

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";

const tried = ref(false);
</script>

<template>
<EcoFileUpload v-model="files" label="Supplier contracts" required
  accept=".pdf,application/pdf" :max-size="25 * 1024 * 1024" icon="file-pdf-2-line"
  empty-title="Choose your contracts" empty-hint="Select one or more PDFs from your computer"
  chosen-hint="Add more PDFs or review your selection below"
  choose-label="Choose PDFs" list-label="Selected contracts"
  hint="PDF only · Up to 25 MB per file"
  :error="tried && !files.length ? 'Choose at least one valid PDF to upload.' : undefined" first />
</template>
```

React:

```tsx
const [files, setFiles] = useState<File[]>([]);

<EcoFileUpload value={files} onChange={setFiles} label="Supplier contracts" required
  accept=".pdf,application/pdf" maxSize={25 * 1024 * 1024} icon="file-pdf-2-line"
  emptyTitle="Choose your contracts" emptyHint="Select one or more PDFs from your computer"
  chosenHint="Add more PDFs or review your selection below"
  chooseLabel="Choose PDFs" listLabel="Selected contracts"
  hint="PDF only · Up to 25 MB per file"
  error={tried && !files.length ? "Choose at least one valid PDF to upload." : undefined} first />
```

### Queue: uploading, saved, failed

Upload sends one file at a time and locks the queue meanwhile. One file fails; Retry remaining files sends only what is not saved.

Vue:

```vue
<script setup lang="ts">
import type { EcoFileStatus } from "vue-ecosphere";
import { reactive, ref } from "vue";

const MB = 1024 * 1024;
const pdf = (name: string, size: number) =>
	new File([new Uint8Array(size)], name, { type: "application/pdf", lastModified: 1767225600000 });
const queue = ref<File[]>([
	pdf("Supplier agreement 2026.pdf", Math.round(2.4 * MB)),
	pdf("Price schedule A.pdf", 840 * 1024),
	pdf("Amendment 2.pdf", 312 * 1024),
]);
const statuses = reactive(new Map<File, EcoFileStatus>());
const running = ref(false);
let timer: ReturnType<typeof setInterval> | undefined;
const failedOnce = new Set<File>();
function upload() {
	const next = queue.value.find((f) => !statuses.has(f));
	if (!next) {
		running.value = false;
		return;
	}
	running.value = true;
	let p = 0;
	statuses.set(next, { state: "uploading", progress: 0 });
	timer = setInterval(() => {
		p += 20;
		if (p < 100) {
			statuses.set(next, { state: "uploading", progress: p });
			return;
		}
		clearInterval(timer);
		if (next.name === "Price schedule A.pdf" && !failedOnce.has(next)) {
			failedOnce.add(next);
			statuses.set(next, { state: "failed", error: "Document storage is unavailable. Try again in a moment." });
		} else {
			statuses.set(next, { state: "saved" });
		}
		upload();
	}, 250);
}
</script>

<template>
<EcoFileUpload v-model="files" :status="(f) => statuses.get(f)" … />
<EcoButton variant="primary" size="sm" icon="upload-2-line" :disabled="running" @click="upload">
  {{ running ? "Uploading…" : "Upload" }}
</EcoButton>
</template>
```

React:

```tsx
<EcoFileUpload value={files} onChange={setFiles} status={(f) => statuses.get(f)} … />
<EcoButton variant="primary" size="sm" icon="upload-2-line" disabled={running} onClick={upload}>
  {running ? "Uploading…" : "Upload"}
</EcoButton>
```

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

## Markup and usage notes

From the design source at v1.2.2. The class names are what the component renders, in Vue and React alike; write them by hand only in plain HTML.

A file picker for one or more files: the `upload` panel opens a hidden file input from a real button, and the `uplist` queue under it shows each picked file with its size, status, any error and a remove control.

You provide the accepted types and size limit, the picked files with their status, the error text, and what happens on pick, remove and upload. The component provides the panel in its empty, chosen, invalid and drag-over states, the queue rows in each status, the progress bar and the saved summary. Opening the picker, validating files, uploading and retrying are your code; the classes do not do anything on their own.

**The panel.** `upload` holds a file-type tile (`upload__ico`, a RemixIcon such as `ri-file-pdf-2-line`), a text block (`upload__b`) with a title (`upload__t`) and a hint (`upload__h`), and a `btn btn--secondary btn--sm`. After the button, put `<input type="file" hidden multiple accept="…">` and have the button call the input's `click()`. Change the copy with the count: with nothing chosen say "Choose your contracts" / "Select one or more PDFs from your computer" and label the button "Choose PDFs"; once files are chosen say "3 files selected" / "Add more PDFs or review your selection below" and label it "Add more". Clear the input's value after each pick, so picking the same file again still fires `change`, and drop exact duplicates (same name, size and last-modified time) rather than queueing them twice.

Wrap the panel in a `field`. Give the field label an `id` and name the button with `aria-labelledby` pointing at the button itself and then the label, so its name is "Choose PDFs, Supplier contracts" and starts with the words on screen. Put the accepted types and limit in a `field__hint` under the panel and point `aria-describedby` at it. Make `upload__b` `role="status"` with `aria-atomic="true"`, so the new count is announced after each pick.

**Invalid.** Add `is-invalid` to the panel, set `aria-invalid="true"` on the button, and replace the hint with a `field__err` that the button's `aria-describedby` points at. The border and the tile turn to `--danger`. Use it when an upload is attempted with no valid file ("Choose at least one valid PDF to upload."). A single bad file is reported on its own row instead (below), so the rest can still upload.

**Drag and drop is an enhancement.** Ecosphere has no drop-only picker. If you add drag and drop, set `is-dragover` on the panel while files are over it: the border goes dashed in `--border-focus` on `--brand-violet-tint` with the focus ring, and the title can say "Drop to add 2 files". The Choose button must always remain, because keyboard, switch and screen-reader users cannot drag, and many touch devices cannot drag files at all. Never make dropping the only way to add a file, and never hide the button while dragging.

**The queue.** `uplist` is a `ul` with an `aria-label` ("Selected contracts"). Each `uplist__item` holds a file icon (`uplist__ico`), a body (`uplist__b`) with the name (`uplist__n`, which wraps rather than truncates so similar names stay distinguishable) and the size (`uplist__h`, in tabular figures), then a status `badge` with `badge__dot`, then an `iconbtn iconbtn--sm` whose `aria-label` names the file ("Remove Price schedule A.pdf"). Rows sit in a four-column grid, so the badges line up whether or not a row has a remove button. The list scrolls past 256px, about four rows. Put `uplist__sum` under it with the count of saved files ("**1 of 3** files saved.") as `role="status"`.

Statuses, each a `badge`:

- **Waiting** (`badge--neutral`): picked and valid, not sent yet. Remove is enabled.
- **Uploading** (`badge--accent`): being sent. If your transport reports progress, add `bar uplist__bar` (a 3px `bar`) inside `uplist__b` with `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and an `aria-label` naming the file, and show the percentage after the size. Leave the bar out when progress is unknown; the badge already says the file is uploading.
- **Saved** (`badge--success`): stored. Remove the remove button; a saved file is not taken back from this list. Say "Already saved" when the server reports a duplicate.
- **Failed** (`badge--danger`): the upload was attempted and failed. Add `uplist__err` with `role="alert"` and an icon, saying what happened in the reader's terms.
- **Check file** (`badge--danger`): the file failed validation before upload (wrong type, empty, too large). Use `uplist__err` the same way, and never upload it.

While any file is uploading, disable every remove button and the Add more button (and the hidden input), so the queue cannot change under the upload. Keep them visible.

**In a dialog.** Put the field and the queue in `dlg__body` of a `Dialog`, with the dialog's subtitle naming where the files go. While uploading, put a `notice` ("Uploading contracts…") at the top of the body and set the primary footer button to a disabled "Uploading…". Keep Close enabled; closing cancels what has not been sent. Upload one file at a time, so a long selection cannot flood the server, and stop on cancel without reporting stale success. After the run, if every file saved, finish (or label the button "Done"). If some failed, keep the dialog open, keep the failed rows with their errors, and label the primary button "Retry remaining files": it sends only files without a saved result, and the same file objects, so nothing has to be picked again.

Use it for documents a person chooses from their own device: contracts, invoices, catalogues, statements. For a single small file in a dense form, the same panel works with one file and no queue. Do not use it for importing rows into a table where the file's content is checked before anything is saved; that needs a review step. Do not auto-upload on pick unless the files are small and the action is easy to undo; the separate Upload action lets the reader review the queue first.

Accessibility: the picker is a native button opening a native file input, so it is keyboard and screen-reader operable without extra wiring. The panel's count and the saved summary are polite status messages; per-file failures are alerts. Every remove button names its file. Error and status text uses `--danger` and `--text-secondary`; only the file size uses `--text-muted`, as 12px metadata.
