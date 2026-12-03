---
name: ecosphere-migrate
description: Playbook for moving a Vue 3 or React app onto the Ecosphere design system (vue-ecosphere or react-ecosphere) from Ant Design (Vue or React), MUI, Chakra, Mantine, another UI kit, or hand-rolled components and brand CSS. Use when asked to migrate, convert, port or "move to Ecosphere" a UI, to remove ant-design-vue, antd or a theme provider, or to audit an app for leftover non-Ecosphere components. Covers inventory, the Ant Design to Ecosphere mapping, feedback and confirmation, icons, CSS tokens and a verification checklist.
---

# Migrate a UI to Ecosphere

The goal is that the app uses **the Ecosphere package for its framework as its only component system**: `vue-ecosphere` in a Vue app, `react-ecosphere` in a React app, in Ecosphere's own look. That means no other UI kit, no theme provider and no hand-rolled generic components. Screens keep their behaviour; only their building blocks change. Use the `ecosphere` skill for the API of every component: open its `references/components.md` before writing a prop, and read the React table in each component file when the app is React.

<!-- library:start -->
References generated from **vue-ecosphere 1.2.2** (97 components, tag [v1.2.2](https://github.com/bacon-delight/vue-ecosphere/tree/v1.2.2)) and **react-ecosphere 1.2.2** (tag [v1.2.2](https://github.com/bacon-delight/react-ecosphere/tree/v1.2.2)). Check the app's installed version with `npm ls vue-ecosphere` or `npm ls react-ecosphere`. If it is older, a component or prop listed here may be missing: confirm in the package's `dist/index.d.ts` before using it.
<!-- library:end -->

## 1. Inventory

Run these from the app root (`src/` is assumed) and keep the counts. They are the to-do list, and every one must reach zero at the end. The first block is for Vue apps, the second for React apps; the rest applies to both.

```bash
# Vue: UI kit imports and tags
grep -rn "ant-design-vue\|@ant-design/icons-vue\|element-plus\|vuetify\|primevue\|naive-ui" src package.json
grep -rhoE "<a-[a-z-]+" src | sort | uniq -c | sort -rn
grep -rhoE "\b(message|notification|Modal)\.[a-z]+\(" src | sort | uniq -c | sort -rn
# React: UI kit imports, and which components each file pulls in
grep -rlE "from ['\"](antd|@ant-design/icons|@mui/|@chakra-ui/|@mantine/|react-bootstrap|@radix-ui/themes|semantic-ui-react)" src
grep -rhoE "import \{[^}]+\} from ['\"](antd|@mui/material|@chakra-ui/react|@mantine/core)['\"]" src | tr ',{}' '\n\n\n' | sed -E 's/import|from.*//g; s/ //g' | grep -v '^$' | sort | uniq -c | sort -rn
grep -rn "ThemeProvider\|CssBaseline\|ChakraProvider\|MantineProvider\|createTheme\|styled(\|sx={" src | head -40
# Theme providers and brand styling
grep -rln "ConfigProvider\|a-config-provider\|theme\.js\|brand\.css\|token:\s*{" src
grep -rn "font-family\|@font-face\|fonts.googleapis" src index.html
grep -rhoE "#[0-9a-fA-F]{3,8}\b" src --include=*.vue --include=*.css --include=*.scss | sort | uniq -c | sort -rn | head -40
grep -rn ":deep(\.ant-\|\.ant-[a-z]" src
# Hand-rolled generic components (review each: replace, or keep as an app composite of Eco parts)
ls src/components; grep -rlE "class=\"(btn|button|modal|dialog|toast|tabs|table|badge|card)\b" src
# Icons (Ant Design and MUI icon components)
grep -rhoE "<[A-Z][A-Za-z]+(Outlined|Filled|TwoTone|Icon)\b" src | sort | uniq -c
grep -rn "remixicon\|ri-[a-z0-9-]*" src package.json | head
```

Group the findings per view (or route). In a large app, split the work by view and keep `package.json`, `main.*`, `App.*`, the root layout and the shared components with one owner.

## 2. Install and register

### Vue

```bash
npm install vue-ecosphere
npm uninstall ant-design-vue @ant-design/icons-vue   # once nothing imports them
```

```ts
// main.ts: replace the UI kit's plugin and stylesheet with these
import Ecosphere from "vue-ecosphere";
import "vue-ecosphere/styles.css";
app.use(Ecosphere);
```

- Mount `<EcoToaster />` once in `App.vue`. If the installed version exports `useConfirm`, also mount `<EcoConfirmHost />` once.
- Vue must be `^3.5` (a pre-release such as `3.6.0-beta` fails the peer range under `npm ci`; move to the latest stable 3.5).
- Remove the `remixicon` package and any icon or font CDN `<link>`: RemixIcon, Google Sans and Fraunces ship inside the stylesheet.

### React

```bash
npm install react-ecosphere
npm uninstall antd @ant-design/icons   # or @mui/material @mui/icons-material @emotion/react @emotion/styled, …, once nothing imports them
```

```tsx
// main.tsx, or app/layout.tsx in Next.js: replace the kit's provider and global CSS with these
import "react-ecosphere/styles.css";
import { EcoConfirmHost, EcoToaster } from "react-ecosphere";
// …render <EcoToaster /> and <EcoConfirmHost /> once, next to the app root
```

- React must be 18.2 or 19. There is no plugin and no provider: import each component where it is used.
- Remove the `remixicon` package and any icon or font CDN `<link>`, as for Vue.

## 3. Remove the old theme

- Delete `<a-config-provider>` / `ConfigProvider`, `ThemeProvider` / `createTheme`, `CssBaseline`, `ChakraProvider` or `MantineProvider` wrappers and their `theme` / `token` objects, `src/theme.*`, `brand.css` and any `:root` brand variables (`--brand-*`, `--primary`…).
- Delete brand fonts (Inter and similar) and global `font-family` rules. Ecosphere sets the type.
- Delete `:deep(.ant-*)`, `.ant-*`, `.Mui*` and similar overrides once their component is gone, and `sx={…}` / `styled(…)` styling of kit components.
- Do not re-create the old brand colour as an override. The look is Ecosphere's own.

## 4. Replace components

Work view by view, using the mapping in [references/ant-design-vue.md](references/ant-design-vue.md). It has the full table with prop translations, the gaps, and what to do about each. Ant Design for React (`antd`) has the same components under PascalCase names (`<a-table>` is `<Table>`, `<a-form-item>` is `<Form.Item>`), so the same table applies: write the Ecosphere side in React props, through the `ecosphere` skill's "Vue or React" table. For MUI, Chakra, Mantine and others, map each component by its role with the `ecosphere` skill's "Which component for what" table. The shape of every replacement, in Vue terms:

- **Layout** (`a-layout`, `a-layout-sider`, `a-menu`): `EcoAppShell` with `EcoNavItem` / `EcoNavSection` in `#nav`. The page title goes in `EcoPageHeader`.
- **Forms** (`a-form`, `a-form-item`): there is no form component. Put `label`, `required`, `hint` and `error` on each Eco field, and keep validation in the view (a computed `errors` object, checked on submit).
- **Tables** (`a-table`): `EcoDataTable`. Columns become `{ key, label, numeric?, sortable?, format? }`, the `bodyCell` template becomes `#cell-<key>="{ row }"`, and pagination moves to `<EcoPagination>` in `#footer`.
- **Feedback:** `message.*`, `notification.*` and snackbars become `useToast()`. `Modal.confirm`, `a-popconfirm` / `Popconfirm` and confirm dialogs become `useConfirm()` where the installed version has it, otherwise one `EcoDialog` with `danger`.
- **Values:** `EcoDatePicker` takes an ISO `YYYY-MM-DD` string and `EcoTimePicker` takes `HH:mm`. Convert at the edges and drop `dayjs` if nothing else uses it.
- **Icons:** `<PlusOutlined />` (or MUI's `<AddIcon />`) becomes `<EcoIcon name="add-line" />` or an `icon="add-line"` prop. See [references/icons.md](references/icons.md).

Keep app-specific composites (a timetable grid, a metric card) as app components built from Eco parts and tokens. Replace only the generic ones.

If an Eco component misbehaves, lacks something every app would need, or fails an accessibility check during the migration, don't paper over it in the app. With the user's agreement, fix it upstream with a pull request to bacon-delight/vue-ecosphere or bacon-delight/react-ecosphere, following the `ecosphere` skill's section "Found a bug, issue or accessibility gap? Fix it upstream". Meanwhile, keep a minimal workaround that links the PR.

## 5. Clean the CSS

- Replace raw colours, shadows, radii and fonts with tokens (see the `ecosphere` skill's `references/tokens.md`). The common ones are:
  - `#fff` → `var(--surface)` or `var(--text-on-accent)`.
  - Greys → `--text-primary`, `--text-secondary`, `--text-muted`, `--border`, `--border-strong`, `--surface-sunken`, `--app-canvas`.
  - The brand colour → `var(--accent)`.
  - Reds, greens and oranges → `--danger`, `--success`, `--warning` (with `-tint` for fills).
  - Radii → `--r-sm`, `--r-md`, `--r-lg`.
  - Shadows → `--el-rest`, `--el-popover`, `--el-modal`.
  - Gaps → `--gap-inline`, `--gap-card`, `--gap-section`.
- Headings use `display-2` / `display-3`, secondary text uses `body-sm` or `caption`, and figures use `num`.
- What remains in the app's CSS should be layout glue only (flex, grid, gaps, widths).

## 6. Verify

- [ ] Every inventory grep from step 1 returns nothing (except app composites you chose to keep).
- [ ] `package.json` has `vue-ecosphere` or `react-ecosphere` (not both) and no other UI kit, icon package, theme package or CSS-in-JS runtime that only the kit needed; the lockfile is updated.
- [ ] `npm run build` passes, and so do the tests and type-check where the app has them. Any bundle budget still holds.
- [ ] `<EcoToaster />` (and `<EcoConfirmHost />` if used) is mounted once.
- [ ] Every route is opened in a browser: the console is clean (in React, no hydration or key warnings); forms submit, show errors and disable while saving; tables load, sort, paginate and show empty and error states; dialogs open, confirm and close; toasts appear; the sidebar collapses; and the layout holds at about 1280px and 390px wide.
- [ ] Keyboard check: Tab reaches every control, Esc closes overlays, and focus rings are visible.
- [ ] The README and any agent instructions (`CLAUDE.md`, `AGENTS.md`) say Ecosphere is the UI system, not the old kit.
- [ ] Every Ecosphere bug or accessibility gap found is reported upstream (a pull request or issue the user agreed to, or a patch handed to the user), and each local workaround links it.
