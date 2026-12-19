# Tokens

Every design token in vue-ecosphere 1.11.0, from the package's own `tokens.json` (importable as `vue-ecosphere/tokens.json`). Load `vue-ecosphere/styles.css` once and every token is a CSS custom property: `color: var(--text-primary)`, `gap: var(--gap-inline)`, `border-radius: var(--r-md)`.

Never write a raw hex, px size, shadow or font-family where a token exists. To theme, override the custom properties after the stylesheet (`:root { --accent: …; }`), in one place.

## Colour (69)

| Token | Value | Usage |
| --- | --- | --- |
| `--app-canvas` | `#f6f7f9` | Page and sidebar ground — a cool blue-gray a step off white (`body`, `.sidebar`, `.rowgroup__head`); also the cut-out ring on `.iconbtn__dot`. |
| `--surface` | `#fbfcfe` | The ground every card, menu, toast, input and table paints — a cool near-white rather than pure #ffffff, so no surface in the system reads warm. |
| `--surface-sunken` | `#f2f5f9` | Recessed well and hover fill, a cool blue-gray: `.listrow:hover`, `.empty__ico`, `.msg__w`, `.badge--neutral`, read-only controls. |
| `--surface-inverse` | `#12202f` | The one near-black for inverted surfaces. No rule uses it yet — reserved for inverted panels. |
| `--border` | `#e4e8ee` | Hairline rules and separators: `.menu`, the `.tabs` underline, `.menu__sep`, disabled edges. 1.2:1 on `surface` — a hairline, never a control boundary. |
| `--border-strong` | `#d3d9e2` | Resting 1px edge on interactive containers: `.input`, `.search__in`, `.btn--secondary`, `.check`, `.chip`. 1.4:1 on `surface`, under the 3:1 non-text floor — carried from the source. |
| `--border-focus` | `#2c6fc8` | Colour of the 2px `:focus-visible` outline (4.7:1 on `surface`); its only use. |
| `--text-primary` | `#12202f` | Default ink on `surface` and `app-canvas` (17.9:1): body copy, `.listrow__t`, `.tab.is-active`, tooltips. |
| `--text-secondary` | `#5a6069` | Second-rank text on `surface` and `surface-sunken` (6.7:1): `.subhead`, `.menu__opt`, `.btn--tertiary`, `.notice__b`. |
| `--text-muted` | `#676a6d` | Meta text and resting icons: `.eyebrow`, `.iconbtn`, `.tab`, `.listrow__meta`, placeholders. 5.3:1 on `surface`, 5.1:1 on `app-canvas`, 5.0:1 on `surface-sunken` and at least 4.7:1 on the tints, so it passes WCAG AA (4.5:1) on every ground it sits on. |
| `--text-disabled` | `#a2a5a8` | Disabled ink on `surface` and `surface-sunken` (`.btn:disabled`, `.pg:disabled`) and inactive tab dots. 2.1:1 — disabled text, which WCAG exempts. |
| `--accent` | `#1d57a6` | The primary blue as a fill and a line: `.btn--primary` (white ink, 7.2:1), selected days, send buttons, borders of selected states. For accent-coloured text use `text-accent`, which is lighter in the dark theme. |
| `--accent-hover` | `#16468a` | Hover fill of `.btn--primary`, `.split-btn__c`, `.chatbox__send`. Darker than `accent` in both themes, so white ink keeps 4.5:1 or more on hover. Hover ink of a link is `text-accent-hover`. |
| `--accent-press` | `#193967` | Pressed (`:active`) background of `.btn--primary`; its only use. |
| `--accent-quiet` | `#2c6fc8` | Focus border on `.input` and `.finder`, and quiet accent glyph ink on `surface` (5.8:1). |
| `--accent-tint` | `#edf2f9` | Pale accent fill for quiet, non-selected states: `.avatar`, `.badge--accent`, `.tag`, `.cite`, `::selection`, own-message bubbles and the hover fill on an empty `.tpick` or `.slot`. Selection uses `brand-violet-tint`. |
| `--accent-tint-hi` | `#dfe8f5` | Hover fill for controls that already sit on a tint: `.chip__x`, `.ask__go`, `.aibtn`. |
| `--brand-violet` | `#2c6fc8` | The `.sidebar__glyph` monogram on the `app-canvas` sidebar; also the value behind `border-focus`. |
| `--success` | `#2f6b52` | Green status ink on `success-tint` (5.5:1) and on `surface`: `.badge--success`, `.stat__delta`, `.toast--success`. |
| `--success-tint` | `#e9f1ec` | Fill behind `.badge--success`. |
| `--warning` | `#a8451b` | Status ink for something that needs attention, on `warning-tint` (5.3:1) and on `surface` (6.0:1): `.badge--warning`, `.notice__i`, the `.notice` bar, `.toast--warning`. Rust, not amber — the palette carries no yellow. |
| `--warning-tint` | `#edf1f7` | Cool fill behind `.badge--warning` and the `.notice` limit block. Red stays reserved for real faults. |
| `--danger` | `#9b2c4e` | Destructive red as a fill and a line: `.btn--danger` and `.badge--notification` (white ink, 7.1:1 light, 4.6:1 dark), invalid borders, status bars. For danger-coloured text use `text-danger`, which is lighter in the dark theme. |
| `--danger-tint` | `#fbebf0` | Fill behind `.badge--danger` and `.menu__opt--danger:hover`. |
| `--info` | `#1d57a6` | Informational status — the accent value, because there is no blue in this palette. Used by `.toast--info`. |
| `--info-tint` | `#e8f0fc` | Informational tint beside the other status tints. No rule uses it yet. |
| `--p0` | `#e8f0fc` | Lightest of the six-step chart ramp; bound inline on `.segbar` segments and `.legend__dot`s (see Stat), and the empty step (zero) of a heatmap cell, `.heatmap__cell`. |
| `--p1` | `#bad4fd` | Chart ramp step 2 of 6; bind it inline on `.segbar` segments and `.legend__dot`s, as the Stat card does. |
| `--p2` | `#82b4fb` | Chart ramp step 3 of 6; bind it inline on `.segbar` segments and `.legend__dot`s, as the Stat card does. Heatmap step 1, `.heatmap__cell--1`. |
| `--p3` | `#5c97ea` | Chart ramp step 4 of 6; bind it inline on `.segbar` segments and `.legend__dot`s, as the Stat card does. Heatmap step 2, `.heatmap__cell--2`. |
| `--p4` | `#2c6fc8` | Chart ramp step 5 of 6; bind it inline on `.segbar` segments and `.legend__dot`s, as the Stat card does. Heatmap step 3, `.heatmap__cell--3`. |
| `--p5` | `#1d57a6` | Darkest chart-ramp step (11.5:1 on `surface`): strokes `.plot .line`, fills `.plot .dot`, leads the `.segbar`, and is the top heatmap step, `.heatmap__cell--4`. |
| `--cat-1` | `#1d57a6` | Series slot 1 — violet. Assign the slots in order and never cycle them: colour follows the entity, not its rank. The six are the score-scale hues resequenced so neighbouring slots stay apart under deuteranopia and protanopia (worst adjacent pair ΔE 8.2, OKLab ×100, validated); they mean series identity here, not score. |
| `--cat-2` | `#4a86dc` | Series slot 2 — teal. |
| `--cat-3` | `#193967` | Series slot 3 — rose. |
| `--cat-4` | `#82b4fb` | Series slot 4 — blue. |
| `--cat-5` | `#a2a5a8` | Series slot 5 — rust. |
| `--cat-6` | `#727578` | Series slot 6 — green. |
| `--brand-violet-tint` | `#e8f0fc` | The system's selection fill: a selected table row (`.table tbody tr.is-sel`), the `.dtable__top` toolbar in its selected state, a chosen `.pill`, and the ring on `.plan--pick`. Cleaner than `accent-tint`, which is a low-chroma mauve-grey and reads as disabled across a whole row. |
| `--brand-violet-tint-hi` | `#bad4fd` | Deeper violet tint for hover on a violet ground. No rule uses it yet. |
| `--sc-1` | `#1d57a6` | Score step 1 (best) ink on `sc-1-t` inside `.sc1` (5.9:1); also fills the `.dot1` legend swatch. |
| `--sc-1-t` | `#e8f0fc` | Tint fill behind the `.sc1` score tag. |
| `--sc-1-b` | `#bad4fd` | Border of the `.sc1` score tag. |
| `--sc-2` | `#193967` | Score step 2 ink on `sc-2-t` inside `.sc2` (5.5:1); also fills the `.dot2` legend swatch. |
| `--sc-2-t` | `#e3e9f2` | Tint fill behind the `.sc2` score tag. |
| `--sc-2-b` | `#b9c6d9` | Border of the `.sc2` score tag. |
| `--sc-3` | `#2765b8` | Score step 3 ink on `sc-3-t` inside `.sc3`; also fills the `.dot3` legend swatch. 5.2:1 on its tint. |
| `--sc-3-t` | `#edf4fd` | Tint fill behind the `.sc3` score tag. |
| `--sc-3-b` | `#c9ddf8` | Border of the `.sc3` score tag. |
| `--sc-4` | `#4b6584` | Score step 4 ink on `sc-4-t` inside `.sc4`; also fills the `.dot4` legend swatch. 5.2:1 on its tint. |
| `--sc-4-t` | `#eaeff5` | Tint fill behind the `.sc4` score tag. |
| `--sc-4-b` | `#c5d0dd` | Border of the `.sc4` score tag. |
| `--sc-5` | `#5a6069` | Score step 5 ink on `sc-5-t` (5.1:1); also fills the `.dot5` legend swatch. Orange, the step between green and red. |
| `--sc-5-t` | `#eef0f2` | Tint fill behind the `.sc5` score tag. |
| `--sc-5-b` | `#d3d6da` | Border of the `.sc5` score tag. |
| `--sc-6` | `#3d4a5c` | Score step 6 (worst) ink on `sc-6-t` inside `.sc6`; also fills the `.dot6` legend swatch. 7.7:1 on its tint. |
| `--sc-6-t` | `#ebedf0` | Tint fill behind the `.sc6` score tag. |
| `--sc-6-b` | `#c3c8d0` | Border of the `.sc6` score tag. |
| `--text-on-accent` | `#ffffff` | White ink for text on an accent fill (11.5:1 on `accent`). `.btn--primary` still hardcodes `#fff`; use this token in new work. |
| `--text-accent` | `#1d57a6` | Accent-coloured text and icons on `surface`, `surface-sunken` and the tints: `.link`, `.badge--accent`, `.avatar`, `.tag`, selected labels. Same value as `accent` in the light theme (6.9:1 on `surface`); lighter in the dark one (8.1:1), where `accent` is a fill. |
| `--text-accent-hover` | `#16468a` | Hover ink of accent-coloured text: `.link:hover`, `a.barlist__n:hover`. Darker than `text-accent` in the light theme and lighter in the dark one, so hover gains contrast in both. |
| `--text-danger` | `#9b2c4e` | Danger-coloured text and icons on `surface`, `surface-sunken` and `danger-tint`: `.field__err`, `.badge--danger`, `.menu__opt--danger`, `.req`. Same value as `danger` in the light theme (7.1:1 on `surface`); lighter in the dark one (6.3:1), where `danger` is a fill. |
| `--veil` | `rgba(246,247,249,.88)` | `app-canvas` at 88% — the frosted ground of the sticky `.mast`, which blurs the page scrolling under it. A literal rgba because a colour cannot be made translucent by reference; it tracks `app-canvas` by hand. |
| `--scrim` | `rgba(14,37,71,.5)` | The dim behind a modal: `.dlgscrim` and `.dscrim`. Darker and more saturated than `surface-inverse` so the dialog reads as lit from in front. |
| `--ink-plate` | `rgba(18,32,47,.78)` | `text-primary` at 78% — the caption plate laid over imagery, as in `.scan__cap`. White ink on it clears 4.5:1 against any image beneath. |
| `--tint-today` | `rgba(44,111,200,.05)` | `accent-quiet` at 5% — the wash marking today's column in `.tt`. Faint enough that an event sitting on it is unchanged. |
| `--border-hover` | `#c4cbd6` | Hover border of inputs, textareas, OTP digits and the finder: a step darker than border-strong. |
| `--scrollbar` | `#ccd3dd` | Scrollbar thumb in scrolling panes and lists. |
| `--veil-surface` | `rgba(251,252,254,.86)` | Translucent surface behind the sticky masthead. |

