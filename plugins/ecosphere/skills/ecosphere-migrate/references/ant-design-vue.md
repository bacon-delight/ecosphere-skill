# Ant Design Vue → Ecosphere

One row per Ant component, with the prop translation. "If installed" means: use it when `node_modules/vue-ecosphere/dist/index.d.ts` exports it (it may arrive in a later release than the one you have); otherwise use the fallback given. Check every Eco prop in the `ecosphere` skill's `references/components/` before writing it.

## Feedback

| Ant | Ecosphere | Notes |
| --- | --- | --- |
| `message.success(t)` | `toast.success(t)` | `const toast = useToast()`. `<EcoToaster />` mounted once. |
| `message.error(t)` | `toast.danger(t, { description })` | Put what didn't happen and what to do in `description`. |
| `message.warning(t)` / `message.info(t)` | `toast.warning(t)` / `toast.info(t)` | |
| `message.loading(t)` | `const id = toast.accent(t, { duration: 0 })`, then `toast.dismiss(id)` | Prefer an inline loading state over a toast. |
| `notification.open/success/error({ message, description })` | `toast.<tone>(message, { description })` | |
| `Modal.confirm({ title, content, okText, okType: "danger", onOk })` | `if (await confirm({ title, description, confirmLabel, danger: true })) …` | If installed (`useConfirm` + `<EcoConfirmHost />`). Fallback: one `EcoDialog` per view with `danger`, `confirm-label`, `@confirm`. |
| `a-popconfirm` | the same as `Modal.confirm` | No inline popover confirm. Name the consequence on the confirm label. |
| `a-modal` | `EcoDialog` | `v-model:open`, `title`, `subtitle`. `@ok` → `@confirm`. `ok-text` → `confirm-label`. `cancel-text` → `cancel-label`. `ok-button-props: { danger: true }` → `danger`. `width` ≥ 640 → `wide`. `:footer="null"` → omit `confirm-label` (or use `#footer`). `:confirm-loading` → `confirm-loading` if installed, else `:confirm-disabled="saving"`. `@confirm` doesn't close the dialog; set `open = false` on success. |
| `a-drawer` | `EcoDrawer` | `v-model:open`, `title`. `#extra` / footer buttons → `#actions`. |
| `a-alert` | `EcoNotice` | `message` → `title`, `description` → `text`. `type="error"` → `icon="error-warning-line"`. For a form error, use the field's `error` instead. |
| `a-result` | `EcoEmptyState` | `status`/`title`/`sub-title` → `icon`/`title`/`text`. `#extra` button → `action-label` + `@action`. |
| `a-empty` | `EcoEmptyState` | Write a helper line that says what fills the space. Inside a card, use one `body-sm` line instead. |
| `a-spin` | `EcoSkeleton` shaped like the content, or `EcoSpinner` if installed | `EcoDataTable` has its own `loading`. |
| `a-skeleton` | `EcoSkeleton` | `shape`: `bar`, `circle`, `row`, `lines`. |
| `a-tooltip` | `EcoTooltip` if installed | Fallback: `tip` on `EcoIconButton`, or a visible hint. Don't use `title` attributes for essential text. |

## Actions and navigation

| Ant | Ecosphere | Notes |
| --- | --- | --- |
| `a-button` | `EcoButton` | `type="primary"` → `variant="primary"`. Default → `variant="secondary"` (the default). `type="text"`/`"link"` → `variant="tertiary"` or `EcoLink`. `danger` → `variant="danger"`. `size="small"` → `size="sm"`. `block` → `wide`. `html-type="submit"` → `type="submit"`. `#icon` → `icon="add-line"`. `:loading` → `loading` if installed, else `:disabled` while busy. Keep one primary per region. |
| icon-only `a-button` | `EcoIconButton` | `label` (required, the accessible name) and `icon`. |
| `a-dropdown` + `a-menu` | `EcoMenu` | `:items` (`{ label, value, icon?, type? }`), `#trigger="{ attrs }"` with `v-bind="attrs"` on the trigger, `@select`. Or use `EcoSplitButton` for a primary plus related actions. |
| `a-dropdown-button` | `EcoSplitButton` | |
| `a-tabs` + `a-tab-pane` | `EcoTabs` | `v-model:activeKey` → `v-model`. Panes → `:items="[{ key, label, count? }]"` plus `v-if` panels or the `#panel` slot. `type="card"` has no equivalent. |
| `a-segmented` / `a-radio-group` (button style) | `EcoSegmented` | 2–5 short options; `:options="[{ label, value, count? }]"`. |
| `a-radio-group` (list) | `EcoSelect` | There is no radio by design. |
| `a-steps` | `EcoProgressSteps` | `:steps`, `:current`. |
| `a-pagination` | `EcoPagination` | `:total`, `v-model:page`, `v-model:page-size`, `:page-sizes`, `form="bar"` under a table. |
| `a-breadcrumb` | `EcoAppShell` `where` (or `#topbar`) | Or a row of `EcoLink`s. |
| `a-layout`, `a-layout-sider`, `a-layout-header`, `a-menu mode="inline"` | `EcoAppShell` + `EcoNavItem` / `EcoNavSection` | `brand`, `brand-suffix`, `where`, `v-model:rail`. `EcoNavItem :to` uses vue-router. Header actions → `#topbar-end`. |
| `a-anchor`, `a-affix`, `a-back-top` | — | Plain links or CSS `position: sticky`. |

