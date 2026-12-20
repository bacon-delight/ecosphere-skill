# Changelog

The plugin version follows the libraries: each vue-ecosphere or react-ecosphere release produces a plugin release with the same kind of bump (major, minor or patch).

## 1.15.0

References regenerated from [vue-ecosphere 1.13.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.13.1) (was 1.12.3) and [react-ecosphere 1.13.1](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.13.1) (was 1.12.3).

vue-ecosphere changes:

#### Fixed

- **A timetable's legend inside a flush card keeps the grid's inset.** An `EcoTimetable` (without
  `card`) inside `EcoCard flush` put its legend on the card's left edge. The legend after the grid
  (`.ttwrap + .legend`) now has the grid's 16px inset inside a flush body, with the grid's own
  bottom padding as the gap above it. (#60)

react-ecosphere changes:

The stylesheet, markup and props of [vue-ecosphere 1.13.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.13.0)
and [1.13.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.13.1). (No react-ecosphere 1.13.0 was published:
this release carries both.)

#### Fixed

- **A table in a flush card has one frame and room under the head**
  ([vue-ecosphere#60](https://github.com/bacon-delight/vue-ecosphere/issues/60)). `EcoCard flush`
  renders `card__body--flush` on the body (was `style={{ padding: 0 }}`), and so does
  `EcoTimetable card`. Through that class:
  - a table, data table or task list straight inside drops its own border and radius, and sits
    under a hairline;
  - the head keeps a 16px gap above it;
  - a plain table's columns line up with the head;
  - (1.13.1) a timetable's legend inside a flush card keeps the grid's 16px inset.
- **A dialog's header separates from a scrolled body.** `dlg__h` takes `is-scrolled` once
  `dlg__body` is scrolled, and the flag resets when the dialog reopens.
  ([vue-ecosphere#58](https://github.com/bacon-delight/vue-ecosphere/issues/58))
- **`EcoNumberField` no longer silently clamps a typed figure outside `min`/`max`.** The figure stays
  as typed, the input is `aria-invalid`, and the field shows a range error in the hint's place. A
  figure above a non-negative `max` is flagged at once; one below `min` once the field is left.

#### Added

- `EcoNumberField` `clamp` (pull a figure to the nearest bound on blur, as before) and `rangeError`
  (custom range message; `error` still wins).

#### Changed

- `EcoCard flush` no longer writes an inline `padding: 0`; a `bodyStyle` is passed through as is.
- Tests: parity cases for the range error, `rangeError`, `clamp` and caller error; NumberField and
  Dialog behaviour tests ported from vue-ecosphere; the flush card asserts the class; stylesheet
  checks for the flush-card and legend rules.

## 1.14.4

References regenerated from [vue-ecosphere 1.12.3](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.12.3) and [react-ecosphere 1.12.3](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.12.3) (was 1.12.0).

react-ecosphere changes:

The stylesheet of [vue-ecosphere 1.12.3](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.12.3)
(and of 1.12.1 and 1.12.2 before it), and vue-ecosphere 1.12.2's `useFillHeight` fix. No markup or
props change.

#### Fixed

- **A card, table or data table that does not fill keeps its own height.** `useFillHeight` took
  `height` and `min-height` off its element every time it fitted, fill or not, so an inline style on
  an `EcoCard` (`style={{ minHeight: 240 }}`) was wiped on mount. It now remembers the element,
  property and inline value it replaced, only ever removes the height it set itself, and puts back
  the value it replaced when `fill` goes off.
- **A card rendered through a component keeps working with `fill`.** With `tag={Link}` the card's
  ref is whatever the component hands it: a forwarded ref gives the anchor, which fills; a ref with
  no element behind it (a class component's instance, or no ref at all) is left alone.
- From the stylesheet (1.12.1): a card's head actions stay together at the right and the title is
  centred on them (also `EcoStat`'s head); a table under text in a card body keeps the body's 16px
  gap; `EcoSegmented` never stretches (`width:fit-content`).
- From the stylesheet (1.12.3): a squeezed table no longer breaks a short name word by word.
  `.table__t` and `.table__s` keep a measure of their own (`width:max-content`, `max-width` 12em
  and 14em, `overflow-wrap:anywhere`), so a short name stays on one line and only longer text
  wraps. `.table__t` is now an `inline-block`; a link name (`link table__t`) stays `inline-flex`.
- Tests: the two vue-ecosphere 1.12.2 fill-height cases (a card whose tag is a component, a card's
  own height), and stylesheet checks for the 1.12.1 and 1.12.3 rules.

## 1.14.3

References regenerated from [vue-ecosphere 1.12.3](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.12.3) (was 1.12.2) and [react-ecosphere 1.12.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.12.0).

vue-ecosphere changes:

#### Fixed

- **A squeezed table no longer breaks a short name word by word.** Since 1.9.0/1.9.1 a cell's
  name (`table__t`) and secondary line (`table__s`) wrap, which is right for one long name, but in a
  table that is wider than its frame anyway (it scrolls sideways regardless) the browser shrank the
  name column to its longest word: "Ananya / Sen / ananya- / sen" on four lines while the table
  still scrolled. Each now keeps a measure of its own: it is as wide as its text up to about 168px
  (`width:max-content`, `max-width:12em` on the 14px name and `14em` on the 12px line), so a short
  name stays on one line and only text past that measure wraps; a long unbroken value (an email, a
  slug) breaks where it must (`overflow-wrap:anywhere`). One long name still cannot force sideways
  scroll: "Bright Futures Montessori & Kindergarten Trust" wraps onto two lines. A name that is a
  link (`link table__t`) stays `inline-flex`.

#### Changed

- `.table__t` is an `inline-block` (it was inline), so it can hold its measure; on a link it stays
  `inline-flex`.

## 1.14.2

References regenerated from [vue-ecosphere 1.12.2](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.12.2) (was 1.12.1) and [react-ecosphere 1.12.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.12.0).

vue-ecosphere changes:

#### Fixed

- **A card rendered as a component no longer throws.** Since 1.6.0 every `EcoCard` runs
  `useFillHeight`, which took its template ref for an element. With `tag="RouterLink"` (a card that
  is a link) the ref is the RouterLink instance, so mounting threw `Cannot read properties of
  undefined (reading 'removeProperty')`, once per card. `useFillHeight` now takes an element or a
  component and uses the component's root element, so `fill` works on such a card too; a ref with
  no element behind it is left alone.
- **A card, table or data table that does not fill keeps its own height.** `useFillHeight` took
  `height` and `min-height` off its element on every mount, fill or not, so an inline style on an
  `EcoCard` (`style="min-height: 240px"`) was wiped. It now only ever removes the height it set
  itself, and puts back the inline value it replaced when `fill` goes off.

## 1.14.1

References regenerated from [vue-ecosphere 1.12.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.12.1) (was 1.12.0) and [react-ecosphere 1.12.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.12.0).

vue-ecosphere changes:

#### Fixed

- **A card's actions stay together at the right.** `.card__head` spread its children with
  `space-between`, so a card with two actions (Refresh and Open app) put the first one in the
  middle of the head. The title block now takes the free space (`margin-right:auto`, and it may
  shrink and wrap), so any number of actions sit side by side at the right with the head's 12px gap.
  The same holds for `EcoStat`'s head. When the head wraps on a phone, the actions start the next
  line at the left.
- **A card's title is centred on its actions.** The head aligned its items to the top, so a
  one-line title sat above the middle of a 40px button. It now centres them (`align-items:center`).
- **A table under text in a card body keeps the body's gap.** An intro line followed by `EcoTable`
  or `EcoDataTable` touched the table's border. `.card__body > * + :is(.tablewrap,.dtable)` now has
  a 16px top margin, the same gap as head to body; a table that comes first is unchanged.
- **`EcoSegmented` never stretches.** In a flex column or a grid (a dialog's stack of fields) the
  control was stretched to the full width, leaving its options at the left of an empty track.
  `.seg` is now `width:fit-content` (still `max-width:100%`, scrolling when narrow).

## 1.14.0

References regenerated from [vue-ecosphere 1.12.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.12.0) (was 1.11.0) and [react-ecosphere 1.12.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.12.0) (was 1.11.0).

vue-ecosphere changes:

#### Added

- **`EcoAppShell` takes `userPlacement`** (`"auto" | "sidebar" | "topbar"`, default `"auto"`). It
  decides where the `#user` slot goes. `auto` is today's behaviour: the sidebar foot beside the rail
  button when `topbarStyle` is `none`, the end of the topbar otherwise. `sidebar` always puts it in
  the foot (`.sidebar__me`, beside the `.railbtn`) and never in the topbar, so an app that keeps a
  topbar for a logo or actions still gets the one-row account foot. `topbar` always puts it in the
  topbar. The markup and classes are those of the existing sidebar case; the rail and the drawer
  behave as before.

react-ecosphere changes:

The components and stylesheet of [vue-ecosphere 1.12.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.12.0):
`user` can sit in the sidebar foot even with a topbar.

#### Added

- **`EcoAppShell` takes `userPlacement`** (`"auto" | "sidebar" | "topbar"`, default `"auto"`), which
  decides where the `user` prop goes. `auto` is today's behaviour (the sidebar foot with
  `topbarStyle="none"`, the topbar otherwise); `sidebar` always renders it in `.sidebar__me` beside
  the rail button and never in the topbar; `topbar` always renders it in the topbar. Same markup and
  classes as before. Tests for all three values and two parity cases.

## 1.13.0

References regenerated from [vue-ecosphere 1.11.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.11.0) (was 1.10.1) and [react-ecosphere 1.11.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.11.0) (was 1.10.1).

vue-ecosphere changes:

#### Added

- **`EcoAccountMenu`**, the signed-in user's control for the `EcoAppShell` `#user` slot. One compact
  row, 44px tall, as the sidebar foot's trigger: `EcoAvatar` (small), the name over a muted detail
  (both one line, ellipsis) and a trailing `ri-expand-up-down-line`. It opens an `EcoMenu` of `items`
  (upward in the sidebar foot, downward elsewhere), headed by the name and detail or the `#head`
  slot, and emits `select(value)`. Props: `name`, `detail`, `src`, `initials` (the first letters of
  the first two words of `name` by default), `items`, `label` (`Account, <name>` by default). In the
  rail only the avatar shows. Hover and radius match `EcoNavItem`; tokens only.

#### Fixed

- **The app shell's sidebar scrolls.** When the navigation was taller than the window the bottom was
  cut off and neither the account nor the rail button could be reached. Now only the nav scrolls
  (`overflow-y:auto`, `overscroll-behavior:contain`); the brand and the foot stay pinned
  (`flex-shrink:0`), and the spacer still pushes the foot down when there is room. The nav has 3px
  of padding (undone by a margin) so focus rings are not clipped. In the rail the nav's scroll box
  reaches past the rail, without a scrollbar or pointer events of its own, so the hover labels are
  not clipped either. The drawer below 1024px uses the same sidebar.

react-ecosphere changes:

The components and stylesheet of [vue-ecosphere 1.11.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.11.0):
an account menu for the app shell, and a sidebar whose nav scrolls.

#### Added

- **`EcoAccountMenu`**, the signed-in user's control for `EcoAppShell`'s `user` prop: one compact
  row (small avatar, name over a muted detail, a trailing chevron) that opens an `EcoMenu` of
  `items`, headed by the name and detail or the `head` prop. Props: `name`, `detail`, `src`,
  `initials` (the first letters of the first two words of `name` by default), `items`, `label`
  (`Account, <name>` by default), `onSelect(value)`. Same markup and classes as vue-ecosphere; in the
  rail only the avatar shows.
- Tests: the component and parity cases for it.

#### Fixed

- From the stylesheet: only the app shell's sidebar nav scrolls, so the brand and the foot (the
  account and the rail button) stay reachable when the navigation is taller than the window.

## 1.12.2

References regenerated from [vue-ecosphere 1.10.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.10.1) and [react-ecosphere 1.10.1](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.10.1) (was 1.10.0).

react-ecosphere changes:

The stylesheet of [vue-ecosphere 1.10.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.10.1).

#### Fixed

- **A donut with one slice at 100% shows no divider lines.** `donutPath` drew a full ring as two
  half rings, whose radial edges at 12 and 6 o'clock took the slice's stroke. A full ring is now one
  path of two whole circles (outer clockwise, inner counter-clockwise) with no radial edge, as in
  vue-ecosphere. Partial slices are unchanged. Tests: the path, the component and a parity case.

## 1.12.1

References regenerated from [vue-ecosphere 1.10.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.10.1) (was 1.10.0) and [react-ecosphere 1.10.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.10.0).

vue-ecosphere changes:

#### Fixed

- **A donut with one slice at 100% shows no divider lines.** `donutPath` drew a full ring as two half
  rings, whose straight radial edges at 12 and 6 o'clock took the slice's `--surface` stroke, so a
  donut with a single slice (one tenant, one status) showed two lines across the ring. A full ring
  is now one path of two whole circles (outer clockwise, inner counter-clockwise, so the hole stays
  empty) with no radial edge. Partial slices are unchanged.

## 1.12.0

References regenerated from [vue-ecosphere 1.10.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.10.0) (was 1.9.1) and [react-ecosphere 1.10.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.10.0) (was 1.9.1).

vue-ecosphere changes:

#### Added

- **`EcoCard` pads its `#footer`.** The slot rendered raw after the body, edge to edge, so a button
  or link put there sat flush against the card's left, right and bottom edges. It now renders inside
  `div.card__foot` (only when the slot is used): the body's 20px side inset and 20px bottom inset,
  no top padding (the body's own bottom padding is the gap, so the two read as one section), and
  its children in a wrapping row with a 12px gap.
- **`flushFooter` prop.** Keeps the old edge-to-edge footer for a bar that brings its own padding,
  such as `EcoPagination form="bar"`. The wrapper takes `card__foot--flush` (no padding, block).

#### Changed

- A card with a `#footer` gains the `card__foot` wrapper in its markup. A footer that is a bar with
  its own padding needs `flushFooter` to look as before.

react-ecosphere changes:

The components and stylesheet of [vue-ecosphere 1.10.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.10.0):
a padded card footer.

#### Added

- **`EcoCard` pads its `footer`.** It renders inside `div.card__foot` (only when a footer is
  given): the body's 20px side and bottom inset, no top padding, and its children in a wrapping row
  with a 12px gap, so a button or link there no longer sits flush against the card's edges.
- **`flushFooter` prop.** Keeps the old edge-to-edge footer for a bar that brings its own padding,
  such as `EcoPagination form="bar"`; the wrapper takes `card__foot--flush`.
- Tests: the wrapper's markup and order, its absence without a footer, the flush variant, and
  parity cases for a footer action and a flush footer.

#### Changed

- A card with a `footer` gains the `card__foot` wrapper in its markup. A footer that is a bar with
  its own padding needs `flushFooter` to look as before.

## 1.11.2

References regenerated from [vue-ecosphere 1.9.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.9.1) and [react-ecosphere 1.9.1](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.9.1) (was 1.9.0).

react-ecosphere changes:

The stylesheet of [vue-ecosphere 1.9.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.9.1).

#### Fixed

- **A table cell's name wraps.** A long name (`table__t`) in a `table--nowrap` table, such as
  "Bright Futures Montessori & Kindergarten Trust" in a nine-column table, forced its column wide
  and pushed the table into sideways scroll at 1440px. `table__t` is now `white-space:normal`, as
  the secondary line already was. A table that fits is unchanged; figures, headers and other cells
  stay on one line.

## 1.11.1

References regenerated from [vue-ecosphere 1.9.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.9.1) (was 1.9.0) and [react-ecosphere 1.9.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.9.0).

vue-ecosphere changes:

#### Fixed

- **A table cell's name wraps.** 1.9.0 let only the secondary line (`table__s`) wrap in a
  `table--nowrap` table, so one long name (`table__t`), such as "Bright Futures Montessori &
  Kindergarten Trust" in a nine-column table, forced its column wide and pushed the table into
  sideways scroll at 1440px. `table__t` is now `white-space:normal` too. An auto-layout table only
  shrinks a column toward its longest word when the row would otherwise overflow, so a table that
  fits is unchanged. Figures (`col-num`), headers and other cells stay on one line.

## 1.11.0

References regenerated from [vue-ecosphere 1.9.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.9.0) (was 1.8.0) and [react-ecosphere 1.9.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.9.0) (was 1.8.0).

vue-ecosphere changes:

#### Added

- **`EcoCard` takes a `subtitle`.** The `subtitle` prop (or the `#subtitle` slot, which overrides
  it) renders one muted line under the title, `p.card__sub`, inside the head's text block, after
  the title and before the `#head` slot. It works with or without an eyebrow, and a subtitle alone
  is enough to render the head. Caption type (`--text-caption`) in `--text-muted`, 4px under the
  title. Use it for a sentence about what the card is for, and keep the eyebrow to a short label.
  Without a subtitle the head's markup is unchanged.

#### Fixed

- **An eyebrow over a card title has room.** Both had no margin, so the uppercase eyebrow sat on
  the title. A card title after an eyebrow now has a 6px gap above it
  (`.card__head .eyebrow + .card-title`).
- **A stat inside a card body is no longer padded twice.** `EcoStat` wraps its head in a `div`, and
  only a head that was a direct child of `card__body` lost its padding, so
  `<EcoCard><EcoStat /></EcoCard>` (or a stat in any wrapper in a card body) sat 20px in from the
  card's title. Any `card__head` inside a card body is now flush
  (`.card__body :not(.card) > .card__head`), except a nested `EcoCard`'s own head, which keeps
  its padding.
- **An empty state inside a card or a data table no longer outranks its container.** Its 26px
  headline was the largest text on the card, above the data table's 20px title and the card's
  14px one. Inside a `card__body` or a `dtable` the empty state is compact: 40px of padding above
  and 32px below, the 72px icon well the data table already used, and an 18px headline. A
  page-level empty state keeps its full size.
- **A table cell's secondary line wraps.** Every cell of a `table--nowrap` table (`EcoDataTable`'s
  default) is `nowrap`, so a long `table__s` line, such as a delivery status under a badge,
  widened its column and pushed the table into sideways scroll. `table__s` is now
  `white-space:normal` and wraps inside its column; the name (`table__t`), figures and headers
  stay on one line.
- **A list of rows in a narrow container takes the narrow layouts.** `EcoListRow` answered to the
  window only, so rows in a narrow card on a wide screen kept the one-line inbox layout and cut
  every preview to a few words. `EcoListRows` (`.listrows`) is now an inline-size container named
  `listrows`, and the rows take the narrow-window forms at its width as well: the preview and its
  dash drop out at 720px and below (as in a window of 1180px or less), and at 520px and below the
  rows stack, the title over a subtitle that wraps (as in a window under 768px). The window rules
  are unchanged, and the app shell's split list (`.split .listrows`) still answers to the window
  only. A list of rows now takes its width from its container, so give it one if it sits in a
  shrink-to-fit box (a flex row item with no width, an inline-block). In the stacked form (in a
  narrow container or window), a row with neither a star nor an avatar no longer keeps the gaps of
  their two empty columns, which indented it 22px.
- **`EcoAreaChart`'s curve no longer overshoots.** The Catmull–Rom smoothing dipped below the
  baseline (the series `[0, 0, 0, 0, 5]` drew under the zero line between the last two zeros) and
  could rise above a peak. The curve (`smoothPath`) is now monotone cubic interpolation
  (Fritsch–Carlson, as d3's `curveMonotoneX`): each piece stays between its two points, flat where
  the line turns. The points and the area's baseline are unchanged; the curve between them is a
  little different.

react-ecosphere changes:

The components and stylesheet of [vue-ecosphere 1.9.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.9.0):
a card subtitle, and card, empty state, table, list row and area chart fixes.

#### Added

- **`EcoCard` takes a `subtitle`** (`ReactNode`): one muted line under the title, `p.card__sub`,
  inside the head's text block, after the title and before `head`. It works with or without an
  eyebrow, and a subtitle alone is enough to render the head. Use it for a sentence about what the
  card is for, and keep the eyebrow to a short label. Without a subtitle the head's markup is
  unchanged.
- Tests: the subtitle's markup, parity cases for a subtitle with a title, with an eyebrow, head and
  actions, alone and as a node, a parity case and a check that the area chart's curve stays between
  the baseline and its peak, and stylesheet checks for the fixes below.

#### Fixed

- **`EcoAreaChart`'s curve no longer overshoots.** `smoothPath` is now monotone cubic interpolation
  (Fritsch–Carlson, as d3's `curveMonotoneX`) instead of Catmull–Rom, which dipped below the
  baseline (`[0, 0, 0, 0, 5]` drew under the zero line) and could rise above a peak. Each piece of
  the curve stays between its two points; the points and the area's baseline are unchanged.
- From the stylesheet:
  - **An eyebrow over a card title has room**: a 6px gap (`.card__head .eyebrow + .card-title`).
  - **A stat inside a card body is no longer padded twice**: any `card__head` inside a card body
    is flush (`.card__body :not(.card) > .card__head`), so `<EcoCard><EcoStat /></EcoCard>` lines
    up with the card's title; a nested `EcoCard`'s own head keeps its padding.
  - **An empty state inside a card body or a data table is compact** (40px and 32px of padding,
    the 72px icon well, an 18px headline), so it no longer outranks the container's title. A
    page-level empty state keeps its full size.
  - **A table cell's secondary line (`table__s`) wraps** inside its column in a `table--nowrap`
    table instead of widening it; the name, figures and headers stay on one line.
  - **A list of rows in a narrow container takes the narrow layouts.** `EcoListRows` (`.listrows`)
    is an inline-size container: at 720px and below the preview drops out, at 520px and below the
    rows stack, the title over a wrapping subtitle, as in a narrow window. The app shell's split
    list still answers to the window only. A list of rows takes its width from its container, so
    give it one in a shrink-to-fit box (a flex row item with no width, an inline-block).

## 1.10.0

References regenerated from [vue-ecosphere 1.8.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.8.0) (was 1.7.0) and [react-ecosphere 1.8.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.8.0) (was 1.7.0).

vue-ecosphere changes:

#### Added

- **`EcoBarList` items take `to`.** `BarListItem.to` (`NavTarget`: a path string or a route
  location object) routes the item's name through vue-router's RouterLink when the app has it
  installed, as `to` does on `EcoButton`, `EcoLink` and `EcoNavItem`: an anchor (`a.barlist__n`)
  with the resolved href that navigates client-side, with `aria-current="page"` on the current
  page. With the router it takes precedence over `href`; without it, a string `to` is a plain link
  and an object leaves the name as text. `href` is unchanged, and an item with neither is not a
  link.

#### Fixed

- **A long `EcoTaskRow` title wraps instead of running under the row's actions.** The title
  (`taskrow__t`) kept its one-line width, so in a narrow column it ran on under the primary and
  icon buttons. It now shrinks with its column (`flex:0 1 auto`, `min-width:0`) and wraps, breaking
  a long unbroken name where it must (`overflow-wrap:anywhere`); the actions keep their place.

react-ecosphere changes:

The components and stylesheet of [vue-ecosphere 1.8.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.8.0):
bar list rows that route, and task row titles that wrap.

#### Added

- **`EcoBarList` items take `to`.** `BarListItem.to` (`NavTarget`: a path string or a route
  object), with the new `as` prop on `EcoBarList` (your router's link component, react-router's
  `Link`), renders the item's name through that component with its `to`, as `as` works on
  `EcoTabs` and `EcoProgressSteps`: an `a.barlist__n` that navigates client-side. It takes
  precedence over `href`. Without `as`, `href` or a string `to` is a plain link and an object
  leaves the name as text. `href` is unchanged, and an item with neither is not a link.
- Tests: the bar list's link behaviour (a `to` row through `as`, `href` unchanged, a row with
  neither, `to` without `as`), a parity case for `to` without a router, and a stylesheet check for
  the task row title.

#### Fixed

- From the stylesheet: **a long `EcoTaskRow` title wraps instead of running under the row's
  actions.** The title (`taskrow__t`) shrinks with its column (`flex:0 1 auto`, `min-width:0`) and
  wraps, breaking a long unbroken name where it must (`overflow-wrap:anywhere`).

## 1.9.0

References regenerated from [vue-ecosphere 1.7.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.7.0) (was 1.6.0) and [react-ecosphere 1.7.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.7.0) (was 1.6.0).

vue-ecosphere changes:

#### Added

- **`EcoHeatmap`**: one amount across two categories, such as requests by weekday and hour. Props
  `rows` and `columns` (the header labels), `values` (`rows.length` × `columns.length` numbers),
  `ariaLabel` (the grid's accessible name, default `"Heatmap"`, as on the other charts) and `format`
  (the figure in the tooltip and in each cell's name). It is a CSS grid of cells with the row and
  column headers shown, shaded on the chart ramp in five steps: zero takes the empty step (`--p0`),
  and the distinct values above zero (each counted once, however many cells hold it) are split by
  quartile into steps 1–4 (`--p2`…`--p5`), so neither a few busy cells nor a run of equal low counts
  washes out the rest. The largest value always takes step 4.
  The grid is `role="grid"` and one tab stop: the arrow keys move between cells, Home and End to the
  ends of a row, Ctrl+Home and Ctrl+End to the first and last cell. Each cell is a `gridcell`
  named "<row> <column>: <value>", and the cell under the pointer or focus opens a chart tooltip.
  A row of values shorter or longer than `columns` (or a missing row) warns in the console
  (`[vue-ecosphere] EcoHeatmap: …`) and never throws: its missing cells render blank, outlined
  rather than shaded, so missing data never reads as zero. Below 18px a cell the grid scrolls
  sideways inside its own box, not the page.
- Stylesheet: the `heatmap` classes (`heatmap__scroll`, `heatmap__grid`, `heatmap__row`,
  `heatmap__corner`, `heatmap__col`, `heatmap__head`, and `heatmap__cell` with `--0`…`--4` and
  `--blank`). The chart ramp tokens' notes in
  `tokens.json` name the heatmap steps they colour.

react-ecosphere changes:

The components and stylesheet of [vue-ecosphere 1.7.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.7.0):
a heatmap.

#### Added

- **`EcoHeatmap`**: one amount across two categories, such as requests by weekday and hour. Props
  `rows` and `columns` (the header labels), `values` (`rows.length` × `columns.length` numbers),
  `ariaLabel` (the grid's accessible name, default `"Heatmap"`, as on the other charts) and `format`
  (the figure in the tooltip and in each cell's name). A CSS grid of cells with the row and column
  headers shown, shaded on the chart ramp in five steps: zero takes the empty step (`--p0`), and the
  distinct values above zero (each counted once, however many cells hold it) are split by quartile
  into steps 1–4 (`--p2`…`--p5`); the largest value always takes step 4. The grid is `role="grid"`
  and one tab stop (arrow keys, Home and End, Ctrl+Home and Ctrl+End); each cell is a `gridcell`
  named "<row> <column>: <value>", and the cell under the pointer or focus opens a chart tooltip. A
  row of values that does not match `columns` (or a missing row) warns in the console
  (`[react-ecosphere] EcoHeatmap: …`) and never throws: its missing cells render blank, never as
  zero. `className`, `style` and other attributes land on the root (`heatmap`).
- From the stylesheet: the `heatmap` classes, and a grid that scrolls sideways inside its own box
  once its cells reach 18px, never the page.
- Tests: the heatmap behaviour tests ported from vue-ecosphere's charts spec, and parity cases for
  a full week by hour, every step, tied low counts, an all-zero grid, ragged and missing rows, no
  rows and a mounted grid.

## 1.8.0

References regenerated from [vue-ecosphere 1.6.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.6.0) (was 1.5.1) and [react-ecosphere 1.6.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.6.0) (was 1.5.1).

vue-ecosphere changes:

#### Added

- Tokens `text-danger` and `text-accent-hover`, beside the existing `text-accent`: the ink for
  danger- and accent-coloured text. They match `danger` and `accent` in the light theme and are
  lighter in the dark one, where `danger` and `accent` are fills.
- `EcoTable` prop `scrollLabel` (default `"Table"`): the name of the table's scroll area when it has
  no `caption`.
- **Tables that fill the page.** `EcoDataTable`, `EcoTable` and `EcoCard` take `fill`, for a screen
  that only shows that table or card. `EcoDataTable` takes the page down to the bottom of the window
  (never under 320px): its rows scroll inside the frame, the footer stays in view, and an empty
  state sits in the middle. `EcoTable` and `EcoCard` grow to the bottom when the page is short and
  grow past it with longer content. The composable behind them, `useFillHeight`, is exported.

#### Fixed

- **Menus are no longer cut off by the table or dialog that holds them.** An open select, menu,
  date or time picker floated inside its trigger's box, so a table's scroll area or a dialog's body
  clipped it, and keeping the highlighted option in view scrolled the table under the menu. The
  open panel is now fixed in place over the page at its trigger: under it, or over it when there is
  more room above, with its list shortened when it fits neither way. It follows its trigger when
  anything scrolls. Its markup does not move, so focus, outside clicks and a dialog's focus trap work
  as before. Keeping the highlight in view scrolls only the list.
- Escape in an open select or menu inside a dialog closes the select, not the dialog.
- A select's menu grows to fit its options, up to 360px (never narrower than the field), so a
  long label or hint is no longer cut short in a narrow field.
- **Contrast of muted text (WCAG 1.4.3).** `--text-muted` is `#676a6d` (was `#727578`), so meta
  text holds 4.5:1 on the canvas, on sunken surfaces and on the tints, not only on `surface`.
- **Contrast in the dark theme.** Accent and danger text use `--text-accent` and `--text-danger`:
  8.1:1 and 6.3:1 on the dark surface, where they were 3.8:1 and 4.4:1. The dark `--danger` fill
  is `#c44a6d`, and the dark `--accent-hover` and `--accent-press` are darker than `--accent`, so
  white text on a primary or danger button keeps 4.5:1 at rest, on hover and when pressed. None of
  this changes the light theme.
- Live content no longer wears the disabled ink: the timetable's free slot and empty pick,
  out-of-month days in the date picker and the pagination gap use `--text-muted`. Grey count
  badges (`badge--neutral`, and the count on an inactive tab) take a `--text-muted` fill with
  `--surface` ink, which holds 4.5:1 in both themes.
- **A list row and a row item are one real button (WCAG 4.1.2).** The row was a `role="button"`
  wrapped around its own star, save and overflow buttons, which hides those from a screen reader
  and nests one control in another. Now the title (`listrow__t`, `rowitem__n`) is a `<button>`
  whose hit area covers the row: it takes Tab, Enter and Space, a click anywhere on the row still
  emits `open`, and the focus ring is drawn on the whole row. It is described by the rest of the
  row (unread state, subtitle, status, time; or score, hint, status) and carries `aria-current`
  when `selected`.
- **Tree view: the row is the tree item.** `role="treeitem"` and its level, position, expanded and
  selected state sit on `tree__item` instead of the `<li>`, and a branch's group is its sibling.
  The item is named by what its row shows (label, badges, meta), so its name holds its visible
  text (WCAG 2.5.3). Before, the item also held its whole branch but was named by its label alone.
- **Names that contain what is shown (WCAG 2.5.3).** A searchable `EcoSelect` with nothing chosen
  is named by its label and its placeholder, as it already was by its label and its value, and an
  `EcoSelectButton` given only `ariaLabel` is named by that and the chosen option. A voice command
  that reads out the visible text finds the control.
- `EcoDatePicker` and `EcoTimePicker` inputs are `role="combobox"`, which their `aria-expanded`
  and `aria-haspopup` need to be announced.
- **Scroll areas can be scrolled from the keyboard (WCAG 2.1.1).** While an `EcoTable` or the
  messages of an `EcoThread` overflow, the scroll area is a named tab stop, so the arrow keys move
  it. It is not a tab stop when everything fits.
- **Target size (WCAG 2.5.8).** The number field's steppers are 26 by 32px (were 26 by 17) and a
  filter chip's clear button is 24 by 24 (was 20 by 20). A checkbox keeps its 16px box and gets an
  invisible 24 by 24 hit area, which matters where it has no label, as in a table's select column.
- **Pagination works on a phone and a tablet.** Below 1024px every page button activated the last
  one in its pager ("Next page"), and a band across the middle of a small button's nearest
  positioned ancestor activated that button. The invisible 44px touch hit area of `pg` and
  `btn--sm` was placed against an ancestor instead of the control. Every release since 1.0 has
  this.
- **Touch hit areas.** Below 1024px the number field's steppers, the split button's caret, a
  table's sort button and the `search__x` and `rangebtn` buttons get the invisible 44px-high hit
  area that icon buttons, page buttons and small buttons have. Nothing changes to the eye.
- **No sideways page scroll on a phone (WCAG 1.4.10), down to 320px.**
  - A closed menu takes no space. It used to stay in the layout, hidden but 264px wide beside its
    trigger, and widen a narrow page. This covers `EcoMenu` and every forms and filter popover.
  - An open menu, picker or notifications panel that would leave the viewport is nudged back inside
    it, and again when the window is resized.
  - A segmented control wider than its container scrolls inside itself, one-time code boxes
    shrink to fit, page numbers wrap, a card head wraps its actions under the title, and a filter
    chip truncates its value instead of pushing the row wider.
  - Horizontal progress steps show markers and short connectors, with the current step's name on
    its own line below them.

#### Changed

- **Number field steppers sit side by side**, decrease then increase, with minus and plus icons in
  place of the stacked chevrons. A stacked pair cannot give each half a 24px target inside a 40px
  field. The field reserves 108px on the right with a unit and 66px without (was 86 and 42).
- **Markup, for anyone who styles or tests against it.** `listrow` and `rowitem` no longer have
  `role="button"` or `tabindex`; `listrow__t` and `rowitem__n` are `<button>` elements. In a
  selectable tree, `role="treeitem"` and its ARIA state moved from `tree__node` to `tree__item`.
  The stylesheet keeps the old selectors, so hand-written markup in the old shape still renders.
- A menu's open and close fade needs `transition-behavior: allow-discrete`; in a browser without
  it the menu opens and closes at once.
- Docs: demos and foundations pages fit a 320px screen.
- Docs: each install command links to its npm package, and the AI agents page shows the MCP server's
  M8ven Verified badge.
- CI: the agent-reports labeller runs on `pull_request` instead of `pull_request_target`, which GitHub
  blocks on public repositories by default, so it no longer fails at startup. Pull requests from forks
  are skipped, since their token can't add labels.

react-ecosphere changes:

The components and stylesheet of [vue-ecosphere 1.6.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.6.0):
accessibility, touch and phone-layout fixes, menus that float over the tables and dialogs that hold
them, and tables that fill the page.

#### Added

- **Tables that fill the page.** `EcoDataTable`, `EcoTable` and `EcoCard` take `fill`, for a screen
  that only shows that table or card. `EcoDataTable` takes the page down to the bottom of the window
  (never under 320px): its rows scroll inside the frame, the footer stays in view, and an empty
  state sits in the middle. `EcoTable` and `EcoCard` grow to the bottom when the page is short and
  grow past it with longer content.
- `useFillHeight(ref, mode)`, the hook behind `fill`, is exported with its `EcoFillMode` type
  (`"min" | "height" | false`). Pass a ref or the element; it returns `{ fit }`.
- `EcoTable` prop `scrollLabel` (default `"Table"`): the name of the table's scroll area when it has
  no `caption`.
- Tokens `text-danger` and `text-accent-hover`, beside the existing `text-accent` (stylesheet).

#### Fixed

- **Menus are no longer cut off by the table or dialog that holds them.** An open select, menu,
  date or time picker is fixed in place over the page at its trigger: under it, or over it when
  there is more room above, with its list shortened when it fits neither way. It follows its
  trigger when anything scrolls. Its markup does not move, so focus, outside clicks and a dialog's
  focus trap work as before. Keeping the highlighted option in view scrolls only the list.
- Escape in an open select or menu inside a dialog closes the select, not the dialog.
- An open menu, picker or notifications panel that would leave the viewport is nudged back inside
  it, and again when the window is resized, so a phone never scrolls sideways (WCAG 1.4.10).
- **A list row and a row item are one real button (WCAG 4.1.2).** The title (`listrow__t`,
  `rowitem__n`) is a `<button>` whose hit area covers the row; it is described by the rest of the
  row and carries `aria-current` when `selected`. The row no longer nests its star, save and
  overflow buttons inside a `role="button"`.
- **Tree view: the row is the tree item.** `role="treeitem"` and its state sit on `tree__item`, named
  by what the row shows; the branch is its sibling (WCAG 2.5.3).
- **Names that contain what is shown (WCAG 2.5.3).** A searchable `EcoSelect` with nothing chosen is
  named by its label and placeholder, and an `EcoSelectButton` given only `aria-label` by that and
  the chosen option.
- `EcoDatePicker` and `EcoTimePicker` inputs are `role="combobox"`.
- **Scroll areas can be scrolled from the keyboard (WCAG 2.1.1).** While an `EcoTable` or the
  messages of an `EcoThread` overflow, the scroll area is a named tab stop.
- From the stylesheet: contrast of muted text and of accent and danger text in the dark theme
  (WCAG 1.4.3), target sizes (WCAG 2.5.8), touch hit areas and pagination on phones and tablets,
  select menus that fit their options (up to 360px), and phone layouts down to 320px. See
  [vue-ecosphere's changelog](https://github.com/bacon-delight/vue-ecosphere/blob/main/CHANGELOG.md#160--2026-12-18).

#### Changed

- **Number field steppers sit side by side**, decrease then increase, with minus and plus icons.
- **Markup, for anyone who styles or tests against it.** `listrow` and `rowitem` no longer have
  `role="button"`, `tabindex` or handlers of their own; `listrow__t` and `rowitem__n` are `<button>`
  elements. In a selectable tree, `role="treeitem"` and its ARIA state moved from `tree__node` to
  `tree__item`, and the `<li>` is `role="none"`. A `className`, `onClick` or other attribute you
  pass to `EcoListRow` or `EcoRowItem` still lands on the row.
- **Types.** `EcoListRow` and `EcoRowItem` `onOpen` receives the title button's click,
  `MouseEvent<HTMLButtonElement>` (was the row's mouse or keyboard event); a native button turns
  Enter and Space into that click.
- CI: the agent-reports labeller runs on `pull_request` instead of `pull_request_target`, which GitHub
  blocks on public repositories by default, so it no longer fails at startup. Pull requests from forks
  are skipped, since their token can't add labels.

## 1.7.2

References regenerated from [vue-ecosphere 1.5.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.5.1) and [react-ecosphere 1.5.1](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.5.1) (was 1.5.0).

react-ecosphere changes:

The stylesheet of [vue-ecosphere 1.5.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.5.1).

#### Fixed

- **An account menu fits the no-topbar shell.** With `topbarStyle="none"`, `user` sits in the
  sidebar foot, which used to clip anything wider than its box, so a menu there was cut off. It no
  longer clips, and a menu in the sidebar foot opens upward instead of off the bottom of the screen.

## 1.7.1

References regenerated from [vue-ecosphere 1.5.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.5.1) (was 1.5.0) and [react-ecosphere 1.5.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.5.0).

vue-ecosphere changes:

#### Fixed

- **An account menu fits the no-topbar shell.** With `topbarStyle="none"`, the `#user` slot sits in
  the sidebar foot, which used to clip anything wider than its box, so a menu there was cut off.
  It no longer clips, and a menu in the sidebar foot opens upward instead of off the bottom of the
  screen. Text you put beside the avatar is yours to hide in the rail, for example under
  `body[data-rail]`.

## 1.7.0

- **The plugin declares the Ecosphere MCP server.** `plugins/ecosphere/.mcp.json` adds the hosted, read-only server at `https://mcp.ecosphere.dev/mcp`, and the plugin README lists its tools. The skill no longer tells the agent or the user to add the server themselves or to run it locally with `npx`; the "Build with AI agents" docs page, which carries those install steps, is no longer copied into the references.
- **The `ecosphere` skill is rewritten around the design principles.** It opens with nine principles and their numbered rules, and a sequence to work through before any code: purpose, content, parts, layout, states and keys. It applies to design work (ideas, UX flows, prototypes, reviews) as well as building, and `SKILL.md` is about a third smaller.
- **The skill now applies to any UI or UX work, in any project.** Its description no longer limits it to projects that already depend on Ecosphere, so an agent opens it for a plain design request or a new project too. In a project built on another UI kit it keeps that kit and applies the principles and rules through its components and tokens; it does not add Ecosphere unless the user asks.
- **Accessibility and responsiveness are mandates.** A screen that is not keyboard-operable, does not meet WCAG 2.2 AA contrast, or does not work from 320px up is unfinished, and no one has to ask for either.
- **New rules:** a page is understood in five seconds; every element answers "what breaks without it?"; larger parts are built from smaller Ecosphere parts.
- The framework is worked out only when code is written. For a new project the skill recommends Vue.
- Setup, the component-for-each-need table and the recipes moved out of `SKILL.md` into `guides/` (`setup.md`, `which-component.md`, `recipes.md`). The skill looks details up through the Ecosphere MCP server when it is connected, and in the bundled files when it is not.
- The skill no longer walks the agent through forking the library and opening a pull request for an Ecosphere bug or gap. It tells the user what it found and asks them to consider raising an issue. `ecosphere-migrate` does the same.

## 1.6.0

References regenerated from [vue-ecosphere 1.5.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.5.0) (was 1.4.0) and [react-ecosphere 1.5.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.5.0) (was 1.4.0).

vue-ecosphere changes:

#### Changed

- **The floating glass topbar is the default.** `EcoAppShell`'s `topbarStyle` now defaults to
  `inset`: the topbar sticks to the top, stays transparent at rest and lifts into frosted glass once
  the page scrolls. It keeps the 64px height, so offsets written against `--topbar-h` still line up.
  Pass `topbar-style="static"` for the previous in-flow bar.
- Docs: `inset` is the recommended topbar. Turn on `topbarAutoHide` only for the pages that need the
  room, such as long reading or long forms, for example from the route's meta.

react-ecosphere changes:

The app shell of [vue-ecosphere 1.5.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.5.0).

#### Changed

- `EcoAppShell`'s `topbarStyle` defaults to `inset`, the floating glass topbar, and is the
  recommended one. Pass `topbarStyle="static"` for the previous in-flow bar. Turn on
  `topbarAutoHide` only on the pages that need the room.

## 1.5.0

References regenerated from [vue-ecosphere 1.4.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.4.0) (was 1.3.0) and [react-ecosphere 1.4.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.4.0) (was 1.3.0).

vue-ecosphere changes:

#### Added

- **Floating glass topbar.** `EcoAppShell` takes `topbarStyle`: `static` (the default, unchanged),
  `inset` or `island`. Inset and island stick to the top, transparent at rest, and lift into frosted
  glass once the page scrolls: a bar inset from the edges, or a centred capsule. A lit hairline
  replaces the shadow, and the bar's own box never changes size, so nothing below it moves.
- `topbarAutoHide`: a floating topbar slides away while you scroll down and comes back on any scroll
  up. It stays while focus is inside it, and `prefers-reduced-motion` turns off the transitions.
- `scroller`: the element (or selector) the floating topbar follows when the page scrolls inside a
  container instead of the document.
- **App shell without a topbar.** `topbarStyle="none"` drops the topbar on desktop and puts the new
  `#user` slot in the sidebar foot, beside the collapse button (stacked above it in the rail).
  Below 1024px a slim bar keeps the burger.
- `#user` slot: the signed-in user (avatar, account menu). It renders after `#topbar-end`, or in
  the sidebar with `topbarStyle="none"`.

#### Fixed

- Free-form screens no longer sit against the topbar. A work area whose content has no
  `.work__top`, `.split`, `.listpane`, `.page` or `.mast` of its own now gets the page's top, right
  and bottom spacing itself. Before, a screen dropped straight into the shell started flush under
  the topbar with no right gutter.

react-ecosphere changes:

The stylesheet and app shell of [vue-ecosphere 1.4.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.4.0).

#### Added

- `EcoAppShell` `topbarStyle`: `static` (default), `inset` or `island` (a floating glass topbar that
  lifts as the page scrolls, with no shadow), or `none` (no topbar on desktop; `user` sits in the
  sidebar foot beside the collapse button).
- `topbarAutoHide` hides a floating topbar while scrolling down and shows it on any scroll up;
  `scroller` points it at a scrolling container instead of the document.
- `user` prop: the signed-in user, after `topbarEnd` or in the sidebar with `topbarStyle="none"`.

#### Fixed

- A free-form screen in the work area gets the page's top, right and bottom spacing, so it no
  longer starts flush under the topbar.

## 1.4.0

References regenerated from [vue-ecosphere 1.3.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.3.0) (was 1.2.2) and [react-ecosphere 1.3.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.3.0) (was 1.2.2).

vue-ecosphere changes:

#### Added

- **Dark theme.** Every colour and elevation token has a dark value (`dark` in `tokens.json`). Set
  `data-theme="dark"` on the root element for dark, or `data-theme="auto"` to follow the reader's
  system setting; no attribute (or `default`) stays light. Native controls follow through
  `color-scheme`. Nothing changes for apps that don't set the attribute.
- Tokens `--border-hover` (input hover border), `--scrollbar` (scrollbar thumb), `--veil-surface`
  (behind the sticky masthead) and `--scrim-blur` (the frosted glass behind overlays). They replace
  colours that were written into component rules, so both themes can set them.

#### Changed

- Overlays: the scrims behind `EcoDialog`, `EcoDrawer`, `EcoComposeModal` and `useConfirm` blur the
  page behind them (`backdrop-filter`, `--scrim-blur`; off under `prefers-reduced-transparency`).
  `EcoDrawer`'s scrim now covers the whole page, the app shell's sidebar included. Before, it sat
  under the sidebar, which stayed bright and clickable.

#### Fixed

- Avatars used as buttons or links (`<button class="avatar">`, an account-menu trigger) no longer
  show the browser's two-tone button border; every avatar has a faint `--border` hairline instead.
- `EcoPhoneField`, `EcoOtpField` and the search field read as disabled like a plain input: grey
  ground, muted text, no hover border. Before, the phone field's box stayed white when disabled.
- `EcoDialog` without a body (a title, a subtitle and the footer, as in a confirmation) leaves the
  same space under the subtitle as a body would. Before, the text sat almost on the footer's edge.

react-ecosphere changes:

The stylesheet of [vue-ecosphere 1.3.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.3.0).
No component API changed.

#### Added

- **Dark theme.** Set `data-theme="dark"` on the root element, or `data-theme="auto"` to follow the
  system setting. Every colour and elevation token has a dark value (`dark` in `tokens.json`).
- Tokens `--border-hover`, `--scrollbar`, `--veil-surface` and `--scrim-blur`.

#### Changed

- The scrims behind dialogs, drawers, the compose modal and confirmations blur the page behind
  them, and the drawer's scrim covers the app shell's sidebar too.

#### Fixed

- Avatars used as buttons or links no longer show the browser's button border.
- Disabled phone, OTP and search fields read as disabled (grey ground, muted text).
- A dialog without a body leaves space under its subtitle.

## 1.3.8

- Upstream reports follow the libraries' new pull request and issue templates, and end with the line `Reported by an AI agent`, so vue-ecosphere and react-ecosphere label them `agent-reported` for triage. Reports still need the user's agreement before anything is posted.

## 1.3.7

- Fixed: the `ecosphere` skill's front matter was not valid YAML (an unquoted `: ` in its description), so strict parsers skipped the skill: the skills CLI listed only `ecosphere-migrate`, and the plugin directories would have rejected it. The description is now quoted.
- `npm run verify` parses every SKILL.md front matter as strict YAML.

## 1.3.6

Slimmed down to fit the Claude plugin directory's 500 KiB text limit (about 810 KiB down to about 460 KiB). References still match vue-ecosphere 1.2.2 and react-ecosphere 1.2.2.

- Component references keep the full API (Vue props, events, slots and `v-model`s, and the React props) but no longer carry the docs examples or the plain-HTML markup notes. Each file links to its docs page on ecosphere.dev, which has both.
- The generator no longer writes those sections, so later syncs stay under the limit.
- `npm run verify` enforces the Claude directory's limits (500 KiB of text, 256 KiB per file, fewer than 512 files, no symlinks), so a library sync fails instead of publishing a version the directory would refuse.
- Gemini CLI extension: `gemini-extension.json`, and each release carries `darwin.`, `linux.` and `win32.ecosphere.zip` with the skills at the root. Install with `gemini extensions install https://github.com/bacon-delight/ecosphere-skill --auto-update`.
- `skills.sh.json` points the skills CLI (`npx skills add bacon-delight/ecosphere-skill`) at the skills.

## 1.3.5

Prepared for the Claude and OpenAI plugin directories. References unchanged (vue-ecosphere 1.2.2, react-ecosphere 1.2.2).

Skill changes:

- The `ecosphere` and `ecosphere-migrate` skills now ask the user before forking a library or opening a public pull request or issue, and keep the user's private code, names and data out of anything posted.
- The plugin folder has its own README (what the plugin runs, sends and fetches) and LICENSE.
- Added PRIVACY.md and TERMS.md, linked from the OpenAI listing with a support URL.
- `npm run verify` checks the directory requirements: plugin README and LICENSE, and the four listing URLs.

## 1.3.4

References regenerated from [vue-ecosphere 1.2.2](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.2.2) and [react-ecosphere 1.2.2](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.2.2) (was 1.2.0).

react-ecosphere changes:

Pinned to vue-ecosphere 1.2.2.

#### Added

- `EcoDialog`: `alert` (default `false`) renders `role="alertdialog"`, for a dialog that interrupts to
  ask for a decision.

#### Fixed

- `EcoTabs` (and the notification tabs): a row of tabs wider than its container scrolls sideways
  inside it instead of widening the page (stylesheet from vue-ecosphere 1.2.2).
- `EcoDialog`: the subtitle describes the dialog (`aria-describedby`), so it is read with the title.
- `useConfirm()` / `EcoConfirmHost`: a confirmation is an `alertdialog` described by its `text`.
- `EcoCheckbox` and `EcoSwitch`: a label with no hint is wrapped in a `<span>`, so inline links in it
  stay in one line of text instead of each becoming a row.

## 1.3.3

References regenerated from [vue-ecosphere 1.2.2](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.2.2) (was 1.2.1) and [react-ecosphere 1.2.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.2.0).

vue-ecosphere changes:

#### Added

- `EcoDialog`: `alert` (default `false`) renders `role="alertdialog"`, for a dialog that interrupts to
  ask for a decision.

#### Fixed

- `EcoTabs` (and the notification tabs): a row of tabs wider than its container now scrolls
  sideways inside it. Before, it ran past the card or screen edge, and on a phone the whole page
  became wider than the screen. The baseline is now an inset shadow instead of a border, so the
  active tab's 2px underline still shows in full inside the scrolling row. Tab labels no longer wrap.
  The focus ring sits inside the tab, so the row does not clip it (header tabs clipped it before).
- `EcoDialog`: the subtitle now describes the dialog (`aria-describedby`), so screen readers read it
  with the title when the dialog opens. Before, focus went straight to a button and what a destructive
  dialog would lose was read only if someone went looking for it.
- `useConfirm()` / `EcoConfirmHost`: a confirmation is an `alertdialog` described by its `text`, so
  "Delete this report?" is announced together with "This cannot be undone." Before, it was a plain
  dialog and the consequence went unread.
- `EcoCheckbox` and `EcoSwitch`: a label passed in the default slot without a hint is wrapped in a
  `<span>`, as it already was with a hint. The body is a flex column (label over hint), so before,
  every inline child became a line of its own: "I agree to the" / "Terms" / "and" / "Privacy Policy".

## 1.3.2

References regenerated from [vue-ecosphere 1.2.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.2.1) and [react-ecosphere 1.2.1](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.2.1) (was 1.2.0).

react-ecosphere changes:

Pinned to vue-ecosphere 1.2.1; the same bug fixes, with parity kept.

#### Added

- `EcoTreeView`: `renderMore(node)` replaces the "show more" button of every branch that has `more`
  (vue-ecosphere's `#more` slot), e.g. with a link to the next page.

#### Fixed

- Charts: the width observer follows the figure, so a chart that starts empty sizes itself once data
  arrives. Area, bar, diverging, line and step-line charts are one tab stop (roving tabindex): arrow
  keys, Home and End move between periods.
- `EcoLineChart`: a line's `<title>` names the period of its own last point, and the hover dot no
  longer doubles the end dot. Chart legends are keyed by position, so repeated names don't collide.
- `EcoRowGroup`: rows without `saved` show `aria-pressed="false"`.
- `EcoTreeView` (selectable): Enter and Space on a Retry or Show-more button stay with the button.
- `EcoTable`: the server render no longer writes an `indeterminate` attribute on select-all.
- `EcoFindings`: a passed `aria-labelledby` names the list instead of the default "Findings".
- `EcoLeaderRow`: `onClick` reaches the plain row too, not only the selectable button.
- `EcoListRow`: with a node `title`, the star and actions buttons are named by the title element.
- `EcoTimeline`: the group variant has a wrapper `div`, so `className` and other attributes land.
- `EcoNotifications`: closing returns focus to a `renderTrigger` button; the unread dot is
  `role="img"` so its "Unread" name is read.
- `EcoMenu`: no `aria-labelledby` pointing at a trigger that isn't rendered.
- `EcoSelectButton`: without a label, the menu is named by `aria-label` or by its trigger.
- `EcoSearchField`: the filter button's tooltip is `filterLabel`.
- `EcoTimePicker`: sections are labelled groups, unchosen options report `aria-selected="false"`, and
  the list has one tab stop.
- `EcoDatePicker`: a controlled `open` that starts or turns true sets the panel up on the chosen
  month and focuses the day, like the field's own button.
- `EcoFilterChips`: Clear filters calls `onFilterChange` for each filter it clears.
- `EcoTabs`: only the current tab carries `aria-controls`.
- `EcoAppShell`: a drawer that mounts open moves focus into it and closes on Escape.

## 1.3.1

References regenerated from [vue-ecosphere 1.2.1](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.2.1) (was 1.2.0) and [react-ecosphere 1.2.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.2.0).

vue-ecosphere changes:

Bug fixes, each mirrored in react-ecosphere 1.2.1.

#### Fixed

- Charts: the width observer re-attaches when the figure first renders after an empty state, so a chart
  that starts empty sizes itself once data arrives.
- Area, bar, diverging, line and step-line charts: one tab stop per chart (roving tabindex). Arrow keys,
  Home and End move between periods; Escape closes the tooltip.
- `EcoLineChart`: a line's `<title>` names the period of its own last point, and the hover dot no
  longer doubles the end dot when the active period is that point.
- Chart legends are keyed by position, so two series with the same name no longer collide.
- `EcoRowGroup`: rows without `saved` pass `false`, not `undefined`, to the star toggle.
- `EcoTreeView`: keyboard handling ignores keys from controls inside a row's `#more` content, and the
  `#more` slot now reaches nested nodes.
- `EcoTable`: the select-all box sets its `indeterminate` property instead of a non-standard attribute
  (which SSR wrote into the markup).
- `EcoFindings`: `aria-labelledby` from the caller is no longer overridden by the default "Findings"
  label.
- `EcoLeaderRow`: `click` is no longer a declared emit, so the caller's listener falls through to the
  row as a native listener.
- `EcoListRow`: with a `#title` slot, the star and actions buttons are named after the row's title.
- `EcoTimeline`: attributes land on the trail `ol` (after its `aria-label`, so a passed label wins) or
  on a wrapper `div` around the groups; before, the group variant dropped them.
- `EcoNotifications`: with `v-model:open`, opening moves focus into the panel (it read the stale model);
  closing returns focus to a `#trigger` slot's element too; the unread dot is `role="img"`, so its
  "Unread" name is read.
- `EcoMenu`: a `#trigger` slot's menu is labelled by its trigger.
- `EcoSelectButton` and `EcoSelect`: a `#label` slot counts as a label (field wrapper, labelling of the
  list); without any label the menu is named by its trigger.
- `EcoFilterChips`: a range filter accepts numbers and `null`; "Clear filters" emits `change` for each
  filter it clears.
- `EcoTabs`: only the current tab carries `aria-controls`, since only its panel is rendered.
- `EcoPagination`: the page-size select marks the selected option, so server-rendered markup shows the
  right size.
- `EcoAppShell`: a drawer that starts open behaves as open (focus trap, scroll lock) from mount.
- `EcoDatePicker`: opening through `v-model:open` prepares the month and focuses the day, like the
  trigger does; closing clears the focused day.
- `EcoSearchField`: the filter button's tooltip is its label.
- `EcoTimePicker`: sections are labelled groups, options report `aria-selected="false"` when not
  chosen, and the list has a single tab stop.
- `EcoTextField`: `type="number"` keeps the model a string, as typed (v-model cast it to a number),
  and input during IME composition waits for `compositionend`.

## 1.3.0

References regenerated from [vue-ecosphere 1.2.0](https://github.com/bacon-delight/vue-ecosphere/releases/tag/v1.2.0) (was 1.1.0) and [react-ecosphere 1.2.0](https://github.com/bacon-delight/react-ecosphere/releases/tag/v1.2.0) (was 1.1.0).

vue-ecosphere changes:

Fixes and additions found while moving the Logiforma apps onto Ecosphere.

#### Added

- `EcoButton` and `EcoLink`: `to`, a vue-router destination. With vue-router installed it renders an
  anchor through RouterLink (resolved `href`, client-side navigation, server-rendered href); a string
  falls back to a plain link when the router is absent. A disabled or loading button still renders a
  `<button>`. The link to the current route carries `aria-current="page"`, and a tertiary button for it
  shows it (`--surface-sunken`), so a row of tertiary buttons works as a topbar.
- `EcoTabs`: a tab item takes `to`. With vue-router installed the tab renders through RouterLink
  (resolved `href`, client-side navigation, modifier-clicks left to the browser, server-rendered href)
  and is current while its route is active, including a nested view below it; an empty-path "overview"
  tab is not current while a sibling's route is. A string `to` falls back to a plain link.
- `EcoProgressSteps` (horizontal): a step takes `to`, rendered through RouterLink when the app has
  vue-router (a string falls back to a plain link). `reachable` marks an upcoming step the form lets
  people skip ahead to: with `href` or `to` it links too, keeping its number. Complete steps link as
  before; the current step never does.
- `EcoDialog`: `closable` (default `true`). Set it to `false` for a dialog that must be answered, such
  as a consent gate: the × is not rendered, and Escape and the scrim do nothing, so only the footer's
  own buttons close it.
- `EcoAppShell`: `contentTag` (`"main"` by default, see Fixed). An app whose slot already renders its
  own `<main>` sets `content-tag="div"` to keep a single main landmark.
- `EcoToast`: `live` (default `true`, so a standalone toast is still a status); `EcoToaster` sets it to
  `false` (see Fixed).

#### Fixed

- `EcoAppShell`: the work area is now a `<main>` landmark (it was a `<div>`), so screen-reader users
  can jump straight to the content.
- `EcoToaster`: toasts from `useToast()` are now read out reliably. The always-present `.toasts` list
  is the `aria-live="polite"` region. Before, each toast was a `role="status"` region inserted together
  with its text, which screen readers often skip.
- Dialogs (and `useConfirm`) now stack above an open `EcoDrawer`. Both sat at z-index 75 with the
  dialog scrim at 70, so a confirm opened from a drawer left the drawer bright and clickable behind the
  modal. `.dlgscrim` is now 80 and `.dlg` 85, still under toasts (95).
- `.page` (a free-form screen inside `EcoAppShell`) now carries the right `--page-x` gutter, like
  `.work__top` and `.listpane`, so a page's content no longer runs to the right edge of the window.
  The AppShell docs now say which containers bring the gutter.
- `EcoMeter` is a `role="meter"` with `aria-valuenow` (rounded), `aria-valuemin="0"`,
  `aria-valuemax="100"` and `aria-valuetext` on the bar or ring itself. A ring is named by its
  `label`; an `aria-label` or `aria-labelledby` passed by the app names a bar (or an unlabelled ring).
  Before, assistive tech got a bare `span`/`div` with no value.
- `EcoNumberField`:
  - a typed figure outside `min`/`max` is pulled back to the nearest bound when the field loses
    focus. Before, a typed `400` in a field with `:max="40"` reached the model unchanged.
  - text that stops being a number no longer keeps the last good figure: `12a` now emits `null` and
    sets `aria-invalid="true"` (a lone `-` or `.` while typing empties the model without flagging it).
  - a fractional `step` (0.5, 0.1) sets `inputmode="decimal"`, so phone keypads offer the decimal
    point, and an `inputmode` passed by the app now wins instead of being overwritten.
- `EcoTextField`, `EcoEmailField`, `EcoNumberField`, `EcoTextarea` and `EcoSwitch` keep an
  `aria-describedby` passed by the app: it is merged after the field's own hint or error id instead of
  being replaced (or dropped when the field had neither).
- `EcoSearchField` passes extra attributes (`id`, `role`, `aria-*`, listeners) to its `<input>`
  instead of the wrapper; `class` and `style` stay on the wrapper, so the field can be the input of a
  combobox. A `keydown` handler passed by the app runs first, and calling `preventDefault()` in it
  stops the field's own Enter (`search`) and Escape (clear).
- `EcoPhoneField` without `codes` shows the dial code as plain text (`phonefield__cc--fixed`) instead
  of a focusable menu button that opened nothing, and the number input is described by it.
- `EcoTimeline` (trail): a stage status shows its badge dot by default, as its `EcoDataBadge` type
  documents and every other data component does. `dot: false` still hides it.

react-ecosphere changes:

Matches vue-ecosphere 1.2.0: the stylesheet is copied from it, and the components carry its
additions and fixes.

#### Added

- `EcoButton`, `EcoLink`, `EcoTabs` items and `EcoProgressSteps` steps take `to`. Pass your router's
  link component as `as` (react-router's `Link`), as on `EcoNavItem`: the link renders through it.
  Without `as`, a string `to` becomes the `href`. A disabled or loading button still renders a
  `<button>`. The router decides the current page: pass `aria-current="page"` to a button, and the
  current route's key as `EcoTabs`' `value` (routed tabs have no first-tab fallback).
- `EcoProgressSteps` (horizontal): `reachable` marks an upcoming step people may skip ahead to; with
  `href` or `to` it links too, keeping its number.
- `EcoDialog`: `closable` (default `true`). `false` drops the × and makes Escape and the scrim do
  nothing, for a dialog that must be answered.
- `EcoAppShell`: `contentTag` (`"main"` by default; `"div"` when the children render their own
  `<main>`).
- `EcoToast`: `live` (default `true`); `EcoToaster` sets it to `false`.

#### Fixed

- `EcoAppShell`: the work area is a `<main>` landmark.
- `EcoToaster`: the always-present `.toasts` list is the `aria-live="polite"` region, so toasts are
  read out reliably; the toasts inside it are no longer `role="status"` regions of their own.
- Dialogs stack above an open drawer, and `.page` carries the right gutter (stylesheet).
- `EcoMeter` is a `role="meter"` with its value on the bar or ring, named by the ring's `label` or an
  `aria-label` / `aria-labelledby` you pass.
- `EcoNumberField`: a typed figure outside `min` / `max` is pulled back to the nearest bound on blur;
  text that is not a number reports `null` and sets `aria-invalid`; a fractional `step` uses
  `inputMode="decimal"`, and an `inputMode` you pass wins.
- `EcoTextField`, `EcoEmailField`, `EcoNumberField`, `EcoTextarea` and `EcoSwitch` merge an
  `aria-describedby` you pass after their own hint or error id.
- `EcoSearchField`: attributes other than `className` and `style` (`id`, `role`, `aria-*`, handlers)
  go to the `<input>`, so it can be a combobox's input; an `onKeyDown` that calls
  `preventDefault()` keeps Enter and Escape for itself. Its props type now extends the input's
  attributes.
- `EcoPhoneField` without `codes` shows the dial code as text (`phonefield__cc--fixed`) that
  describes the number, instead of a button that opened nothing.
- `EcoTimeline` (trail): a stage status shows its badge dot unless `dot` is `false`.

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
