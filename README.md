# 百年院慶網站 — 版面示意站（非官方）

> **非中央研究院官方網站，與中央研究院無關。** 這是個人的前端技術練習：只示範「一個院慶網站可能長怎樣」的版面與內容架構。站內所有文字、年份、數據、名單、活動、消息、商品皆為**示意**，多為虛構或簡化，**請勿引用、轉載或當作官方資訊**。照片多以示意框（灰底斜紋）呈現；歷史照片版權屬原提供單位。

依某份「網站初步架構」草稿搭建，示範版面與內容架構。院慶日參考日期：2028 年 6 月 9 日（中研院 1928-06-09 創立）。首頁主視覺為倒數計時 + YouTube 背景影片（採用中研院公開的官方簡介影片）。

## 頁面

| 檔案 | 內容 |
|---|---|
| `index.html` | 首頁：倒數、形象影片、你所不知道的中研院／百大貢獻、中研人的故事、最新消息 |
| `events.html` | 100 週年系列活動（時間軸／區塊） |
| `chronicle.html` | 百年大事記 1928→2028，**每 10 年一段的摺疊區塊**，可展開看事件與照片 |
| `contributions.html` | 百大貢獻（可依三大學組篩選） |
| `centennial.html` | 百年中研：院長的話／院史電子書／三大學組／歷任院長／影音 |
| `campus.html` | 百年院區（捲動敘事 + 互動地圖 placeholder） |
| `links.html` | 相關連結：科普推廣／院區開放／唐獎 |
| `gifts.html` | 百年禮品：簡介與訂購 |

## 技術

- **無框架**：純靜態 HTML + 一支共用 `css/style.css` + 一支共用 `js/site.js`
  （動態產生頁首／頁尾、倒數、捲動揭示、行動選單、捲動進度）。
- CDN 函式庫：GSAP + ScrollTrigger、Lenis、Swiper、Google Fonts（Noto Serif / Sans TC）。
- 首頁主視覺為 YouTube 背景影片（`QBqknUQoz4s`，靜音，只循環 1:02 到影片結束），使用 YouTube IFrame API；
  以 `file://` 直接開啟時會降級為靜態圖（YouTube 需要 http 網域）。

## 內容與素材

- 站內文字、年份、數據、消息、商品與價格**多為示意**；院史部分年代已簡化，正式內容以中研院公告為準。
- 歷任院長：蔡元培～陳建仁（第 13 任，2026-06 接任）。
- 「最新消息」擷取自中研院官網新聞（`www.sinica.edu.tw`）作為示意。
- `chronicle.html` / `campus.html` 的歷史照片與「看更多」連往中研院自建的
  **「院區70週年影像展」**（`anniversary.sec.sinica.edu.tw/tpe70/`），依年代對應各分頁。
- `../assets/img/history`、`../assets/img/presidents`：專案既有素材。
- `yunrudu.github.io/openhouse-demo/assets/*`：沿用作為版面示意圖，正式上線前應替換為具授權之圖庫。

## 本機預覽

```bash
# 於專案根目錄（centennial-site 的上一層）
python -m http.server 8099
# 開 http://localhost:8099/centennial-site/index.html
```

## 部署

`centennial-site/` 為靜態檔，可直接放 GitHub Pages / Netlify / Cloudflare Pages 或自架 nginx。
若沿用 `../assets`，部署時需一併帶上 `assets/`（或改為站內相對路徑）。
