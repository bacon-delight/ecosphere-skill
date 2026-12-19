# Component index

Every public export of vue-ecosphere 1.11.0, by group. Each line links to the reference file with its full API (props, events, slots, v-model) and the link to its docs page, which has live examples and the plain-HTML markup. Register all components with `app.use(Ecosphere)` or import each by name.

react-ecosphere 1.11.0 has every component below under the same name (`import { EcoButton } from "react-ecosphere";`). Each reference file adds its React props after the Vue API, and React samples next to the Vue ones.

## Actions

- `EcoButton` — One `primary` (or `danger`) per region; everything else secondary, tertiary or an icon button. → [components/button.md](components/button.md)
- `EcoIconButton` — An icon-only button: default, small, outlined, with an unread dot, or a star toggle. → [components/icon-button.md](components/icon-button.md)
- `EcoLink` — An inline text link: plain, underlined (`link--ul`), or with a trailing arrow that nudges on hover. → [components/link.md](components/link.md)
- `EcoSplitButton` — A primary action with a caret that opens related choices ("Send" / "Schedule send"). → [components/split-button.md](components/split-button.md)

## General

- `EcoAuroraBackground` — The Ecosphere landing background: three radial gradients drifting and rotating at co-prime periods so the pattern never visibly repeats. → [components/aurora-background.md](components/aurora-background.md)
- `EcoIcon` — A RemixIcon glyph (the icon font ships with the stylesheet). → [components/icons.md](components/icons.md)

## Navigation

- `EcoDisclosure` — A section that shows its summary line and hides its detail until opened, built on native `<details>`/`<summary>`. → [components/disclosure.md](components/disclosure.md)
- `EcoDisclosureGroup` — The bordered `discs` accordion: one frame, hairline dividers, 48px rows. → [components/disclosure.md](components/disclosure.md)
- `EcoFilterChips` — One chip per filterable column, each opening its own menu: a checklist of options, a minimum and maximum, or one exact value. → [components/filter-chips.md](components/filter-chips.md)
- `EcoPagination` — Paging for a table or a list: the range and total ("51–75 of 187"), an optional rows-per-page or go-to-page control, and the page row. → [components/pagination.md](components/pagination.md)
- `EcoProgressSteps` — The ordered steps of a long-running job, each with a state marker and badge; only the current step carries its description and live counts. → [components/progress-steps.md](components/progress-steps.md)
- `EcoTabs` — A row of views of one thing, the active one underlined in `--accent`: page tabs across the top of a screen (`size="page"`), or section tabs inside a card or drawer. → [components/tabs.md](components/tabs.md)

## Layout

- `EcoAccountMenu` — The signed-in user's control for the `EcoAppShell` `#user` slot: one compact row (avatar, name over a muted detail, a chevron) that opens a menu of account actions. → [components/account-menu.md](components/account-menu.md)
- `EcoAppShell` — The frame every screen sits in: a fixed sidebar, a topbar, and the work area between them. → [components/app-shell.md](components/app-shell.md)
- `EcoCard` — The resting surface: `--el-rest` and nothing more, and it does not lift on hover. → [components/card.md](components/card.md)
- `EcoDivider` — A hairline between two runs of content that belong to the same surface. → [components/divider.md](components/divider.md)
- `EcoHero` — The dashboard moment: the one gradient wash per screen (with noise), a big count, a line with its key words in white (`hi`), on-fill CTAs and an optional glass panel of follow-ups beside it. → [components/hero.md](components/hero.md)
- `EcoHeroPanelRow` — One follow-up in the hero's glass panel (`prow`): initials, a name, a muted hint line, and a chevron. → [components/hero.md](components/hero.md)
- `EcoMasthead` — The institution's name where a topbar would be: tall at rest, tightening into a navbar as the page scrolls (the eyebrow collapses, the padding closes, the name drops to 16px over the first 96px). → [components/masthead.md](components/masthead.md)
- `EcoNavItem` — One sidebar destination: an icon, its label, an optional count. → [components/app-shell.md](components/app-shell.md)
- `EcoNavSection` — A section label between groups of nav items, set as an eyebrow. → [components/app-shell.md](components/app-shell.md)
- `EcoPageGrid` — The four column shapes a screen needs. → [components/page-grid.md](components/page-grid.md)
- `EcoPageHeader` — Eyebrow, title, one sentence of what the screen governs, and the actions on the same baseline. → [components/page-header.md](components/page-header.md)
- `EcoSection` — The section below the fold: a display-face heading with one link or control opposite it (`#action`), `--gap-section` clear of what came before. → [components/page-grid.md](components/page-grid.md)
- `EcoThread` — A chat-style conversation in the detail pane. → [components/thread.md](components/thread.md)
- `EcoTimetable` — A week as a fixed time gutter plus one absolutely-positioned column per day. → [components/timetable.md](components/timetable.md)

