# Types

Every public type, verbatim from the vue-ecosphere source. Import them with `import type { … } from "vue-ecosphere";`.

react-ecosphere 1.12.0 exports these types (`import type { … } from "react-ecosphere";`): `AvatarSize`, `BarChartForm`, `BarListItem`, `ChartAnchor`, `ChartFormat`, `ChartLegendItem`, `ChartSeries`, `ChartSlice`, `ChartSlot`, `ChartTooltipData`, `ChartTooltipRow`, `DivergingDatum`, `EcoAccountMenuProps`, `EcoAppShellProps`, `EcoAreaChartProps`, `EcoAuroraBackgroundProps`, `EcoAvatarProps`, `EcoBadgeProps`, `EcoBarChartProps`, `EcoBarListProps`, `EcoBranchState`, `EcoBreakdownPart`, `EcoButtonProps`, `EcoCardProps`, `EcoChartTooltipProps`, `EcoCheckboxGroupProps`, `EcoCheckboxProps`, `EcoChecklistProps`, `EcoChecklistStep`, `EcoChoicePillsProps`, `EcoComposeFormat`, `EcoComposeMessage`, `EcoComposeModalProps`, `EcoComposerProps`, `EcoConfirm`, `EcoConfirmHostProps`, `EcoConfirmOptions`, `EcoCycleSelectProps`, `EcoDataBadge`, `EcoDataBadgeTone`, `EcoDataLink`, `EcoDataTableActionsScope`, `EcoDataTableProps`, `EcoDatePickerProps`, `EcoDialCode`, `EcoDialogFooterScope`, `EcoDialogProps`, `EcoDisclosureGroupProps`, `EcoDisclosureProps`, `EcoDivergingBarChartProps`, `EcoDividerProps`, `EcoDonutChartProps`, `EcoDrawerProps`, `EcoDrawerScope`, `EcoEmailFieldProps`, `EcoEmptyStateProps`, `EcoFieldComponentProps`, `EcoFieldGridProps`, `EcoFieldProps`, `EcoFileState`, `EcoFileStatus`, `EcoFileUploadProps`, `EcoFillMode`, `EcoFillTarget`, `EcoFilter`, `EcoFilterChipsProps`, `EcoFilterOption`, `EcoFilterRange`, `EcoFilterValue`, `EcoFilterValues`, `EcoFinding`, `EcoFindingTone`, `EcoFindingsProps`, `EcoHeatmapProps`, `EcoHeroPanelRowProps`, `EcoHeroProps`, `EcoIconButtonProps`, `EcoIconProps`, `EcoKeyValueProps`, `EcoKpiProps`, `EcoLeaderRowProps`, `EcoLineChartProps`, `EcoLinkProps`, `EcoListRowProps`, `EcoListRowsProps`, `EcoMastheadProps`, `EcoMenuHandle`, `EcoMenuItem`, `EcoMenuProps`, `EcoMenuScope`, `EcoMenuTriggerAttrs`, `EcoMenuTriggerScope`, `EcoMeterProps`, `EcoNavItemProps`, `EcoNavSectionProps`, `EcoNoticeProps`, `EcoNoticeTone`, `EcoNotification`, `EcoNotificationTab`, `EcoNotificationsProps`, `EcoNotificationsTriggerAttrs`, `EcoNotificationsTriggerScope`, `EcoNumberFieldProps`, `EcoOption`, `EcoOtpFieldHandle`, `EcoOtpFieldProps`, `EcoPageGridProps`, `EcoPageHeaderProps`, `EcoPaginationCountScope`, `EcoPaginationForm`, `EcoPaginationProps`, `EcoPhoneFieldProps`, `EcoPieChartProps`, `EcoPlaceholderProps`, `EcoPlanCardProps`, `EcoProgressStepsProps`, `EcoQuestionItemProps`, `EcoRadarChartProps`, `EcoRowExpandable`, `EcoRowGroupProps`, `EcoRowItemData`, `EcoRowItemProps`, `EcoRowKey`, `EcoRowToggleLabel`, `EcoScoreProps`, `EcoScoreStep`, `EcoSearchFieldProps`, `EcoSectionProps`, `EcoSegmentedOption`, `EcoSegmentedProps`, `EcoSelectButtonProps`, `EcoSelectFilter`, `EcoSelectProps`, `EcoSkeletonProps`, `EcoSortDir`, `EcoSourceRowProps`, `EcoSpinnerProps`, `EcoSplitButtonProps`, `EcoStatProps`, `EcoStatSegment`, `EcoStep`, `EcoStepLineChartProps`, `EcoStepState`, `EcoSwitchProps`, `EcoTabItem`, `EcoTabPanelRender`, `EcoTabPanelScope`, `EcoTableCellScope`, `EcoTableColumn`, `EcoTableExpandedScope`, `EcoTableHeadScope`, `EcoTableProps`, `EcoTableRow`, `EcoTableSort`, `EcoTabsProps`, `EcoTagProps`, `EcoTagsProps`, `EcoTaskRowProps`, `EcoTaskRowsProps`, `EcoTextFieldProps`, `EcoTextareaProps`, `EcoThreadProps`, `EcoTimePickerProps`, `EcoTimelineEntry`, `EcoTimelineGroup`, `EcoTimelineProps`, `EcoTimetableProps`, `EcoToastItem`, `EcoToastOptions`, `EcoToastProps`, `EcoToastTone`, `EcoToasterProps`, `EcoTooltipPlacement`, `EcoTooltipProps`, `EcoTrailStage`, `EcoTreeNode`, `EcoTreeTableCellScope`, `EcoTreeTableProps`, `EcoTreeTableRow`, `EcoTreeViewProps`, `EcoValueChangeProps`, `IconName`, `KeyValueItem`, `MeterForm`, `MeterState`, `NavTarget`, `PageGridLayout`, `RadarSeries`, `ScoreLevel`, `SkeletonLayout`, `SkeletonShape`, `StatusTone`, `StepPoint`, `ThreadDay`, `ThreadItem`, `ThreadMessage`, `TimetableDay`, `TimetableEvent`, `TimetableNow`, `TimetableRow`, `TimetableSlot`, `TimetableSubject`, `ToastTone`. Names shared with the list below have the same shapes; each `Eco<Name>Props` is that component's React props.

