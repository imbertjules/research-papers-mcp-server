![Research Papers MCP icon](icon.png)

[![research-papers-mcp-server MCP server](https://glama.ai/mcp/servers/imbertjules/research-papers-mcp-server/badge)](https://glama.ai/mcp/servers/imbertjules/research-papers-mcp-server)

Give an AI client **direct access to the scientific literature**: PubMed papers with full abstracts and MeSH terms, arXiv preprints with PDF links, and ClinicalTrials.gov studies. The server speaks **Streamable HTTP** MCP. It is meant for literature reviews, evidence checks, and research assistants in biomedicine, pharma, and computer science.

Official public APIs only: [NCBI E-utilities](https://www.ncbi.nlm.nih.gov/books/NBK25501/) (PubMed), the [arXiv API](https://info.arxiv.org/help/api/index.html), and the [ClinicalTrials.gov API v2](https://clinicaltrials.gov/data-api/api). No separate NCBI or arXiv key is required. Calls to the hosted server use an Apify API token.

## What does this MCP server do?

It exposes three search tools to any MCP client (Claude, Cursor, VS Code, ChatGPT, and others). It does not browse the web, log into journals, or download paywalled PDFs. PubMed and ClinicalTrials.gov return the public record. arXiv returns the preprint record and a PDF link when arXiv has one.

| Tool | What it returns |
| --- | --- |
| `search_pubmed` | PMID, title, structured abstract, authors, journal, date, DOI, MeSH terms. Full PubMed query syntax and an optional publication-date range. |
| `search_arxiv` | arXiv id, title, abstract, authors, categories, date, DOI, PDF link. Keywords or arXiv query syntax. |
| `search_clinical_trials` | NCT id, title, status, phases, conditions, interventions, sponsor, enrollment, dates, up to 10 locations, brief summary. Filter by free text, condition, intervention, and status. |

Each call returns at most 50 records. `tools/list` does not create a charge. A search that returns nothing is not charged. On the hosted Actor, one returned paper or preprint is one `paper` event and one returned study is one `clinical-trial` event.

## Why use it?

- Citations come back as structured fields (PMID, DOI, NCT id, URL), so the client can quote a real record instead of a guessed reference.
- PubMed queries can use the usual field tags, for example `GLP-1[tiab] AND obesity[mh]`.
- arXiv accepts plain keywords or a query such as `cat:cs.CL AND ti:retrieval`.
- Trial search can be limited to statuses such as `RECRUITING` or `COMPLETED`.
- The hosted URL needs no install. A copy of this repository can be deployed to another Apify account.

Example prompts:

- Find the 10 most recent PubMed papers on semaglutide and cardiovascular outcomes and summarise the findings.
- What are the newest arXiv preprints on retrieval-augmented generation evaluation?
- List recruiting phase 3 trials for tirzepatide and name the sponsors.

## How to connect

Hosted endpoint (Streamable HTTP):

```text
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

The username is hyphenated in that host (`capable-coach`) and underscored in the Actor id (`capable_coach`). Send the Apify token on every request:

```http
Authorization: Bearer YOUR_APIFY_TOKEN
```

Create a token in the Apify Console under Settings → API & Integrations. The platform checks the token and removes it before the request reaches this code. Prefer a scoped token. A restricted-access token does not work with Apify Server Actors. Putting the token in a query string also works and is easier to leak; use the header.

Cursor, Claude Desktop, and other clients that use `mcpServers`:

```json
{
  "mcpServers": {
    "research-papers": {
      "url": "https://capable-coach--research-papers-mcp-server.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

VS Code (`.vscode/mcp.json`), which uses `servers` and an explicit transport:

```json
{
  "servers": {
    "research-papers": {
      "type": "http",
      "url": "https://capable-coach--research-papers-mcp-server.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

The same Actor is also reachable through the Apify MCP gateway. Use the underscored username in that URL:

```text
https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server
```

Nothing else has to be installed for the hosted server. To run a copy on your own Apify account, clone this repository and deploy it with `apify push`. Do not push over the published Actor while it is in moderation.

`server.json` is the official MCP Registry manifest (remote Streamable HTTP, no npm package). `smithery.yaml` points Smithery at the same hosted URL and asks for the Apify token. `glama.json` names the GitHub maintainer. Prepared directory copy, in English and French, is in `listings/`. None of those files publish the server by themselves.

## Pricing

Hosted use is pay per result, not a subscription. Prices below match `.actor/pay_per_event.json`:

| Event | When it is charged | Price |
| --- | --- | --- |
| `paper` | One PubMed paper or one arXiv preprint actually returned | $0.002 |
| `clinical-trial` | One ClinicalTrials.gov study actually returned | $0.002 |

A search that returns 10 papers costs $0.02. If a pay-per-event budget covers fewer records than the search found, the tool returns only the records that were charged.

## Input

Normal MCP use has no Actor input. Leave the input empty so the standby server stays up and serves `/mcp`.

The optional `selfTest` string is a one-shot health check. When it is set, the process queries PubMed, arXiv, and ClinicalTrials.gov once, writes the samples to the dataset, and exits. It does not start the MCP port. See the Actor input tab for the field. Leave it empty for clients.

## Output

Tool results are JSON, both as text and as MCP structured content. A PubMed or arXiv result looks like this (fields that are missing on the record are null or omitted):

```json
{
  "totalMatches": 1284,
  "returned": 1,
  "papers": [
    {
      "source": "pubmed",
      "id": "12345678",
      "title": "Example article title",
      "abstract": "Background: ...",
      "authors": ["Ada Lovelace", "Alan Turing"],
      "journal": "Example Journal",
      "published": "2024 Jan 15",
      "doi": "10.1000/example",
      "meshTerms": ["Obesity"],
      "url": "https://pubmed.ncbi.nlm.nih.gov/12345678/"
    }
  ]
}
```

For PubMed, `published` is the electronic publication date when PubMed has one, because that is the date the publication-date filter uses. If the journal issue date is different (a later print issue, sometimes the next year), it is in `journalDate`. arXiv items use `"source": "arxiv"`, an arXiv id, `categories`, and `pdfUrl`. Trial items are under `trials` and use `nctId`, `status`, `phases`, `conditions`, `interventions`, `sponsor`, `enrollment`, dates, `locations`, `briefSummary`, and `url`.

The `selfTest` path writes those samples to the run dataset, which can be downloaded as JSON, CSV, Excel, or HTML from the Apify run.

## Data sources

Records are fetched live from the public APIs above. This server does not keep its own copy of PubMed, arXiv, or ClinicalTrials.gov.

Author names, affiliations, investigator sites, and sponsor names can be personal data. They are part of the public scientific record. Use them for a real literature or trial question, and follow the rules that apply to you (including the GDPR where it applies). Do not use the tools to build a private contact list.

NCBI asks callers to send a tool name and to stay under a few requests per second when no NCBI API key is set. This server sends `tool=apify-research-mcp`. It is not a bulk export pipeline. For large dumps, use the companion Actors: [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper), and [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

## FAQ

**Which transport is this?** Streamable HTTP at `/mcp`. It is not legacy SSE. `GET` and `DELETE` on `/mcp` return 405; clients send JSON-RPC with `POST`.

**Does `tools/list` need a working NCBI or arXiv call?** No. Listing tools does not call those APIs and does not charge. Searching does.

**Where is the token read in this repository?** It is not. Apify checks `Authorization` on the hosted URL before the process sees the request.

**Who maintains it?** Jules Imbert. Questions and ideas: open an issue on the [GitHub repository](https://github.com/imbertjules/research-papers-mcp-server). The source is MIT licensed.

## Try it on Glama

This server is listed on [Glama](https://glama.ai/mcp/servers/imbertjules/research-papers-mcp-server). There you can browse its tools, check its quality score, and test it online with MCP Inspector before installing it.