## Display

- `EcoAvatar` — Initials (or a photo) in four sizes. → [components/avatar.md](components/avatar.md)
- `EcoBadge` — A status label with a dot (success, warning, danger, accent, neutral), or with `count` a notification count (`badge--notification`): filled, no dot, tabular figures. → [components/badge.md](components/badge.md)
- `EcoEmptyState` — Icon, display headline, one line of help, one primary. → [components/empty-state.md](components/empty-state.md)
- `EcoKeyValue` — A real `<dl>` for the facts of one record: term muted, value primary. → [components/key-value.md](components/key-value.md)
- `EcoMeter` — One proportion, as a 6px bar (one column of many: a table cell, beside a label, down a list) or a 92px ring (a single figure leading a card). → [components/meter.md](components/meter.md)
- `EcoPlaceholder` — The `ph` hatch for space that is empty (a book spine, an image slot), and with `caption` the `scan` viewport a scanned page sits in, captioned on an ink plate. → [components/placeholder.md](components/placeholder.md)
- `EcoPlanCard` — A price card: eyebrow (what it is filed under), a promise as the title (what is being bought), the price with its period, what is included, and one action. → [components/plan-card.md](components/plan-card.md)
- `EcoScore` — A match-score pill on the six-step scale, `sc1` (best) to `sc6`. → [components/score.md](components/score.md)
- `EcoSkeleton` — Loading placeholders shaped like the content they stand in for: rows for a list, bars for a table, a block for a chart. → [components/skeleton.md](components/skeleton.md)
- `EcoTag` — One pill in a tag cloud (`tag`), e.g. → [components/tags.md](components/tags.md)
- `EcoTags` — A wrapping tag cloud (`tags`), e.g. → [components/tags.md](components/tags.md)

## Data display

