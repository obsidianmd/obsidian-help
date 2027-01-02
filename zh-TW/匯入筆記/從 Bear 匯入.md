---
permalink: import/bear
cssclasses:
  - soft-embed
---
Obsidian 讓你可以透過[[匯入工具|匯入工具外掛程式]]輕鬆從 Bear 遷移筆記。這會將你的 Bear 資料轉換為耐久的 Markdown 檔案，可在 Obsidian 及許多其他應用程式中使用。

## 從 Bear 匯出資料

Obsidian 可以使用 Bear 的備份格式 `.bear2bk` 或 `ApplicationData.zip`。

### iOS

1. 開啟 Bear。
2. 前往**設定** → **進階** → **分享應用程式資料**。
3. 挑選備份檔案的儲存位置。
4. 現在你應該有一個包含所有筆記的 `ApplicationData.zip` 檔案。

### macOS

1. 開啟 Bear。
2. 前往**檔案** → **備份筆記**。
3. 挑選備份檔案的儲存位置。
4. 點選**匯出筆記**。
5. 現在你應該有一個包含所有筆記的 `.bear2bk` 檔案。

## 將 Bear 資料匯入 Obsidian

你需要官方的 Obsidian [[匯入工具]]外掛程式，你可以[在此安裝](obsidian://show-plugin?id=obsidian-importer)。

1. 開啟**[[設定]]**。
2. 前往**社群外掛程式**並[安裝匯入工具](obsidian://show-plugin?id=obsidian-importer)。
3. 啟用匯入工具外掛程式。
4. 在設定中或使用[[命令面板]]開啟匯入工具。
5. 在**檔案格式**下挑選 **Bear (.bear2bk, .zip)**。
6. 選取 Bear 備份檔案的位置。
7. 選取**匯入**，檢視產生的範本並預覽筆記中的範例。
8. 再次選取**匯入**並等待匯入完成。

## 範本

使用[[匯入器模板|匯入器範本]]完整設定 Bear 資料的匯入方式。

![[匯入器模板#變數]]
