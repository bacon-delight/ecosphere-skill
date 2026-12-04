---
name: ecosphere
description: "Build, extend and review UI with the Ecosphere design system, for Vue (the vue-ecosphere npm package) or React (react-ecosphere). Use for any UI work in a project that depends on vue-ecosphere or react-ecosphere (new screens, forms, tables, dialogs, drawers, navigation, charts, empty and loading states, toasts, theming), for Ecosphere-styled plain HTML/CSS pages, and when choosing which Eco component fits a need. Gives the full component API in both frameworks, examples, design tokens and the rules (Ecosphere components only, tokens instead of raw values, RemixIcon, one primary button per region). Also use when an Ecosphere component has a bug, misbehaves or has an accessibility gap: fix it upstream with a pull request to bacon-delight/vue-ecosphere or bacon-delight/react-ecosphere."
---

# Ecosphere

Ecosphere is a design system shipped on npm for two frameworks: **`vue-ecosphere`** (Vue 3.5+) and **`react-ecosphere`** (React 18.2+ and 19). Both have the same `Eco*` components with the same props, rendering the same BEM class vocabulary on design tokens, plus one stylesheet that also works without a framework, with the fonts (Google Sans, Fraunces) and RemixIcon bundled in. Its look is blue on cool slate: one accent family, quiet surfaces, and figures that never shift. Docs: https://ecosphere.dev (switch Vue / React at the top of any page).

