# Confirm

Group: Feedback & overlays · Docs: https://ecosphere.dev/docs/feedback/confirm · Components: `EcoConfirmHost`

Ask a yes-or-no question from anywhere and await the answer: a dialog with no body that names the consequence, and runs the work with the commit button loading.

Live examples (Vue and React) and the plain-HTML markup: https://ecosphere.dev/docs/feedback/confirm

## EcoConfirmHost

ConfirmHost — shows what `useConfirm()` asks, one question at a time, as an `EcoDialog` with no body: the title asks, the subtitle says what happens (for a deletion, what is lost), and the commit button names the consequence. Mount it once near the root of the app, beside `EcoToaster`. Use it for yes-or-no decisions only; a decision that needs input is an `EcoDialog` of its own. It is an `alertdialog`, described by its text, so the consequence is read out as it opens.

**Vue** · `import { EcoConfirmHost } from "vue-ecosphere";`

**React** · `import { EcoConfirmHost } from "react-ecosphere";`

`className`, `style` and other native attributes (`id`, `aria-*`, `data-*`, handlers) pass through to the rendered markup.