- `EcoChecklist` — Two thin rows that carry an audit trail: `step` for what was satisfied (a tick disc when met, a cross under `step--miss` when not — never colour alone), and `bp` for how a total was reached: a named part, its arithmetic and its contribution. → [components/checklist.md](components/checklist.md)
- `EcoDataTable` — The table with its working parts in one frame: a title and count with tools, a bar for search and filter chips, the scrolling table, and a footer for the pager. → [components/data-table.md](components/data-table.md)
- `EcoFindings` — A short list of observations set beside a chart or a summary figure: a toned icon, one plain statement and an optional link to the rows behind it. → [components/findings.md](components/findings.md)
- `EcoKpi` — One headline figure on its own card (`card kpi`); lay several out in a `kpis` grid. → [components/statistics.md](components/statistics.md)
- `EcoLeaderRow` — The compact row a rail is made of: position, avatar, a name with one line of why it is here, and its state. → [components/leader-row.md](components/leader-row.md)
- `EcoListRow` — The workhorse list row: leading star toggle, avatar, a title/subtitle/preview block that truncates, a status badge, meta and an overflow button. → [components/list-row.md](components/list-row.md)
- `EcoListRows` — The surface that holds a stack of `EcoListRow`s and owns their dividers. → [components/list-row.md](components/list-row.md)
- `EcoQuestionItem` — A question as it appears in a paper or a marked script: number, question, marks, and what hangs off it — `cite` chips for where it came from (an unattributed question is one a teacher has to verify), or Checklist steps as its mark scheme. → [components/question-item.md](components/question-item.md)
- `EcoRowGroup` — A titled band with its rows underneath: the unit you repeat when a list is ranked or bucketed rather than flat. → [components/row-group.md](components/row-group.md)
- `EcoRowItem` — One row of a RowGroup: avatar, a name with its `score` pill, a qualifier line, then a status badge and the row's actions. → [components/row-group.md](components/row-group.md)
- `EcoSourceRow` — A document the system has ingested: a spine, the title, its extent, and whether it is indexed yet. → [components/source-row.md](components/source-row.md)
- `EcoStat` — The figure a dashboard leads with: an eyebrow, a value with its delta, and optionally a segmented bar with its legend. → [components/statistics.md](components/statistics.md)
- `EcoTable` — The base table: a header, hairline-separated rows, figure columns and an optional compact density. → [components/table.md](components/table.md)
- `EcoTaskRow` — A row that owes you an action: media, a two-line body with a due date, then one primary and two outlined icon buttons. → [components/task-row.md](components/task-row.md)
- `EcoTaskRows` — Wrap task rows in it: it owns the surface, the border and the dividers, so a row is never flush against whatever happens to contain it. → [components/task-row.md](components/task-row.md)
- `EcoTimeline` — A dated group with a tile, a heading pair, and nested entries under a running rule: versions of a release, stages of a case, roles at an employer. → [components/timeline.md](components/timeline.md)
- `EcoTreeTable` — Nested rows inside a table: a row with children gets a toggle in its name cell, and opening it shows that level's rows directly beneath it, indented one step per level, with their own loading, failed, empty and "show more" rows. → [components/tree-table.md](components/tree-table.md)
- `EcoTreeView` — A hierarchy: the path of ancestors down to the current node, then that node's children in branches that open with a disclosure button, tied to their parent by connector lines. → [components/tree-view.md](components/tree-view.md)
- `EcoValueChange` — One value moving from before to after: the old value struck through, an arrow, the new value and a signed badge. → [components/statistics.md](components/statistics.md)

## Charts

- `EcoAreaChart` — One series over time, drawn the way the system's cards draw it: a smoothed curve, a gradient fading from 22% to nothing at the baseline, a dot on every point and a `tipbox` per point on hover or focus. → [components/area-chart.md](components/area-chart.md)
- `EcoBarChart` — Magnitude compared across periods or categories: flat columns or bars from zero, 60% of the band (at most 64 units), a 3px radius on the data end only, a strong baseline. → [components/bar-chart.md](components/bar-chart.md)
- `EcoBarList` — A ranked list of named values: a two-line label, the value, its share of the total and Meter's bar scaled to the largest item. → [components/bar-list.md](components/bar-list.md)
- `EcoChartTooltip` — The `ctip` card that opens beside the column or point under the pointer or keyboard focus: the period as a title, a total, one keyed row per series (top segment first) and a note. → [components/chart-tooltip.md](components/chart-tooltip.md)
- `EcoDivergingBarChart` — Two opposed amounts per period, growing up and down from one strong zero line: over above it in `s1`, under below it in `s6`. → [components/diverging-bar-chart.md](components/diverging-bar-chart.md)
- `EcoDonutChart` — A pie with its middle given back: the same part-to-whole reading plus the total the slices add up to (or the one ratio the ring is about) in `donut__n`, with its label in `donut__l`. → [components/donut-chart.md](components/donut-chart.md)
- `EcoHeatmap` — One amount across two categories, such as requests by weekday and hour: a CSS grid of cells with the row and column headers, each cell shaded on the chart ramp in five steps. → [components/heatmap.md](components/heatmap.md)
- `EcoLineChart` — Change over time: a 2px line per series in its slot, a dot on the last point and the value beside it. → [components/line-chart.md](components/line-chart.md)
- `EcoPieChart` — Part-to-whole at a glance: up to six slices, each a categorical slot, separated by a 2px gap in the surface. → [components/pie-chart.md](components/pie-chart.md)
- `EcoRadarChart` — A profile across five to seven measures on one shared scale: a web of four rings and a spoke per axis, each series a 2px outline over a 14% wash in its slot. → [components/radar-chart.md](components/radar-chart.md)
- `EcoStepLineChart` — A value that holds until it changes (a price, a rate, a tier), drawn step-after: flat while it applies, a vertical where it changed, a hollow marker with its value at each change. → [components/step-line-chart.md](components/step-line-chart.md)