## src/lib/types.ts

```ts
/** A RemixIcon name without the `ri-` prefix, e.g. `"add-line"`, `"search-line"`. */
export type IconName = string;

export type StatusTone =
	"success" | "warning" | "danger" | "accent" | "neutral";

export type ToastTone = "success" | "warning" | "danger" | "info" | "accent";

/** One option in a choice control (Select, Segmented, ChoicePills, Menu…). */
export interface EcoOption<V = string | number> {
	label: string;
	value: V;
	/** Optional count shown inside the option (Segmented, Tabs). */
	count?: number;
	icon?: IconName;
	disabled?: boolean;
	/** Secondary text (Select, Menu). */
	hint?: string;
}
```

## src/lib/components/charts/types.ts

```ts
/** Types for the chart components (BarChart, LineChart, AreaChart, PieChart, ChartTooltip…). */
import type { NavTarget } from "../layout/types";

/**
 * A series slot: `1`…`6` map to `s1`…`s6` (`--cat-1`…`--cat-6`, in fixed order),
 * `"rest"` to `s-rest` (`--p1`, the context colour beside one emphasised mark).
 */
export type ChartSlot = 1 | 2 | 3 | 4 | 5 | 6 | "rest";

/** Formats a number for display: a cap label, a tick, a tooltip figure. */
export type ChartFormat = (value: number) => string;

/** One named series of values, one value per label. `null` is a gap, never a zero. */
export interface ChartSeries {
	name: string;
	values: (number | null)[];
	/** Slot override. Defaults to the series' position (`s1`, `s2`…). */
	slot?: ChartSlot;
}

/** One row of a `ChartTooltip` card. Without `slot` it is a plain figure, such as a change. */
export interface ChartTooltipRow {
	label: string;
	value: string;
	slot?: ChartSlot;
	/** The key the chart itself uses: a swatch for bars and areas, a line key for lines. */
	key?: "sw" | "key";
}

/** Everything one `ChartTooltip` card shows. */
export interface ChartTooltipData {
	/** The period: "October 2026", "Version 3". */
	title: string;
	/** Headline figure. Leave out when the rows do not add up to one amount. */
	total?: string;
	/** Unit after the total: "total", "per unit". */
	unit?: string;
	rows?: ChartTooltipRow[];
	/** One line of context: "Held until 1 July 2024". */
	note?: string;
}

/** Where the mark sits, in px relative to `chart__fig`: its centre, half its width, its data end. */
export interface ChartAnchor {
	x: number;
	y: number;
	/** Half the mark's width, so the card clears the bar (default 0). */
	half?: number;
}

/** BarChart forms; each answers a different question. */
export type BarChartForm =
	"columns" | "ghost" | "stacked" | "horizontal" | "emphasis";

/** One slice of a pie or donut. */
export interface ChartSlice {
	label: string;
	value: number;
	slot?: ChartSlot;
}

/** One shape on a radar: a value per axis on the shared scale. */
export interface RadarSeries {
	name: string;
	values: number[];
	slot?: ChartSlot;
}

/** One change on a step line: an effective date or a version, and the value from then on. */
export interface StepPoint {
	/** Short axis label. Defaults to the formatted date ("Mar 2021") or is the version ("v1"). */
	label?: string;
	/** Effective date. When every point has one, x is proportional to time. */
	date?: Date | string;
	value: number;
	/** Long title for the tooltip and the hit label: "From 1 March 2021", "Version 1". */
	title?: string;
}

/** One period of a diverging chart. Both amounts are positive numbers. */
export interface DivergingDatum {
	/** Month label on the first axis line ("May"). */
	label: string;
	over: number;
	under: number;
	/** Year, printed on the second axis line where it changes. */
	year?: string | number;
	/** Long title for the tooltip and the hit label ("May 2025"). */
	title?: string;
}

/** One ranked row of a BarList. */
export interface BarListItem {
	name: string;
	/** One line of metadata: "412 products · 18,240 orders". */
	detail?: string;
	value: number;
	/** Formatted value; defaults to `valueFormat(value)`. */
	display?: string;
	/** Share of the whole, as text ("38.2%") or a 0–100 number. Computed from `total` when omitted. */
	share?: string | number;
	/** Makes the name a link. */
	href?: string;
	/**
	 * The name's route: rendered through vue-router's RouterLink when the app has it installed
	 * (client-side navigation, `aria-current="page"` on the current page), taking precedence over
	 * `href`. Without the router, `href` or a string `to` is a plain link.
	 */
	to?: NavTarget;
}

/** One entry of a chart legend. */
export interface ChartLegendItem {
	label: string;
	/** Slot class (`s1`, `s-rest`…) or none. */
	cls?: string;
	n?: string;
	key?: "sw" | "key";
	style?: string;
}
```

