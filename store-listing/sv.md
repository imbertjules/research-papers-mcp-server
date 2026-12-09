# Title
Forsknings-MCP-server: PubMed, arXiv och ClinicalTrials

## Short description
MCP-server som ger AI-agenter tillgång till PubMed-artiklar med abstracts, arXiv-förtryck och ClinicalTrials.gov-studier.

## Long description (README)

# Forsknings-MCP-server: PubMed, arXiv och ClinicalTrials.gov

Ge din AI-agent (Claude, ChatGPT, Cursor, valfri MCP-klient) **direkt åtkomst till vetenskaplig litteratur**: PubMed-artiklar med fullständiga abstracts och MeSH-termer, arXiv-förtryck med PDF-länkar och ClinicalTrials.gov-studier. Byggd för litteraturöversikter, evidensgranskning, konkurrensanalys inom läkemedel och biotech samt AI-forskningsassistenter.

## Verktyg

| Verktyg | Vad det returnerar |
| --- | --- |
| `search_pubmed` | PMID, titel, fullständigt (strukturerat) abstract, författare, tidskrift, datum, DOI, MeSH-termer. Full PubMed-frågesyntax och datumintervall. |
| `search_arxiv` | arXiv id, titel, abstract, författare, kategorier, datum, DOI, PDF-länk. Nyckelord eller arXiv-frågesyntax. |
| `search_clinical_trials` | NCT id, titel, status, faser, tillstånd, interventioner, sponsor, inkludering, datum, platser, sammanfattning. Filtrera på tillstånd, intervention, status. |

## Exempel på prompts

- ”Hitta de 10 senaste PubMed-artiklarna om semaglutid och kardiovaskulära utfall och sammanfatta resultaten.”
- ”Vilka är de senaste arXiv-förtrycken om utvärdering av retrieval-augmented generation?”
- ”Lista fas 3-studier som rekryterar till tirzepatid och vem som sponsrar dem.”

## Anslut

Lägg till den här URL:en i din MCP-klient med din Apify API-token som Bearer-token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Eller använd Apify MCP-servern: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hostad eller self-hosted

- **Hostad (enklast):** använd URL:en ovan på [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Inget att installera, betala per resultat.
- **Self-hosted:** det här lagret är fullständig källkod för Apify Actor (TypeScript, Streamable HTTP på `/mcp`). Distribuera till ditt eget Apify-konto med `apify push`.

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

## Prissättning

Betala per resultat, utan abonnemang:

- $0.002 per artikel (PubMed eller arXiv)
- $0.002 per klinisk studie

En sökning som returnerar 10 artiklar kostar $0.02.

## Datakällor

Endast officiella offentliga API:er: NCBI E-utilities (PubMed), arXiv API och ClinicalTrials.gov API v2. Ingen API-nyckel krävs.

Behöver du massexport i stället? Se [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) och [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Underhålls av Jules Imbert. Frågor eller idéer? Öppna ett issue i det här lagret.
