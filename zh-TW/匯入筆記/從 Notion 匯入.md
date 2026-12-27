---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian 讓你可以透過 [[匯入工具|匯入工具外掛程式]] 輕鬆地從 Notion 遷移資料。這會將你的 Notion 工作區轉換為耐用的 Markdown 檔案，你可以離線使用 Obsidian 和其他許多應用程式來存取這些檔案。

Obsidian 提供兩種匯入 Notion 資料的方式：

1. **Notion 帳號（推薦）** 直接連接到你的工作區，讓你保留資料庫和公式，這些會被轉換為 [[資料庫介紹|Bases]]。需要 Notion 整合權杖和網路連線。
2. **檔案匯入** 使用 Notion 的 `.zip` 匯出檔案。不會保留資料庫，但不需要 API 權杖或網路連線。

## 自訂匯入的頁面

兩種匯入方式都會在匯入開始前顯示預覽。你可以編輯產生的範本，或從儲存庫中選擇一個 Markdown 範本。封面和資料庫屬性名稱等設定會更新預覽中顯示的產生屬性。請參閱 [[匯入器模板]]。

## 從你的 Notion 帳號匯入

### 建立 Notion API 存取權杖

要透過 API 存取你的 Notion 資料，你需要一個存取權杖。此步驟大約需要兩分鐘完成。

權杖是一串通常以 `ntn_...` 開頭的長數字和字母字串，它將允許你從 Notion 下載資料。

