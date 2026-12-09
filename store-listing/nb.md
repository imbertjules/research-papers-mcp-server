# Title
Forsknings-MCP-server: PubMed, arXiv og ClinicalTrials

## Short description
MCP-server som gir AI-agenter tilgang til PubMed-artikler med sammendrag, arXiv-førtrykk og ClinicalTrials.gov-studier.

## Long description (README)

# Forsknings-MCP-server: PubMed, arXiv og ClinicalTrials.gov

Gi AI-agenten din (Claude, ChatGPT, Cursor, enhver MCP-klient) **direkte tilgang til vitenskapelig litteratur**: PubMed-artikler med fullstendige sammendrag og MeSH-termer, arXiv-førtrykk med PDF-lenker og ClinicalTrials.gov-studier. Bygget for litteraturgjennomganger, evidensvurdering, konkurranseintelligens i farmasi og biotek, og AI-forskningsassistenter.

## Verktøy

| Verktøy | Hva det returnerer |
| --- | --- |
| `search_pubmed` | PMID, tittel, fullt (strukturert) sammendrag, forfattere, tidsskrift, dato, DOI, MeSH-termer. Full PubMed-spørringssyntaks og datointervall. |
| `search_arxiv` | arXiv id, tittel, sammendrag, forfattere, kategorier, dato, DOI, PDF-lenke. Nøkkelord eller arXiv-spørringssyntaks. |
| `search_clinical_trials` | NCT id, tittel, status, faser, tilstander, intervensjoner, sponsor, inkludering, datoer, steder, oppsummering. Filtrer på tilstand, intervensjon, status. |

## Eksempler på forespørsler

- «Finn de 10 nyeste PubMed-artiklene om semaglutid og kardiovaskulære utfall, og oppsummer funnene.»
- «Hva er de nyeste arXiv-førtrykkene om evaluering av retrieval-augmented generation?»
- «List opp fase 3-studier som rekrutterer til tirzepatid, og hvem som sponser dem.»

## Koble til

Legg til denne URL-en i MCP-klienten din med Apify API-token som Bearer-token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Eller bruk Apify MCP-serveren: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hostet eller self-hosted

- **Hostet (enklest):** bruk URL-en over på [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Ingenting å installere, betal per resultat.
- **Self-hosted:** dette depotet er full kildekode for Apify Actor (TypeScript, Streamable HTTP på `/mcp`). Deploy til din egen Apify-konto med `apify push`.

### Claude Desktop / Cursor-konfigurasjon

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

Betal per resultat, uten abonnement:

- $0.002 per artikkel (PubMed eller arXiv)
- $0.002 per klinisk studie

Et søk som returnerer 10 artikler koster $0.02.

## Datakilder

Kun offisielle offentlige API-er: NCBI E-utilities (PubMed), arXiv API og ClinicalTrials.gov API v2. Ingen API-nøkkel nødvendig.

Trenger du masseeksport i stedet? Se [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) og [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Vedlikeholdes av Jules Imbert. Spørsmål eller ideer? Åpne en issue i dette depotet.