## src/lib/components/data/types.ts

```ts
import type { IconName, StatusTone } from "../../types";

/** Badge tones used by data rows: the shared status tones plus the outlined `quiet` ("Not assessed"). */
export type EcoDataBadgeTone = StatusTone | "quiet";

/** A status badge as data: `{ label: "Pending", tone: "warning" }`. */
export interface EcoDataBadge {
	label: string;
	tone?: EcoDataBadgeTone;
	/** Show the leading `badge__dot` (default `true`). */
	dot?: boolean;
}

/** The `dot1`…`dot6` / `sc1`…`sc6` ramp shared by RowGroup bands and score pills. */
export type EcoScoreStep = 1 | 2 | 3 | 4 | 5 | 6;

/** A link as data. */
export interface EcoDataLink {
	label: string;
	href: string;
}

// ---------------------------------------------------------------- RowGroup

export interface EcoRowItemData {
	id: string | number;
	/** Avatar initials. */
	initials?: string;
	name: string;
	/** Qualifier line under the name. */
	hint?: string;
	/** Score pill text, e.g. "95%". */
	score?: string;
	/** Score ramp step; defaults to the group's tone. */
	scoreTone?: EcoScoreStep;
	status?: EcoDataBadge;
	saved?: boolean;
}

// ---------------------------------------------------------------- Timeline

export interface EcoTimelineEntry {
	title: string;
	/** Date span, e.g. "Jul 2024 – Present · 2 yrs 1 mo". */
	span?: string;
	/** Further meta parts, separated by the dot separators. */
	meta?: string[];
	description?: string;
}

export interface EcoTimelineGroup {
	/** Group date on top, spanning its children. */
	when?: string;
	/** Tile text, e.g. "v4". */
	tile?: string;
	/** Group name (`tl__co`). */
	title: string;
	/** Heading pair line (`tl__h`). */
	heading?: string;
	entries?: EcoTimelineEntry[];
}

export interface EcoTrailStage {
	title: string;
	status?: EcoDataBadge;
	/** Meta line parts such as file, page and row. */
	meta?: string[];
	/** Evidence paragraphs. */
	body?: string[];
	/** Values found at this stage (rendered as a `kv` list). */
	values?: { term: string; detail: string }[];
	/** Where the stage's source opens. Leave it out when there is nothing to open. */
	link?: EcoDataLink;
}

// ---------------------------------------------------------------- Checklist

export interface EcoChecklistStep {
	label: string;
	/** `false` renders `step--miss` with a cross. Default `true`. */
	met?: boolean;
	/** Marks awarded, e.g. "1 / 1". */
	score?: string;
}

export interface EcoBreakdownPart {
	label: string;
	/** The arithmetic, e.g. "10 × 1". */
	formula?: string;
	/** A neutral badge, e.g. "Remember". */
	tag?: string;
	/** The contribution to the total. */
	value: string | number;
}

// ---------------------------------------------------------------- Findings

export type EcoFindingTone = "danger" | "warning" | "success" | "neutral";

export interface EcoFinding {
	tone?: EcoFindingTone;
	/** One plain sentence. Wrap the figure that matters in `**…**` to set it in bold. */
	text: string;
	link?: EcoDataLink;
}

// ---------------------------------------------------------------- Statistics

export interface EcoStatSegment {
	label: string;
	/** Share of the bar (any unit; segments are sized relative to each other). */
	value: number;
	/** Fill colour; defaults to the `--p5`, `--p2`, `--p0` … magnitude ramp. */
	color?: string;
	/** Legend figure; defaults to `${value}%`. */
	display?: string;
}

// ---------------------------------------------------------------- Table

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- `any` lets interface-typed rows in without an index signature.
export type EcoTableRow = Record<string, any>;

export interface EcoTableColumn<R = EcoTableRow> {
	key: string;
	label: string;
	/** Figure column: right-aligned and tabular (`col-num`). */
	numeric?: boolean;
	/** CSS width for the header cell, e.g. "26%" or "120px". */
	width?: string;
	sortable?: boolean;
	/** Action column (`col-act`); its label is visually hidden. */
	action?: boolean;
	/** Hide the header label visually (keeps it for screen readers). */
	srLabel?: boolean;
	/** Value used for sorting; defaults to `row[key]`. */
	sortValue?: (row: R) => string | number | null | undefined;
	/** Text shown in the cell when no `#cell-<key>` slot is given; defaults to `row[key]`. */
	format?: (value: unknown, row: R) => string;
}

