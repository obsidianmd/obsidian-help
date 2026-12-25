---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian 讓你可以透過 [[匯入工具|匯入工具外掛程式]] 輕鬆地從 Apple Notes 遷移筆記。這會將你的 Apple Notes 資料轉換為耐久的 Markdown 檔案，你可以在 Obsidian 及許多其他應用程式中使用。

目前，匯入工具僅支援在 macOS 上從 Apple Notes 遷移。尚不支援 iOS。

## 將 Apple Notes 資料匯入 Obsidian

你需要官方的 Obsidian [[匯入工具]]外掛程式，你可以[在此安裝](obsidian://show-plugin?id=obsidian-importer)。

1. 開啟**[[設定]]**。
2. 前往**社群外掛程式**並[安裝匯入工具](obsidian://show-plugin?id=obsidian-importer)。
3. 啟用匯入工具外掛程式。
4. 在設定中或使用[[命令面板]]開啟匯入工具。
5. 在**檔案格式**下挑選 **Apple Notes**。
6. 選取**匯入**。
7. 在出現的標題為 `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data` 的彈出視窗上選取**開啟**。
8. 檢查產生的範本，並預覽以你的筆記產生的範例。
9. 選取**匯入**並等待匯入完成。

## 自訂匯入的筆記

開始匯入前，匯入工具會根據你選取的 Apple Notes 筆記顯示預覽。你可以編輯產生的範本、屬性和筆記名稱，或從儲存庫中挑選 Markdown 範本。請參閱[[匯入器模板]]。

## 支援的內容

Obsidian 匯入工具外掛程式支援幾乎所有 Apple Notes 的內容類型。包括表格、圖片、繪圖、掃描件、PDF 以及 iOS 17 引入的連結。

> [!Warning]
> 受密碼保護的筆記已由 Apple 加密，因此必須先解鎖才能匯入。任何已鎖定的筆記將被跳過。

### 掃描件

Apple 會根據掃描件的建立方式以不同格式儲存。為了保留原始資料，這意味著它們的匯出方式也會不同。

* 在較舊版本的 macOS 或 iOS 上建立或檢視的掃描件，將匯出為一系列未裁剪的圖片。
* 在較新版本的 macOS 或 iOS 上建立或檢視的掃描件，通常會匯出為已裁剪的圖片。
* 使用 iOS 17 引入的功能編輯過的掃描件，通常會匯出為 PDF。

## 範本

使用[[匯入器模板]]來完整設定 Apple Notes 資料的匯入方式。

![[匯入器模板#變數]]

此外，Apple Notes 還提供以下變數。

| 變數 | 說明 |
| --- | --- |
| `{{isPinned}}` | 筆記是否已釘選。 |
