---
name: ecosphere
description: "Use when doing any UI or UX work, in any project and with any UI library, whether or not Ecosphere is named or installed: UI ideas and inspiration, UX design and review, wireframes, mockups and prototypes, new screens and components, features added to existing UI, forms, tables, dashboards, charts, navigation and overlays, restyling, and checks of clarity, accessibility (keyboard, contrast) or responsive layout. Its design principles and rules hold for every interface, including one built on another UI kit; its components (vue-ecosphere, react-ecosphere) are for projects that use Ecosphere or have no UI yet."
---

# Ecosphere

Calm interfaces for data-heavy work, usable by everyone, on any screen.

> **Clear in five seconds. Nothing unearned. Keyboard and contrast are mandates. Responsive without being asked. Built from the system.**

Ecosphere is a design system: principles and rules for any interface, and `Eco*` components, tokens and one stylesheet (blue on cool slate, light and dark) to build them with. Apply this skill to every UI and UX task, with or without code, whatever the project is built on: an idea, a UX flow, a prototype, a review, a new screen, a feature, a migrated component.

## Which system

The principles and rules apply to every interface. What you build it from depends on the project:

| The project | Build with |
| --- | --- |
| Depends on `vue-ecosphere` or `react-ecosphere`, or the user names Ecosphere | Ecosphere |
| Has no UI yet: a new project, a prototype, a design with no codebase to check | Ecosphere, and say so in one line |
| Already has UI built on another kit, or on its own components and styles | That system |

On another system, keep it: do not add Ecosphere to it or restyle it to look like Ecosphere. Moving a project over is the `ecosphere-migrate` skill, and only when the user asks. Every principle still holds. Where a rule names an Ecosphere component, token, type style, colour or icon set, use that system's own; where it has none, its theme decides.

Below, "the system" is the one this table picked.

## How to work

Take every screen through these steps, in order, before any code. Steps 1 to 5 are the design: write them down in a few lines at the top of your reply or your design document. For a change to an existing screen, do the same for the part you change.

1. **Purpose.** One sentence: who uses this screen, to do what. Name its one primary action.
2. **Content.** List what the screen must show for that purpose. Ask of each item what breaks without it, and cut what has no answer.
3. **Parts.** Map each item to the system's components, smallest first. Look them up (see Look it up); don't work from memory.
4. **Layout.** Arrange it for 1280px. Then say what changes at 375px: what stacks, what scrolls inside its own container, what moves into a drawer.
5. **States and keys.** Give every region that loads data its loading, error and empty state. Then walk it with the keyboard: what Tab reaches, in what order, and what Enter, Escape and the arrow keys do.
6. **Build**, when code is wanted: see Building.
7. **Check** against Before you ship, and fix what fails before you call it done.

Asked for ideas or options? Offer two or three that differ in structure, not in decoration. Reviewing an existing screen? Run Before you ship against it, and report each failure with its rule number and the fix.

## Principles and rules

A principle is what Ecosphere believes; its rules are how that shows on screen. "The system" is Ecosphere, or the UI kit a project is already built on. Follow the rule. Where no rule fits, decide by its principle. Where two rules pull apart, the lower-numbered principle wins, except that **P7 and P8 are mandates**: a screen that fails either is unfinished, whatever else it gets right. In a review, cite rule numbers.

**P1 · Understood in five seconds.** A newcomer knows what the page is for and what to do first within five seconds. If you would need longer, the design is wrong.

- 1.1 Take the five-second test as a newcomer: say the page's purpose and its first action. If you can't, redesign before adding anything.
- 1.2 The page title names the subject or task in plain words, never "Dashboard", "Overview" or "Home".
- 1.3 The primary action is visible without scrolling at 1280px and at 375px.
- 1.4 Related things sit together under a label, and reading order follows the task.
- 1.5 The screen states its own state: counts, active filters, selection, last updated.
- 1.6 No unexplained jargon. An icon stands alone only when it is universal (search, close, add, menu).

**P2 · Every element earns its place.** Ask of each component, sentence and label: what breaks without it? If nothing does, remove it.

- 2.1 No text that repeats what the interface already shows.
- 2.2 Each action appears once per region. Secondary options go behind a menu, a disclosure or a drawer.
- 2.3 No filler: no figure, chart or section added to make a screen look complete, and no invented data posing as real.
- 2.4 Slate canvas, content on surface cards. A resting card does not lift on hover.
- 2.5 At most one gradient wash per screen (the hero), never behind data.
- 2.6 Hairlines, not stripes. No emoji. No ornament that carries no information.

**P3 · Colour means something, or it isn't there.**