export type EcoSortDir = "asc" | "desc";

export interface EcoTableSort {
	key: string;
	dir: EcoSortDir;
}

export type EcoRowKey = string | number;

/** Which rows of a Table or DataTable can open a detail row: all of them, or those the function accepts. */
export type EcoRowExpandable<R = EcoTableRow> = boolean | ((row: R) => boolean);

/** Accessible name of a row's expand toggle: a prefix put before the row's label ("Show details for"), or the whole name from the row. */
export type EcoRowToggleLabel<R = EcoTableRow> = string | ((row: R) => string);

// ---------------------------------------------------------------- Trees

/** Async state of a node's branch (TreeView) or level (TreeTable). */
export type EcoBranchState = "loading" | "error" | "empty";

export interface EcoTreeNode {
	id: string;
	label: string;
	/** The node's own page. Omitted in a `selectable` tree, where the item itself is the control. */
	href?: string;
	/** ID, kind and child count, e.g. "1130 · Branch · 4 depots". */
	meta?: string;
	/** Icon for the mark of a node without a toggle (default `building-4-line`). */
	icon?: IconName;
	badges?: EcoDataBadge[];
	/** The node the reader is on: violet ground, plain label with `aria-current="page"`. */
	current?: boolean;
	/** Part of the ancestor path: a mark instead of a toggle, its branch always shown. */
	path?: boolean;
	/** A note under the meta line. */
	note?: string;
	children?: EcoTreeNode[];
	/** The node has children that are not loaded yet (shows a toggle). */
	hasChildren?: boolean;
	/** Branch state while it loads, fails or comes back empty. */
	state?: EcoBranchState;
	/** Message for the `error` / `empty` / `loading` state. */
	stateText?: string;
	/** "Show more" row at the end of the branch. */
	more?: { message: string; label: string };
	/** In a `selectable` tree, whether this node can be selected (default: leaves only). */
	selectable?: boolean;
}

