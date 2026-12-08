# Which component for what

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

Every name above is in [../references/components.md](../references/components.md) with its file.
