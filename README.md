# Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

Give your AI agent (Claude, ChatGPT, Cursor, any MCP client) **direct access to the scientific literature**: PubMed papers with full abstracts and MeSH terms, arXiv preprints with PDF links, and ClinicalTrials.gov studies. Built for literature reviews, evidence checks, competitive intelligence in pharma and biotech, and AI research assistants.

## Tools

| Tool | What it returns |
| --- | --- |
| `search_pubmed` | PMID, title, full (structured) abstract, authors, journal, date, DOI, MeSH terms. Full PubMed query syntax and date range. |
| `search_arxiv` | arXiv id, title, abstract, authors, categories, date, DOI, PDF link. Keywords or arXiv query syntax. |
| `search_clinical_trials` | NCT id, title, status, phases, conditions, interventions, sponsor, enrollment, dates, locations, summary. Filter by condition, intervention, status. |

## Example prompts

- "Find the 10 most recent PubMed papers on semaglutide and cardiovascular outcomes and summarise the findings."
- "What are the newest arXiv preprints on retrieval-augmented generation evaluation?"
- "List recruiting phase 3 trials for tirzepatide and who sponsors them."

## Connect

Add this URL to your MCP client, with your Apify API token as a Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Or use the Apify MCP server: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosted or self-hosted

- **Hosted (easiest):** use the URL above on [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Nothing to install, pay per result.
- **Self-hosted:** this repository is the full source of the Apify Actor (TypeScript, Streamable HTTP on `/mcp`). Deploy it to your own Apify account with `apify push`.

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

Pay per result, no subscription:

- $0.002 per paper (PubMed or arXiv)
- $0.002 per clinical trial

A search returning 10 papers costs $0.02.

## Data sources

Official public APIs only: NCBI E-utilities (PubMed), the arXiv API and the ClinicalTrials.gov API v2. No API key needed.

Need bulk exports instead? See [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) and [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
