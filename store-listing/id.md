# Title
Server MCP penelitian: PubMed, arXiv, dan ClinicalTrials

## Short description
Server MCP untuk agen AI (Claude, ChatGPT, Cursor): akses langsung ke makalah PubMed dengan abstrak & MeSH, pracetak arXiv, dan uji klinis ClinicalTrials.gov. Untuk tinjauan literatur, cek bukti, dan intelijen kompetitif biotek/farma.

## Long description (README)

# Server MCP penelitian: PubMed, arXiv, dan ClinicalTrials.gov

Berikan agen AI Anda (Claude, ChatGPT, Cursor, atau klien MCP apa pun) **akses langsung ke literatur ilmiah**: makalah PubMed dengan abstrak terstruktur lengkap dan istilah MeSH, pracetak arXiv dengan tautan PDF, serta studi ClinicalTrials.gov. Dibuat untuk tinjauan literatur, pemeriksaan bukti, intelijen kompetitif di farmasi dan biotek, serta asisten riset AI.

## Alat

| Alat | Yang dikembalikan |
| --- | --- |
| `search_pubmed` | PMID, judul, abstrak (terstruktur) lengkap, penulis, jurnal, tanggal, DOI, MeSH. Sintaks kueri PubMed penuh dan rentang tanggal. |
| `search_arxiv` | id arXiv, judul, abstrak, penulis, kategori, tanggal, DOI, tautan PDF. Kata kunci atau sintaks kueri arXiv. |
| `search_clinical_trials` | ID NCT, judul, status, fase, kondisi, intervensi, sponsor, jumlah peserta, tanggal, lokasi, ringkasan. Filter menurut kondisi, intervensi, dan status. |

## Contoh perintah

- "Cari 10 makalah PubMed terbaru tentang semaglutide dan luaran kardiovaskular, lalu ringkas temuannya."
- "Apa pracetak arXiv terbaru tentang evaluasi retrieval-augmented generation?"
- "Sebutkan uji fase 3 yang masih merekrut untuk tirzepatide beserta sponsornya."

## Hubungkan

Tambahkan URL ini ke klien MCP Anda, dengan token API Apify sebagai Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Atau gunakan server Apify MCP: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Dihosting atau di akun Anda

- **Dihosting (paling mudah):** gunakan URL di atas di [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Tanpa instalasi, bayar per hasil.
- **Di akun Anda:** repositori ini adalah kode sumber lengkap Apify Actor (TypeScript, Streamable HTTP di `/mcp`). Terbitkan ke akun Apify Anda dengan `apify push`.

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

Bayar per hasil, tanpa langganan:

- $0.002 per makalah (PubMed atau arXiv)
- $0.002 per uji klinis

Pencarian yang mengembalikan 10 makalah biayanya $0.02.

## Sumber data

Hanya API publik resmi: NCBI E-utilities (PubMed), arXiv API, dan ClinicalTrials.gov API v2. Tidak perlu kunci API.

Butuh ekspor massal? Lihat [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper), dan [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Dikelola oleh Jules Imbert. Ada pertanyaan atau ide? Buka issue di repositori ini.
