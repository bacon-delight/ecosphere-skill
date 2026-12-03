# Ant Design icons → RemixIcon

Ecosphere draws every icon from RemixIcon, which ships in `vue-ecosphere/styles.css`. Use `<EcoIcon name="…" />`, a component's `icon` / `icon-end` prop (name without `ri-`), or `<i class="ri-…" aria-hidden="true"></i>` in plain markup. Use `-line` by default and `-fill` only for a pressed or selected state.

Check a name before you use it:

```bash
grep -o "\.ri-<name>:before" node_modules/vue-ecosphere/dist/ecosphere.css
```

| Ant Design (`@ant-design/icons-vue`) | RemixIcon name |
| --- | --- |
| `PlusOutlined` | `add-line` |
| `EditOutlined` | `edit-line` (or `pencil-line`) |
| `DeleteOutlined` | `delete-bin-line` |
| `CloseOutlined` | `close-line` |
| `CheckOutlined` | `check-line` |
| `SearchOutlined` | `search-line` |
| `FilterOutlined` | `filter-3-line` |
| `MoreOutlined` / `EllipsisOutlined` | `more-2-line` / `more-line` |
| `ArrowLeftOutlined` / `ArrowRightOutlined` | `arrow-left-line` / `arrow-right-line` |
| `LeftOutlined` / `RightOutlined` | `arrow-left-s-line` / `arrow-right-s-line` |
| `UpOutlined` / `DownOutlined` | `arrow-up-s-line` / `arrow-down-s-line` |
| `UploadOutlined` / `DownloadOutlined` | `upload-2-line` / `download-2-line` |
| `UserOutlined` | `user-line` |
| `TeamOutlined` / `UsergroupAddOutlined` | `team-line` or `group-line` / `user-add-line` |
| `SettingOutlined` | `settings-3-line` |
| `HomeOutlined` | `home-5-line` |
| `LogoutOutlined` / `LoginOutlined` | `logout-box-r-line` / `login-box-line` |
| `EyeOutlined` / `EyeInvisibleOutlined` | `eye-line` / `eye-off-line` |
| `LockOutlined` / `UnlockOutlined` | `lock-line` / `lock-unlock-line` |
| `MailOutlined` | `mail-line` |
| `PhoneOutlined` | `phone-line` |
| `CalendarOutlined` | `calendar-line` (or `calendar-event-line`) |
| `ClockCircleOutlined` | `time-line` |
| `FileOutlined` / `FileTextOutlined` | `file-line` / `file-text-line` |
| `CopyOutlined` | `file-copy-line` |
| `FolderOutlined` | `folder-line` |
| `BookOutlined` / `ReadOutlined` | `book-open-line` |
| `BellOutlined` | `notification-3-line` |
| `InfoCircleOutlined` | `information-line` |
| `ExclamationCircleOutlined` / `WarningOutlined` | `error-warning-line` |
| `CheckCircleOutlined` | `checkbox-circle-line` |
| `CloseCircleOutlined` | `close-circle-line` |
| `QuestionCircleOutlined` | `question-line` |
| `ReloadOutlined` / `SyncOutlined` | `refresh-line` |
| `LoadingOutlined` | an `EcoSkeleton`, a disabled button, or `EcoSpinner` if the installed version has it (not an icon) |
| `ExportOutlined` | `external-link-line` |
| `LinkOutlined` | `link` |
| `ShareAltOutlined` | `share-line` |
| `SaveOutlined` | `save-line` |
| `PrinterOutlined` | `printer-line` |
| `StarOutlined` / `StarFilled` | `star-line` / `star-fill` |
| `HeartOutlined` | `heart-line` |
| `DashboardOutlined` | `dashboard-line` |
| `BarChartOutlined` / `PieChartOutlined` / `LineChartOutlined` | `bar-chart-2-line` / `pie-chart-line` / `line-chart-line` |
| `MenuOutlined` | `menu-line` |
| `MenuFoldOutlined` / `MenuUnfoldOutlined` | `menu-fold-line` / `menu-unfold-line` (the `EcoAppShell` rail toggle is built in) |
| `SafetyOutlined` | `shield-check-line` |
| `KeyOutlined` | `key-2-line` |
| `GlobalOutlined` | `global-line` |
| `EnvironmentOutlined` | `map-pin-line` |
| `WalletOutlined` / `CreditCardOutlined` | `wallet-3-line` / `bank-card-line` |
| `ShoppingCartOutlined` | `shopping-cart-line` |
| `SendOutlined` | `send-plane-line` |
| `MessageOutlined` / `CommentOutlined` | `chat-3-line` |
| `PaperClipOutlined` | `attachment-2` |
| `PictureOutlined` | `image-line` |
| `VideoCameraOutlined` / `PlayCircleOutlined` | `video-line` / `play-circle-line` |
| `DragOutlined` / `HolderOutlined` | `drag-move-2-line` |
| `SortAscendingOutlined` / `SortDescendingOutlined` | `sort-asc` / `sort-desc` |
| `UnorderedListOutlined` | `list-check` |
| `AppstoreOutlined` | `layout-grid-line` |
| `TableOutlined` | `table-line` |
| `FileExcelOutlined` / `FilePdfOutlined` | `file-excel-2-line` / `file-pdf-2-line` |
| `BankOutlined` | `building-line` |
| `HistoryOutlined` | `history-line` |
| `InboxOutlined` | `inbox-line` |
| `ApiOutlined` | `plug-line` |
| `CodeOutlined` | `code-s-slash-line` |

Indian rupee amounts use `money-rupee-circle-line`. For anything else, search the RemixIcon set (https://remixicon.com) and confirm the name with the grep above.
