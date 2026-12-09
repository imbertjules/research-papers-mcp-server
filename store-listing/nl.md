# Title
Research MCP-server: PubMed, arXiv en ClinicalTrials

## Short description
MCP-server die AI-agents PubMed-artikelen met abstracts, arXiv-preprints en ClinicalTrials.gov-studies biedt.

## Long description (README)

# Research MCP Server: PubMed, arXiv & ClinicalTrials.gov

Geef je AI-agent (Claude, ChatGPT, Cursor of elke MCP-client) **directe toegang tot de wetenschappelijke literatuur**: PubMed-artikelen met volledige abstracts en MeSH-termen, arXiv-preprints met PDF-links en studies op ClinicalTrials.gov. Geschikt voor literatuuronderzoek, toetsing van het bewijs, concurrentieanalyse in farma en biotech, en AI-onderzoeksassistenten.

## Tools

| Tool | Wat het oplevert |
| --- | --- |
| `search_pubmed` | PMID, titel, volledige (gestructureerde) abstract, auteurs, tijdschrift, datum, DOI, MeSH-termen. Volledige PubMed-query-syntax en datumbereik. |
| `search_arxiv` | arXiv-id, titel, abstract, auteurs, categorieën, datum, DOI, PDF-link. Trefwoorden of arXiv-query-syntax. |
| `search_clinical_trials` | NCT-id, titel, status, fasen, aandoeningen, interventies, sponsor, inschrijving, datums, locaties, samenvatting. Filteren op aandoening, interventie en status. |

## Voorbeeldprompts

- «Zoek de 10 meest recente PubMed-artikelen over semaglutide en cardiovasculaire uitkomsten en vat de bevindingen samen.»
- «Wat zijn de nieuwste arXiv-preprints over evaluatie van retrieval-augmented generation?»
- «Geef een lijst van fase-3-studies in werving voor tirzepatide en wie de sponsor is.»

## Verbinden

Voeg deze URL toe aan je MCP-client, met je Apify API-token als Bearer-token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Of gebruik de Apify MCP-server: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Gehost of zelf gehost

- **Gehost (makkelijkst):** gebruik de URL hierboven op [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Niets te installeren; betalen per resultaat.
- **Zelf gehost:** deze repository bevat de volledige broncode van de Apify Actor (TypeScript, Streamable HTTP op `/mcp`). Publiceer hem op je eigen Apify-account met `apify push`.

### Claude Desktop / Cursor-configuratie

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

## Prijzen

Betalen per resultaat, geen abonnement:

- $0.002 per artikel (PubMed of arXiv)
- $0.002 per klinische studie

Een zoekopdracht met 10 artikelen kost $0.02.

## Databronnen

Alleen officiële publieke API’s: NCBI E-utilities (PubMed), de arXiv-API en de ClinicalTrials.gov API v2. Geen API-sleutel nodig.

Bulkexports nodig? Zie [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) en [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Beheerd door Jules Imbert. Vragen of ideeën? Open een issue in deze repository.
