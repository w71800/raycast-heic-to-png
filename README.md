# HEIC Converter

[繁體中文](#繁體中文) · [English](#english)

---

## 繁體中文

將 HEIC / HEIF 圖片批次轉換為 **JPEG**（預設）或 **PNG**，並儲存至「下載項目」。此為 [Raycast](https://www.raycast.com/) extension，僅支援 **macOS**。

### 功能

- 一次轉換多張 `.heic`、`.heif` 圖片
- **預設輸出 JPEG**，檔案大小遠小於 PNG，適合一般照片分享
- 可在偏好設定調整 **JPEG 品質**（75–95）或改為 **PNG**（無損、檔案較大）
- 輸出至 `~/Downloads`（下載項目）
- 檔名與原檔相同；若檔名已存在，會自動加上 `(1)`、`(2)` 等
- 使用 macOS 內建 `sips` 轉換，無需額外安裝轉檔工具
- 支援從 Finder 預先選取檔案，或使用表單內的檔案選擇器

### 使用方式

1. 在 Raycast 搜尋 **「Convert HEIC Images」** 並開啟指令
2. （建議）在 **Raycast → Extensions → HEIC Converter → Preferences** 設定輸出格式與 JPEG 品質
3. 加入要轉換的圖片：
   - 先在 **Finder** 選取 HEIC 檔案，再開啟此指令（會自動帶入）
   - 或在表單中使用 **檔案選擇器**
4. 按 **Enter** 或點選「Convert to JPEG」（依目前格式顯示）
5. 轉換完成後會顯示通知，並自動開啟「下載項目」

### 偏好設定

| 選項 | 說明 | 預設 |
|------|------|------|
| Output Format | JPEG（較小）或 PNG（無損、較大） | JPEG |
| JPEG Quality | 僅在輸出 JPEG 時生效；愈高畫質愈好、檔案愈大 | 90 — High |

### 開發

```bash
npm install
npm run dev
```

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

Batch-convert HEIC / HEIF images to **JPEG** (default) or **PNG**, and save them to **Downloads**. A [Raycast](https://www.raycast.com/) extension for **macOS** only.

### Features

- Convert multiple `.heic` and `.heif` files at once
- **JPEG by default** — much smaller than PNG, ideal for photos
- Adjust **JPEG quality** (75–95) or switch to **PNG** (lossless, larger files) in preferences
- Output to `~/Downloads`
- Same base filename; duplicates get `(1)`, `(2)`, etc.
- Uses the built-in macOS `sips` tool — no extra converters required
- Pre-fill files from Finder, or use the form file picker

### Usage

1. Open Raycast and run **「Convert HEIC Images」**
2. (Recommended) Set **Output Format** and **JPEG Quality** under **Raycast → Extensions → HEIC Converter → Preferences**
3. Add images:
   - Select HEIC files in **Finder** first, then run the command, or
   - Use the **file picker** in the form
4. Press **Enter** or click **「Convert to JPEG」** (label follows your format setting)
5. When done, you’ll see a notification and **Downloads** opens automatically

### Preferences

| Option | Description | Default |
|--------|-------------|---------|
| Output Format | JPEG (smaller) or PNG (lossless, larger) | JPEG |
| JPEG Quality | Applies only to JPEG; higher = sharper and larger files | 90 — High |

### Development

```bash
npm install
npm run dev
```

| Command | Description |
|---------|-------------|
| `npm run build` | Build the extension |
| `npm run lint` | Run linters |
| `npm run fix-lint` | Auto-fix lint issues |
| `npm run publish` | Publish to the Raycast Store |

### Requirements

- macOS
- [Raycast](https://www.raycast.com/)