export interface EcoTreeTableRow {
	id: string;
	/** Cell values keyed by column key. The first column is the name cell. */
	cells: Record<string, unknown>;
	/** The row's own page; the name renders as a link. */
	href?: string;
	/** Second line under the name (`table__s`). */
	sub?: string;
	children?: EcoTreeTableRow[];
	hasChildren?: boolean;
	state?: EcoBranchState;
	stateText?: string;
	more?: { message: string; label: string };
}
```

## src/lib/components/display/types.ts

```ts
/** Types for the display components (Badge, Avatar, Score, Skeleton, Meter, KeyValue…). */

export type AvatarSize = "xs" | "sm" | "md" | "lg";

/** Score step: 1 is the best match, 6 the weakest (`sc1`…`sc6`). */
export type ScoreLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type SkeletonShape = "bar" | "circle" | "row" | "lines";

/** How a labelled skeleton is framed: a whole region, inside a card/section, or one form line. */
export type SkeletonLayout = "block" | "inline" | "line";

export type MeterForm = "bar" | "ring";

/** Colours the fill by state, not by value. Omit it for the neutral accent fill. */
export type MeterState = "ok" | "warn" | "bad";

/** One fact in a key–value list. `null`/`undefined`/`""` renders the muted "Not recorded" dash. */
export interface KeyValueItem {
	term: string;
	value?: string | number | boolean | null;
	/** Tabular figures (`num`) for numbers and identifiers. */
	num?: boolean;
}
```

## src/lib/components/feedback/types.ts

```ts
import type { IconName, ToastTone } from "../../types";

/** One entry in an `EcoMenu`. */
export interface EcoMenuItem {
	/**
	 * - `item` (default): an action (`menuitem`) that runs and closes the menu.
	 * - `checkbox`: toggles membership in `v-model:checked` without closing (`check` box, `on`).
	 * - `radio`: a single choice with a `tick`, sets `v-model:selected` and closes.
	 * - `separator`: a `menu__sep` rule. `head`: a `menu__head` caption.
	 */
	type?: "item" | "checkbox" | "radio" | "separator" | "head";
	label?: string;
	/** Value for checkbox/radio entries (defaults to `label`). */
	value?: string | number;
	/** Leading icon (actions only; give every entry one or none). */
	icon?: IconName;
	/** Destructive action, placed last after a separator (`menu__opt--danger`). */
	danger?: boolean;
	disabled?: boolean;
}

export type EcoToastTone = ToastTone;

