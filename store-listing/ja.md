# Title
Research MCP サーバー: PubMed、arXiv、ClinicalTrials.gov

## Short description
AIエージェント（Claude、ChatGPT、Cursor など）向け MCP サーバー。PubMed の抄録・MeSH、arXiv プレプリント、ClinicalTrials.gov の臨床試験に直接アクセス。文献レビュー、エビデンス確認、バイオ・製薬の競合分析に。

## Long description (README)

# Research MCP サーバー: PubMed、arXiv、ClinicalTrials.gov

AIエージェント（Claude、ChatGPT、Cursor、その他の MCP クライアント）に**科学文献への直接アクセス**を提供します。PubMed 論文（構造化された全文抄録と MeSH 用語）、arXiv プレプリント（PDF リンク付き）、ClinicalTrials.gov の試験情報。文献レビュー、エビデンスチェック、バイオ・製薬の競合インテリジェンス、AI リサーチアシスタント向けに構築されています。

## Tools

| Tool | 返却内容 |
| --- | --- |
| `search_pubmed` | PMID、タイトル、完全（構造化）抄録、著者、雑誌、日付、DOI、MeSH 用語。PubMed クエリ構文と日付範囲に対応。 |
| `search_arxiv` | arXiv ID、タイトル、抄録、著者、カテゴリ、日付、DOI、PDF リンク。キーワードまたは arXiv クエリ構文。 |
| `search_clinical_trials` | NCT ID、タイトル、ステータス、フェーズ、疾患、介入、スポンサー、登録数、日付、所在地、概要。疾患・介入・ステータスで絞り込み。 |

## Example prompts

- 「セマグルチドと心血管アウトカムに関する PubMed の直近 10 件を探し、所見を要約して。」
- 「検索拡張生成（RAG）の評価に関する arXiv の最新プレプリントは？」
- 「チルゼパチドの募集中の第 3 相試験とスポンサーを一覧にして。」

## Connect

MCP クライアントに次の URL を追加し、Apify API トークンを Bearer トークンとして指定してください。

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

または Apify MCP サーバーを利用: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`。

## Hosted or self-hosted

- **ホスト型（最も簡単）:** 上記 URL を [Apify](https://apify.com/capable_coach/research-papers-mcp-server) で利用。インストール不要、結果ごとの課金。
- **セルフホスト:** このリポジトリが Apify Actor の完全なソース（TypeScript、`/mcp` 上の Streamable HTTP）。`apify push` で自分の Apify アカウントにデプロイ。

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

結果ごとの課金、サブスクリプションなし:

- PubMed または arXiv の論文 1 件あたり $0.002
- 臨床試験 1 件あたり $0.002

10 件の論文が返る検索は $0.02。

## Data sources

公式の公開 API のみ: NCBI E-utilities（PubMed）、arXiv API、ClinicalTrials.gov API v2。API キーは不要。

一括エクスポートが必要な場合は [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper)、[arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper)、[ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper) を参照。

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