## Data entry

| Ant | Ecosphere | Notes |
| --- | --- | --- |
| `a-form` / `a-form-item` | the field's own props | `label`, `required`, `hint`, `error` on each Eco field. `rules` → validate in the view and fill `error`. `EcoField` wraps a custom control. Two-up rows → `EcoFieldGrid`. |
| `a-input` | `EcoTextField` | `v-model:value` → `v-model`. `#prefix` icon → `icon`. `#suffix` → `icon-end`. `allow-clear` → none (use `EcoSearchField` for search). `:maxlength` passes through. |
| `a-input-password` | `EcoTextField type="password"` | |
| `a-input-search` | `EcoSearchField` | `v-model`, `@search`, `placeholder`, `label`. |
| `a-textarea` | `EcoTextarea` | `:rows` → `size` (`sm`, `md`, `lg`). `show-count` + `maxlength` → `maxlength`. |
| `a-input-number` | `EcoNumberField` | `v-model` is `number \| null`. `min`, `max`, `step`. `addon-after` → `unit`. Steppers → `stepper`. |
| email / phone / OTP inputs | `EcoEmailField`, `EcoPhoneField`, `EcoOtpField` | |
| `a-select` | `EcoSelect` | `v-model:value` → `v-model`. `:options` keep `{ label, value }`. `show-search` / `allow-clear` → `searchable` / `clearable` if installed, else plain. `mode="multiple"` → `EcoCheckboxGroup` (a short list), `EcoChoicePills` (many small values) or `EcoMenu` checkbox items in a filter. |
| `a-auto-complete` | `EcoSelect searchable` if installed | Fallback: `EcoSearchField` plus a result list. |
| `a-cascader`, `a-tree-select`, `a-transfer`, `a-mentions` | — | Gap: two `EcoSelect`s in sequence, or `EcoTreeView`. Tell the user about the gap. |
| `a-checkbox` | `EcoCheckbox` | `v-model:checked` → `v-model`. The default slot or `label` is the text. |
| `a-checkbox-group` | `EcoCheckboxGroup` | `v-model` is an array. |
| `a-switch` | `EcoSwitch` if installed | Fallback: `EcoCheckbox` for a saved setting, or a button for an instant action. |
| `a-radio` | `EcoSegmented` or `EcoSelect` | Designed out. |
| `a-date-picker` | `EcoDatePicker` | `v-model` is an ISO `YYYY-MM-DD` string (`value-format="YYYY-MM-DD"` maps 1:1; otherwise convert dayjs ↔ string). `disabled-date` → `min` / `max`. |
| `a-range-picker` | two `EcoDatePicker`s (From, To) | Pass `min` on the second from the first. |
| `a-time-picker` | `EcoTimePicker` | `v-model` is 24-hour `HH:mm`. |
| `a-upload` / `a-upload-dragger` | `EcoFileUpload` | `v-model` is `File[]`. Upload in the view (presign, then PUT). `accept`, `multiple`, `max-size`; `status`/`validate` functions per file. |
| `a-rate`, `a-slider`, `a-color-picker` | — | Gap: `EcoNumberField` or `EcoSegmented`, or a native input styled with tokens. Report the gap. |

## Data display