## Type

### Families

| Family | CSS variable | Stack |
| --- | --- | --- |
| `display` | `--font-display` | `'Fraunces',Georgia,'Times New Roman',serif` |
| `num` | `--font-num` | `'Google Sans','Helvetica Neue',Arial,sans-serif` |
| `ui` | `--font-ui` | `'Google Sans','Helvetica Neue',Arial,sans-serif` |

Never set `font-family` yourself: these three variables are the whole vocabulary.

### Type styles

Use the class on an element, or the shorthand variable with `font:`.

| Style | Class / variable | Size / line | Weight | Tracking | Family | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `body` | `.body`, `--text-body` | 14px / 1.55 | 400 | — | `ui` | Default body copy — set on `body`; `.body` applies it explicitly. |
| `eyebrow` | `.eyebrow`, `--text-eyebrow` | 10.5px / 1 | 500 | 0.14em | `ui` | Uppercase label above a heading (`.eyebrow`), once per page. |
| `display-1` | `.display-1`, `--text-display-1` | 40px / 1.1 | 400 | -0.016em | `display` | Page and hero headline (`.display-1`), Fraunces through `--font-display`. |
| `display-2` | `.display-2`, `--text-display-2` | 28px / 1.16 | 400 | -0.012em | `display` | Section headline (`.display-2`). |
| `display-3` | `.display-3`, `--text-display-3` | 20px / 1.25 | 400 | -0.008em | `display` | Card and block heading (`.display-3`); pair it with `body`. |
| `subhead` | `.subhead`, `--text-subhead` | 15px / 1.6 | 400 | -0.003em | `ui` | The line under a display heading (`.subhead`). |
| `body-sm` | `.body-sm`, `--text-body-sm` | 13px / 1.6 | 400 | — | `ui` | Dense rows and secondary text (`.body-sm`). |
| `caption` | `.caption`, `--text-caption` | 12px / 1.45 | 400 | — | `ui` | Smallest supporting text (`.caption`). |

