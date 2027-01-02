---
permalink: import/roam
cssclasses:
  - soft-embed
---
Obsidian 讓你可以透過[[匯入工具|匯入工具外掛程式]]輕鬆地從 Roam Research 遷移筆記。這會將你的 Roam 資料轉換為耐用的 Markdown 檔案，你可以在 Obsidian 和許多其他應用程式中使用。

## 從 Roam Research 匯出資料

1. 在 Roam Research 中，點選右上角的**更多操作**（`•••`），然後選取**全部匯出**。
   
   ![[Roam-exporting.png#interface]]
2. 在**匯出格式**中，選取「JSON」，然後選取**全部匯出**下載包含筆記的壓縮檔。

## 將 Roam Research 資料匯入 Obsidian

你需要官方的 Obsidian [[匯入工具]]外掛程式，你可以[在此安裝](obsidian://show-plugin?id=obsidian-importer)。

1. 開啟**[[設定]]**。
2. 前往**社群外掛程式**並[安裝匯入工具](obsidian://show-plugin?id=obsidian-importer)。
3. 啟用匯入工具外掛程式。
4. 在設定中或透過[[命令面板]]開啟匯入工具。
5. 在**檔案格式**下挑選 **Roam Research (.json)**。
6. 選取你的 `.json` 檔案位置。
7. 在**輸出資料夾**下，挑選檔案匯入的目標位置。
8. 如果你也想匯入附件，請切換**下載全部附件**選項。
9. 選取**匯入**，檢閱產生的範本並預覽從你的頁面擷取的範例。
10. 再次選取**匯入**並等待匯入完成。

![[Roam-Importer-importing.png]]

## 範本

使用[[匯入器模板|匯入器範本]]完整設定 Roam Research 資料的匯入方式。

![[匯入器模板#變數]]
