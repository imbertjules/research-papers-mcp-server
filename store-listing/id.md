# Title
Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

## Short description
Server MCP untuk agen AI (Claude, ChatGPT, Cursor): akses langsung ke makalah PubMed dengan abstrak & MeSH, pracetak arXiv, dan uji klinis ClinicalTrials.gov. Untuk tinjauan literatur, cek bukti, dan intelijen kompetitif biotek/farma.

## Long description (README)

# Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

Berikan agen AI Anda (Claude, ChatGPT, Cursor, klien MCP apa pun) **akses langsung ke literatur ilmiah**: makalah PubMed (abstrak terstruktur penuh dan istilah MeSH), pracetak arXiv (tautan PDF), dan studi ClinicalTrials.gov. Dibangun untuk tinjauan literatur, pemeriksaan bukti, intelijen kompetitif farmasi & biotek, dan asisten riset AI.

## Tools

| Tool | Yang dikembalikan |
| --- | --- |
| `search_pubmed` | PMID, judul, abstrak (terstruktur) lengkap, penulis, jurnal, tanggal, DOI, MeSH. Sintaks kueri PubMed penuh dan rentang tanggal. |
| `search_arxiv` | id arXiv, judul, abstrak, penulis, kategori, tanggal, DOI, tautan PDF. Kata kunci atau sintaks kueri arXiv. |
| `search_clinical_trials` | id NCT, judul, status, fase, kondisi, intervensi, sponsor, enrolmen, tanggal, lokasi, ringkasan. Filter menurut kondisi, intervensi, status. |

## Example prompts

- «Cari 10 makalah PubMed terbaru tentang semaglutide dan hasil kardiovaskular, lalu ringkas temuannya.»
- «Apa pracetak arXiv terbaru tentang evaluasi retrieval-augmented generation?»
- «Daftarkan uji fase 3 yang masih merekrut untuk tirzepatide beserta sponsornya.»

## Connect

Tambahkan URL ini ke klien MCP Anda, dengan token API Apify sebagai Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Atau gunakan server Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hosted or self-hosted

- **Dihost (paling mudah):** gunakan URL di atas di [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Tanpa instalasi, bayar per hasil.
- **Self-hosted:** repositori ini adalah sumber lengkap Apify Actor (TypeScript, Streamable HTTP di `/mcp`). Deploy ke akun Apify Anda dengan `apify push`.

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

Bayar per hasil, tanpa langganan:

- $0.002 per makalah (PubMed atau arXiv)
- $0.002 per uji klinis

Pencarian yang mengembalikan 10 makalah biayanya $0.02.

## Data sources

Hanya API publik resmi: NCBI E-utilities (PubMed), arXiv API, dan ClinicalTrials.gov API v2. Tidak perlu kunci API.

Butuh ekspor massal? Lihat [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper), dan [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Maintained by Jules Imbert. Questions or ideas? Open an issue in this repository.