### Font files

The stylesheet carries the `@font-face` rules and the package ships the files (Google Sans: `fonts/GoogleSans.woff2`, remixicon: `fonts/remixicon.woff2`; Fraunces is bundled too). Add no font or icon CDN links.

## Spacing (30)

| Token | Value | Usage |
| --- | --- | --- |
| `--ring-w` | `3px` | 3px focus-halo width. Not referenced — the width is baked into the `ring` shadow value. |
| `--ring-clear` | `6px` | 6px of clearance kept around a focus halo. Not referenced by any rule. |
| `--gap-card` | `16px` | 16px between cards in a grid. Not used inside bundle.css — it is for your own layout glue. |
| `--gap-section` | `32px` | 32px between page sections. Not used inside bundle.css — it is for your own layout glue. |
| `--gap-inline` | `8px` | 8px between controls in a row; used by `.filters`. The default gap for your own inline glue. |
| `--sidebar-w` | `248px` | Sidebar width: `.sidebar{width}` and the matching `.main{padding-left}`. |
| `--sidebar-w-min` | `64px` | Collapsed rail width; `body[data-rail]` re-points `--sidebar-w` at it. |
| `--topbar-h` | `64px` | `.topbar` height, and the top offset of `.notif` on narrow screens. |
| `--content-max` | `1400px` | `max-width` of `.work`, the main content column. |
| `--page-x` | `32px` | Horizontal page gutter: `.topbar`, `.work`, `.work__top`, `.listpane`, `.toasts`. |
| `--row-h` | `56px` | Intended list-row height. `.listrow` hardcodes `height:56px` instead — use the token in new rows. |
| `--rail-w` | `346px` | Right-hand rail width. Declared, not referenced by any rule. |
| `--charts-h` | `250px` | Chart block height. Declared, not referenced by any rule. |
| `--recent-h` | `434px` | Recent-list height. Declared, not referenced by any rule. |
| `--gap-control` | `18px` | 18px above a control row (`.filters` margin-top). |
| `--sp-2` | `2px` | 2px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-4` | `4px` | 4px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-6` | `6px` | 6px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-8` | `8px` | 8px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-12` | `12px` | 12px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-16` | `16px` | 16px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-20` | `20px` | 20px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-24` | `24px` | 24px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-32` | `32px` | 32px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-40` | `40px` | 40px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-56` | `56px` | 56px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sp-80` | `80px` | 80px step of the spacing scale. Component rules write literal px, so use the scale in your own layout. |
| `--sidebar-w-collapsed` | `64px` | Duplicate of `sidebar-w-min`; nothing reads it — prefer `sidebar-w-min`. |
| `--cut-r` | `16px` | Cut-corner radius. Declared, not referenced by any rule. |
| `--tip-w` | `352px` | Intended tooltip width; the tooltip caps itself at 240px, so nothing reads this. |

## Radius (6)

| Token | Value | Usage |
| --- | --- | --- |
| `--r-xs` | `6px` | 6px — `.legend__row`, `.skel`. |
| `--r-sm` | `10px` | 10px — `.menu__opt`, `.nav-item`, `.tl__tile`, tooltips, the rail hover label, `.rangebtn`. |
| `--r-md` | `12px` | 12px — `.listrow`, `.notice`, `.input`, `.msg__w`, `.railbtn`, `.toast`, `.nrow`, `.urow`, `.prow`. |
| `--r-lg` | `18px` | 18px — cards and panels: `.card`, `.panel`, `.menu`, `.taskrow`, `.taskrows`. |
| `--r-xl` | `24px` | 24px — large overlays: `.cmodal`, `.dlg`, `.drawer`, `.notif`, `.hero`. |
| `--r-pill` | `999px` | 999px — fully round: `.btn`, `.iconbtn`, `.badge`, `.score`, `.tag`, `.search__in`, `.pg`, `.finder`. |

## Shadow (4)

| Token | Value | Usage |
| --- | --- | --- |
| `--el-rest` | `0 1px 2px rgba(18,32,47,.04), 0 8px 24px -16px rgba(18,32,47,.14)` | The resting card shadow — `.card` only. Resting cards carry this and never lift on hover. |
| `--el-popover` | `0 12px 34px rgba(18,32,47,.10), 0 1px 2px rgba(18,32,47,.05)` | Floating layer: `.menu`, tooltips, `.toast`, `.notif`, the rail label, the mobile `.sidebar`. |
| `--el-modal` | `0 34px 90px -30px rgba(12,22,34,.34), 0 2px 6px rgba(18,32,47,.06)` | Deep modal shadow: `.cmodal`, `.dlg`, `.drawer`. |
| `--el-drag` | `0 20px 48px rgba(18,32,47,.14)` | Shadow for a dragged element. Declared, not referenced by any rule. |

## Motion (5)

| Token | Value | Usage |
| --- | --- | --- |
| `--dur-hover` | `180ms` | 180ms — the default hover and colour transition, and the most-used motion token. |
| `--dur-state` | `340ms` | 340ms — larger state changes: the split pane opening, modal, scrim, toast, drawer. |
| `--dur-enter` | `620ms` | 620ms for content entering. Declared, not referenced by any rule. |
| `--ease-ui` | `cubic-bezier(.22,.61,.36,1)` | The default UI curve, paired with the duration tokens in every transition. |
| `--ease-out` | `cubic-bezier(.22,.61,.2,1)` | Curve for surfaces that enter or slide: `.detail__in`, `.profpane__in`, `.sidebar`, `.drawer`. |

## Other (3)

| Token | Value | Usage |
| --- | --- | --- |
| `--ring` | `0 0 0 3px rgba(44,111,200,.16)` | The violet focus halo on text controls: `.input:focus`, `.search__in:focus`, `.finder:focus-within`. |
| `--ring-danger` | `0 0 0 3px rgba(155,44,78,.14)` | Red counterpart of `ring` for an invalid field. Declared, not referenced by any rule. |
| `--scrim-blur` | `6px` | Blur behind the scrim of dialogs, drawers and the compose modal (backdrop-filter). 0px turns the frosted glass off. |