| Ant | Ecosphere | Notes |
| --- | --- | --- |
| `a-table` | `EcoDataTable` (or `EcoTable` for a plain static table) | Columns: `title` → `label`, `dataIndex` / `key` → `key`, `align: "right"` → `numeric`, `sorter` → `sortable` (+ `sortValue`), `customRender` → `format` (text) or `#cell-<key>="{ row }"`. `#bodyCell` → one `#cell-<key>` per column. `row-key` passes through. `:loading` → `loading`. `row-selection` → `selectable` + `v-model:selected`. `:pagination` → `<EcoPagination>` in `#footer`. Server sorting → `manual-sort` + `v-model:sort`. Fetch errors → `error` + `@retry`. |
| tree `a-table` | `EcoTreeTable` | |
| `a-tree` | `EcoTreeView` | |
| `a-list` / `a-list-item` | `EcoListRow` inside `EcoListRows`, or `EcoTaskRow`, `EcoRowGroup` | |
| `a-descriptions` | `EcoKeyValue` | `:items="[{ term, value, num? }]"`, `grid` for two columns. |
| `a-statistic` | `EcoKpi` (headline figure) or `EcoStat` | Figures use `num`. |
| `a-progress` | `EcoMeter` | `percent` → `:value` (0–100). `type="circle"` → `form="ring"`. `status` → `state`. |
| `a-tag` | `EcoBadge` (status) or `EcoTag` (plain label) | `color="green"` → `tone="success"`, `orange` → `warning`, `red` → `danger`, `blue` → `accent`, default → `neutral`. |
| `a-badge` | `EcoBadge :count`, or `dot` on `EcoIconButton` | |
| `a-avatar` | `EcoAvatar` | `name` (initials are derived), `src`, `size`. |
| `a-card` | `EcoCard` | `title`, `#extra` → `#actions`, `:bordered` → nothing (cards rest with `--el-rest`). |
| `a-collapse` / `a-collapse-panel` | `EcoDisclosureGroup` + `EcoDisclosure` | `header` → `title`. |
| `a-timeline` | `EcoTimeline` | `variant="group"` (dated groups) or `"trail"` (stages). |
| `a-calendar` | `EcoTimetable` (week of events) or `EcoDatePicker` | |
| `a-image` | `<img>` with token radius | |
| `a-typography-title :level="2/3/4"` | `<h2 class="display-2">`, `display-3` | |
| `a-typography-text type="secondary"` | `<span class="body-sm">` with `color: var(--text-secondary)` | |
| `a-typography-paragraph` | `<p class="body">` | |

## Layout

| Ant | Ecosphere | Notes |
| --- | --- | --- |
| `a-row` / `a-col` | `EcoPageGrid` (`layout`: two-up, three-up, rail, studio) or CSS grid | Gaps from tokens. |
| `a-space` / `a-flex` | CSS `display: flex; gap: var(--gap-inline)` | Layout glue lives in the app. |
| `a-divider` | `EcoDivider` if installed | Fallback: `border-top: 1px solid var(--border)`. |
| `a-config-provider` | remove | Ecosphere has no provider. |

## Code shapes

Toast and confirm:

```ts
import { useToast } from "vue-ecosphere";
const toast = useToast();

async function remove(row: Student) {
	// with useConfirm (if installed):
	// const confirm = useConfirm();
	// if (!(await confirm({ title: `Remove ${row.name}?`, description: "They lose access today.", confirmLabel: "Remove student", danger: true }))) return;
	try {
		await api.removeStudent(row.id);
		toast.success("Student removed");
	} catch (e) {
		toast.danger("Student not removed", { description: errorMessage(e) });
	}
}
```

Form with validation:

```vue
<script setup lang="ts">
const form = reactive({ name: "", email: "" });
const submitted = ref(false);
const errors = computed(() => ({
	name: submitted.value && !form.name.trim() ? "Enter the student's full name." : "",
	email: submitted.value && !/^[^@\s]+@[^@\s]+$/.test(form.email) ? "Enter an email like name@school.edu." : "",
}));
async function save() {
	submitted.value = true;
	if (Object.values(errors.value).some(Boolean)) return;
	/* … */
}
</script>

<template>
	<form @submit.prevent="save">
		<EcoTextField v-model="form.name" label="Full name" required :error="errors.name" />
		<EcoEmailField v-model="form.email" label="Email" required :error="errors.email" />
		<EcoButton variant="primary" type="submit">Save student</EcoButton>
	</form>
</template>
```