<!-- library:start -->
References generated from **vue-ecosphere 1.5.0** (97 components, tag [v1.5.0](https://github.com/bacon-delight/vue-ecosphere/tree/v1.5.0)) and **react-ecosphere 1.5.0** (tag [v1.5.0](https://github.com/bacon-delight/react-ecosphere/tree/v1.5.0)). Check the app's installed version with `npm ls vue-ecosphere` or `npm ls react-ecosphere`. If it is older, a component or prop listed here may be missing: confirm in the package's `dist/index.d.ts` before using it.
<!-- library:end -->

## Vue or React

Work out the framework before writing anything: look in `package.json` for `react-ecosphere` or `vue-ecosphere`, then for `react` or `vue`. Write for that package only, and never install both in one app. Without either (a plain HTML page), use the stylesheet alone (see Setup).

The references, recipes and examples below are written in Vue first. Each component file adds a **React** table with the exact React props (`import { EcoX } from "react-ecosphere"`), and React samples next to the Vue ones where the docs have them. Where a file has no React table, translate mechanically:

| vue-ecosphere | react-ecosphere |
| --- | --- |
| `v-model="x"` | `value={x} onChange={setX}` (the callback receives the value, not an event) |
| `v-model:open="open"` | `open={open} onOpenChange={setOpen}` |
| leaving a model unbound | `defaultValue` / `defaultOpen` (uncontrolled) |
| `@row-click="fn"` | `onRowClick={fn}`, same arguments |
| `:prop="x"` / `kebab-prop` | `prop={x}` / `camelProp` |
| default slot | `children` |
| `#footer` | `footer={<…/>}` |
| `#actions="{ item }"` | `renderActions={({ item }) => <…/>}` |
| `#cell-name="{ row }"` | `renderCell={{ name: ({ row }) => <…/> }}` |
| `class` / `style` / attributes | `className` / `style` / attributes, on the same root element |
| `useToast()`, `useConfirm()` | the same hooks with the same options |

Components that wrap a native control (buttons, links, text fields) forward `ref` to it in React.

## How to use this skill

1. Open [references/components.md](references/components.md), the index of every export, and pick the component.
2. Open its file under `references/components/`. Each file has the full API (Vue props, events, slots and `v-model`s, then the React props) and a link to its docs page on ecosphere.dev, which has live Vue and React examples and the plain-HTML markup: open that page when you need a worked example. Read the API for your framework before you write a prop: never guess a prop name.
3. For colours, spacing, radius, type and motion, use [references/tokens.md](references/tokens.md). For tone, copy and layout rules, use [references/design-guide.md](references/design-guide.md). For types (`EcoTableColumn`, `EcoOption`…), use [references/types.md](references/types.md). For `useToast`, `useConfirm` and `useEcoId` (Vue composables and React hooks), use [references/composables.md](references/composables.md).

If the project is moving to Ecosphere from another UI kit, use the `ecosphere-migrate` skill.

## Rules

- **Ecosphere is the only component system.** Do not add Ant Design, Element, Vuetify, PrimeVue, Headless UI, Tailwind UI kits or any other library, and do not hand-roll a generic component (button, input, modal, table, tabs, toast) that Ecosphere already has. App-specific composites built from `Eco*` parts are fine.
- **Tokens, never raw values.** Write `var(--accent)`, `var(--gap-inline)`, `var(--r-md)`, `var(--el-rest)`, `var(--text-body)`. No raw hex or rgb, no font-family, no shadows. For spacing, use a token where one exists; a px value is acceptable only for layout glue that no token covers.
- **Type:** use the classes `display-1/2/3`, `subhead`, `body`, `body-sm`, `caption`, `eyebrow`, `num`. Set every number in `num`, never in the display serif.
- **Icons are RemixIcon:** `<EcoIcon name="add-line" />` or `<i class="ri-add-line" aria-hidden="true"></i>`. Component `icon` props take the name without `ri-`. Never inline an SVG for an icon, and never use emoji.
- **One primary button per region.** Everything else is secondary, tertiary or an icon button. A `danger` button is that region's primary.
- **Name the consequence** on destructive buttons ("Delete request", "Revoke access"), never "OK" or "Yes". Pair every disabled control with text that says why.
- **Copy:** sentence case everywhere. Write toast titles as facts ("Invoice sent"). Empty states say what will fill the space.
- **Status colour** reaches the screen only through `EcoBadge`, `EcoScore`, toasts and `EcoNotice`.
- **Accessibility:** icon-only buttons need `label`, decorative icons stay `aria-hidden`, and keep the components' own focus rings (never write an outline).

## Setup

### Vue

```bash
npm install vue-ecosphere
```

Vue 3.5 or later is a peer dependency.

```ts
// main.ts
import { createApp } from "vue";
import Ecosphere from "vue-ecosphere";
import "vue-ecosphere/styles.css";
import App from "./App.vue";

createApp(App).use(Ecosphere).mount("#app");
// Options: app.use(Ecosphere, { components: false }) registers nothing (import per file);
//          app.use(Ecosphere, { prefix: "Ui" }) registers <UiButton>…
```

Import the stylesheet once, before your own CSS. Mount `<EcoToaster />` once near the app root. Add no font or icon CDN links: they ship in the package.

### React

```bash
npm install react-ecosphere
```

React 18.2 or 19 is a peer dependency. Import the stylesheet once and import components where you use them; there is no plugin to register.

```tsx
// main.tsx (Vite) — in Next.js, put the stylesheet import and the hosts in app/layout.tsx
import { createRoot } from "react-dom/client";
import "react-ecosphere/styles.css";
import { EcoConfirmHost, EcoToaster } from "react-ecosphere";
import App from "./App";

createRoot(document.getElementById("root")!).render(
	<>
		<App />
		<EcoToaster />
		<EcoConfirmHost />
	</>,
);
```

Every component renders on the server, and the bundle is marked `"use client"`, so Next.js Server Components can import components directly. Keep event handlers and state in client components, as usual. Add no font or icon CDN links.

### Both

**Theming:** override custom properties after the stylesheet, in one place:

```css
:root {
	--accent: #1d57a6; /* every accent state derives from the accent family tokens */
}
```

Keep the look as shipped unless the product owner asks for a theme. Ecosphere has no dark theme.

**Plain HTML (no framework):** load the stylesheet and write the classes the components render (each component's docs page on ecosphere.dev shows its markup):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vue-ecosphere@1/dist/ecosphere.css">
<button class="btn btn--primary" type="button"><i class="ri-add-line" aria-hidden="true"></i>New request</button>
```

Pin the exact version (`vue-ecosphere@1.0.1`) in production pages.

## Which component for what

| Need | Use |
| --- | --- |
| App frame, sidebar, topbar | `EcoAppShell` + `EcoNavItem` / `EcoNavSection` in `#nav` |
| Screen title and actions | `EcoPageHeader` (`#actions` slot) |
| Column layouts, sections | `EcoPageGrid` (`layout`), `EcoSection`, `EcoCard` |
| Buttons and links | `EcoButton`, `EcoIconButton`, `EcoSplitButton`, `EcoLink` |
| Text inputs | `EcoTextField`, `EcoTextarea`, `EcoNumberField`, `EcoEmailField`, `EcoPhoneField`, `EcoOtpField`, `EcoSearchField` |
| Choices | `EcoSelect` (one of many), `EcoSegmented` (2–5 short options), `EcoChoicePills` (many small values), `EcoCheckbox` / `EcoCheckboxGroup`, `EcoSelectButton`, `EcoCycleSelect` (scope of a whole screen) |
| Dates and times | `EcoDatePicker` (ISO `YYYY-MM-DD` string), `EcoTimePicker` |
| Files | `EcoFileUpload` (`v-model` is `File[]`) |
| Field wrapper for a custom control | `EcoField`; two-up fields `EcoFieldGrid` |
| Tables | `EcoDataTable` (toolbar, sort, selection, states), `EcoTable` (plain), `EcoTreeTable` |
| Paging | `EcoPagination` |
| Lists | `EcoListRow`, `EcoTaskRow`, `EcoRowGroup`, `EcoLeaderRow`, `EcoSourceRow` |
| Record facts | `EcoKeyValue` |
| Status | `EcoBadge`, `EcoScore`, `EcoTag` / `EcoTags`, `EcoAvatar` |
| Figures | `EcoKpi`, `EcoStat`, `EcoMeter` |
| Charts | `EcoBarChart`, `EcoLineChart`, `EcoAreaChart`, `EcoStepLineChart`, `EcoDonutChart`, `EcoPieChart`, `EcoRadarChart`, `EcoBarList`, `EcoDivergingBarChart` |
| Tabs, filters, steps | `EcoTabs`, `EcoFilterChips`, `EcoProgressSteps`, `EcoDisclosure` |
| Overlays | `EcoDialog` (modal), `EcoDrawer` (side panel), `EcoComposeModal`, `EcoMenu` (popover menu), `EcoNotifications` |
| Feedback | `useToast()` + `EcoToaster`, `EcoNotice` (inline), `EcoEmptyState`, `EcoSkeleton` |
| History | `EcoTimeline`, `EcoThread` |
| Scheduling | `EcoTimetable` |

Every name above is in [references/components.md](references/components.md) with its file.

## Recipes

The recipes are in Vue. In React, write the same components and props through the table in "Vue or React"; for example, the form below becomes:

```tsx
<form onSubmit={(e) => { e.preventDefault(); save(); }}>
	<EcoFieldGrid>
		<EcoTextField value={form.name} onChange={(name) => setForm({ ...form, name })} label="Full name" required error={errors.name} />
		<EcoEmailField value={form.email} onChange={(email) => setForm({ ...form, email })} label="Email" required />
	</EcoFieldGrid>
	<EcoButton variant="primary" type="submit" disabled={saving}>Save student</EcoButton>
</form>
```

### Shell and navigation

```vue
<EcoAppShell brand="Campus" brand-suffix="Admin" where="Students" v-model:rail="rail">
	<template #nav>
		<EcoNavSection label="People" />
		<EcoNavItem icon="group-line" label="Students" :to="{ name: 'students' }" />
		<EcoNavItem icon="user-star-line" label="Faculty" :to="{ name: 'faculty' }" :count="3" />
	</template>
	<template #topbar-end>
		<EcoIconButton icon="notification-3-line" label="Notifications" dot />
	</template>
	<EcoPageHeader eyebrow="People" title="Students" description="Everyone enrolled this term.">
		<template #actions><EcoButton variant="primary" icon="add-line">Add student</EcoButton></template>
	</EcoPageHeader>
	<RouterView />
</EcoAppShell>
```

`EcoNavItem` renders through RouterLink when `to` is set and vue-router is installed; the route match sets the active state.

### Forms

Fields carry their own label, hint and error. Never wrap them in another label component.

```vue
<form @submit.prevent="save">
	<EcoFieldGrid>
		<EcoTextField v-model="form.name" label="Full name" required :error="errors.name" />
		<EcoEmailField v-model="form.email" label="Email" required />
	</EcoFieldGrid>
	<EcoSelect v-model="form.grade" label="Grade" :options="grades" placeholder="Choose a grade" />
	<EcoDatePicker v-model="form.joined" label="Joining date" hint="DD MMM YYYY" />
	<EcoButton variant="primary" type="submit" :disabled="saving">Save student</EcoButton>
</form>
```

- Options are `{ label, value, hint?, icon?, disabled? }` (`EcoOption`).
- A field shows one line: `hint` gives the format, and `error` replaces it when the value is wrong.
- For layout between fields, use flex or grid with `gap: var(--gap-inline)` or `var(--gap-card)` in the app's own CSS.
- Before relying on `loading` on `EcoButton`, `searchable`/`clearable` on `EcoSelect`, or `EcoSwitch`, check that the installed version has them. Otherwise disable the button while saving and use `EcoCheckbox` for an on/off setting.

### Data table

```vue
<script setup lang="ts">
import type { EcoTableColumn, EcoTableSort, EcoRowKey } from "vue-ecosphere";
const columns: EcoTableColumn[] = [
	{ key: "name", label: "Student", sortable: true },
	{ key: "grade", label: "Grade" },
	{ key: "fees", label: "Fees due", numeric: true, format: (v) => inr.format(v as number) },
	{ key: "actions", label: "Actions", action: true },
];
const sort = ref<EcoTableSort | null>({ key: "name", dir: "asc" });
const selected = ref<EcoRowKey[]>([]);
</script>

<template>
	<EcoDataTable title="Students" :count="total" :columns="columns" :rows="rows" row-key="id"
		:loading="loading" :error="loadError" @retry="load"
		selectable v-model:selected="selected" v-model:sort="sort" manual-sort>
		<template #cell-name="{ row }"><span class="table__t">{{ row.name }}</span><span class="table__s">{{ row.admission_no }}</span></template>
		<template #cell-actions="{ row }"><EcoIconButton icon="more-2-line" label="More actions" size="sm" @click="open(row)" /></template>
		<template #actions="{ selected }"><EcoButton variant="danger" size="sm">Remove {{ selected.length }} students</EcoButton></template>
		<template #empty><EcoEmptyState icon="group-line" title="No students yet" text="Students appear here once admissions are approved." /></template>
		<template #footer><EcoPagination :total="total" v-model:page="page" v-model:page-size="pageSize" form="bar" :page-sizes="[25, 50, 100]" /></template>
	</EcoDataTable>
</template>
```

- Cell slots are `#cell-<key>` with `{ row, value, index }`, and header slots are `#head-<key>`.
- Use `manual-sort` when the server sorts.
- `loading` keeps the header and shows skeleton rows. `error` replaces the body with a notice and Retry. Never show an empty table for a failed load.

### Dialog, drawer and confirmation

```vue
<EcoDialog v-model:open="open" title="Delete request" subtitle="The request and its history are removed for everyone."
	danger confirm-label="Delete request" :confirm-disabled="busy" @confirm="remove" />

<EcoDrawer v-model:open="drawer" title="Student details">
	<EcoKeyValue :items="[{ term: 'Admission no.', value: s.no, num: true }, { term: 'Guardian', value: s.guardian }]" />
	<template #actions><EcoButton variant="primary" @click="edit">Edit student</EcoButton></template>
</EcoDrawer>
```

- `@confirm` doesn't close the dialog. Close it yourself (`open = false`) once the work succeeds.
- For a confirmation: if the installed version exports `useConfirm`, call `if (await confirm({...}))` with an `<EcoConfirmHost />` mounted once. Otherwise use one `EcoDialog` with `danger` and a consequence-named `confirm-label`. Never use `window.confirm`.

### Toasts

```ts
import { useToast } from "vue-ecosphere";
const toast = useToast();
toast.success("Student added");
toast.danger("Upload failed", { description: "The file is over 10 MB. Choose a smaller file and try again." });
```

Mount `<EcoToaster />` once in `App.vue` (in React, next to the root, as in Setup). The tones are `success`, `warning`, `danger`, `info` and `accent`.

### Empty, loading and error states

Show exactly one state at a time, in this order: loading, then error, then empty, then content.

- Loading: `<EcoSkeleton shape="row" :count="3" label="Loading invoices…" />`.
- Error: `<EcoNotice title="Invoices could not load." :text="err" action="Retry" @action="load" />`.
- Empty: `<EcoEmptyState title="No invoices yet" text="Invoices appear once the first bill is issued." action-label="Create invoice" @action="create" />`.

See [loading-state](references/components/loading-state.md) for the API, and its docs page for inline and one-line variants.

### Figures and charts

```vue
<EcoKpi label="Attendance" :value="'94.2%'" delta="+1.3 pts" trend="up" judgement="good" vs="last week" />
<EcoBarChart title="Fee collection" :labels="months" :data="collected" unit="₹" :value-format="(v) => inr.format(v)" />
<EcoDonutChart title="Seats" :data="[{ label: 'Filled', value: 412 }, { label: 'Open', value: 88 }]" />
```

Charts colour themselves from the chart tokens; never pass colours. Give a chart a `title`, or an `aria-label` when it has no title.

### Tabs and segmented filters

```vue
<EcoTabs v-model="tab" size="page" :items="[{ key: 'all', label: 'All', count: 128 }, { key: 'flagged', label: 'Flagged', count: 4, notify: true }]" />
<EcoSegmented v-model="period" label="Period" :options="[{ label: 'Day', value: 'day' }, { label: 'Week', value: 'week' }]" />
```

## Icons

Check that an icon exists before using it:

```bash
grep -o "\.ri-calendar-check-line:before" node_modules/*-ecosphere/dist/ecosphere.css
```

Use `-line` icons by default and `-fill` only for a pressed or selected state. All 3,000+ RemixIcon glyphs ship in the stylesheet.

## When Ecosphere lacks something

1. Compose it from Eco primitives and the class vocabulary. Write only layout glue (flex/grid with token gaps) in the app.
2. If it is a generic need (a control any app would want), don't build a private copy. Add it to the library with a pull request, as in the next section.
3. Never add another UI library to fill the gap.

## Found a bug, issue or accessibility gap? Fix it upstream

When Ecosphere itself is wrong, fix it in the library and raise a pull request **directly to the library's repository** (base `main`). Don't patch around it silently in the app, and don't restyle the component in app CSS.

**Ask the user first.** Forking, opening a pull request and opening an issue all act on GitHub under the user's account and are public. Explain what you found and what you would post, and go ahead only once the user agrees. Never put the user's private code, file paths, product or company names, URLs, credentials or data in a public issue or pull request: reproduce the problem with the smallest generic Eco markup instead.

- **https://github.com/bacon-delight/vue-ecosphere** for the Vue components, and for anything both packages share: the stylesheet, tokens, fonts and icons, and the markup. react-ecosphere copies its stylesheet from vue-ecosphere, so a visual or contrast fix lands there.
- **https://github.com/bacon-delight/react-ecosphere** for the React components: a React-only bug, a missing React prop, a ref that isn't forwarded, a hydration or server-rendering problem, or a component that behaves differently from its Vue twin.

The steps below use `<repo>` for the one that applies. Wrong includes:
- a bug, or a prop, event or slot that doesn't do what its docs say;
- a server-rendering crash;
- an accessibility limitation: a missing or wrong ARIA attribute or role, a keyboard trap or dead end, a lost or invisible focus ring, text or icon contrast below WCAG AA, a control without an accessible name, motion that ignores `prefers-reduced-motion`;
- a generic component or prop that apps need and the library lacks.

1. **Confirm it is the library.**
   - Reproduce it with the smallest Eco markup on the latest release (`npm view vue-ecosphere version` or `npm view react-ecosphere version`).
   - Check it isn't already reported: `gh pr list -R bacon-delight/<repo> --search "<Component>"` and `gh issue list -R bacon-delight/<repo> --search "<Component>"`.
2. **Get the source** outside the app's repo: `gh repo fork bacon-delight/<repo> --clone` (or a branch on a clone you can push to), then `npm ci`.
3. **Fix it the library's way.** Its `CONTRIBUTING.md` has the conventions (tabs, double quotes, TypeScript).
   - vue-ecosphere: the component is `src/lib/components/<group>/Eco<Name>.vue` (`<script setup>`); styles go in `src/lib/styles/ecosphere.css`, with tokens only; tests are `tests/<group>.spec.ts`; the docs page is `src/docs/pages/<group>/` (keep its Vue and React samples in step).
   - react-ecosphere: the component is `src/lib/components/<group>/Eco<Name>.tsx`; tests are `tests/<group>.spec.tsx`, and `tests/parity/<group>.tsx` must still render the same HTML as vue-ecosphere. Never add styles there.
   - Add a test that fails before the fix. Accessibility fixes assert the ARIA and keyboard behaviour.
   - Add a line under `## Unreleased` in `CHANGELOG.md`, creating the heading if needed. Don't bump the version.
4. **Check:** `npm run type-check && npm test && npm run build`.
5. **Open the pull request** with the body written to a file: `gh pr create -R bacon-delight/<repo> --base main --title "fix(<Component>): <what changes>" --body-file <file>`. Follow the repository's template (`.github/pull_request_template.md`): **What is wrong** (cite the WCAG success criterion for an accessibility issue), **How to reproduce**, **The fix**, **Tests**, and the **Checklist** (checks pass, a CHANGELOG line, whether the other package needs the same fix: then open that PR too, or say so). Describe the usage that hit it only in general terms: no private names or code unless the user says so. End the body with a line that reads exactly `Reported by an AI agent`; a workflow then labels it `agent-reported` for triage (you can't set labels from a fork).
6. **Keep the app moving.** Use the closest correct Eco composition, or the smallest local workaround with a comment that links the PR, and remove the workaround once a release contains the fix.

Give the user the PR link. If a PR can't be opened (no GitHub CLI or access), offer to open an issue instead: `gh issue create -R bacon-delight/<repo> --title "fix(<Component>): <what is wrong>" --body-file <file>`, following `.github/ISSUE_TEMPLATE/bug-or-accessibility-gap.md` (**Component and version**, **What is wrong**, **How to reproduce**, **What should happen**, whether the other package has the same problem) and ending with the same `Reported by an AI agent` line. If the user declines either, hand them the patch and the PR text to use as they choose.

## Review checklist

- No imports from another UI kit; no generic components duplicated in the app.
- No raw hex, rgb, font-family or box-shadow in app CSS; colours and radii come from tokens.
- One primary button per region; destructive labels name the consequence.
- Every icon-only button has a `label`, and every chart has a title or `aria-label`.
- Loading, error and empty states are all handled for each fetched region.
- `<EcoToaster />` (and `<EcoConfirmHost />` if used) is mounted exactly once.
- The app uses one Ecosphere package, the one for its framework, and imports from no other.
- Every Ecosphere bug or accessibility gap found along the way has a pull request (or an issue) on bacon-delight/vue-ecosphere or bacon-delight/react-ecosphere.
