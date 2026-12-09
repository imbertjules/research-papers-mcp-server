# Title
Pelayan MCP penyelidikan: PubMed, arXiv dan ClinicalTrials

## Short description
Pelayan MCP untuk ejen AI (Claude, ChatGPT, Cursor): akses terus ke kertas PubMed dengan abstrak & MeSH, pracetak arXiv dan kajian klinikal ClinicalTrials.gov. Sesuai untuk ulasan literatur, semakan bukti dan risikan persaingan biotek/farma.

## Long description (README)

# Pelayan MCP penyelidikan: PubMed, arXiv dan ClinicalTrials.gov

Berikan ejen AI anda (Claude, ChatGPT, Cursor atau mana-mana klien MCP) **akses terus kepada literatur saintifik**: kertas PubMed dengan abstrak berstruktur penuh dan istilah MeSH, pracetak arXiv dengan pautan PDF, serta kajian ClinicalTrials.gov. Dibina untuk ulasan literatur, semakan bukti, risikan persaingan dalam farmasi dan biotek, serta pembantu penyelidikan AI.

## Alat

| Alat | Apa yang dikembalikan |
| --- | --- |
| `search_pubmed` | PMID, tajuk, abstrak (berstruktur) penuh, pengarang, jurnal, tarikh, DOI, MeSH. Sintaks pertanyaan PubMed penuh dan julat tarikh. |
| `search_arxiv` | id arXiv, tajuk, abstrak, pengarang, kategori, tarikh, DOI, pautan PDF. Kata kunci atau sintaks pertanyaan arXiv. |
| `search_clinical_trials` | ID NCT, tajuk, status, fasa, penyakit, intervensi, penaja, bilangan peserta, tarikh, lokasi, ringkasan. Tapis mengikut penyakit, intervensi dan status. |

## Contoh arahan

- "Cari 10 kertas PubMed terbaharu tentang semaglutide dan hasil kardiovaskular, kemudian ringkaskan penemuan."
- "Apakah pracetak arXiv terbaharu tentang penilaian retrieval-augmented generation?"
- "Senaraikan ujian fasa 3 yang sedang merekrut untuk tirzepatide dan siapa penajanya."

## Sambung

Tambah URL ini pada klien MCP anda, dengan token API Apify sebagai Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Atau gunakan pelayan Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Dihoskan atau di akaun anda

- **Dihoskan (paling mudah):** gunakan URL di atas di [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Tiada pemasangan, bayar setiap hasil.
- **Di akaun anda:** repositori ini ialah kod sumber penuh Apify Actor (TypeScript, Streamable HTTP pada `/mcp`). Terbitkan ke akaun Apify anda dengan `apify push`.

### Konfigurasi Claude Desktop / Cursor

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

## Harga

Bayar setiap hasil, tiada langganan:

- $0.002 setiap kertas (PubMed atau arXiv)
- $0.002 setiap kajian klinikal

Carian yang mengembalikan 10 kertas berharga $0.02.

## Sumber data

API awam rasmi sahaja: NCBI E-utilities (PubMed), API arXiv dan ClinicalTrials.gov API v2. Tiada kunci API diperlukan.

Perlu eksport pukal? Lihat [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) dan [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Diselenggara oleh Jules Imbert. Ada soalan atau idea? Buka isu dalam repositori ini.
