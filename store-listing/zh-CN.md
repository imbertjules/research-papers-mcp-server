# Title
Research MCP 服务器：PubMed、arXiv 与 ClinicalTrials.gov

## Short description
面向 Claude、ChatGPT、Cursor 等 AI 智能体的 MCP 服务器，直连 PubMed 论文（摘要与 MeSH）、arXiv 预印本及 ClinicalTrials.gov 临床试验，适用于文献综述、循证核查与生物制药竞争分析。

## Long description (README)

# Research MCP 服务器：PubMed、arXiv 与 ClinicalTrials.gov

为 AI 智能体（Claude、ChatGPT、Cursor 及任意 MCP 客户端）提供**对科学文献的直接访问**：PubMed 论文（结构化全文摘要与 MeSH 词）、arXiv 预印本（含 PDF 链接）、ClinicalTrials.gov 试验信息。适用于文献综述、循证核查、生物制药竞争情报与 AI 研究助手。

## Tools

| Tool | 返回内容 |
| --- | --- |
| `search_pubmed` | PMID、标题、完整（结构化）摘要、作者、期刊、日期、DOI、MeSH。支持完整 PubMed 查询语法与日期范围。 |
| `search_arxiv` | arXiv ID、标题、摘要、作者、分类、日期、DOI、PDF 链接。关键词或 arXiv 查询语法。 |
| `search_clinical_trials` | NCT ID、标题、状态、分期、病症、干预、申办方、入组人数、日期、地点、概要。可按病症、干预、状态筛选。 |

## Example prompts

- 「查找 PubMed 上关于司美格鲁肽与心血管结局的最近 10 篇论文，并总结结论。」
- 「检索增强生成（RAG）评估方面最新的 arXiv 预印本有哪些？」
- 「列出替尔泊肽正在招募的 III 期试验及其申办方。」

## Connect

在 MCP 客户端中添加以下 URL，并将 Apify API 令牌作为 Bearer 令牌：

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

或使用 Apify MCP 服务器：`https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`。

## Hosted or self-hosted

- **托管（最简单）：** 在 [Apify](https://apify.com/capable_coach/research-papers-mcp-server) 使用上述 URL。无需安装，按结果付费。
- **自托管：** 本仓库为 Apify Actor 完整源码（TypeScript，`/mcp` 上的 Streamable HTTP）。使用 `apify push` 部署到你自己的 Apify 账户。

### Claude Desktop / Cursor config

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

## Pricing

按结果付费，无订阅：

- PubMed 或 arXiv 每篇论文 $0.002
- 每项临床试验 $0.002

返回 10 篇论文的搜索费用为 $0.02。

## Data sources

仅使用官方公开 API：NCBI E-utilities（PubMed）、arXiv API、ClinicalTrials.gov API v2。无需 API 密钥。

需要批量导出？请参阅 [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper)、[arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) 与 [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper)。

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
