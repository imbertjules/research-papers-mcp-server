# Title
Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

## Short description
Pelayan MCP untuk ejen AI (Claude, ChatGPT, Cursor): akses terus ke kertas PubMed dengan abstrak & MeSH, pracetak arXiv dan kajian klinikal ClinicalTrials.gov. Sesuai untuk ulasan literatur, semakan bukti dan risikan persaingan biotek/farma.

## Long description (README)

# Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

Berikan ejen AI anda (Claude, ChatGPT, Cursor, mana-mana klien MCP) **akses terus kepada literatur saintifik**: kertas PubMed (abstrak berstruktur penuh dan istilah MeSH), pracetak arXiv (pautan PDF), dan kajian ClinicalTrials.gov. Dibina untuk ulasan literatur, semakan bukti, risikan persaingan farmasi & biotek, dan pembantu penyelidikan AI.

## Tools

| Tool | Apa yang dikembalikan |
| --- | --- |
| `search_pubmed` | PMID, tajuk, abstrak (berstruktur) penuh, pengarang, jurnal, tarikh, DOI, MeSH. Sintaks pertanyaan PubMed penuh dan julat tarikh. |
| `search_arxiv` | id arXiv, tajuk, abstrak, pengarang, kategori, tarikh, DOI, pautan PDF. Kata kunci atau sintaks pertanyaan arXiv. |
| `search_clinical_trials` | id NCT, tajuk, status, fasa, keadaan, intervensi, penaja, pendaftaran, tarikh, lokasi, ringkasan. Tapis mengikut keadaan, intervensi, status. |

## Example prompts

- "Cari 10 kertas PubMed terbaharu tentang semaglutide dan hasil kardiovaskular, kemudian ringkaskan penemuan."
- "Apakah pracetak arXiv terbaharu tentang penilaian retrieval-augmented generation?"
- "Senaraikan ujian fasa 3 yang sedang merekrut untuk tirzepatide dan siapa penajanya."

## Connect

Tambah URL ini pada klien MCP anda, dengan token API Apify sebagai Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Atau gunakan pelayan Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosted or self-hosted

- **Dihoskan (paling mudah):** gunakan URL di atas di [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Tiada pemasangan, bayar setiap hasil.
- **Self-hosted:** repositori ini ialah sumber penuh Apify Actor (TypeScript, Streamable HTTP pada `/mcp`). Deploy ke akaun Apify anda dengan `apify push`.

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

Bayar setiap hasil, tiada langganan:

- $0.002 setiap kertas (PubMed atau arXiv)
- $0.002 setiap kajian klinikal

Carian yang mengembalikan 10 kertas berharga $0.02.

## Data sources

API awam rasmi sahaja: NCBI E-utilities (PubMed), API arXiv dan ClinicalTrials.gov API v2. Tiada kunci API diperlukan.

Perlu eksport pukal? Lihat [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) dan [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