/** `EcoNotice` status colour. `warning` (the default) is the original look; `info` uses the accent. */
export type EcoNoticeTone = "warning" | "info" | "success" | "danger";

/** Side of the trigger an `EcoTooltip` opens on; `start` / `end` follow the writing direction. */
export type EcoTooltipPlacement = "top" | "bottom" | "start" | "end";

export interface EcoToastOptions {
	/** A fact, not a sentence: "Rotation failed". */
	title: string;
	/** The consequence: what did not happen and what to do. */
	description?: string;
	/** `accent` (no modifier) is for progress that is neither good nor bad news. */
	tone?: EcoToastTone;
	/** Override the tone's fixed icon (normally leave it). */
	icon?: IconName;
	/** One action link at most. */
	action?: string;
	onAction?: () => void;
	/** Auto-dismiss after this many ms. `0` keeps it until dismissed. Default 6000. */
	duration?: number;
	dismissible?: boolean;
}

export interface EcoToastItem extends EcoToastOptions {
	id: number;
	/** True while the toast plays its exit transition. */
	leaving: boolean;
}

/** One row in `EcoNotifications`. */
export interface EcoNotification {
	id: string | number;
	/** Person or event, e.g. "Grace Kim". */
	title: string;
	/** One line of what happened. */
	text?: string;
	/** Short date, e.g. "Aug 8". */
	date?: string;
	unread?: boolean;
	/** Icon style: reply, follow-up, error or system (`nrow__ico--*`). */
	kind?: "reply" | "fup" | "err" | "sys";
	/** Override the kind's icon. */
	icon?: IconName;
	/** Section heading within the "All" tab (`notif__sec`), and the tab key it belongs to. */
	category?: string;
	/** Optional sub-section heading inside a category tab (e.g. "Needs a follow-up"). */
	section?: string;
}

export interface EcoNotificationTab {
	/** Matches `EcoNotification.category`; the special key `all` shows every row grouped by category. */
	key: string;
	label: string;
	/** Plain count in `tab__n`; omitted = no count. */
	count?: number;
}

/** Formatting commands emitted by `EcoComposeModal`'s toolbar. */
export type EcoComposeFormat =
	"b" | "i" | "u" | "ul" | "ol" | "quote" | "link" | "clear";

/** What `useConfirm()` asks; `<EcoConfirmHost />` renders it as an `EcoDialog`. */
export interface EcoConfirmOptions {
	/** The question, as the dialog title: "Delete this report?". */
	title: string;
	/** The dialog subtitle: what happens, and for a destructive action what is lost. */
	text?: string;
	/** The commit button. Required: name the consequence ("Delete report"), never "OK". */
	confirmLabel: string;
	/** The button that backs out. Default "Cancel"; "Keep it" reads better beside a deletion. */
	cancelLabel?: string;
	/** The commit becomes `btn--danger`. */
	danger?: boolean;
	/**
	 * Runs on commit. The commit button shows its spinner and the dialog cannot be dismissed
	 * meanwhile. When it settles the dialog closes and the promise resolves `true`; when it throws
	 * the dialog stays open for a retry or a cancel, and reporting the error is up to you.
	 */
	onConfirm?: () => unknown;
}

/** The function `useConfirm()` returns: resolves `true` once confirmed, `false` otherwise. */
export type EcoConfirm = (options: EcoConfirmOptions) => Promise<boolean>;
```

## src/lib/components/forms/types.ts

```ts
import type { EcoOption } from "../../types";

/** Props every field-style component shares: they render the `field` wrapper. */
export interface EcoFieldProps {
	/** Field label (`field__l`). */
	label?: string;
	/** Adds the `req` mark after the label. */
	required?: boolean;
	/** One line of help (`field__hint`): the format or the range. */
	hint?: string;
	/** Error text (`field__err`). Replaces the hint while set — never both. */
	error?: string;
	/** Invalid without a message (sets `aria-invalid`). */
	invalid?: boolean;
	/** First field in its container: drops the top margin (`field--first`). */
	first?: boolean;
	disabled?: boolean;
	/** Id for the control; generated when omitted. */
	id?: string;
}

