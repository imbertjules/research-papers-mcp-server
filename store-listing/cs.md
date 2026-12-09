# Title
Výzkumný MCP server: PubMed, arXiv a ClinicalTrials

## Short description
MCP server, který agentům AI zpřístupní články z PubMed s abstrakty, preprinty z arXiv a studie z ClinicalTrials.gov.

## Long description (README)

# Výzkumný MCP server: PubMed, arXiv a ClinicalTrials.gov

Dejte svému AI agentovi (Claude, ChatGPT, Cursor nebo jakémukoli klientu MCP) **přímý přístup k vědecké literatuře**: články z PubMed s úplnými abstrakty a termíny MeSH, preprinty z arXiv s odkazy na PDF a studie z ClinicalTrials.gov. Určeno pro rešerše literatury, ověřování důkazů, konkurenční zpravodajství ve farmacii a biotechnologiích a výzkumné asistenty s AI.

## Nástroje

| Nástroj | Co vrací |
| --- | --- |
| `search_pubmed` | PMID, název, úplná (strukturovaná) abstrakta, autoři, časopis, datum, DOI, termíny MeSH. Plná syntaxe dotazů PubMed a časové rozmezí. |
| `search_arxiv` | ID arXiv, název, abstrakta, autoři, kategorie, datum, DOI, odkaz na PDF. Klíčová slova nebo syntaxe dotazů arXiv. |
| `search_clinical_trials` | ID NCT, název, stav, fáze, indikace, intervence, sponzor, nábor, data, místa, shrnutí. Filtr podle indikace, intervence a stavu. |

## Příklady dotazů

- „Najdi 10 nejnovějších článků z PubMed o semaglutidu a kardiovaskulárních výsledcích a shrň závěry.“
- „Jaké jsou nejnovější preprinty na arXiv o hodnocení retrieval-augmented generation?“
- „Vypsat fázi 3 studie v náboru pro tirzepatid a kdo je sponzoruje.“

## Připojení

Přidejte tuto URL do klienta MCP s vaším tokenem Apify API jako Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Nebo použijte MCP server Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hostované nebo vlastní hosting

- **Hostované (nejjednodušší):** použijte výše uvedenou URL na [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Nic instalovat nemusíte, platíte za výsledek.
- **Vlastní hosting:** tento repozitář je kompletní zdrojový kód Actoru Apify (TypeScript, Streamable HTTP na `/mcp`). Nasazení na vlastní účet Apify příkazem `apify push`.

### Konfigurace Claude Desktop / Cursor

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

## Ceny

Platba za výsledek, bez předplatného:

- $0.002 za článek (PubMed nebo arXiv)
- $0.002 za klinickou studii

Vyhledání vracející 10 článků stojí $0.02.

## Zdroje dat

Pouze oficiální veřejná API: NCBI E-utilities (PubMed), API arXiv a API ClinicalTrials.gov v2. Klíč API není potřeba.

Potřebujete hromadné exporty? Podívejte se na [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) a [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Spravuje Jules Imbert. Dotazy nebo nápady? Otevřete issue v tomto repozitáři.
