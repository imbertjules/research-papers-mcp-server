# Title
Research MCP 伺服器：PubMed、arXiv 與 ClinicalTrials

## Short description
供 Claude、ChatGPT、Cursor 等 AI 代理人使用的 MCP 伺服器，直接存取 PubMed 論文（摘要與 MeSH）、arXiv 預印本及 ClinicalTrials.gov 臨床試驗，適合文獻回顧、證據查核與生技製藥競爭分析。

## Long description (README)

# Research MCP 伺服器：PubMed、arXiv 與 ClinicalTrials.gov

讓 AI 代理人（Claude、ChatGPT、Cursor 及任何 MCP 用戶端）**直接存取科學文獻**：PubMed 論文（完整的結構化摘要與 MeSH）、arXiv 預印本（含 PDF 連結）以及 ClinicalTrials.gov 研究。專為文獻回顧、證據查核、生技製藥競爭情報與 AI 研究助理而打造。

## 工具

| 工具 | 回傳內容 |
| --- | --- |
| `search_pubmed` | PMID、標題、完整（結構化）摘要、作者、期刊、日期、DOI、MeSH。支援完整 PubMed 查詢語法與日期區間。 |
| `search_arxiv` | arXiv ID、標題、摘要、作者、分類、日期、DOI、PDF 連結。關鍵字或 arXiv 查詢語法。 |
| `search_clinical_trials` | NCT ID、標題、狀態、期別、疾病、介入、試驗委託者、收案人數、日期、地點、概要。可依疾病、介入、狀態篩選。 |

## 範例提示

- 「找出 PubMed 上關於司美格魯肽與心血管結果的最新 10 篇論文，並摘要重點。」
- 「檢索增強生成（RAG）評估方面，最新的 arXiv 預印本有哪些？」
- 「列出替爾泊肽仍在收案的第三期試驗及其試驗委託者。」

## 連線

在 MCP 用戶端加入下列 URL，並以 Apify API 權杖作為 Bearer 權杖：

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

或使用 Apify MCP 伺服器：`https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`。

## 託管或自架

- **託管（最簡單）：** 在 [Apify](https://apify.com/capable_coach/research-papers-mcp-server) 使用上方 URL。無需安裝，按結果計費。
- **自架：** 此儲存庫是 Apify Actor 的完整原始碼（TypeScript，`/mcp` 上的 Streamable HTTP）。以 `apify push` 部署到您自己的 Apify 帳戶。

### Claude Desktop / Cursor 設定

```json
{
  "mcpServers": {
    "research-papers-mcp-server": {
      "url": "https://capable-coach--research-papers-mcp-server.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

## 價格

按結果計費，無訂閱：

- PubMed 或 arXiv 每篇論文 $0.002
- 每項臨床試驗 $0.002

回傳 10 篇論文的搜尋費用為 $0.02。

## 資料來源

僅使用官方公開 API：NCBI E-utilities（PubMed）、arXiv API、ClinicalTrials.gov API v2。無需 API 金鑰。

需要大量匯出？請參閱 [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper)、[arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) 與 [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper)。

由 Jules Imbert 維護。有問題或想法？請在此儲存庫開啟 issue。
