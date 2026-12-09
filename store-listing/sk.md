# Title
Výskumný MCP server: PubMed, arXiv a ClinicalTrials

## Short description
MCP server, ktorý AI agentom sprístupní články PubMed s abstraktmi, preprinty arXiv a štúdie z ClinicalTrials.gov.

## Long description (README)

# Výskumný MCP server: PubMed, arXiv a ClinicalTrials.gov

Dajte svojmu AI agentovi (Claude, ChatGPT, Cursor alebo akémukoľvek klientovi MCP) **priamy prístup k vedeckej literatúre**: články PubMed s úplnými abstraktmi a termínmi MeSH, preprinty arXiv s odkazmi na PDF a štúdie z ClinicalTrials.gov. Slúži na rešerše literatúry, overovanie dôkazov a konkurenčnú analýzu vo farmaceutike a biotechnológiách aj ako výskumný asistent s AI.

## Nástroje

| Nástroj | Čo vráti |
| --- | --- |
| `search_pubmed` | PMID, názov, úplný (štruktúrovaný) abstrakt, autori, časopis, dátum, DOI, termíny MeSH. Plná syntax dotazov PubMed a časové rozpätie. |
| `search_arxiv` | ID arXiv, názov, abstrakt, autori, kategórie, dátum, DOI, odkaz na PDF. Kľúčové slová alebo syntax dotazov arXiv. |
| `search_clinical_trials` | ID NCT, názov, stav, fázy, indikácie, intervencie, sponzor, nábor, dátumy, miesta, zhrnutie. Filter podľa indikácie, intervencie a stavu. |

## Príklady dotazov

- „Nájdi 10 najnovších článkov PubMed o semaglutide a kardiovaskulárnych výsledkoch a zhrň závery.“
- „Aké sú najnovšie preprinty na arXiv o hodnotení retrieval-augmented generation?“
- „Vypíš štúdie fázy 3 v nábore pre tirzepatid a uveď, kto ich sponzoruje.“

## Pripojenie

Pridajte túto URL do klienta MCP s vaším tokenom Apify API ako Bearer token:

```
https://capable-coach--research-papers-mcp-server.apify.actor/mcp
```

Alebo použite MCP server Apify: `https://mcp.apify.com?actors=capable_coach/research-papers-mcp-server`.

## Hostované alebo vlastný hosting

- **Hostované (najjednoduchšie):** použite vyššie uvedenú URL na [Apify](https://apify.com/capable_coach/research-papers-mcp-server). Nič inštalovať netreba, platíte za výsledok.
- **Vlastný hosting:** tento repozitár je kompletný zdrojový kód Actoru Apify (TypeScript, Streamable HTTP na `/mcp`). Nasaďte ho na vlastný účet Apify príkazom `apify push`.

### Konfigurácia Claude Desktop / Cursor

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

Platba za výsledok, bez predplatného:

- $0.002 za článok (PubMed alebo arXiv)
- $0.002 za klinickú štúdiu

Vyhľadávanie, ktoré vráti 10 článkov, stojí $0.02.

## Zdroje údajov

Iba oficiálne verejné API: NCBI E-utilities (PubMed), API arXiv a API ClinicalTrials.gov v2. Kľúč API nie je potrebný.

Potrebujete hromadné exporty? Pozrite [PubMed Search API](https://apify.com/capable_coach/pubmed-search-scraper), [arXiv Scraper](https://apify.com/capable_coach/arxiv-papers-scraper) a [ClinicalTrials.gov Scraper](https://apify.com/capable_coach/clinicaltrials-gov-scraper).

Spravuje Jules Imbert. Otázky alebo nápady? Otvorte issue v tomto repozitárii.