/**
 * EcoSelect's `filter` as a function: whether an option stays listed for the typed query.
 * The query arrives trimmed and is never empty (an empty query lists every option).
 */
export type EcoSelectFilter<V = string | number> = (
	option: EcoOption<V>,
	query: string,
) => boolean;

/** Option for EcoSegmented: `mark` colours the selected option in a register (`on--p` `on--a` `on--l`). */
export interface EcoSegmentedOption<V = string | number> extends EcoOption<V> {
	mark?: "p" | "a" | "l";
}

/** One dial code in EcoPhoneField's menu. */
export interface EcoDialCode {
	/** "+91" */
	code: string;
	/** "India" */
	label?: string;
}

/** Upload state of one file in EcoFileUpload's queue. */
export type EcoFileState =
	"waiting" | "uploading" | "saved" | "failed" | "invalid";

export interface EcoFileStatus {
	state: EcoFileState;
	/** 0–100 while uploading; leave out when the transport reports no progress. */
	progress?: number;
	/** What went wrong, in the reader's terms (shown in `uplist__err`). */
	error?: string;
	/** Badge text override, e.g. "Already saved". */
	label?: string;
}
```

## src/lib/components/layout/types.ts

```ts
/** Types for the layout components (AppShell, PageGrid, Hero, Thread, Timetable…). */

/** `cg--2` / `cg--3` card grids, `cg--rail` body + fixed rail, `cg--studio` three panes. */
export type PageGridLayout = "2" | "3" | "rail" | "studio";

/**
 * A router destination for `EcoNavItem`'s `to`. Kept structural so the package does not
 * depend on vue-router: a path string or a route-location object.
 */
export type NavTarget = string | Record<string, unknown>;

/** One message in an `EcoThread`. Consecutive messages from one side group into a burst. */
export interface ThreadMessage {
	/** Stable key; the index is used when omitted. */
	id?: string | number;
	text: string;
	/** Sent by the viewer: right-aligned, accent bubble (`bubble--me`). */
	mine?: boolean;
	/** Name in the meta line ("Kiara"); defaults to "You" for `mine`. */
	who?: string;
	/** Timestamp shown on the last message of a burst ("9:41 AM"). */
	time?: string;
	/** Avatar initials; defaults to the thread's `initials` (theirs) or `myInitials` (mine). */
	initials?: string;
}

/** A day divider between messages (`chat__day`). */
export interface ThreadDay {
	day: string;
}

export type ThreadItem = ThreadMessage | ThreadDay;

/** Subject colour step for a timetable event: `subj1`…`subj6`. */
export type TimetableSubject = 1 | 2 | 3 | 4 | 5 | 6;

/** A day column header. */
export interface TimetableDay {
	/** Short weekday label ("Mon"). */
	label: string;
	/** Day of the month ("14"). */
	date?: string | number;
	/** Marks the column (`is-today`). */
	today?: boolean;
}

/** One 56px row of the grid: a period or a break. Times are "H:MM" in 24-hour form. */
export interface TimetableRow {
	/** Gutter label ("P1 · 8:00"); defaults to the start time. */
	label?: string;
	start: string;
	end: string;
	/** A non-teaching band across every day (`ttbreak`); a string sets its text. */
	break?: boolean | string;
}

/** A lesson, positioned by its start and end time. */
export interface TimetableEvent {
	id?: string | number;
	/** Index into `days`. */
	day: number;
	start: string;
	end: string;
	/** Subject name (`evt__t`). */
	title: string;
	/** Teacher and room (`evt__h`). */
	hint?: string;
	subject?: TimetableSubject;
	/** A soft clash: a warning glyph in the corner (`is-warn`). */
	warn?: boolean;
	/** A clash that cannot ship: the glyph in danger (`evt--crit`, implies `warn`). */
	crit?: boolean;
	/** The lesson in progress (`is-now`). */
	now?: boolean;
}

