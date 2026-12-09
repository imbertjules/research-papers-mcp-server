# Title
Istraživački MCP poslužitelj: PubMed, arXiv i ClinicalTrials

## Short description
MCP poslužitelj koji AI agentima omogućuje članke PubMed sa sažecima, preprintove arXiv i studije ClinicalTrials.gov.

## Long description (README)

# Istraživački MCP poslužitelj: PubMed, arXiv i ClinicalTrials.gov

Dajte svom AI agentu (Claude, ChatGPT, Cursor, bilo kojem MCP klijentu) **izravan pristup znanstvenoj literaturi**: članke PubMed s punim sažecima i MeSH pojmovima, preprintove arXiv s poveznicama na PDF-ove te studije ClinicalTrials.gov. Namijenjen je pregledima literature, provjeri dokaza, konkurentskoj obavještenosti u farmaciji i biotehnologiji te AI istraživačkim asistentima.

## Alati

| Alat | Što vraća |
| --- | --- |
| `search_pubmed` | PMID, naslov, puni (strukturirani) sažetak, autori, časopis, datum, DOI, MeSH pojmovi. Puna PubMed sintaksa upita i raspon datuma. |
| `search_arxiv` | arXiv id, naslov, sažetak, autori, kategorije, datum, DOI, poveznica na PDF. Ključne riječi ili arXiv sintaksa upita. |
| `search_clinical_trials` | NCT id, naslov, status, faze, bolesti, intervencije, sponzor, upis, datumi, lokacije, sažetak. Filtriranje po bolesti, intervenciji i statusu. |

## Primjeri upita

- „Pronađi 10 najnovijih članaka PubMed o semaglutidu i kardiovaskularnim ishodima i sažmi nalaze.“
- „Koji su najnoviji preprintovi arXiv o procjeni generiranja potpomognutog dohvaćanjem (RAG)?“
- „Navedi studije faze 3 koje regrutiraju za tirzepatid i tko ih sponzorira.“

## Povezivanje

U MCP klijent dodajte ovaj URL s Apify API tokenom kao Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Ili koristite Apify MCP poslužitelj: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Na Apifyju ili vlastiti hosting

- **Na Apifyju (najlakše):** koristite gornji URL na [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Bez instalacije, plaćanje po rezultatu.
- **Vlastiti hosting:** ovaj repozitorij je cijeli izvorni kod Apify Actora (TypeScript, Streamable HTTP na `/mcp`). Objavite ga na svoj Apify račun naredbom `apify push`.

### Konfiguracija Claude Desktop / Cursor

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

## Cijene

Plaćanje po rezultatu, bez pretplate:

- $0.002 po članku (PubMed ili arXiv)
- $0.002 po kliničkoj studiji

Pretraga koja vrati 10 članaka košta $0.02.

## Izvori podataka

Samo službeni javni API-ji: NCBI E-utilities (PubMed), arXiv API i ClinicalTrials.gov API v2. API ključ nije potreban.

Trebate masovne izvoze? Pogledajte [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) i [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Održava Jules Imbert. Pitanja ili ideje? Otvorite issue u ovom repozitoriju.
