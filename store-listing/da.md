# Title
Research MCP-server: PubMed, arXiv og ClinicalTrials

## Short description
MCP-server, der giver AI-agenter adgang til PubMed-artikler med abstracts, arXiv-prøntryk og ClinicalTrials.gov-studier.

## Long description (README)

# Research MCP-server: PubMed, arXiv og ClinicalTrials.gov

Giv din AI-agent (Claude, ChatGPT, Cursor eller en hvilken som helst MCP-klient) **direkte adgang til den videnskabelige litteratur**: PubMed-artikler med fulde abstracts og MeSH-termer, arXiv-preprints med PDF-links og ClinicalTrials.gov-studier. Bygget til litteraturgennemgange, evidensvurdering, konkurrenceovervågning i farma og biotek samt AI-forskningsassistenter.

## Værktøjer

| Værktøj | Hvad det returnerer |
| --- | --- |
| `search_pubmed` | PMID, titel, fuldt (struktureret) abstract, forfattere, tidsskrift, dato, DOI, MeSH-termer. Fuld PubMed-forespørgselssyntaks og datointerval. |
| `search_arxiv` | arXiv-id, titel, abstract, forfattere, kategorier, dato, DOI, PDF-link. Nøgleord eller arXiv-forespørgselssyntaks. |
| `search_clinical_trials` | NCT-id, titel, status, faser, sygdomme, interventioner, sponsor, antal deltagere, datoer, steder, resumé. Filtrer efter sygdom, intervention og status. |

## Eksempler på prompts

- „Find de 10 seneste PubMed-artikler om semaglutid og kardiovaskulære udfald, og opsummer resultaterne.“
- „Hvad er de nyeste arXiv-preprints om evaluering af retrieval-augmented generation?“
- „List de fase 3-forsøg, der rekrutterer til tirzepatid, og hvem der sponsorerer dem.“

## Forbind

Tilføj denne URL til din MCP-klient med dit Apify API-token som Bearer-token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Eller brug Apify MCP-serveren: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hostet eller selvhostet

- **Hostet (nemmest):** brug URL'en ovenfor på [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Intet at installere, betal per resultat.
- **Selvhostet:** dette repositorie er den fulde kildekode til Apify-actoren (TypeScript, Streamable HTTP på `/mcp`). Udgiv den på din egen Apify-konto med `apify push`.

### Claude Desktop / Cursor-konfiguration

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

## Priser

Betal per resultat, uden abonnement:

- $0.002 pr. artikel (PubMed eller arXiv)
- $0.002 pr. klinisk forsøg

En søgning med 10 artikler koster $0.02.

## Datakilder

Kun officielle offentlige API'er: NCBI E-utilities (PubMed), arXiv API og ClinicalTrials.gov API v2. Ingen API-nøgle påkrævet.

Har du brug for masseeksport i stedet? Se [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) og [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Vedligeholdes af Jules Imbert. Spørgsmål eller idéer? Opret et issue i dette repositorie.