## Forms

- `EcoCheckbox` — A labelled on/off choice: the native `cbox` inside a `checkbox` label, so the whole line toggles. → [components/checkbox.md](components/checkbox.md)
- `EcoCheckboxGroup` — Related checkboxes under one legend (`fieldset.checkgroup`). → [components/checkbox.md](components/checkbox.md)
- `EcoChoicePills` — Many small values chosen at once: sections, working days, periods. → [components/choice-pills.md](components/choice-pills.md)
- `EcoComposer` — The reply box: a `comp__in` textarea over a toolbar with attach and a split send. → [components/composer.md](components/composer.md)
- `EcoCycleSelect` — The header control that says which cycle, year or term the whole screen shows. → [components/cycle-select.md](components/cycle-select.md)
- `EcoDatePicker` — A date field with a calendar glyph, and the `cal` month grid that opens from it in the popover layer. → [components/date-picker.md](components/date-picker.md)
- `EcoEmailField` — The mail glyph inside the box (`ifield`) and `type="email"` for the right keyboard. → [components/email-field.md](components/email-field.md)
- `EcoField` — The label, the control and one line of help. → [components/text-field.md](components/text-field.md)
- `EcoFieldGrid` — Field grid — two fields side by side (`fgrid`), e.g. → [components/text-field.md](components/text-field.md)
- `EcoFileUpload` — The `upload` panel opens a hidden file input from a real button, and the `uplist` queue under it shows each file with its size, status, any error and a remove control. → [components/file-upload.md](components/file-upload.md)
- `EcoNumberField` — A figure you can edit (`input--num`, tabular figures), with optional steppers and a unit inside the box. → [components/number-field.md](components/number-field.md)
- `EcoOtpField` — A one-time code, one box per digit, so a person sees how long the code is before typing. → [components/otp-field.md](components/otp-field.md)
- `EcoPhoneField` — A dial code and a number in one box: one border, one focus ring. → [components/phone-field.md](components/phone-field.md)
- `EcoSearchField` — `search` is the full-width page bar; `finder` is the compact one that sits in a toolbar and carries its own filter button. → [components/search-field.md](components/search-field.md)
- `EcoSegmented` — One choice over a few exclusive options (up to about six), all visible at once. → [components/segmented.md](components/segmented.md)
- `EcoSelect` — A single choice from a short list: the `selbtn` combobox opens a `menu--select` listbox under it. → [components/select.md](components/select.md)
- `EcoSelectButton` — A disclosure button opening a `Menu`, for a choice a native select cannot show: "Block A · 9 rooms, 4 unassigned" is the decision, "Block A" a guess at it. → [components/select-button.md](components/select-button.md)
- `EcoSwitch` — An on/off setting that takes effect the moment it flips ("Email me when a request is assigned"). → [components/switch.md](components/switch.md)
- `EcoTextField` — A labelled `input` with an optional required mark and one line of help. → [components/text-field.md](components/text-field.md)
- `EcoTextarea` — The multi-line field in three heights: `sm` for a sentence, `md` for a paragraph, `lg` for a handover note. → [components/textarea.md](components/textarea.md)
- `EcoTimePicker` — A time field with a clock glyph, and the `timelist` of times that opens from it, banded by `timelist__sec` (Morning, Afternoon, Evening). → [components/time-picker.md](components/time-picker.md)

