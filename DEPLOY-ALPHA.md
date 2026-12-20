# 中正人生模擬器 Alpha 部署

## 本機驗收

在根目錄用 Node.js 24 執行 `node tools/build_alpha.cjs`。無需安裝 npm 套件或在雲端執行 Python。只用可信的遊戲原始檔建置。Excel、JSON 原稿及匯入工具留在原專案，更新事件後按原有匯入說明重新產生 JS，再重新建置。輸出為 dist，請勿在此放手動維護的檔案。

若測試環境已安裝 Playwright 和 Edge，可執行 `node tools/test_alpha.cjs`。它在本機回送介面提供 dist，模擬 vercel.json 的標頭，驗證遊戲、圖片、字型及私有路徑。雲端上線後仍須驗證實際 HTTP 標頭。

## 私人 GitHub 倉庫持續部署

1. 先確認擁有者、倉庫和 Vercel 團隊。已有遠端時，另行 clone 取得最新內容，比對組員的變更後才建立工作分支及 PR。切勿對未確認的遠端強制推送。若新建倉庫，選 Private。
2. 提交根目錄的網頁、樣式、遊戲 JS、必要 assets、tools/build_alpha.cjs、vercel.json、忽略規則及測試。以 git status 和 git diff --cached 審查內容。忽略檔對已追蹤檔案無效。不要提交私密資料、憑證、開發用文件或 dist。原始 JS 含資料來源註解及未上線內容，只供受信任的私人倉庫與建置環境使用。
3. 在 Vercel 新增 Project，僅授權需要的 GitHub 倉庫。根目錄選專案根，Framework Preset 選 Other。建置與輸出由 vercel.json 指定為 `node tools/build_alpha.cjs` 和 `dist`。選 Node.js 24.x。無需環境變數。
4. 在 Production 環境確認追蹤 main。dev 作為整合分支，推送產生 Preview，其他工作分支也可產生 Preview。先驗收 dev，再經 PR 合併至 main 觸發 Production。建議保護 main。Alpha 期間 main 仍有 noindex。
5. 在分享之前，確認 Deployment Protection 涵蓋要限制的網址，尤其是 Production 網域。noindex 只要求搜尋引擎不建立索引，無法阻止連結持有人讀取遊戲、圖片和前端資料。若需限人測試且方案不涵蓋正式網域，僅分享受保護的 Preview，避免公開發佈敏感內容。
6. 用未登入視窗檢查存取限制，再用測試帳號開啟首頁。確認回應有 X-Robots-Tag，檢查字型、圖鑑、作答、畢業和提前結局。私人資料路徑必須無法取得。不要用 robots.txt 全站阻擋爬蟲讀取 noindex。正式開放索引前同時移除 HTML robots、Vercel 標頭及建置檢查。

## 一次性測試包

alpha-release.zip 是當次快照，不會隨原始碼更新。解壓至空資料夾，僅包含 public 及獨立 vercel.json。已裝 Vercel CLI 時，在解壓後的根目錄執行 `vercel login`，再執行 `vercel` 部署 Preview。選擇正確團隊與獨立測試專案，使用 Other、無建置指令、輸出 public。此設定僅供該快照使用，不要覆蓋開發專案的 vercel.json。日後持續部署使用上面的 Git 流程。

## 後續擴充

目前沒有啟用 GA4、Supabase 或分析追蹤。未來將開發與正式環境分開，分析事件遵守同意及最少資料原則。私人後台須驗證身分及權限，資料庫啟用 RLS，服務端金鑰只存在受保護的伺服器環境，絕不寫入靜態檔案。