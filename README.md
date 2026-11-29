# 🧠 HEART-LAB｜心動研究所

**THE PSYCHOLOGY OF FANDOM｜從心理學看追星文化**

> 我們為什麼會對一個可能永遠不認識自己的人，產生這麼多情感？

HEART-LAB 是一份以心理學研究為基礎、以 K-pop 粉絲文化為主要案例的入門知識 Wiki。內容探索喜歡偶像的心理機制、擬社會互動、粉絲認同與社群歸屬、FoMO、收藏消費，以及健康追星與心理界線。

## 最終成果與進度

- 正式研究來源：**13 筆（S001–S013）**
- 全文已核對：**12 筆**
- 全文已取得、核心章節已核對：**1 筆（S003）**
- Wiki 知識頁：**11 頁**
- 已建立：概念關係圖、知識地圖、來源對照、教學大綱與品質查核紀錄。
- 教學 HTML：**18 頁**，包含投影片導覽、章節跳轉、互動測驗、研究判讀與反思欄位。
- 使用者已回報 Chrome、Edge 均可完整操作 18 頁，兩者 Console 均未看到紅色錯誤。
- 內容修訂後，已重新核對第 4、5、7、10、12、13 頁與 Wiki／來源對應。

## 直接查看成果

- **教學 HTML 簡報：** https://tina710526.github.io/HEART-LAB/#slide-1
- **互動式知識地圖（V2 開發分支）：** [knowledge-map.html](knowledge-map.html)，可點選 A–I 節點查看概念摘要、研究線索、閱讀限制、Wiki 與來源卡。
- **GitHub Repository：** https://github.com/Tina710526/HEART-LAB
- **Wiki 知識頁：** [02_KNOWLEDGE](02_KNOWLEDGE/)
- **最終繳交導覽：** [SUBMISSION_GUIDE.md](SUBMISSION_GUIDE.md)

## V2 改版成果（開發中）

- [Wiki 知識庫導覽](02_KNOWLEDGE/README.md)：依五個章節整理 11 頁知識頁。
- [研究來源索引](01_SOURCES/README.md)：集中查找 S001–S013，查看研究類型、樣本與限制。
- [V2 升級紀錄](07_ASSIGNMENT/V2_UPGRADE_PLAN.md)：記錄改版目標、檔案變更與待驗證項目。
- [AI 工作流程提示詞工具包](07_ASSIGNMENT/AI_WORKFLOW_PROMPT_KIT.md)：整理 Ingest、討論、生成、反向查核與 HTML 測試提示詞。
- [研究追溯表](05_QUALITY_CONTROL/TRACEABILITY_MATRIX.md)：對照 13 筆來源、11 頁 Wiki 與 18 頁簡報。
- [V2 實際執行紀錄](07_ASSIGNMENT/V2_EXECUTION_LOG.md)：記錄每項改版與靜態檢查結果。
- V2 目前位於獨立開發分支 `heart-lab-v2-upgrade`，尚未合併至 main，也尚未部署到正式 Pages 網站。互動知識地圖已完成開發分支檔案，需待分支預覽／部署後再做瀏覽器實測。

## 專案資料導覽

| 目錄／文件 | 內容 |
|---|---|
| [00_PROJECT](00_PROJECT/) | 專案規則、研究範圍、名詞表 |
| [01_SOURCES](01_SOURCES/) | S001–S013 研究來源紀錄 |
| [02_KNOWLEDGE](02_KNOWLEDGE/) | 11 頁主題 Wiki 知識頁 |
| [04_KNOWLEDGE_GRAPH](04_KNOWLEDGE_GRAPH/) | 概念關係圖、知識地圖 |
| [05_QUALITY_CONTROL](05_QUALITY_CONTROL/) | Ingest、來源查核、教學內容查核、HTML QA、研究追溯表 |
| [06_TEACHING_OUTLINE](06_TEACHING_OUTLINE/) | 學習目標、簡報結構、HTML 規格 |
| [07_ASSIGNMENT](07_ASSIGNMENT/) | Loop／Graph 執行紀錄、LLM 討論與修訂紀錄 |
| [index.html](index.html) | 18 頁互動式教學簡報 |
| [knowledge-map.html](knowledge-map.html) | A–I 互動知識地圖 |
| [knowledge-map.js](knowledge-map.js)／[knowledge-map.css](knowledge-map.css) | 知識節點資料、互動與版面樣式 |

## 研究原則

追星不等於不理性，也不應直接被視為心理問題。本專案同時呈現追星可能帶來的快樂、支持與歸屬，也討論可能出現的焦慮、群體壓力與消費風險。所有內容盡量區分研究證據、合理推論與生活化教學情境。

## 重要查核提醒

- S003 已取得完整論文，但本專案只核對與 Wiki 主張直接相關的核心章節，不列入「全文已核對」。
- 一般心理學／媒體研究不等於 K-pop 專屬研究。
- 問卷相關與中介模型不直接證明因果。
- 質性研究的少數受訪者不代表所有粉絲。
- S012 自我控制交互作用係數與作者文字解讀存在疑點，專案保留此限制，不寫成確定結論。
- 瀏覽器測試是使用者實際操作回報，不宣稱為自動化測試。

## 核心紀錄

- [文獻匯入與知識頁對照](05_QUALITY_CONTROL/INGEST_REPORT.md)
- [知識地圖](04_KNOWLEDGE_GRAPH/KNOWLEDGE_MAP.md)
- [概念關係](04_KNOWLEDGE_GRAPH/CONCEPT_RELATIONS.md)
- [教學內容查核](05_QUALITY_CONTROL/TEACHING_CONTENT_CHECK.md)
- [HTML 實作與測試紀錄](05_QUALITY_CONTROL/HTML_IMPLEMENTATION_QA.md)
- [LLM Wiki 建置與 Loop／Graph 執行紀錄](07_ASSIGNMENT/LLM_WIKI_WORKFLOW.md)
- [LLM 討論、Wiki 生成與查核紀錄](07_ASSIGNMENT/LLM_DISCUSSION_AND_GENERATION_LOG.md)