## Feedback & overlays

- `EcoComposeModal` — The centred new-message window for long-form composition: To (with Cc and Bcc on demand), Subject, the message, a formatting bar, and a footer with Send (and an optional schedule split), attach and discard. → [components/compose-modal.md](components/compose-modal.md)
- `EcoConfirmHost` — Shows what `useConfirm()` asks, one question at a time, as an `EcoDialog` with no body: the title asks, the subtitle says what happens (for a deletion, what is lost), and the commit button names the consequence. → [components/confirm.md](components/confirm.md)
- `EcoDialog` — The centred modal: a title with one line of what it is for, a scrolling body, and a footer whose last button commits. → [components/dialog.md](components/dialog.md)
- `EcoDrawer` — A right-side panel for a record or a queue you read beside the list rather than instead of it ("Reminders due"). → [components/drawer.md](components/drawer.md)
- `EcoMenu` — A popup list anchored to the control that opened it: actions, a checklist, a single choice with a tick, or a long checklist that scrolls under a fixed footer. → [components/menu.md](components/menu.md)
- `EcoNotice` — An inline plan or limit notice: an icon, a bold fact then what it means, and at most one action link. → [components/notice.md](components/notice.md)
- `EcoNotifications` — The popover under the bell: a heading with "Mark all as read", a tab per category, rows (`nrow`) grouped under section labels, and a footer link to the full list. → [components/notifications.md](components/notifications.md)
- `EcoSpinner` — A ring that says work is in flight: a save, a refresh, a region being recomputed. → [components/spinner.md](components/spinner.md)
- `EcoToast` — A title you can read in half a second, plus an optional line that says what it means. → [components/toast.md](components/toast.md)
- `EcoToaster` — The fixed bottom-left `toasts` stack that shows what `useToast()` pushes, newest at the bottom. → [components/toast.md](components/toast.md)
- `EcoTooltip` — A short label for a control that has no visible text: what the icon does, or the shortcut. → [components/tooltip.md](components/tooltip.md)

## Composables and helpers

- `useConfirm` (feedback) → [composables.md](composables.md)
- `useEcoId` (composables) → [composables.md](composables.md)
- `useToast` (feedback) → [composables.md](composables.md)

## Guides and foundations

- Getting started — Ecosphere is blue on cool slate: one accent family, quiet surfaces, and figures that never shift. → [components/getting-started.md](components/getting-started.md)
- Migrating from 0.x — Version 1.0 is a clean break. → [components/migration.md](components/migration.md)
- Using React — react-ecosphere is the same design system for React 18.2 and 19: the same 98 components, the same props and the same markup, styled by the same stylesheet. → [components/react.md](components/react.md)
- Colors — Blue on cool slate. → [components/colors.md](components/colors.md)
- Spacing — Space, shape, elevation and motion tokens. → [components/spacing.md](components/spacing.md)
- Typography — Two faces and a third slot for figures. → [components/typography.md](components/typography.md)
- A MUI alternative for React (and Vue) — Ecosphere is an open-source React and Vue 3 component library for data-heavy apps: plain CSS tokens instead of CSS-in-JS, with the data table and charts included. → [components/mui.md](components/mui.md)
- An Ant Design alternative for Vue and React — Ecosphere is an open-source design system for data-heavy Vue 3 and React apps. → [components/ant-design.md](components/ant-design.md)

## Markup patterns without a component

- LoadingState → [components/loading-state.md](components/loading-state.md)
- TableFixed → [components/table-fixed.md](components/table-fixed.md)

Also: [types.md](types.md) (every public type), [composables.md](composables.md), [tokens.md](tokens.md), [design-guide.md](design-guide.md).