1. 登入你的 [Notion Connections](https://app.notion.com/developers/connections) 儀表板。
2. 選擇**新增連線**。
	1. 為你的連線取一個名稱，例如「Personal」。可以使用任何名稱。
	2. 選擇**存取權杖**作為驗證方式。
	3. 在**可安裝於**選擇你想要匯出的工作區。

![[notion-integration.png#interface]]

3. 點擊**建立連線**。
4. 在**設定**分頁中，你可以在**存取權杖**欄位找到 API 權杖。
5. 選取**顯示**，然後選取**複製**。
6. 將權杖儲存到安全的地方，例如你的密碼管理器。

![[notion-token.png#interface]]

接下來，授予你的連線對你想要匯入的 Notion 頁面和資料庫的存取權限。

1. 前往你剛建立的連線的**內容存取權限**分頁。
2. 新增你想要匯入的頁面和資料庫。

![[notion-content.png#interface]]

現在你可以使用 Obsidian 匯入工具來轉換你的資料。

### 透過 API 匯入你的 Notion 資料

你需要官方的 Obsidian [[匯入工具]]外掛程式，你可以[在這裡安裝](obsidian://show-plugin?id=obsidian-importer)。

1. 開啟**[[設定]]**。
2. 前往**社群外掛程式**並[安裝匯入工具](obsidian://show-plugin?id=obsidian-importer)。
3. 啟用匯入工具外掛程式。
4. 在設定中或使用[[命令面板]]開啟匯入工具。
5. 在**檔案格式**下選取 **Notion (API)**
6. 在 **API 權杖**下，點擊**連結…**以新增一個密鑰。在 **ID** 中輸入名稱，例如 `notion`，在**密鑰**中貼上你從 Notion 取得的**存取權杖**。
7. 點擊**載入**以挑選你想要匯入的資料庫和頁面。
8. 檢視並編輯匯入選項。
9. 選取**匯入**以檢視產生的範本和頁面的預覽範例。
10. 再次選取**匯入**並等待匯入完成。

### 限制

> [!info] API 匯入是新功能
> Notion API 匯入工具是新功能。由於 Notion 工作區的複雜性，某些邊緣情況可能尚未被考慮到。如果你在轉換過程中遇到問題，請[提交錯誤回報](https://github.com/obsidianmd/obsidian-importer/issues)以便我們改進。

由於 Notion API 速率限制，匯入大型工作區可能需要相當長的時間。請耐心等待。

由於 Notion API 的限制，某些資料無法取得或無法轉換：

- 除了看板以外的資料庫檢視不會被匯入，且看板不會保留其篩選器、排序或子群組。
- 在以多選、人員或關聯屬性分組的看板上，具有多個值的卡片會被放入該值組合的單一直欄中。
- [連結資料來源](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases)不會被匯入：*「Notion 的 API 目前不支援連結資料來源。當與你的整合分享資料庫時，請確保它包含原始資料來源！」*
- `People` 函式：`name()` 和 `email()`
- `Text` 函式：`style()` 和 `unstyle()`

此外，匯入工具會進行以下變更：

- 沒有子頁面或資料庫的頁面將以 `[filename].md` 匯入，而非 `[filename]/[filename].md`。
- 資料庫始終以名為 `[database name]` 的資料夾表示，內含一個 `[database name].base` 檔案。該 Base 包含一個顯示所有屬性的表格檢視。在 Obsidian 1.14 及更新版本中，該 Base 也會為每個 Notion 看板提供一個[[看板檢視]]，按相同屬性分組。

## 匯入 Notion 檔案 (.zip)

檔案匯入是匯入 Notion 資料的替代方式。此方法不會保留資料庫，但不需要 API 權杖或網路連線。

### 從 Notion 匯出你的資料

要準備你的資料以進行匯入，你需要使用 Notion 的 HTML 匯出格式來匯出整個工作區。我們建議你不要使用 Notion 的 Markdown 匯出，因為它會遺漏重要資料。你必須擁有 Notion 工作區的管理員權限才能匯出所有工作區內容。

1. 前往 Notion 側邊欄頂部的**設定**。
2. 在**工作區**下選取**一般**。
3. 尋找並選取**匯出所有工作區內容**。
4. 在**匯出格式**下選取 **HTML**。
5. 挑選**包含所有內容**。
6. 啟用**為子頁面建立資料夾**。
7. 你將會透過電子郵件或直接在瀏覽器中收到一個 `.zip` 檔案。

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### 匯入你的 Notion .zip 檔案

你需要官方的 Obsidian [[匯入工具]]外掛程式，你可以[在這裡安裝](obsidian://show-plugin?id=obsidian-importer)。

1. 開啟**[[設定]]**。
2. 前往**社群外掛程式**並[安裝匯入工具](obsidian://show-plugin?id=obsidian-importer)。
3. 啟用匯入工具外掛程式。
4. 在設定中或使用[[命令面板]]開啟匯入工具。
5. 在**檔案格式**下選取 **Notion (.zip)**
6. 挑選包含你想要匯入的 Notion 檔案的 `.zip` 檔案。*建議一次匯入所有 Notion 資料，以便正確對應內部連結。*
7. _可選_，選取一個匯入用的資料夾。你的 Notion 頁面和資料庫將放在此資料夾內。
8. 啟用**將父頁面儲存在子資料夾中**以保留 Notion 結構。*請注意，在 Notion 中你可以在資料夾中撰寫內容，這在 Obsidian 中無法實現，這些頁面將作為資料夾下的子頁面新增。*
9. 選取**匯入**以檢視產生的範本和頁面的預覽範例。
10. 再次選取**匯入**並等待匯入完成。

### 疑難排解

如果你在從 Notion 匯入時遇到問題：

- 確保你在 Notion 中使用 **HTML** 作為匯出格式，**而非 Markdown**。
- 如果 Obsidian 在匯入過程中似乎凍結，請停用社群外掛程式後重試。

遇到其他問題？搜尋[匯入工具儲存庫](https://github.com/obsidianmd/obsidian-importer/issues)以查看其他人是否遇到過相同的問題。

#### 匯入大型工作區

如果你正在匯入包含數 GB 資料的工作區，從 Notion 匯出的檔案可能包含巢狀的 `.zip` 檔案。在這種情況下，你可能會看到類似以下的匯入錯誤訊息：

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

如果你看到此錯誤，可以先解壓縮從 Notion 取得的檔案，然後匯入巢狀的 `Export-{id}-Part-1.zip` 檔案。

## 範本

使用 [[匯入器模板|匯入工具範本]] 來完整設定你的 Notion 資料匯入方式。

![[匯入器模板#變數]]
