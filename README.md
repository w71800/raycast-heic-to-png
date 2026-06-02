# HEIC to PNG

[繁體中文](#繁體中文) · [English](#english)

---

## 繁體中文

將 HEIC / HEIF 圖片批次轉換為 PNG，並儲存至「下載項目」資料夾。此為 [Raycast](https://www.raycast.com/) extension，僅支援 **macOS**。

### 功能

- 一次轉換多張 `.heic`、`.heif` 圖片
- 輸出至 `~/Downloads`（下載項目）
- 檔名與原檔相同，副檔名改為 `.png`；若檔名已存在，會自動加上 `(1)`、`(2)` 等
- 使用 macOS 內建 `sips` 轉換，無需額外安裝轉檔工具
- 支援從 Finder 預先選取檔案，或使用表單內的檔案選擇器加入圖片

### 使用方式

1. 在 Raycast 搜尋 **「HEIC 轉 PNG」** 並開啟指令
2. 加入要轉換的圖片（擇一即可）：
   - 先在 **Finder** 選取 HEIC 檔案，再開啟此指令（會自動帶入）
   - 在表單中使用 **檔案選擇器** 加入一張或多張圖片
3. 按 **Enter** 或點選「轉換為 PNG」
4. 轉換完成後會顯示通知，並自動開啟「下載項目」資料夾

### 開發

```bash
npm install
npm run dev
```

其他指令：

| 指令 | 說明 |
|------|------|
| `npm run build` | 建置 extension |
| `npm run lint` | 檢查程式碼風格 |
| `npm run fix-lint` | 自動修正 lint 問題 |
| `npm run publish` | 發佈至 Raycast Store |

### 系統需求

- macOS
- [Raycast](https://www.raycast.com/)

---

## English

Batch-convert HEIC / HEIF images to PNG and save them to your **Downloads** folder. A [Raycast](https://www.raycast.com/) extension for **macOS** only.

### Features

- Convert multiple `.heic` and `.heif` files at once
- Output to `~/Downloads`
- Same base filename with a `.png` extension; duplicates get `(1)`, `(2)`, etc.
- Uses the built-in macOS `sips` tool—no extra converters required
- Pre-fill files from Finder selection, or add images via the form file picker

### Usage

1. Open Raycast and run **「HEIC 轉 PNG」**
2. Add images to convert (either method works):
   - Select HEIC files in **Finder** first, then run the command (paths are pre-filled)
   - Use the **file picker** in the form to add one or more images
3. Press **Enter** or click **「轉換為 PNG」**
4. When done, you’ll see a notification and the **Downloads** folder opens automatically

### Development

```bash
npm install
npm run dev
```

Other commands:

| Command | Description |
|---------|-------------|
| `npm run build` | Build the extension |
| `npm run lint` | Run linters |
| `npm run fix-lint` | Auto-fix lint issues |
| `npm run publish` | Publish to the Raycast Store |

### Requirements

- macOS
- [Raycast](https://www.raycast.com/)