- 3.1 Blue is for accent, selection and charts. Green, orange and red are status only.
- 3.2 Status colour reaches the screen only through badges, scores, toasts and notices. A stat's change figure is the one exception.
- 3.3 One selection fill. Unselected options take the quiet tint.
- 3.4 Colour a chart by the job colour does: categorical blues in fixed order when the series are the subject, the light-to-dark ramp for magnitude, one colour plus grey when one series is the story.
- 3.5 A value is never written in its series colour.

**P4 · One clear path through every region.**

- 4.1 One primary button per region. A danger button is that primary.
- 4.2 One accented word per heading, at most.
- 4.3 Headings pair as `display-2` + `subhead` by default, `display-3` + `body` inside a section, and eyebrow + display + `subhead` once, at the top of the page.
- 4.4 `display-1` only on a page with one idea.

**P5 · Numbers hold still.**

- 5.1 Numbers use the UI face with tabular figures (`num`), never the display serif.
- 5.2 Figure columns are right-aligned. Units sit on the baseline.
- 5.3 Never two y-axes on one chart.

**P6 · Say what's true, plainly.**

- 6.1 Sentence case everywhere. The eyebrow is the one uppercase style.
- 6.2 A toast title states a fact ("Invoice sent"). Its detail says what didn't happen and what to do.
- 6.3 A destructive button names the consequence ("Delete request"), never "OK" or "Yes".
- 6.4 A disabled control comes with text that says why.
- 6.5 An empty state says what will fill the space.
- 6.6 One line of field help. An error replaces the hint.
- 6.7 Pagination shows the range and the total ("51–75 of 187").
- 6.8 Every region that loads data has a loading, an error and an empty state, shown one at a time.

**P7 · Accessible and beautiful, both (mandate, WCAG 2.2 AA).** People use what you build with a keyboard alone, with low vision, on any device. Serving them is not optional, and neither is beauty: a screen that passes and looks worse has not met the bar.

- 7.1 Everything interactive is reachable with Tab, in visual order. No positive `tabindex`. No click handler on an element that cannot take focus.
- 7.2 A composite widget (tabs, menu, listbox, grid, radio group) is one Tab stop, and arrow keys move inside it.
- 7.3 Enter and Space activate. Escape closes any overlay.
- 7.4 A dialog or drawer keeps focus inside while open and returns it to its trigger on close.
- 7.5 A page with navigation has a skip link to its main content.
- 7.6 The system focus ring always shows on keyboard focus. Never remove or restyle it.
- 7.7 Text has at least 4.5:1 contrast against the ground it actually sits on (3:1 from 24px, or 18.66px bold), in both themes.
- 7.8 Control boundaries, meaningful icons, focus rings and chart marks have at least 3:1.
- 7.9 Colour is never the only signal: pair it with text, an icon or a shape.
- 7.10 Icon-only controls have a label, decorative icons are hidden from assistive technology, and charts have a title and a text alternative.
- 7.11 Motion respects `prefers-reduced-motion`.
- 7.12 Meet contrast by choosing a token pairing that passes, not by adding borders, outlines or heavier weights.

**P8 · Responsive by default (mandate).** Every screen works from 320px up without anyone asking. Design at 1280px, then check 1024, 768, 375 and 320.

- 8.1 No horizontal page scroll at 320px. Only content that is two-dimensional by nature (a wide table, a timetable, a chart) scrolls, inside its own container.
- 8.2 Lay out with flex or grid, wrapping and token gaps. No fixed widths. Columns collapse to one.
- 8.3 Below 1024px the app shell's sidebar is an off-canvas drawer, and the topbar keeps the page title and the primary action.
- 8.4 Every target is at least 24×24px, with only the exceptions WCAG 2.5.8 allows. On touch screens, a control you build yourself also gets a hit area at least 44px high. A system component keeps the size the system gave it, touch hit area included: never resize one, and report its size as a defect only when it fails 2.5.8.
- 8.5 Text reflows at 200% zoom with nothing clipped or overlapping.
- 8.6 Never wait to be asked, and never ship "desktop now, mobile later".

**P9 · Built from the system, atom up.** Larger parts are made of the system's smaller parts (atomic design).

- 9.1 Build a composite from the system's components. Never redraw a part the system has.
- 9.2 Use a system component wherever one exists. No second UI kit, and no hand-rolled button, input, modal, table, tabs or toast.
- 9.3 Icons are RemixIcon only: `-line` by default, `-fill` for a pressed or selected state.
- 9.4 In code, use tokens, never raw values: no hex, rgb, font-family or shadow (raw colours also break the dark theme), and no invented class names for library parts.
- 9.5 In code, read a component's API before you write it. Never guess a component, prop, slot, event, token or icon name.