/** An empty period as a dashed target (`slot`). */
export interface TimetableSlot {
	day: number;
	start: string;
	end: string;
	/** Defaults to "+ Free". */
	label?: string;
}

/** Where the now-line sits. */
export interface TimetableNow {
	day: number;
	/** "H:MM"; also the label on the line. */
	time: string;
}

/** One entry of an `EcoAccountMenu`: the same shape as an `EcoMenu` item. */
export type { EcoMenuItem as AccountMenuItem } from "../feedback/types";
```

## src/lib/components/navigation/types.ts

```ts
import type { IconName } from "../../types";
import type { NavTarget } from "../layout/types";

/** One tab in `EcoTabs`. */
export interface EcoTabItem {
	key: string;
	label: string;
	/** Plain count (`tab__n`), or the filled pill when `notify` is set. */
	count?: number | string;
	/** Show the count as `badge--notification`: a count that asks for attention. One tab per row at most. */
	notify?: boolean;
	/** Decorative leading icon. Give every tab one or none. */
	icon?: IconName;
	/** Render the tab as a link to its own view (`nav.tabs` + `a.tab` + `aria-current`). */
	href?: string;
	/**
	 * The tab's route, rendered through vue-router's RouterLink when the app has it installed:
	 * client-side navigation, and the tab is current while its route is active. A string falls back
	 * to a plain link without the router. Takes precedence over `href`.
	 */
	to?: NavTarget;
	disabled?: boolean;
}

/** Layout of `EcoPagination`: `bar` sits inside a table or card footer, `row` under a list, `compact` is prev / position / next. */
export type EcoPaginationForm = "bar" | "row" | "compact";

/**
 * A step's state in `EcoProgressSteps`. `current` is active work; `error` (stopped), `retry`
 * and `stale` (last reported) are still the current step with their own marker.
 */
export type EcoStepState =
	"done" | "current" | "upcoming" | "error" | "retry" | "stale" | "unknown";

export interface EcoStep {
	title: string;
	/** Explicit state. Omit to derive it from `current`: before → done, at → current, after → upcoming. */
	state?: EcoStepState;
	/** Current step only: what the step does (`steps__d`). */
	description?: string;
	/** Current step only: the live count, e.g. "312 of 480 rows read" (`steps__n`). */
	count?: string;
	/** Current step only: real progress for the `bar` (done of total). Never a guess. */
	done?: number;
	total?: number;
	/** Current step only: further reported lines (`steps__x`). */
	details?: string[];
	/** Override the state badge text. */
	badge?: string;
	/** Horizontal only: link a complete step back to its own URL. */
	href?: string;
	/**
	 * Horizontal only: the step's route, rendered through vue-router's RouterLink when the app
	 * has it installed (client-side navigation); a string falls back to a plain link without it.
	 * Takes precedence over `href`.
	 */
	to?: NavTarget;
	/**
	 * Horizontal only: an upcoming step the form lets people skip ahead to. With `href` or `to`
	 * it becomes a link too (numbered marker). Leave it off when the steps must be taken in order.
	 */
	reachable?: boolean;
}

/** One filterable column in `EcoFilterChips`. */
export interface EcoFilterOption {
	label: string;
	value: string | number;
}

export interface EcoFilter {
	key: string;
	/** Column name, e.g. "Status". Include the unit for a range: "Age (days)". */
	label: string;
	/** `options` (checklist, default), `range` (minimum and maximum) or `exact` (one value). */
	kind?: "options" | "range" | "exact";
	options?: EcoFilterOption[];
	/** Plural noun for search and empty text: "owners" → "Search owners…", "No owners match". */
	noun?: string;
	/** Options only: require Apply (for filters where each change costs a slow reload). */
	apply?: boolean;
	/** Exact only: hint under the field. */
	hint?: string;
}

export interface EcoFilterRange {
	min?: number | null;
	max?: number | null;
}

/** Value of one filter: selected option values, a range, or an exact string. */
export type EcoFilterValue = (string | number)[] | EcoFilterRange | string;

export type EcoFilterValues = Record<string, EcoFilterValue | undefined>;
```
