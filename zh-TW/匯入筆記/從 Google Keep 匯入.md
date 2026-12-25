---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Obsidian 讓你可以透過 [[匯入工具|匯入工具外掛程式]] 輕鬆地從 Google Keep 遷移筆記。這會將你的 Google Keep 資料轉換為耐用的 Markdown 檔案，可在 Obsidian 和許多其他應用程式中使用。

## 從 Google Keep 匯出資料

1. 前往 [Google Takeout](https://takeout.google.com/settings/takeout) 並登入你的 Google 帳號。
2. 點擊右上角的**取消全選**。
3. 向下捲動並從清單中選取**保留內容**。
4. 捲動到頁面底部並點擊**下一步**。
5. 在下一個畫面中，點擊**建立匯出**按鈕。
6. 當 `.zip` 檔案可用時下載它。

## 將 Google Keep 資料匯入 Obsidian

你需要官方的 Obsidian [[匯入工具]]外掛程式，可以[在此安裝](obsidian://show-plugin?id=obsidian-importer)。

1. 開啟**[[設定]]**。
2. 前往**社群外掛程式**並[安裝匯入工具](obsidian://show-plugin?id=obsidian-importer)。
3. 啟用匯入工具外掛程式。
4. 在設定中或使用[[命令面板]]開啟匯入工具。
5. 在**檔案格式**下挑選 **Google Keep (.zip)**。
6. 選取 `.zip` 檔案的位置。
7. 選取**匯入**以檢視產生的範本，並預覽以你的筆記呈現的範例。
8. 再次選取**匯入**，並等待匯入完成。

## 限制

- 所有檢查清單都會以頂層項目匯入，因為 Google Keep 不會匯出縮排資訊。
- 筆記上的提醒和使用者指派不會被匯入，因為 Obsidian 不支援這些功能。


## 範本

使用[[匯入器模板|匯入器範本]]可完整設定 Google Keep 資料的匯入方式。

![[匯入器模板#變數]]

此外，Google Keep 也提供原始文字、清單、標籤、附件、顏色、分享資料、任務、註解和筆記狀態的變數。

| 變數 | 說明 |
| --- | --- |
| `{{isArchived}}` | 筆記是否已封存。 |
| `{{isPinned}}` | 筆記是否已置頂。 |
| `{{isTrashed}}` | 筆記是否在垃圾桶中。 |
| `{{color}}` | Google Keep 的顏色名稱。 |
| `{{labels}}` | 標籤記錄陣列。 |
| `{{sharees}}` | 筆記分享對象的陣列。 |
| `{{annotations}}` | 連結註解記錄陣列。 |

Google Keep 的原始標題可透過 `{{source.title}}` 取得。共用變數 `{{title}}` 包含匯入後的筆記標題。
