# Changelog

The plugin version follows the libraries: each vue-ecosphere or react-ecosphere release produces a plugin release with the same kind of bump (major, minor or patch).

## 1.2.0

References regenerated from [vue-ecosphere 1.1.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.1.0) and [react-ecosphere 1.1.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.1.0) (new).

Skill changes:

- React support: the skills detect whether a project uses Vue or React, and the references carry react-ecosphere's props, refs and hooks next to the Vue API, with React samples from the docs. The migration playbook covers React apps (Ant Design, MUI, Chakra, Mantine). The sync follows both libraries, triggered by either release.
- The sync no longer runs on a daily schedule. A vue-ecosphere release triggers it, through a `vue-ecosphere-released` dispatch from the library's release workflow.

react-ecosphere changes:

First release: the Ecosphere Design System for React, matching vue-ecosphere 1.1.0.

- All 97 components, with vue-ecosphere's props and markup. Vue's `v-model` becomes controlled
  props (`value` / `onChange`, `foo` / `onFooChange`), emits become `on…` callbacks, and slots
  become `children`, ReactNode props and `render…` props.
- `useToast()` with `<EcoToaster />`, `useConfirm()` with `<EcoConfirmHost />`, and `useEcoId()`.
- The stylesheet (`react-ecosphere/styles.css`), fonts and `tokens.json`, identical to
  vue-ecosphere 1.1.0's.
- React 18.2 and 19; server rendering; `"use client"` for React Server Components.
- Parity tests render every component in both packages and compare the markup.

Where the React API is not the mechanical translation of the Vue one:

- `EcoCheckbox` and `EcoSwitch` take `checked` / `defaultChecked` / `onChange(checked)`.
- `EcoField` takes `htmlFor`; its props type is `EcoFieldComponentProps`.
- `EcoNavItem` renders a plain `<a>`; pass your router's link as `as` and set `active` from the
  router's match (there is no `exact`).
- Where Vue has a prop and a slot of the same name (a dialog's `title`, a toast's `action`), React
  has one ReactNode prop. `EcoSearchField`'s `#filter` slot is `filterButton`, and
  `EcoComposeModal`'s `#to` slot is `toField`.
- `useToast()` and `useConfirm()` can be called anywhere, not only in components.

## 1.1.0

References regenerated from [vue-ecosphere 1.1.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.1.0) (was 1.0.1).

Skill changes:

- Both skills now tell the agent to fix an Ecosphere bug, broken behaviour or accessibility gap upstream: fork `bacon-delight/vue-ecosphere`, fix it with a test (and a docs demo when the change is visible), run the library's checks and open a pull request. If a PR can't be opened, the agent opens an issue or hands over the patch. Meanwhile the app keeps a minimal workaround that links the PR. Generic gaps go upstream the same way.
- Shell commands (`npm`, `npx`, `git`, `claude`, `codex` …) in generated examples are fenced as `bash`, and agent slash commands as `text`.
- The sync folds this `Unreleased` section into the next release's entry.

Library changes:

Everything the Logiforma apps needed to leave Ant Design Vue and hand-rolled widgets behind. Additive
only: nothing in 1.0 changes behaviour, except where noted under Changed.

#### New

- `EcoSpinner`: a `role="status"` ring in three sizes with an optional caption. With a default slot it
  dims and locks the wrapped content while `spinning`, a block loading state for a region.
- `useConfirm()` + `<EcoConfirmHost />`: promise-based confirmations rendered as an `EcoDialog`.
  `await confirm({ title, text, confirmLabel, danger })` resolves `true` or `false`; an async
  `onConfirm` shows loading on the commit button, and a throw keeps the dialog open for a retry.
- `EcoSwitch`: an on/off switch on a native checkbox (`role="switch"`), with a hint, `loading` (busy,
  not toggleable) and a small size.
- `EcoTooltip`: a `role="tooltip"` bubble for one trigger, wired with `aria-describedby`. It opens on
  hover after 400ms and at once on keyboard focus, closes on Escape, and has four placements and a
  `content` slot.
- `EcoDivider`: a plain rule, or a labelled one aligned at the start or centre.

#### Added to existing components

- `EcoButton` and `EcoIconButton`: `loading`. A spinner takes the icon's place, the button is
  `aria-busy`, clicks and submits are ignored, and it keeps its colour and focus.
- `EcoDialog`: `confirmLoading`. `EcoComposeModal`: `sendLoading`. The commit button shows its spinner
  and the window cannot be dismissed while it runs.
- `EcoSelect`: `searchable` (a search box in the open list, with combobox keyboard support and ARIA),
  `filter` (on by default, `false` for server-side search, or a function), the `search` event,
  `clearable` (a × in the trigger, or Delete/Backspace, sets `null` and emits `clear`), `loading` /
  `loadingText`, and `emptyText`.
- `EcoTable` and `EcoDataTable`: expandable rows. `expandable`, `v-model:expanded`, an
  `#expanded="{ row, index }"` detail row and `expand` / `collapse` events, working with selection,
  pinned columns, sorting, compact rows and the loading, error and empty states.
- `EcoNotice`: `tone` (`info`, `success`, `danger`; `warning` stays the default look) and a
  `dismissible` × that emits `dismiss`.
- `EcoDrawer`: `width` (px or any CSS length); the drawer still spans the screen on small viewports.
- `EcoTextField`: `reveal`, a show/hide button for password fields.
- New types: `EcoConfirmOptions`, `EcoConfirm`, `EcoTooltipPlacement`, `EcoNoticeTone`,
  `EcoSelectFilter`, `EcoRowExpandable`, `EcoRowToggleLabel`.

#### Changed

- `EcoSelect`: `role="listbox"` and the list's id moved from `.menu` to its `.menu__list` child, so
  the search box and status row are not children of the listbox. Classes are unchanged.

#### Docs and tests

- New pages: Spinner, Confirm, Switch, Tooltip, Divider, and **Build with AI agents**, which
  introduces the [Ecosphere skill](https://github.com/bacon-delight/ecosphere-skill) for Claude Code,
  Codex and ChatGPT. The landing page and README promote it too.
- Loading, search, expansion, tone and width demos on the existing pages.
- Every component is now rendered with `renderToString` in Node in the test suite, so server
  rendering and prerendering (vite-ssg) stay safe.
- The component count is 97 (1.0's notes said 93; it was 92).

## 1.0.0

First release, matching vue-ecosphere 1.0.1.

- `ecosphere` skill: rules, setup, a component-for-each-need table and recipes, with generated references for all 92 components (examples, props, events, slots, v-model, markup notes), every type, the composables, the tokens and the design guide.
- `ecosphere-migrate` skill: inventory greps, the Ant Design Vue → Ecosphere mapping, icon mapping, CSS clean-up and a verification checklist.
- One repo is both a Claude Code plugin marketplace and a Codex / ChatGPT plugin marketplace. Each release attaches zips for claude.ai and ChatGPT skill upload.
- A daily sync regenerates the references from each new vue-ecosphere release and publishes a new plugin version.