## Look it up

Component names, props, slots, events, tokens and icon names come from the source, never from memory. When the Ecosphere MCP server is connected (its tools are named in the table), use it: it is always current. Otherwise open the files bundled with this skill.

| You need | MCP tool | Bundled file |
| --- | --- | --- |
| The part that fits a need | `search_components`, `list_components` | [guides/which-component.md](guides/which-component.md), [references/components.md](references/components.md) |
| A component's props, events and slots | `get_component` | `references/components/<name>.md` |
| Tokens: colour, type, space, radius, shadow, motion | `get_tokens` | [references/tokens.md](references/tokens.md) |
| Copy, colour, layout and states in depth | `get_design_rules` | [references/design-guide.md](references/design-guide.md) |
| A worked example: shell, form, table, dialog, toast, states, chart | `get_design_rules`, topic `recipes` | [guides/recipes.md](guides/recipes.md) |
| Types, `useToast`, `useConfirm` | `get_types`, `get_component` | [references/types.md](references/types.md), [references/composables.md](references/composables.md) |
| Install, theming, plain HTML, Vue to React | `get_setup` | [guides/setup.md](guides/setup.md) |
| Moving from Ant Design, MUI or another kit | `get_migration_mapping` | the `ecosphere-migrate` skill |

Each component's page on https://ecosphere.dev has live examples and the markup. The Ecosphere plugin connects the MCP server for you (it is declared in the plugin); without it, the bundled files have the same content. On another system, look its parts up the same way: its documentation, its types, its source.

<!-- library:start -->
References generated from **vue-ecosphere 1.12.3** (99 components, tag [v1.12.3](https://github.com/bacon-delight/vue-ecosphere/tree/v1.12.3)) and **react-ecosphere 1.12.3** (tag [v1.12.3](https://github.com/bacon-delight/react-ecosphere/tree/v1.12.3)). Check the app's installed version with `npm ls vue-ecosphere` or `npm ls react-ecosphere`. If it is older, a component or prop listed here may be missing: confirm in the package's `dist/index.d.ts` before using it.
<!-- library:end -->

## Building

For design-only work, stop after step 5 and describe the screen in the system's component names and tokens. When code is wanted:

1. **Find the framework** in `package.json`: `vue-ecosphere` or `vue` means Vue, `react-ecosphere` or `react` means React. Use that one package, never both. With no framework yet, recommend Vue with `vue-ecosphere` for its simpler setup, and build in Vue unless the user chooses React.
2. **Set up** Ecosphere from the setup guide: one stylesheet import, the toaster mounted once, no font or icon CDN links. A project on another system is already set up: use what is there.
3. **Read each component's API** for your framework before you write it (9.5). Start from a recipe where one fits.
4. **Style with tokens** (9.4). Your own CSS is layout glue only: flex or grid with token gaps.
5. **Run it** when you can. Tab through the screen, then narrow it to 375px and 320px.

## Gaps and defects

When the system has no part for the job, or one of its components is wrong (a bug, a missing prop, an accessibility or responsive failure), compose the closest thing from its parts and tokens, never from another UI kit, and leave a comment that says why. Then tell the user what you found. When the fault is in Ecosphere, ask them to consider raising an issue at https://github.com/bacon-delight/vue-ecosphere/issues (or https://github.com/bacon-delight/react-ecosphere/issues for a React-only problem) if they would like to help improve the library.

## Before you ship

Check each line against the screen itself, in a browser when you can run one. A design or a build that fails a line is not done: fix it, then report, and say which lines you tested and which you only reasoned through.

- **Five seconds (P1).** A newcomer can say what the page is for and what to do first. The title names the subject, and the primary action is on screen at 1280px and at 375px.
- **Earned (P2).** Every element answers "what breaks without this?". Nothing is repeated, and nothing is filler.
- **Keyboard (P7).** Tab reaches every control in visual order, with a visible focus ring. Overlays close on Escape and hand focus back. Nothing is click-only.
- **Contrast (P7).** Text has 4.5:1 and interface marks 3:1 against the ground they sit on. Nothing is told by colour alone.
- **Responsive (P8).** No horizontal page scroll at 320px, and the layout holds at 1024, 768 and 375.
- **States (P6).** Every region that loads data has its loading, error and empty state.
- **System (P9).** Only the system's parts, tokens and icons, with every prop taken from the API. One primary button per region (4.1), and status colour only through status components (3.2).
